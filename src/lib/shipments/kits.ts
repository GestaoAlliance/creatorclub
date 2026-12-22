import type { PrismaClient } from "@/generated/prisma/client";
import { assertNotLocked } from "@/lib/contracts/lock";
import { enqueueOlistOrder } from "@/lib/olist/orders";
import { addDaysKey, dayKey, GOAL_SALES_CENTS, goalWindowsUntil, isTierTrialMonth, kitNoun, monthKey, nextTier, productPhoto, startOfLocalDay, tierProducts, validateKitChoice } from "@/domain";
import { salesByMonth } from "@/lib/commission/release";
import type { PortalContext } from "@/lib/portal/context";
import type { Actor } from "@/lib/auth/actor";
import { can } from "@/lib/auth/permissions";
import { addressOf } from "./address";
import { ShipmentError } from "./shipments";
import { PAUSED_CREATOR, PAUSED_STAFF, requestsPaused } from "./pause";

/**
 * Kit mensal (D-KIT) e kit de boas-vindas do contrato (D-WELCOMEKIT, ao assinar), escolhidos do mesmo jeito.
 * Kit mensal: O fechamento do mês concede o kit (`KitGrant` PENDING) pela faixa de vendas do contrato; a
 * creator escolhe os produtos no portal (aba Pedidos) e o envio nasce "Preparando" com o endereço da ficha. Sem prazo:
 * o kit espera até ela escolher. A escolha só acontece a partir de PENDING (à prova de dois cliques).
 * D-KITAPPROVAL: a escolha vira um pedido "Aguardando aprovação"; a Gestão aprova (vai para o Envio, "Preparando") ou
 * recusa com motivo (o envio fica cancelado e o kit volta para ela escolher de novo).
 */

const MONTHS = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];

/** "2026-10" → "outubro de 2026". */
export function monthLabel(month: string): string {
  const [y, m] = month.split("-").map(Number) as [number, number];
  return `${MONTHS[m - 1]} de ${y}`;
}

/**
 * D-KITOPTIONS (pedido da Vanessa em 2026-10-26): produtos que a creator pode escolher, marcados por marca em Marcas
 * (ex.: Revita só o Pepti Code). Marca sem nenhum marcado: todos os ativos.
 */
export async function kitProducts(prisma: PrismaClient, brandId: string) {
  const all = await prisma.product.findMany({
    where: { brandId, active: true },
    orderBy: { title: "asc" },
    select: { id: true, title: true, kitOption: true, stockQty: true, brand: { select: { slug: true } } },
  });
  const marked = all.filter((p) => p.kitOption);
  // D-OLIST: zerado no Olist fica "sem estoque" (não dá para escolher); sem leitura do Olist, segue disponível.
  return (marked.length ? marked : all).map(({ id, title, brand, stockQty }) => ({ id, title, photo: productPhoto(brand.slug, title), outOfStock: stockQty !== null && stockQty <= 0 }));
}

/**
 * D-WELCOMECHOICE: os produtos do kit definidos na aprovação (1º pedido). Mesmo número de produtos do kit: vão fixos;
 * mais (D-WELCOMEPICK): são as opções dela. Algum fora da loja (inativo ou de outra marca): null, e ela escolhe como nos
 * outros kits.
 */
async function presetProducts(prisma: PrismaClient, brandId: string, ids: readonly string[]) {
  if (ids.length === 0) return null;
  const rows = await prisma.product.findMany({ where: { brandId, active: true, id: { in: [...ids] } }, select: { id: true, title: true, stockQty: true, brand: { select: { slug: true } } } });
  if (rows.length !== new Set(ids).size) return null;
  return rows.map(({ id, title, brand, stockQty }) => ({ id, title, photo: productPhoto(brand.slug, title), outOfStock: stockQty !== null && stockQty <= 0 }));
}

/** Kits que a creator ainda precisa escolher, e os produtos que ela pode escolher. */
export async function myPendingKits(prisma: PrismaClient, ctx: PortalContext) {
  const rows = await prisma.kitGrant.findMany({
    where: { creatorId: ctx.creatorId, brandId: ctx.brand.id, status: "PENDING" },
    orderBy: [{ kind: "desc" }, { month: "asc" }], // boas-vindas primeiro
    select: { id: true, kind: true, month: true, products: true, salesCents: true, presetProductIds: true },
  });
  const paused = await requestsPaused(prisma, ctx.brand.id);
  const all = await Promise.all(rows.map(async ({ presetProductIds, ...k }) => ({ ...k, preset: await presetProducts(prisma, ctx.brand.id, presetProductIds) })));
  const products = all.length ? await kitProducts(prisma, ctx.brand.id) : [];
  return { kits: combinePendingKits(all), products, paused };
}

type PendingKit = { id: string; kind: string; month: string; products: number; salesCents: number; preset: Awaited<ReturnType<typeof presetProducts>> };
export type KitPart = { kind: string; month: string; products: number };

/**
 * D-KITCOMBO (Victoria, 2026-11-26): prêmios de escolha livre (meta, meses, boas-vindas sem produto definido) viram uma
 * escolha só, com a soma dos produtos, e um pedido só. Kit com produtos definidos na aprovação continua separado.
 */
export function combinePendingKits(kits: readonly PendingKit[]): (PendingKit & { ids: string[]; parts: KitPart[] })[] {
  const own = kits.filter((k) => k.preset).map((k) => ({ ...k, ids: [k.id], parts: [] as KitPart[] }));
  const free = kits.filter((k) => !k.preset);
  if (free.length <= 1) return [...own, ...free.map((k) => ({ ...k, ids: [k.id], parts: [] as KitPart[] }))];
  const combo = {
    id: free[0]!.id,
    kind: "COMBO",
    month: free.at(-1)!.month,
    products: free.reduce((n, k) => n + k.products, 0),
    salesCents: 0,
    preset: null,
    ids: free.map((k) => k.id),
    parts: free.map(({ kind, month, products }) => ({ kind, month, products })),
  };
  return [...own, combo];
}

/** "1 de boas-vindas, 1 da meta de outubro de 2026 e 4 de novembro de 2026" (texto do pedido e do quadro). */
export function kitPartsText(parts: readonly KitPart[]): string {
  const one = (p: KitPart) => `${p.products} ${p.kind === "WELCOME" ? "de boas-vindas" : p.kind === "GOAL" ? `da meta de ${monthLabel(p.month)}` : `de ${monthLabel(p.month)}`}`;
  // Vários do mesmo mês (faixas do mês) somam numa parte só.
  const rank = (p: KitPart) => (p.kind === "WELCOME" ? 0 : p.kind === "GOAL" ? 1 : 2);
  const ordered = [...parts].sort((x, y) => (x.kind === "WELCOME" || y.kind === "WELCOME" ? rank(x) - rank(y) : x.month.localeCompare(y.month) || rank(x) - rank(y)));
  const merged: KitPart[] = [];
  for (const p of ordered) {
    const same = merged.find((m) => m.kind === p.kind && m.month === p.month);
    if (same) same.products += p.products;
    else merged.push({ ...p });
  }
  const texts = merged.map(one);
  return texts.length > 1 ? `${texts.slice(0, -1).join(", ")} e ${texts.at(-1)}` : (texts[0] ?? "");
}

export async function chooseKit(
  prisma: PrismaClient,
  ctx: PortalContext,
  actorUserId: string,
  kitIds: string | readonly string[],
  items: { productId: string; quantity: number }[],
  opts: { waive?: boolean } = {},
): Promise<string> {
  if (ctx.viewAs) throw new ShipmentError("Visualização da equipe: nada é escolhido em nome da creator.");
  const ids = [...new Set(typeof kitIds === "string" ? [kitIds] : kitIds)];
  if (ids.length === 0) throw new ShipmentError("Kit não encontrado.");
  const kits = await prisma.kitGrant.findMany({ where: { id: { in: ids } }, select: { id: true, creatorId: true, brandId: true, kind: true, month: true, products: true, status: true, presetProductIds: true }, orderBy: [{ kind: "desc" }, { month: "asc" }] });
  if (kits.length !== ids.length || kits.some((k) => k.creatorId !== ctx.creatorId)) throw new ShipmentError("Kit não encontrado.");
  if (kits.some((k) => k.status === "EXPIRED")) throw new ShipmentError("Este produto expirou com o encerramento da parceria.");
  if (kits.some((k) => k.status !== "PENDING")) throw new ShipmentError("Este kit já foi escolhido. Atualize a página.");
  const kit = kits[0]!;
  if (await requestsPaused(prisma, kit.brandId)) throw new ShipmentError(PAUSED_CREATOR);
  // D-WELCOMECHOICE: kit com produtos fixos vai com eles, seja o que for enviado pelo formulário; com mais opções que
  // produtos (D-WELCOMEPICK), ela escolhe entre elas. D-KITCOMBO: juntos, só os de escolha livre.
  const preset = kits.length === 1 ? await presetProducts(prisma, kit.brandId, kit.presetProductIds) : null;
  if (kits.length > 1) {
    for (const k of kits) if (await presetProducts(prisma, k.brandId, k.presetProductIds)) throw new ShipmentError("Este kit tem produtos definidos: escolha-o separado.");
  }
  const total = kits.reduce((n, k) => n + k.products, 0);
  const fixed = preset && preset.length === total ? preset : null;
  let chosen: { productId: string; quantity: number }[];
  try {
    chosen = fixed ? fixed.map((p) => ({ productId: p.id, quantity: 1 })) : validateKitChoice(items, total, ctx.brand.slug, opts.waive === true);
  } catch (e) {
    throw new ShipmentError((e as Error).message);
  }
  const creator = await prisma.creator.findUniqueOrThrow({ where: { id: ctx.creatorId }, include: { account: true } });
  if (creator.status === "DEACTIVATED") throw new ShipmentError("Creator desligada não recebe envio.");
  // D-RETURNAPP: voltou para Candidatas: o envio inicial espera a nova aprovação e o contrato.
  if (await prisma.creatorApplication.findFirst({ where: { returningCreatorId: ctx.creatorId, status: "NEW" }, select: { id: true } }))
    throw new ShipmentError("Seu cadastro está em análise: o pedido libera depois da aprovação e do contrato.");
  // D-SIGNLOCK: bloqueada até assinar: o kit espera a assinatura.
  await assertNotLocked(prisma, ctx.creatorId, ShipmentError);
  const address = addressOf(creator.account);
  if (!address) throw new ShipmentError("Cadastre o endereço de entrega antes de escolher o kit.");
  const allowed = preset ?? (await kitProducts(prisma, kit.brandId));
  const title = new Map(allowed.map((p) => [p.id, p.title]));
  if (chosen.some((i) => !title.has(i.productId))) throw new ShipmentError("Produto indisponível. Atualize a página.");
  const empty = allowed.find((p) => p.outOfStock && chosen.some((i) => i.productId === p.id));
  if (empty) throw new ShipmentError(`${empty.title} está sem estoque no momento. Escolha outro produto.`);
  const now = new Date();
  // D-KITWAIVE: escolheu menos e abriu mão do resto (fica no pedido e no histórico).
  const waived = total - chosen.reduce((n, i) => n + i.quantity, 0);
  const waivedText = waived > 0 ? ` — ela abriu mão de ${waived} ${kitNoun(ctx.brand.slug, waived)}` : "";
  const note =
    kits.length > 1
      ? `Prêmios juntos: ${kitPartsText(kits)} (${total} ${kitNoun(ctx.brand.slug, total)})`
      : `${kit.kind === "WELCOME" ? "Kit de boas-vindas" : kit.kind === "GOAL" ? "Meta de vendas (R$ 1.000)" : `Kit mensal — vendas de ${monthLabel(kit.month)}`} (${kit.products} ${kitNoun(ctx.brand.slug, kit.products)})`;
  const fullNote = note + waivedText;

  return prisma.$transaction(async (tx) => {
    const shipment = await tx.shipment.create({
      data: {
        brandId: kit.brandId,
        creatorId: ctx.creatorId,
        status: "AWAITING_APPROVAL",
        note: fullNote,
        address,
        createdById: actorUserId,
        items: { create: chosen.map((i) => ({ productId: i.productId, title: title.get(i.productId)!, quantity: i.quantity })) },
      },
    });
    const { count } = await tx.kitGrant.updateMany({ where: { id: { in: ids }, status: "PENDING" }, data: { status: "CHOSEN", shipmentId: shipment.id, chosenAt: now } });
    if (count !== ids.length) throw new ShipmentError("Este kit já foi escolhido. Atualize a página.");
    for (const k of kits) {
      await tx.auditLog.create({
        data: { brandId: kit.brandId, actorType: "USER", actorId: actorUserId, action: "kit.choose", entity: "KitGrant", entityId: k.id, after: { shipmentId: shipment.id, items: chosen.length, combined: kits.length, waived } },
      });
    }
    return shipment.id;
  });
}


/** Pedido esperando aprovação, conferido para quem decide (Gestão da marca, `creators.edit`). */
async function awaiting(prisma: PrismaClient, actor: Actor | null, shipmentId: string) {
  const s = await prisma.shipment.findUnique({ where: { id: shipmentId }, select: { brandId: true, creatorId: true, status: true, balanceCents: true } });
  if (!s) throw new ShipmentError("Pedido não encontrado.");
  if (!actor || !can(actor.grants, "creators.edit", s.brandId)) throw new ShipmentError("Só a Gestão aprova pedidos.");
  if (s.status !== "AWAITING_APPROVAL") throw new ShipmentError("Este pedido já foi decidido. Atualize a página.");
  return s;
}

/** D-KITAPPROVAL: aprovado vai para a fila do Envio ("Preparando"). */
export async function approveShipment(prisma: PrismaClient, actor: Actor | null, shipmentId: string, now = new Date()) {
  const s = await awaiting(prisma, actor, shipmentId);
  // D-PRODUCTPAUSE: com a pausa, nada vai para o Envio (nem para o Olist); recusar continua.
  if (await requestsPaused(prisma, s.brandId)) throw new ShipmentError(PAUSED_STAFF);
  await prisma.$transaction(async (tx) => {
    const { count } = await tx.shipment.updateMany({ where: { id: shipmentId, status: "AWAITING_APPROVAL" }, data: { status: "PREPARING", approvedAt: now, approvedById: actor!.userId } });
    if (count === 0) throw new ShipmentError("Este pedido já foi decidido. Atualize a página.");
    // M5.1 (D-SHOPBALANCE): compra com o saldo aprovada sai do extrato (a reserva some junto, na mesma transação).
    if (s.balanceCents) {
      const items = await tx.shipmentItem.findMany({ where: { shipmentId }, select: { title: true, quantity: true } });
      await tx.ledgerEntry.create({
        data: {
          brandId: s.brandId,
          creatorId: s.creatorId,
          type: "PURCHASE",
          amountCents: -s.balanceCents,
          availableAt: now,
          idempotencyKey: `purchase:${shipmentId}`,
          note: `Compra com o saldo: ${items.map((i) => `${i.quantity}× ${i.title}`).join(", ")}`.slice(0, 500),
          createdById: actor!.userId,
        },
      });
    }
    await tx.auditLog.create({ data: { brandId: s.brandId, actorType: "USER", actorId: actor!.userId, action: "shipment.approved", entity: "Shipment", entityId: shipmentId, after: {} } });
    // D-OLISTORDER: marca com Olist ligado recebe o pedido lá (a fila cria; o rastreio volta sozinho).
    const brand = await tx.brand.findUniqueOrThrow({ where: { id: s.brandId }, select: { slug: true, olistNatureId: true } });
    await enqueueOlistOrder(tx, { id: shipmentId, brandId: s.brandId, brandSlug: brand.slug, olistNatureId: brand.olistNatureId });
  });
}

/**
 * D-KITAPPROVAL: recusado fica cancelado com o motivo, e o kit volta para a creator escolher de novo.
 * D-RECEIVEDELSEWHERE: com `elsewhere` (ela já recebeu os produtos fora do Creator Club, ex.: TikTok Shop), o kit de
 * boas-vindas fecha de vez (não volta para ela pedir) e entra no histórico de envios; outros kits do mesmo pedido voltam.
 */
export async function rejectShipment(
  prisma: PrismaClient,
  actor: Actor | null,
  shipmentId: string,
  reason: string,
  now = new Date(),
  elsewhere: { from: string; at: Date | null } | null = null,
) {
  const s = await awaiting(prisma, actor, shipmentId);
  const why = reason.trim().replace(/\s+/g, " ").slice(0, 300);
  if (!why) throw new ShipmentError("Escreva o motivo: ela vê no portal.");
  const from = elsewhere ? elsewhere.from.trim().replace(/\s+/g, " ").slice(0, 80) : "";
  if (elsewhere && !from) throw new ShipmentError("Diga onde ela recebeu (ex.: TikTok Shop).");
  if (elsewhere?.at && elsewhere.at.getTime() > now.getTime()) throw new ShipmentError("A data em que ela recebeu não pode ser no futuro.");
  await prisma.$transaction(async (tx) => {
    const kits = await tx.kitGrant.findMany({ where: { shipmentId }, select: { id: true, kind: true } });
    const welcome = kits.filter((k) => k.kind === "WELCOME").map((k) => k.id);
    if (elsewhere && !welcome.length) throw new ShipmentError("Só o pedido do kit de boas-vindas pode ser fechado como já recebido.");
    const { count } = await tx.shipment.updateMany({
      where: { id: shipmentId, status: "AWAITING_APPROVAL" },
      data: { status: "CANCELLED", cancelledAt: now, cancelledById: actor!.userId, rejectReason: why, receivedElsewhere: elsewhere !== null },
    });
    if (count === 0) throw new ShipmentError("Este pedido já foi decidido. Atualize a página.");
    if (elsewhere) {
      await tx.kitGrant.updateMany({
        where: { id: { in: welcome } },
        data: { status: "RECEIVED", shipmentId: null, chosenAt: null, receivedFrom: from, receivedAt: elsewhere.at, receivedMarkedAt: now, receivedById: actor!.userId },
      });
    }
    await tx.kitGrant.updateMany({ where: { shipmentId }, data: { status: "PENDING", shipmentId: null, chosenAt: null } });
    await tx.auditLog.create({
      data: {
        brandId: s.brandId, actorType: "USER", actorId: actor!.userId, action: "shipment.rejected", entity: "Shipment", entityId: shipmentId,
        after: elsewhere ? { reason: why, receivedElsewhere: { from, at: elsewhere.at?.toISOString() ?? null } } : { reason: why },
      },
    });
  });
}

/**
 * D-KITPROGRESS: como liberar o próximo produto, para a aba Pedidos. Marca com tabela mensal (Botanika): vendas do mês
 * e a próxima faixa. Outras: a janela atual da meta de R$ 1.000 (45 dias, depois 30) e quanto falta.
 */
export type KitProgress =
  | { kind: "TIER"; month: string; salesCents: number; total: number; next: { fromCents: number; total: number } | null; trial: boolean }
  | { kind: "GOAL"; from: string; to: string; salesCents: number; goalCents: number; granted: boolean };

export async function kitProgress(prisma: PrismaClient, ctx: PortalContext, now = new Date()): Promise<KitProgress | null> {
  const [brand, c] = await Promise.all([
    prisma.brand.findUniqueOrThrow({ where: { id: ctx.brand.id }, select: { timezone: true, monthlyKitFrom: true, productRequestsPausedAt: true, goalKits: true } }),
    prisma.creator.findUniqueOrThrow({ where: { id: ctx.creatorId }, select: { status: true, contractStart: true, activatedAt: true, goalStartAt: true, awaitingContractAt: true } }),
  ]);
  // D-PRODUCTPAUSE: com a pausa, nenhum kit é concedido; não mostra quanto falta.
  if (c.status !== "ACTIVE" || c.awaitingContractAt || brand.productRequestsPausedAt) return null;
  const month = monthKey(now, brand.timezone);
  if (brand.monthlyKitFrom && month >= brand.monthlyKitFrom) {
    const salesCents = (await salesByMonth(prisma, [ctx.creatorId], brand.timezone)).get(ctx.creatorId)!.get(month) ?? 0;
    const entry = c.contractStart ? c.contractStart.toISOString().slice(0, 10) : c.activatedAt ? dayKey(c.activatedAt, brand.timezone) : (c.goalStartAt?.toISOString().slice(0, 10) ?? null);
    const trial = entry !== null && isTierTrialMonth(entry, month);
    return { kind: "TIER", month, salesCents, total: tierProducts(salesCents, trial, ctx.brand.slug), next: nextTier(salesCents, trial, ctx.brand.slug), trial };
  }
  if (!c.goalStartAt || !brand.goalKits) return null;
  const today = dayKey(now, brand.timezone);
  const w = goalWindowsUntil(c.goalStartAt.toISOString().slice(0, 10), today).at(-1);
  if (!w) return null;
  const [rows, granted] = await Promise.all([
    prisma.orderAttribution.findMany({
      where: {
        creatorId: ctx.creatorId,
        order: { paidAt: { gte: startOfLocalDay(w.from, brand.timezone), lt: startOfLocalDay(w.to, brand.timezone) }, financialStatus: { in: ["PAID", "PARTIALLY_REFUNDED"] }, cancelledAt: null, test: false },
      },
      select: { order: { select: { subtotalCents: true } } },
    }),
    prisma.kitGrant.count({ where: { creatorId: ctx.creatorId, kind: "GOAL", window: w.index } }),
  ]);
  return { kind: "GOAL", from: w.from, to: addDaysKey(w.to, -1), salesCents: rows.reduce((s, r) => s + Math.max(0, r.order.subtotalCents), 0), goalCents: GOAL_SALES_CENTS, granted: granted > 0 };
}

/** D-SHOPTAB: histórico dos produtos que ela ganhou (1º pedido, metas, meses), com a situação de cada um. */
export async function myKitHistory(prisma: PrismaClient, ctx: PortalContext) {
  return prisma.kitGrant.findMany({
    where: { creatorId: ctx.creatorId, brandId: ctx.brand.id },
    orderBy: { createdAt: "desc" },
    take: 50,
    select: { id: true, kind: true, month: true, products: true, status: true, createdAt: true, shipment: { select: { status: true } } },
  });
}

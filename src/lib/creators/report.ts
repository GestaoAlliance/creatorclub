import type { PrismaClient } from "@/generated/prisma/client";
import { CREATOR_CATEGORY_LABEL, dayKey, originText, type CreatorCategoryValue } from "@/domain";
import type { Actor } from "@/lib/auth/actor";
import { can } from "@/lib/auth/permissions";
import { availableBalances } from "@/lib/commission/release";
import type { XlsxCell, XlsxSheet } from "@/lib/xlsx";
import { listCreators, ProfileError, STATUS_LABEL } from "./profile";

const CONTRACT_LABEL = { NONE: "Sem data de fim", ACTIVE: "Em vigor", EXPIRING: "Vence em breve", EXPIRED: "Vencido" } as const;

/**
 * D-REPORTS (pedido do Sr. Guilherme, 2026-12-03): ficha completa das creators em Excel, uma linha por creator (todas
 * da lista ou só as marcadas). Cada bloco só para quem pode vê-lo, como na ficha: números com `money.view`; CPF/CNPJ,
 * Pix, regime e nome da mãe com `personal.fiscal`; endereço com `personal.address`.
 */
export async function creatorsReportSheet(prisma: PrismaClient, actor: Actor | null, brandId: string, period: { from: string; to: string }, ids?: readonly string[], now = new Date()): Promise<XlsxSheet> {
  if (!actor || !can(actor.grants, "creators.view", brandId)) throw new ProfileError("Sem permissão.");
  const money = can(actor.grants, "money.view", brandId);
  const fiscal = can(actor.grants, "personal.fiscal", brandId);
  const address = can(actor.grants, "personal.address", brandId);
  const all = await listCreators(prisma, actor, brandId, false, period);
  const list = ids?.length ? all.filter((c) => ids.includes(c.id)) : all;
  const creatorIds = list.map((c) => c.id);
  const { timezone: tz } = await prisma.brand.findUniqueOrThrow({ where: { id: brandId }, select: { timezone: true } });
  const [extra, balances, totals, paid, shipments] = await Promise.all([
    prisma.creator.findMany({
      where: { id: { in: creatorIds }, brandId },
      select: {
        id: true, source: true, activatedAt: true, contractStart: true, contractEnd: true, receivesAsIndividual: true,
        contractTemplate: { select: { name: true } },
        commissionPolicies: { where: { validTo: null }, select: { rateBps: true } },
        couponAssignments: { where: { validTo: null, coupon: { kind: "CREATOR" } }, select: { coupon: { select: { discountBps: true } } } },
        account: {
          select: {
            cpf: true, cnpj: true, taxRegime: true, pixKey: true, motherName: true,
            addrZip: true, addrStreet: true, addrNumber: true, addrComplement: true, addrDistrict: true, addrCity: true, addrState: true,
          },
        },
      },
    }),
    money ? availableBalances(prisma, creatorIds, tz, now) : Promise.resolve(new Map<string, number>()),
    money ? prisma.ledgerEntry.groupBy({ by: ["creatorId"], where: { brandId, creatorId: { in: creatorIds } }, _sum: { amountCents: true } }) : Promise.resolve([]),
    money ? prisma.withdrawal.findMany({ where: { brandId, creatorId: { in: creatorIds }, status: "PAID" }, select: { creatorId: true, amountCents: true, bankAt: true, decidedAt: true } }) : Promise.resolve([]),
    prisma.shipment.findMany({ where: { brandId, creatorId: { in: creatorIds }, status: { in: ["PREPARING", "SHIPPED", "DELIVERED", "AWAITING_APPROVAL"] } }, select: { creatorId: true, status: true, createdAt: true } }),
  ]);
  const ex = new Map(extra.map((e) => [e.id, e]));
  const total = new Map(totals.map((t) => [t.creatorId, t._sum.amountCents ?? 0]));
  const paidBy = new Map<string, { cents: number; count: number; last: Date | null }>();
  for (const w of paid) {
    const p = paidBy.get(w.creatorId) ?? { cents: 0, count: 0, last: null };
    const at = w.bankAt ?? w.decidedAt;
    paidBy.set(w.creatorId, { cents: p.cents + w.amountCents, count: p.count + 1, last: at && (!p.last || at > p.last) ? at : p.last });
  }
  const shipBy = new Map<string, { delivered: number; open: number; last: Date | null }>();
  for (const s of shipments) {
    const v = shipBy.get(s.creatorId) ?? { delivered: 0, open: 0, last: null };
    if (s.status === "DELIVERED" || s.status === "SHIPPED") v.delivered++;
    else v.open++;
    if (!v.last || s.createdAt > v.last) v.last = s.createdAt;
    shipBy.set(s.creatorId, v);
  }
  const d = (x: Date | null | undefined) => (x ? new Date(`${dayKey(x, tz)}T00:00:00Z`) : null);
  const dk = (k: string | null) => (k ? new Date(`${k}T00:00:00Z`) : null);
  const bps = (v: number | null | undefined) => (v === null || v === undefined ? null : `${(v / 100).toString().replace(".", ",")}%`);

  const head: string[] = [
    "Nome", "Situação", "Tipo", "Cupom", "% comissão", "Desconto do cupom", "Contrato (modelo)", "Início do contrato", "Fim do contrato", "Situação do contrato",
    "Origem", "Ativa desde", "Recebe como", "E-mail", "WhatsApp", "Instagram", "TikTok", "Nascimento", "Cidade", "UF", "Tags", "Última venda",
    ...(money ? ["Vendas no período", "Comissão no período", "Vendas (total)", "Pedidos (total)", "Saldo para sacar", "Saldo total (com o que falta liberar)", "Saques pagos", "Total sacado", "Último saque"] : []),
    "Envios enviados", "Envios em aberto", "Último envio",
    ...(fiscal ? ["CPF", "CNPJ", "Regime", "Chave Pix", "Nome da mãe"] : []),
    ...(address ? ["CEP", "Rua", "Número", "Complemento", "Bairro", "Cidade (endereço)", "UF (endereço)"] : []),
  ];
  const rows = list.map((c): XlsxCell[] => {
    const e = ex.get(c.id);
    const a = e?.account;
    const p = paidBy.get(c.id);
    const s = shipBy.get(c.id);
    return [
      c.name, STATUS_LABEL[c.status], c.categories.map((x) => CREATOR_CATEGORY_LABEL[x as CreatorCategoryValue] ?? x).join(", ") || null, c.coupon,
      bps(e?.commissionPolicies[0]?.rateBps), bps(e?.couponAssignments[0]?.coupon.discountBps), e?.contractTemplate?.name ?? null, d(e?.contractStart), d(e?.contractEnd), CONTRACT_LABEL[c.contract.status],
      c.origin ? originText(c.origin) : (e?.source ?? null), d(e?.activatedAt), e ? (e.receivesAsIndividual ? "Pessoa física (CPF)" : "Empresa (CNPJ)") : null,
      c.email, c.phone, c.instagram ? `@${c.instagram.replace(/^@/, "")}` : null, c.tiktok, dk(c.birthDate), c.city, c.state, c.tags.map((t) => t.name).join(", ") || null, dk(c.lastOrder?.day ?? null),
      ...(money
        ? [
            c.stats ? { brl: c.stats.sales30Cents } : null, c.stats ? { brl: c.stats.commissionCents } : null, c.stats ? { brl: c.stats.salesCents } : null, c.stats?.orders ?? null,
            { brl: balances.get(c.id) ?? 0 }, { brl: total.get(c.id) ?? 0 }, p?.count ?? 0, { brl: p?.cents ?? 0 }, d(p?.last ?? null),
          ] as XlsxCell[]
        : []),
      s?.delivered ?? 0, s?.open ?? 0, d(s?.last ?? null),
      ...(fiscal ? [a?.cpf ?? null, a?.cnpj ?? null, a?.taxRegime ?? null, a?.pixKey ?? null, a?.motherName ?? null] : []),
      ...(address ? [a?.addrZip ?? null, a?.addrStreet ?? null, a?.addrNumber ?? null, a?.addrComplement ?? null, a?.addrDistrict ?? null, a?.addrCity ?? null, a?.addrState ?? null] : []),
    ];
  });
  return { name: "Creators", rows: [head, ...rows] };
}

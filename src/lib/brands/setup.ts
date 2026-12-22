import type { PrismaClient } from "@/generated/prisma/client";
import { dayKey, isSetupDecision, setupDecisionBlock, type SetupFacts } from "@/domain";
import type { Actor } from "@/lib/auth/actor";
import { brandsWith } from "@/lib/auth/permissions";
import { hasAutentique } from "@/lib/autentique/credentials";

/**
 * D-BRANDSETUP: lê o que já existe na marca em preparação e grava as decisões do responsável (só super admin), uma a
 * uma e com histórico. Gravar uma decisão não aprova ninguém, não cria cupom e não manda mensagem.
 */

export class SetupError extends Error {}

const day = (d: Date | null) => d?.toISOString().slice(0, 10) ?? null;
const TEMPLATE_KEY = "influencer-inicial";

export async function setupFacts(prisma: PrismaClient, brandId: string, now = new Date()): Promise<SetupFacts> {
  const [b, managers, candidates, activeCreators, contractText, contractAccount] = await Promise.all([
    prisma.brand.findUniqueOrThrow({
      where: { id: brandId },
      select: {
        name: true, timezone: true, setupPending: true, creatorGoal: true, creatorProfile: true, defaultCommissionBps: true, defaultDiscountBps: true,
        releaseMinCents: true, releaseBasis: true, welcomeOneIds: true, shipFrom: true, productRequestsPausedAt: true, legalName: true, nfTakerDocument: true,
        nfServiceCode: true, financeEmail: true, whatsappInstance: true, intakeUrl: true, launchOn: true, productDueOn: true,
        integrations: { where: { kind: "SHOPIFY" }, select: { status: true } },
        _count: { select: { products: { where: { active: true } }, termsVersions: true, contractTemplates: { where: { documentKind: "INFLUENCER" } } } },
      },
    }),
    prisma.user.count({ where: { disabledAt: null, roleGrants: { some: { brandId } } } }),
    prisma.creatorApplication.count({ where: { brandId, status: "NEW" } }),
    prisma.creator.count({ where: { brandId, status: "ACTIVE" } }),
    prisma.contractDocument.count({ where: { brandId, kind: { startsWith: "INFLUENCER" } } }),
    hasAutentique(prisma, brandId),
  ]);
  const zip = b.shipFrom && typeof b.shipFrom === "object" ? (b.shipFrom as Record<string, unknown>).zip : null;
  return {
    brandName: b.name,
    pending: b.setupPending,
    managers,
    candidates,
    activeCreators,
    creatorGoal: b.creatorGoal,
    creatorProfile: b.creatorProfile,
    commissionBps: b.defaultCommissionBps,
    discountBps: b.defaultDiscountBps,
    releaseMinCents: b.releaseMinCents,
    releaseBasis: b.releaseBasis,
    storeConnected: b.integrations[0]?.status === "CONNECTED",
    products: b._count.products,
    welcomeProducts: b.welcomeOneIds.length,
    shipFrom: typeof zip === "string" && zip.length > 0,
    paused: b.productRequestsPausedAt !== null,
    company: Boolean(b.legalName && b.nfTakerDocument),
    nfService: Boolean(b.nfServiceCode),
    financeEmail: Boolean(b.financeEmail),
    contractText: contractText > 0,
    contractTemplate: b._count.contractTemplates > 0,
    contractAccount,
    terms: b._count.termsVersions > 0,
    whatsapp: Boolean(b.whatsappInstance),
    intakeUrl: b.intakeUrl,
    launchOn: day(b.launchOn),
    productDueOn: day(b.productDueOn),
    today: dayKey(now, b.timezone),
  };
}

function percent(raw: string): number {
  const t = raw.trim().replace("%", "").replace(",", ".");
  const bps = /^\d{1,2}(\.\d{1,2})?$/.test(t) ? Math.round(Number(t) * 100) : 0;
  if (bps < 1 || bps > 5000) throw new SetupError("Digite uma porcentagem entre 0,01% e 50% (ex.: 12,5).");
  return bps;
}

function reais(raw: string): number {
  const t = raw.replace(/R\$|\s/g, "").replace(/\.(?=\d{3}(\D|$))/g, "").replace(",", ".");
  const cents = /^\d{1,6}(\.\d{1,2})?$/.test(t) ? Math.round(Number(t) * 100) : 0;
  if (cents < 1) throw new SetupError("Digite o mínimo em reais (ex.: 250).");
  return cents;
}

/** Grava uma decisão. `value`: porcentagem, reais, meses ou texto, conforme a decisão; `basis`: em que o mínimo conta. */
export async function decideSetup(prisma: PrismaClient, actor: Actor | null, brandId: string, input: { decision: string; value?: string; basis?: string }, now = new Date()) {
  if (!actor || brandsWith(actor.grants, "staff.manage") !== "ALL") throw new SetupError("Só o super admin define as regras da marca.");
  const { decision } = input;
  if (!isSetupDecision(decision)) throw new SetupError("Decisão desconhecida.");
  const facts = await setupFacts(prisma, brandId, now);
  if (!facts.pending.includes("OPEN")) throw new SetupError("As aprovações já foram liberadas. Mude as regras em Marcas.");
  const block = setupDecisionBlock(facts, decision);
  if (block) throw new SetupError(block);
  const value = (input.value ?? "").trim();
  let data: Record<string, string | number> = {};
  let months: number | null = null;
  if (decision === "PROFILE") {
    const text = value.replace(/\s+/g, " ").slice(0, 160);
    if (text.length < 3) throw new SetupError("Escreva a faixa de seguidores.");
    data = { creatorProfile: text };
  } else if (decision === "COMMISSION") data = { defaultCommissionBps: percent(value) };
  else if (decision === "DISCOUNT") data = { defaultDiscountBps: percent(value) };
  else if (decision === "PAYMENT") {
    if (input.basis !== "SALES" && input.basis !== "COMMISSION") throw new SetupError("Escolha se o mínimo conta em vendas ou em comissão.");
    const min = reais(value);
    data = { releaseMinCents: min, releaseMinPrescriberCents: min, releaseBasis: input.basis };
  } else if (decision === "CONTRACT") {
    months = /^\d{1,2}$/.test(value) ? Number(value) : -1;
    if (months < 0 || months > 60) throw new SetupError("Digite a duração em meses, de 0 (sem prazo) a 60.");
  }
  await prisma.$transaction(async (tx) => {
    // Duas pessoas ao mesmo tempo: a segunda espera a primeira e lê a lista já atualizada.
    const [row] = await tx.$queryRaw<{ setupPending: string[] }[]>`SELECT "setupPending" FROM "Brand" WHERE "id" = ${brandId} FOR UPDATE`;
    const pending = row!.setupPending.filter((d) => d !== decision);
    if (decision === "OPEN" && pending.length) throw new SetupError("Outra decisão voltou a ficar pendente. Recarregue a página.");
    await tx.brand.update({ where: { id: brandId }, data: { ...data, setupPending: pending } });
    if (months !== null)
      await tx.contractTemplate.upsert({
        where: { brandId_key: { brandId, key: TEMPLATE_KEY } },
        create: { brandId, key: TEMPLATE_KEY, name: "Influencer", documentKind: "INFLUENCER", months, releaseMinCents: facts.releaseMinCents },
        update: { months, releaseMinCents: facts.releaseMinCents },
      });
    // O mínimo mudou depois do contrato confirmado: a versão do contrato acompanha.
    if (decision === "PAYMENT") await tx.contractTemplate.updateMany({ where: { brandId, key: TEMPLATE_KEY }, data: { releaseMinCents: data.releaseMinCents as number } });
    await tx.auditLog.create({
      data: { brandId, actorType: "USER", actorId: actor.userId, action: "brand.setup", entity: "Brand", entityId: brandId, after: { decision, ...data, ...(months !== null && { months }) } },
    });
  });
}

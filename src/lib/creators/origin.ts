import { Prisma, type PrismaClient } from "@/generated/prisma/client";
import { MANUAL_ORIGIN_KINDS, originFromApplication, originKey, UNKNOWN_ORIGIN, type Origin, type OriginKind } from "@/domain";
import type { Actor } from "@/lib/auth/actor";
import { can } from "@/lib/auth/permissions";

/**
 * Origem das creators (D-ORIGIN): candidatura aprovada (formulário e hunter) ou, sem candidatura, a marcada na ficha.
 * Quem vê: Gestão, Leitura e super admin (`performance.view`). Quem marca: Gestão (`creators.edit`).
 */

export class OriginError extends Error {}

/** Origem de cada creator (Map por id). */
export async function originsFor(prisma: PrismaClient, creatorIds: readonly string[]): Promise<Map<string, Origin>> {
  if (!creatorIds.length) return new Map();
  const [apps, creators] = await Promise.all([
    prisma.creatorApplication.findMany({
      // D-RETURNAPP: a candidatura de volta (source = returned) não muda a origem.
      where: { creatorId: { in: [...creatorIds] }, source: { not: "returned" } },
      orderBy: { submittedAt: "asc" },
      select: { creatorId: true, source: true, submittedAt: true, campaignTag: true, heardFrom: true, hunterLink: { select: { user: { select: { id: true, name: true } } } }, _count: { select: { prospects: true } } },
    }),
    prisma.creator.findMany({ where: { id: { in: [...creatorIds] } }, select: { id: true, originKind: true, originNote: true, originHunter: { select: { id: true, name: true } } } }),
  ]);
  const out = new Map<string, Origin>();
  for (const a of apps) {
    if (!a.creatorId || out.has(a.creatorId)) continue; // a primeira inscrição vale
    out.set(a.creatorId, originFromApplication({ source: a.source, submittedAt: a.submittedAt, hunter: a.hunterLink?.user ?? null, prospected: a._count.prospects > 0, campaign: a.campaignTag, heardFrom: a.heardFrom }));
  }
  for (const c of creators) {
    if (out.has(c.id)) continue;
    out.set(c.id, c.originKind ? { kind: c.originKind as OriginKind, hunter: c.originHunter, day: null, manual: true, note: c.originNote } : UNKNOWN_ORIGIN);
  }
  return out;
}

/** Hunters da marca (para marcar a origem na ficha). */
export async function brandHunters(prisma: PrismaClient, brandId: string) {
  return prisma.user.findMany({
    where: { OR: [{ roleGrants: { some: { role: "HUNTER", brandId } } }, { hunterLinks: { some: { brandId } } }] },
    orderBy: { name: "asc" },
    select: { id: true, name: true },
  });
}

/** A Gestão marca a origem de quem não tem candidatura. `kind` vazio limpa. */
export async function setCreatorOrigin(prisma: PrismaClient, actor: Actor | null, creatorId: string, input: { kind: string; hunterId?: string | null; note?: string | null }) {
  const c = await prisma.creator.findUnique({ where: { id: creatorId }, select: { brandId: true, originKind: true, originHunterId: true, originNote: true } });
  if (!c) throw new OriginError("Creator não encontrada.");
  if (!actor || !can(actor.grants, "creators.edit", c.brandId)) throw new OriginError("Sem permissão.");
  if ((await prisma.creatorApplication.count({ where: { creatorId, source: { not: "returned" } } })) > 0) throw new OriginError("Esta creator veio de uma inscrição; a origem é a da inscrição.");
  const kind = input.kind.trim();
  if (kind && !MANUAL_ORIGIN_KINDS.includes(kind as OriginKind)) throw new OriginError("Origem inválida.");
  const note = input.note?.trim().replace(/\s+/g, " ").slice(0, 200) || null;
  let hunterId = kind === "HUNTER" ? input.hunterId || null : null;
  if (hunterId && !(await brandHunters(prisma, c.brandId)).some((h) => h.id === hunterId)) throw new OriginError("Hunter não encontrado nesta marca.");
  if (!kind) hunterId = null;
  const data = { originKind: kind || null, originHunterId: hunterId, originNote: kind ? note : null };
  await prisma.$transaction([
    prisma.creator.update({ where: { id: creatorId }, data }),
    prisma.auditLog.create({
      data: { brandId: c.brandId, actorType: "USER", actorId: actor.userId, action: "creator.origin", entity: "Creator", entityId: creatorId, before: { kind: c.originKind, hunterId: c.originHunterId, note: c.originNote }, after: data },
    }),
  ]);
}

export type OriginSummaryRow = {
  key: string;
  origin: Pick<Origin, "kind" | "hunter" | "campaign">;
  /** Inscrições recebidas por este canal (todas as datas). */
  applications: number;
  approved: number;
  active: number;
  salesCents: number;
  sellers: number;
  /** D-PERFBOARD: média de dias da entrada (cadastro da creator) até a 1ª venda paga; só quem vendeu depois de entrar. */
  daysToFirstSale: number | null;
  /** Quantas entram na média acima. */
  firstSales: number;
};

/** Resumo por origem (aba Origem do Desempenho): inscritas, aprovadas, ativas e vendas do mês. */
/** `range` (D-PERIODPICK): inscrições e aprovações das inscritas no período; sem ele, desde o início. */
export async function originSummary(prisma: PrismaClient, actor: Actor | null, brandId: string, salesByCreator: ReadonlyMap<string, number>, range?: { gte: Date; lt: Date }): Promise<OriginSummaryRow[]> {
  if (!actor || !can(actor.grants, "performance.view", brandId)) throw new OriginError("Sem permissão.");
  const [creators, apps] = await Promise.all([
    prisma.creator.findMany({ where: { brandId, archivedAt: null }, select: { id: true, status: true, createdAt: true } }),
    prisma.creatorApplication.findMany({
      where: { brandId, source: { not: "returned" }, ...(range ? { submittedAt: range } : {}) },
      select: { source: true, submittedAt: true, status: true, campaignTag: true, hunterLink: { select: { user: { select: { id: true, name: true } } } }, _count: { select: { prospects: true } } },
    }),
  ]);
  const [origins, firsts] = await Promise.all([
    originsFor(prisma, creators.map((c) => c.id)),
    // 1ª venda paga (não cancelada, não teste) de cada creator.
    prisma.$queryRaw<{ creatorId: string; first: Date }[]>(Prisma.sql`
      SELECT a."creatorId", MIN(o."paidAt") AS first
      FROM "OrderAttribution" a JOIN "Order" o ON o.id = a."orderId"
      WHERE a."brandId" = ${brandId} AND o."paidAt" IS NOT NULL AND o."cancelledAt" IS NULL AND o.test = false
        AND o."financialStatus" IN ('PAID', 'PARTIALLY_REFUNDED')
      GROUP BY a."creatorId"`),
  ]);
  const firstOf = new Map(firsts.map((f) => [f.creatorId, f.first]));
  const daysSum = new Map<string, number>();
  const rows = new Map<string, OriginSummaryRow>();
  const row = (o: Pick<Origin, "kind" | "hunter" | "campaign">) => {
    const key = originKey(o);
    if (!rows.has(key)) rows.set(key, { key, origin: { kind: o.kind, hunter: o.hunter, campaign: o.campaign ?? null }, applications: 0, approved: 0, active: 0, salesCents: 0, sellers: 0, daysToFirstSale: null, firstSales: 0 });
    return rows.get(key)!;
  };
  for (const a of apps) {
    const r = row(originFromApplication({ source: a.source, submittedAt: a.submittedAt, hunter: a.hunterLink?.user ?? null, prospected: a._count.prospects > 0, campaign: a.campaignTag }));
    r.applications++;
    if (a.status === "APPROVED") r.approved++;
  }
  for (const c of creators) {
    const r = row(origins.get(c.id) ?? UNKNOWN_ORIGIN);
    if (c.status === "ACTIVE") r.active++;
    const sales = salesByCreator.get(c.id) ?? 0;
    r.salesCents += sales;
    if (sales > 0) r.sellers++;
    // Importadas trazem vendas de antes do cadastro: essas não entram na média.
    const first = firstOf.get(c.id);
    if (first && first >= c.createdAt) {
      r.firstSales++;
      daysSum.set(r.key, (daysSum.get(r.key) ?? 0) + (first.getTime() - c.createdAt.getTime()) / 86_400_000);
    }
  }
  for (const r of rows.values()) if (r.firstSales) r.daysToFirstSale = Math.round(daysSum.get(r.key)! / r.firstSales);
  return [...rows.values()].sort((a, b) => b.salesCents - a.salesCents || b.active - a.active || b.applications - a.applications);
}

export const canSeeOrigin = (actor: Actor | null, brandId: string) => Boolean(actor && can(actor.grants, "performance.view", brandId));

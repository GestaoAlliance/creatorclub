import type { PrismaClient } from "@/generated/prisma/client";
import {
  LADDER_KEYS, addDaysKey, dayKey, levelName, monthKey, notices, monthProgress, movement, nextLevel, previousMonthKey, rankPositions, sortTiers, startOfLocalDay, tiersProblem,
  type LadderKey, type LadderLevelKey, type LadderTier, type Notice,
} from "@/domain";
import { PAID_FINANCIAL } from "@/domain/sales";
import { notify } from "@/lib/notifications/notify";
import type { Actor } from "@/lib/auth/actor";
import { can } from "@/lib/auth/permissions";
import { lastClosedMonth } from "@/lib/commission/release";

/**
 * D-LADDER: Escada de Crescimento. As vendas do mês são as mesmas do ranking de Vendas (valor dos produtos dos pedidos
 * pagos com o cupom ou link dela, pela data do pagamento, sem cancelados nem teste). Ficam fora: creators só UGC,
 * desligadas e arquivadas. A revisão do dia 1º (depois do fechamento) grava o resultado de cada creator e define o
 * nível do mês que começa (`LadderMonth.level`).
 */
export class LadderError extends Error {}

export async function ladderTiers(prisma: PrismaClient, brandId: string): Promise<LadderTier[]> {
  const rows = await prisma.ladderLevel.findMany({ where: { brandId }, select: { key: true, name: true, minCents: true, color: true, benefits: true, commissionBps: true } });
  return sortTiers(rows.filter((r) => (LADDER_KEYS as readonly string[]).includes(r.key)).map((r) => ({ ...r, key: r.key as LadderKey })));
}

/** UGC (contrato por vídeo) fica fora da Escada; quem é UGC e também influencer/prescritor participa. */
const inLadder = (categories: readonly string[]) => categories.some((c) => c !== "UGC");

export type MonthSale = { creatorId: string; salesCents: number; orders: number; reachedAt: Date | null };

/** Creators da Escada na marca e as vendas de cada uma no mês (AAAA-MM). */
export async function ladderMonthSales(prisma: PrismaClient, brandId: string, month: string, timeZone: string, until?: Date) {
  const gte = startOfLocalDay(`${month}-01`, timeZone);
  const end = startOfLocalDay(`${nextMonthFirst(month)}`, timeZone);
  /** `until`: só o que foi pago antes deste instante (o ranking de ontem, para os avisos de posição). */
  const lt = until && until < end ? until : end;
  const [creators, orders] = await Promise.all([
    prisma.creator.findMany({
      where: { brandId, archivedAt: null, status: { not: "DEACTIVATED" }, awaitingContractAt: null },
      select: { id: true, categories: true, account: { select: { name: true, instagram: true } } },
    }),
    prisma.order.findMany({
      where: { brandId, cancelledAt: null, test: false, financialStatus: { in: [...PAID_FINANCIAL] }, paidAt: { gte, lt }, attribution: { isNot: null } },
      select: { subtotalCents: true, paidAt: true, attribution: { select: { creatorId: true } } },
    }),
  ]);
  const eligible = creators.filter((c) => inLadder(c.categories));
  const sales = new Map<string, MonthSale>(eligible.map((c) => [c.id, { creatorId: c.id, salesCents: 0, orders: 0, reachedAt: null }]));
  for (const o of orders) {
    const s = sales.get(o.attribution!.creatorId);
    if (!s) continue;
    s.salesCents += o.subtotalCents;
    s.orders++;
    if (o.paidAt && (!s.reachedAt || o.paidAt > s.reachedAt)) s.reachedAt = o.paidAt;
  }
  return { creators: eligible, sales };
}

function nextMonthFirst(month: string): string {
  const [y, m] = month.split("-").map(Number) as [number, number];
  return m === 12 ? `${y + 1}-01-01` : `${y}-${String(m + 1).padStart(2, "0")}-01`;
}

/** Nível que vale agora para cada creator: o gravado na última revisão (mês fechado); sem revisão, sem nível. */
async function levelsNow(prisma: PrismaClient, brandId: string, closedMonth: string): Promise<Map<string, LadderLevelKey>> {
  const rows = await prisma.ladderMonth.findMany({ where: { brandId, month: closedMonth }, select: { creatorId: true, level: true } });
  return new Map(rows.map((r) => [r.creatorId, r.level as LadderLevelKey]));
}

/**
 * Revisão de um mês fechado (`month`): grava, para cada creator da Escada, vendas, posição, o nível que valia e o novo.
 * Idempotente (uma linha por creator e mês). Devolve quantas linhas gravou.
 */
export async function reviewLadderMonth(prisma: PrismaClient, brandId: string, month: string, now = new Date()): Promise<number> {
  const brand = await prisma.brand.findUniqueOrThrow({ where: { id: brandId }, select: { timezone: true, ladderFrom: true } });
  if (!brand.ladderFrom || month < brand.ladderFrom) return 0;
  const tiers = await ladderTiers(prisma, brandId);
  if (tiersProblem(tiers)) return 0;
  const [{ creators, sales }, before, brandInfo] = await Promise.all([
    ladderMonthSales(prisma, brandId, month, brand.timezone),
    levelsNow(prisma, brandId, previousMonthKey(month)),
    prisma.brand.findUniqueOrThrow({ where: { id: brandId }, select: { name: true } }),
  ]);
  const firstName = new Map(creators.map((c) => [c.id, c.account.name.trim().split(/\s+/)[0] ?? c.account.name]));
  const positions = rankPositions([...sales.values()]);
  const data = [...sales.values()].map((s) => {
    const previousLevel = before.get(s.creatorId) ?? null;
    const computed = nextLevel(previousLevel, s.salesCents, tiers);
    return { brandId, creatorId: s.creatorId, month, salesCents: s.salesCents, orders: s.orders, position: positions.get(s.creatorId) ?? null, previousLevel, computedLevel: computed, level: computed };
  });
  return prisma.$transaction(async (tx) => {
    const { count } = await tx.ladderMonth.createMany({ data, skipDuplicates: true });
    if (count > 0) {
      // D-LADDER: "subiu" e "desceu" vão para o portal e o WhatsApp (textos aprovados em 2026-12-04); quem manteve, nada.
      const newMonth = nextMonthFirst(month).slice(0, 7);
      const byKey = new Map(tiers.map((t) => [t.key, t]));
      const rows = data.flatMap((d) => {
        const move = movement(d.previousLevel as LadderLevelKey, d.level);
        const first = firstName.get(d.creatorId) ?? "";
        if (move === "subiu") {
          const t = byKey.get(d.level as LadderKey)!;
          return [{ brandId, creatorId: d.creatorId, notice: notices.ladderUp(month, first, brandInfo.name, t.name, t.benefits) }];
        }
        if (move === "desceu") {
          const prev = byKey.get(d.previousLevel as LadderKey)!;
          return [{ brandId, creatorId: d.creatorId, notice: notices.ladderDown(month, newMonth, first, brandInfo.name, levelName(d.level, tiers), prev.name, prev.minCents) }];
        }
        return [];
      });
      await notify(tx, rows);
      const counts = Object.fromEntries(["OURO", "PRATA", "BRONZE", null].map((k) => [k ?? "SEM", data.filter((d) => d.level === k).length]));
      const moves = { subiu: data.filter((d) => movement(d.previousLevel, d.level) === "subiu").length, desceu: data.filter((d) => movement(d.previousLevel, d.level) === "desceu").length };
      await tx.auditLog.create({ data: { brandId, actorType: "JOB", actorId: "system:ladder", action: "ladder.reviewed", entity: "Brand", entityId: brandId, after: { month, rows: count, counts, ...moves, at: now.toISOString() } } });
    }
    return count;
  });
}

/** Worker (a cada passada): revisa o último mês fechado de cada marca com a Escada ligada, uma vez. */
export async function runDueLadderReviews(prisma: PrismaClient, now = new Date()): Promise<number> {
  const brands = await prisma.brand.findMany({ where: { archivedAt: null, ladderFrom: { not: null } }, select: { id: true, timezone: true, ladderFrom: true } });
  let total = 0;
  for (const b of brands) {
    const month = lastClosedMonth(now, b.timezone);
    if (month < b.ladderFrom!) continue;
    if (await prisma.ladderMonth.findFirst({ where: { brandId: b.id, month }, select: { id: true } })) continue;
    total += await reviewLadderMonth(prisma, b.id, month, now);
  }
  return total;
}

export type LadderRow = {
  creatorId: string;
  name: string;
  instagram: string | null;
  /** Nível que vale no mês (da última revisão; ajuste manual incluído). */
  level: LadderLevelKey;
  manual: { reason: string; at: Date } | null;
  salesCents: number;
  orders: number;
  position: number | null;
  /** Nível que as vendas do mês já alcançaram e o que a revisão daria se o mês fechasse agora. */
  reached: LadderLevelKey;
  projected: LadderLevelKey;
  nextMissingCents: number | null;
  nextKey: LadderKey | null;
  keepMissingCents: number | null;
  close: boolean;
};

/**
 * Tela da Escada (equipe): o mês corrente ao vivo, com o nível que vale, quanto falta e a simulação da próxima
 * revisão; e o resultado da última revisão (contagem e quem subiu/desceu).
 */
export async function ladderBoard(prisma: PrismaClient, actor: Actor | null, brandId: string, now = new Date()) {
  if (!actor || !can(actor.grants, "creators.view", brandId) || !can(actor.grants, "money.view", brandId)) throw new LadderError("Sem permissão.");
  const brand = await prisma.brand.findUniqueOrThrow({ where: { id: brandId }, select: { timezone: true, ladderFrom: true } });
  const tiers = await ladderTiers(prisma, brandId);
  const tz = brand.timezone;
  const month = monthKey(now, tz);
  const closed = lastClosedMonth(now, tz);
  const [{ creators, sales }, review, last] = await Promise.all([
    ladderMonthSales(prisma, brandId, month, tz),
    prisma.ladderMonth.findMany({ where: { brandId, month: closed }, select: { creatorId: true, level: true, previousLevel: true, salesCents: true, position: true, manualReason: true, manualAt: true } }),
    prisma.ladderMonth.findFirst({ where: { brandId }, orderBy: { month: "desc" }, select: { month: true } }),
  ]);
  const byReview = new Map(review.map((r) => [r.creatorId, r]));
  const positions = rankPositions([...sales.values()]);
  const ok = !tiersProblem(tiers);
  const rows: LadderRow[] = creators.map((c) => {
    const s = sales.get(c.id)!;
    const r = byReview.get(c.id);
    const level = (r?.level ?? null) as LadderLevelKey;
    const p = ok ? monthProgress(level, s.salesCents, tiers) : null;
    return {
      creatorId: c.id,
      name: c.account.name,
      instagram: c.account.instagram,
      level,
      manual: r?.manualReason && r.manualAt ? { reason: r.manualReason, at: r.manualAt } : null,
      salesCents: s.salesCents,
      orders: s.orders,
      position: positions.get(c.id) ?? null,
      reached: p?.reached ?? null,
      projected: ok ? nextLevel(level, s.salesCents, tiers) : null,
      nextMissingCents: p?.next?.missingCents ?? null,
      nextKey: p?.next?.key ?? null,
      keepMissingCents: p?.toKeep ?? null,
      close: p?.close ?? false,
    };
  });
  rows.sort((a, b) => (a.position ?? Infinity) - (b.position ?? Infinity) || a.name.localeCompare(b.name, "pt-BR"));
  const lastReview = review.length
    ? {
        month: closed,
        moves: review.map((r) => ({ creatorId: r.creatorId, move: movement(r.previousLevel as LadderLevelKey, r.level as LadderLevelKey), from: r.previousLevel as LadderLevelKey, to: r.level as LadderLevelKey })),
      }
    : null;
  return {
    enabled: Boolean(brand.ladderFrom),
    ladderFrom: brand.ladderFrom,
    tiers,
    tiersProblem: tiersProblem(tiers),
    month,
    /** Mês cuja revisão define o nível de agora (último mês fechado) e o mês da próxima revisão. */
    closedMonth: closed,
    lastReviewedMonth: last?.month ?? null,
    firstReviewDay: brand.ladderFrom ? `${nextMonthFirst(brand.ladderFrom)}` : null,
    rows,
    counts: {
      now: countLevels(rows.map((r) => r.level)),
      projected: countLevels(rows.map((r) => r.projected)),
    },
    lastReview,
    canEdit: can(actor.grants, "creators.edit", brandId),
  };
}

function countLevels(levels: readonly LadderLevelKey[]) {
  return { OURO: levels.filter((l) => l === "OURO").length, PRATA: levels.filter((l) => l === "PRATA").length, BRONZE: levels.filter((l) => l === "BRONZE").length, SEM: levels.filter((l) => l === null).length };
}

/** Ajuste manual do nível que vale agora (Gestão, com motivo). Só depois da primeira revisão. */
export async function setLadderLevel(prisma: PrismaClient, actor: Actor | null, creatorId: string, level: LadderLevelKey, reason: string, now = new Date()) {
  const creator = await prisma.creator.findUnique({ where: { id: creatorId }, select: { brandId: true, brand: { select: { timezone: true } } } });
  if (!creator) throw new LadderError("Creator não encontrada.");
  if (!actor || !can(actor.grants, "creators.edit", creator.brandId)) throw new LadderError("Só a Gestão muda o nível.");
  const why = reason.trim().replace(/\s+/g, " ");
  if (why.length < 5) throw new LadderError("Escreva o motivo da mudança.");
  if (level !== null && !(LADDER_KEYS as readonly string[]).includes(level)) throw new LadderError("Nível inválido.");
  const month = lastClosedMonth(now, creator.brand.timezone);
  const row = await prisma.ladderMonth.findUnique({ where: { creatorId_month: { creatorId, month } }, select: { id: true, level: true } });
  if (!row) throw new LadderError("A Escada ainda não teve a revisão deste mês para esta creator. O ajuste fica disponível depois da revisão do dia 1º.");
  await prisma.$transaction([
    prisma.ladderMonth.update({ where: { id: row.id }, data: { level, manualReason: why, manualById: actor.userId, manualAt: now } }),
    prisma.auditLog.create({ data: { brandId: creator.brandId, actorType: "USER", actorId: actor.userId, action: "ladder.manual_level", entity: "Creator", entityId: creatorId, before: { month, level: row.level }, after: { month, level, reason: why } } }),
  ]);
}



export type TierInput = { key: LadderKey; name: string; minCents: number; benefits: string[] };

/**
 * Gestão muda as faixas da marca (nome, mínimo de vendas e benefícios de cada nível). Vale para a próxima revisão do
 * dia 1º; o que já foi revisado fica como está (o histórico guarda o nível, não a faixa).
 */
export async function saveLadderTiers(prisma: PrismaClient, actor: Actor | null, brandId: string, input: readonly TierInput[]) {
  if (!actor || !can(actor.grants, "creators.edit", brandId)) throw new LadderError("Só a Gestão muda as faixas.");
  const clean = input.map((t) => ({
    key: t.key,
    name: t.name.trim().replace(/\s+/g, " "),
    minCents: Math.round(t.minCents),
    benefits: t.benefits.map((b) => b.trim().replace(/\s+/g, " ")).filter(Boolean),
  }));
  if (clean.some((t) => !(LADDER_KEYS as readonly string[]).includes(t.key))) throw new LadderError("Nível inválido.");
  if (clean.some((t) => t.name.length < 2)) throw new LadderError("Dê um nome a cada nível.");
  if (clean.some((t) => !Number.isFinite(t.minCents))) throw new LadderError("Mínimo inválido.");
  const problem = tiersProblem(clean);
  if (problem) throw new LadderError(problem);
  const before = await prisma.ladderLevel.findMany({ where: { brandId }, select: { key: true, name: true, minCents: true, benefits: true } });
  await prisma.$transaction(async (tx) => {
    for (const t of clean) {
      const sortOrder = LADDER_KEYS.indexOf(t.key) + 1;
      const color = t.key === "BRONZE" ? "#B87333" : t.key === "PRATA" ? "#9CA3AF" : "#D4A017";
      await tx.ladderLevel.upsert({
        where: { brandId_key: { brandId, key: t.key } },
        create: { brandId, key: t.key, name: t.name, minCents: t.minCents, benefits: t.benefits, sortOrder, color },
        update: { name: t.name, minCents: t.minCents, benefits: t.benefits },
      });
    }
    await tx.auditLog.create({ data: { brandId, actorType: "USER", actorId: actor.userId, action: "ladder.tiers_saved", entity: "Brand", entityId: brandId, before: { tiers: before }, after: { tiers: clean } } });
  });
}

/** Nome mostrado às outras creators: primeiro nome e a inicial do último (privacidade: nunca o valor). */
export function publicName(name: string): string {
  const parts = name.trim().split(/\s+/);
  return parts.length > 1 ? `${parts[0]} ${parts[parts.length - 1]![0]!.toUpperCase()}.` : (parts[0] ?? name);
}

/**
 * Escada no portal (D-LADDER, parte 2): o nível dela, quanto falta, a posição e o ranking da marca. Das outras só
 * nome e posição, nunca o valor. Cada marca tem a sua Escada (o portal já é por marca). null: fora da Escada (UGC,
 * desligada, marca sem Escada ou faixas incompletas).
 */
export async function portalLadder(prisma: PrismaClient, ctx: { creatorId: string; brand: { id: string }; ugcOnly: boolean; status: string }, now = new Date()) {
  if (ctx.ugcOnly || ctx.status === "DEACTIVATED") return null;
  const brand = await prisma.brand.findUniqueOrThrow({ where: { id: ctx.brand.id }, select: { timezone: true, ladderFrom: true } });
  if (!brand.ladderFrom) return null;
  const tiers = await ladderTiers(prisma, ctx.brand.id);
  if (tiersProblem(tiers)) return null;
  const tz = brand.timezone;
  const month = monthKey(now, tz);
  const closed = lastClosedMonth(now, tz);
  const [{ creators, sales }, mine] = await Promise.all([
    ladderMonthSales(prisma, ctx.brand.id, month, tz),
    prisma.ladderMonth.findUnique({ where: { creatorId_month: { creatorId: ctx.creatorId, month: closed } }, select: { level: true, previousLevel: true } }),
  ]);
  const me = sales.get(ctx.creatorId);
  if (!me) return null;
  const level = (mine?.level ?? null) as LadderLevelKey;
  const positions = rankPositions([...sales.values()]);
  const progress = monthProgress(level, me.salesCents, tiers);
  const names = new Map(creators.map((c) => [c.id, c.account.name]));
  const ranking = [...positions.entries()]
    .sort((a, b) => a[1] - b[1])
    .map(([id, position]) => ({ position, name: publicName(names.get(id) ?? ""), id, me: id === ctx.creatorId }));
  return {
    month,
    tiers: tiers.map((t) => ({ key: t.key, name: t.name, minCents: t.minCents, color: t.color, benefits: t.benefits })),
    level,
    /** Mudança na última revisão (só para ela). */
    lastMove: mine ? { move: movement(mine.previousLevel as LadderLevelKey, level), from: mine.previousLevel as LadderLevelKey } : null,
    salesCents: me.salesCents,
    orders: me.orders,
    position: positions.get(ctx.creatorId) ?? null,
    ranked: ranking.length,
    notYet: sales.size - ranking.length,
    ranking,
    reached: progress.reached,
    next: progress.next,
    keepMissingCents: progress.toKeep,
    close: progress.close,
    projected: nextLevel(level, me.salesCents, tiers),
    reviewed: Boolean(mine) || (await prisma.ladderMonth.count({ where: { brandId: ctx.brand.id } })) > 0,
    firstReviewDay: nextMonthFirst(brand.ladderFrom),
    nextReviewDay: nextMonthFirst(month),
  };
}
export type PortalLadder = NonNullable<Awaited<ReturnType<typeof portalLadder>>>;


/**
 * D-LADDER: avisos do dia (só no sininho do portal), na rodada diária de avisos da marca. Compara o ranking de agora
 * com o do fim de ontem: subiu de posição, ou alguém passou na frente (nome da que ficou logo acima, sem valores). Um
 * dos dois por dia. E "falta pouco" (até 10% do próximo nível), uma vez por nível no mês. No dia 1º não há (o mês
 * recomeça).
 */
export async function ladderDailyNotices(prisma: PrismaClient, brand: { id: string; timezone: string }, now = new Date()) {
  const tz = brand.timezone;
  const b = await prisma.brand.findUniqueOrThrow({ where: { id: brand.id }, select: { name: true, ladderFrom: true } });
  const month = monthKey(now, tz);
  const day = dayKey(now, tz);
  if (!b.ladderFrom || month < b.ladderFrom || day.endsWith("-01")) return [];
  const tiers = await ladderTiers(prisma, brand.id);
  if (tiersProblem(tiers)) return [];
  // Posição: o dia de ontem inteiro (fim de ontem contra fim de anteontem), para nenhuma venda ficar de fora entre
  // um aviso e o seguinte. "Falta pouco" usa as vendas até agora.
  const [today, endYesterday, endBefore, levels] = await Promise.all([
    ladderMonthSales(prisma, brand.id, month, tz, now),
    ladderMonthSales(prisma, brand.id, month, tz, startOfLocalDay(day, tz)),
    ladderMonthSales(prisma, brand.id, month, tz, startOfLocalDay(addDaysKey(day, -1), tz)),
    levelsNow(prisma, brand.id, lastClosedMonth(now, tz)),
  ]);
  const posNow = rankPositions([...endYesterday.sales.values()]);
  const posPrev = rankPositions([...endBefore.sales.values()]);
  const names = new Map(today.creators.map((c) => [c.id, c.account.name]));
  const out: { brandId: string; creatorId: string; notice: Notice }[] = [];
  for (const [id, now_] of posNow) {
    const prev = posPrev.get(id);
    if (prev !== undefined && now_ < prev) out.push({ brandId: brand.id, creatorId: id, notice: notices.ladderPositionUp(day, now_, b.name) });
    else if (prev !== undefined && now_ > prev) {
      // Quem passou: estava atrás dela (ou fora do ranking) ontem e está na frente agora; vale a que ficou logo acima.
      const passers = [...posNow.entries()].filter(([o, p]) => o !== id && p < now_ && (posPrev.get(o) === undefined || posPrev.get(o)! > prev));
      const closest = passers.sort((a, z) => z[1] - a[1])[0];
      if (closest) out.push({ brandId: brand.id, creatorId: id, notice: notices.ladderPassed(day, publicName(names.get(closest[0]) ?? ""), now_, b.name) });
    }
  }
  for (const s of today.sales.values()) {
    const p = monthProgress(levels.get(s.creatorId) ?? null, s.salesCents, tiers);
    if (p.close && p.next && s.salesCents > 0) out.push({ brandId: brand.id, creatorId: s.creatorId, notice: notices.ladderClose(month, p.next.key, p.next.name, p.next.missingCents) });
  }
  return out;
}

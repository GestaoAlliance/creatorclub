/**
 * D-LADDER (Escada de Crescimento; respostas da Fátima e do responsável em 2026-12-04): Bronze, Prata e Ouro por
 * marca, pelas vendas do mês fechado (pela data do pagamento). A revisão do dia 1º define o nível do mês que começa:
 * sobe direto para o nível das vendas (mesmo pulando); desce no máximo um nível por mês; sem nenhuma venda, volta para
 * "sem nível". Regras puras: o banco e a tela só usam o que sai daqui.
 */

export const LADDER_KEYS = ["BRONZE", "PRATA", "OURO"] as const;
export type LadderKey = (typeof LADDER_KEYS)[number];
/** `null` = sem nível. */
export type LadderLevelKey = LadderKey | null;

export type LadderTier = { key: LadderKey; name: string; minCents: number; color: string; benefits: readonly string[]; commissionBps: number | null };

/** Níveis em ordem crescente de mínimo (a ordem da marca pode vir trocada do banco). */
export function sortTiers<T extends { minCents: number }>(tiers: readonly T[]): T[] {
  return [...tiers].sort((a, b) => a.minCents - b.minCents);
}

/** Faixas válidas: os três níveis, mínimos positivos e crescentes (Bronze < Prata < Ouro). */
export function tiersProblem(tiers: readonly { key: string; minCents: number }[]): string | null {
  const by = new Map(tiers.map((t) => [t.key, t.minCents]));
  for (const k of LADDER_KEYS) if (!by.has(k)) return `Falta o nível ${k}.`;
  const [b, p, o] = LADDER_KEYS.map((k) => by.get(k)!);
  if (!(b! > 0)) return "O Bronze precisa de um mínimo acima de zero.";
  if (!(p! > b!)) return "O mínimo do Prata precisa ser maior que o do Bronze.";
  if (!(o! > p!)) return "O mínimo do Ouro precisa ser maior que o do Prata.";
  return null;
}

/** Nível que as vendas do mês alcançam (o mais alto cujo mínimo foi atingido). */
export function levelForSales(salesCents: number, tiers: readonly { key: LadderKey; minCents: number }[]): LadderLevelKey {
  let level: LadderLevelKey = null;
  for (const t of sortTiers(tiers)) if (salesCents >= t.minCents) level = t.key;
  return level;
}

const rank = (k: LadderLevelKey) => (k === null ? 0 : LADDER_KEYS.indexOf(k) + 1);
const keyOf = (r: number): LadderLevelKey => (r <= 0 ? null : LADDER_KEYS[Math.min(r, LADDER_KEYS.length) - 1]!);

/**
 * Nível do mês seguinte na revisão: sobe direto para o das vendas; desce no máximo um nível; sem venda, sem nível.
 * Ex.: Ouro com R$ 800 (abaixo do Bronze) desce para Prata; Ouro com R$ 0 volta para sem nível.
 */
export function nextLevel(previous: LadderLevelKey, salesCents: number, tiers: readonly { key: LadderKey; minCents: number }[]): LadderLevelKey {
  if (salesCents <= 0) return null;
  const bySales = levelForSales(salesCents, tiers);
  if (rank(bySales) >= rank(previous)) return bySales;
  return keyOf(rank(previous) - 1);
}

export function tierAbove(level: LadderLevelKey, tiers: readonly LadderTier[]): LadderTier | null {
  return sortTiers(tiers).find((t) => rank(t.key) === rank(level) + 1) ?? null;
}

/**
 * Progresso do mês corrente: quanto falta para cada degrau, para a creator e para a equipe.
 * - `toNext`: falta para chegar ao nível acima do que as vendas do mês já alcançaram (null no Ouro).
 * - `toKeep`: falta para as vendas do mês garantirem pelo menos o nível atual (null se já garantiu ou sem nível).
 */
export function monthProgress(current: LadderLevelKey, salesCents: number, tiers: readonly LadderTier[]) {
  const reached = levelForSales(salesCents, tiers);
  const next = tierAbove(reached, tiers);
  const currentTier = current ? (tiers.find((t) => t.key === current) ?? null) : null;
  return {
    reached,
    next: next ? { key: next.key, name: next.name, missingCents: next.minCents - salesCents, ratio: Math.min(1, salesCents / next.minCents) } : null,
    toKeep: currentTier && salesCents < currentTier.minCents ? currentTier.minCents - salesCents : null,
    /** Faltando menos de 10% do mínimo do próximo nível. */
    close: next ? next.minCents - salesCents <= Math.ceil(next.minCents / 10) : false,
  };
}

export type RankInput = { creatorId: string; salesCents: number; /** Instante em que chegou ao valor (desempate: quem chegou antes fica na frente). */ reachedAt: Date | null };

/** Posições do ranking da marca no mês (só quem vendeu). Empate: quem chegou primeiro ao valor fica na frente. */
export function rankPositions(rows: readonly RankInput[]): Map<string, number> {
  const sold = rows.filter((r) => r.salesCents > 0);
  sold.sort((a, b) => b.salesCents - a.salesCents || (a.reachedAt?.getTime() ?? Infinity) - (b.reachedAt?.getTime() ?? Infinity) || a.creatorId.localeCompare(b.creatorId));
  return new Map(sold.map((r, i) => [r.creatorId, i + 1]));
}

/** Movimento entre o nível que valia e o novo. */
export function movement(previous: LadderLevelKey, level: LadderLevelKey): "subiu" | "desceu" | "manteve" {
  return rank(level) > rank(previous) ? "subiu" : rank(level) < rank(previous) ? "desceu" : "manteve";
}

export const LADDER_NONE_LABEL = "Sem nível";

/** Valor digitado pela equipe em reais ("3.500", "3500,50", "R$ 1.000") em centavos; null se não for um valor. */
export function reaisInputToCents(text: string): number | null {
  const t = text.replace(/R\$|\s/g, "");
  if (!/^\d{1,3}(\.\d{3})*(,\d{1,2})?$|^\d+(,\d{1,2})?$/.test(t)) return null;
  const [int, frac = ""] = t.replace(/\./g, "").split(",") as [string, string?];
  return Number(int) * 100 + Number((frac ?? "").padEnd(2, "0"));
}

/** Nome do nível para mostrar ("Sem nível" quando não tem). */
export function levelName(level: LadderLevelKey, tiers: readonly { key: LadderKey; name: string }[]): string {
  return level ? (tiers.find((t) => t.key === level)?.name ?? level) : LADDER_NONE_LABEL;
}

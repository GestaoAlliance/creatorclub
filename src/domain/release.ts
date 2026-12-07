import { DEFAULT_TIMEZONE, startOfLocalDay } from "./time";

/**
 * Liberação mensal da comissão (D-CONTRACT, contratos de influencer e prescritor).
 *
 * A comissão de um mês fica "a liberar" e é liberada no fechamento (dia 1 do mês seguinte) só quando as vendas
 * elegíveis acumuladas desde a última liberação atingem o mínimo do contrato. Sem atingir, as vendas acumulam para o
 * mês seguinte, até chegar lá. Uma liberação do mês M libera a comissão de todos os meses até M.
 */

export function nextMonthKey(month: string): string {
  const [y, m] = month.split("-").map(Number) as [number, number];
  return m === 12 ? `${y + 1}-01` : `${y}-${String(m + 1).padStart(2, "0")}`;
}

export function previousMonthKey(month: string): string {
  const [y, m] = month.split("-").map(Number) as [number, number];
  return m === 1 ? `${y - 1}-12` : `${y}-${String(m - 1).padStart(2, "0")}`;
}

/** Instante em que fecha o mês (início do dia 1 do mês seguinte, no fuso da marca). */
export function monthClosesAt(month: string, timeZone: string = DEFAULT_TIMEZONE): Date {
  return startOfLocalDay(`${nextMonthKey(month)}-01`, timeZone);
}

export type PlannedRelease = { month: string; salesCents: number; baseCents: number };

/**
 * D-MINBALANCE (responsável, 2026-12-07): o acumulado novo libera quando chega ao mínimo sozinho ou, somado ao saldo
 * que a creator já tem disponível para saque (`baseCents`, nunca negativo; saque pedido não conta), chega ao mínimo.
 * Só vale com comissão nova (acumulado > 0). `baseCents` = 0 mantém a regra antiga (marca que conta vendas).
 */
export function releaseReached(accumulatedCents: number, minCents: number, baseCents = 0): boolean {
  return accumulatedCents >= minCents || (accumulatedCents > 0 && accumulatedCents + Math.max(0, baseCents) >= minCents);
}

export type ReleaseStatus = {
  reached: boolean;
  /** Quanto falta (0 quando chegou, ou quando qualquer comissão nova já libera porque o saldo passa do mínimo). */
  missingCents: number;
  /** O saldo já liberado entra na conta (chegou ou falta menos por causa dele). */
  usesBalance: boolean;
  /** Acumulado + saldo usado, sobre o mínimo, até 100. */
  pct: number;
};

/** Situação do mínimo para as telas (portal, ficha, painel, fila e avisos): mesma regra do fechamento. */
export function releaseStatus(r: { accumulatedCents: number; minCents: number; baseCents?: number }): ReleaseStatus {
  const base = Math.max(0, r.baseCents ?? 0);
  const reached = releaseReached(r.accumulatedCents, r.minCents, base);
  const usesBalance = base > 0 && r.accumulatedCents < r.minCents;
  const sum = Math.max(0, r.accumulatedCents) + (usesBalance ? base : 0);
  return {
    reached,
    missingCents: reached ? 0 : Math.max(0, r.minCents - sum),
    usesBalance,
    pct: r.minCents > 0 ? Math.min(100, Math.round((sum / r.minCents) * 100)) : 100,
  };
}

/**
 * Liberações que o fechamento deve gravar, do mês seguinte à última liberação até `lastClosedMonth`.
 * `salesByMonth`: vendas (ou comissão) elegíveis da creator por mês do pagamento (D-MONTH).
 * `baseCents`: saldo disponível para saque no fechamento (D-MINBALANCE, só na marca que conta comissão); cada liberação
 * soma ao saldo das seguintes. Sem `baseCents`, a regra antiga (o acumulado chega ao mínimo sozinho).
 */
export function planReleases(input: {
  salesByMonth: ReadonlyMap<string, number>;
  releasedThrough: string | null;
  lastClosedMonth: string;
  minCents: number;
  baseCents?: number | undefined;
}): PlannedRelease[] {
  const { salesByMonth, releasedThrough, lastClosedMonth, minCents } = input;
  if (!Number.isSafeInteger(minCents) || minCents <= 0) throw new RangeError(`mínimo inválido: ${minCents}`);
  const pending = [...salesByMonth.keys()].filter((m) => releasedThrough === null || m > releasedThrough).sort();
  if (pending.length === 0) return [];
  const out: PlannedRelease[] = [];
  const withBase = input.baseCents !== undefined;
  let base = Math.max(0, input.baseCents ?? 0);
  let acc = 0;
  for (let m = pending[0]!; m <= lastClosedMonth; m = nextMonthKey(m)) {
    acc += salesByMonth.get(m) ?? 0;
    if (releaseReached(acc, minCents, base)) {
      out.push({ month: m, salesCents: acc, baseCents: acc >= minCents ? 0 : base });
      if (withBase) base += acc;
      acc = 0;
    }
  }
  return out;
}

/** Vendas acumuladas ainda não liberadas: depois da última liberação até `throughMonth` (o mês corrente). */
export function accumulatedSales(salesByMonth: ReadonlyMap<string, number>, releasedThrough: string | null, throughMonth: string): number {
  let acc = 0;
  for (const [m, cents] of salesByMonth) if ((releasedThrough === null || m > releasedThrough) && m <= throughMonth) acc += cents;
  return acc;
}

/**
 * Mínimo de vendas do contrato. D-CONTRACTVER: vale o modelo que a creator assinou (`null` no modelo = sem comissão,
 * ex.: UGC permuta). Sem modelo: prescritor tem o mínimo próprio da marca; os demais, o padrão da marca.
 */
export function releaseMinFor(
  categories: readonly string[],
  brand: { releaseMinCents: number; releaseMinPrescriberCents: number },
  template?: { releaseMinCents: number | null } | null,
): number | null {
  if (template) return template.releaseMinCents;
  return categories.includes("PRESCRITOR") ? brand.releaseMinPrescriberCents : brand.releaseMinCents;
}

import type { PrismaClient } from "@/generated/prisma/client";
import { computeBalance, entryMonth, isHeldByRelease, isMonthKey, monthKey, type Balance, type LedgerType, type MoneyWhyInput } from "@/domain";
import type { Actor } from "@/lib/auth/actor";
import { can } from "@/lib/auth/permissions";
import { openReservations, releaseProgress, releasedThroughFor, type ReleaseProgress } from "./release";

/**
 * Saldo e extrato da creator numa marca (E5.4). O saldo é a soma de todos os lançamentos (nunca cortado em zero,
 * D-NEG), separado em "a liberar" (comissão de mês ainda não liberado no fechamento, D-CONTRACT), "reservado" (saque
 * pedido) e "disponível".
 * O extrato é mostrado por mês: lançamento de pedido conta no mês do pagamento do pedido (D-MONTH).
 * Ver: `money.view` da marca. O portal da creator (E7) reaproveita esta leitura com o acesso dela.
 */

export class StatementError extends Error {}

export const LEDGER_LABEL: Record<LedgerType, string> = {
  COMMISSION: "Comissão",
  REVERSAL: "Estorno",
  WITHDRAWAL: "Saque",
  ADJUSTMENT: "Ajuste",
  PRIZE: "Prêmio de campanha",
  PURCHASE: "Compra com o saldo",
  OPENING_BALANCE: "Já pago antes do Creator Club",
};

export type StatementLine = {
  id: string;
  type: LedgerType;
  amountCents: number;
  createdAt: Date;
  availableAt: Date;
  held: boolean;
  orderName: string | null;
  orderPaidAt: Date | null;
  baseCents: number | null;
  rateBps: number | null;
  note: string | null;
};

export type Statement = {
  balance: Balance;
  /** Último mês com comissão liberada (D-CONTRACT); `null` = nenhum. */
  releasedThrough: string | null;
  /** Meses com lançamento, do mais recente ao mais antigo, com o total líquido de cada um. */
  months: { month: string; totalCents: number }[];
  month: string;
  lines: StatementLine[];
};

export type StatementLineWithMonth = StatementLine & { month: string };

/**
 * Lê o extrato inteiro de uma participação, sem checar acesso: quem chama já decidiu que pode (equipe com
 * `money.view` em `creatorStatement`; a própria creator no portal, E7).
 */
export async function readLedger(
  prisma: PrismaClient,
  creator: { id: string; brandId: string; brand: { timezone: string } },
  now: Date,
): Promise<Ledger> {
  const [entries, open, released] = await Promise.all([
    prisma.ledgerEntry.findMany({
      where: { creatorId: creator.id, brandId: creator.brandId },
      orderBy: [{ createdAt: "desc" }, { id: "desc" }],
      include: { order: { select: { name: true, paidAt: true } } },
    }),
    openReservations(prisma, { creatorId: creator.id, brandId: creator.brandId }),
    releasedThroughFor(prisma, [creator.id]),
  ]);
  const release = { releasedThrough: released.get(creator.id) ?? null };
  const lines = entries.map((e) => {
    const month = entryMonth({ createdAt: e.createdAt, orderPaidAt: e.order?.paidAt ?? null }, creator.brand.timezone);
    const line = { type: e.type, amountCents: e.amountCents, availableAt: e.availableAt, month };
    const isOrder = e.type === "COMMISSION" || e.type === "REVERSAL";
    return {
      id: e.id,
      type: e.type,
      amountCents: e.amountCents,
      createdAt: e.createdAt,
      availableAt: e.availableAt,
      held: e.amountCents > 0 && (isOrder ? isHeldByRelease(line, release) : e.availableAt > now),
      orderName: e.order?.name ?? null,
      orderPaidAt: e.order?.paidAt ?? null,
      baseCents: e.baseCents,
      rateBps: e.rateBps,
      note: e.note,
      month,
    };
  });
  return { balance: computeBalance(lines, open, now, release), lines, releasedThrough: release.releasedThrough };
}

export type Ledger = { balance: Balance; lines: StatementLineWithMonth[]; releasedThrough: string | null };

/**
 * D-OPENINGSPLIT: o "já pago antes do Creator Club" (saldo de abertura) fica numa aba própria do extrato, fora dos meses.
 * Antes ele aparecia no mês em que foi lançado (D-MONTH) e deixava esse mês negativo (ex.: novembro −R$ 1.178,07 com
 * R$ 90,46 de comissão). Só muda a apresentação: o saldo continua sendo a soma de tudo.
 */
export const OPENING_TAB = "ja-pago";

/** Nome da aba do extrato: "11/26" para um mês; o nome do já pago para a aba própria. */
export function statementTabLabel(key: string): string {
  return key === OPENING_TAB ? LEDGER_LABEL.OPENING_BALANCE : `${key.slice(5)}/${key.slice(2, 4)}`;
}

/** Mês do extrato ou a aba do já pago (vinda do endereço). */
export function isStatementTab(value: string): boolean {
  return value === OPENING_TAB || isMonthKey(value);
}

/** Extrato de um mês (ou da aba do já pago), com a lista de meses e o total líquido de cada um. */
export function statementForMonth(
  ledger: Ledger,
  month: string | undefined,
  fallbackMonth: string,
): Statement {
  const tabOf = (l: StatementLineWithMonth) => (l.type === "OPENING_BALANCE" ? OPENING_TAB : l.month);
  const totals = new Map<string, number>();
  for (const l of ledger.lines) totals.set(tabOf(l), (totals.get(tabOf(l)) ?? 0) + l.amountCents);
  const opening = totals.get(OPENING_TAB);
  totals.delete(OPENING_TAB);
  const months = [...totals.entries()].sort(([a], [b]) => (a < b ? 1 : -1)).map(([m, totalCents]) => ({ month: m, totalCents }));
  if (opening !== undefined) months.push({ month: OPENING_TAB, totalCents: opening });
  const chosen = month ?? months[0]?.month ?? fallbackMonth;
  return {
    balance: ledger.balance,
    releasedThrough: ledger.releasedThrough,
    months,
    month: chosen,
    lines: ledger.lines
      .filter((l) => tabOf(l) === chosen)
      .sort((a, b) => (b.orderPaidAt ?? b.createdAt).getTime() - (a.orderPaidAt ?? a.createdAt).getTime())
      .map(({ month: _m, ...l }) => l),
  };
}

/** D-WHYVALUE: o que as telas precisam para escrever "por que ela tem esse valor" (a liberar e disponível). */
export function moneyWhyInput(ledger: Ledger, release: ReleaseProgress, currentMonth: string): MoneyWhyInput {
  const isOrder = (t: LedgerType) => t === "COMMISSION" || t === "REVERSAL";
  return {
    entries: ledger.lines.map((l) => ({ type: l.type, amountCents: l.amountCents, month: l.month, held: !isOrder(l.type) && l.held })),
    releasedThrough: ledger.releasedThrough,
    balance: ledger.balance,
    currentMonth,
    release: { minCents: release.minCents, basis: release.basis, accumulatedCents: release.accumulatedCents, baseCents: release.baseCents },
  };
}

export async function creatorStatement(
  prisma: PrismaClient,
  actor: Actor | null,
  creatorId: string,
  opts: { month?: string; now?: Date } = {},
): Promise<Statement & { release: ReleaseProgress; why: MoneyWhyInput }> {
  const creator = await prisma.creator.findUnique({ where: { id: creatorId }, include: { brand: { select: { timezone: true } } } });
  if (!creator) throw new StatementError("Creator não encontrada.");
  if (!actor || !can(actor.grants, "money.view", creator.brandId)) throw new StatementError("Sem permissão.");
  if (opts.month !== undefined && !isStatementTab(opts.month)) throw new StatementError("Mês inválido.");
  const now = opts.now ?? new Date();
  const [ledger, release] = await Promise.all([readLedger(prisma, creator, now), releaseProgress(prisma, creator.id, now)]);
  const current = monthKey(now, creator.brand.timezone);
  return { ...statementForMonth(ledger, opts.month, current), release, why: moneyWhyInput(ledger, release, current) };
}

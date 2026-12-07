import type { PrismaClient } from "@/generated/prisma/client";
import { dayKey, isInsideWithdrawalWindow, monthKey, nfBreakdown, nfData, whyAvailable, whyHeld, type Balance, type NfData } from "@/domain";
import { releaseProgress, type ReleaseProgress } from "@/lib/commission/release";
import { calendarOf } from "@/lib/brands/calendar";
import { isStatementTab, moneyWhyInput, readLedger, statementForMonth, type Statement } from "@/lib/commission/statement";
import { PortalError, type PortalContext } from "./context";

/**
 * Aba Saque do portal (E7.4 + E7.7, D-WDTAB): saldo, botão "Solicitar saque", meus saques e movimentações por mês.
 * O botão só funciona quando todas as regras passam (D-WDRULES, D-CONTRACT): saque liberado para a creator (D-WDLOCK,
 * depois do saldo de abertura), janela do mês (NF do dia 1 ao 10), saldo liberado maior que zero (o pedido é sempre do
 * total disponível), um pedido em aberto por vez; e nunca na visualização da equipe.
 */

export type WithdrawalBlock = "LOCKED" | "VIEW_ONLY" | "OUTSIDE_WINDOW" | "NOTHING_AVAILABLE" | "OPEN_REQUEST";

export const WITHDRAWAL_BLOCK_TEXT: Record<WithdrawalBlock, string> = {
  LOCKED: "Seu saldo está em conferência pela equipe. O saque é liberado assim que a conferência terminar.",
  VIEW_ONLY: "Visualização da equipe: nada é pedido em nome da creator.",
  OUTSIDE_WINDOW: "Os pedidos de saque abrem do dia {start} ao dia {end} de cada mês, com a nota fiscal do valor total liberado.",
  NOTHING_AVAILABLE: "Você ainda não tem comissão liberada. A comissão é liberada no fechamento do mês (dia 1) quando a sua {what} chega a {min}.",
  OPEN_REQUEST: "Você já tem um pedido de saque em andamento. Assim que ele for concluído, pode pedir outro.",
};

export const WITHDRAWAL_STATUS_LABEL = { REQUESTED: "Em análise", APPROVED: "Aprovado", PAID: "Pago", REJECTED: "Recusado", CANCELLED: "Cancelado" } as const;

export type WithdrawalTab = {
  balance: Balance;
  release: ReleaseProgress;
  policy: { windowStartDay: number; windowEndDay: number };
  /** Dados para emitir a nota antes de pedir (D-NF, M1.3 D-NFDATA): tomador, código e descrição do serviço, observações. */
  nf: NfData;
  /** D-PFRECEIPT: recebe como pessoa física (recibo no lugar da nota). */
  individual: boolean;
  blocks: WithdrawalBlock[];
  withdrawals: { id: string; requestedAt: Date; amountCents: number; status: keyof typeof WITHDRAWAL_STATUS_LABEL; approvedAt: Date | null; decidedAt: Date | null; note: string | null; pixReference: string | null; remittanceId: string | null; bankResult: string | null; bankNote: string | null }[];
  statement: Statement;
  /** D-WHYVALUE: frases de "por que você tem esse valor" no disponível e no a liberar. */
  why: { available: string; held: string };
  /** D-NFAMOUNT: valor da nota com a conta aberta (comissão por mês, já pago, saques) e o que entra na próxima. */
  nfAmount: ReturnType<typeof nfBreakdown> & { legacy: { day: string; cents: number }[] };
  /** D-CALENDAR: o mês da creator (enviar a nota, receber, liberar a próxima comissão). */
  calendar: { month: string; today: number } & ReturnType<typeof calendarOf>;
};

export async function portalWithdrawalTab(
  prisma: PrismaClient,
  ctx: PortalContext,
  opts: { month?: string; now?: Date } = {},
): Promise<WithdrawalTab> {
  if (opts.month !== undefined && !isStatementTab(opts.month)) throw new PortalError("Mês inválido.");
  const now = opts.now ?? new Date();
  const [brand, creator, withdrawals] = await Promise.all([
    prisma.brand.findUniqueOrThrow({
      where: { id: ctx.brand.id },
      select: {
        timezone: true,
        withdrawalWindowStartDay: true,
        withdrawalWindowEndDay: true,
        withdrawalPayFromDay: true,
        withdrawalPayByDay: true,
        windowExtensionMonth: true,
        windowNormalEndDay: true,
        legalName: true,
        nfTakerDocument: true,
        nfServiceCode: true,
        nfServiceDescription: true,
        nfInstructions: true,
      },
    }),
    prisma.creator.findUniqueOrThrow({ where: { id: ctx.creatorId }, select: { withdrawalsUnlockedAt: true, receivesAsIndividual: true } }),
    prisma.withdrawal.findMany({
      where: { creatorId: ctx.creatorId, brandId: ctx.brand.id },
      orderBy: { requestedAt: "desc" },
      select: { id: true, requestedAt: true, amountCents: true, status: true, approvedAt: true, decidedAt: true, note: true, pixReference: true, remittanceId: true, bankResult: true, bankNote: true },
    }),
  ]);
  const [ledger, release, legacy] = await Promise.all([
    readLedger(prisma, { id: ctx.creatorId, brandId: ctx.brand.id, brand: { timezone: brand.timezone } }, now),
    releaseProgress(prisma, ctx.creatorId, now),
    prisma.legacyPayout.findMany({ where: { creatorId: ctx.creatorId, brandId: ctx.brand.id }, orderBy: { paidOn: "asc" }, select: { paidOn: true, amountCents: true } }),
  ]);
  const policy = { windowStartDay: brand.withdrawalWindowStartDay, windowEndDay: brand.withdrawalWindowEndDay };

  const blocks: WithdrawalBlock[] = [];
  if (ctx.viewAs) blocks.push("VIEW_ONLY");
  if (!creator.withdrawalsUnlockedAt) blocks.push("LOCKED");
  if (!isInsideWithdrawalWindow(now, { ...policy, timeZone: brand.timezone })) blocks.push("OUTSIDE_WINDOW");
  if (ledger.balance.availableCents <= 0) blocks.push("NOTHING_AVAILABLE");
  if (withdrawals.some((w) => w.status === "REQUESTED" || w.status === "APPROVED")) blocks.push("OPEN_REQUEST");

  return {
    balance: ledger.balance,
    release,
    policy,
    nf: nfData(brand),
    individual: creator.receivesAsIndividual,
    blocks,
    withdrawals,
    statement: statementForMonth(ledger, opts.month, monthKey(now, brand.timezone)),
    why: (() => {
      const w = moneyWhyInput(ledger, release, monthKey(now, brand.timezone));
      return { available: whyAvailable(w), held: whyHeld(w) };
    })(),
    calendar: { month: monthKey(now, brand.timezone), today: Number(dayKey(now, brand.timezone).slice(8, 10)), ...calendarOf(brand, now) },
    nfAmount: {
      ...nfBreakdown(ledger.lines, ledger.releasedThrough, ledger.balance.reservedCents, ledger.balance.availableCents),
      legacy: legacy.map((l) => ({ day: l.paidOn.toISOString().slice(0, 10), cents: l.amountCents })),
    },
  };
}

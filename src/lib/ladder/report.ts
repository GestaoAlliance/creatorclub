import type { PrismaClient } from "@/generated/prisma/client";
import { levelName, type LadderLevelKey, type LadderTier } from "@/domain";
import type { XlsxCell, XlsxSheet } from "@/lib/xlsx";
import type { ladderBoard } from "./index";

type Board = Awaited<ReturnType<typeof ladderBoard>>;
const monthLabel = (m: string) => `${m.slice(5)}/${m.slice(0, 4)}`;
const brl = (c: number | null): XlsxCell => (c === null ? null : { brl: c });

/** D-LADDER: planilha da Escada. Aba 1: o mês corrente ao vivo (a mesma conta da tela). */
export function ladderNowSheet(board: Board): XlsxSheet {
  const n = (l: LadderLevelKey) => levelName(l, board.tiers);
  return {
    name: "Escada do mês",
    rows: [
      [`Mês: ${monthLabel(board.month)} · nível que vale veio da revisão de ${monthLabel(board.closedMonth)}`],
      ["Posição", "Creator", "Instagram", "Nível que vale", "Ajuste manual (motivo)", "Vendas do mês", "Pedidos", "Nível que as vendas já alcançam", "Se o mês fechasse hoje", "Falta para o próximo nível", "Falta para manter o nível"],
      ...board.rows.map((r): XlsxCell[] => [
        r.position, r.name, r.instagram ? `@${r.instagram.replace(/^@/, "")}` : null, n(r.level), r.manual?.reason ?? null,
        { brl: r.salesCents }, r.orders, n(r.reached), n(r.projected), brl(r.nextMissingCents), brl(r.keepMissingCents),
      ]),
    ],
  };
}

/** Aba 2: o histórico de todas as revisões da marca (uma linha por creator e mês). */
export async function ladderHistorySheet(prisma: PrismaClient, brandId: string, tiers: readonly LadderTier[]): Promise<XlsxSheet> {
  const rows = await prisma.ladderMonth.findMany({
    where: { brandId },
    orderBy: [{ month: "desc" }, { position: "asc" }],
    select: { month: true, salesCents: true, orders: true, position: true, previousLevel: true, computedLevel: true, level: true, manualReason: true, creator: { select: { account: { select: { name: true } } } } },
  });
  const n = (l: string | null) => levelName(l as LadderLevelKey, tiers);
  return {
    name: "Histórico das revisões",
    rows: [
      ["Mês das vendas", "Creator", "Vendas", "Pedidos", "Posição", "Nível antes", "Nível pela regra", "Nível que ficou", "Motivo do ajuste"],
      ...rows.map((r): XlsxCell[] => [monthLabel(r.month), r.creator.account.name, { brl: r.salesCents }, r.orders, r.position, n(r.previousLevel), n(r.computedLevel), n(r.level), r.manualReason]),
    ],
  };
}

import type { PrismaClient } from "@/generated/prisma/client";
import type { NfLine } from "@/domain";
import type { Actor } from "@/lib/auth/actor";
import { nfSnapshot } from "@/lib/commission/release";
import type { XlsxCell, XlsxSheet } from "@/lib/xlsx";
import { payCheckBoard } from "./check";
import { payMonthBoard, type PayKind } from "./month-board";
import { buildQueue, STAGE_LABEL, type QueueItem } from "./queue";

/**
 * D-REPORTS (pedido do Sr. Guilherme, 2026-12-03): planilha de Pagamentos com todas as etapas da fila (conferir,
 * saque não solicitado, aprovar, pagar e os pagos do período), montada pelas mesmas funções da tela. Aba 1: uma linha
 * por creator. Aba 2: a conta de cada uma, linha a linha (a gravada no pedido de saque; sem pedido, a de agora, que
 * soma o valor da etapa).
 */
export async function payReportSheets(prisma: PrismaClient, actor: Actor | null, brandId: string, kind: PayKind, period: { from: string; to: string } | null, now = new Date()): Promise<XlsxSheet[]> {
  const [check, aprovar, pagar, pagos] = await Promise.all([
    payCheckBoard(prisma, actor, brandId, kind, now),
    payMonthBoard(prisma, actor, brandId, kind, "aprovar", period, now),
    payMonthBoard(prisma, actor, brandId, kind, "realizar", period, now),
    payMonthBoard(prisma, actor, brandId, kind, "realizados", period, now),
  ]);
  const items = buildQueue({ check: check.rows, aprovar: aprovar.rows, pagar: pagar.rows, pagos: pagos.rows });
  const brand = await prisma.brand.findUniqueOrThrow({ where: { id: brandId }, select: { name: true, timezone: true } });
  return [{ name: "Pagamentos", rows: listRows(items, brand.name) }, { name: "Detalhamento", rows: await detailRows(prisma, items, brandId, brand.timezone, now) }];
}

const day = (d: Date | null | undefined) => (d ? new Date(`${d.toLocaleDateString("en-CA", { timeZone: "America/Sao_Paulo" })}T00:00:00Z`) : null);
const dayKeyDate = (k: string | null) => (k ? new Date(`${k}T00:00:00Z`) : null);
const monthLabel = (m: string | null) => (m ? `${m.slice(5)}/${m.slice(0, 4)}` : null);
const brl = (c: number | null | undefined): XlsxCell => (c === null || c === undefined ? null : { brl: c });

export function listRows(items: readonly QueueItem[], brandName: string): XlsxCell[][] {
  const head = [
    "Marca", "Etapa", "Creator", "CPF/CNPJ", "Chave Pix", "Mês de referência", "Vendas do mês", "% comissão", "Comissão do mês", "Valor (nota/recibo)",
    "Conferência", "Diferença", "Pedido em", "Aprovado em", "Pago em", "Pago por", "ID do Pix", "Nota conferida", "Observação",
  ];
  const rows = items.map((i): XlsxCell[] => {
    const p = i.pay;
    const c = i.check;
    const conf = c?.check ? (c.check.status === "CHECKED" && !c.check.stale ? "Conferido" : c.check.stale ? "Conferido (mudou depois)" : "Em revisão") : c ? "Não conferido" : null;
    const diff = (p?.diff ?? c?.reasons ?? []).map((d) => `${d.label}: ${d.cents < 0 ? "menos" : "mais"} ${(Math.abs(d.cents) / 100).toFixed(2).replace(".", ",")}`).join(" | ");
    return [
      brandName,
      STAGE_LABEL[i.stage],
      i.name,
      p?.document ?? null,
      p?.pixKey ?? null,
      monthLabel(p?.month ?? c?.month ?? null),
      p?.legacy ? null : brl(p?.salesCents ?? c?.salesCents),
      (p?.rateBps ?? c?.rateBps ?? null) === null ? null : `${((p?.rateBps ?? c?.rateBps)! / 100).toString().replace(".", ",")}%`,
      p?.legacy ? null : brl(p?.commissionCents ?? c?.commissionCents),
      brl(i.cents),
      conf,
      diff || null,
      day(p?.requestedAt),
      day(p?.approvedAt),
      dayKeyDate(p?.paidDay ?? null),
      p?.paidBy ?? null,
      p?.pixReference ?? null,
      p ? (p.nfCheck === "OK" ? "Sim (sistema)" : p.nfCheck === "MANUAL" ? "Manual" : p.hasNf ? "Anexada" : "Sem nota") : null,
      p?.legacy ? `Antes do Creator Club: ${p.note ?? ""}` : (p?.bankRejected ? `Banco devolveu: ${p.bankRejected}` : null),
    ];
  });
  const total = items.reduce((s, i) => s + i.cents, 0);
  return [head, ...rows, ["Total", null, `${items.length} ${items.length === 1 ? "linha" : "linhas"}`, null, null, null, null, null, null, { brl: total }]];
}

async function detailRows(prisma: PrismaClient, items: readonly QueueItem[], brandId: string, timeZone: string, now: Date): Promise<XlsxCell[][]> {
  const ids = items.map((i) => i.pay?.withdrawalId).filter((x): x is string => Boolean(x));
  const stored = new Map(
    (await prisma.withdrawal.findMany({ where: { id: { in: ids }, brandId }, select: { id: true, breakdown: true } })).map((w) => [w.id, Array.isArray(w.breakdown) ? (w.breakdown as unknown as NfLine[]) : null]),
  );
  const out: XlsxCell[][] = [["Creator", "Etapa", "Linha da conta", "Mês", "Valor"]];
  const fresh = new Map<string, NfLine[]>();
  for (const i of items) {
    if (i.pay?.legacy) continue;
    let lines = i.pay?.withdrawalId ? (stored.get(i.pay.withdrawalId) ?? null) : null;
    if (!lines && i.stage !== "pago") {
      if (!fresh.has(i.creatorId)) fresh.set(i.creatorId, (await nfSnapshot(prisma, { id: i.creatorId, brandId }, timeZone, now)).lines.filter((l) => l.key !== "RESERVED"));
      lines = fresh.get(i.creatorId)!;
    }
    if (!lines?.length) continue;
    for (const l of lines) out.push([i.name, STAGE_LABEL[i.stage], l.label, monthLabel(l.month ?? null), { brl: l.cents }]);
    out.push([i.name, STAGE_LABEL[i.stage], "Total", null, { brl: lines.reduce((s, l) => s + l.cents, 0) }]);
  }
  return out;
}

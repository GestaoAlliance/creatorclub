import { formatBRL } from "./money";
import { monthNamePt, nfBreakdown, type NfEntry } from "./nf-amount";
import { nextMonthKey, releaseStatus } from "./release";

/**
 * D-WHYVALUE: a frase de "por que ela tem esse valor" embaixo de cada número de dinheiro (ficha, painel da lista e
 * portal), nas 3 marcas. Usa a mesma conta da nota (`nfBreakdown`): a soma das partes é sempre o valor do cartão.
 */

export type MoneyWhyInput = {
  /** Extrato inteiro: mês do extrato (D-MONTH) e, fora de pedido, se ainda está com data para liberar. */
  entries: readonly NfEntry[];
  releasedThrough: string | null;
  balance: { availableCents: number; heldCents: number; reservedCents: number };
  /** Mês de hoje no fuso da marca ("AAAA-MM"). */
  currentMonth: string;
  /** D-MINBALANCE: `baseCents` = saldo disponível para saque que soma com o acumulado novo. */
  release: { minCents: number | null; basis: "SALES" | "COMMISSION"; accumulatedCents: number; baseCents?: number };
  /** Ficha com a abertura ainda não aprovada: o disponível previsto já desconta o que foi pago antes (D-CREATORFILE). */
  pendingOpeningCents?: number;
};

const closingDay = (month: string) => `01/${nextMonthKey(month).slice(5)}`;

function monthRange(months: string[]): string {
  if (months.length === 0) return "";
  const first = months[0]!;
  const last = months[months.length - 1]!;
  return first === last ? `de ${monthNamePt(first)}` : `de ${monthNamePt(first)} a ${monthNamePt(last)}`;
}

function sumText(parts: { label: string; cents: number }[], total: number): string {
  if (parts.length === 0) return "";
  const terms = parts.map((p, i) => {
    const v = formatBRL(Math.abs(p.cents));
    if (i === 0) return `${p.label} ${p.cents < 0 ? `−${v}` : v}`;
    return `${p.cents < 0 ? "−" : "+"} ${p.label} ${v}`;
  });
  return parts.length === 1 && parts[0]!.cents === total ? `${terms[0]}.` : `${terms.join(" ")} = ${formatBRL(total)}.`;
}

/** Frase do cartão "Disponível para saque". */
export function whyAvailable(i: MoneyWhyInput): string {
  const nf = nfBreakdown(i.entries, i.releasedThrough, i.balance.reservedCents, i.balance.availableCents);
  const commission = nf.lines.filter((l) => l.key.startsWith("c:"));
  const parts: { label: string; cents: number }[] = [];
  if (commission.length > 0) {
    parts.push({
      label: `Comissões já liberadas (${monthRange(commission.map((l) => l.month!))})`,
      cents: commission.reduce((s, l) => s + l.cents, 0),
    });
  }
  for (const l of nf.lines) if (!l.key.startsWith("c:")) parts.push({ label: l.label, cents: l.cents });
  let total = i.balance.availableCents;
  if (i.pendingOpeningCents) {
    parts.push({ label: "Já pago antes do Creator Club (esperando aprovação)", cents: -i.pendingOpeningCents });
    total -= i.pendingOpeningCents;
  }
  if (parts.length === 0) return "Nenhuma comissão liberada ainda.";
  const text = sumText(parts, total);
  return total < 0 ? `${text} Fica negativo e é descontado das próximas comissões.` : text;
}

/** Frase do cartão "A liberar no dia 1": de que meses vem, por que ainda não liberou e quando libera. */
export function whyHeld(i: MoneyWhyInput): string {
  const { minCents, basis, accumulatedCents } = i.release;
  if (minCents === null) return "Contrato sem comissão.";
  const nf = nfBreakdown(i.entries, i.releasedThrough, i.balance.reservedCents, i.balance.availableCents);
  const months = nf.next;
  if (months.length === 0 && nf.heldOtherCents === 0) return "Nenhuma comissão esperando o fechamento do dia 1.";
  const what = basis === "COMMISSION" ? "a comissão acumulada" : "as vendas acumuladas";
  const out: string[] = [];
  if (months.length > 0) {
    const list = months.map((m, idx) => `${idx === 0 ? "" : "+ "}${monthNamePt(m.month)} ${formatBRL(m.cents)}`).join(" ");
    out.push(`${months.length === 1 ? "Comissão de" : "Comissões de"} ${list}.`);
  }
  if (nf.heldOtherCents > 0) out.push(`Mais ${formatBRL(nf.heldOtherCents)} de lançamento com data para liberar.`);
  const closed = months.filter((m) => m.month < i.currentMonth);
  if (closed.length > 0) {
    const last = closed[closed.length - 1]!.month;
    const upTo = closed.reduce((s, m) => s + m.cents, 0);
    const value = basis === "COMMISSION" ? ` (${formatBRL(upTo)})` : "";
    const verb = basis === "COMMISSION" ? "chegou" : "chegaram";
    out.push(`Não liberou em ${closingDay(last)} porque ${what}${value} não ${verb} ao mínimo de ${formatBRL(minCents)}.`);
  }
  const closes = closingDay(i.currentMonth);
  const st = releaseStatus({ accumulatedCents, minCents, baseCents: i.release.baseCents ?? 0 });
  const base = formatBRL(Math.max(0, i.release.baseCents ?? 0));
  if (accumulatedCents >= minCents) {
    out.push(`${closed.length > 0 ? "Agora já passou" : "Já passou"} do mínimo de ${formatBRL(minCents)}: libera em ${closes}.`);
  } else if (st.reached) {
    out.push(`Somada ao saldo já liberado (${base}), passa do mínimo de ${formatBRL(minCents)}: libera em ${closes}.`);
  } else if (st.usesBalance) {
    out.push(
      `Faltam ${formatBRL(st.missingCents)} de comissão para, somada ao saldo já liberado (${base}), chegar ao mínimo de ${formatBRL(minCents)}. Se não chegar até o fim de ${monthNamePt(i.currentMonth)}, continua guardada e soma com o mês seguinte.`,
    );
  } else {
    out.push(
      `Faltam ${formatBRL(minCents - accumulatedCents)} ${basis === "COMMISSION" ? "de comissão" : "em vendas"} para o mínimo de ${formatBRL(minCents)}. Se não chegar até o fim de ${monthNamePt(i.currentMonth)}, continua guardada e soma com o mês seguinte.`,
    );
  }
  return out.join(" ");
}

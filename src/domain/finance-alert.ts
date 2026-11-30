/**
 * D-FINALERT (pedido do Guilherme, 2026-11-30; respostas do responsável): avisos do financeiro sem precisar abrir as
 * telas. Na hora: cada saque pedido vai para quem aprova (Gestão e Pagamento). Resumo do dia (dias úteis, a partir das
 * 9h, só com pendência): o que espera aprovação, o que espera o Pix (com o prazo) e a Abertura com saldo esperando.
 * WhatsApp pela instância da marca e e-mail. Substitui os lembretes de dia fixo (D-WDREMIND).
 */
import type { WithdrawalAlertItem } from "./shipping-alert";

const brl = (cents: number) => `R$ ${(cents / 100).toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
const MAX = 15;
const lines = (list: readonly WithdrawalAlertItem[]) => {
  const out = list.slice(0, MAX).map((w) => `• ${w.creator}: ${brl(w.amountCents)}`);
  if (list.length > MAX) out.push(`… e mais ${list.length - MAX}`);
  return out.join("\n");
};
const total = (list: readonly WithdrawalAlertItem[]) => brl(list.reduce((s, w) => s + w.amountCents, 0));

export type NewWithdrawal = { creator: string; amountCents: number; method: string; nfCheck: string | null };

/** Saque pedido agora: título e texto (WhatsApp usa negrito no título). */
export function newWithdrawalAlert(brand: string, w: NewWithdrawal): { title: string; body: string } {
  const doc = w.method === "RECEIPT_PIX" ? "com recibo (pessoa física)" : w.method === "ALELO" ? "no cartão Alelo" : w.nfCheck === "OK" ? "com nota fiscal (conferida pelo sistema)" : "com nota fiscal (conferir a nota à mão)";
  return { title: `${brand}: novo pedido de saque`, body: `${w.creator} pediu ${brl(w.amountCents)} ${doc}. Confira e aprove em Pagamentos.` };
}

/** Resumo do dia de uma pessoa; `null` quando não há nada esperando por ela. */
export function financeDigest(
  brand: string,
  d: { approve: readonly WithdrawalAlertItem[]; pay: readonly WithdrawalAlertItem[]; payBy: number; day: number; openings: number },
): { title: string; body: string } | null {
  const parts: string[] = [];
  if (d.approve.length) parts.push(`*Para aprovar (${d.approve.length}, ${total(d.approve)})*\n${lines(d.approve)}`);
  if (d.pay.length) {
    const when = d.day < d.payBy - 2 ? `prazo do Pix: dia ${d.payBy}` : d.day < d.payBy ? `prazo do Pix: dia ${d.payBy} (faltam ${d.payBy - d.day} dias)` : d.day === d.payBy ? "o prazo do Pix vence hoje" : `atrasado: o prazo era o dia ${d.payBy}`;
    parts.push(`*Aprovados, falta o Pix (${d.pay.length}, ${total(d.pay)}) · ${when}*\n${lines(d.pay)}`);
  }
  if (d.openings) parts.push(`*Abertura:* ${d.openings === 1 ? "1 creator com saldo esperando" : `${d.openings} creators com saldo esperando`} a conferência para poder sacar.`);
  if (!parts.length) return null;
  return { title: `${brand}: o que está esperando o financeiro hoje`, body: parts.join("\n\n") };
}

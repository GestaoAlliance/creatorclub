"use client";

import { Package } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Card } from "@/components/ui/page";
import { ui } from "@/components/ui/styles";
import { formatBRL, trackingUrl } from "@/domain";
import type { ShipmentHistory } from "@/lib/creators/shipment-history";

/** D-SHIPHISTORY: histórico de envios da ficha, com os meses em botões (como o Extrato). */

const STATUS: Record<string, { label: string; cls: string }> = {
  AWAITING_APPROVAL: { label: "Esperando aprovação", cls: "bg-amber-500/15 text-amber-900 dark:text-amber-200" },
  PREPARING: { label: "Sendo preparado", cls: "bg-sky-500/15 text-sky-900 dark:text-sky-200" },
  SHIPPED: { label: "A caminho", cls: "bg-violet-500/15 text-violet-900 dark:text-violet-200" },
  DELIVERED: { label: "Entregue", cls: "bg-emerald-500/15 text-emerald-900 dark:text-emerald-200" },
  CANCELLED: { label: "Cancelado", cls: "bg-stone-500/15 text-stone-700 dark:text-stone-300" },
  ELSEWHERE: { label: "Recebido fora do Creator Club", cls: "bg-teal-500/15 text-teal-900 dark:text-teal-200" },
};

const date = (d: Date | null) => (d ? new Date(d).toLocaleDateString("pt-BR", { timeZone: "America/Sao_Paulo" }) : null);
const monthChip = (m: string) => `${m.slice(5)}/${m.slice(2, 4)}`;
const ALL = "todos";

export function ShipmentHistoryCard({ h }: { h: ShipmentHistory }) {
  const [month, setMonth] = useState(ALL);
  const list = month === ALL ? h.shipments : h.shipments.filter((s) => s.month === month);
  const cancelled = h.shipments.filter((s) => s.status === "CANCELLED").length;
  const outside = h.shipments.filter((s) => s.status === "ELSEWHERE").length;
  const sent = h.shipments.length - cancelled - outside;
  return (
    <Card title="Histórico de envios" icon={<Package className="size-4" />}>
      {h.shipments.length === 0 ? (
        <p className={ui.muted}>Nenhum envio ainda.</p>
      ) : (
        <>
          <p className={ui.hint}>
            {sent} {sent === 1 ? "envio" : "envios"}
            {cancelled > 0 && `, ${cancelled} cancelado${cancelled === 1 ? "" : "s"}`}
            {outside > 0 && `, ${outside} recebido${outside === 1 ? "" : "s"} fora do Creator Club`}
            {h.otherBrands.length > 0 && `, incluindo ${h.otherBrands.join(" e ")}`}. Mês do pedido.
          </p>
          <nav aria-label="Mês" className="flex flex-wrap gap-2">
            <button type="button" onClick={() => setMonth(ALL)} className={month === ALL ? ui.pillOn : ui.pill}>
              Todos · {h.shipments.length}
            </button>
            {h.months.map((m) => (
              <button type="button" key={m.month} onClick={() => setMonth(m.month)} className={m.month === month ? ui.pillOn : ui.pill}>
                {monthChip(m.month)} · {m.count}
              </button>
            ))}
          </nav>
          <ul className={ui.list}>
            {list.map((s) => {
              const st = STATUS[s.status];
              const link = trackingUrl(s.carrier, s.trackingCode);
              const steps = [
                { label: "Pedido", at: s.createdAt },
                ...(s.approvedAt ? [{ label: "Aprovado", at: s.approvedAt }] : []),
                { label: "Enviado", at: s.shippedAt },
                s.cancelledAt ? { label: "Cancelado", at: s.cancelledAt } : { label: s.deliveredBy === "CREATOR" ? "Ela confirmou" : "Entregue", at: s.deliveredAt },
              ];
              return (
                <li key={s.id} className="flex flex-col gap-2 py-3 first:pt-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-semibold">{date(s.createdAt)}</span>
                    {!s.own && <span className="rounded-full bg-stone-900/8 px-2.5 py-0.5 text-xs font-semibold dark:bg-white/10">{s.brandName}</span>}
                    <span className="text-sm text-stone-600 dark:text-stone-300">{s.kit ?? "Envio"}</span>
                    {s.balanceCents !== null && <span className={ui.hint}>{formatBRL(s.balanceCents)} do saldo</span>}
                    <span className={`ml-auto rounded-full px-2.5 py-0.5 text-xs font-semibold ${st?.cls ?? ""}`}>{st?.label ?? s.status}</span>
                  </div>
                  {s.elsewhereFrom !== null ? (
                    <p className="text-sm">
                      Recebeu por {s.elsewhereFrom}
                      {s.deliveredAt ? ` em ${date(s.deliveredAt)}` : " (data não informada)"}. O kit fechou no Creator Club.
                    </p>
                  ) : s.items.length > 0 ? (
                    <p className="text-sm">{s.items.map((i) => `${i.quantity}× ${i.title}`).join(" · ")}</p>
                  ) : (
                    <p className={ui.hint}>Produtos não informados.</p>
                  )}
                  {s.elsewhereFrom === null && <ol className="flex flex-wrap gap-1.5 text-xs">
                    {steps.map((step) => (
                      <li key={step.label} className={`rounded-full px-2.5 py-1 ${step.at ? "bg-emerald-500/10" : "bg-stone-500/8 text-stone-500"}`}>
                        {step.label} {date(step.at) ?? "—"}
                      </li>
                    ))}
                  </ol>}
                  {(s.trackingCode || s.olistOrderNumber) && (
                    <p className={ui.hint}>
                      {s.trackingCode && (
                        <>
                          Rastreio:{" "}
                          {link ? (
                            <a href={link} target="_blank" rel="noreferrer" className="font-mono underline">
                              {s.trackingCode}
                            </a>
                          ) : (
                            <span className="font-mono">{s.trackingCode}</span>
                          )}
                          {s.carrier && ` (${s.carrier})`}
                        </>
                      )}
                      {s.trackingCode && s.olistOrderNumber && " · "}
                      {s.olistOrderNumber && `Olist nº ${s.olistOrderNumber}`}
                    </p>
                  )}
                  {s.rejectReason && <p className={ui.hint}>Motivo da recusa: {s.rejectReason}</p>}
                  {s.review && (
                    <p className="text-sm">
                      <span className="text-amber-500">{"★".repeat(s.review.rating)}</span>
                      <span className="text-stone-300">{"★".repeat(5 - s.review.rating)}</span>
                      {s.review.comment && <span className="text-stone-600 dark:text-stone-300"> · “{s.review.comment}”</span>}
                    </p>
                  )}
                </li>
              );
            })}
          </ul>
        </>
      )}
      <Link href="/admin/envios" className="self-start text-xs font-semibold text-brand hover:underline dark:text-brand-2">
        Abrir Envios →
      </Link>
    </Card>
  );
}

import { CREATOR_CATEGORY_LABEL, type CreatorCategoryValue } from "@/domain";
import type { XlsxCell, XlsxSheet } from "@/lib/xlsx";
import type { ProductReport } from "./products";

/**
 * D-REPORTS (pedido do Sr. Guilherme, 2026-12-03): planilha de Vendas com o ranking de creators e os produtos mais
 * vendidos com cupom de creator, do período e filtros da tela (os mesmos números de `staffDashboard`/`productReport`).
 */
export type RankingRow = {
  position: number;
  name: string;
  instagram: string | null;
  categories: string[];
  salesCents: number;
  orders: number;
  commissionCents: number;
  ticketCents: number;
  beforeCents: number;
  change: number | null;
  share: number;
  lastSaleDay: string | null;
};

export const RANKING_SORTS = ["vendas", "comissao", "pedidos", "ticket", "variacao"] as const;
export type RankingSort = (typeof RANKING_SORTS)[number];

/** Busca (nome ou @) e ordem da tela de Vendas. */
export function sortRanking<T extends RankingRow>(rows: readonly T[], ordem: RankingSort, q: string): T[] {
  const s = q.trim().toLowerCase();
  return rows
    .filter((r) => !s || r.name.toLowerCase().includes(s) || (r.instagram ?? "").toLowerCase().includes(s))
    .sort((a, b) =>
      ordem === "comissao" ? b.commissionCents - a.commissionCents
      : ordem === "pedidos" ? b.orders - a.orders
      : ordem === "ticket" ? b.ticketCents - a.ticketCents
      : ordem === "variacao" ? (b.salesCents - b.beforeCents) - (a.salesCents - a.beforeCents)
      : b.salesCents - a.salesCents);
}

const day = (k: string | null) => (k ? new Date(`${k}T00:00:00Z`) : null);
const pct = (v: number) => Math.round(v * 1000) / 10;

export function rankingSheet(rows: readonly RankingRow[], periodLabel: string): XlsxSheet {
  const head: XlsxCell[] = ["Posição", "Creator", "Instagram", "Tipo", "Vendas", "Pedidos", "Comissão", "Ticket médio", "Vendas no período anterior", "Variação (%)", "% das vendas", "Última venda"];
  return {
    name: "Ranking de creators",
    rows: [
      [`Período: ${periodLabel}`],
      head,
      ...rows.map((r): XlsxCell[] => [
        r.position, r.name, r.instagram ? `@${r.instagram.replace(/^@/, "")}` : null,
        r.categories.map((c) => CREATOR_CATEGORY_LABEL[c as CreatorCategoryValue] ?? c).join(", ") || null,
        { brl: r.salesCents }, r.orders, { brl: r.commissionCents }, { brl: r.ticketCents }, { brl: r.beforeCents },
        r.change === null ? "nova" : r.change, pct(r.share), day(r.lastSaleDay),
      ]),
      ["Total", `${rows.length} creators`, null, null, { brl: rows.reduce((s, r) => s + r.salesCents, 0) }, rows.reduce((s, r) => s + r.orders, 0), { brl: rows.reduce((s, r) => s + r.commissionCents, 0) }],
    ],
  };
}

export function productsSheet(report: Pick<ProductReport, "rows" | "totals">, periodLabel: string): XlsxSheet {
  return {
    name: "Top produtos (cupom creator)",
    rows: [
      [`Período: ${periodLabel} · pedidos pagos com cupom de creator`],
      ["Posição", "Produto", "Unidades", "Pedidos", "Receita", "Custo unitário", "Custo total", "Margem"],
      ...report.rows.map((r, i): XlsxCell[] => [
        i + 1, r.title, r.units, r.orders, { brl: r.revenueCents },
        r.unitCostCents === null ? null : { brl: r.unitCostCents }, r.costCents === null ? null : { brl: r.costCents }, r.marginCents === null ? null : { brl: r.marginCents },
      ]),
      ["Total", `${report.rows.length} produtos`, report.totals.units, report.totals.orders, { brl: report.totals.revenueCents }],
    ],
  };
}

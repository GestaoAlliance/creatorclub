import { describe, expect, it } from "vitest";
import { productsSheet, rankingSheet, sortRanking, type RankingRow } from "@/lib/reports/sales-export";

const row = (name: string, salesCents: number, extra: Partial<RankingRow> = {}): RankingRow => ({
  position: 0, name, instagram: null, categories: ["INFLUENCER"], salesCents, orders: 1, commissionCents: Math.round(salesCents * 0.15), ticketCents: salesCents,
  beforeCents: 0, change: null, share: 0, lastSaleDay: "2026-11-30", ...extra,
});

describe("planilhas de Vendas (D-REPORTS)", () => {
  it("busca e ordem iguais às da tela", () => {
    const rows = [row("Ana", 100, { orders: 5 }), row("Bia", 300, { instagram: "bia.oficial" }), row("Carla", 200, { orders: 9 })];
    expect(sortRanking(rows, "vendas", "").map((r) => r.name)).toEqual(["Bia", "Carla", "Ana"]);
    expect(sortRanking(rows, "pedidos", "").map((r) => r.name)).toEqual(["Carla", "Ana", "Bia"]);
    expect(sortRanking(rows, "vendas", "OFICIAL").map((r) => r.name)).toEqual(["Bia"]);
  });

  it("ranking: valores em reais, variação em %, data e total", () => {
    const s = rankingSheet([row("Ana", 120_000, { position: 1, instagram: "ana", change: 12.5, share: 0.634, beforeCents: 100_000, categories: ["INFLUENCER", "UGC"] }), row("Bia", 5_000, { position: 2 })], "01/11/2026 a 30/11/2026");
    expect(s.rows[0]).toEqual(["Período: 01/11/2026 a 30/11/2026"]);
    expect(s.rows[2]).toEqual([1, "Ana", "@ana", "Influencer, UGC", { brl: 120_000 }, 1, { brl: 18_000 }, { brl: 120_000 }, { brl: 100_000 }, 12.5, 63.4, new Date("2026-11-30T00:00:00Z")]);
    expect(s.rows[3]![9]).toBe("nova");
    expect(s.rows.at(-1)).toEqual(["Total", "2 creators", null, null, { brl: 125_000 }, 2, { brl: 18_750 }]);
  });

  it("top produtos: custo e margem vazios quando o produto não tem custo", () => {
    const s = productsSheet({ rows: [{ key: "a", title: "Hair", units: 3, orders: 2, revenueCents: 30_000, unitCostCents: 3_274, costCents: 9_822, marginCents: 20_178, image: null }, { key: "b", title: "Kit", units: 1, orders: 1, revenueCents: 5_000, unitCostCents: null, costCents: null, marginCents: null, image: null }], totals: { orders: 3, units: 4, revenueCents: 35_000, cogsCents: 9_822, unitsWithoutCost: 1 } }, "nov");
    expect(s.rows[2]).toEqual([1, "Hair", 3, 2, { brl: 30_000 }, { brl: 3_274 }, { brl: 9_822 }, { brl: 20_178 }]);
    expect(s.rows[3]).toEqual([2, "Kit", 1, 1, { brl: 5_000 }, null, null, null]);
    expect(s.rows.at(-1)).toEqual(["Total", "2 produtos", 4, 3, { brl: 35_000 }]);
  });
});

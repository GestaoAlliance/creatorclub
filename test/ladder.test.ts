import { describe, expect, it } from "vitest";
import { levelForSales, monthProgress, movement, nextLevel, rankPositions, tiersProblem, type LadderTier } from "@/domain";

const tier = (key: LadderTier["key"], minCents: number): LadderTier => ({ key, name: key[0] + key.slice(1).toLowerCase(), minCents, color: "#000", benefits: [], commissionBps: null });
const revita = [tier("BRONZE", 100_000), tier("PRATA", 250_000), tier("OURO", 350_000)];
const vermefree = [tier("OURO", 400_000), tier("BRONZE", 100_000), tier("PRATA", 300_000)]; // ordem trocada de propósito

describe("Escada (D-LADDER)", () => {
  it("exemplos do documento da Revita: sobe direto, desce um por mês, sem venda volta a sem nível", () => {
    const cases: [Parameters<typeof nextLevel>[0], number, ReturnType<typeof nextLevel>][] = [
      [null, 99_999, null],
      [null, 100_000, "BRONZE"],
      [null, 270_000, "PRATA"],
      ["BRONZE", 350_000, "OURO"],
      ["OURO", 320_000, "PRATA"],
      ["PRATA", 80_000, "BRONZE"],
      ["OURO", 0, null],
      ["BRONZE", 80_000, null], // R$ 1.100 com R$ 300 reembolsados: R$ 800 válidos
      ["OURO", 80_000, "PRATA"], // abaixo do Bronze, mas desce só um nível
      ["PRATA", 260_000, "PRATA"],
    ];
    for (const [prev, sales, want] of cases) expect([prev, sales, nextLevel(prev, sales, revita)]).toEqual([prev, sales, want]);
  });

  it("exemplos da VermeFree (vendas de novembro): nível pelas vendas e quanto falta", () => {
    expect(levelForSales(3_465_068, vermefree)).toBe("OURO");
    expect(levelForSales(402_488, vermefree)).toBe("OURO");
    expect(levelForSales(101_430, vermefree)).toBe("BRONZE");
    expect(levelForSales(99_176, vermefree)).toBeNull();
    expect(monthProgress(null, 213_750, vermefree).next).toMatchObject({ key: "PRATA", missingCents: 86_250 });
    expect(monthProgress(null, 140_419, vermefree).next).toMatchObject({ key: "PRATA", missingCents: 159_581 });
    expect(monthProgress(null, 99_176, vermefree).next).toMatchObject({ key: "BRONZE", missingCents: 824 });
    expect(monthProgress(null, 90_457, vermefree).next).toMatchObject({ key: "BRONZE", missingCents: 9_543 });
    expect(monthProgress(null, 0, vermefree).next).toMatchObject({ key: "BRONZE", missingCents: 100_000 });
    expect(monthProgress(null, 3_465_068, vermefree).next).toBeNull();
  });

  it("manter o nível e 'falta pouco' (menos de 10% do próximo)", () => {
    expect(monthProgress("OURO", 300_000, revita)).toMatchObject({ reached: "PRATA", toKeep: 50_000, close: false }); // faltam R$ 500 (> 10% de R$ 3.500)
    expect(monthProgress("OURO", 320_000, revita)).toMatchObject({ reached: "PRATA", toKeep: 30_000, close: true }); // faltam R$ 300 (≤ R$ 350)
    expect(monthProgress("OURO", 360_000, revita)).toMatchObject({ reached: "OURO", toKeep: null, next: null, close: false });
    expect(monthProgress("BRONZE", 50_000, revita)).toMatchObject({ reached: null, toKeep: 50_000, close: false });
  });

  it("ranking: maior venda na frente; empate, quem chegou antes; quem não vendeu fica fora", () => {
    const t = (iso: string) => new Date(iso);
    const pos = rankPositions([
      { creatorId: "a", salesCents: 150_000, reachedAt: t("2026-12-10T10:00:00Z") },
      { creatorId: "b", salesCents: 120_000, reachedAt: t("2026-12-09T10:00:00Z") },
      { creatorId: "c", salesCents: 150_000, reachedAt: t("2026-12-08T10:00:00Z") },
      { creatorId: "d", salesCents: 0, reachedAt: null },
    ]);
    expect([...pos.entries()]).toEqual([["c", 1], ["a", 2], ["b", 3]]);
  });

  it("movimento e validação das faixas", () => {
    expect(movement(null, "PRATA")).toBe("subiu");
    expect(movement("OURO", "PRATA")).toBe("desceu");
    expect(movement("BRONZE", "BRONZE")).toBe("manteve");
    expect(tiersProblem(revita)).toBeNull();
    expect(tiersProblem([tier("BRONZE", 100_000), tier("PRATA", 100_000), tier("OURO", 300_000)])).toMatch(/Prata/);
    expect(tiersProblem([tier("BRONZE", 100_000), tier("OURO", 300_000)])).toMatch(/PRATA/);
  });
});

describe("valor digitado em reais", () => {
  it("aceita os formatos que a equipe usa e recusa o resto", async () => {
    const { reaisInputToCents } = await import("@/domain");
    expect(reaisInputToCents("3.500")).toBe(350_000);
    expect(reaisInputToCents("3500")).toBe(350_000);
    expect(reaisInputToCents("R$ 1.000,50")).toBe(100_050);
    expect(reaisInputToCents("2500,5")).toBe(250_050);
    expect(reaisInputToCents("abc")).toBeNull();
    expect(reaisInputToCents("1.00")).toBeNull();
    expect(reaisInputToCents("")).toBeNull();
  });
});

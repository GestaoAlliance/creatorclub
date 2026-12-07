import { describe, expect, it } from "vitest";
import { whyAvailable as wa, whyHeld as wh, type MoneyWhyInput } from "@/domain";

// formatBRL usa espaço não separável depois do R$.
const norm = (s: string) => s.replace(/\u00a0/g, " ");
const whyAvailable = (i: MoneyWhyInput) => norm(wa(i));
const whyHeld = (i: MoneyWhyInput) => norm(wh(i));

// Juliana (VermeFree), extrato do print de 07/12/2026: comissões de junho a dezembro, já pago antes R$ 1.268,53.
const c = (month: string, amountCents: number) => ({ type: "COMMISSION", amountCents, month, held: false });
const base: MoneyWhyInput = {
  entries: [
    c("2026-06", 8858), c("2026-07", 65439), c("2026-08", 19227), c("2026-09", 58853), c("2026-10", 17805),
    c("2026-11", 9046), c("2026-12", 3297),
    { type: "OPENING_BALANCE", amountCents: -126853, month: "2026-11", held: false },
  ],
  releasedThrough: "2026-10",
  balance: { availableCents: 43329, heldCents: 12343, reservedCents: 0 },
  currentMonth: "2026-12",
  release: { minCents: 10000, basis: "COMMISSION", accumulatedCents: 12343 },
};

describe("D-WHYVALUE: frase de cada valor", () => {
  it("disponível: comissões liberadas menos o já pago, somando o valor do cartão", () => {
    expect(whyAvailable(base)).toBe(
      "Comissões já liberadas (de junho a outubro) R$ 1.701,82 − Já pago antes do Creator Club R$ 1.268,53 = R$ 433,29.",
    );
  });

  it("a liberar: meses, por que não liberou no dia 1 e quando libera", () => {
    expect(whyHeld(base)).toBe(
      "Comissões de novembro R$ 90,46 + dezembro R$ 32,97. Não liberou em 01/12 porque a comissão acumulada (R$ 90,46) não chegou ao mínimo de R$ 100,00. Agora já passou do mínimo de R$ 100,00: libera em 01/01.",
    );
  });

  it("a liberar abaixo do mínimo: quanto falta e que soma com o mês seguinte", () => {
    const t = whyHeld({
      ...base,
      entries: [c("2026-12", 3297)],
      releasedThrough: "2026-11",
      balance: { availableCents: 0, heldCents: 3297, reservedCents: 0 },
      release: { minCents: 10000, basis: "COMMISSION", accumulatedCents: 3297 },
    });
    expect(t).toBe(
      "Comissão de dezembro R$ 32,97. Faltam R$ 67,03 de comissão para o mínimo de R$ 100,00. Se não chegar até o fim de dezembro, continua guardada e soma com o mês seguinte.",
    );
  });

  it("D-MINBALANCE: comissão nova somada ao saldo já liberado passa do mínimo", () => {
    const t = whyHeld({
      ...base,
      entries: [c("2026-12", 3297)],
      releasedThrough: "2026-11",
      balance: { availableCents: 52375, heldCents: 3297, reservedCents: 0 },
      release: { minCents: 10000, basis: "COMMISSION", accumulatedCents: 3297, baseCents: 52375 },
    });
    expect(t).toBe("Comissão de dezembro R$ 32,97. Somada ao saldo já liberado (R$ 523,75), passa do mínimo de R$ 100,00: libera em 01/01.");
  });

  it("D-MINBALANCE: com saldo que ainda não basta, falta menos", () => {
    const t = whyHeld({
      ...base,
      entries: [c("2026-12", 3297)],
      releasedThrough: "2026-11",
      balance: { availableCents: 2000, heldCents: 3297, reservedCents: 0 },
      release: { minCents: 10000, basis: "COMMISSION", accumulatedCents: 3297, baseCents: 2000 },
    });
    expect(t).toBe(
      "Comissão de dezembro R$ 32,97. Faltam R$ 47,03 de comissão para, somada ao saldo já liberado (R$ 20,00), chegar ao mínimo de R$ 100,00. Se não chegar até o fim de dezembro, continua guardada e soma com o mês seguinte.",
    );
  });

  it("saldo negativo avisa que desconta das próximas comissões; abertura pendente entra na conta", () => {
    const t = whyAvailable({ ...base, entries: base.entries.filter((e) => e.type !== "OPENING_BALANCE"), balance: { ...base.balance, availableCents: 170182 }, pendingOpeningCents: 200000 });
    expect(t).toBe(
      "Comissões já liberadas (de junho a outubro) R$ 1.701,82 − Já pago antes do Creator Club (esperando aprovação) R$ 2.000,00 = -R$ 298,18. Fica negativo e é descontado das próximas comissões.",
    );
  });

  it("sem nada", () => {
    const empty = { ...base, entries: [], releasedThrough: null, balance: { availableCents: 0, heldCents: 0, reservedCents: 0 } };
    expect(whyAvailable(empty)).toBe("Nenhuma comissão liberada ainda.");
    expect(whyHeld(empty)).toBe("Nenhuma comissão esperando o fechamento do dia 1.");
    expect(whyHeld({ ...base, release: { ...base.release, minCents: null } })).toBe("Contrato sem comissão.");
  });
});

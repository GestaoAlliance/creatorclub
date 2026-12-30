import { describe, expect, it } from "vitest";
import { pctSpelled, renderContract, unknownContractFields } from "@/domain/contract-text";

// D-NEWRATE10: o contrato mostra a taxa da ficha por extenso.
describe("comissão por extenso no contrato", () => {
  it("escreve as taxas inteiras por extenso", () => {
    expect(pctSpelled(1000)).toBe("10% (dez por cento)");
    expect(pctSpelled(1500)).toBe("15% (quinze por cento)");
    expect(pctSpelled(2500)).toBe("25% (vinte e cinco por cento)");
    expect(pctSpelled(10000)).toBe("100% (cem por cento)");
  });
  it("taxa quebrada fica sem extenso", () => {
    expect(pctSpelled(1250)).toBe("12,5%");
  });
  it("preenche {{COMISSAO_EXTENSO}} com a taxa de cada creator", () => {
    const body = "receberá premiação de {{COMISSAO_EXTENSO}} sobre as vendas";
    const base = { fullName: "Maria", cpf: "52998224725", address: "Rua A, 1", cnpj: null, companyName: null, coupon: "MARIA", discountBps: 500, releaseMinCents: 10000, kitTiers: [], months: 0, videoGoal: 0, signedAt: new Date("2026-12-30T12:00:00Z") };
    expect(renderContract(body, { ...base, rateBps: 1000 })).toBe("receberá premiação de 10% (dez por cento) sobre as vendas");
    expect(renderContract(body, { ...base, rateBps: 1500 })).toBe("receberá premiação de 15% (quinze por cento) sobre as vendas");
    expect(renderContract(body, { ...base, rateBps: null })).toBe("receberá premiação de (a definir) sobre as vendas");
    expect(unknownContractFields(body)).toEqual([]);
  });
});

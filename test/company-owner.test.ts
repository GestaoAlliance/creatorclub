import { describe, expect, it } from "vitest";
import { contractTextKinds, parseCompanyOwner, renderContract, unknownContractFields, type ContractData } from "@/domain";

const creator = { cpf: "52998224725", email: "medico@exemplo.com" };

describe("dona do CNPJ quando a empresa é de outra pessoa (D-COMPANYOWNER)", () => {
  it("3 campos vazios: a creator é a dona do CNPJ", () => {
    expect(parseCompanyOwner({ name: " ", cpf: "", email: "" }, creator)).toBeNull();
  });
  it("guarda nome limpo, CPF só com dígitos e e-mail em minúsculas", () => {
    expect(parseCompanyOwner({ name: "  Ana   Souza ", cpf: "111.444.777-35", email: "Ana@Exemplo.com " }, creator)).toEqual({ name: "Ana Souza", cpf: "11144477735", email: "ana@exemplo.com" });
  });
  it("recusa dado incompleto, CPF inválido e a própria creator", () => {
    expect(() => parseCompanyOwner({ name: "Ana", cpf: "11144477735", email: "ana@x.com" }, creator)).toThrow(/nome completo/);
    expect(() => parseCompanyOwner({ name: "Ana Souza", cpf: "11144477700", email: "ana@x.com" }, creator)).toThrow(/CPF/);
    expect(() => parseCompanyOwner({ name: "Ana Souza", cpf: "11144477735", email: "ana" }, creator)).toThrow(/E-mail/);
    expect(() => parseCompanyOwner({ name: "Ana Souza", cpf: "529.982.247-25", email: "ana@x.com" }, creator)).toThrow(/própria creator/);
    expect(() => parseCompanyOwner({ name: "Ana Souza", cpf: "11144477735", email: "MEDICO@exemplo.com" }, creator)).toThrow(/própria creator/);
  });
  it("só o texto próprio serve quando o CNPJ é de outra pessoa (empresa)", () => {
    expect(contractTextKinds("INFLUENCER", false, false, true)).toEqual(["INFLUENCER_PJ_TERCEIRO"]);
    expect(contractTextKinds("INFLUENCER", false, true, true)).toEqual(["INFLUENCER_PJ_TERCEIRO"]);
    // Pessoa física: a dona do CNPJ não conta.
    expect(contractTextKinds("INFLUENCER", true, false, true)).toEqual(["INFLUENCER_PF_1", "INFLUENCER_PF", "INFLUENCER"]);
  });
  it("campos REPRESENTANTE e REPRESENTANTE_CPF", () => {
    const body = "{{RAZAO_SOCIAL}} representada por {{REPRESENTANTE}}, CPF {{REPRESENTANTE_CPF}}; influenciador {{NOME}}.";
    expect(unknownContractFields(body)).toEqual([]);
    const data: ContractData = { fullName: "João Médico", cpf: "52998224725", address: "Rua A, 1", cnpj: "11222333000181", companyName: "Clínica Ana Ltda", coupon: "JOAO", discountBps: 1000, rateBps: 1000, releaseMinCents: 50_000, kitTiers: [], months: 6, videoGoal: 0, signedAt: new Date("2026-12-15T12:00:00Z"), companyOwnerName: "Ana Souza", companyOwnerCpf: "11144477735" };
    expect(renderContract(body, data)).toBe("Clínica Ana Ltda representada por Ana Souza, CPF 111.444.777-35; influenciador João Médico.");
    expect(renderContract(body, { ...data, companyOwnerName: null, companyOwnerCpf: null })).toContain("(não informado)");
  });
});

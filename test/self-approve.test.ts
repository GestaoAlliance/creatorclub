import { describe, expect, it } from "vitest";
import { selfApplicationMatch } from "@/domain";

const vanessa = { name: "Vanessa Ferreira", email: "vanessasferreira.va@gmail.com", phone: null };

describe("selfApplicationMatch (D-SELFAPPROVE)", () => {
  it("nome da equipe com 2+ palavras contido no da inscrição", () => {
    expect(selfApplicationMatch(vanessa, { fullName: "Vanessa Stéfani Ferreira", emails: ["vanessa.iamprime@gmail.com"], phone: "(31) 99226-8175" })).toBe("nome");
  });
  it("e-mail igual (sem diferença de maiúsculas)", () => {
    expect(selfApplicationMatch(vanessa, { fullName: "Outra Pessoa", emails: [null, "VanessaSFerreira.va@gmail.com"], phone: null })).toBe("e-mail");
  });
  it("telefone igual, com ou sem 55", () => {
    const s = { name: "Guilherme", email: "g@x.com", phone: "31996242928" };
    expect(selfApplicationMatch(s, { fullName: "Fulana", emails: [], phone: "+55 (31) 99624-2928" })).toBe("telefone");
  });
  it("nome de uma palavra só não bloqueia; outra pessoa passa", () => {
    const ana = { name: "Ana", email: "contato@anamedeiros.com", phone: null };
    expect(selfApplicationMatch(ana, { fullName: "Ana Souza", emails: ["ana@y.com"], phone: null })).toBeNull();
    expect(selfApplicationMatch(vanessa, { fullName: "Vanessa Ludwig", emails: ["dra@x.com"], phone: "(55) 49999-1222" })).toBeNull();
  });
});

import { describe, expect, it } from "vitest";
import { financeAlertEmail, financeDigest, newWithdrawalAlert, whatsappNumber } from "@/domain";

const nb = (s: string) => s.replace(/ /g, " ");

describe("avisos do financeiro (D-FINALERT)", () => {
  it("saque pedido na hora: o tipo de documento e o valor", () => {
    expect(newWithdrawalAlert("Botanika", { creator: "Israel", amountCents: 37_417, method: "NF_PIX", nfCheck: "MANUAL" })).toEqual({
      title: "Botanika: novo pedido de saque",
      body: "Israel pediu R$ 374,17 com nota fiscal (conferir a nota à mão). Confira e aprove em Pagamentos.",
    });
    expect(newWithdrawalAlert("B", { creator: "J", amountCents: 100, method: "NF_PIX", nfCheck: "OK" }).body).toContain("conferida pelo sistema");
    expect(newWithdrawalAlert("B", { creator: "K", amountCents: 100, method: "RECEIPT_PIX", nfCheck: null }).body).toContain("com recibo (pessoa física)");
    expect(newWithdrawalAlert("B", { creator: "K", amountCents: 100, method: "ALELO", nfCheck: null }).body).toContain("no cartão Alelo");
  });

  it("resumo do dia: só o que existe; prazo do Pix pelo dia; nada pendente = null", () => {
    const none = { approve: [], pay: [], payBy: 15, day: 2, openings: 0 };
    expect(financeDigest("Botanika", none)).toBeNull();
    const d = financeDigest("Botanika", { ...none, approve: [{ creator: "Julia", amountCents: 218_370 }], pay: [{ creator: "Bia", amountCents: 50_000 }], day: 13, openings: 2 })!;
    expect(d.title).toBe("Botanika: o que está esperando o financeiro hoje");
    expect(nb(d.body)).toContain("*Para aprovar (1, R$ 2.183,70)*\n• Julia: R$ 2.183,70");
    expect(d.body).toContain("prazo do Pix: dia 15 (faltam 2 dias)");
    expect(d.body).toContain("2 creators com saldo esperando a conferência");
    expect(financeDigest("B", { ...none, pay: [{ creator: "Bia", amountCents: 1 }], day: 15 })!.body).toContain("vence hoje");
    expect(financeDigest("B", { ...none, pay: [{ creator: "Bia", amountCents: 1 }], day: 20 })!.body).toContain("atrasado: o prazo era o dia 15");
  });

  it("e-mail: mesmo texto sem o negrito, com o botão", () => {
    const e = financeAlertEmail({ brandName: "Botanika", name: "Guilherme Souza", title: "T", body: "*Para aprovar*\n• A", link: "https://x.test/admin/saques" });
    expect(e.text).toContain("Oi, Guilherme!");
    expect(e.text).not.toContain("*");
    expect(e.html).toContain("Abrir Pagamentos");
  });
});

describe("número da equipe no WhatsApp (D-TEAMPHONE)", () => {
  it("do jeito que foi digitado para 55 + DDD + número", () => {
    expect(whatsappNumber("31996242928")).toBe("5531996242928");
    expect(whatsappNumber("(31) 99624-2928")).toBe("5531996242928");
    expect(whatsappNumber("+55 31 99624-2928")).toBe("5531996242928");
    expect(whatsappNumber("31 9394-2004")).toBe("553193942004");
    expect(whatsappNumber("123")).toBeNull();
    expect(whatsappNumber(null)).toBeNull();
  });
});

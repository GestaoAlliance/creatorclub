import { describe, expect, it } from "vitest";
import { returnBlocker, returnResultText } from "@/lib/onboarding/return";

const clean = { status: "ACTIVE", archivedAt: null, awaitingContractAt: null, contractSigned: null, creatorCoupons: 0, sales: 0, ledger: 0, shipments: 0, signatures: 0, legacyContracts: 0, openReturn: false };

describe("voltar para Candidatas (D-RETURNAPP)", () => {
  it("só volta quem entrou sem contrato, cupom de creator, venda e envio", () => {
    expect(returnBlocker(clean)).toBeNull();
    expect(returnBlocker({ ...clean, status: "INACTIVE" })).toBeNull();
    expect(returnBlocker({ ...clean, contractSigned: false })).toBeNull();
    expect(returnBlocker({ ...clean, archivedAt: new Date() })).toBe("está arquivada");
    expect(returnBlocker({ ...clean, status: "DEACTIVATED" })).toBe("está desligada");
    expect(returnBlocker({ ...clean, openReturn: true })).toBe("já está em Candidatas esperando aprovação");
    expect(returnBlocker({ ...clean, awaitingContractAt: new Date() })).toBe("já foi aprovada e espera o contrato");
    expect(returnBlocker({ ...clean, contractSigned: true })).toBe("tem contrato assinado");
    expect(returnBlocker({ ...clean, signatures: 1 })).toBe("tem contrato assinado");
    expect(returnBlocker({ ...clean, legacyContracts: 1 })).toBe("tem contrato assinado");
    expect(returnBlocker({ ...clean, creatorCoupons: 1 })).toBe("tem cupom de creator");
    expect(returnBlocker({ ...clean, sales: 1 })).toBe("tem venda ou lançamento no extrato");
    expect(returnBlocker({ ...clean, ledger: 1 })).toBe("tem venda ou lançamento no extrato");
    expect(returnBlocker({ ...clean, shipments: 1 })).toBe("já recebeu ou pediu produtos");
  });

  it("texto do resultado conta as que voltaram e diz por que as outras ficaram de fora", () => {
    expect(returnResultText(1, [])).toEqual({ ok: "1 voltou para Candidatas e ficou Pausada." });
    expect(returnResultText(16, [{ creatorId: "x", name: "Géssica", reason: "já recebeu ou pediu produtos" }])).toEqual({
      ok: "16 voltaram para Candidatas e ficaram Pausadas. Ficaram de fora: Géssica (já recebeu ou pediu produtos).",
    });
    expect(returnResultText(0, [{ creatorId: "x", name: "Ana", reason: "tem cupom de creator" }])).toEqual({ error: "Nenhuma voltou para Candidatas. Ficaram de fora: Ana (tem cupom de creator)." });
  });
});

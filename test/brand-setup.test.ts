import { describe, expect, it } from "vitest";
import { SETUP_DECISIONS, setupBlockMessage, setupDecisionBlock, setupSteps, type SetupFacts } from "@/domain";
import { staffNav } from "@/lib/staff/nav";

const empty: SetupFacts = {
  brandName: "Shoty", pending: [...SETUP_DECISIONS], managers: 0, candidates: 0, activeCreators: 0, creatorGoal: 50, creatorProfile: "Microinfluenciadoras",
  commissionBps: 1500, discountBps: 500, releaseMinCents: 30_000, releaseBasis: "SALES", storeConnected: false, products: 0, welcomeProducts: 0, shipFrom: false,
  paused: true, company: false, nfService: false, financeEmail: false, contractText: false, contractTemplate: false, contractAccount: false, terms: false,
  whatsapp: false, intakeUrl: "https://social.useshoty.com.br", launchOn: "2027-01-19", productDueOn: "2027-01-04", today: "2026-12-22",
};
const ready: SetupFacts = {
  ...empty, pending: ["OPEN"], managers: 1, storeConnected: true, products: 2, welcomeProducts: 1, shipFrom: true, company: true, nfService: true,
  financeEmail: true, contractText: true, contractTemplate: true, terms: true,
};
const state = (f: SetupFacts, key: string) => setupSteps(f).find((s) => s.key === key)!.state;

describe("tela Configurar (D-BRANDSETUP)", () => {
  it("marca nova: só a captação está pronta e nenhum valor padrão aparece como se fosse decisão", () => {
    const steps = setupSteps(empty);
    expect(steps.filter((s) => s.state === "pronto").map((s) => s.key)).toEqual(["captacao"]);
    expect(state(empty, "mensagens")).toBe("opcional");
    expect(state(empty, "abrir")).toBe("esperando");
    const text = JSON.stringify(steps);
    expect(text).not.toMatch(/15%|5%|300/);
    expect(text).toContain("04/01/2027");
  });

  it("liberar só depois de tudo; WhatsApp, Autentique e pausa são opcionais", () => {
    expect(setupDecisionBlock(empty, "OPEN")).toMatch(/Comissão/);
    expect(setupDecisionBlock({ ...ready, storeConnected: false }, "OPEN")).toMatch(/Loja Shopify/);
    expect(setupDecisionBlock(ready, "OPEN")).toBeNull();
    expect(state(ready, "abrir")).toBe("falta");
    expect(state({ ...ready, pending: [] }, "abrir")).toBe("pronto");
  });

  it("produto e contrato pedem o que vem antes", () => {
    expect(setupDecisionBlock(empty, "PRODUCT")).toMatch(/produto/);
    expect(setupDecisionBlock({ ...empty, contractText: true }, "CONTRACT")).toMatch(/pagamento/);
    expect(setupDecisionBlock(empty, "COMMISSION")).toBeNull();
  });

  it("mensagem do bloqueio diz o nome de cada pendência", () => {
    expect(setupBlockMessage("Shoty", ["OPEN", "COMMISSION"])).toContain("definir comissão, liberação das aprovações");
  });

  it("a aba só aparece na marca em preparação", () => {
    const g = [{ role: "GESTAO" as const, brandId: "b" }];
    const tabs = (guided: boolean) => staffNav(g, g, guided).find((i) => i.label === "Configurações")?.tabs?.map((t) => t.label);
    expect(tabs(true)).toEqual(["Configurar", "Cupons", "Claude"]);
    expect(tabs(false)).toEqual(["Cupons", "Claude"]);
  });
});

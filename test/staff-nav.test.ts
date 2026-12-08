import { scopeGrants } from "@/lib/auth/permissions";
import { describe, expect, it } from "vitest";
import { activeTab, allianceNav, hasAlliancePanel, inAllBrands, staffNav } from "@/lib/staff/nav";

const labels = (role: "SUPER_ADMIN" | "GESTAO" | "ENVIO" | "PAGAMENTO" | "HUNTER" | "TIKTOK", brandId: string | null = "b") =>
  staffNav([{ role, brandId }]).map((i) => i.label);

describe("menu da equipe por papel", () => {
  it("cada papel vê só o que pode usar, em grupos com abas (D-MENUGROUPS)", () => {
    expect(labels("SUPER_ADMIN", null)).toEqual(["Início", "Creators", "Hunters", "Vendas", "Pagamentos", "Envios", "Configurações"]);
    // M1.1 (D-WDAPPROVE): a Gestão aprova saques, então vê Pagamentos (só a aba Saques).
    expect(labels("GESTAO")).toEqual(["Início", "Creators", "Hunters", "Vendas", "Pagamentos", "Envios", "Configurações"]);
    expect(labels("ENVIO")).toEqual(["Início", "Ações", "Envios"]);
    expect(labels("PAGAMENTO")).toEqual(["Início", "Creators", "Vendas", "Pagamentos", "Configurações"]);
    expect(labels("HUNTER")).toEqual(["Início", "Minhas indicações", "Prospecção"]);
    expect(labels("TIKTOK")).toEqual(["TikTok"]); // D-TIKTOKLIST: a Mafe vê só a lista
    const tabs = (role: "SUPER_ADMIN" | "GESTAO" | "PAGAMENTO", label: string) =>
      staffNav([{ role, brandId: role === "SUPER_ADMIN" ? null : "b" }]).find((i) => i.label === label)?.tabs?.map((t) => t.label);
    expect(tabs("SUPER_ADMIN", "Creators")).toEqual(["Creators", "Candidatas", "Ações", "Campanhas", "Conteúdo", "TikTok"]);
    expect(tabs("SUPER_ADMIN", "Configurações")).toEqual(["Marcas", "Equipe", "Contratos", "Termo", "Cupons", "Shopify", "Importar", "Claude"]);
    // Dentro de uma marca o menu usa o acesso recortado para ela; as abas globais seguem o acesso inteiro (a Equipe
    // tinha sumido para o super admin em 19/11).
    const sa = [{ role: "SUPER_ADMIN" as const, brandId: null }];
    const inBrand = staffNav(scopeGrants(sa, "b"), sa).find((i) => i.label === "Configurações")?.tabs?.map((t) => t.label);
    expect(inBrand).toEqual(["Marcas", "Equipe", "Contratos", "Termo", "Cupons", "Shopify", "Importar", "Claude"]);
    expect(staffNav(scopeGrants([{ role: "GESTAO" as const, brandId: "b" }], "b"), [{ role: "GESTAO" as const, brandId: "b" }]).find((i) => i.label === "Configurações")?.tabs?.map((t) => t.label)).toEqual(["Cupons", "Claude"]);
    // D-TEAMROLES: Gestão com o papel Equipe vê também a aba Equipe (dentro de qualquer marca dela).
    const fatima = [{ role: "GESTAO" as const, brandId: "b" }, { role: "EQUIPE" as const, brandId: "b" }];
    expect(staffNav(scopeGrants(fatima, "b"), fatima).find((i) => i.label === "Configurações")?.tabs?.map((t) => t.label)).toEqual(["Equipe", "Cupons", "Claude"]);
    // M3.4b: quem não é super admin vê em Configurações a aba Claude; D-SALESRANK: a Gestão vê também Cupons.
    expect(tabs("GESTAO", "Configurações")).toEqual(["Cupons", "Claude"]);
    // Cada papel só vê as abas que pode usar; o item do menu abre a primeira delas.
    expect(tabs("PAGAMENTO", "Creators")).toEqual(["Creators", "Candidatas", "Campanhas", "Conteúdo"]);
    expect(tabs("PAGAMENTO", "Vendas")).toEqual(["Vendas", "Pedidos", "Escada", "Produtos"]);
    // D-SALESRANK: Vendas abre no ranking; Pedidos é a lista; Cupons foi para Configurações.
    expect(tabs("GESTAO", "Vendas")).toEqual(["Vendas", "Pedidos", "Escada", "Produtos", "Redes e origem"]);
    // D-PAYQUEUE: Abertura e Planilha saíram de Configurações e ficam em Pagamentos → Relatórios.
    expect(tabs("GESTAO", "Pagamentos")).toEqual(["Pagamentos CNPJ", "Pagamentos CPF", "Relatórios"]);
    expect(tabs("PAGAMENTO", "Configurações")).toEqual(["Claude"]);
    expect(tabs("GESTAO", "Hunters")).toEqual(["Hunters", "Prospecção"]);
    expect(staffNav([{ role: "GESTAO", brandId: "b" }]).find((i) => i.label === "Vendas")?.href).toBe("/vendas");
  });

  it("aba aberta: a mais específica para o caminho", () => {
    const tabs = [{ href: "/saques" }, { href: "/abertura" }, { href: "/saques/conferencia" }];
    expect(activeTab(tabs, "/admin/saques")).toBe("/saques");
    expect(activeTab(tabs, "/admin/saques/conferencia")).toBe("/saques/conferencia");
    expect(activeTab(tabs, "/admin/saques/nf/123")).toBe("/saques");
    expect(activeTab(tabs, "/admin/vendas")).toBeNull();
    const sales = [{ href: "/vendas" }, { href: "/vendas/pedidos" }];
    expect(activeTab(sales, "/admin/vendas/pedidos")).toBe("/vendas/pedidos");
    expect(activeTab(sales, "/admin/vendas")).toBe("/vendas");
  });

  it("A1: painel da Alliance para super admin ou quem atende mais de uma marca; menu da Alliance", () => {
    expect(hasAlliancePanel([{ role: "SUPER_ADMIN", brandId: null }], 1)).toBe(true);
    expect(hasAlliancePanel([{ role: "GESTAO", brandId: "a" }], 1)).toBe(false);
    expect(hasAlliancePanel([{ role: "GESTAO", brandId: "a" }, { role: "GESTAO", brandId: "b" }], 2)).toBe(true);
    expect(allianceNav([{ role: "SUPER_ADMIN", brandId: null }]).map((i) => i.label)).toEqual(["Início", "Configurações"]);
    expect(allianceNav([{ role: "GESTAO", brandId: "a" }]).map((i) => i.label)).toEqual(["Início"]);
    // Configurações de "Todas as marcas" abre Marcas com as três; dentro de uma marca, Marcas mostra só ela.
    expect(allianceNav([{ role: "SUPER_ADMIN", brandId: null }])[1]!.href).toBe("/marcas?todas=1");
    expect([inAllBrands("/admin", null), inAllBrands("/admin/marcas", "1"), inAllBrands("/admin/marcas", null), inAllBrands("/admin/vendas", "1")]).toEqual([true, true, false, false]);
    expect(staffNav([{ role: "ENVIO", brandId: "a" }])[0]).toEqual({ href: "/marca", label: "Início", icon: "home" });
  });
});

describe("troca de marca (brandSwitchPath)", () => {
  it("fica na mesma aba e sai da creator da marca anterior", async () => {
    const { brandSwitchPath } = await import("@/lib/staff/nav");
    expect(brandSwitchPath("/admin")).toBe("/admin/marca");
    expect(brandSwitchPath("/admin/pagamentos/cpf")).toBe("/admin/pagamentos/cpf");
    expect(brandSwitchPath("/admin/vendas/pedidos")).toBe("/admin/vendas/pedidos");
    expect(brandSwitchPath("/admin/creators/560cf70b-bd96-4293-908f-30440475516a")).toBe("/admin/creators");
    expect(brandSwitchPath("/admin/creators/acoes")).toBe("/admin/creators/acoes");
  });
});

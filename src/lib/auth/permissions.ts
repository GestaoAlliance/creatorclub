/**
 * Quem pode o quê, por marca. Regra pura (sem banco), testada em test/permissions.test.ts.
 * Negar por padrão: permissão que não está na matriz não existe para o papel.
 * Tabela decidida em 2026-10-09 (D-ROLES em docs/DECISIONS.md).
 */

export type StaffRole = "SUPER_ADMIN" | "GESTAO" | "ENVIO" | "PAGAMENTO" | "HUNTER" | "TIKTOK" | "VIEWER" | "EQUIPE";

export type Permission =
  | "creators.view" // lista e ficha das creators da marca
  | "creators.edit" // creator, cupom, % de comissão e desconto
  | "money.view" // vendas, comissões, saldos
  | "withdrawals.view" // ver a fila de saques e a NF (Gestão e Pagamento)
  | "withdrawals.approve" // M1.1 (D-WDAPPROVE): aprovar ou recusar o pedido em análise (Gestão)
  | "withdrawals.manage" // pagar (ou recusar) o saque aprovado; abertura e conferência da planilha (Pagamento)
  | "shipping.view" // lista de envio
  | "shipping.manage" // registrar e atualizar envios de produtos (D-SHIPWHO)
  | "personal.address" // endereço da creator
  | "personal.fiscal" // CPF, CNPJ, chave Pix
  | "ledger.adjust" // ajuste manual de saldo
  | "prospects.own" // prospecções do próprio hunter
  | "integrations.manage" // conectar loja Shopify
  | "staff.manage" // convidar e remover pessoas da equipe
  | "staff.roles" // D-TEAMROLES: dar, trocar e tirar funções da equipe nas marcas do papel (sem super admin)
  | "portal.viewAs" // ver o portal de uma creator, só leitura (D-VIEWAS)
  | "tiktok.view" // D-TIKTOKLIST: lista de quem tem TikTok (só leitura)
  | "performance.view"; // D-VIEWER: painel Desempenho (Gestão e Leitura)

const ALL: readonly Permission[] = [
  "creators.view",
  "creators.edit",
  "money.view",
  "withdrawals.view",
  "withdrawals.approve",
  "withdrawals.manage",
  "shipping.view",
  "shipping.manage",
  "personal.address",
  "personal.fiscal",
  "ledger.adjust",
  "prospects.own",
  "integrations.manage",
  "staff.manage",
  "staff.roles",
  "portal.viewAs",
  "tiktok.view",
  "performance.view",
];

export const ROLE_PERMISSIONS: Record<StaffRole, readonly Permission[]> = {
  SUPER_ADMIN: ALL,
  // U6 (D-PROSPECT): a Gestão também prospecta (e vê as prospecções de todas pela creators.edit).
  GESTAO: ["creators.view", "creators.edit", "money.view", "withdrawals.view", "withdrawals.approve", "personal.address", "personal.fiscal", "shipping.view", "shipping.manage", "prospects.own", "tiktok.view", "performance.view"],
  ENVIO: ["shipping.view", "shipping.manage", "personal.address"],
  // D-ADJUST: ajuste manual de saldo é só do SUPER_ADMIN.
  // D-WDPAYAPPROVE (responsável, 2026-11-13): o Pagamento também aprova o pedido em análise (confere a nota, aprova e
  // paga), sem esperar a Gestão.
  PAGAMENTO: ["creators.view", "money.view", "withdrawals.view", "withdrawals.approve", "withdrawals.manage", "personal.fiscal"],
  HUNTER: ["prospects.own"],
  // D-TIKTOKLIST: só a lista do TikTok (ex.: a Mafe), sem vendas, saldo, CPF ou pagamentos.
  TIKTOK: ["tiktok.view"],
  // D-VIEWER (reunião de 2026-10-27; responsável): Admin Botanika e Guilherme acompanham custos, impostos e o andamento,
  // sem mudar nada: creators, vendas, saldos, saques com a NF, envios e Desempenho, só leitura.
  VIEWER: ["creators.view", "money.view", "withdrawals.view", "shipping.view", "personal.address", "personal.fiscal", "performance.view"],
  // D-TEAMROLES (responsável, 2026-12-08: a Fátima dá funções às pessoas): só as funções da equipe na marca do papel.
  // Não convida, não remove pessoa, não mexe em super admin nem no próprio papel Equipe; somado à Gestão dela.
  EQUIPE: ["staff.roles"],
};

/** Papel da pessoa: global (brandId null, só SUPER_ADMIN) ou numa marca. */
export type Grant = { role: StaffRole; brandId: string | null };

/** Marcas em que a permissão vale: "ALL" (super admin) ou a lista de marcas (pode ser vazia). */
export function brandsWith(grants: readonly Grant[], permission: Permission): "ALL" | string[] {
  const brands = new Set<string>();
  for (const grant of grants) {
    if (!ROLE_PERMISSIONS[grant.role].includes(permission)) continue;
    if (grant.brandId === null) {
      if (grant.role === "SUPER_ADMIN") return "ALL";
      continue; // papel global só existe para SUPER_ADMIN (trava no banco também)
    }
    brands.add(grant.brandId);
  }
  return [...brands].sort();
}

export function can(grants: readonly Grant[], permission: Permission, brandId: string): boolean {
  const allowed = brandsWith(grants, permission);
  return allowed === "ALL" || allowed.includes(brandId);
}

/**
 * A1 (D-ALLIANCE): papéis vistos dentro de uma marca. Quem é global (super admin) passa a valer só nela; papéis de
 * outras marcas saem. Usado para cada tela da equipe mostrar só a marca escolhida no topo. Não serve para decidir
 * acesso a telas globais (Equipe, Termo, Contratos, Shopify): essas continuam usando os papéis completos.
 */
export function scopeGrants(grants: readonly Grant[], brandId: string): Grant[] {
  return grants.flatMap((g) => (g.brandId === null ? [{ role: g.role, brandId }] : g.brandId === brandId ? [g] : []));
}

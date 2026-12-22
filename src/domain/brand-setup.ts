/**
 * D-BRANDSETUP: tela "Configurar" de uma marca em preparação (a primeira é a Shoty, D-SHOTY). Regra pura: diz, etapa por
 * etapa, o que está pronto, o que falta, quem resolve e onde. O que é decisão do responsável fica em
 * `Brand.setupPending`, com nome; enquanto houver uma, ninguém é aprovada na marca (o banco também recusa).
 * Nenhum valor é sugerido aqui: comissão, desconto, mínimo e contrato só existem depois que o responsável define.
 */

export const SETUP_DECISIONS = ["PROFILE", "COMMISSION", "DISCOUNT", "PRODUCT", "PAYMENT", "CONTRACT", "OPEN"] as const;
export type SetupDecision = (typeof SETUP_DECISIONS)[number];

export const SETUP_LABEL: Record<SetupDecision, string> = {
  PROFILE: "faixa de seguidores",
  COMMISSION: "comissão",
  DISCOUNT: "desconto do cupom",
  PRODUCT: "produto que vai para a creator",
  PAYMENT: "regra de pagamento",
  CONTRACT: "contrato",
  OPEN: "liberação das aprovações",
};

export const isSetupDecision = (v: string): v is SetupDecision => (SETUP_DECISIONS as readonly string[]).includes(v);

/** Por que não dá para aprovar ainda. */
export function setupBlockMessage(brandName: string, pending: readonly string[]): string {
  const names = SETUP_DECISIONS.filter((d) => pending.includes(d)).map((d) => SETUP_LABEL[d]);
  return `A ${brandName} ainda está em preparação: ninguém é aprovada até definir ${names.join(", ")} (Configurações › Configurar).`;
}

/** Tudo que a tela lê do banco. */
export type SetupFacts = {
  brandName: string;
  pending: readonly string[];
  /** Pessoas com função nesta marca (fora os super admins, que veem todas). */
  managers: number;
  candidates: number;
  activeCreators: number;
  creatorGoal: number | null;
  creatorProfile: string | null;
  commissionBps: number;
  discountBps: number;
  releaseMinCents: number;
  releaseBasis: "SALES" | "COMMISSION";
  storeConnected: boolean;
  products: number;
  welcomeProducts: number;
  shipFrom: boolean;
  /** Pedidos de produtos pausados. */
  paused: boolean;
  company: boolean;
  nfService: boolean;
  financeEmail: boolean;
  contractText: boolean;
  contractTemplate: boolean;
  contractAccount: boolean;
  terms: boolean;
  whatsapp: boolean;
  intakeUrl: string | null;
  launchOn: string | null;
  productDueOn: string | null;
  today: string;
};

export type SetupState = "pronto" | "falta" | "esperando" | "opcional";
export type SetupCheck = { label: string; ok: boolean; optional?: boolean; hint?: string };
export type SetupStep = {
  key: string;
  title: string;
  why: string;
  state: SetupState;
  checks: SetupCheck[];
  how: string[];
  /** Quem resolve. */
  owner: string;
  /** Decisão que se toma na própria tela. */
  decision?: SetupDecision;
  link?: { href: string; label: string };
};

const pct = (bps: number) => `${(bps / 100).toLocaleString("pt-BR", { maximumFractionDigits: 2 })}%`;
const brl = (cents: number) => (cents / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const dm = (day: string) => day.split("-").reverse().join("/");

export function setupSteps(f: SetupFacts): SetupStep[] {
  const decided = (d: SetupDecision) => !f.pending.includes(d);
  const step = (s: Omit<SetupStep, "state">): SetupStep => ({
    ...s,
    // Etapa só de itens opcionais, nenhum ligado: não trava nada, mas também não está pronta.
    state: !s.checks.every((c) => c.ok || c.optional) ? "falta" : s.checks.some((c) => c.ok) ? "pronto" : "opcional",
  });
  const steps: SetupStep[] = [
    step({
      key: "equipe",
      title: "Quem cuida",
      why: `Fátima cuida das creators. No time da ${f.brandName} entram só Vitor, Fátima, Vanessa e Gabriel.`,
      owner: "Vitor",
      checks: [{ label: "Alguém com função na marca", ok: f.managers > 0, hint: "Quem é super admin já vê todas as marcas e não conta aqui." }],
      how: ["Abra Equipe.", `Na linha da Fátima, dê a função Gestão na ${f.brandName}.`, "Faça o mesmo com Vanessa e Gabriel, se eles ainda não veem a marca.", "Não dê função para mais ninguém."],
      link: { href: "/admin/equipe", label: "Abrir Equipe" },
    }),
    step({
      key: "captacao",
      title: "Captação",
      why: "O botão da bio já recebe quem quer ser creator. O contato cai no CRM e a conversa segue no WhatsApp da Fátima.",
      owner: "Fátima",
      checks: [
        { label: "Página da bio cadastrada como porta de entrada", ok: Boolean(f.intakeUrl) },
        { label: "Primeira candidata cadastrada aqui", ok: f.candidates + f.activeCreators > 0, optional: true, hint: "O contato do CRM não vem para cá sozinho." },
      ],
      how: ["No CRM, filtre pela etiqueta quero-ser-creator.", "Converse pelo WhatsApp e veja se o perfil serve.", "Se servir, cadastre aqui em Nova candidata, com Instagram e endereço."],
      link: { href: "/admin/candidatas/nova", label: "Nova candidata" },
    }),
    step({
      key: "perfil",
      title: "Perfil das creators",
      why: `No início, só microinfluenciadoras.${f.creatorGoal ? ` Meta de ${f.creatorGoal}.` : ""}`,
      owner: "Vitor, com a Fátima",
      decision: "PROFILE",
      checks: [{ label: decided("PROFILE") ? `Definido: ${f.creatorProfile ?? ""}` : "Faixa de seguidores definida", ok: decided("PROFILE") }],
      how: ["Escreva de quantos a quantos seguidores a marca chama de micro.", "Serve de guia para a Fátima. O sistema não recusa ninguém pelo número."],
    }),
    step({
      key: "comissao",
      title: "Comissão",
      why: "Quanto a creator ganha sobre as vendas do cupom dela.",
      owner: "Vitor",
      decision: "COMMISSION",
      checks: [{ label: decided("COMMISSION") ? `Definida: ${pct(f.commissionBps)}` : "Porcentagem definida", ok: decided("COMMISSION") }],
      how: ["Digite a porcentagem e salve.", "Na aprovação ela já vem preenchida e pode mudar creator a creator."],
    }),
    step({
      key: "cupom",
      title: "Cupom",
      why: "Desconto que a seguidora ganha. O cupom de cada creator é criado na loja quando ela é liberada.",
      owner: "Vitor",
      decision: "DISCOUNT",
      checks: [{ label: decided("DISCOUNT") ? `Definido: ${pct(f.discountBps)}` : "Desconto definido", ok: decided("DISCOUNT") }],
      how: ["Digite a porcentagem de desconto e salve.", "O nome do cupom é escolhido na aprovação de cada creator."],
    }),
    step({
      key: "loja",
      title: "Loja Shopify",
      why: "Sem a loja não há cupom, venda nem comissão.",
      owner: "Quem administra a loja",
      checks: [
        { label: "Loja conectada", ok: f.storeConnected },
        { label: "Produtos da loja aparecendo aqui", ok: f.products > 0 },
      ],
      how: [`Com a ${f.brandName} escolhida no topo, abra Shopify.`, "Siga os campos da tela com os dados do aplicativo da loja.", "Espere os produtos aparecerem."],
      link: { href: "/admin/sync", label: "Conectar a loja" },
    }),
    step({
      key: "produto",
      title: "Produto na mão da creator",
      why: f.productDueOn ? `Tem que chegar até ${dm(f.productDueOn)}.` : "O que vai no primeiro envio.",
      owner: "Vitor decide; Fátima acompanha",
      decision: "PRODUCT",
      checks: [
        { label: "Produto do primeiro envio escolhido em Marcas", ok: f.welcomeProducts > 0 },
        { label: "Endereço de quem envia", ok: f.shipFrom },
        { label: "Produto confirmado por você", ok: decided("PRODUCT") },
        { label: "Pedidos de produtos abertos", ok: !f.paused, optional: true, hint: "Estão pausados. Religue em Marcas › Pedidos de produtos quando houver estoque." },
      ],
      how: ["Em Marcas › Kits e envio inicial, escolha o produto.", "Em Marcas › Remetente das etiquetas, preencha o endereço.", "Volte aqui e confirme.", "Não há produto extra por meta de vendas: essa regra não foi definida."],
      link: { href: "/admin/marcas", label: "Abrir Marcas" },
    }),
    step({
      key: "pagamento",
      title: "Pagamento",
      why: "Quando a comissão é liberada e quando cai.",
      owner: "Vitor, com o financeiro",
      decision: "PAYMENT",
      checks: [
        { label: decided("PAYMENT") ? `Mínimo definido: ${brl(f.releaseMinCents)} em ${f.releaseBasis === "SALES" ? "vendas" : "comissão"}` : "Mínimo e calendário definidos", ok: decided("PAYMENT") },
        { label: "Razão social e CNPJ", ok: f.company },
        { label: "Código do serviço da nota", ok: f.nfService },
        { label: "E-mail do financeiro", ok: f.financeEmail },
      ],
      how: ["Em Marcas › Calendário de pagamentos, ajuste os dias. Os que aparecem lá são o padrão do sistema, não uma decisão sua.", "Em Marcas, preencha os dados da empresa, da nota fiscal e do financeiro.", "Volte aqui, digite o mínimo e confirme."],
      link: { href: "/admin/marcas", label: "Abrir Marcas" },
    }),
    step({
      key: "contrato",
      title: "Contrato e termo",
      why: "A creator só é liberada depois de assinar.",
      owner: "Vitor, com o jurídico",
      decision: "CONTRACT",
      checks: [
        { label: "Texto do contrato de Influencer publicado", ok: f.contractText },
        { label: "Termo de uso publicado", ok: f.terms },
        { label: "Autentique ligado", ok: f.contractAccount, optional: true, hint: "Sem ele, o contrato é assinado fora e a Gestão marca como assinado." },
        { label: "Duração definida e contrato confirmado", ok: decided("CONTRACT") && f.contractTemplate },
      ],
      how: ["Publique o texto aprovado em Contratos.", "Publique o termo em Termo.", "Volte aqui, digite a duração em meses e confirme."],
      link: { href: "/admin/contratos", label: "Abrir Contratos" },
    }),
    step({
      key: "mensagens",
      title: "Avisos para a creator",
      why: "E-mail e WhatsApp automáticos depois que ela já é creator. Hoje não sai nada.",
      owner: "Vitor",
      checks: [{ label: "WhatsApp de avisos ligado", ok: f.whatsapp, optional: true, hint: "Sem ele, os avisos saem no portal e por e-mail." }],
      how: ["O WhatsApp da Fátima continua para conversar, separado dos avisos.", "Para ligar os avisos, escolha um número da marca e preencha em Marcas › WhatsApp dos avisos."],
      link: { href: "/admin/marcas", label: "Abrir Marcas" },
    }),
  ];
  const missing = steps.filter((s) => s.state === "falta");
  const opened = decided("OPEN");
  steps.push({
    key: "abrir",
    title: "Liberar as aprovações",
    why: "Até aqui, ninguém pode ser aprovada. É a última chave.",
    owner: "Vitor",
    decision: "OPEN",
    state: opened ? "pronto" : missing.length ? "esperando" : "falta",
    checks: [{ label: opened ? "Aprovações liberadas" : missing.length ? `Antes, falta: ${missing.map((s) => s.title).join(", ")}` : "Tudo pronto: falta a sua liberação", ok: opened }],
    how: ["Liberar não aprova ninguém nem manda mensagem.", "Depois disso, a Fátima aprova uma a uma em Candidatas."],
  });
  return steps;
}

/** Pode confirmar esta decisão agora? null = pode; senão, o motivo. */
export function setupDecisionBlock(f: SetupFacts, d: SetupDecision): string | null {
  if (d === "PRODUCT") {
    if (f.welcomeProducts === 0) return "Escolha antes o produto do primeiro envio em Marcas › Kits e envio inicial.";
    if (!f.shipFrom) return "Preencha antes o endereço de quem envia em Marcas › Remetente das etiquetas.";
  }
  if (d === "CONTRACT") {
    if (!f.contractText) return "Publique antes o texto do contrato em Contratos.";
    if (f.pending.includes("PAYMENT")) return "Defina antes o pagamento: o mínimo entra no contrato.";
  }
  if (d === "OPEN") {
    const missing = setupSteps(f).filter((s) => s.key !== "abrir" && s.state === "falta");
    if (missing.length) return `Ainda falta: ${missing.map((s) => s.title).join(", ")}.`;
  }
  return null;
}

/** "O que já conversa entre si" e "o que continua separado" (marca com porta de entrada própria). */
export const SETUP_LINKS: { connected: string[]; separate: string[] } = {
  connected: [
    "Bio: o endereço de inscrição da marca leva para a página da bio. Existe um formulário só.",
    "Bio e CRM: quem toca em quero ser creator entra no CRM com etiqueta própria.",
    "Bio e WhatsApp da Fátima: depois do formulário, a conversa abre no WhatsApp dela.",
  ],
  separate: [
    "CRM e Creator Club: o contato não passa sozinho. A Fátima cadastra quem serve.",
    "Grupos Comunidade e VIP: são de clientes e ficam no CRM.",
    "E-mail de creators da marca: é só para conversa. Os convites do sistema saem de outra caixa.",
    "Botanika, VermeFree e Revita Derma: creators, cupons, vendas e saldos não se misturam.",
  ],
};

import { DEFAULT_WITHDRAWAL_DAYS, requestDaysText, type WithdrawalDays } from "./withdrawal-days";
import { kitNoun } from "./kit";
import { formatBRL } from "./money";

/**
 * Avisos para a creator (U5, D-NOTICES): título, texto, para onde leva no portal e a chave que impede repetir.
 * O link (`path`) é relativo ao portal da marca (ex.: "/saque" vira "/portal/botanika/saque").
 */

export type NoticeKind =
  | "COMMISSION_RELEASED"
  | "KIT_AVAILABLE"
  | "SHIPPED"
  | "WITHDRAWAL_PAID"
  | "WITHDRAWAL_APPROVED"
  | "WITHDRAWAL_REJECTED"
  | "FIRST_SALE"
  | "WITHDRAWAL_WINDOW"
  | "NEAR_MINIMUM"
  | "CONTRACT_ENDING"
  | "IDLE"
  | "WITHDRAWAL_BANK_REJECTED"
  | "PARTNERSHIP_ACTIVE"
  | "SHIPMENT_DELIVERED"
  | "RECEIPT_CHECK"
  /** D-BULKMSG: mensagem que a equipe escreve para várias creators de uma vez. */
  | "TEAM_MESSAGE"
  /** D-PORTALCAMPAIGN: a equipe publicou uma campanha para o público dela. */
  | "CAMPAIGN_NEW"
  /** D-PIXCHANGE: a chave Pix foi trocada (aviso contra golpe). */
  | "PIX_CHANGED"
  /** D-LADDER: revisão do dia 1º (WhatsApp, portal; e-mail se o WhatsApp falhar). */
  | "LADDER_UP"
  | "LADDER_DOWN"
  /** D-LADDER: só no sininho do portal (nunca WhatsApp nem e-mail). */
  | "LADDER_PASSED"
  | "LADDER_POSITION_UP"
  | "LADDER_CLOSE";

/** D-LADDER: avisos que ficam só no sininho do portal (o envio por WhatsApp e e-mail pula estes). */
export const PORTAL_ONLY_NOTICE_KINDS: readonly NoticeKind[] = ["LADDER_PASSED", "LADDER_POSITION_UP", "LADDER_CLOSE"];

export type Notice = { kind: NoticeKind; dedupeKey: string; title: string; body: string; path: string | null };

const MONTHS = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
const monthName = (m: string) => `${MONTHS[Number(m.slice(5)) - 1]} de ${m.slice(0, 4)}`;
const brl = (c: number) => formatBRL(c).replace(/ /g, " ");
const items = (n: number, brandSlug: string) => `${n} ${kitNoun(brandSlug, n)}`;

export const notices = {
  /**
   * D-CONTRACTFLOW: contrato assinado e cupom criado: a plataforma está ativa. O texto é a mensagem de aprovação (cupom,
   * primeiro pedido na aba Pedidos, acesso); sai no portal, no WhatsApp e no e-mail (mesmo com o WhatsApp ligado).
   */
  partnershipActive: (brandName: string, message: string): Notice => ({
    kind: "PARTNERSHIP_ACTIVE",
    dedupeKey: "partnership:active",
    title: `Sua parceria com a ${brandName} está ativa!`,
    body: message,
    path: "/envios",
  }),
  /**
   * D-IDLE45 (reunião de 2026-10-27; texto escolhido pelo responsável, sem falar em encerrar até o parecer jurídico):
   * N dias sem venda com o cupom. Uma vez por período parado (`since` = última venda ou início; `step` = 1º, 2º… período).
   */
  idle: (days: number, since: string, step: number): Notice => ({
    kind: "IDLE",
    dedupeKey: `idle:${since}:${step}`,
    title: `${days} dias sem vendas com o seu cupom`,
    body: `Faz ${days} dias que não entra venda com o seu cupom. Bora divulgar? Se precisar de ideia de conteúdo ou ajuda, fala com a gente.`,
    path: null,
  }),
  /** Fechamento do mês (dia 1) liberou comissão (D-CONTRACT). */
  commissionReleased: (month: string, days: WithdrawalDays = DEFAULT_WITHDRAWAL_DAYS, withBalanceMinCents?: number): Notice => ({
    kind: "COMMISSION_RELEASED",
    dedupeKey: `release:${month}`,
    title: "Sua comissão foi liberada",
    // D-MINBALANCE: liberou somando o saldo que ela já tinha (texto aprovado pela Vanessa).
    body: withBalanceMinCents
      ? `Sua comissão de ${monthName(month)}, somada ao saldo que você já tinha liberado, passou do mínimo de ${formatBRL(withBalanceMinCents)} e ficou disponível. Peça o saque ${requestDaysText(days)}, com a nota fiscal do valor total.`
      : `O acumulado até ${monthName(month)} chegou ao mínimo do contrato e a comissão ficou disponível. Peça o saque ${requestDaysText(days)}, com a nota fiscal do valor total.`,
    path: "/saque",
  }),
  /** Kit do mês (D-KIT), de boas-vindas (D-WELCOMEKIT) ou da meta de vendas (D-GOALKIT; `month` = dia em que a janela começou). */
  kitAvailable: (kind: "MONTHLY" | "WELCOME" | "GOAL", month: string, products: number, brandSlug = "botanika", step?: number): Notice => ({
    kind: "KIT_AVAILABLE",
    // D-TIERKIT: o mesmo mês pode liberar mais de uma vez (uma por faixa).
    dedupeKey: step ? `kit:${kind}:${month}:${step}` : `kit:${kind}:${month}`,
    title:
      kind === "WELCOME" ? `Seu kit de boas-vindas: ${items(products, brandSlug)}` : kind === "GOAL" ? `Meta batida! Você ganhou ${items(products, brandSlug)}` : `Você ganhou ${items(products, brandSlug)}`,
    body:
      kind === "WELCOME"
        ? "É o kit do início da sua parceria. Escolha os produtos em Pedidos e a equipe prepara o envio."
        : kind === "GOAL"
          ? "Você chegou a R$ 1.000 em vendas com o seu cupom. Escolha em Pedidos e a equipe prepara o envio."
          : `Pelas suas vendas de ${monthName(month)}. Escolha os produtos em Pedidos e a equipe prepara o envio.`,
    path: "/envios",
  }),
  /** D-TRACKING: o que foi enviado e o link do rastreio (clicável no WhatsApp e no e-mail). */
  shipped: (shipmentId: string, carrier: string, trackingCode: string, items: readonly { title: string; quantity: number }[] = [], url: string | null = null): Notice => ({
    kind: "SHIPPED",
    dedupeKey: `shipped:${shipmentId}`,
    title: "Seus produtos foram enviados",
    body: [
      items.length ? `Enviamos: ${items.map((i) => `${i.quantity}x ${i.title}`).join(", ")}.` : null,
      `Envio pela ${carrier}, código de rastreio ${trackingCode}.`,
      url ? `Acompanhe a entrega: ${url}` : null,
      `Quando chegar, toque em "Recebi" em Pedidos.`,
    ].filter(Boolean).join(" "),
    path: "/envios",
  }),
  /** D-TRACKING: a equipe marcou como entregue. */
  delivered: (shipmentId: string, coupon: string | null): Notice => ({
    kind: "SHIPMENT_DELIVERED",
    dedupeKey: `delivered:${shipmentId}`,
    title: "Seus produtos chegaram!",
    body: coupon
      ? `Que tal mostrar nos stories e lembrar seus seguidores do seu cupom ${coupon}? Cada venda com ele conta para você.`
      : "Que tal mostrar nos stories e contar para os seus seguidores?",
    path: "/envios",
  }),
  /** D-TRACKING: 10 dias depois do envio sem "Recebi" (uma vez por envio). */
  receiptCheck: (shipmentId: string): Notice => ({
    kind: "RECEIPT_CHECK",
    dedupeKey: `receipt-check:${shipmentId}`,
    title: "Seus produtos chegaram?",
    body: `Se já chegaram, toque em "Recebi" em Pedidos. Se ainda não, fale com a gente que verificamos a entrega.`,
    path: "/envios",
  }),
  withdrawalPaid: (withdrawalId: string, amountCents: number): Notice => ({
    kind: "WITHDRAWAL_PAID",
    dedupeKey: `withdrawal:${withdrawalId}:paid`,
    title: "Saque pago",
    body: `O pagamento de ${brl(amountCents)} foi feito por Pix na sua chave cadastrada.`,
    path: "/saque",
  }),
  /** M1.1 (D-WDAPPROVE): a Gestão aprovou; o Pagamento faz o Pix. */
  withdrawalApproved: (withdrawalId: string, amountCents: number): Notice => ({
    kind: "WITHDRAWAL_APPROVED",
    dedupeKey: `withdrawal:${withdrawalId}:approved`,
    title: "Saque aprovado",
    body: `Seu pedido de ${brl(amountCents)} foi aprovado e está na fila de pagamento. O Pix cai na sua chave cadastrada.`,
    path: "/saque",
  }),
  withdrawalRejected: (withdrawalId: string, amountCents: number, reason: string): Notice => ({
    kind: "WITHDRAWAL_REJECTED",
    dedupeKey: `withdrawal:${withdrawalId}:rejected`,
    title: "Seu pedido de saque precisa de ajuste",
    body: `O pedido de ${brl(amountCents)} não foi aprovado. Motivo: ${reason.trim().replace(/[.!?]?$/, ".")} O valor continua no seu saldo; corrija e peça de novo dentro da janela.`,
    path: "/saque",
  }),
  /** D-RETORNO: o banco recusou o Pix do saque aprovado; ele vai na próxima remessa. Uma vez por remessa. */
  withdrawalBankRejected: (withdrawalId: string, nsa: number, amountCents: number, reason: string): Notice => ({
    kind: "WITHDRAWAL_BANK_REJECTED",
    dedupeKey: `withdrawal:${withdrawalId}:bank:${nsa}`,
    title: "O banco não conseguiu fazer seu Pix",
    body: `O Pix de ${brl(amountCents)} voltou do banco: ${reason.trim().replace(/[.!?]?$/, ".")} Confira sua chave Pix e o CPF/CNPJ com a equipe; o pagamento vai na próxima remessa.`,
    path: "/saque",
  }),
  /** Janela de saque (D-CONTRACT): aberta no dia 1 e lembrete perto do fim, para quem tem saldo e não pediu. */
  withdrawalWindow: (month: string, endDay: number, availableCents: number, last: boolean): Notice => ({
    kind: "WITHDRAWAL_WINDOW",
    dedupeKey: `window:${month}:${last ? "last" : "open"}`,
    title: last ? `Faltam poucos dias para pedir seu saque` : "A janela de saque está aberta",
    body: `Você tem ${brl(availableCents)} disponível. Peça o saque até o dia ${endDay}, com a nota fiscal do valor total.`,
    path: "/saque",
  }),
  /** Passou de 70% do mínimo do contrato (uma vez por mês). */
  nearMinimum: (month: string, missingCents: number, commission = false): Notice => ({
    kind: "NEAR_MINIMUM",
    dedupeKey: `near-min:${month}`,
    title: "Você está perto de liberar sua comissão",
    body: `Faltam ${brl(missingCents)} ${commission ? "de comissão" : "em vendas"} para chegar ao mínimo do contrato. Quando chegar, a comissão é liberada no fechamento do mês.`,
    path: "/vendas",
  }),
  /** 30 dias antes do fim do contrato. `end` em "AAAA-MM-DD". */
  contractEnding: (end: string): Notice => ({
    kind: "CONTRACT_ENDING",
    dedupeKey: `contract-end:${end}`,
    title: "Sua parceria está perto do fim do contrato",
    body: `O seu contrato vai até ${end.slice(8, 10)}/${end.slice(5, 7)}/${end.slice(0, 4)}. A equipe vai falar com você sobre a renovação.`,
    path: null,
  }),
  firstSale: (): Notice => ({
    kind: "FIRST_SALE",
    dedupeKey: "first-sale",
    title: "Parabéns, sua primeira venda!",
    body: "Alguém comprou com o seu cupom. Acompanhe suas vendas e a sua comissão em Vendas.",
    path: "/vendas",
  }),
  /** D-PORTALCAMPAIGN: campanha publicada (uma vez por campanha); portal, WhatsApp ou e-mail como os outros avisos. */
  campaignNew: (campaignId: string, name: string, startDay: string, endDay: string, prizes: string): Notice => ({
    kind: "CAMPAIGN_NEW",
    dedupeKey: `campaign:${campaignId}`,
    title: `Nova campanha: ${name}`,
    body: `De ${startDay.slice(8, 10)}/${startDay.slice(5, 7)} a ${endDay.slice(8, 10)}/${endDay.slice(5, 7)}. ${prizes} Veja o briefing e toque em "Quero participar".`,
    path: "/campanhas",
  }),
  /** D-PIXCHANGE: chave Pix trocada (por ela ou pela equipe). A chave aparece mascarada; `at` faz cada troca avisar. */
  pixChanged: (masked: string, byTeam: boolean, at: Date): Notice => ({
    kind: "PIX_CHANGED",
    dedupeKey: `pix:${at.getTime()}`,
    title: "Sua chave Pix foi alterada",
    body: `${byTeam ? "A equipe trocou" : "Você trocou"} a chave Pix onde recebe os saques para ${masked}. Se não foi você nem um pedido seu, fale com a equipe da marca agora.`,
    path: "/saque",
  }),
  /**
   * D-LADDER (textos aprovados em 2026-12-04): subiu na revisão do dia 1º. `month` = mês das vendas; `first` = primeiro
   * nome. Sai no WhatsApp (título em negrito + texto + link do portal).
   */
  ladderUp: (month: string, first: string, brandName: string, level: string, benefits: readonly string[]): Notice => ({
    kind: "LADDER_UP",
    dedupeKey: `ladder-move:${month}`,
    title: `Você subiu para ${level} na Escada ${brandName}! 🎉`,
    body: `Oi, ${first}! Com as suas vendas de ${MONTHS[Number(month.slice(5)) - 1]}, você subiu para ${level} na Escada ${brandName}.${benefits.length ? ` Benefícios do ${level}: ${benefits.join("; ")}.` : ""} Veja no seu portal.`,
    path: "/escada",
  }),
  /** D-LADDER: desceu na revisão. `newMonth` = mês que começa; volta ao nível anterior vendendo o mínimo dele. */
  ladderDown: (month: string, newMonth: string, first: string, brandName: string, level: string, previous: string, previousMinCents: number): Notice => ({
    kind: "LADDER_DOWN",
    dedupeKey: `ladder-move:${month}`,
    title: `Seu nível na Escada ${brandName}`,
    body: `Oi, ${first}, tudo bem? Na revisão da Escada ${brandName}, o seu nível de ${MONTHS[Number(newMonth.slice(5)) - 1]} ficou ${level}. Todo mês recomeça: vendendo ${brl(previousMinCents)} este mês, você volta para ${previous}. Qualquer dúvida, fala com a gente. Veja no portal.`,
    path: "/escada",
  }),
  /** D-LADDER (só portal, no máximo 1 por dia): alguém passou na frente. Sem valores (privacidade). */
  ladderPassed: (day: string, otherName: string, position: number, brandName: string): Notice => ({
    kind: "LADDER_PASSED",
    dedupeKey: `ladder-pos:${day}`,
    title: "Passaram você no ranking",
    body: `${otherName} passou você no ranking da Escada ${brandName}. Você está em ${position}º.`,
    path: "/escada",
  }),
  /** D-LADDER (só portal): subiu de posição no ranking do mês. Mesma chave do dia que "passaram você" (um por dia). */
  ladderPositionUp: (day: string, position: number, brandName: string): Notice => ({
    kind: "LADDER_POSITION_UP",
    dedupeKey: `ladder-pos:${day}`,
    title: `Você subiu para ${position}º`,
    body: `Você subiu para ${position}º no ranking da Escada ${brandName}.`,
    path: "/escada",
  }),
  /** D-LADDER (só portal): falta pouco (até 10%) para o próximo nível; uma vez por nível no mês. */
  ladderClose: (month: string, key: string, level: string, missingCents: number): Notice => ({
    kind: "LADDER_CLOSE",
    dedupeKey: `ladder-close:${month}:${key}`,
    title: `Falta pouco para o ${level}`,
    body: `Faltam ${brl(missingCents)} em vendas para você chegar ao ${level} este mês.`,
    path: "/escada",
  }),
};

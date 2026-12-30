# Progresso — Creator Club v2

> **Fonte da verdade do andamento.** Ler este arquivo inteiro no início de toda sessão.
> Atualizar ao fim de cada tarefa, no mesmo commit da tarefa.

## Onde estamos

- **Fase atual:** as 3 marcas no ar em `creatorclub.app.br`. Botanika pagando pelo Creator Club desde novembro
  (conferência dos saques, D-PAYCHECK; pedidos de produtos pausados, D-PRODUCTPAUSE). Seletor de tempo em todas as
  telas da equipe (D-PERIODPICK).
- **Próxima tarefa:** Escada parte 4 (comissão do Ouro da Revita e kit por nível, D-LADDER), quando a Revita
  responder: o kit da Escada substitui os R$ 1.000 em produtos? o Pepti Code volta? Em espera (2026-11-25), aguardando respostas:
  1. **Botanika, contrato com 4 assinaturas** (influencer + Sigismundo pela Botanika + Vanessa e Guilherme testemunhas):
     confirmar e-mails/CPF, se a parceria começa na assinatura da creator ou só depois dos 4, regra dos produtos
     ("mês fechado") e o "Saque pago" (Pix cai no dia útil seguinte). Contratos antigos: em aberto. Preparar por marca
     (lista de signatários), ligado só na Botanika.
  2. **VermeFree, conferência dos saques** (Pamela): agosto (e jun–ago da Victoria) foi pago? Osvaldo pago em dobro.
- **Como revisar (D-REVIEW):** tela nova só vai ao ar com o OK do responsável sobre as capturas (celular, computador,
  claro/escuro) no PR; site ao vivo: https://creatorclub.app.br (cada merge na `main` vai ao ar).
- **Repositório:** `GestaoAlliance/creatorclub` (desde 2026-10-09; o antigo `Botanika-HUb/botanika-creator-club` não recebe mais commits)

### O que depende de quem (conferido em produção em 2026-11-17)

> **D-WHOBRAND (2026-11-25):** só o responsável, Vanessa e Fátima nas 3 marcas; Juci, Guilherme, Álvaro e Sigismundo só
> Botanika; pagamento da VermeFree e Revita: Pamela. Assunto de uma marca nunca vai para quem não é dela.

| Quem | O que | Onde |
|---|---|---|
| **Fátima** (Gestão) | Botanika: clicar em Conferido na Karynne e na Anna Machado (Pagamentos CPF); acompanhar os saques de outubro (pedido até o dia 22, Pix de 20 a 25) | Pagamentos |
| **Lorena, Juliana, Barbieri, Giovanna** (creators) | Cadastrar a chave Pix no pedido de saque (sem ela o saque não sai) | Portal, aba Saque |
| **Ana** (Gestão) | Botanika: 7 donas de cupom a confirmar; "Conferi os números" em 26 ativas | Vendas → Cupons; ficha |
| **Fátima** | VermeFree: classificar os 8 cupons de campanha sem tipo (BRASIL6, BRASIL9, PRIMEIRA5, ZEROTOXINAS10, CASA5, QUIZ10, RECOVERY1111, FRETE1111) | Vendas → Cupons (VermeFree) |
| **Ana** | VermeFree: dona dos cupons JULIA (2 pedidos) e DRGIBRAN (1 pedido; o Kalil não está cadastrado na VermeFree) | Vendas → Cupons (VermeFree) |
| **Guilherme** | VermeFree: comprovantes do que foi pago (jul–set), para acertar o desconto feito pela planilha | Grupo |
| **Guilherme** (VermeFree) | Comprovantes dos pagamentos jul–set e conta SICOOB da VermeFree | Grupo |
| **Responsável** | Convite "Leitura" (VIEWER) de Admin Botanika e Guilherme (nenhum criado ainda) | Equipe |
| **Responsável** | Botanika: logo; remetente das etiquetas nas 3 marcas (código 17.06 gravado em 18/11) | Configurações → Marcas |
| **Responsável** | VermeFree e Revita: conta SICOOB, e-mail do financeiro, WhatsApp dos avisos (instância da Evolution), termo publicado | Configurações → Marcas, Termo |
| **Responsável** | Autentique (contrato na aprovação): chave da API em Integrações (Botanika e VermeFree desconectados) | Configurações → Integrações |
| **Responsável** | Convite de Pagamento "Vanessa Pagamentos" ainda aberto na Botanika (ela já tem o papel por outro convite): revogar | Equipe |
| **Responsável** | Revisar os textos de contrato e termo (de preferência com advogado); dump privado do `creator-hub` antigo | Contratos, Termo, Supabase antigo |

Já resolvido desde 24/10: aberturas de saldo aprovadas nas 3 marcas; Botanika sem cupom sem tipo e sem taxa a
confirmar; SICOOB e WhatsApp da Botanika; Envio (Álvaro, Analise) e Pagamento (Financeiro, Vanessa) com acesso;
Fátima com acesso nas 3 marcas; Shopify ligada nas 3.

### Bloqueios e riscos
- Vercel no plano Pro (reativado em 2026-10-11 depois de suspensão; prévias seguem desligadas, D-PREVIEW).
- Revita Derma sem `read_all_orders` (loja nova, pedidos desde 21/10: não faz falta por enquanto).
- `creator-hub` antigo sem backup (dump privado pendente, acima).

## Fila de tarefas (uma por vez, nesta ordem)

Legenda: `[ ]` a fazer · `[~]` em andamento · `[x]` feito · `[!]` bloqueado · `[-]` adiado

### M — Plano de melhorias (`docs/PLANO-MELHORIAS.md`; uma etapa por vez, cada uma com PR e capturas)
- [x] **M0.0.1** Menu em grupos com abas (6 itens) e Configurações
- [x] **M0.0.2** Creators no modelo da referência (situação e tipo em abas, alertas, busca, tabela com redes e vendas)
- [x] **M0.0.3** Vendas + Cupons e Pagamentos como abas (entregue com o menu em grupos; conferido em 2026-10-23)
- [x] **M0.0.4** Início = dashboard (adiantado a pedido; "Todas as marcas" fica para depois); "Todas as marcas" no lugar do painel Alliance
- [x] **M0.0.5** Portal com 4 telas (Início, Vendas, Saque, Envios; conferido em 2026-10-23)
- [x] **M0.1** Vendas da equipe (todas as vendas, busca, filtro de situação, CSV, motivo da atribuição)
- [x] **M0.2** Ficha: link do cupom, últimos 30 dias, comissão em 4 partes, linha do tempo
- [x] **M0.3** Lista de creators: vendas, pedidos, última venda, alertas clicáveis, concentração (entregue no M0.0.2; conferido em 2026-10-23)
- [x] **M0.4** Portal: aguardando pagamento, já usado, condições no Início, encerramento com data, barra do mínimo
- [x] **M0.5** Busca de creator no painel inteiro
- [x] **M1.1** Saques em duas etapas: em análise → Gestão aprova → Pagamento paga; aba Aprovados; selo da nota; "conferir de novo"; resumo "comissão a pagar" (D-WDAPPROVE)
- [x] ~~**M1.2** Aprovação automática~~ — **não será feita**: decisão 2 respondida em 2026-10-22, a Ana olha sempre (D-WDAPPROVE)
- [x] **M1.3** Dados para emitir a nota na tela de saque, editáveis por marca (D-NFDATA)
- [x] ~~**M1.4** Saque mínimo~~ — **não será feito**: decisão 5 respondida em 2026-10-22, sem mínimo por pedido (D-CONTRACT segue)
- [x] **M1.5** Pagamento em lote: planilha dos aprovados e marcar vários como pagos (D-WDBATCH). **Fim da Fase 1.**
- [x] **M2.1** Fila de ações por creator (D-ACTIONS)
- [x] **M2.2** Avisos à creator pelo WhatsApp da marca, via n8n + Evolution (D-WHATSAPP)
- [x] **M2.3** Prioridade nas candidatas (D-PRIORITY). **Fim da Fase 2.**
- [x] **M3.1** Dashboard com comparação, loja inteira, gráfico, top creators e produtos, esconder valores e as 3 marcas (já entregue no M0.0.4 e em "Todas as marcas")
- [x] **M3.2** Produtos e custo: receita, pedidos, unidades, custo da Shopify, margem e lucro do programa (D-COST)
- [x] **M3.3** Retorno por creator: lucro que ela deixa e clientes novas × recorrentes (D-RETURN)
- [x] **M3.4a** Resumo semanal da gestão pelo WhatsApp (D-WEEKLY)
- [x] **M3.4b** Perguntar ao Claude: conector só leitura no Claude de cada pessoa, com o login dela (D-MCP)
- [x] **M4.1** Candidatas: recusar em massa e "Nova candidata" pela equipe (D-MANUALAPP)
- [x] **M4.2** Tags e aniversário; gerente continua a da marca (D-TAGS)
- [x] **M4.3** Tipos ficam os 3; perfil opcional (registro, nichos, YouTube, Kwai, alergias, mídia kit) e cidade/UF (D-PROFILEFIELDS)
- [x] **M4.4a** Marcas: comissão e desconto padrão editáveis; tela de entrar com o logo da marca (D-BRANDLOGIN)
- [x] **M4.4b** Último acesso e nova senha (link e e-mail) para equipe e creators (D-ACCESS)
- [x] **M4.5** Campanhas e desafios: briefing, inscrição, placar, ranking e meta, prêmio no saldo (D-CAMPAIGN)
- [x] **M4.6** Link do post no portal: Meus posts, vendas em 3 dias, aba Conteúdo, tela geral, posts da campanha, sem post há 15 dias (D-POSTS)
- [x] **M4.7** Desligar as planilhas, marca a marca: checklist e "Desligar leitura" por planilha (D-SHEETOFF); o dia de cada uma é com a equipe
- [x] **M5.1** Loja com o saldo (vitrine, preço de creator, frete, compra que abate o saldo e vira envio). Decidido
  (D-SHOPBALANCE): só o saldo disponível; cada marca com o seu saldo. *Falta (Ana, segunda):* preço que a creator
  paga e quem paga o frete.
- [~] **M5.2** Estoque dos kits pelo **Olist** (Botanika ligada no CP-241), nas 3 marcas, **só leitura** (mostrar o estoque e não liberar kit de
  produto sem estoque; a baixa segue no Olist). Respostas de 2026-10-28. *Bloqueado:* as marcas ainda vão contratar
  o Olist; quando tiver, gerar o token da API.
- [!] **Alelo (PF)**: saque de pessoa física no cartão Alelo (contrato PF: "Modelo contrato Botanika ALELO", Drive);
  PF deixa de informar chave Pix (D-ALELOPF). *Bloqueado:* a Botanika ainda vai contratar a Alelo; depois, o modelo
  do arquivo de pedido de crédito do portal da Alelo. Até lá, PF segue no Pix (remessa SICOOB).
- [~] **M5.3** Instagram automático pela API oficial, consultando pela conta de cada marca (D-INSTAGRAM): seguidores,
  engajamento, posts que marcam a marca, ranking, frequência de posts, venda por mil seguidores, cupom na legenda,
  crescimento de seguidores, formato que mais engaja, alerta de queda (40%) e lista de perfis que não dá para ler.
  Feito: app "Creator Club" e usuário do sistema "CreatorClub" no portfólio Smarter ADS; token na Vercel
  (`META_SYSTEM_TOKEN`); leitura diária, aba Instagram no Desempenho, quadro na ficha, alerta no resumo semanal (CP-221).
  Revita ligada em 2026-10-29 (página + Instagram compartilhados com o Smarter ADS e atribuídos ao CreatorClub).
  *Falta:* VermeFree, quando o Instagram dela voltar (caiu por denúncia de concorrente; recurso feito). Mesmo caminho:
  no portfólio VermeFree, Parceiros → Smarter ADS → compartilhar página e Instagram; no Smarter ADS, atribuir ao
  CreatorClub (página e Instagram, controle total); depois uma migração com o `instagramUserId` 17841480684334514.

### E0 — Inventário (só leitura; nada muda em produção)
- [x] **E0.1** Inventário do app antigo: o projeto Supabase `creator-hub` está **ativo** — levantar tabelas e
  contagens (creators, cupons, saques, termos) sem alterar nada; conferir se há backup; registrar.
  Fonte: consultas de leitura rodadas por quem tem acesso (D-E0SRC). Resultado em `docs/CONTEXTO.md`.
  Backup: nenhum (plano Free).
- [ ] **E0.2** Lista de saques já pagos a cada creator, por qualquer meio. *Depende do Pagamento (Juci/Pâmela).*
- [x] **E0.3** Shopify da Botanika: scopes concedidos ao app atual, `taxesIncluded`, volume de pedidos com cupom.
  Scopes já conhecidos pelo E0.1: `read_orders,write_discounts,read_products` (sem `read_all_orders`).
  `taxesIncluded = false` lido no Shopify em 2026-10-09 (D-TAX). Scopes do app novo: D-SHOPAPP.
  Volume (2026-10-10, pedidos pagos, mês do pagamento em São Paulo): jul 880 pagos, 643 com cupom, 204 de creator
  (23%, R$ 65,3 mil); ago 1.307 / 919 / 338 (26%, R$ 112,5 mil); set 1.587 / 896 / 291 (18%, R$ 103,0 mil).
- [x] **E0.4** Formulário de cadastro: é o "Formulário creators - Hunter" (Google Forms) que a Ana manda; ligado ao painel em CP-59 (D-ONBOARD).

> E0 foi definida no plano como primeira etapa, mas ficou fora desta fila até 2026-10-09 (corrigido).
> As tarefas E1.1–E1.3 já feitas não dependiam dela.

### E1 — Base do projeto
- [x] **E1.1** Esqueleto Next.js (App Router, TypeScript, Tailwind) junto do núcleo de domínio; `npm test`, `npm run typecheck` e `npm run build` passando.
- [x] **E1.2** Schema Prisma do núcleo (Brand, BrandIntegration, User, RoleGrant, CreatorAccount, Creator, CommissionPolicy, Coupon, Order, OrderLine, OrderAttribution, LedgerEntry, Withdrawal, File, WebhookEvent, Job, SyncRun, AuditLog, Click) com migração inicial e restrições (únicos, FKs `Restrict`, índice parcial de saque aberto). Testes de integração contra Postgres local.
- [x] **E1.3** CI no GitHub Actions: instalar, typecheck, testes (com Postgres de serviço), build.
- [x] **E1.4** Staging: projeto Supabase (sa-east-1) e Vercel (gru1) em contas da Gestão Alliance (D-ACCT); deploy automático da `main`.
  No ar em https://creatorclub-six.vercel.app (Vercel `creatorclub`, funções em `gru1`), banco no projeto Supabase
  `Creator Club` com as migrações aplicadas pelo deploy da `main`.

### E2 — Login e papéis (detalhada em 2026-10-09, a partir do plano)
- [x] **E2.1** Sessão com Supabase Auth: `@supabase/ssr`, `proxy.ts` renovando a sessão, `/entrar` (e-mail e senha,
  mínimo 10), sair, "esqueci a senha" e `/auth/callback`. `User.id` é o id do usuário do Auth (schema da E1.2).
  Login testado no staging. **"Esqueci a senha" só funciona de verdade depois do remetente de e-mail (D-SMTP, E2.4).**
- [x] **E2.2** Papéis e checagem central: matriz de permissões (D-ROLES), `loadActor` (sem `User` ou desativado =
  sem acesso; nunca liga conta por e-mail), `staffBrandFilter` para toda consulta de marca. Testes provam que cada
  papel só vê o que pode (unitários e no banco real).
- [x] **E2.3** Primeiros super admins: `scripts/grant-super-admin.mjs` (pega o usuário já criado no Supabase Auth,
  cria o `User` com o mesmo id, concede SUPER_ADMIN global, registra na auditoria; nunca mexe em senha; idempotente).
  Pedro e Ana concedidos no staging.
- [x] **E2.4** Convite e remoção da equipe: `/admin/equipe` (só super admin) gera link de convite de uso único
  (D-INVITE-LINK, 7 dias), lista pessoas e convites, tira papel, remove pessoa e cancela convite; `/convite/[token]`
  cria o login (e-mail do convite + senha escolhida) e concede o papel. Testado no staging. Envio por e-mail depois
  de D-SMTP.
- [x] **E2.5** Convite de creator (`CreatorInvite`): ligado à conta (nunca ao e-mail solto), uso único, 7 dias; quem
  edita creators da marca (ou super admin) convida; aceitar cria o login e liga à `CreatorAccount`. Mesmo link
  `/convite/...` da equipe. **O botão "Convidar" na ficha da creator entra na E4**, junto com a ficha e a confirmação
  dos e-mails reais (os importados do app antigo são falsos, `@import.creatorclub`).
- [-] **E2.6** MFA para SUPER_ADMIN e PAGAMENTO: **adiado** (D-MFA). Fácil de ligar depois, no ponto central de acesso.

### E3 — Sync Shopify (detalhada em 2026-10-09, a partir do plano)
Pedidos chegam por webhook, reconciliação e carga histórica; uma única função `processOrder` grava o pedido.
Nenhuma tela consulta o Shopify. Atribuição e extrato ficam na E5 (aqui só o pedido é gravado).
- [x] **E3.1** Fila no Postgres e worker: pegar tarefas com `FOR UPDATE SKIP LOCKED`, trava com prazo, nova
  tentativa com espera crescente, falha definitiva visível; `POST /api/jobs/run` protegido por segredo (D-CRON).
  O agendamento no pg_cron e o `JOBS_SECRET` na Vercel entram na E3.5, quando houver tarefa de verdade.
- [x] **E3.2** Credenciais e cliente do Shopify: token e segredo do webhook cifrados (AES-256-GCM, D-SHOPAPP);
  cliente GraphQL Admin com versão fixa, limite de custo e nova tentativa; nunca loga token.
- [x] **E3.3** `processOrder`: pedido do Shopify → `Order`/`OrderLine` em centavos; só grava se a versão
  (`updatedAt`) for mais nova; guarda os códigos de cupom; avisa se `taxesIncluded` mudar (D-TAX). Testes com
  pedidos de exemplo (pago, reembolso parcial, cancelado, teste, vários cupons).
- [x] **E3.4** Webhook `/api/webhooks/shopify/[marca]`: valida HMAC, grava `WebhookEvent` + `Job` na mesma
  transação e responde 200; repetido não duplica; HMAC errado = 401 sem gravar.
- [x] **E3.5** Reconciliação a cada 15 min (janela com margem de 30 min) e "sincronizar agora" (super admin);
  agendamento no pg_cron (D-CRON); `SyncRun` registra cada passada. O botão "sincronizar agora" entra na tela de
  saúde (E3.7); a ativação do pg_cron no staging segue `docs/ops/agendamento.md`.
- [x] **E3.6** Carga histórica (Bulk Operations) desde o primeiro cupom de creator (D-HIST). A **data** de início
  depende de saber quais cupons são de creator (D-CLASS, E4): a lista do app antigo mistura cupons promocionais
  (ex.: BOTANIKA, FRETEGRATIS, 20OFF). A carga na loja real roda quando ela for ligada; o botão fica na tela de saúde.
- [x] **E3.7** Loja de desenvolvimento ligada ao staging (D-DEVSTORE): app criado pelo responsável, webhooks
  registrados, pedido de teste passa por webhook e reconciliação; tela simples de saúde do sync.
  Parte 1 feita (CP-30): agendamento ligado, credenciais no modelo do Dev Dashboard, conexão da loja e tela
  `/admin/sync`. Mudou para a loja real (D-REALSTORE): `INTEGRATION_ENC_KEY` salva na Vercel e marca `botanika`
  criada. App "Creator Club - v2" criado no Dev Dashboard da Botanika (só `read_orders`; `read_all_orders` foi
  recusado como escopo inválido) e credenciais guardadas cifradas (CP-32). Falta: instalar o app na loja, conectar
  em `/admin/sync` (sem redigitar) e conferir pedidos reais chegando.

### E4 — Cupons e creators atuais (detalhada em 2026-10-09, a partir do plano)
Pronto quando toda creator ativa da Botanika tiver tipo do cupom, dona e taxa confirmados pela Ana (D-CLASS).
- [x] **E4.1** Estado "a confirmar" no banco: cupom sem tipo até ser classificado; dona (`CouponAssignment`) e taxa
  (`CommissionPolicy`) com quem confirmou e quando; o que não está confirmado nunca entra em cálculo (travas e
  testes).
- [x] **E4.2** Importação das 28 creators da Botanika (D-IMPORT): conta, participação, cupom, dona e taxa "a
  confirmar", preservando os IDs antigos (`legacyId`); idempotente; e-mails falsos (`@import.creatorclub`)
  marcados para revisão. Cupons vistos nos pedidos sincronizados e ausentes do import entram sem tipo.
  Pela tela `/admin/importar` (super admin envia o `Creator_rows.csv`, D-IMPORT); rodar no staging quando o deploy
  com a migração `pending_confirmation` entrar no ar.
- [x] **E4.3** Tela da Ana (`/admin/cupons`, quem edita creators da marca): lista de cupons com uso nos pedidos,
  classificar CREATOR/PROMO, confirmar dona e taxa; tudo na auditoria. Simples (D-ADMINUI).
- [x] **E4.4** Ficha da creator: contato (e-mail real), status, cupons e taxa; botão "Convidar" (E2.5).
- [!] **E4.5** Aceite: todas as ativas confirmadas; data do primeiro cupom de creator calculada (D-HIST) e carga
  histórica disparada. Carga feita (pedidos desde 23/06, `read_all_orders` concedido). *Falta:* a Ana confirmar
  2 cupons, 7 donas e 7 taxas da Botanika (conferido em 2026-10-24).

### E5 — Atribuição e extrato no banco (detalhada em 2026-10-09, CP-38)
- [x] **E5.1** Atribuição gravada uma vez, com os códigos como evidência; pendente quando há dúvida (D-PENDING);
  taxa congelada no pagamento só de política confirmada; reavaliação depois de cada confirmação da Ana.
- [x] **E5.2** Lançamentos de comissão: devido − lançado por versão do pedido; estorno negativo (D-NEG); retenção de
  7 dias (D-HOLD).
- [x] **E5.3** Ajuste manual de saldo (só super admin, motivo obrigatório, auditoria).
- [x] **E5.4** Saldo e extrato por creator (disponível × a liberar × em saque), extrato por mês do pagamento
  (D-MONTH); na ficha da creator para quem vê valores.
- [x] **E5.5** Aceite: 10 creators no último mês conferidas contra o Shopify (pedidos com cupom × comissão lançada).
  Feito em 2026-10-10 (CP-83): setembro, as 10 com mais pedidos — 10 de 10 iguais (291 pedidos, R$ 101.432,82);
  1 pedido sem lançamento achado e corrigido pela rede de segurança. Ainda faltam 7 donas e 7 taxas a confirmar (E4.5).

### E7 — Portal da creator (detalhada em 2026-10-09; adiantada porque E5.5 e E6 esperam pessoas)
Visual *liquid glass* (`docs/design/DESIGN.md`), cor de destaque da marca vinda do banco (D-BRANDCOLOR). Cada tela
só mostra dados da própria creator, decidido no servidor.
- [x] **E7.1** Base visual e acesso: shell do portal (barra lateral recolhível, cabeçalho, tema claro/escuro), cor
  da marca como variável CSS a partir de `Brand` (Botanika `#323C91` + `#C4D78A`), troca de marca para quem
  participa de mais de uma; creator logada só vê a própria participação.
- [x] **E7.2** Início: indicadores (disponível, a liberar, vendas e comissão do mês pelo mês do pagamento) e
  atividade recente.
- [x] **E7.1b** "Ver como creator" (D-VIEWAS): super admin abre o portal de uma creator a partir da ficha, só
  leitura, com aviso e registro na auditoria. Para o responsável acompanhar as telas com dados reais.
- [x] **E7.3** Vendas: pedidos atribuídos, sem dados do cliente (D-SALESVIEW).
- [x] **E7.4** Extrato (virou a aba **Saque**, D-WDTAB): o mesmo `creatorStatement` da E5.4 com o acesso da creator.
- [x] **E7.5** Cupom e link: código, link `/r/[marca]/[código]` (registra o clique e leva à loja com o cupom
  aplicado, D-LINK), copiar; mantém as URLs do app antigo funcionando.
- [x] **E7.7** Saque no portal (adiantado da E8 por pedido do responsável, D-E7ORDER): pedir saque com a nota
  fiscal em PDF (upload), na janela e com o mínimo da marca; o painel do Pagamento continua na E8.
- [x] **E7.8** Envios (D-SHIPMENTS, D-SHIPADDR, D-SHIPSTATUS, D-SHIPWHO): a creator mantém o endereço na aba
  Envios; a equipe (Envio, Gestão, super admin) registra o envio com produtos da loja em `/admin/envios`, marca
  enviado (transportadora + rastreio) e entregue, ou cancela; a creator vê "Meus envios" com rastreio e "Recebi".
  Catálogo da loja (21 produtos) carregado em `Product` pelo conector em 2026-10-09 (D-SHIPPRODUCTS).
- [-] **E7.6** Aceite com creators piloto: trocado por "a Ana confere os números antes de liberar o portal para as
  creators" (D-ACCEPTANA). *Depende de:* conferência da Ana (E4.5).
- [x] **E8** Saques no painel do Pagamento (D-WDDECIDE): `/admin/saques` com a fila (Pix, CPF/CNPJ, disponível
  antes do pedido, NF em PDF por link assinado), marcar pago (lança o saque no extrato) ou recusar com motivo; a
  creator cancela o próprio pedido em análise.

### E6 — Saldo de abertura
- [x] **E6** Tela `/admin/abertura` (D-OPENFLOW): por creator, comissão no v2, "já pago" (total + como foi pago),
  saldo que fica; aprovar lança "Saldo de abertura" negativo e libera o saque. Só depois de a Ana marcar "Conferi os
  números" na ficha (D-ANAREVIEW). *Para usar de verdade:* a Ana confere cada creator e o Pagamento (Juci/Pâmela,
  E0.2) informa o que já pagou, com os comprovantes guardados para conferência e automação futura.

### Para conversar com a Ana (D-PERKS, depois do lançamento 1)
Bônus por metas (benefícios desbloqueados), gamificação, competições de vendas. Levantar com a Ana quais benefícios
já existem antes de desenhar.

### Antes do corte (pedidos do responsável em 2026-10-09, D-GAPS)
- [x] **P1** Backup dos bancos (D-BACKUP): cópia diária cifrada pelo GitHub Actions (CP-82), ligada em 2026-10-10
  (CP-84): primeira cópia do banco novo (74 tabelas com dados) e cópia única do app antigo, as duas com sucesso.
- [x] **P2** E-mail de convite e senha pelo Resend com domínio próprio (D-SMTP, D-EMAIL): ligado em 2026-10-28 (CP-206):
  Resend verificado, `RESEND_API_KEY` e `EMAIL_DOMAIN` na Vercel, um remetente por marca (D-EMAILFROM), SMTP do Supabase
  Auth com o Resend ("esqueci a senha"), caixas botanika@, vermefree@ e revita@ no Turbo Cloud.
- [x] **P3** Domínio do projeto: `creatorclub.app.br` no ar desde 2026-10-28 (CP-206, D-DOMAIN; DNS na Cloudflare).
  Links `/r/...` do app antigo: ninguém usa mais (resposta de 2026-10-28); nada a redirecionar. O v2 atende
  `/r/[marca]/[código]` no domínio novo e no endereço antigo da Vercel.
- [x] **P4** Termo de aceite da creator no primeiro acesso ao portal (D-TERMS): portal bloqueado até aceitar; nome
  completo + CPF + data, IP e navegador gravados; versões (texto novo pede novo aceite); `/admin/termo` (super admin).
  Texto v1 é rascunho com as regras já combinadas: recomenda-se revisão de um advogado.

### Alliance: várias marcas (decidido pelo responsável em 2026-10-11, D-ALLIANCE; uma por vez, nesta ordem)
- [x] **A1a** Painel da Alliance: topo "Creator Club · Alliance", visão geral com um cartão por marca, telas só da
  marca escolhida, troca de marca mantendo a tela.
- [x] **A1b** Cadastro de marca pela tela (super admin) e papel em mais de uma marca na Equipe.
- [x] **A1c** Dois níveis: painel da Alliance só com as marcas; dentro da marca, todas as telas (pedido do responsável).
- [~] **A2** VermeFree: marca, loja Shopify conectada (o responsável cria o app na loja), carga histórica, creators e
  cupons das planilhas do Drive, contrato e termo próprios; inscrição com uma candidatura por marca e aceite da Alliance.
  Feito: marca criada e loja `q0pfbm-az.myshopify.com` conectada pelo responsável (`read_all_orders` concedido depois); varredura do Drive da VermeFree (relatório privado, fora do repositório); telas só da marca
  escolhida (CP-101); pedidos desde 01/07 (2.047); auditoria Botanika × VermeFree (planilha privada); regras, versões de
  contrato, Ana como Gestão e 65 creators "a confirmar" (CP-102); pedidos desde 01/06 (CP-185); pagamentos antigos
  importados e agosto no saldo (CP-186, D-VFAUG); Central, Envios e Pagamentos no script de leitura. Falta: a Ana
  confirmar cupons, donas e taxas; a Juci aprovar o saldo de abertura; o responsável instalar o script e revisar os
  textos de contrato e termo da VermeFree (rascunho em `docs/contratos/vermefree/`). Catálogo, envios e
  inscrição por marca: feitos (CP-103 a CP-105).
- [~] **A3** Revita Derma: o mesmo processo. Feito: marca criada com as regras da VermeFree (D-RDRULES), 3 versões de
  contrato, Ana Gestão, 5 creators a confirmar (CP-106); loja conectada, pedidos desde 21/10 (61), catálogo (3
  produtos), Fátima como Gestão, 22 creators. Falta: a Ana confirmar 1 cupom e 3 taxas; revisão dos textos.

### Uso real (decidido pelo responsável em 2026-10-10, D-USOREAL; uma por vez, nesta ordem)
- [~] **U1** Acessos certos e semana de teste real com roteiro (`docs/ROTEIRO-TESTE.md`). Feito: Ana como Gestão.
  Hunters já convidadas (9 na Botanika, 2 na Revita, 1 na VermeFree) e Fátima como Gestão na Revita. Falta
  (responsável): convidar Juci (Pagamento) e Álvaro (Envio); 3 a 5 creators de teste no portal; juntar as anotações.
- [x] **U2** Kit de boas-vindas do contrato (D-WELCOMEKIT): liberado ao assinar, escolhido no portal, cai na fila do Envio.
- [x] **U3** Tela da hunter "Minhas indicações" (D-HUNTERVIEW): link, cliques e situação de quem trouxe.
- [x] **U4** Tela "Desempenho" para a Gestão (D-PERFORMANCE): ranking do mês, mínimo, kit, variação e UGC à parte.
- [x] **U5** Avisos para as creators (D-NOTICES).
  - [x] **U5a** Sininho e página Avisos no portal; avisos de comissão liberada, kit, envio, saque pago/recusado e
    primeira venda.
  - [x] **U5b** Avisos por data (janela de saque, perto do mínimo, contrato vencendo) e envio por e-mail quando houver
    remetente.
- [x] **U6** Prospecção antes do formulário (D-PROSPECT); conteúdo das influencers já coberto pelo M4.6 (D-POSTS).

### Planilhas automáticas (decidido pelo responsável em 2026-10-16, D-SHEETREADONLY substitui D-SHEETSYNC; uma por vez, nesta ordem)
- [x] **S0** Desfazer a primeira ligação da Central (CP-129, CP-130): planilha restaurada pelo responsável; no sistema
  nada a voltar (nos 72 campos a planilha era mais nova que o sistema; as 9 creators criadas ficam, responsável).
- [x] **S1** Central de creators da Botanika lida pelo sistema, só leitura (D-SHEETREADONLY; CP-130, CP-131).
- [x] **S2** Envios de pedidos lida pelo sistema, só leitura (CP-132, CP-137).
- [x] **S3** Pagamentos influencers, só conferência (CP-136, CP-137).
- [x] **S4** Planilhas da VermeFree (script pronto; envios com frete) — modelo para planilhas novas: não precisa (D-SHEETVF)

### Captação no sistema (decidido pelo responsável em 2026-10-10, D-SIGNUP; uma por vez, nesta ordem)
- [x] **F1** Formulário de inscrição próprio (`/inscricao/[marca]`), mesmas perguntas do Google, link do hunter.
- [x] **F2** Organizar as candidatas: busca, filtros, lista compacta e aviso de repetida (D-CANDLIST).
- [x] **F3** Aprovar com um clique: creator, cupom na Shopify (D-COUPONCREATE) e convite do portal; recusar com resposta.
- [x] **F4** Contrato assinado no portal (D-SIGNCONTRACT) e liberação do painel depois da assinatura.

### Inventário do Drive (decidido pelo responsável em 2026-10-10; uma por vez, nesta ordem)
- [x] **I1** Aviso de 60 dias sem vendas (D-IDLE60): a equipe vê no painel e na lista quem está há 60 dias sem venda.
- [x] **I2** Conferência da NF no pedido de saque (D-NFCHECK): tomador = Botanika, valor = total do saque; a data de
  emissão não bloqueia. Chave única por nota.
- [x] **I3** Saque de creator sem CNPJ (D-PFRECEIPT): recibo gerado pelo sistema e aceito eletronicamente no lugar da NF;
  Pix só em chave do próprio CPF. Retenção de imposto: confirmar com a contabilidade antes de ligar.
- [x] **I4** Formulário de Captação Botanika + VermeFree como entrada de candidatas (D-CAPTACAO), com as 110 respostas
  antigas importadas.
- [x] **I5** Link do formulário por hunter (D-HUNTERLINK): a candidata chega marcada com quem a trouxe.
- [x] **I6** UGC com cupom próprio, sem comissão (D-UGCCOUPON), e meta de vídeos no total do ciclo (D-UGCQUOTA). Escopo
  escolhido: cupom + contador de vídeos; o sistema cria o cupom na Shopify; a UGC vê no portal só as vendas.
  - [x] **I6a** Criar cupom na Shopify pela ficha (D-COUPONCREATE); permuta sem taxa ganha 0%.
  - [x] **I6b** Ciclo UGC e contador de vídeos na ficha (meta no total do ciclo, D-UGCVIDEOS).
  - [x] **I6c** Portal da UGC: só vendas, cupom e link (sem saldo e saque, D-UGCPORTAL).
- [!] **I7** NFs antigas: só 3 de 20 cupons pagos têm NF no Drive; conferir com o Pagamento onde estão as outras.
- [x] **I8** Perguntas abertas respondidas: ✅/❌ nas pastas de entrega UGC (D-UGCMARKS) e "collab" na Central (D-COLLAB);
  início do contrato das UGC fica com a equipe (D-UGCSTART).
- [x] **I9** Importar os vídeos das pastas de entrega das UGC no Drive (D-UGCIMPORT): 99 vídeos de 14 UGC.

### Depois (detalhar quando chegar lá)
E9 Corte.
Detalhe de cada uma no plano: https://claude.ai/code/artifact/903360ba-744d-409e-97e8-dc11dbe57f52

## Checkpoints (mais recente primeiro)

### CP-445 — 2026-12-28 — Botanika: cupom de creator não soma com outro cupom de pedido (D-COUPONSTACK)

- Pedido do Vitor. `creatorCouponCombinesWith` (domínio) e `combinesWithFor` (`src/lib/coupons/combines.ts`) decidem a soma por
  marca; usados em criar cupom, mudar desconto, arquivar/desarquivar e encerrar/reabrir parceria. Outras marcas iguais.
- Na Shopify da Botanika, 14 cupons de creators que ainda somavam foram ajustados direto (os 12 do Creator Club, ORTOP e
  JOELHO5). Percentual, prazo e kits não mudaram.
- Limite: creator + BOTANIKA/LIVE8/RECOMPRAML não soma (exige Shopify Plus); o checkout aplica só um. Se ficar o da campanha,
  o pedido não leva o código da creator.
- Sem migração. Testes: typecheck, unitários (464), integração (433; migrações aplicadas por psql, sem o motor do Prisma).
  Próxima tarefa da fila: a mesma. Renumerado de CP-443 para CP-445 ao trazer a main (CP-443 e CP-444 já existiam).

### CP-444 — 2026-12-30 — Novas influencers com 10% em todas as marcas (D-NEWRATE10; aguarda OK)

- Vitor (áudio de 2026-12-29): influencers novas com 10% em vez de 15%, em todas as marcas. Respostas do responsável:
  vale para quem for aprovada a partir de agora; quem já foi aprovada (ativas e as que esperam assinar) mantém a taxa;
  o contrato mostra a taxa da ficha de cada uma.
- Migração `20261230090000_new_influencer_rate`: padrão da aprovação (`Brand.defaultCommissionBps`) = 10% em todas as
  marcas, com AuditLog `brand.default_rate`; textos de Influencer cuja última versão tem "15% (quinze por cento)"
  ganham versão nova com `{{COMISSAO_EXTENSO}}` (Botanika CPF e CNPJ; VermeFree e Revita já diziam 10%). Distrato,
  Prescritor e UGC não mudam.
- Campo novo `{{COMISSAO_EXTENSO}}` ("10% (dez por cento)") em `src/domain/contract-text.ts`. Teste
  `test/contract-rate-spelled.test.ts`; migração testada num banco local com textos de exemplo.
- Atenção: o padrão também preenche a taxa na aprovação de Prescritor (editável na hora de aprovar).

### CP-443 — 2026-12-28 — Contratos da Botanika voltam para a conta creators.botanikabrasil (D-AUTENTIQUEKEYCHECK)

- Fátima: contratos da Botanika criados por vermefree@gmail.com (Vanessa), e não pela conta de Creators; ela não via
  os contratos. Causa: em 29/10 (CP-239) as chaves foram guardadas em `AUTENTIQUE_TOKENS` sem conferir a conta; a da
  Botanika era da conta vermefree@gmail.com. Em 14/12 só a VermeFree foi corrigida. O código de envio usa só a chave
  da própria marca (conferido em `sendCreatorContract`).
- Feito: chave da conta creators.botanikabrasil@gmail.com (conferida pela API, `me`) em `AUTENTIQUE_TOKEN_BOTANIKA`
  (Vercel, só produção), que vale antes do JSON; produção publicada de novo. Nada no repositório.
- Falta: reenviar os contratos da Botanika que estão sem assinar na conta antiga (o sistema não vê mais a assinatura
  deles) e corrigir o e-mail da Uislane (studioadorno@gmail.com não existe): a Fátima reenvia pela tela.
- Revita: conferido que sai o contrato v3 de 23/11 (10%, sem Alelo); Fátima mandou manter (D-REVITAKEEP).

### CP-442 — 2026-12-22 — Ordem nova: contrato → onboarding → plataforma (D-ONBOARDFIRST; aguarda OK)

- Pedido do responsável (muda o CP-441): a creator aprovada primeiro assina o contrato, depois faz o onboarding com a equipe e
  só então a plataforma libera.
- Aprovar: com Autentique, o contrato sai sozinho na hora (como antes do CP-441); sem Autentique, a equipe marca "Contrato
  assinado". Assinado, nada é ativado: Candidatas → "Contrato e onboarding" mostra "contrato assinado · aguardando onboarding"
  e o botão **Onboarding feito**, que ativa na hora (cupom, kit, portal, mensagem). O botão recusa antes da assinatura.
- Se a Shopify falhar na ativação, o botão vira "Tentar ativar de novo" (na marca com Autentique a conferência também tenta).
- Desligar a trava do contrato marca o contrato de quem espera, mas o onboarding continua. Portal: "Contrato assinado! Agora
  você faz o onboarding…" (texto para a Vanessa ver).
- Sem migração nova (mesmas colunas do CP-441). Testes: typecheck, unitários (462), integração (432); diff do Prisma vazio.

### CP-441 — 2026-12-22 — Portal só depois do onboarding com a equipe (D-ONBOARDFIRST; aguarda OK)

- Pedido do responsável: a creator nova só recebe a plataforma depois do onboarding com a Fátima; todas as marcas; nem cupom
  ativo antes; ordem onboarding → contrato → liberar.
- Migração `20261228090000_onboarding_first`: `Creator.awaitingOnboardingAt`, `onboardedAt`, `onboardedById` e a trava
  `Creator_onboarding_waits_contract`.
- Aprovar (todas as marcas) só reserva o cupom e trava o portal: nada na Shopify, sem kit, sem contrato. Candidatas →
  "Onboarding e assinatura" (antes "Esperando assinatura") mostra "aguardando onboarding" e o botão **Onboarding feito**
  (`confirmOnboarding`): com Autentique, o contrato sai sozinho; sem ele, ativa na hora (cupom, kit, portal, mensagem).
- Reenviar contrato e "Contrato assinado" recusam antes do onboarding; desligar a trava do contrato não libera quem espera o
  onboarding; "Desistiu" desfaz como antes. Portal mostra "Sua parceria foi aprovada! … onboarding" (texto para a Vanessa ver).
- Kit da Botanika: sem mudança de código (1 produto entre Hair, Tri e Tetra já é a regra; conferir a pausa e os produtos em Marcas).
- Testes: typecheck, unitários, integração (432); diff do Prisma vazio. Quem já espera contrato hoje não muda.

### CP-440 — 2026-12-22 — Shoty no Creator Club, em preparação, com a tela Configurar (D-SHOTY, D-BRANDSETUP)

- Pedido do Vitor: duplicar o Creator Club para a Shoty, separada das outras marcas, com tela guiada e sem inventar regra.
- Migração `20261227090000_shoty_brand`: cria a marca, 8 campos em `Brand` e a trava que recusa creator em marca com pendência.
- Tela nova Configurações › Configurar (só na marca em preparação): 11 etapas com o que falta, quem resolve e como fazer;
  faixa de seguidores, comissão, desconto, produto, pagamento, contrato e liberação são decididos ali (`src/lib/brands/setup.ts`).
- Aviso "em preparação" no Início e em Candidatas; aprovar escondido e bloqueado; recusar e cadastrar candidata continuam.
- `/inscricao/shoty` leva para a página da bio. Proposta da Prospecção e campos de comissão em Marcas esperam a decisão.
- Testes: typecheck, unitários (`test/brand-setup.test.ts`), integração (`test/integration/brand-setup.test.ts`); diff do Prisma vazio.
- Depois do merge: dar função à Fátima na Shoty (Equipe) e seguir a tela Configurar. Nenhuma creator, cupom, pagamento ou aviso é criado.

### CP-439 — 2026-12-17 — Primeira taxa de comissão na ficha (D-FIRSTRATE; aguarda OK)

- Caso da Fátima: Géssica Ribeiro dos Santos (Botanika) ativa, sem taxa e sem cupom; o campo de comissão ficava travado e
  mandava para a aba Cadastro, onde não havia campo. Sem taxa, o cupom não pode ser criado.
- Agora: sem taxa vigente, "Editar comissão e desconto" aceita a primeira taxa e Cadastro → Taxa de comissão mostra
  "Definir taxa". Vale a partir de agora, já confirmada; registro `commission.first` (`changeRate` em `profile.ts`).
- Testes: typecheck, 457 unitários, 426 de integração (novo caso da primeira taxa).
- Depois do merge: a Fátima define 15% para a Géssica e cria o cupom.

### CP-438 — 2026-12-16 — Desligar os avisos de uma pessoa da equipe (D-STAFFMUTE; aguarda OK)

- Pedido da Ana (via Vitor): parar de receber os e-mails do Creator Club. Responsável: tirar e-mail e WhatsApp, com chave por pessoa.
- Equipe → painel da pessoa: "Recebe avisos" com "Desligar avisos" / "Ligar avisos"; na lista, selo "Sem avisos".
  Só super admin; registro `staff.alerts`. Campo `User.alertsMutedAt` (migração `20261226090000_staff_alerts_mute`).
- Filtrado em todos os avisos da equipe: financeiro (`finance.ts`), resumo semanal, envios e estoque.
- Testes: typecheck, 457 unitários, 425 de integração (novo: quem está sem avisos não recebe; ligar de novo volta); diff do Prisma vazio.
- Depois do merge: desligar os avisos da Ana em Equipe.

### CP-437 — 2026-12-15 — CNPJ de outra pessoa: contrato com duas assinaturas (D-COMPANYOWNER; aguarda OK)

- Pedido da Fátima (creator médico que só emite nota pelo CNPJ da esposa); responsável: "Duas assinaturas", a equipe
  preenche na ficha, ativa só depois das duas, texto espera a Vanessa.
- Ficha → dados fiscais: "CNPJ é de outra pessoa?" abre nome, CPF e e-mail da dona; mostra "Dona do CNPJ … (assina o
  contrato junto)"; "Remover" volta ao normal. Só quem vê dados fiscais e edita creators; registro `creator.company_owner`.
- Contrato: tipo novo `INFLUENCER_PJ_TERCEIRO` (campos `{{REPRESENTANTE}}`, `{{REPRESENTANTE_CPF}}`); Autentique para
  creator + dona (+ quem assina pela marca); `ownerSignerEmail` no pedido; ativa só com as duas; recusa da dona recusa.
- Banco: migração `20261225090000_company_owner` (trava `CreatorAccount_company_owner_all`; tipo novo em
  `ContractDocument_valid`); diff do Prisma vazio.
- Testes: typecheck, 457 unitários, 424 de integração (2 novos: fluxo completo e travas).
- Pendente: texto da VermeFree (rascunho pronto) só é publicado depois da revisão da Vanessa.

### CP-436 — 2026-12-11 — Conta do saque explicada mês a mês na conferência (D-PAYACCOUNT)

- Pedido do responsável: na fila "0. Conferir" de Pagamentos, todo valor que não bate com "vendas do mês × %" mostra
  a conta inteira, sempre aberta (também em "Em análise com o Pedro", onde antes os motivos sumiam): comissão de cada
  mês com as vendas do mês, estorno separado da comissão, e cada "já recebeu antes do Creator Club", saque pago,
  ajuste e prêmio com a data do lançamento e a anotação da equipe; no fim, "= valor do saque".
- Saque pedido: a conta é a que o sistema gravou no pedido, com as anotações que já existiam naquele dia.
- O texto de "Mandar para o Pedro" traz a mesma conta.
- `accountLines` em `src/lib/payouts/check.ts` (campo `account` da linha); tela em `pagamentos/[tipo]/queue.tsx`.
- Testes: typecheck, 452 unitários, 422 de integração (novo caso com mês antigo, estorno e pagamento antes do Creator Club).
- Conferência dos 32 "em análise" (22 Botanika, 10 VermeFree) feita no banco e explicada à equipe: em todos, a
  diferença é comissão de meses anteriores, ajuste ou estorno, menos o que já foi pago; nenhum erro de cálculo.

### CP-435 — 2026-12-10 — Quem assina pela empresa nos contratos e distratos (D-COSIGNER)

- Pedido da Fátima: na VermeFree e na Revita, a sócia assina pela empresa todo contrato e distrato novo pelo Autentique,
  e o portal da creator continua liberando só com a assinatura dela. Os contratos antigos ela já ajustou à mão.
- Marcas → seção nova "Quem assina pela empresa" (nome completo e e-mail; só o super admin muda; vazio = só a creator).
  Colunas `Brand.contractSignerName` e `contractSignerEmail`, com a trava `Brand_contract_signer_pair` (os dois juntos,
  e-mail em minúsculas).
- Contrato e distrato vão para a creator e para quem assina pela empresa, ao mesmo tempo. O link de assinatura (WhatsApp
  e portal) é o da creator, achado pelo e-mail. A liberação continua lendo só a assinatura da creator.
- PDF assinado (D-AUTOCONTRACTFILE): só sai quando todos assinam. Enquanto falta a assinatura da empresa, espera sem
  gastar tentativa; até lá "Meu contrato" fica sem o PDF.
- Contratos antigos (D-LEGACYCONTRACT): o e-mail de quem assina pela empresa nunca conta como a assinatura da creator.
- Depois do merge e do deploy: o super admin preenche a seção na VermeFree e na Revita (Botanika fica vazia).
- Testes: `autentique-application`, `termination`, `signed-file`, `legacy-contracts` e `brand-assets` (casos novos).
  typecheck, 452 unitários e 421 de integração passando; `prisma migrate diff` vazio.

### CP-434 — 2026-12-08 — Papel "Equipe": dar, trocar e tirar funções sem ser super admin (D-TEAMROLES)

- Pedido do responsável: a Fátima dá funções às pessoas (ex.: Envio também na VermeFree) sem depender dele, mas sem
  virar super admin (sem ajuste de saldo, loja, marcas, contratos).
- Papel novo `EQUIPE` (migração `20261223090000_equipe_role`), dado por marca, com a permissão `staff.roles`. Na aba
  Equipe ele vê só as pessoas e as marcas dele e dá, troca e tira funções ali. Não convida, não remove pessoa, não muda
  WhatsApp nem senha, não mexe em super admin nem no próprio papel Equipe (esse só o super admin dá ou tira). Tudo com
  auditoria em nome de quem fez.
- Depois do merge e do deploy: o super admin dá à Fátima o papel "Equipe (funções)" nas 3 marcas (Equipe → Fátima →
  Adicionar papel).
- Registro do que foi feito em produção nesta sessão (fora do código):
  - Cupom NUTRIMICHELLE (Botanika) voltou para 15% no Shopify (estava 5%), com auditoria
    `coupon.shopify_percentage_fixed`. Pedidos que saíram com 5%: #9243, #9249, #9273, #9329.
  - Envios da Kamilla e da Damaris (Botanika) agendados no Olist depois do deploy do CP-433 (auditoria
    `shipment.olist_enqueued`): pedidos 9106 e 9107; o da Damaris já tem rastreio.
  - Avisos por WhatsApp da Revita e da VermeFree: instâncias da Evolution salvas em Configurações → Marcas. Os envios
    ainda falham ("instance does not exist") porque a credencial da Evolution no n8n aponta para outro servidor;
    falta o responsável cadastrar no n8n a credencial do servidor dessas instâncias.
- Testes: `test/integration/team.test.ts` (2 casos novos), `test/staff-nav.test.ts`, `test/permissions.test.ts`.
  typecheck, 452 unitários e 415 de integração passando; `prisma migrate diff` vazio.

### CP-433 — 2026-12-08 — "Novo envio" da equipe também vira pedido no Olist (D-TEAMOLIST)

- Achado na conferência dos envios da Botanika (mensagem do Álvaro: "Kamilla e Damaris não subiu"): os dois envios foram
  criados pela equipe em "Novo envio" e, pela D-OLISTORDER, só o pedido aprovado ia ao Olist.
- Com o sim do responsável: o "Novo envio" da equipe agenda o pedido no Olist na mesma transação (só marca com Olist
  ligado: token + natureza), com o mesmo caminho do pedido aprovado (SKU, custo, CPF/CNPJ, rastreio volta sozinho). A
  observação do pedido no Olist diz "envio da equipe" quando não há nota.
- Depois do merge e do deploy: agendar o pedido no Olist dos 2 envios da Kamilla e da Damaris (cria 2 pedidos reais).
- Testes: `test/integration/olist-orders.test.ts` (novo caso). typecheck, 452 unitários e 413 de integração passando.

### CP-432 — 2026-12-07 — "Novo envio" pergunta se é o kit de boas-vindas (D-TEAMWELCOME) + correção da Revita

- Achado na conferência da lista da Revita (CP-431): 12 creators receberam o produto por um "Novo envio" da equipe que
  não ficou ligado ao kit de boas-vindas; o kit continuava no portal e algumas pediram de novo (recusas "já foi
  solicitado", "já foi enviado").
- Correção em produção, com o OK do responsável: o kit de boas-vindas das 12 (Aila, Erika, Hellen, Kamily, Kauany,
  Larissa, Lorena, Merihellem, Mirla, Rafaela, Rayane, Stênia) foi ligado ao envio que cada uma recebeu (auditoria
  `kit.linked_to_shipment`); o da Naiana (nenhum envio da Revita, duas recusas "já tem pelo TikTok") fechou como recebido
  fora, TikTok Shop, data não informada (auditoria `kit.received_elsewhere`). Nenhuma mensagem enviada. Revita ficou com
  12 kits de boas-vindas esperando a escolha (todas sem nenhum envio).
- Envios, "Novo envio": quando a creator escolhida ainda tem o kit de boas-vindas para escolher, aparece a pergunta
  obrigatória "Este envio é o kit de boas-vindas dela?". Sim: o kit fecha nesse envio e sai do portal. Não: o kit continua.
- Testes: `test/integration/team-welcome.test.ts`. typecheck, 452 unitários e 412 de integração passando.

### CP-431 — 2026-12-07 — "Ela já recebeu fora do Creator Club" ao recusar o kit de boas-vindas (D-RECEIVEDELSEWHERE)

- Pedido do responsável: a Revita não tem planilha de envios; creators que já receberam os produtos por fora (ex.: TikTok
  Shop) pediam o kit de boas-vindas, a equipe recusava e o kit voltava para ela pedir de novo.
- Envios (Gestão, ao recusar um pedido com kit de boas-vindas): caixa "Ela já recebeu os produtos fora do Creator Club",
  com onde (padrão "TikTok Shop") e quando (opcional, não pode ser no futuro). Marcada: o pedido fica cancelado e o kit
  de boas-vindas fecha (`KitGrant.status = RECEIVED`, com onde/quando/quem marcou); não volta para ela pedir e não é
  recriado (o kit de boas-vindas só nasce quando ela não tem nenhum). Sem marcar, a recusa segue igual: o kit volta.
  Só vale para pedido com kit de boas-vindas. Auditoria `shipment.rejected` com `receivedElsewhere`.
- Portal: o pedido aparece cancelado com o motivo, sem o "escolha de novo". Nenhuma mensagem nova é enviada.
- Ficha, aba Envios: entrada "Recebido fora do Creator Club" (onde e quando), contada à parte no resumo.
- Banco: migração `20261222090000_received_elsewhere` (valor RECEIVED, colunas `received*` no `KitGrant`,
  `Shipment.receivedElsewhere`) com as travas `KitGrant_received` e `Shipment_received_elsewhere`.
- Testes: `test/integration/received-elsewhere.test.ts`. typecheck, 452 unitários e 411 de integração passando;
  `migrate diff` vazio.
- Depois do merge: mostrar ao responsável a lista das 6 da Revita cujas recusas diziam que já tinham o produto, para
  confirmar quem fecha (nada muda para elas antes disso).

### CP-430 — 2026-12-07 — Histórico de envios na ficha, de todas as marcas dela (D-SHIPHISTORY)

- Pedido do responsável: a equipe acha fácil, na ficha, tudo o que já foi enviado para a creator e quando.
- `src/lib/creators/shipment-history.ts` (`creatorShipmentHistory`): envios das marcas dela (a conta é uma só), só das
  marcas em que quem olha trabalha (D-WHOBRAND: marca sem acesso não aparece, nem como aviso). Só envios do Creator Club.
- Ficha: aba nova "Envios" com os meses em botões (como o Extrato) e "Todos"; cada envio com data, marca (quando é de
  outra), tipo (boas-vindas, mês, meta, compra com o saldo), produtos, etapas (pedido, aprovado, enviado,
  entregue/ela confirmou ou cancelado), rastreio com link, nº do Olist, motivo da recusa e avaliação. O cartão
  "Último envio" do Resumo leva para a aba (`?aba=envios`).
- Portal: sem mudança; a aba Pedidos já mostra os envios dela daquela marca.
- Testes: `test/integration/shipment-history.test.ts`. typecheck, 452 unitários e 408 de integração passando.
- D-SIGNLOCK em produção (depois do merge do CP-429): varredura dos contratos antigos da Botanika rodada (9 contratos
  passaram a valer com a assinatura da creator, nenhum da lista); conferidas de novo e bloqueadas 29 ativas sem a
  própria assinatura (a conta anterior de 28 estava errada; a lista tinha 22 com contrato enviado + 7 sem contrato).
  Auditoria `creator.contract_lock` por creator. E-mail para a Fátima com o que foi feito, as listas e o dia a dia.

### CP-429 — 2026-12-07 — Portal bloqueado até a creator assinar o contrato (D-SIGNLOCK)

- Pedido do responsável (lista da Fátima): creator ativa sem a própria assinatura em nenhum contrato fica com o portal
  bloqueado até assinar. Vale só a assinatura dela (portal, Autentique pelo Creator Club ou contrato antigo do
  Autentique); as da empresa (Sigismundo, Vanessa, Guilherme, "Gestão de Creators") não contam; distrato não é contrato.
- `src/lib/contracts/lock.ts`: `lockUntilSigned` (ficha: "Bloquear até assinar o contrato"; lista: ação em grupo
  "Bloquear" e filtro "Bloqueadas"), `unlockContract` ("Liberar agora"), `releaseSignedLocks` (libera sozinho: worker,
  checagem do Autentique, assinatura no portal, varredura dos contratos antigos e ao abrir o portal).
- Portal: tela "Assine o seu contrato para continuar" com o link de assinatura, quando houver. Comissão, saldo e cupom
  seguem iguais; kit, loja com o saldo e saque recusam no servidor. Nenhuma mensagem sai para a creator.
- Contratos antigos (D-LEGACYCONTRACT): passam a valer com a assinatura da creator, mesmo sem a da empresa; distrato fica de fora.
- Linha do tempo: bloqueio e liberação (pela assinatura ou pela equipe).
- Migração `20261221090000_contract_lock`: `contractLockAt`/`contractLockById` e a trava `Creator_contract_lock_by`
  (testada pelo nome).
- Testes: `test/legacy-brand-filter.test.ts`, `test/integration/contract-lock.test.ts`. typecheck, 452 unitários e 407
  de integração passando; `migrate diff` vazio.
- Produção (depois do merge, com o OK do responsável): varrer de novo os contratos antigos da Botanika, conferir a lista
  e bloquear as 28 ativas que ainda não assinaram; das 16 do CP-428, 14 estão nesta lista e seguem pelo bloqueio, não
  pela volta para Candidatas.

### CP-428 — 2026-12-07 — Voltar para Candidatas quem entrou sem contrato (D-RETURNAPP)

- Pedido da Fátima: quem entrou como ativa sem contrato, sem cupom de creator, sem venda e sem envio volta para Candidatas
  para a parceria ser feita do jeito certo (aprovação → contrato no Autentique → cupom e portal).
- `src/lib/onboarding/return.ts`: `returnToApplications` (ficha: "Voltar para Candidatas"; lista: ação em grupo "Candidatas").
  A creator fica Pausada; nasce uma candidatura `source = returned` que aponta o mesmo cadastro (`returningCreatorId`),
  com os dados da última inscrição. Quem não se encaixa fica de fora com o motivo. Nenhuma mensagem sai para ela.
- Aprovar reativa a mesma creator (não cria outra); a taxa antiga termina e vale a da aprovação; o envio inicial ainda não
  escolhido continua o mesmo. Recusar deixa Pausada.
- Portal: "Cadastro em análise" até a decisão; pedido do envio inicial bloqueado no servidor.
- Origem continua a da inscrição antiga; linha do tempo mostra a volta.
- Migração `20261220090000_returned_application`: coluna, FK, travas `CreatorApplication_returned` e
  `CreatorApplication_returning_open` (testadas pelo nome).
- Testes: `test/return.test.ts`, `test/integration/return-application.test.ts`. typecheck, 450 unitários e 405 de
  integração passando; `migrate diff` vazio.
- Produção (depois do merge, com o OK do responsável): 16 da Botanika (das 17 da lista; a Géssica fica de fora porque já
  recebeu envio).
### CP-427 — 2026-12-07 — Comissão nova + saldo já liberado libera no dia 1 (D-MINBALANCE)

- `releaseReached`/`releaseStatus` e `planReleases` com `baseCents` (`src/domain/release.ts`); o fechamento soma o disponível para saque (saque pedido não conta) na marca que conta comissão.
- Migração `20261219090000_release_with_balance`: `CommissionRelease.baseCents` e a trava `CommissionRelease_reached_min` aceitando comissão + saldo.
- Aviso de liberação com texto próprio para quem liberou pelo saldo; portal (Início, Saque, Vendas, Loja), ficha, painel rápido, Desempenho e fila de ações com a mesma conta.
- Levantamento em produção (07/12, `computeBalance` sobre os dados reais): 10 creators liberam ao entrar no ar (5 Botanika, 5 VermeFree; nenhuma na Revita). Deploy só depois do OK da Vanessa no texto do aviso.
- Testes: `test/release.test.ts`, `test/money-why.test.ts` e 2 de integração em `release.test.ts`. typecheck, 448 unitários e 402 de integração passando; `migrate diff` vazio.

### CP-426 — 2026-12-07 — Por que ela tem cada valor, em cada cartão (D-WHYVALUE)

- `src/domain/money-why.ts`: `whyHeld` e `whyAvailable` montam a frase a partir do extrato inteiro e da regra de liberação da marca.
- Ficha (4 cartões), painel rápido da lista (3 cartões) e portal (topo do Saque e "A liberar") mostram a frase sempre à vista.
- Testes: `test/money-why.test.ts` (caso da Juliana na VermeFree) e frase no `statement.test.ts`. typecheck, 441 unitários e 400 de integração passando.

### CP-425 — 2026-12-07 — Extrato: "Já pago antes do Creator Club" em aba própria (D-OPENINGSPLIT)

- `statementForMonth` põe o OPENING_BALANCE na aba `ja-pago` (depois dos meses); o mês padrão é o mais recente real.
- Ficha (Extrato) e portal (Saque → Movimentações) mostram o chip com o rótulo novo e uma explicação na aba.
- Valor da linha no portal não quebra mais em duas linhas.
- Teste de integração novo em `statement.test.ts`. typecheck, 436 unitários e 400 de integração passando.

### CP-424 — 2026-12-05 — Escada: aviso de posição olha o dia de ontem inteiro (D-LADDER)

- Em produção, o aviso das 9h de 05/12 comparava a posição das 9h com a da meia-noite: só pegava as vendas da madrugada,
  e o que mudava das 9h à meia-noite nunca virava aviso (05/12: nenhum aviso de posição, com vendas novas em 04/12).
- Agora compara o fim de ontem com o fim de anteontem (`ladderDailyNotices`); "falta pouco" segue com as vendas até agora.
  Textos e regra de 1 aviso de posição por dia não mudam. Teste de integração com venda às 20h (depois do aviso).
- 436 unitários, 399 de integração e typecheck ok.

### CP-423 — 2026-12-04 — Escada, parte 3: avisos (D-LADDER)

- Textos aprovados pelo responsável em 04/12 (a Vanessa pode pedir ajuste depois).
- **Revisão do dia 1º** (na mesma transação que grava o resultado): "subiu" (`LADDER_UP`, com os benefícios do nível) e
  "desceu" (`LADDER_DOWN`, com quanto vender para voltar). Vão para o sininho e para o WhatsApp da marca a partir das 9h
  (marca sem WhatsApp: e-mail, como os outros avisos). Quem manteve o nível não recebe nada. Ajuste manual não avisa.
- **Rodada diária de avisos da marca (9h)**, só no sininho: "subiu de posição" ou "passaram você" (com o nome de quem
  ficou logo acima, sem valores), no máximo um dos dois por dia (mesma chave do dia); e "falta pouco" (até 10% do
  próximo nível), uma vez por nível no mês. No dia 1º não há (o mês recomeça). Comparação: ranking de agora × fim de ontem.
- `PORTAL_ONLY_NOTICE_KINDS`: o envio por WhatsApp e por e-mail pula `LADDER_PASSED`, `LADDER_POSITION_UP` e `LADDER_CLOSE`.
- Migração `20261218090000_ladder_notices`: os 5 tipos novos na trava `Notification_valid`.
- Testes: revisão gera os avisos com o texto aprovado; rodada diária (subiu, passaram, falta pouco, nada no dia 1º,
  sem valor das outras); WhatsApp e e-mail não mandam os avisos só do sininho.
- Próxima: parte 4 (comissão do Ouro da Revita e kit por nível), depende das respostas da Revita.

### CP-422 — 2026-12-04 — Escada, parte 2: a Escada no portal da creator (D-LADDER)

- Início do portal: cartão **Sua Escada** (nível, posição no ranking do mês, barra até o próximo nível ou, se as
  vendas estão abaixo do nível que ela tem, quanto falta para manter). Abre a página nova `/portal/[marca]/escada`:
  nível e última mudança, vendas e posição, os níveis com os benefícios, o ranking do mês e "Como funciona".
- Privacidade (opção B): no ranking só primeiro nome, inicial do sobrenome e posição; o valor de cada uma não sai para
  o navegador das outras (teste confere). Ninguém é escondido; quem ainda não vendeu aparece como contagem.
- Antes da 1ª revisão (01/01/2027) todas veem "Sem nível" e a frase com o nível que teriam com as vendas de hoje.
- Cada marca tem a sua Escada: a creator de mais de uma marca vê a de cada uma ao trocar de marca (o portal já é por
  marca); a página avisa isso. UGC (só UGC) e desligadas não veem a Escada.
- `portalLadder` e `publicName` em `src/lib/ladder/`; teste de integração novo em `test/integration/ladder.test.ts`.
- Próxima: parte 3, avisos (sininho e WhatsApp do dia 1º).

### CP-421 — 2026-12-04 — Escada de Crescimento, parte 1: regra, revisão do dia 1º e tela da equipe (D-LADDER)

- Banco: `LadderLevel` (faixas por marca) e `LadderMonth` (resultado de cada creator em cada mês), migração
  `20261217090000_ladder` com RLS, travas (`LadderLevel_key_valid`, `_min_valid`, `_commission_valid`,
  `LadderMonth_month_valid`, `_levels_valid`, `_sales_valid`, `_manual_has_author`, `Brand_ladderFrom_valid`) e as
  faixas das 3 marcas; `Brand.ladderFrom = 2026-12`.
- Regra pura em `src/domain/ladder.ts` (nível pelas vendas, sobe direto, desce um, sem venda sem nível, quanto falta,
  ranking com desempate por quem chegou primeiro). Cálculo e revisão em `src/lib/ladder/`; o worker (`/api/jobs/run`)
  revisa uma vez o último mês fechado de cada marca (AuditLog `ladder.reviewed`).
- Tela **Vendas → Escada** (Gestão e Pagamento): faixas e benefícios, quantas em cada nível agora e "se fechasse hoje",
  revisão do último mês (quem subiu e desceu), ranking ao vivo com quanto falta, e Planilha (Excel) com o mês e o
  histórico. A Gestão muda as faixas (`ladder.tiers_saved`) e ajusta o nível de uma creator com motivo
  (`ladder.manual_level`, só depois da revisão).
- Testes: regra pura, valor digitado em reais, revisão com UGC/desligada fora, descer um por mês, ajuste manual,
  travas no banco, faixas e planilha. Capturas no PR.
- Fica para as próximas partes: cartão e ranking no portal da creator (2), avisos no sininho e WhatsApp do dia 1º (3),
  comissão do Ouro e kit por nível na Revita (4). Em aberto com a Revita: o kit da Escada substitui a regra atual de
  R$ 1.000 em produtos? e a volta do Pepti Code.

### CP-420 — 2026-12-04 — Painel de Candidatas guardava o cupom da candidata anterior (D-PANELRESET)

- Caso: a Regiane (Revita) foi aprovada com o cupom LETICIAST, que era a sugestão da Letícia Rabelo Miranda Stov
  (candidata ainda Nova); a Regiane sugeriu REGI. Reproduzido: no painel lateral de Candidatas, ao passar para outra
  candidata (seta ou clique), os formulários eram reaproveitados e o campo do cupom continuava com o da primeira
  aberta. Correção em `src/app/admin/candidatas/table.tsx`: a ficha de cada candidata ganha chave própria
  (`<Fragment key={c.id}>`), refazendo os formulários. Conferido no sistema local (antes: o cupom repetia; depois:
  cada uma com o seu).
- Aprovações com o cupom sugerido por outra candidata: Regiane (Revita, LETICIAST, já na Shopify, contrato assinado
  citando o cupom) e Naiana de França Pereira (VermeFree, 03/12, JANAPAES de Janaina Paes; cupom ainda não criado na
  Shopify). Corrigido com o OK do responsável (04/12): Regiane ganhou o REGI (criado na Shopify da Revita, 5%,
  combinável) e o LETICIAST foi encerrado na ficha e desativado na Shopify (AuditLog `coupon.created_in_shopify` e
  `coupon.ended`); a reserva da Naiana na VermeFree virou DRANAI (`creator.pending_coupon`), antes de o contrato sair.
  O código LETICIAST segue no banco (desativado): a Letícia Stov, se aprovada, precisa de outro cupom.

### CP-419 — 2026-12-03 — Relatórios em Excel para o financeiro (D-REPORTS)

- Pedido do Sr. Guilherme: relatórios para extrair (ranking de creators, top produtos com cupom, pagamentos de todas
  as etapas com detalhamento, ficha completa das creators). Respostas do responsável: Excel (.xlsx); ficha com tudo
  conforme a permissão; pagamentos em 2 abas.
- `src/lib/xlsx.ts`: várias abas (`buildXlsxBook`) e coluna de valor em reais (`{ brl: centavos }`, formato R$).
- Pagamentos CNPJ/CPF: botão "Planilha (Excel)" sempre à vista; `payReportSheets` (`src/lib/payouts/report.ts`) monta
  todas as etapas da fila (pagos do período) pelas mesmas funções da tela; aba "Detalhamento" com a conta de cada
  creator (a gravada no pedido; sem pedido, a de agora, que soma o valor da etapa). Pix de antes do Creator Club e
  saques antigos sem conta gravada ficam sem detalhe.
- Vendas: botão no ranking e em Produtos → `/admin/vendas/planilha` (abas "Ranking de creators" com os filtros e a
  ordem da tela, `sortRanking` compartilhado, e "Top produtos (cupom creator)").
- Creators: "Planilha (Excel)" das creators da lista (filtros da tela) e das marcadas → `/admin/creators/planilha`
  (`creatorsReportSheet`): números com `money.view`, CPF/CNPJ/Pix/regime/mãe com `personal.fiscal`, endereço com
  `personal.address`; Envio não baixa (não vê a lista).
- Testes: `test/xlsx.test.ts`, `test/sales-export.test.ts`, `test/integration/creators-report.test.ts` e
  `test/integration/pay-flow.test.ts`. Unitários 430, integração 393 passando. Capturas com dados de teste.

### CP-418 — 2026-12-02 — Regra "conferir antes de afirmar" no CLAUDE.md; saldo da Julia conferido

- Dia com informações erradas passadas à equipe (16 pedidos que eram 20; WhatsApp do financeiro "falhou" e não
  falhou; valor da nota da Julia por conta à mão com fuso errado). Regra nova no `CLAUDE.md`: valor só pelo cálculo
  do próprio sistema, nada de afirmação sem a lista completa, e dizer o que cada ação dispara.
- Julia Colares (Botanika), conferido com `computeBalance`/`nfBreakdown` sobre os lançamentos de produção: comissão de
  cada mês = 15% das vendas pagas (jul R$ 528,08, ago R$ 2.091,91, set R$ 1.605,88, out R$ 1.505,15, nov
  R$ 1.890,83), já pago antes do Creator Club R$ 3.547,32 (Pix 09/09 e 19/09 de R$ 528,09 e 24/09 de R$ 2.491,14) →
  nota do saque R$ 4.074,53; dezembro R$ 74,56 a liberar. Falta a NF do Pix de 19/09 (pago em dobro, sem nota).

### CP-417 — 2026-12-02 — Teste da UGC vencia com a data (CI da main vermelho)

- `test/integration/ugc-videos.test.ts` montava um contrato até 01/12/2026 e a ficha calcula o ciclo pelo relógio:
  a partir de 02/12 o ciclo virou "encerrado" e o CI da `main` ficou vermelho desde o PR #352. O teste agora fixa o
  relógio (só o Date) no meio do contrato. Nada muda no sistema. Unitários 424 e integração 392 passando.

### CP-416 — 2026-12-02 — Nome da mãe de quem entra em outra marca (D-JOINMOTHER)

- Caso: o arquivo do cartão Alelo da Botanika não sai porque nenhuma das 11 creators de CPF tem o nome da mãe. Motivos:
  10 entraram antes de 06/11 (o campo não existia; 5 vieram da planilha antiga ou da Central, sem nascimento também) e
  o pedido no portal é só lembrete. A Damaris preencheu em 30/11, mas o cadastro de "entrar em outra marca"
  (D-JOINBRAND) não copiava o nome da mãe para a conta já existente: erro nosso.
- Código: `submitSignup` completa `motherName` da conta quando ela ainda não tem, só para quem provou ser a dona
  (sessão própria ou senha conferida); sem login, a conta continua sem mudar. Teste em
  `test/integration/signup.test.ts`.
- Produção: nome da mãe da Damaris gravado a partir da inscrição de 30/11 (AuditLog `account.mother_name`, por Pedro).
  Mesmo caso, também gravados com o OK do responsável: Bianca Bragaglia (Botanika, 11/11) e Kamilla Lopes (VermeFree,
  02/12).

### CP-415 — 2026-12-02 — WhatsApp da equipe: motivo da falha e nova tentativa (D-TEAMWAFAIL)

- Prevenção (o resumo de 02/12 chegou a todos; a suspeita de falha veio de uma leitura errada): quando o WhatsApp
  recusava um aviso da equipe, o motivo não ficava em lugar nenhum e o resumo do dia não tentava de novo.
- `src/lib/notifications/team-whatsapp.ts` (`sendTeamWhatsApp`, `waitingRetry`): a recusa grava `User.whatsappErrorAt`
  e `whatsappError` (com o que o n8n devolver); a próxima tentativa para a pessoa espera 30 min; o envio certo apaga.
  Usado no financeiro (aviso de saque e resumo do dia), envios, estoque e resumo semanal. O resumo do dia volta a ser
  montado só para quem já recebeu o e-mail e ainda não o WhatsApp. Migração `20261216090000_team_whatsapp_error`.
- Equipe: selo "WhatsApp falhou" na lista e aviso com o motivo na pessoa; o campo do WhatsApp aparece também para
  Pagamento e Envio; trocar o número apaga o motivo.
- Nada antigo é reenviado; nada vai para creators.
- Teste `test/integration/ugc-videos.test.ts` falha também sem esta mudança (depende da data de hoje); fica para
  corrigir à parte.

### CP-414 — 2026-12-02 — 10 envios da Botanika subidos ao Olist; conferência do fechamento

- Álvaro cadastrou o custo do Whey 455 g Cappuccino e Sem Sabor e liberou os 5 de 05/11. Sincronia de produtos
  rodada à mão; jobs `olist-order` reabertos (5 com erro) e criados (5 de 05/11), AuditLog `shipment.olist_resend`.
  Os 10 pedidos entraram no Olist.
- Fechamento de 01/12: 22 avisos de comissão liberada saíram por e-mail (15 Botanika, 7 VermeFree).
- Resumo do financeiro de 02/12 (09h): chegou por WhatsApp e e-mail para as 3 pessoas com telefone, inclusive a conta
  Financeiro (a primeira conferência leu errado; corrigido no CP-415). A correção D-TEAMPHONE funcionou.

### CP-413 — 2026-12-01 — Envios parados da Botanika levantados (nada mudado)

- 5 envios com erro no Olist (Alicia Smill, Naiana, Lucca, Gabriela Arcoverde, Clesiane): Whey Balance 455 g
  Cappuccino e Sem Sabor sem custo na Shopify (o pedido de bonificação vai a preço de custo). Também sem custo: Whey
  910 g Chocolate e Kit Whey + Creatina + Taurato. Decisão: a equipe cadastra o custo; depois, sincronizar produtos e
  reabrir os jobs `olist-order:<envio>` (o job não tenta de novo sozinho).
- 5 envios aprovados em 05/11 nunca foram ao Olist (Bruna Schettino, Carolina Schneider, Joselito, Luiza Espir,
  Julia Colares): aprovados antes do envio automático entrar no ar, sem job. Decisão: perguntar ao Álvaro se saíram
  por fora antes de criar os pedidos.
- 16 pedidos aguardando aprovação da Gestão em Envios (mais antigo de 24/11); pausa de produtos desligada.

### CP-412 — 2026-12-01 — Ficha de teste da Vanessa encerrada + ninguém aprova a própria inscrição (D-SELFAPPROVE)

- Caso: a Vanessa (equipe) recebeu no WhatsApp "Você está perto de liberar sua comissão". A inscrição de teste dela na
  Botanika (05/11, link da Jennyfer, e-mail vanessa.iamprime) foi aprovada pela própria conta de super admin dela e
  virou creator com o cupom VANESSA. Em 10/11 uma cliente real usou VANESSA + VICTORIA (#7496 e #7497, R$ 595,19); o
  primeiro código levou a venda (R$ 89,28 de comissão na ficha de teste).
- Produção (decisão do responsável): ficha encerrada hoje sem distrato (2 kits expirados), cupom VANESSA desativado no
  sistema e na Shopify, saldo zerado com ajuste de −R$ 89,28 (AuditLog `creator.terminated` e `ledger.adjust`, por
  Pedro). As vendas não foram passadas para a Victoria. A ficha de teste da Fátima na Revita (REVITATESTE/FATIMA)
  fica como está. Ana e Pedro: fichas de teste já desligadas.
- Código: `selfApplicationMatch` (domain/applications.ts) e `approveApplication` recusa quando a inscrição tem o
  e-mail, o telefone ou o nome (2+ palavras, todas no nome da inscrição) de quem está aprovando. Testes em
  `test/self-approve.test.ts` e `test/integration/applications.test.ts`.

### CP-411 — 2026-12-01 — Fechamento de 01/12 conferido + WhatsApp da equipe não saía (D-TEAMPHONE)

- Fechamento de novembro às 07h nas 3 marcas: Botanika 15 creators liberadas (+R$ 29,4 mil; sacável R$ 42.010,14),
  VermeFree 7 (+R$ 4,9 mil; R$ 15.671,57), Revita nenhuma. 22 avisos de comissão liberada. Janela de saque de volta a
  15 nas 3 marcas; robô ok (120 rodadas/2 h). 4 saques da Botanika seguem em análise.
- Achado: o resumo do financeiro saiu só por e-mail. Os avisos da equipe pelo WhatsApp (financeiro, envios, estoque e
  resumo semanal) mandavam o número como foi digitado em Equipe ("31996242928"), sem o 55; o WhatsApp recusava e o
  erro era engolido. `whatsappNumber` (domain/social.ts) converte como no envio das creators; usado em
  `finance.ts`, `shipping.ts` (deliver) e `weekly.ts`. Testes em `test/finance-alert.test.ts` e
  `test/integration/finance-alerts.test.ts`.

### CP-410 — 2026-11-30 — Creator de uma marca entra em outra sem refazer o cadastro (D-JOINBRAND)

- Regra do responsável: para entrar em outra marca a creator faz o formulário da marca nova (o contrato dela sai na
  aprovação). Agora, logada, o cadastro `/inscricao/[marca]` abre já preenchido com a conta (`joinPrefill`), sem pedir
  senha (`submitSignup` aceita a sessão da própria conta; outra sessão continua exigindo a senha), com os dados num
  resumo ("Corrigir meus dados") e aberto só o que é da marca: como recebe, envio inicial e cupom. Já é da marca:
  mostra o link do portal.
- Portal (Início): "Quer divulgar outra marca da Alliance?" com as marcas que faltam. Ficha (Acesso ao portal):
  "Convidar para outra marca" com o link `/entrar?next=/inscricao/<marca>` e a mensagem pronta do WhatsApp.
- Candidatas: "Já é creator da X" (só o nome da marca). A aprovação segue D-MULTIBRAND (cupom, contrato e números
  próprios na marca nova).
- Teste em `test/integration/signup.test.ts`. Caso que motivou: Damaris Mendes (Revita) vai divulgar a Botanika.

### CP-409 — 2026-11-30 — Cupom NUTRIMICHELLE (Botanika) reativado como promoção

- Criado direto na Shopify em 17/10 (15%) com fim em 31/10, nunca usado e fora do Creator Club. A nutricionista Michelle
  Duarte não quer comissão: só desconto para os pacientes. Decisão do responsável: na Shopify, sem data de fim e
  `combinesWith` tudo `true` (regra dos cupons); no Creator Club, cadastrado como PROMO (AuditLog `coupon.classified`,
  ator Pedro). O cadastro dela como creator fica como está.
- Cupons da VermeFree sem classificação (11) levantados para a Pamela; nada classificado por nós.
- Correção no mesmo dia (responsável): as vendas do NUTRIMICHELLE contam para a Michelle (produtos pela tabela), só
  sem comissão. Cupom passou para CREATOR com a Michelle de dona (desde 17/10) e taxa de 0% confirmada (desde 16/10):
  a venda é atribuída e entra nas vendas do mês; comissão 0 não lança nada no extrato. AuditLog `coupon.classified` e
  `creator.rate`.

### CP-408 — 2026-11-30 — Checagem final do fechamento de 01/12 + WhatsApp do Guilherme

- Robô ok (120 rodadas/2 h). Pelo conector: Botanika R$ 12.602,93 sacável + até R$ 27.863,15 a liberar; VermeFree
  R$ 10.769,20 + até R$ 4.558,30; Revita ninguém no mínimo. 4 saques da Botanika ainda em análise (Julia, Karynne,
  Giovanna, Israel); travas reais: Ruy, Anna Machado, Ludmilla (termo), Nathalia (acesso); VF Osvaldo, Thays, Renato
  (acesso). Mensagens por equipe entregues.
- D-FINALERT no ar (PR #348). Telefone do Guilherme (31996242928) na conta "Financeiro" (Pagamento Botanika), por
  SQL com AuditLog `staff.phone`. WhatsApp hoje: Financeiro, Fátima e Lorena; os demais só e-mail.

### CP-407 — 2026-11-30 — Avisos do financeiro na hora e resumo do dia (D-FINALERT)

- Pedido do Guilherme (grupo da Botanika): ser avisado das ações do financeiro sem abrir as telas. Decisão do
  responsável: na hora + resumo diário, WhatsApp e e-mail, para Pagamento e Gestão.
- `runFinanceAlerts` (`src/lib/notifications/finance.ts`), no worker, das 9h às 20h: (1) cada saque pedido (a partir de
  30/11) vai na hora para a Gestão e o Pagamento da marca, com o tipo (nota conferida / conferir à mão / recibo /
  Alelo); (2) resumo do dia útil, uma vez por marca: para aprovar (todos), aprovados sem Pix com o prazo e Abertura com
  saldo esperando (só Pagamento). WhatsApp pela instância da marca (hoje só Botanika) para quem tem telefone em Equipe;
  e-mail para todos. `SummaryRun` evita repetir. Substitui D-WDREMIND (`withdrawals.ts` e o teste antigo saíram).
- Textos em `src/domain/finance-alert.ts` e `financeAlertEmail`. Testes: `test/finance-alert.test.ts`,
  `test/integration/finance-alerts.test.ts`.

### CP-406 — 2026-11-27 — Produtos não escolhidos na Botanika: levantamento e limpeza

- 51 creators com produto pendente: 31 ativas **sem acesso ao portal** (quase todas boas-vindas de outubro, nunca
  entraram; só Nathalia de Jesus e Elaine Cunto venderam), 14 **com acesso** (efeito da pausa até 24/11; Leonardo
  Simões com 4) e 11 **já desligadas** (desligamento manual, antes do encerramento pela ficha). Mensagem para o grupo
  da Botanika entregue ao responsável.
- As 11 desligadas: produtos pendentes expirados por SQL (AuditLog `kit.expired`, ator Pedro). Os 4 saques parados da
  Botanika foram cobrados da Gestão; checagem final do fechamento agendada para 30/11 10h.

### CP-405 — 2026-11-26 — "Abro mão do restante" na escolha de produtos (D-KITWAIVE)

- Portal → Pedidos: escolhendo menos do que ganhou (pelo menos 1), aparece "Quero só estes: abro mão de N (não fica
  guardado para depois)"; marcada, o pedido sai com o que ela escolheu. Os prêmios vão todos para o pedido (recusado,
  voltam todos) e a nota do pedido diz "ela abriu mão de N"; AuditLog `kit.choose` com `waived`.
- `validateKitChoice(..., waive)` e `chooseKit(..., { waive })`. Testes em `test/kit.test.ts` e
  `test/integration/kits.test.ts`; prévia local: 3 de 4 → pedido com 3 e a nota.

### CP-404 — 2026-11-26 — E-mail real de quem veio com e-mail provisório

- Só 2 creators ativas com e-mail provisório tinham o e-mail real no contrato assinado do Autentique: Aline Thaisa e
  Jutieli (VermeFree). E-mail trocado por SQL com AuditLog `creator.contact` (ator Pedro).
- Flávia Tereza Rulli Landim tinha duas contas (Botanika com dados completos; VermeFree provisória, mesmo telefone e
  Instagram): a ficha da VermeFree passou para a conta da Botanika (`creator.account_merged`). A conta antiga ficou
  sem fichas (nada apagado; os dados de Instagram dela continuam lá). Nenhuma das duas tinha login.
- Sem e-mail em lugar nenhum (VermeFree, ativas): Caroline Alves Matos, Eliza de Freitas, Gabriela Rinco, Ítalo Neves,
  Josiane Meireles e Priscila Martins. Ficam com a Pamela. As outras provisórias são desligadas (códigos antigos).

### CP-403 — 2026-11-26 — Encerrar com ou sem distrato (D-NODISTRATO)

- Ficha → Encerrar parceria: caixa "Enviar o termo de distrato pelo Autentique" (marcada por padrão). Desmarcada, o
  encerramento não põe a tarefa `distrato.send` na fila; a ficha mostra "Encerrada sem distrato" com o botão para
  enviar depois. `CreatorTermination.sendDistrato` (migração `20261215090000_termination_send_distrato`), que marca
  como `false` os encerramentos já processados sem a tarefa (as 20 UGCs da Botanika de 26/11; conferido: só elas).
- Teste em `test/integration/termination.test.ts`.

### CP-402 — 2026-11-26 — Encerrar com a data de hoje desliga na hora (D-ENDNOW) + 20 UGCs da Botanika

- A Fátima encerrou 20 UGCs da Botanika com a data de hoje; pela regra (o dia vale inteiro) só sairiam à meia-noite e o
  distrato iria para as 20. Por decisão do responsável: encerradas na hora por SQL (Desligada, kits expirados; nenhum
  cupom de creator nem pedido em aprovação), **sem distrato** (nenhuma tarefa `distrato.send`), AuditLog
  `creator.terminated` (ator Pedro, motivo "encerrar na hora (pedido da Fátima)").
- Código: `scheduleTermination` com a data de hoje processa na hora (`processTermination`, o cupom acaba agora); data
  futura continua no dia seguinte. A ação mostra "Parceria encerrada agora". O distrato continua indo para quem for
  encerrada daqui em diante. Teste em `test/integration/termination.test.ts`.
- Base da Botanika depois disso: Influencer 53 ativas (1 pausada, 27 desligadas), Prescritor 27 ativas (3 desligadas),
  UGC nenhuma ativa (23 desligadas).

### CP-401 — 2026-11-26 — Contratos sem dono na conta da Botanika: resolvidos (pergunta da Fátima)

- Dos 8 pendentes na Botanika, 5 eram da VermeFree com o mesmo e-mail da ficha (Bianca Bragaglia, Claudia Suzani,
  Daniela Belo, Jessika Moraes, Tayene Cerutti): ligados às fichas da VermeFree (matchedBy EMAIL, origem Botanika) e
  as linhas da Botanika IGNORED. Jackelyne Ribeiro (cadastrada como Jackelyne Ribeiro Machado) e o "Contrato Creator
  BT" (assinado pela Larissa Lessa) ligados na Botanika (TEAM). AuditLog `contract.legacy_linked`/`_ignored`, ator Pedro.
- Sobra só "Contrato Magno Guilherme" (ninguém cadastrado; perguntado à Pamela).

### CP-400 — 2026-11-26 — Victoria (Botanika) ficou com 3 dos 6 prêmios, a pedido dela

- Ela pediu só 3 produtos e abriu mão dos outros (pela Fátima). Por SQL, com AuditLog `kit.waived` (ator Pedro):
  boas-vindas (2026-10), meta de outubro e a faixa 1 de novembro viraram EXPIRED (`expiredAt`). Ficam as faixas 2, 3
  e 4 de novembro: ela vê "Você ganhou 3 suplementos". Os prêmios continuam contados (não voltam a ser concedidos);
  dezembro em diante segue normal.
- Sem recurso no portal para abrir mão de prêmios (decisão do responsável: pontual, só para ela).

### CP-399 — 2026-11-26 — "Tem saldo e não saca" em Ações e na ficha (D-CANTWITHDRAW)

- O portal já trava sozinho (portões de contrato e termo; aviso de conferência na tela de saque); faltava a equipe
  enxergar. `withdrawBlocks` (`src/lib/payouts/withdraw-blocks.ts`): creators não desligadas e com comissão, com alguma
  trava (sem acesso, contrato do Autentique ou do portal sem assinar, termo não aceito, saldo em conferência) e saldo
  disponível > 0. Pix e CNPJ não travam. O saldo (`availableBalances`, em lote) só é lido de quem tem trava (D-EGRESS).
- Ações: tarefa "Tem saldo e não saca" (urgente), com o valor, o motivo e a mensagem pronta do que ela precisa fazer
  (sem mensagem quando só a conferência da equipe trava). Some sozinha quando resolve. Nenhum aviso automático
  para as creators (decisão do responsável).
- Ficha → O que falta: "Tem R$ X para sacar e não consegue: …", primeiro da lista, levando para onde resolve.
- Testes: `test/actions.test.ts`, `test/creator-list.test.ts`, `test/integration/cant-withdraw.test.ts`.

### CP-398 — 2026-11-26 — Contratos da VermeFree que estavam na conta do Autentique da Botanika

- A leitura cruzada (D-LEGACYCROSS) já tinha levado a maioria para as fichas da VermeFree. Faltavam 6, ligados por
  SQL com AuditLog `contract.legacy_linked` (ator Pedro, matchedBy TEAM): Aline Thaisa e Jutieli (e-mail do import
  era falso), Flavia Nagliati, Renato Russi, Orlando Leseux e Bruna Rezende (nome do documento sem "VermeFree": não
  entravam na leitura cruzada). PDFs pela fila (`autentique.legacy_scan`).
- 10 linhas da Botanika com contrato da VermeFree marcadas IGNORED (`contract.legacy_ignored`).
- Sem cadastro em nenhuma marca: Magno Guilherme e Flávia Macedo de Camargo (VermeFree) ficam para a equipe.

### CP-397 — 2026-11-26 — Prêmios juntos numa escolha só (D-KITCOMBO) + conferência do dia 01/12

- Caso (Fátima): a Victoria (Botanika) tem 6 produtos (boas-vindas, meta de outubro e 4 de novembro pela faixa
  mais alta), mas o portal mostrava 6 quadros de "escolha 1" e ela achou que era só um.
- `myPendingKits` junta os prêmios de escolha livre (`combinePendingKits`): um quadro "Você ganhou N", com o que
  compõe ("1 de boas-vindas, 1 da meta de outubro de 2026 e 4 de novembro de 2026"). Kit com produto definido na
  aprovação continua separado. `chooseKit` aceita vários kits: um envio só, todos ligados a ele; recusar devolve
  todos. Migração `20261214090000_kit_combo`: `KitGrant.shipmentId` deixa de ser único (índice simples);
  `Shipment.kit` virou `Shipment.kits`.
- Teste em `test/integration/kits.test.ts`; prévia local: 6 escolhidos → 1 pedido com 6 prêmios.
- Conferência do dia 01/12: worker com 120 rodadas/2 h sem erro; fechamento de 01/11 rodou no dia 1 nas 3 marcas;
  as 3 marcas com janela estendida em novembro voltam ao fim normal (dia 15) em 01/12; mínimo R$ 100 de comissão.
  Pix e CNPJ não travam o saque (a creator informa o Pix no pedido; o CNPJ vem da nota). Travas reais: acesso,
  saldo em conferência, termo não aceito, contrato pendente no portal. Correção mandada para as equipes.

### CP-396 — 2026-11-25 — Simulação do fechamento de 01/12 refeita (dados de 25/11)

- Mesma regra do CP-385 (planReleases, mínimo do contrato, D-ENDRELEASE). Botanika: 28 creators, R$ 33.058,13
  (Victoria R$ 19.384,92). VermeFree: 13 creators, R$ 13.846,56 (Victoria R$ 10.999,25). Revita: ninguém.
- Desde 24/11: Victoria (Botanika), Karynne, Giovanna, Ruy e Anna Machado ganharam acesso; Karynne, Giovanna (2
  marcas), Israel, Ludimilla (VF) e Julia (VF) pediram saque; Flavia Nagliati recebeu R$ 447,86 (agora como PF).
  A carga do Autentique anexou PDFs: na Botanika 15 das 28 têm contrato anexado; na VermeFree só a Thays.
- Bloqueios. Botanika: sem acesso Nathalia, Elaine (+ desligados Thiago, Barbieri, Larissa Lessa); Elaine sem CNPJ e
  sem Pix; sem Pix Lorena, Juliana Esposito e Barbieri (desligados); contrato não assinado Angela e Elaine; Suzana sem
  marcação de contrato; saque da Julia (R$ 2.183,70, 18/11) parado na NF. VermeFree: sem acesso Thays, Osvaldo,
  Renato; empresa sem CNPJ Thays, Osvaldo, Renato, Orlando; sem Pix Juliana Esposito, Thays, Renato, Vanessa Ludwig,
  Orlando; contrato marcado como não assinado Victoria, Juliana Esposito, Vanessa Ludwig (aguardando); sem marcação
  Robson e Grace; Osvaldo (pagamento em dobro) com a Pamela.
- O saque não exige o contrato hoje (a marca é só da lista). Decidido (D-SIGNEDOK): basta o contrato assinado; o
  PDF não trava. Mensagens de cobrança: Botanika para o grupo da Botanika, VermeFree para a Pamela (D-WHOBRAND).

### CP-395 — 2026-11-25 — Trocar o tipo da creator na ficha (D-CATEDIT)

- Caso: a Damaris (Revita) precisou de SQL para virar Influencer + UGC.
- Ficha → Situação: caixas Influencer / UGC / Prescritor e "Salvar tipo" (`setCreatorCategories`,
  `src/lib/creators/profile.ts`). Gestão e super admin (`creators.edit`), pelo menos um tipo, creator arquivada não
  troca, cada troca no AuditLog `creator.categories` (de/para).
- Regra de liberação que depende do tipo vale a partir do próximo fechamento; a tela avisa.
- Teste em `test/integration/creator-profile.test.ts`.
- Próxima: as duas tarefas em espera (4 assinaturas da Botanika; conferência VermeFree com a Pamela).

### CP-394 — 2026-11-25 — Convite: atalho "Entrar e aceitar" para quem já tem login (D-INVITELOGIN)

- Caso: a Fátima já tinha login e a página do convite só pedia para criar senha (e falhava).
- Sem sessão, a página mostra "Já tem login no Creator Club? Entrar e aceitar": vai ao login com o e-mail preenchido
  e volta ao mesmo convite já logada (`inviteLoginPath`, `src/lib/auth/rules.ts`). Aparece para todos, então não
  revela se o e-mail tem conta. O erro de "não foi possível criar a conta" aponta para o atalho.
- Teste em `test/auth-rules.test.ts`.
- Próxima: trocar o tipo da creator (Influencer/UGC/...) na ficha.

### CP-393 — 2026-11-25 — Aviso do link de assinatura sem WhatsApp na marca (D-LINKCHANNEL)

- Caso: na VermeFree (sem WhatsApp ligado) o quadro do contrato em Candidatas dizia "link no WhatsApp: na fila", mas o
  link só vai no e-mail do Autentique.
- `contractLinkNote` (`src/domain/contract-status.ts`): com WhatsApp, "na fila (9h às 20h)"; sem, "link só no e-mail
  (a marca não tem WhatsApp ligado)". A lista de candidatas passa `whatsapp` por marca (`whatsappInstance`).
- Produção hoje: só a Botanika tem WhatsApp. Teste em `test/autentique.test.ts`.
- Próxima: página de convite para quem já tem conta ("Entrar e aceitar") e depois trocar o tipo da creator na ficha.

### CP-392 — 2026-11-25 — Convite da equipe recusa e-mail que já tem conta (D-INVITEDUP)

- Caso: convite de Hunter da VermeFree para a Fátima (dois e-mails, os dois já com conta) só falhava quando ela abria
  o link. Pedido do responsável: barrar já no "Gerar convite". `createStaffInvite` recusa e-mail com login no Creator
  Club: quem é da equipe → "abra a pessoa na lista da Equipe e adicione o papel"; sem papel (ex.: creator) → "use
  outro e-mail". Janela de saque da VermeFree reaberta até 27/11 (SQL com AuditLog, pedido da Fátima).
- Testes: integração nova em `test/integration/team.test.ts`; unitários, integração, typecheck e build ok.

### CP-391 — 2026-11-25 — Proteção contra novo bloqueio do Supabase (D-SPENDCAP)

- O Supabase não expõe o consumo de tráfego (egress) pela API; só no painel. Responsável escolheu desligar o Spend
  Cap do plano Pro (Sarah faz pelo Billing): o sistema não é mais bloqueado e o excedente vai para a fatura.
  Mensagem para a Sarah com o passo a passo enviada pelo responsável. Nenhum código mudou.

### CP-390 — 2026-11-25 — Busca entre contas: contratos antigos nas fichas

- Busca depois do PR #340 (D-LEGACYCROSS): Botanika 24 novos (22 ligados; vieram da conta da VermeFree: "BT",
  "… - Botanika.docx", UGC assinados pelo financeiro), VermeFree 27 novos (24 ligados; "… VermeFree.docx" da conta da
  Botanika), Revita nenhum. PDFs anexados: 7 na Botanika e 21 na VermeFree (o resto já tinha contrato anexado pela
  equipe ou ficou para a próxima rodada, 20 por vez). A conferir em Ações: Jackelyne e um "Contrato Creator BT"
  (Botanika); Jutieli, Flávia Macedo e Aline Thaisa (VermeFree).

### CP-389 — 2026-11-24 — Busca dos contratos antigos lê também as contas das outras marcas (D-LEGACYCROSS)

- Responsável: a Botanika lê a conta do Autentique da VermeFree (lá estão os "Contrato Prescritor/Creator BT").
- A busca de cada marca lê a própria conta e as das outras (mesma chave uma vez só). De outra conta, só entra o
  documento claramente desta marca: o nome cita a marca (na Botanika também "BT" como palavra) ou assinou alguém do
  domínio dela (`ownDocument`). O PDF é baixado com a chave da conta de origem (`sourceBrandId`). O mesmo documento
  pode ser lido por duas marcas: único por marca (`brandId` + `externalId`; migração `20261213090000_legacy_cross_brand`).
- Testes: unitários e de integração novos (`test/integration/legacy-cross.test.ts`), typecheck e build ok.

### CP-388 — 2026-11-24 — Segunda busca dos contratos antigos e filtro pelo domínio de quem assinou

- Busca rodada depois do PR #339: Botanika leu 64 (16 novos, 6 ligados), VermeFree 96 (32 novos, 9 ligados), Revita
  39. Ficaram anexados 8 PDFs (Botanika: Francisca Wanessa, Luli, Osvaldo; VermeFree: Cristiane, Francisca Wanessa,
  Lorena, Luli; Revita: Cristina). Julia, Ludimilla e Flávia Teles foram ligadas, mas a equipe já tinha anexado.
- A conta do Autentique da VermeFree guarda contratos da Botanika ("Contrato Prescritor/Creator BT", assinados por
  financeiro@botanikabrasil.com.br): 5 foram ligados a fichas da VermeFree (Grace, Karynne, Raquel, Robson e Giovanna)
  e 4 tiveram o PDF anexado. Desfeito por SQL com AuditLog (ator Pedro), e os 14 documentos com signatário
  @botanikabrasil.com.br na conta da VermeFree ficaram ignorados.
- Correção: documento assinado por alguém do domínio de outra marca e por ninguém desta fica de fora
  (`signerOfOtherBrand`). Testes: 409 unitários, 382 de integração e build ok.

### CP-387 — 2026-11-24 — Busca dos contratos antigos: todas as páginas, pastas e "creator e marca assinaram"

- Fátima: os contratos antigos estão na conta do Autentique creators.botanikabrasil@gmail.com (a mesma ligada à
  Botanika). A primeira busca leu só 30 de ~49 (parava na primeira página e não entrava em pastas) e exigia "todos
  assinaram", mas os antigos têm o contador aguardando e e-mails com falha (ex.: Anna Machado).
- Correção (resposta do responsável: vale quando a creator e a marca assinaram): lê todas as páginas da raiz e as
  pastas (`folders` / `documentsByFolder`; se a API recusar, segue e o motivo fica no histórico); "marca" = e-mail do
  domínio da loja ou a própria conta do Autentique (`brandEmail`, `legacySigned`). Histórico `contract.legacy_scan`
  sempre gravado com lidos, novos, não assinados, outra marca e pastas.
- Testes: 408 unitários, 382 de integração, typecheck e build ok.

### CP-386 — 2026-11-24 — Contratos novos da VermeFree, distratos publicados e regras da VermeFree (D-VFRULES)

- Fátima mandou (24/11): contratos da VermeFree CPF e CNPJ (1 produto), distrato da VermeFree e da Revita. Respostas
  do responsável: kit da VermeFree pela regra nova em todas as creators a partir das vendas de dezembro; contrato sem
  fim e equipe avisada aos 2 meses sem venda; publicar os distratos (inclusive o da Botanika, versão única para CPF e
  CNPJ); tirar "2 produtos + 3 vídeos" da aprovação da Botanika e da VermeFree; distrato da Revita espera a Fátima
  (texto fala em cartão Alelo para PF).
- Migração `20261212090000_vermefree_contracts`: publica VermeFree `INFLUENCER_PF_1`, `INFLUENCER_PJ_1` e `DISTRATO`, e
  Botanika `DISTRATO` (campos `{{CONTRATADA}}`, `{{EMAIL}}`, `{{INICIO}}`, `{{ENCERRAMENTO}}`; só a creator assina no
  Autentique); VermeFree `monthlyKitFrom` = 2026-12 com 1 produto a cada R$ 2.000 no mês (`VERMEFREE_TIERS`; a meta
  de R$ 1.000 vale até 30/11); modelo Influencer da VermeFree com 0 meses = prazo indeterminado (`contractEndDay`);
  `Brand.welcomeTwoOffered` false na Botanika e na VermeFree. Aviso de 2 meses sem venda em Ações também na
  VermeFree, apontando para "Encerrar parceria" na ficha.
- Testes: 406 unitários (3 novos), 382 de integração, typecheck e build ok.

### CP-385 — 2026-11-24 — Simulação do fechamento de 01/12 com o que impede cada uma de receber

- Mesma regra do sistema (planReleases, mínimo do contrato, D-ENDRELEASE para desligadas), dados de 24/11:
  Botanika 30 creators R$ 33.053,70 (Victoria R$ 19.010,98); VermeFree 14 creators R$ 15.444,41 (Victoria
  R$ 10.969,32); Revita ninguém chega ao mínimo de R$ 100.
- Bloqueios levantados: sem acesso ao portal (Victoria nas duas marcas, Karynne, Nathalia, Ruy, Anna Machado,
  Giovanna, Elaine, Thays, Osvaldo, Renato e desligadas), sem CNPJ (Elaine; VermeFree: Flavia Nagliati, Thays,
  Osvaldo, Renato, Orlando), sem Pix (Lorena, Giovanna, Juliana Esposito, Barbieri, Vanessa Ludwig, Thays, Renato,
  Orlando), contrato não assinado (Elaine, Angela, Vanessa Ludwig), Julia (NF R$ 528,09) e Osvaldo (pagamento em dobro).
- Em aberto com o responsável: quem não tem contrato anexado na ficha recebe em dezembro? (Botanika: só Lucca,
  Clesiane, Fernanda e Ludimilla têm; VermeFree: nenhuma.)

### CP-384 — 2026-11-24 — Primeira busca dos contratos antigos e filtro de marca

- Primeira busca em produção (D-LEGACYCONTRACT): Botanika leu 30 documentos, VermeFree 50, Revita 40. A conta do
  Autentique ligada à Botanika guarda também contratos da VermeFree: 9 vieram de lá e 3 foram anexados por engano na
  ficha da Botanika de quem está nas duas marcas (Lorena, Juliana Lima, Cristiane). Desfeito por SQL com AuditLog
  (`contract.legacy_ignored`, ator Pedro): fichas sem anexo de novo e os 9 marcados como ignorados.
- Revita: 4 ligados (Isabela, Tamires ×2, Cristina); PDF anexado na Cristina (as outras já tinham contrato anexado).
- O Autentique não devolve o nome de quem assinou (só o e-mail): ligação pelo nome não pegou ninguém.
- Os contratos de julho a setembro da Botanika (Julia, Fernanda Esteves, Ludimilla, Ana Luiza, Clesiane) não estão em
  nenhuma das 3 contas fora de pastas. Pergunta à Vanessa: conta da Botanika e se há pastas.
- Correção: documento cujo nome cita outra marca (e não a própria) fica de fora da busca (`otherBrandDocument`).
  Testes: 403 unitários, 382 de integração, typecheck e build ok.

### CP-383 — 2026-11-24 — Contratos antigos do Autentique na ficha e troca de marca sem 404

- Grupo Creator Club Botanika (24/11): Guilherme não achou nenhum contrato anexado nas fichas; Vanessa: "os contratos
  assinados ficam no Autentique". Eles foram mandados à mão antes do Creator Club, então o anexo automático
  (D-AUTOCONTRACTFILE, só do que o sistema envia) não os via. Respostas do responsável: as 3 marcas; ligar pelo e-mail,
  senão pelo nome; vale o mais recente.
- D-LEGACYCONTRACT (`src/lib/autentique/legacy-import.ts`): uma vez por dia (e "Buscar agora" em Creators → Ações), lê
  a conta do Autentique da marca (`documents`, 60 por página), pula o que o sistema enviou e o que já leu, guarda os
  documentos assinados por todos em `AutentiqueLegacyContract` ligados à creator (e-mail; senão nome sem acento) e
  anexa na ficha o PDF do mais recente de quem ainda não tem contrato (o anexado pela equipe vale). Dúvida ou sem
  creator: cartão "Contratos antigos do Autentique" em Ações ("É dela" / "Não é de creator"). Tudo com AuditLog.
- Bug (responsável): trocar de marca em Pagamentos dava 404 (`/admin/pagamentos` não existe desde a divisão CNPJ/CPF).
  A troca agora fica na mesma aba (`brandSwitchPath`, sai só o id de creator) e `/admin/pagamentos` abre o de CNPJ.
- Julia Colares: conta explicada no grupo (R$ 2.183,70 certo; falta a NF de R$ 528,09 do Pix em duplicidade de 19/09).
- Testes: 401 unitários, 382 de integração (2 novos), typecheck e build ok. Depois do deploy: conferir a primeira
  leitura (tarefa `autentique.legacy_scan`) nos dados reais.

### CP-382 — 2026-11-24 — Encerrar parceria e distrato pelo Autentique (D-DISTRATO)

- Pedido da Fátima (23/11, termo de distrato do jurídico de 17/11); respostas do responsável: a equipe encerra na ficha,
  data hoje ou futura, cupom vale o dia todo; no dia seguinte cancela o que não foi enviado; dá para desfazer até a data;
  o fluxo fica pronto e só liga com os textos PF e PJ do jurídico.
- Ficha → Cadastro → Situação: **Encerrar parceria** (data). Ao agendar, o fim do cupom vai para a Shopify (23h59 do dia
  em São Paulo; se a Shopify recusar, nada muda). **Desfazer encerramento** até a data (cupom volta sem fim).
- No dia seguinte (worker, `processDueTerminations`): Desligada (D-ENDRELEASE libera toda a comissão), cupom inativo,
  produtos liberados e não escolhidos **expiram** (`KitStatus.EXPIRED`), pedidos esperando aprovação cancelados; os
  "Preparando" (já no Olist) aparecem na ficha para a Gestão decidir. Tudo com AuditLog.
- Distrato: textos `DISTRATO_PF`, `DISTRATO_PJ` ou `DISTRATO` em Contratos (campos novos `{{EMAIL}}`, `{{INICIO}}`,
  `{{ENCERRAMENTO}}`). Sem texto publicado, fica esperando com o motivo na ficha e o botão **Enviar distrato**. Com
  texto: sai pelo Autentique (e-mail) e o link pelo WhatsApp da marca; a conferência de hora em hora marca assinado.
- **Nenhum texto de distrato publicado em produção**: espera as versões PF e PJ do jurídico e a resposta da Fátima sobre
  quem assina pela Botanika e as testemunhas (hoje só a creator assina no Autentique).
- Banco: `CreatorTermination` (RLS, uma em aberto por creator, travas `CreatorTermination_*`), `KitGrant.expiredAt` com
  `KitGrant_expired`, `ContractDocument_valid` aceita os tipos de distrato. Testes: 400 unitários, 380 de integração
  (3 novos), typecheck e build ok.
- Próxima tarefa: perguntar ao responsável.

### CP-381 — 2026-11-24 — Contratos novos da Botanika publicados por migração

- Os dois textos (CPF e CNPJ, 1 produto, jurídico de 17/11) entram como `INFLUENCER_PF_1` e `INFLUENCER_PJ_1` da
  Botanika pela migração `20261124090000_botanika_contracts` (mesmo caminho dos contratos da Revita: texto longo,
  sem risco de digitação no banco), com AuditLog `contract.published`. Aplicada no deploy de produção.
- Teste `test/botanika-contracts.test.ts`: só campos conhecidos, nenhum XXXX sobrando, perfil e cupom preenchidos.
- Testes: 400 unitários e 377 de integração; typecheck ok. Próxima tarefa segue: distrato da Botanika.

### CP-380 — 2026-11-24 — Botanika despausada e campo do Instagram nos contratos

- Pedidos da Fátima (grupo, 23/11), confirmados pelo responsável:
  - **Pedidos de produtos da Botanika religados** em produção (SQL, AuditLog `brand.product_pause`, pausa de 17/11 a
    24/11). As 77 creators com produto liberado (56 boas-vindas, 19 do mês, 2 de meta) já escolhem; a tabela do mês
    libera os de novembro de quem já bateu a faixa (só aviso no portal). Os 9 envios em preparação seguem como estão.
  - **Contratos novos da Botanika** (CPF e CNPJ, 1 produto, de 17/11): o texto cita o perfil do Instagram, então os
    contratos ganham o campo `{{INSTAGRAM}}` (do cadastro da creator, com @). Os dois textos são publicados como
    `INFLUENCER_PF_1` e `INFLUENCER_PJ_1` da Botanika depois deste merge (até aqui a Botanika usava o texto de
    influencer de outubro). No de CPF, a linha de assinatura dizia "CNPJ"; ficou "CPF".
- VermeFree: pagamentos de julho e setembro já estão abatidos (13 creators, R$ 5.368,65, conferidos com os
  comprovantes); nenhum pagamento de outubro/novembro registrado fora do sistema; 1 saque pedido (R$ 1.163,65).
- Próxima tarefa: distrato da Botanika pelo Autentique (equipe encerra na ficha com a data; o fluxo fica pronto e só
  liga com as versões PF e PJ aprovadas pelo jurídico).

### CP-379 — 2026-11-23 — Login avisa quando o sistema está fora do ar

- No bloqueio do Supabase (19 a 23/11) a tela de entrar dizia "e-mail ou senha incorretos" e todos achavam que
  tinham errado a senha. Agora, se o serviço de login não responde, dá erro do servidor (5xx) ou está bloqueado pela
  cota (402), aparece: "O sistema está fora do ar agora. Não é a sua senha: tente de novo em alguns minutos."
- Senha errada (400) e excesso de tentativas (429) seguem com a mensagem única, que não revela se a conta existe.
- "Esqueci a senha" e "nova senha" também avisam a queda (antes diziam "enviamos o link" sem enviar nada).
- `authServiceDown` em `src/lib/auth/rules.ts`; a queda fica registrada nos logs da Vercel ("login: serviço de login
  fora do ar"). Testes: 399 unitários e 377 de integração passando; typecheck e build ok. D-AUTHDOWN.

### CP-378 — 2026-11-23 — Uma frase explica cada aba da equipe

- Vanessa e o responsável acharam que não estava claro o que cada aba faz. Toda aba da equipe (Creators, Candidatas,
  Ações, Campanhas, Conteúdo, TikTok, Hunters, Prospecção, Vendas, Pedidos, Produtos, Redes e origem, Pagamentos CNPJ/CPF,
  Relatórios e as de Configurações) ganhou uma frase fixa embaixo das abas: "**Nome** · para que serve" (`about` em
  `src/lib/staff/nav.ts`, mostrado por `SectionTabs`).
- Pagamentos: cada etapa (Conferir, Saque não solicitado, Aprovar, Pagar, Pagos, em aberto) mostra embaixo do título
  da lista o que fazer nela (`stageHelp` em `queue.tsx`).
- Testes: 396 unitários e 377 de integração passando; typecheck e build ok. D-TABHELP.

### CP-377 — 2026-11-23 — Pagamentos: "Saque não solicitado" no lugar de "Esperando o pedido"

- Pedido da Vanessa: o nome confundia com pedido de produto. Etapa 2 da fila agora é "Saque não solicitado" (conferidas,
  com saldo, que ainda não pediram o saque); textos da fila dizem "saque" onde diziam só "pedido".
- **Próxima:** perguntar ao responsável.

### CP-376 — 2026-11-23 — Revita: só o Gel Creme Nano Retinal (sem Sérum e sem kit) (D-NOKIT)

- Pedido da Fátima: parcerias só com 1 produto (Gel Creme Nano Retinal); sai o Sérum Pepti Code e o kit; contrato só o
  de 1 produto. Achado: nas opções do portal só o Sérum estava marcado (por isso só chegavam pedidos de Sérum).
- Produção (AuditLog): envio inicial = só o Gel e sem opção de 2 produtos (o cadastro deixa de perguntar); opção do
  portal = só o Gel; 20 boas-vindas de 1 produto ainda não escolhidas viraram o Gel; contratos INFLUENCER_PF_1 e PJ_1
  v3 só com o Gel (os do kit, PF_2/PJ_2, não são mais usados). Ficam como estavam: 4 boas-vindas de kit já combinadas
  e as 3 aprovadas com contrato do kit esperando assinatura.
- Código: na marca sem kit, a aprovação não mostra "2 produtos + 3 vídeos" e o servidor recusa (`welcomeWithoutKit`).
  Teste: `test/no-kit.test.ts`.
- **Próxima:** perguntar ao responsável.

### CP-375 — 2026-11-23 — Pedido de saque reaberto até 24/11 nas 3 marcas

- Pedido do responsável (login fora do ar de 20 a 23/11): fim do pedido 22 → 24 em novembro (AuditLog
  `brand.window_extended`); pagamento continua de 20 a 25; volta sozinho para o dia 15 em 01/12.
- Conferido depois da queda: logins voltando, pedidos e comissões gravados durante a queda (176 pedidos desde 20/11),
  tarefas automáticas sem atraso nem falha.
- **Próxima:** perguntar ao responsável.

### CP-374 — 2026-11-23 — Abas de Configurações de volta para o super admin

- Desde o CP-328 o menu da marca usava o acesso recortado para a marca do topo, e as abas globais (Marcas, Equipe,
  Contratos, Termo, Shopify, Importar) sumiram para o super admin: a Equipe ficou sem caminho. `staffNav(grants,
  globalGrants)`: abas globais pelo acesso inteiro. Teste: `test/staff-nav.test.ts`.
- **Próxima:** perguntar ao responsável.

### CP-373 — 2026-11-23 — Supabase bloqueado por tráfego; consumo cortado (D-EGRESS)

- 20 a 23/11: o Supabase restringiu o projeto (`exceed_egress_quota`, 402 no Auth): ninguém entrou de 19/11 22:27 até
  23/11 15:38. O login mostrava "senha incorreta". A Sarah assinou o plano Pro (250 GB de tráfego/mês); voltou.
- Causa (pg_stat_statements): o worker de cada minuto somava as vendas de todas as creators trazendo pedido por pedido
  (meta e tabela mensal: ~109 mil e ~57 mil execuções × ~1.300 linhas); comissão por mês trazia o extrato inteiro.
- Correção (responsável): verificações de produto a cada 15 min (`isKitTick`); `salesByMonth`,
  `releaseAmountsByMonth` (COMMISSION) e a meta de vendas somadas no banco (`$queryRaw`, uma linha por creator e
  mês/dia). Conferido em produção: mesmos valores, 144 linhas em vez de ~1.300.
- Pendente: reabrir o pedido de saque (ninguém entrou de 20 a 22/11) — perguntar ao responsável.
- **Próxima:** perguntar ao responsável.

### CP-372 — 2026-11-19 — Comprovantes de julho da VermeFree conferidos (nada lançado)

- 9 comprovantes novos (26–27/08/2026): julho inteiro bate com a planilha (Julia, Ludimilla, Renato, Flavia Nagliati,
  Flavia Teles, Joingle, Osvaldo por TED, Orlando por TED, Juliana R$ 429,22 + R$ 250,79 de 16/07 confirmado pelo
  responsável). Já estava descontado.
- Atenção: Osvaldo recebeu R$ 289,29 de novo em 15/09 por Pix (a aba "agosto" é cópia da de julho); o CPF do Pix
  (***.867.584-**) não é o dele. Decisão do responsável: deixar como está até falarem com ele (saldo R$ 370,20).
- Janela de pedido de saque conferida: as 3 marcas de 5 a 22/11, pagamento de 20 a 25.
- **Próxima:** perguntar ao responsável.

### CP-371 — 2026-11-19 — Simulação do fechamento de 01/12 refeita com os dados de 19/11

- Sem gravar nada (regra de `planReleases`, mínimo de R$ 100 de comissão). **Botanika:** 14 liberam (R$ 17.055,78;
  Victoria R$ 9.279,78). **VermeFree:** 6 liberam (R$ 2.686,25). **Revita:** ninguém chega a R$ 100.
- Perto do mínimo: Lorena Botanika R$ 99,44, Vanessa Stéfani R$ 89,28, Robson VF R$ 93,15, Andreza R$ 87,59.
- Cadastro a acertar antes de 05/12 (mensagem para o grupo): Victoria sem acesso; Elaine Cunto PJ sem CNPJ/Pix/acesso;
  Thays sem acesso e Pix; Flavia Nagliati sem Pix e CNPJ; Vanessa Ludwig sem Pix.
- **Próxima:** perguntar ao responsável.

### CP-370 — 2026-11-19 — "Sem post" sai da fila de ações (D-NOPOSTQUEUE)

- Produção: a fila tinha 76 "sem post" na Botanika e 46 na VermeFree (Instagram da VermeFree nem está ligado; ninguém
  registra post à mão; nenhuma ação da fila foi marcada como feita na Botanika e na VermeFree).
- Decisão do responsável: "Sem post" sai da fila; fica só a lista de Creators → Conteúdo, e ela só aparece com o
  Instagram da marca ligado e sem quem vendeu nos últimos 30 dias. `queue.ts` sem o bloco; `contentBoard` com
  `soldSince`. Teste: `test/integration/posts.test.ts`.
- **Próxima:** perguntar ao responsável.

### CP-369 — 2026-11-19 — Janela de saque estendida até 22/11 na VermeFree e na Revita Derma

- Pedido do responsável: igual à Botanika. Produção (AuditLog `brand.window_extended`): fim do pedido 15 → 22 só em
  novembro (`windowExtensionMonth` 2026-11, fim normal 15; volta sozinho no dia 1). Pagamento continua de 20 a 25.
- Motivo: a comissão atrasada da VermeFree foi liberada em 18/11 e a janela tinha fechado em 15/11.
- Achado: 8 creators da VermeFree com saldo ainda não têm acesso ao portal (Victoria, Thays, Osvaldo, Giovanna,
  Renato, Andreza, Deborah, Orlando); sem convite não conseguem pedir.
- Contratos da VermeFree: nenhum texto publicado em Contratos; 3 aprovadas (Vanessa Ludwig, Jessica de Faria, Paula
  Campozan) esperam. O responsável manda os textos validados.
- **Próxima:** perguntar ao responsável.

### CP-368 — 2026-11-19 — Conexões do banco esgotadas (pré-carregamento) e envios da VermeFree registrados

- Produção, 19/11 14:10: "max client connections reached (200)" em ~21 fichas de creator no mesmo segundo. Causa: o
  `<Link>` pré-carrega a página inteira (sem `loading.js`, a rota dinâmica é renderizada); o ranking de Vendas abria
  ~20 fichas de uma vez. Correção: `prefetch={false}` nos 46 links para `/admin/creators/[id]` (inclui o seletor de mês
  da ficha). Nada muda para quem usa.
- Envios cruzados com as planilhas "Envios de pedidos creators - Botanika" e "Envios - Vermefree": os antigos já
  estavam no sistema como entregues. Registrado em produção (uma transação, AuditLog + nota na ficha): Keizy
  (o envio "Preparando" de 11/10 → enviado, AP604834029BR), Aline Thaisa, Jutieli Marcon e Lorena Caires (envio novo
  com o kit de boas-vindas fechado). Data: 19/11 com nota "data exata desconhecida" (responsável).
- Ficam para Fátima/Vanessa: Anna Luiza Nicácio (planilha "Não" com rastreio), Flávia Macedo de Camargo (não é
  creator), 6 envios da Botanika aprovados em 05/11 que nunca foram ao Olist, 3 travados por Whey sem custo na Shopify
  e o kit de boas-vindas de 13/10 das creators antigas da VermeFree.
- **Próxima:** perguntar ao responsável.

### CP-367 — 2026-11-19 — Início da Gestão com a fila e uma linha de vendas (D-HOMELINE)

- O Início da Gestão fica com "O que fazer hoje" e uma linha: vendas de creators do período, variação, quantas venderam
  e "Ver ranking". Os 4 números saíram (estão em Vendas) e o gráfico de vendas por dia foi para Vendas, embaixo dos
  números. O Início do Pagamento (fila + Caixa das comissões) ficou igual.
- Correção: a tabela escondida do gráfico (para leitor de tela) esticava a página com uma linha por dia (o Início no
  "Ano" tinha ~8.500px de espaço vazio); vale também para o gráfico do portal da creator.
- **Próxima:** perguntar ao responsável.

### CP-366 — 2026-11-19 — Comprovantes da VermeFree conferidos (nada a lançar)

- 7 comprovantes Pix da Sintonia Pharma (Sicredi), todos de 19/10/2026, R$ 3.228,35: pagam exatamente a aba
  "SETEMBRO" da planilha "Pagamentos influencers - Verme Free" (Julia 171,18; Juliana 588,52; Ludimilla 404,89; Renato
  Russi 32,97; Robson 65,93; Giovanna 87,03; Victoria 1.877,83), com valor e destinatário batendo com a chave Pix.
- Já estavam descontados: os saldos de abertura de 18/11 (R$ 5.368,65, D-VFCONFIRM) são as abas de julho
  (R$ 1.953,71) + setembro (R$ 3.414,94). A aba de agosto é cópia da de julho e não entrou.
- Decisões do responsável: nada a mudar. Flavia Nagliati (R$ 153,62) e Thays Vecchi (R$ 32,97) sem comprovante ficam
  descontadas; se reclamarem, ajusta. Julho não tem comprovantes (fica pela planilha). Juliana: julho foi pago inteiro
  (R$ 250,79 em 16/07 + R$ 429,22), o desconto de R$ 680,01 está certo.
- **Próxima:** perguntar ao responsável.

### CP-365 — 2026-11-19 — Redes e origem em tabelas (D-IGSIMPLE)

- Instagram: a parede de cartões virou o ranking em tabela (foto, @, seguidores, crescimento no mês, engajamento, venda
  por mil, último post, cupom nos posts; o título da coluna ordena; clicar abre o painel). Das 3 caixas de cima ficou só
  "Posta sem cupom" (aviso com "Lembrar do cupom"); a lista "Posts que marcaram a marca" saiu (continua no painel).
- Origem: uma linha por canal (inscritas, aprovadas com %, ativas, venderam com %, vendas, dias até a 1ª venda).
- UGC continua igual. No celular, os números vão embaixo do nome. Tutorial ajustado.
- **Próxima:** perguntar ao responsável.

### CP-364 — 2026-11-19 — Cupons mais simples (D-COUPONSIMPLE)

- Opções escolhidas pelo responsável: os cupons a conferir ficam no topo em cartões, só quando existem (sem nada,
  "Todos os cupons conferidos"); embaixo, uma lista só de todos os cupons (tipo, dona, comissão, desconto, pedidos,
  vendas de 30 dias, último uso, selo "parado") com filtro Todos/De creator/Promocionais/Parados. Saíram o anel de
  creators conferidas, o seletor de período e os 5 quadros. `/admin/cupons?q=CODIGO` já abre buscando (link dos pedidos).
- Creators ativas sem cupom de creator saíram de Cupons: aviso em Creators + filtro "Sem cupom"
  (`?filtro=semcupom`); `listCreators` devolve `noCreatorCoupon`. Tutorial de Cupons ajustado.
- Teste: `test/integration/creator-last-order.test.ts`.
- **Próxima:** perguntar ao responsável.

### CP-363 — 2026-11-19 — Produtos mais simples (D-PRODUCTSIMPLE)

- Faixa: Receita, Unidades, Ticket médio e Acabando no estoque (o "Atenção" misturava estoque com produto sem custo; o
  sem custo virou um aviso pequeno em cima do ranking). O lucro do programa saiu daqui (fica em Vendas → Retorno do
  programa) e a lista "Não venderam" saiu.
- Ranking de produtos em tabela com colunas nomeadas (unidades, vs anterior, receita, margem, estoque), como o de
  creators. No painel do produto, as creators que mais venderam vêm primeiro, com foto.
- Celular: nos dois rankings (Vendas e Produtos) os números principais vão embaixo do nome; antes a tabela ficava
  cortada para o lado. Abaixo de telas muito largas, as caixas de Produtos vão para baixo do ranking.
- **Próxima:** perguntar ao responsável.

### CP-362 — 2026-11-19 — Foto da creator no ranking de Vendas

- Pedido do responsável depois do merge do CP-361: a foto de cada creator (`Avatar`, a mesma das outras telas; sem
  foto, as iniciais) ao lado do nome no ranking. Vale para as três marcas (a tela usa a marca escolhida).
- **Próxima:** perguntar ao responsável.

### CP-361 — 2026-11-19 — Vendas abre no ranking de creators (D-SALESRANK)

- Pedido na daily: Vendas, Cupons e Desempenho não ajudavam a decidir. `admin/vendas/page.tsx` novo: números do
  período com a comparação (vendas, comissão, creators vendendo de X ativas e quantas pararam, ticket por pedido),
  ranking de creators (vendas, pedidos, comissão, ticket, variação contra o período anterior, última venda; busca,
  tipo e ordenação) e, embaixo, saúde da base, retorno, movimentos, top produtos e produtos enviados.
- A lista de pedidos virou a aba Pedidos (`/admin/vendas/pedidos`, `orders-page.tsx`); Desempenho virou "Redes e
  origem" (Instagram, UGC, Origem) e `?aba=geral` leva para Vendas; Cupons foi para Configurações.
- `staffDashboard` devolve `ranking` e `stopped`. Testes: `test/integration/dashboard.test.ts`, `test/staff-nav.test.ts`.
- **Próxima:** perguntar ao responsável.

### CP-360 — 2026-11-18 — Navegador oferece salvar a senha (D-SAVEPASSWORD)

- Produção: as sessões não caem (sem prazo no Supabase; as da Fátima renovam há dias em 3 aparelhos); o problema era o
  navegador não perceber o login nem a senha nova.
- `entrar/login/route.ts` (POST, 303), `SignInForm` como formulário comum com `autocomplete=username` e
  `current-password`; `NewPasswordForm` e `AcceptForm` com o e-mail como usuário; cadastro pelo site com
  `autocomplete=username`; a ação `signIn` antiga saiu. Teste: `test/login-route.test.ts`.
- **Próxima:** perguntar ao responsável.

### CP-359 — 2026-11-18 — Ensaio do saque da VermeFree (5/12) e ajustes em produção

- Conferido creator por creator: liberado até outubro R$ 13.475,74 (Victoria R$ 9.267,69; Ludimilla R$ 1.163,65;
  Julia R$ 1.000,94…). Prontas para pedir: Ludimilla, Julia, Flavia Teles, Robson. Faltam login, chave Pix ou CNPJ
  nas outras (lista na conversa, para a Fátima).
- Decisões do responsável (feito em produção, com histórico): Giovanna e Juliana Esposito passam a PF na VermeFree
  (iguais à Botanika); os outros sem CNPJ (Osvaldo, Thays, Flavia Donato, Renato, Orlando) a Fátima pergunta.
  Joingle: julho liberado pela regra da época (influencer sem mínimo, por vendas; `commission.release_manual`),
  para o disponível não ficar −R$ 62,63 (já pago fora do sistema).
- **Próxima:** perguntar ao responsável.

### CP-358 — 2026-11-18 — Código 17.06 e descrição da nota na VermeFree e na Revita (produção)

- Responsável: a VermeFree e a Revita (mesma empresa, Sintonia Pharma) usam os mesmos dados de nota da Botanika:
  código **17.06** e a mesma descrição do serviço. Gravado com `brand.update` no histórico.
- Falta: e-mail do financeiro e conta SICOOB (convênio, agência, conta) da Sintonia Pharma, pedidos ao Guilherme no grupo.
- **Próxima:** perguntar ao responsável.

### CP-357 — 2026-11-18 — Candidatas mais simples (D-CANDSIMPLE)

- `admin/candidatas/table.tsx`: 3 quadros de ação no lugar de 6. `view.tsx`: busca + "Filtros" recolhido (origem virou
  lista de escolha junto com tipo, hunter e ordem).
- Com isso as telas mais usadas foram simplificadas (Pagamentos, portal, ficha, Início, Envios, Candidatas).
- **Falta (D-REVIEW):** OK do responsável nas capturas antes do merge.
- **Próxima:** pausar as mudanças de tela e acompanhar o Pix do dia 20 (remessa e retorno com a Ludimilla).

### CP-356 — 2026-11-18 — Envios mais simples (D-SHIPSIMPLE)

- `admin/envios/page.tsx`: etapa inicial pelo papel; sem a barra "Todos/Entregue/Cancelado"; seletor de período,
  "ver cancelados/entregues" e planilha só em Entregues/Cancelados. `board.tsx`: frase curta no topo, `ShipExtras` com
  os dois avisos de ação; `ShippedProductsCard` novo, usado em Desempenho → Visão geral.
- **Falta (D-REVIEW):** OK do responsável nas capturas antes do merge.
- **Próxima:** perguntar (Candidatas, ou pausar para ouvir a equipe).

### CP-355 — 2026-11-18 — E-mail do financeiro e dados da nota da Botanika corrigidos (produção)

- Achado: `Brand.financeEmail` da Botanika estava `financeiro@botanicabrasil.com` (erro de digitação); as 7 notas
  enviadas de 13 a 18/11 (Ludimilla, Joingle, Clesiane, Ana Luiza, Julia) foram para esse endereço. Corrigido para
  `financeiro@botanikabrasil.com.br` (responsável). As notas continuam no sistema (painel "Ver e aprovar"); não houve
  reenvio (a chave de e-mail fica só no servidor).
- Código do serviço **17.06** e a descrição do serviço gravados como dados oficiais da nota da Botanika (antes só
  sugestão no texto). Tudo com `brand.update` no histórico.
- VermeFree e Revita ainda sem e-mail do financeiro e dados da nota (sem saque antes de 05/12).
- **Próxima:** perguntar ao responsável.

### CP-354 — 2026-11-18 — Início da equipe pelo papel, com "O que fazer hoje" no topo (D-HOMESIMPLE)

- `components/staff/dashboard-view.tsx`: a fila virou o bloco principal ("O que fazer hoje"); `DashboardView` recebe o
  papel (`gestao` quem edita creators; `pagamento` o resto de quem vê dinheiro). Gestão: números do período e gráfico;
  Pagamento: caixa das comissões. `OverviewCards` (saúde, retorno, movimentos, tops) foi para Desempenho → Visão
  geral (`?aba=geral`, só para quem vê dinheiro). O Mês a mês saiu do Início. No computador, o Início caiu de
  ~5.400 px para ~2.000 px (Gestão) e ~1.800 px (Pagamento).
- **Falta (D-REVIEW):** OK do responsável nas capturas antes do merge.
- **Próxima:** perguntar (Envios, Candidatas, ou pausar para ouvir a equipe).

### CP-353 — 2026-11-18 — Ficha da creator mais simples e fim do "números a conferir" (D-CREATORSIMPLE)

- **Achado em produção:** em 18/11 a Fátima mandou 7 convites por link (nenhum "acesso com senha"), e a ficha não
  mostrava em que pé cada uma estava; daí o "acesso liberado" que não era.
- **Ficha** (`creators/[id]/view.tsx`): cartão "Acesso ao portal" no topo do Resumo com a situação (`AccessCard`);
  Resumo com Acesso, Saldo e Cupom; o resto foi para as abas Vendas (gráfico, retorno, comparação, produtos) e
  Cadastro (último envio); Linha do tempo só na aba; observação só na coluna ao lado. No computador, o Resumo caiu de
  ~5.600 px para ~3.400 px.
- **"Números a conferir"** saiu de `creatorFileNeeds`, `creatorPendings`, do selo "conferida pela Ana" e do Início
  da equipe ("A conferir pela Ana"). Testes ajustados (`creator-list`, `creator-pending`, `creator-last-order`).
- **Falta (D-REVIEW):** OK do responsável nas capturas antes do merge.
- **Próxima:** perguntar a próxima área (Envios, Candidatas ou Início da equipe).

### CP-352 — 2026-11-18 — Portal da creator mais simples: Início e Saque (D-PORTALSIMPLE)

- **Pedido do responsável:** seguir simplificando, agora o portal (de onde vêm as dúvidas para a equipe).
- **Início** (`home-view.tsx`, `home-parts.tsx`, `portal/[marca]/page.tsx`): faixa do mês, "Você tem R$ X para
  sacar", cupom e link, um "Próximo passo" por vez. No celular passou de ~6 telas para ~2. Saíram dica do dia,
  conquistas, próximo kit, quadrinhos, movimentações e as perguntas soltas (componentes `TiktokAsk` e `BirthdayAsk`
  removidos: o cartão "Redes e aniversário" do Meu cadastro já faz o mesmo). Nome da mãe foi para Meu cadastro; o
  atalho do post, para Vendas. Os "próximos passos" apontam para Meu cadastro.
- **Instalar app:** cartão pequeno só no primeiro acesso (marca como visto quando aparece); o aviso grande saiu.
- **Saque** (`withdrawal-view.tsx`): topo igual; "Como pedir: 3 passos" e chave Pix logo abaixo; o resto em seções
  fechadas (`Fold`). No celular passou de ~8 telas para ~5 (com tudo fechado, ~3).
- **Falta (D-REVIEW):** OK do responsável nas capturas antes do merge.
- **Próxima:** depois do OK, perguntar a próxima área para simplificar.

### CP-351 — 2026-11-18 — Pagamentos numa fila só, com um botão por creator (D-PAYQUEUE)

- **Pedido do responsável:** parar de empilhar telas e simplificar, começando por Pagamentos.
- `src/lib/payouts/queue.ts` (`buildQueue`, `queueCounts`): junta conferência, pedidos, aprovados e pagos numa fila,
  cada creator numa etapa. `src/app/admin/pagamentos/[tipo]/queue.tsx`: topo com a frase do dia e 5 números que
  filtram; linha com etapa e próxima ação (Conferido / Mandar para o Pedro, Lembrar, Ver e aprovar, Pagar, Ver);
  painel da nota igual ao de antes; remessa e retorno só na etapa Pagar. Endereços antigos (`?aba=`) abrem na etapa
  certa. `board.tsx` e `check-list.tsx` saíram (substituídos pela fila).
- **Relatórios** (`/admin/pagamentos/relatorios`): calendário, Mês a mês CNPJ e CPF, remessas geradas, Saldo de
  abertura e Conferência da planilha (fora de Configurações).
- Testes: `test/pay-queue.test.ts`; menu em `test/staff-nav.test.ts`.
- **Falta (D-REVIEW):** OK do responsável nas capturas antes do merge.
- **Próxima:** depois do OK, simplificar a próxima área (perguntar ao responsável).

### CP-350 — 2026-11-18 — Simulação do fechamento de 01/12 (novembro), sem gravar nada

- A regra do fechamento (`planReleases`, mínimo de R$ 100 de comissão nas 3 marcas) aplicada à comissão lançada até
  18/11. **Botanika:** 14 liberam (R$ 16.665,68; Victoria R$ 9.037,05). **VermeFree:** 6 liberam (R$ 2.534,73).
  **Revita:** ninguém chega a R$ 100. 20 ficam acumulando para o mês seguinte (Lorena Botanika a R$ 0,56 do mínimo).
- **Pontos de atenção:** Elaine Cunto libera R$ 116,13 e está como PJ sem CNPJ, sem chave Pix e sem login; Anna Luiza
  Nicácio (R$ 641,53) e Suzana (R$ 1.599,87) liberam pela primeira vez (conferência em dezembro). Janela da Botanika
  volta sozinha para 5–15 em dezembro (a extensão até 22 vale só em novembro).
- **Achado do dia:** a liberação atrasada (D-LATERELEASE) liberou outubro da VermeFree às 13:40, logo depois da
  confirmação dos cupons, e 12 creators receberam por e-mail "Sua comissão foi liberada… peça do dia 5 ao 15" (certo
  pela regra).
- **Próxima:** perguntar ao responsável.

### CP-349 — 2026-11-18 — Ensaio da remessa SICOOB com os saques reais da Botanika

- Os 4 saques pedidos (Ludimilla, Joingle, Clesiane, Ana Luiza Cassettari) ainda esperam aprovação, então o ensaio foi
  fora de produção: arquivo montado pelo código do sistema (`buildRemessa`) com os dados reais da marca e dos saques.
  `checkRemessa` sem problemas; 6 linhas (só Ludimilla) e 12 (as 4), todas com 240 posições e CRLF.
- Campos conferidos com o guia (D-REMESSA, CP-319): banco 756, layout 087/045, convênio 5732360, agência 04027, conta
  90666987-1, serviço 20, forma 45, câmara 009, "Seu Número" = id do saque, data 20/11, valor, chave Pix CNPJ (tipo 03)
  no segmento B, trailers com quantidade e total certos.
- **Teste combinado:** aprovar só a Ludimilla, gerar a remessa, subir no SICOOB, subir o retorno; depois aprovar as
  outras (a remessa leva todos os aprovados ainda não enviados).
- **Próxima:** acompanhar o teste quando a Ludimilla for aprovada.

### CP-348 — 2026-11-18 — VermeFree calculando comissão (D-VFCONFIRM)

- **Antes:** 40 cupons sem tipo, 31 donas e 45 taxas a confirmar; 11 pedidos atribuídos e 1 comissão lançada.
- **Decisões do responsável:** descontar o já pago pela planilha agora; 10% para todas; cupons de campanha para a
  Fátima; JULIA e DRGIBRAN para a Ana.
- **Feito em produção (uma transação, tudo no histórico):** 13 saldos de abertura negativos pela planilha
  (R$ 5.368,65; `creator.opening_legacy`); 45 taxas de 10% confirmadas; 30 cupons com dona viraram CREATOR com 31
  donas confirmadas; reavaliação da marca na fila.
- **Resultado conferido:** 463 pedidos atribuídos a 18 creators, R$ 22.020,76 de comissão (jun–nov); saldo depois do
  já pago: R$ 16.652,11 (Victoria R$ 10.854,74; Ludimilla R$ 1.542,34; Julia R$ 1.165,26…). A estimativa feita antes
  (10% do subtotal pelo cupom) batia. Parados só os 29 pedidos dos cupons sem tipo e sem dona.
- **Falta:** Fátima (8 cupons de campanha), Ana (JULIA, DRGIBRAN), Guilherme (comprovantes para acertar o já pago).
- **Próxima:** perguntar ao responsável.

### CP-347 — 2026-11-18 — Conferência completa dos produtos liberados (regra dos 45 dias)

- **Pedido do responsável:** conferir a regra "dos 45 dias" que libera produto pelas vendas.
- **Conferido em produção:** os 28 produtos liberados por venda (Botanika e VermeFree) batem com a regra; nenhum a mais,
  nenhum faltando. Botanika: meta de 45 dias só de 27 a 31/10 (Julia, Victoria, Israel); desde novembro, tabela do mês
  (D-TIERKIT), com a data de entrada de cada uma conferida para os 3 primeiros meses (R$ 500). VermeFree: meta de 45/30
  dias (Vanessa Ludwig). 2 envios saíram; 17 produtos esperam a escolha (pausa de 17/11).
- **Decisões do responsável:** a tabela do mês está certa na Botanika; os produtos já liberados ficam valendo; o produto
  dos pedidos de novembro cancelados em 17/11 sem devolução (Julia e Anna Luiza) volta para elas (feito em produção,
  `kit.returned` no histórico; o pedido 7826 da Anna no Olist precisa ser cancelado lá).
- **Corrigido:** a proposta da prospecção Hunter da Botanika ainda prometia "R$ 1.000 nos primeiros 45 dias"; agora fala
  da tabela do mês ("Nos 3 primeiros meses, ao vender R$ 500 no mês, você recebe mais um; depois, quanto mais vende, mais
  produtos ganha (até 4 por mês)"). Teste em `test/prospect.test.ts`.
- **Próxima:** religar os pedidos de produtos da Botanika quando o responsável mandar.

### CP-346 — 2026-11-18 — Varredura dos saques da Botanika e comissão que entra depois do fechamento (D-LATERELEASE)
- Varredura completa desde a 1ª venda (23/06): atribuição refeita nos 4.203 pedidos com cupom (1.641 com dona, todos
  iguais ao gravado); comissão refeita pedido a pedido (R$ 63.302,42, bate centavo por centavo, taxa do contrato);
  os 8 comprovantes do SICOOB batem com os "já pago antes"; ajustes manuais conferidos. Diferenças contra a planilha
  do controle explicadas (pedidos não pagos/cancelados, cupom que não era o primeiro, pedidos fora da planilha).
- Achado: Angela Bruna (R$ 304,75) e Leonardo Simões (R$ 336,48) tinham a comissão de outubro lançada em 17/11
  (taxa confirmada depois do fechamento de 01/11) e só liberariam em 01/12. Conserto: o worker refaz a liberação do
  último mês fechado a cada passada ("month.catch_up"). Em produção, liberados por SQL com AuditLog; os dois sem CNPJ
  passam a receber como pessoa física (mesma decisão de 17/11). Elaine Cunto (novembro) também está sem CNPJ.
- Pendente de confirmação da equipe: o Pix de R$ 512,63 (09/09) da Joingle foi pago para a Alliance.
- Teste em `integration/release.test.ts`.

### CP-345 — 2026-11-17 — Encerrada libera tudo (D-ENDRELEASE)
- Pedido do responsável (Juliana Esposito, encerrada, com R$ 12,47 de setembro presos pelo mínimo de R$ 100):
  creator encerrada (DEACTIVATED) tem toda a comissão liberada até o último mês fechado, sem o mínimo.
- `releasedThroughFor` considera o último mês fechado para quem está encerrada (vale para saldo, nota, portal,
  conferência e pagamentos). O mês corrente continua esperando o fechamento.
- Em produção muda só a Juliana (R$ 180,70 → R$ 193,17; a conferência de R$ 180,70 fica velha e pede conferir de
  novo). O cadastro duplicado LARILESSA (arquivado) fica zerado.
- Teste em `integration/end-release.test.ts`.

### CP-344 — 2026-11-17 — Preparação do Pix de 20/11 da Botanika (produção)
- Pedidos de saque: só Ludimilla (R$ 1.014,21, em análise, conferida) e Joingle (R$ 325,17, aprovada). Prazo até 22/11.
- Sem login (não conseguem pedir): Fernanda, Victoria, Ana Luiza, Nathalia, Ruy, Robson, Giovanna, Ludmilla Rangel,
  Cristiane, Karynne, Anna Machado, Thiago, Barbieri e Larissa: a Fátima cria o acesso pela ficha (D-ACCESSDIRECT).
- Juliana Esposito, Giovanna, Thiago e Barbieri estavam como CNPJ sem CNPJ no cadastro: passam a receber como pessoa
  física (recibo), por SQL com AuditLog (decisão do responsável). Barbieri também não tem CPF: pedir.
- Victoria: o último registro da conferência é "em análise"; com o ajuste (R$ 8.548,52) falta clicar em Conferido.
- Joingle: o saque aprovado em 16/11 era só um teste, com a nota que ela já cancelou (Vanessa). Recusado por SQL
  (motivo: "A nota anexada foi cancelada. Envie uma nota nova de R$ 325,17 e peça o saque de novo."), com AuditLog e
  sem o aviso automático (a Fátima fala com ela). A conferência de R$ 325,17 continua valendo.
- Remessa do SICOOB nunca gerada: testar com a Ludimilla antes (a Joingle refaz o pedido) (decisão do responsável); se o banco aceitar,
  as outras vão na remessa do dia 20.

### CP-343 — 2026-11-17 — Ajustes da conferência: clique duplo e "sem chave Pix" (D-PAYCHECK)
- "Conferido" (e "Mandar para o Pedro") não grava de novo quando o último registro da creator no mês já é o mesmo
  (status e valor): o clique duplo da Fátima tinha gravado Ruy, Raquel, Israel e Clesiane duas vezes (sem efeito,
  vale o último). O botão também trava enquanto envia.
- Lista "0. Conferir": aviso "sem chave Pix" na creator sem chave cadastrada (ela informa no pedido de saque, que não
  sai sem a chave).
- Guia de pagamento das creators refeito (PDF, fora do repositório) com o fluxo atual do portal.
- Teste em `integration/payout-check.test.ts`.

### CP-342 — 2026-11-17 — Conferência real dos saques da Botanika e pausa ligada (produção)
- Pausa dos pedidos de produtos ligada na Botanika por SQL, com AuditLog (D-PRODUCTPAUSE): 1 pedido esperando
  aprovação fica parado; 74 kits pendentes ficam guardados.
- Conferência (D-PAYCHECK) nos dados reais, comissão de outubro: 26 creators com valor a receber (R$ 17.321,45).
  Batem só com outubro: Israel, Nathalia, Naiana, Lorena e Cristiane. As outras têm comissão de meses anteriores que
  acumulou até o mínimo; a Fátima conferiu na planilha de controle (jul–set) que nada foi pago por fora para 14 delas
  e para a Julia (os R$ 3.547,32 já descontados).
- Em aberto (perguntas ao responsável e à equipe): Victoria (Pix de 16/09 de R$ 17.456,00, R$ 1.985,85 acima da
  planilha: perguntar ao Guilherme); Joingle (R$ 59,30 de diferença por mês contra a planilha); Juliana Esposito
  (5 pedidos de julho, R$ 180,70) e Barbieri (R$ 100,68): pagar depois do encerramento?; pedido #2438 (FESTEVES,
  JULIACOLARES, LARILESSA) está com a Fernanda pela regra do primeiro cupom, a planilha dá à Larissa; Clesiane
  cancela e pede de novo o valor total (R$ 509,20).
- Decisões do responsável (17/11): Juliana Esposito e Barbieri recebem a comissão das vendas de antes do encerramento
  (Juliana marcada como desligada por SQL, com AuditLog; o portal continua deixando pedir o saque); o pedido #2438 fica
  com a Fernanda (regra do primeiro cupom). Joingle conferida pedido a pedido: julho, a planilha deixou de fora o
  #1709 (BOTANIKA antes de JOINGLE; PROMO não leva, então é dela, R$ 91,04); setembro, o Pix de R$ 844,57 foi R$ 150,34
  acima das vendas de setembro dela. Saldo R$ 50,29 + outubro R$ 274,88 = R$ 325,17 está certo.
- Victoria (decisão da Vanessa, confirmada pelo responsável, 17/11): o pago a mais de jun–set (R$ 2.267,57) não é
  descontado. Ajuste + R$ 2.267,57 no extrato por SQL (super admin, com AuditLog; chave
  `victoria:perdao-jun-set:2026-11`). Disponível = R$ 8.548,52 (a comissão de outubro). Não perguntar ao Guilherme:
  pedido da Vanessa (tudo passa pelo grupo antes).
- Guia de pagamento das creators (PDF da equipe) conferido: ajustar valor da nota (aba Saque), nome da tela (Saque),
  status "Pago", % do contrato, prazo de novembro até o dia 22, recibo para quem é pessoa física.

### CP-341 — 2026-11-17 — Seletor de tempo em Desempenho e Cupons (D-PERIODPICK)
- Desempenho: o seletor fica na faixa; as vendas de cada creator nas abas Instagram (venda por mil), UGC e Origem são
  as do período, e na Origem as inscrições e aprovações contam pelo período (ativas é hoje). Os números do Instagram
  (seguidores, engajamento) e o ciclo de vídeos da UGC continuam como estão hoje.
- Cupons: a coluna "30 dias" vira as vendas do cupom no período (e o total "De creator"); as pendências (tipo, dona,
  taxa) aparecem todas, de qualquer data.
- Com isto o seletor está em todas as telas da equipe pedidas (Início, Vendas, Produtos, Pagamentos, Creators, ficha,
  Envios, Desempenho e Cupons).
- `monthSalesByCreator(..., range)`, `originSummary(..., range)`, `couponBoard(..., range)`. Testes em
  `integration/coupon-board.test.ts`, `perf-board.test.ts` e `origin.test.ts`.

### CP-340 — 2026-11-17 — Seletor de tempo em Creators e Envios (D-PERIODPICK)
- Creators: o seletor fica na faixa; a coluna "30 dias" vira "Vendas" do período (com a seta contra o período
  anterior do mesmo tamanho), entra "Comissão" do período, a ordenação "Vendas no período" e o total no topo (vendas e
  comissão). Os quadros "Vendendo" e "Pararam" continuam nos últimos 30 dias (como ela está hoje). Painel lateral igual.
- Envios: Aguardando aprovação, Preparando e A caminho mostram tudo o que está aberto; Entregues (pela entrega),
  Cancelados (pelo cancelamento) e Todos (pela data do pedido) seguem o período, como o quadro "Entregues", "Produtos
  enviados" e a planilha.
- `listCreators(..., period)`, `staffShipments({ range })`, `shipmentBoard(..., period)`. Testes em
  `integration/creator-list.test.ts` e `integration/shipments.test.ts`.
- Próximo: seletor em Desempenho e Cupons.

### CP-339 — 2026-11-17 — Conferência dos saques antes de liberar (D-PAYCHECK)
- Pedido da Vanessa (passo 1): antes de liberar o saque, conferir se vendas do mês × % de comissão dá o valor no
  Creator Club (o caso dos R$ 5.700). Respostas do responsável: etapa nova em Pagamentos, bate com diferença de até
  R$ 1,00, botão + mensagem + trava, e "Mandar para o Pedro" quando não bate.
- Pagamentos CNPJ e CPF: etapa "0. Conferir" (abre nela enquanto houver o que conferir). Cada creator com valor a
  receber do último mês fechado (pediu ou não): vendas, %, esperado, valor no Creator Club, "Bate"/"Não bate" com os
  motivos (comissão de outro mês, ajustes, estornos, comissão do mês diferente de vendas × %).
- "Conferido" grava quem, quando e o valor; para quem ainda não pediu, abre a mensagem da Vanessa (WhatsApp, valor
  exato da nota). "Mandar para o Pedro" marca "em análise" e copia o texto para o grupo. Valor que muda depois da
  conferência pede conferir de novo.
- Trava: aprovar o saque exige o último registro da creator no mês "conferido", com o mesmo valor (todas as marcas).
- Tabela `PayoutCheck` (só inserção, RLS, `PayoutCheck_valid`, `PayoutCheck_insert_only`), migração
  `20261209090000_payout_check`, `src/lib/payouts/check.ts`. Testes em `integration/payout-check.test.ts` e
  `pay-flow.test.ts`.
- Próximo: seletor de tempo em Creators e Envios; depois Desempenho e Cupons.

### CP-338 — 2026-11-17 — Pausa dos pedidos de produtos por marca (D-PRODUCTPAUSE)
- Pedido da Vanessa (passo 2, grupo IA & Tecnologia): bloquear os pedidos de produtos das creators da Botanika até
  organizar os saques (aprovar já manda para o Envio e o Olist). Respostas do responsável: chave por marca (só
  Botanika agora), trava pedir e aprovar, kits automáticos param, vale para todas as creators da marca.
- Configurações › Marcas › "Pedidos de produtos": Pausar / Voltar (Gestão da marca ou super admin, com histórico).
  Pausada: a creator não escolhe kit nem compra com o saldo (portal mostra "Pedidos pausados"), aprovar trava (recusar
  continua), os kits mensal, da meta e da faixa não são concedidos, Ações não cobra kit parado e Envios mostra o aviso
  (sem os avisos de kit). O kit de boas-vindas da aprovação continua registrado e espera a volta.
- Ao voltar, o worker concede o que as vendas do mês corrente e do anterior alcançaram na faixa (como hoje).
- Migração `20261208090000_product_requests_pause` (`Brand.productRequestsPausedAt`). `src/lib/shipments/pause.ts`.
  Teste em `integration/product-pause.test.ts`.
- Falta (produção): ligar a pausa na Botanika depois do deploy (Configurações › Marcas › Pedidos de produtos).
- Próximo: passo 1 da Vanessa (conferência dos saques: vendas de outubro × % = valor no Creator Club); depois o
  seletor de tempo em Creators e Envios.

### CP-337 — 2026-11-17 — Vendas por creator e seletor de tempo na ficha (D-PERIODPICK)
- Pedido do responsável: escolher a creator em Vendas e ver as vendas dela no período; a ficha não tinha o seletor.
- Vendas: campo "Creator" (digita o nome e escolhe; × tira o filtro). A lista, os quadros e o CSV ficam só com ela, e
  em cima entra o resumo do período: vendido, pedidos pagos, comissão e ticket médio (pagos pela data do pagamento,
  a regra da comissão). No pedido aberto, "Ver só as vendas dela".
- Ficha: o seletor fica na faixa do topo; "Vendas · <período>" (com a comissão), Retorno, Comparada às outras e O que ela
  mais vende passam a usar o período; o gráfico mostra os 12 meses até o fim dele. Aba nova "Vendas" com os pedidos
  dela no período (até 50, o resto em "Abrir em Vendas").
- `creatorPeriodSales` (`src/lib/sales/creator-period.ts`), filtro `creatorId` em `listSales`, `CreatorPicker`,
  `periodPhrase`. Testes em `period-pick.test.ts` e `integration/creator-period.test.ts`.
- Próximo (mesmo pedido): seletor na lista de Creators e em Envios; depois Desempenho e Cupons.

### CP-336 — 2026-11-17 — Seletor de tempo, parte 2: Pagamentos pela data do Pix + quadro "Mês a mês" (D-PERIODPICK)
- Pagamentos CNPJ e CPF: o seletor substitui o "Mês da comissão". "NF para aprovar" e "Saques a realizar" mostram tudo
  o que está em aberto, de qualquer mês (cada linha diz de qual mês é a comissão); "Saques realizados" mostra os Pix que
  saíram no período, com os de antes do Creator Club. A planilha segue a aba e o período.
- Quadro "Mês a mês" (12 meses até o mês escolhido; com "Ano", os meses do ano): vendido, comissão gerada, liberada,
  paga (Pix do mês) e a pagar. Em Pagamentos, só o tipo da tela; no Início da marca, CNPJ e CPF juntos. Clicar no mês
  leva o seletor para ele. "A pagar" espalha o que cada creator ainda tem a receber pelos meses liberados, do mais novo
  para o mais antigo (o total bate com o saldo a receber).
- `payMonthBoard` (período em vez de mês), `payMonthly`/`monthlyRange`/`spreadOwed` (`src/lib/payouts/monthly.ts`),
  `MonthlyBoard`. Testes em `pay-monthly.test.ts`, `month-totals.test.ts` e `integration/pay-flow.test.ts`.
- Próximo (mesmo pedido): seletor em Creators e Envios; depois Desempenho e Cupons.

### CP-335 — 2026-11-17 — Seletor de tempo, parte 1: Início, Vendas e Produtos (D-PERIODPICK)
- Pedido do responsável: os números estavam difíceis de ver por data. Um seletor só para todas as telas da equipe:
  ‹ mês › (anda mês a mês, nunca passa do mês atual), "30 dias", "Ano" e o calendário de/até. Sem escolha, abre no mês
  corrente. A escolha fica guardada (cookie `cc_period`) e vale nas outras abas até mudar; o link com `?p=` manda.
- Ligado no Início da marca, no Início da Alliance, em Vendas e em Vendas › Produtos (substitui os botões de período
  antigos; os links antigos `periodo`/`de`/`ate` continuam valendo). O MCP mantém 30 dias como padrão.
- `pickPeriod`/`stepMonth`/`rangeKey` (`src/domain/period-pick.ts`), `staffPeriod` (`src/lib/staff/period.ts`),
  `PeriodPicker` (`src/components/staff/period-picker.tsx`). Testes em `period-pick.test.ts`, `staff-sales.test.ts` e
  `integration/dashboard.test.ts`.
- Próximo (mesmo pedido): Pagamentos pela data do Pix + quadro "Mês a mês"; depois Creators e Envios; depois
  Desempenho e Cupons.

### CP-334 — 2026-11-17 — Acesso direto com senha provisória para quem nunca entrou (D-ACCESSDIRECT)
- Pedido da Fátima e do responsável: a ficha só tinha "Acesso ao portal" (senha provisória, corrigir e-mail, link de
  nova senha) para quem já tinha login; as creators importadas do app antigo só tinham o convite por link. Agora, na
  aba Cadastro da ficha, quem nunca entrou tem "Criar acesso com senha provisória": cria o login com o e-mail do
  cadastro (já confirmado), mostra a senha uma vez com a mensagem pronta para o WhatsApp, e no primeiro acesso o
  portal pede a senha dela. E-mail errado se corrige em Contato antes. Mesma regra D-SHAREDACCOUNT (só quem edita em
  todas as marcas dela). Vale para as 3 marcas. O convite por link continua.
- `createCreatorLogin` (`src/lib/auth/access.ts`), `createLoginAction`, `NewAccessBox`. Teste em
  `shared-account.test.ts`.

### CP-333 — 2026-11-17 — Preparação do pagamento de 20/11 (Botanika, dados de produção)
- Saques abertos: Ludimilla R$ 1.014,21 e Clesiane R$ 194,78 (nota conferida pelo sistema, falta aprovar); Joingle
  R$ 325,17 aprovada com nota "conferir à mão". A conferência com o Guilherme (CP-330) liberou as que estavam seguradas.
- Risco achado: 16 creators com saldo nunca receberam convite do portal (Victoria cerca de R$ 6,3 mil, Fernanda cerca
  de R$ 2 mil e outras); sem login não pedem o saque (janela até 22/11). A Ana convida em Creators → marcar →
  "Convidar para o portal".
- Karynne e Anna Machado passaram a receber como pessoa física (recibo; sem CNPJ, pessoa física pelo controle do
  Guilherme), por SQL com AuditLog, decisão do responsável. Thiago e Barbieri (desligados, com saldo) podem pedir o
  saque (decisão do responsável): convite pela ficha (o convite em massa pula desligadas).
- Sem Pix: Giovanna e Lorena (o portal pede no pedido); Juliana Rosa sem CPF, CNPJ e Pix.

### CP-332 — 2026-11-17 — Loja escondida para quem é só UGC (D-UGCPORTAL)
- Decisão do responsável: creator só de UGC não tem a aba Loja (menu, página e compra recusados), como já não tinha
  Saque. Teste em `shop.test.ts`.

### CP-331 — 2026-11-17 — Auditoria das telas, lote 3 (baixos)
- Convite aberto: mensagem neutra quando o e-mail já tem conta (não revela).
- Claude (OAuth): erro na tela de permitir volta com o motivo em vez de erro 500; cadastro de app limitado a 100 por
  hora; a tela mostra o endereço de retorno junto do nome.
- Saque no portal: a cópia "conferida" da nota é gravada só depois das travas e nunca sobrescrita.
- Saque no portal: "motivos de recusa comuns" só com 3 creators diferentes ou mais e sem números (CPF/CNPJ de alguém).
- Portal: marca arquivada some; dias de post no gráfico de Vendas e o passo "primeiro post" contam só posts que marcaram
  a marca (`InstagramTag`), não os de outra marca dela.
- Cadastro do site: só CNPJ válido vai à consulta da Receita.
- Convite em massa ignora arquivadas e desligadas; "Minhas indicações" mostra só a marca do topo; Candidatas perdeu o
  filtro "Quer <marca>"; exemplo da tela do Claude sem nome de marca.
- Campanha: "quanto falta para passar quem está acima" arredondado para cima de 10 em 10 reais ("cerca de").
- Teste instável `coupon-board.test.ts`: o código de cupom do teste às vezes ficava com menos de 3 letras; corrigido.
- Pendentes com o responsável: creator só de UGC com a Loja; senha própria para a planilha Central.

### CP-330 — 2026-11-17 — Controle do Guilherme (Botanika jun–set) conferido (dados de produção)
- O controle de pagamento e situação das influencers da Botanika (Guilherme, 17/11) foi cruzado com o sistema:
  todos os Pix que ele marca como pagos já estavam descontados (LegacyPayout + abertura), valor por valor; outubro
  não foi pago (confirmado pela Vanessa: o pagamento passa a ser pelo Creator Club).
- Victoria: o Pix de 16/09 (R$ 17.456,00) é R$ 1.985,85 maior que a soma de jul + ago do controle (R$ 15.470,15).
  Decisão do responsável: continua descontado o valor do Pix (o que ela recebeu); a pergunta vai ao Guilherme.
- Comissão por mês: a maioria bate ao centavo. As diferenças vêm do controle feito à mão (conta pedidos feitos no mês
  não pagos ou cancelados, pedidos com mais de um cupom e pedidos pagos que ficaram de fora). Planilha pedido a pedido
  para o Guilherme (fora do repositório: nomes e pedidos).
- Larissa Lessa tinha um segundo cadastro "LARILESSA" (criado pelo cupom da Shopify) com R$ 59,47 de outubro: por SQL
  com AuditLog, a comissão passou para ela (dois ajustes, saída e entrada), o cupom LARILESSA passou a ser dela e o
  duplicado foi arquivado.
- VermeFree: comprovantes ainda pendentes com o Guilherme.

### CP-329 — 2026-11-17 — A creator muda os próprios dados no "Meu cadastro" (D-SELFEDIT)
- Pedido do responsável: os pedidos de correção (D-DATAFIX) chegavam demais à gestora. Agora, no "Meu cadastro" do
  portal, ela toca em Alterar e salva na hora: nome completo, celular, e-mail (troca também o login, já confirmado),
  CPF e CNPJ. Sem aprovação e sem trava de saque ("salvou, está feito"); só confere se o dado é válido (dígitos do
  CPF/CNPJ, formato do e-mail, celular com DDD) e se não é de outra pessoa. Vale para todas as marcas dela.
- A equipe vê na linha do tempo da ficha: "Mudou o CNPJ pelo portal", com antes → depois (CPF/CNPJ mascarados para
  quem não vê dado fiscal). Nada vai para a fila de Ações. O pedido à equipe ficou só para "outro dado".
- `updateMyPersonal` (`src/lib/portal/profile.ts`), `savePersonalAction`, `PersonalCard`; histórico em
  `creatorTimeline`. Teste em `portal-profile.test.ts` (com CNPJ gerado na hora: o banco de teste é compartilhado,
  o que também pode explicar a falha solta do `coupon-board.test.ts`).

### CP-328 — 2026-11-17 — Auditoria das telas, lote 2 (médios)
- Papéis diferentes em cada marca: o menu usa o papel da marca do topo; Candidatas, Envios, Desempenho e Abertura
  conferem a permissão na marca do topo (antes davam erro 500); o Início da Alliance mostra vendas do mês só para quem
  vê dinheiro naquela marca.
- Envio: vê a aba Ações (tarefas de envio parado, D-ACTIONS) e corrige o endereço no próprio cartão do envio
  (aguardando ou preparando; D-ADDRSTAFF); "Abrir a ficha" só para quem vê creators.
- Saque sem liberação mensal (só prêmio ou ajuste) conta no último mês fechado e aparece em Pagamentos.
- Pagamentos: vendas e comissão do mês somam uma vez por creator nos totais e na planilha (`monthTotals`).
- Portal, Vendas: pedido cancelado ou não pago aparece na lista mas não conta em pedidos, ticket e dias (regra do Início).
- Loja: saldo em conferência (saque não liberado, D-WDLOCK) não compra.
- Vendas da equipe: a soma "em produtos dos pagos (a base da comissão)" só soma pedidos pagos.
- Fica para depois, com o responsável: senha própria para a planilha Central (separada da dos formulários).
- Observação: `coupon-board.test.ts` falhou uma vez na bateria completa e passou sozinho e na repetição (instável; a
  investigar no lote 3).
- Testes: `month-totals.test.ts` (novo), `portal.test.ts`, `shop.test.ts`, `sales.test.ts`, `remessa.test.ts`,
  `staff-nav.test.ts`.

### CP-327 — 2026-11-17 — Auditoria das telas, lote 1 (altos e conta compartilhada)
- Auditoria das telas pedida pelo responsável: 4 leituras do código em paralelo (portal, dinheiro, operação,
  configuração e endpoints) e varredura no navegador (8 papéis e 3 tipos de creator, 373 telas em 2 marcas, banco
  local). Varredura: nenhum erro 500, nenhum CPF/Pix/endereço para papel errado, outra marca bloqueada. Relatório:
  https://claude.ai/artifact/AhLwM8jSXYhzaaXujpowci (25 achados: 3 altos, 9 médios, 13 baixos).
- Corrigido neste lote:
  - Equipe removida (D-STAFFREMOVE): remover apaga os papéis (ficam no histórico); aceitar convite depois de removido
    dá só o papel do convite (antes voltavam todos, até super admin).
  - Cadastro do site (D-SIGNUPJOIN): conta que já tem login só vira candidata de outra marca com a senha do login.
  - Cancelar envio aprovado (D-SHIPCANCEL): o valor de compra com saldo volta ao extrato (ajuste novo); o kit só volta
    quando a equipe marca "Devolver o kit para ela escolher de novo" (desmarcado: a equipe costuma refazer à mão).
  - Conta em mais de uma marca (D-SHAREDACCOUNT): Pix, contato, perfil, endereço, senha provisória e link de senha só
    por quem pode em todas as marcas dela; senão, super admin (`src/lib/creators/shared-account.ts`).
- Produção (SQL com AuditLog): dos 6 kits presos em envios cancelados, Naiana e Erika (Revita, boas-vindas, sem envio
  depois) voltaram a PENDING; Cheila, Maria Nazaré, Cristina (envio refeito à mão) e Julia (outro kit em preparo)
  ficaram como usados, com registro.
- Testes: `team.test.ts`, `signup.test.ts`, `shop.test.ts`, `shared-account.test.ts` (novo).
- Próximo: lote 2 (médios) e lote 3 (baixos) da auditoria; pendentes com o responsável: UGC com Loja e senha
  própria para a planilha Central.

### CP-326 — 2026-11-17 — Ensaio geral do dia de pagamento e correções (D-REMESSAFILE, D-BANKREJECT, D-BANKDATE)
- Ensaio pedido pelo responsável: ciclo inteiro numa cópia local (calendário da Botanika de novembro, 6 creators
  fictícias, 4 CNPJ e 2 CPF), clicado nas telas com cada papel: pedido com nota no portal → aprovação da Gestão →
  remessa SICOOB → retorno → realizados. Página com o passo a passo do Financeiro e os achados:
  https://claude.ai/artifact/EfkfLoZQzRRmMh1di1jydK. As 8 travas testadas seguraram.
- **Grave, corrigido:** o arquivo da remessa nunca baixava. Depois de gerar, a página recarrega com 0 saques e o
  quadro da remessa saía da tela antes de entregar o arquivo. Agora o quadro fica sempre montado, o download espera
  para soltar o link, e há **"Remessas geradas" com "Baixar de novo"** (`remessaFile`): remonta o arquivo com os
  mesmos dados e só entrega se a assinatura (sha256) bater com a da geração; se algo mudou, explica e não entrega.
  Ordem dos saques no arquivo fixada (aprovação, depois id) para a remontagem sair idêntica.
- **Grave, corrigido:** Pix devolvido pelo banco travava a troca da chave (creator e equipe). Agora troca quando o
  saque foi devolvido e já saiu da remessa; a linha e o painel do Pagamento mostram "Banco recusou: motivo" (e se a
  chave já foi trocada), o "Meus saques" da creator mostra o aviso, e a remessa seguinte avisa (sem impedir) quando a
  chave não mudou desde a devolução.
- Data do pagamento pelo retorno é a do banco (meio-dia de Brasília do dia pago; nunca no futuro), no saque e no
  extrato. O quadro da remessa diz quantos são CNPJ e CPF. O portal não mostra mais "nota de R$ 0,00".
- Produção: o cadastro duplicado da Suzana (INFLUENCER, sem cupom, pedidos ou extrato) foi arquivado por SQL com
  AuditLog (DEACTIVATED + archivedAt), a pedido do responsável; o válido é o de prescritora (cupom SUZANA).
- Testes: `test/integration/remessa.test.ts` (baixar de novo, troca da chave após devolução, aviso, data do banco).

### CP-325 — 2026-11-17 — Taxas de Suzana, Leonardo e Angela e cupom desde a aprovação (dados de produção)
- Decisões do responsável (achados da auditoria): 15% desde o início para as três; vendas antes do cadastro do cupom
  contam. Feito por SQL com AuditLog: `CommissionPolicy` 15% confirmada desde 16/10 (Suzana, cupom SUZANA; Leonardo;
  Angela) e `CouponAssignment.validFrom` de ANGELABRUNA e SUZANA de 29/10 para 16/10; reavaliação da Botanika
  (`attribution.recheck`) atribuiu os 7 pedidos de outubro, congelou a taxa e lançou a comissão:
  Angela R$ 319,84 (out 304,75 + nov 15,09), Leonardo R$ 1.128,75 (out 336,48 + nov 792,27), Suzana R$ 1.599,87
  (out 49,88 + nov 1.549,99). Os 2 pedidos expirados da Suzana ficam sem comissão (regra). Outubro delas libera no
  fechamento de 01/12, junto com novembro (não havia comissão no fechamento de 01/11).
- Suzana tem um segundo cadastro (INFLUENCER, sem cupom e sem pedidos): só registro, nada mudou.

### CP-324 — 2026-11-16 — Comissão da Revita sobre o valor com imposto incluso (D-REVITATAX)
- Achado da auditoria: a loja da Revita manda todos os pedidos com `taxesIncluded = true`, e a regra D-TAX bloqueava a
  comissão (5 pedidos de novembro, cerca de R$ 137,60). Resposta do responsável: comissão sobre o valor dos produtos
  como vem da loja. Migração `20261207090000_revita_tax`: `Brand.commissionOnTaxIncluded` (verdadeiro só na Revita,
  com histórico); `postCommission` respeita. Os pedidos parados entram sozinhos na próxima reconciliação (rede de
  segurança `sweepUnpostedCommissions`). Botanika e VermeFree seguem bloqueando imposto incluso.
- Teste: `test/integration/ledger.test.ts`.

### CP-323 — 2026-11-16 — Trava contra pagamento em dobro (D-NODOUBLEPAY), achados da auditoria
- Auditoria de dinheiro (4 agentes, só leitura; relatório publicado para o responsável): conta e saldo corretos; três
  caminhos de o banco pagar o mesmo saque duas vezes, agora travados no código:
  1. **Recusar** saque que está numa remessa do SICOOB: bloqueado (só depois que o retorno do banco recusar).
  2. **Pagar à mão** (um ou em lote, "Pagamento feito", planilha do lote) saque que está na remessa: bloqueado; quem
     paga é o retorno (`payWithdrawal(..., { viaBank: true })`). Em Pagamentos CNPJ/CPF esses saques não são
     selecionáveis e o painel explica.
  3. **Tirar da remessa**: só com confirmação de que o arquivo não foi enviado (ou que o banco não vai pagar) e nunca
     com o banco agendado/pendente.
  - Retorno: "pago" pelo banco de um saque que saiu da remessa vira **alerta** na prévia (nada é aplicado).
  - Gerar remessa: se um saque mudar de situação no meio, nada é gerado.
- Nota fiscal: depois do pedido, o link de envio é negado; a equipe abre a **cópia conferida** que só o servidor grava
  (`nfFinalPath`), não o arquivo do envio.
- Testes: `test/integration/remessa.test.ts` (novos casos), `withdrawal-request`, `withdrawal-pdf`.

### CP-322 — 2026-11-16 — Calendário de pagamentos: telas (D-CALENDAR, parte 2)
- Peça `src/components/ui/pay-calendar.tsx`: o mês com o fechamento (dia 1), o pedido de saque, a extensão do mês e o
  pagamento, "hoje" marcado, "Hoje: …/Depois: …" e a legenda (texto da equipe ou da creator).
- Configurações → Marcas → **Calendário de pagamentos** (só super admin): prévia do mês ao digitar, as conferências
  antes de salvar (dias 1 a 28, pagamento depois do pedido), confirmação, e "Só este mês": estender o pedido até o dia
  X ou voltar ao normal agora (volta sozinho no dia 1).
- Pagamentos CNPJ/CPF: "Calendário do mês" (aberto perto dos prazos; "Mudar datas" para o super admin).
- Portal → Saque: "Seu calendário do mês" (enviar a nota, você recebe, libera a comissão) e o aviso quando o prazo do
  mês foi estendido.

### CP-321 — 2026-11-16 — Calendário de pagamentos: base (D-CALENDAR, parte 1)
- Resposta do responsável: datas da marca e janela estendida mudadas só pelo super admin, com histórico.
- Migração `20261206090000_payout_calendar`: `Brand.windowExtensionMonth/windowNormalEndDay` (trava
  `Brand_window_extension_valid`); a reabertura da Botanika até o dia 22 em novembro vira extensão do mês e **volta
  sozinha ao dia 15 em 01/12** (substitui a conferência manual de 23/11).
- `src/domain/payout-calendar.ts` (conferências: dias 1 a 28, pedido antes do pagamento, extensão depois do fim normal
  e antes do fim do pagamento; marcos do mês; "o que acontece hoje") e `src/lib/brands/calendar.ts` (`updateCalendar`,
  `extendWindow`, `cancelExtension`, `revertWindowExtensions` no worker, antes do fechamento).
- **Próxima (parte 2):** telas: seção "Calendário de pagamentos" em Marcas, faixa do mês em Pagamentos e as datas da
  creator no portal. Em aberto: conferência planilha do Guilherme × sistema (diferenças na virada ago/set) e o saque
  da Joingle (não pagar até fechar).
- Testes: `test/payout-calendar.test.ts`, `test/integration/payout-calendar.test.ts`.

### CP-320 — 2026-11-16 — VermeFree com as regras da Botanika e da Revita (D-VFRULES)
- Resposta do responsável ("contrato novo para todas, como na Revita"): migração `20261205090000_vermefree_rules`. A
  VermeFree libera com **R$ 100 de comissão** acumulada (influencer e prescritor; versões de contrato com comissão
  também), saque pedido **do dia 5 ao 15** e pagamento **do dia 20 ao 25**. Antes: R$ 300 em vendas, pedido do dia 1 ao
  15, pagamento até o dia 15. Vale no fechamento de 01/12. Kits não mudam. Antes e depois no histórico (AuditLog).

### CP-319 — 2026-11-16 — Arquivos do banco e da Alelo conferidos com os modelos do Guilherme (D-REMESSA, D-ALELOCARD)
- O responsável reenviou os arquivos do grupo (modelo CNAB 240 do SICOOB, guia atualizado e planilha da Alelo).
- Remessa SICOOB conferida campo a campo: o modelo é de TED para conta (câmara 018, forma 41); a nossa é Pix por chave
  (câmara 009, forma 45, G100 no segmento B), como o guia manda. Dois ajustes pela versão 3.4 do guia: a chave Pix
  CPF/CNPJ também vai na Informação 12 do segmento B; "forma de pagamento" do header do lote = 01 (débito em conta),
  como no modelo. Só a Botanika tem convênio, agência e conta cadastrados (VermeFree e Revita ainda não).
- Planilha de pedido de cartão Alelo igual ao modelo (11 colunas, aba, data DD/MM/AAAA); nomes agora sem caracteres
  especiais (e o nome da mãe sem números), como a Alelo pede. O arquivo de **crédito** da Alelo ainda não veio.
- Testes: `test/cnab240.test.ts`.

### CP-318 — 2026-11-16 — Pagamentos CNPJ e CPF pelo mês da comissão (D-PAYFLOW) e valor da nota no portal (D-NFAMOUNT)
- Pedido do responsável (fluxo desenhado por ele): a tela de pagamentos não deixava claro quem foi pago, quando e quanto.
- Menu Pagamentos → **Pagamentos CNPJ** e **Pagamentos CPF** (`/admin/pagamentos/[tipo]`, `src/lib/payouts/month-board.ts`),
  cada um com o **mês da comissão** e 3 abas: 1) NF (ou recibo) para aprovar, com o bloco "Ainda não enviaram" e o
  lembrete; 2) Saques a realizar, com seleção (uma ou todas), exportar planilha, remessa SICOOB e **Pagamento feito**
  (sai do saldo e avisa a creator); 3) Saques realizados (data, quem pagou, ID do Pix e os Pix de antes do Creator Club
  pelo mês do Pix). Colunas: nome completo, valor vendido, % de comissão, comissão do mês e valor da nota; quando a nota
  difere da comissão do mês, a linha diz por quê (outros meses, já pago antes, ajustes) e o que não fecha aparece em
  vermelho ("diferença sem explicação"). Total no fim e planilha da aba.
- O pedido de saque grava `referenceMonth` (último mês liberado) e `breakdown` (a conta da nota, `nfSnapshot`); os
  pedidos antigos ganham o mês de referência na migração (mês anterior ao pedido, fuso de São Paulo). Trava
  `Withdrawal_reference_month`.
- Saques, Pagos (CP-317) viraram redirecionamentos; Saldo de abertura e Conferência da planilha foram para Configurações.
- Portal, aba Saque: o número do topo virou "Valor da sua nota deste mês" (ou "previsto da próxima"), com Copiar valor;
  o cartão "De onde vem o valor da sua nota" mostra a comissão liberada mês a mês, o já pago (com os Pix), saques e
  ajustes, e o que fica para a próxima nota (`nfBreakdown`, `src/domain/nf-amount.ts`). O passo 1 cita o valor.
- Conferência de produção: os 8 Pix dos comprovantes (reenviados) batem com os abatimentos; valores da nota hoje:
  Victoria R$ 6.280,95, Julia R$ 2.183,70, Fernanda R$ 2.041,85, Joingle R$ 325,17 (pedido aberto). Erro meu de fuso
  numa consulta manual (não no app) corrigido na resposta.
- Testes: `test/nf-amount.test.ts`, `test/integration/pay-flow.test.ts`.

### CP-317 — 2026-11-16 — Saques separados em CNPJ e CPF e aba "Pagos" por mês (D-PAYKIND, D-PAIDLIST)
- Pedido do responsável: separar na fila os saques de CNPJ e de CPF e conseguir filtrar o que já foi pago, quando e por quem.
- Saques: a fila mostra dois blocos, "CNPJ · nota fiscal" e "CPF · recibo", com quantidade e total; o painel segue a ordem.
- Nova aba Pagamentos → **Pagos** (`/admin/saques/pagos`, `src/lib/withdrawals/paid.ts`): mês do pagamento (fuso da marca),
  quadros Pago no mês / CNPJ / CPF, busca, blocos CNPJ e CPF, cada linha com pago em, pedido em, quem pagou, ID do Pix,
  CPF/CNPJ (só com `personal.fiscal`), nota ou recibo; planilha do mês. O quadro "Pagos no mês" de Saques leva para cá.
- Pagamentos de antes do Creator Club: tabela `LegacyPayout` (um por Pix, só inserção, RLS, trava `LegacyPayout_valid`);
  aparecem no mês em que foram pagos com a etiqueta "antes do Creator Club". Não mexe no saldo (o abatimento já está no
  extrato). Os 8 Pix dos comprovantes do Guilherme entram em produção por SQL com histórico, depois do merge.
- Testes: `test/integration/paid-list.test.ts`.

### CP-316 — 2026-11-16 — Aba "Meu cadastro" no portal e pedido de correção à equipe (D-PORTALPROFILE, D-DATAFIX)
- Pedido do responsável (print do portal da Victoria): uma aba para a creator ver o próprio cadastro.
- `/portal/[marca]/cadastro` (`src/lib/portal/profile.ts`, `src/components/portal/profile-view.tsx`): faixa da marca com a foto
  (toca para trocar) e "Cadastro X% completo" (Pix, endereço, Instagram, TikTok, aniversário, foto; mostra o que falta);
  Dados pessoais só leitura (nome, e-mail, telefone, CPF/CNPJ mascarados) com "Pedir correção"; Redes e aniversário
  editáveis (Instagram, TikTok, aniversário, com histórico); Chave Pix (troca do CP-315); Endereço; Minha parceria (tipo,
  comissão, cupom e desconto, desde quando, contrato, como recebe, mínimo do mês, PDF do contrato).
- Menu: "Meu cadastro" (no celular, dentro de "Mais"); a foto do topo ganhou "Ver meu cadastro".
- Pedido de correção: tabela `DataFixRequest` (só inserção, RLS, trava `DataFixRequest_valid`); vira a tarefa "Pediu
  correção" na fila de ações da Gestão (com "Corrigir na ficha" e mensagem pronta); a creator vê "com a equipe" / "corrigido".
- Correção achada no caminho: a trava `ActionDone_key_format` só aceitava 5 tipos, então "Feito" dava erro em Aniversário,
  Sem post, Pediu acesso e Contrato sem assinar (em produção só havia "Feito" de kit). Agora aceita todos.
- Testes: `test/portal-profile.test.ts`, `test/integration/portal-profile.test.ts`.

### CP-315 — 2026-11-16 — Trocar chave Pix (creator e equipe) e endereço pela equipe (D-PIXCHANGE, D-ADDRSTAFF)
- Migração `20261201090000_pix_change`: `CreatorAccount.pixKeyChangedAt`; tipo de aviso `PIX_CHANGED` em `Notification_valid` (sem trava de formato da chave: há 2 chaves antigas fora do padrão em produção).
- `src/lib/creators/pix.ts` (`changePixKey`): a creator troca no portal (Saque, digitando duas vezes) e a equipe na ficha (quem vê dados fiscais e edita creators ou paga), com motivo; aviso "Sua chave Pix foi alterada", auditoria `creator.pix_change`; não troca com saque aprovado esperando o Pix. Saques: alerta "chave Pix trocada há X dias" (30 dias) para conferir o titular.
- `staffUpdateAddress`: Gestão e Envio corrigem o endereço na ficha; opção de trocar nos envios ainda não enviados ao Olist.
- Nome, CPF, CNPJ, telefone e e-mail seguem só pela equipe (contato já editável na ficha). Testes em `integration/data-change.test.ts`.

### CP-314 — 2026-11-16 — Aviso vai por e-mail quando o WhatsApp não entrega (D-WHATSAPPFALLBACK)
- Achado em produção: com o WhatsApp ligado, a Botanika não mandava e-mail e o WhatsApp falhava desde 05/11 (0 entregas em 30 dias; último e-mail 05/11): os avisos ficavam só no portal.
- `emailPendingNotices`: aviso sem WhatsApp entregue depois de 30 min (`WHATSAPP_GRACE_MS`) vai por e-mail; `whatsappPendingNotices` não manda o que já saiu por e-mail (menos "parceria ativa", que vai pelos dois). Teste em `integration/whatsapp.test.ts`.
- Falta: descobrir por que o fluxo do n8n / a instância da Evolution da Botanika parou (precisa do conector do n8n).

### CP-313 — 2026-11-16 — Produção: janela de saque da Botanika reaberta até 22/11
- Pedido do responsável (saques liberados em 13/11, guia chegando em 16/11, só 1 pedido no mês): `Brand.withdrawalWindowEndDay` da Botanika 15 → 22 por SQL, com AuditLog `brand.update`. Pagamento continua de 20 a 25. Voltar para 15 em 23/11 (lembrete agendado, com o OK do responsável).
- Achados para rodar mês a mês: avisos da Botanika não saem no WhatsApp (0 em 30 dias com o WhatsApp ligado, e com ele ligado o e-mail não sai); pedido da Ludimilla em análise desde 13/11.

### CP-312 — 2026-11-13 — Link do hunter por marca (D-HUNTERLINKBRAND)
- Pedido do responsável: cada hunter divulga um link por marca, `/i/<código>/<marca>` (rota `src/app/i/[codigo]/[marca]`): conta o clique na marca e abre o formulário dela. Código desconhecido na marca: formulário sem hunter; marca desconhecida: escolha de marca.
- Tela Hunters (link e WhatsApp), Minhas indicações (um link por marca) e mensagens de prospecção usam o link da marca (`hunterUrl`). O link antigo `/i/<código>` continua: uma marca vai direto; várias abrem a escolha, que leva ao link de cada marca.
- Conferido na prévia; testes em `integration/prospects.test.ts` e `portal-posts.test.ts`.

### CP-311 — 2026-11-13 — Hunter em mais de uma marca (D-HUNTERMULTI)
- Pedido do responsável (a Fátima virou hunter das três marcas): `createHunterLink` não trava mais quem já é hunter de outra marca. O código continua sem poder ser de outra pessoa em outra marca; o mesmo código da mesma pessoa em várias marcas faz /i/código abrir a escolha da marca (já existia em `signupLinksFor`).
- Teste em `integration/hunters.test.ts`.
- Clique contado também quando a hunter tem várias marcas: a escolha da marca volta por `/i/código?m=marca`, que conta o clique na marca escolhida e abre o formulário dela (conferido na prévia).

### CP-310 — 2026-11-13 — Pagamento também aprova o saque (D-WDPAYAPPROVE)
- Pedido do responsável (a fila parava esperando a Gestão): o papel Pagamento ganhou `withdrawals.approve`; confere a nota, aprova e paga na mesma tela de Saques. A Gestão continua podendo aprovar.
- Textos das telas, do tutorial e do e-mail ajustados ("a Gestão ou o Pagamento aprova"). Testes: `permissions.test.ts`, `integration/withdrawal-decide.test.ts` (Pagamento aprova e paga sozinho).

### CP-309 — 2026-11-13 — Produção: saldo de abertura aprovado em lote (D-OPENINGBYPAY)
- Pedido do responsável (creators sem conseguir pedir saque; janela da Botanika até 15/11): SQL rodado pelo responsável no Supabase, igual a `approveOpening` para todas as travadas (não desligadas, não arquivadas; conta de teste da loja de fora), em uma transação.
- Liberadas: Botanika 37 (4 com abatimento do "já pago": Victoria R$ 23.428,62, Julia R$ 3.547,32, Joingle R$ 1.357,20, Fernanda R$ 31,22; total R$ 28.364,36), Revita Derma 1, VermeFree 65. Lançamentos `OPENING_BALANCE` (`opening:<creator>`) e AuditLog `creator.opening_approved` com `em_lote: true`.
- Correção posterior: ajuste no extrato (nada apagado).

### CP-308 — 2026-11-12 — Foto de perfil das creators (Instagram automático; creator e Gestão sobem, trocam e tiram) (D-PHOTO; aguarda OK)
- Migração `20261130090000_profile_photo`: `CreatorAccount.photoPath`, `photoUpdatedAt`, `igPhotoUrl`, `photoHidden`; travas `CreatorAccount_photo_path` e `CreatorAccount_ig_photo_url`.
- Leitura diária do Instagram guarda a foto de perfil (`profile_picture_url`). Foto subida vai para o bucket privado `fotos` (criado na primeira subida), reduzida no navegador para 512 × 512 JPEG.
- `src/lib/photos/photos.ts` (`uploadPhoto`, `removePhoto`, `photoFor`), rota `/foto/[creatorId]` (equipe da marca ou creator da mesma marca; senão 404 e ficam as iniciais), ações em `src/app/foto/actions.ts`.
- `Avatar` (`src/components/ui/avatar.tsx`) com a foto em todas as listas da equipe que mostravam iniciais de creator, na ficha (Gestão troca/tira), no topo do portal (ela troca ou volta para a do Instagram) e no placar das campanhas. `PhotoEditor` para trocar/tirar.
- Testes: `photo.test.ts`, `integration/photos.test.ts`, placar com o id em `integration/campaigns.test.ts`.
- Fotos em lote (risco de "max client connections", visto às 17:09 de 12/11 antes desta mudança): a tela pede todas as fotos num pedido só (`GET /foto?ids=`, uma consulta e links assinados em lote, `photosFor`), em vez de um pedido por foto. A rota `/foto/[creatorId]` saiu.
- Buscas de foto começam logo depois da última leitura do Instagram que ainda falta (antes esperavam o tempo de todas as leituras do dia, mesmo já feitas: em produção iam começar às 22:11). Em produção, as 231 buscas pendentes foram antecipadas por SQL (com AuditLog `job.reschedule`).
- Fotos já prontas (pedido do responsável): quem ainda não tem a foto do Instagram ganha uma leitura extra, uma vez por pessoa (tarefa `ig:photo:<conta>`, no ritmo de uma a cada 2 min); se já houve a leitura do dia, ela busca só a foto. Depois do merge, as fotos entram na primeira hora do worker, sem esperar o dia seguinte.

### CP-307 — 2026-11-12 — Portal: Avisos com o que pede ação, recados da equipe fixados, lista por dia e onde ela recebe (D-PORTALNOTICES; aguarda OK)
- `src/lib/portal/notices-board.ts` (`portalNoticesBoard`): o que pede ação agora (kit para escolher, saque recusado, janela de saque aberta com saldo, envio a caminho, campanha para participar), recados da equipe ainda não lidos, avisos novos, resumo do mês e onde ela recebe (WhatsApp ou e-mail, mascarado).
- `notices-view.tsx`: faixa (novos, resumo do mês, "Precisa de você"), recados fixados com "Entendi", lista por dia (Hoje, Ontem, Esta semana, Últimos 30 dias) com ícone e cor por assunto e toque para ler tudo; avisos antigos recolhidos; cartão "onde você recebe".
- `markAllRead` não marca mais o recado da equipe; `ackNotice` + ação "Entendi". "Avisos" entrou no menu (no celular em "Mais", com a contagem também no botão "Mais").
- Domínio `portal-notices.ts`: `noticeTopic`, `noticeGroup`, `noticeMonthSummary`, `maskPhone`, `maskEmail`. Testes em `portal-notices.test.ts` e `integration/portal-notices.test.ts`.
- Com isso a revisão do portal das creators (Início → Avisos) está completa; próxima tarefa: perguntar ao responsável.

### CP-306 — 2026-11-12 — Portal: Meus posts com resumo do mês, colar e pronto, o que mais vende, campeões, ideias e lista por mês (D-PORTALPOSTS; aguarda OK)
- `src/lib/portal/posts-board.ts` (`portalPostsBoard`): posts registrados + detectados no Instagram (@ do cadastro), sem repetir o mesmo post; cada post com **comissão** e pedidos nos 3 dias e o normal em comissão (o total vendido não aparece).
- `posts-view.tsx`: faixa (posts no mês, último post, melhor post, sequência e as últimas 8 semanas; aviso amarelo com 7+ dias sem postar e comissão das semanas com post x sem post), registrar com reconhecimento da rede, aviso de post repetido e dia do TikTok pelo link; "O que mais vende para você" (formato e dia), 3 campeões, ideias da semana; lista compacta por mês (mês atual aberto; toque abre link, curtidas, acima do normal e tirar).
- Domínio `portal-posts.ts`: `postFormat`, `igShortcode`, `postInsights`, `weekStart`, `weekStreak`, `postingWeeks`, `postIdeas`, `tiktokDay`. Testes em `portal-posts.test.ts` e `integration/portal-posts.test.ts`.

### CP-305 — 2026-11-12 — Portal: Campanhas com faixa da campanha da vez, grupos por momento, posts e aviso de campanha nova (D-PORTALCAMPAIGN; aguarda OK)
- `campaigns-view.tsx` refeito: faixa (campanha acontecendo, de preferência a dela; senão a próxima) com contagem regressiva, posição, quanto falta para passar quem está acima, barra da meta, subiu/caiu desde ontem e compartilhar o cupom; quadro "Você já ganhou R$ X em campanhas"; Acontecendo agora / Em breve / Encerradas (uma linha, abre com placar).
- Cartão: briefing recolhido em 3 linhas com "Ler tudo" e links em botões; posts dela na campanha e "Registrar post" ali mesmo.
- Placar: vendas dela só em campanha com meta em R$ (barra da meta); das outras só posição e primeiro nome.
- Publicar campanha avisa as creators ativas do público (`CAMPAIGN_NEW`, sino + WhatsApp/e-mail como os outros avisos). Migração `20261129090000_campaign_notice` (tipo novo em `Notification_valid`).
- Domínio: `campaignCountdown`, `briefingParts`, `placeMove`, `campaignPrizeText`, `notices.campaignNew`; `campaignResults(..., until)`; `portalCampaignPrizes`. Testes em `campaign.test.ts` e `integration/campaigns.test.ts`.

### CP-304 — 2026-11-12 — Tema escuro legível em todas as telas (D-DARKFIX; aguarda OK)
- `globals.css`: as regras escuras usavam `.dark` (classe que o app nunca põe); agora seguem `data-theme="dark"` e o tema do aparelho (`prefers-color-scheme`), como o resto do app. Quadros `liquid-tile` e `frost-tile` ganharam fundo, brilho e sombra escuros.
- Barras fixas da Loja e da escolha do kit ficam opacas no escuro (o texto de baixo não aparece através).
- Conferido em capturas no escuro: 23 telas da equipe e 8 do portal; o tema claro não mudou.

### CP-303 — 2026-11-12 — Portal: Loja em vitrine com carrinho, economia, comprar de novo e meta sem saldo (D-PORTALSHOP; aguarda OK)
- `shop-picker.tsx` refeito; página da Loja com fotos, `shopStats` (domínio) e a meta; compras compactas com foto.
- Teste em `payouts.test.ts`.
- Próxima: portal, Campanhas, Posts e Avisos.

### CP-302 — 2026-11-12 — Portal: Pedidos com faixa, kit em cartões com foto, envios compactos, avaliação e previsão de chegada (D-PORTALSHIP, D-SHIPREVIEW, D-SHIPETA; aguarda OK)
- Migração `20261128090000_shipment_review` (`ShipmentReview`, RLS, travas e só inserção). `src/lib/shipments/review.ts`
  (`reviewShipment`, `shipmentEtas`); `reviewAction`; `review-form.tsx`; `shipments-view.tsx` e `kit-picker.tsx` refeitos;
  avaliação no `ShipmentCard` da ficha.
- Testes de integração em `shipments.test.ts` (avaliação, travas, previsão).
- Próxima: portal, Loja.

### CP-301 — 2026-11-12 — Portal: listas de Vendas e de Movimentações do Saque compactas, por dia (D-PORTALCOMPACT; aguarda OK)
- `sales-view.tsx`: dias recolhidos (só o mais recente aberto), pedidos em linha fina com bolinha da situação e legenda;
  `DayGroups` removido. `withdrawal-view.tsx`: movimentações agrupadas por dia (`byDay`), mesmo formato.
- Próxima: portal, tela Pedidos.

### CP-300 — 2026-11-12 — Portal: Saque com faixa, janela, passo a passo, conferência da nota antes de pedir e linha do tempo (D-PORTALWD; aguarda OK)
- `src/lib/portal/withdrawal-extras.ts` (`portalWithdrawalExtras`, `maskPix`); `previewNf` em `withdrawals/request.ts` e
  `checkNfAction` no portal; `withdrawal-form.tsx` mostra o resultado e troca o botão quando a nota vai voltar;
  `withdrawal-view.tsx` refeita; `approvedAt` nos saques do portal.
- Teste de integração em `withdrawal-decide.test.ts`.
- Próxima: portal, tela Pedidos.

### CP-299 — 2026-11-12 — Portal Vendas: comissão em destaque no lugar do total de vendas (D-PORTALCOMMISSION; aguarda OK)
- Faixa com "Sua comissão" e comparação em comissão; quadros pedidos e comissão por pedido; `SalesChart` ganhou
  `metric` (comissão por dia no portal); `previousCommission` em `portalSalesExtras`; total do dia em comissão.
- Textos do tutorial `vendas-resumo` e `vendas-grafico` atualizados.
- Próxima: portal, tela Saque.

### CP-298 — 2026-11-12 — Portal: Vendas com faixa, comparação, posts no gráfico, lista por dia, produtos, melhor horário e clientes novas (D-PORTALSALES; aguarda OK)
- `src/lib/portal/sales-extras.ts` (`portalSalesExtras`); `sales-view.tsx` refeita (faixa com o período, lista por dia com
  detalhe do pedido, `DayGroups`). Posts retirados não contam também no Início (`motivation.ts`).
- Teste de integração em `portal-home.test.ts`.
- Próxima: portal, tela Saque.

### CP-297 — 2026-11-12 — Portal: Início com meta do mês, compartilhar, próximos passos, dica, próximo kit, conquistas e posição (D-PORTALHOME; aguarda OK)
- `src/domain/portal-home.ts` (`achievements`, `longestMonthStreak`, `rankBand`, `dailyTip`); `src/lib/portal/motivation.ts`
  (`portalHomeExtras`); `src/components/portal/home-parts.tsx` (`HomeHero`, `NextSteps`, `DailyTip`, `NextKit`,
  `Achievements`); `home-view.tsx` e a página do Início reorganizados (campanha logo depois da faixa; perguntas com âncora).
- Testes: `portal-home.test.ts` (unidade e integração).
- Próxima: portal, tela Vendas.

### CP-296 — 2026-11-12 — Configurações: faixa de saúde, Marca em seções, Equipe com painel, histórico, prévia do termo e contrato (D-SETTINGSBOARD; aguarda OK)
- `src/lib/settings/health.ts` (`settingsHealth`, `brandChecklist`, `recentChanges`, `HISTORY_ACTIONS`);
  `src/components/staff/settings-hero.tsx` (`SettingsHero`, `HistoryCard`); `src/domain/settings.ts` (nomes das
  mudanças e das permissões).
- Marcas: `sections.tsx` (índice com ✓/falta) e `BrandForm` com `section`. Equipe: `board.tsx` (lista, painel, convite,
  "Quem pode o quê"). Termo e Contratos: `TextWithPreview` (`src/components/staff/text-preview.tsx`). Shopify, Importar e
  Claude com a faixa nova.
- Testes: `settings.test.ts`; integração em `brands.test.ts`.
- Próxima: portal das creators.

### CP-295 — 2026-11-12 — Envios: faixa por etapa, fila com painel, linha do tempo, alergia, Olist atrasado, próximo kit (D-SHIPBOARD; aguarda OK)
- `src/app/admin/envios/board.tsx` (`ShipHero`, `ShipQueue`, `ShipExtras`); `table.tsx` removido; página refeita.
- `src/lib/shipments/board.ts` (`shipmentBoard`: contagens, atrasados no Olist, produtos do mês com frete, contexto
  por creator); `staffShipments` traz `olistSentAt` e o frete (só na tela da equipe).
- Novo envio abre dentro da faixa; etiquetas de todos ou só dos marcados; planilha mantida.
- Tutorial `en-*` atualizado. Teste de integração em `shipments.test.ts`.
- Próxima: Configurações (Marcas, Contratos, Termo, Shopify, Importar, Claude).

### CP-294 — 2026-11-12 — Pagamentos: Saques em fila com painel, Abertura com a conta, Conferência por creator, ID do Pix (D-PAYBOARD, D-PIXREF; aguarda OK)
- Saques (`src/app/admin/saques/board.tsx`): faixa com janela, quadros do caminho do dinheiro, "Copiar resumo para o
  WhatsApp"; lista compacta + painel em modo fila (nota em prévia, saldo antes/depois, Pix, ações, atalhos); selo de
  dias esperando; "Ainda não pediram" com lembrete; pagos por mês; motivos de recusa. `table.tsx` removido.
  `src/lib/withdrawals/board.ts` (`payoutBoard`); domínio `src/domain/payouts.ts` (`withdrawalWindow`, `waitingTone`,
  `rejectReasons`, `payoutWhatsapp`, `groupPaymentCheck`).
- Abertura: faixa (a aprovar, saldo hoje, saldo previsto, ficam negativas) e cartões com a conta e o aviso de negativo.
- Conferência: faixa e cartões por creator com a diferença planilha − sistema; filtros.
- D-PIXREF: migração `20261127090000_pix_reference` (trava `Withdrawal_pix_reference`); campo opcional no "Pix feito";
  a creator vê no portal. Tutorial `sq-*` refeito.
- Testes: `payouts.test.ts`; integração em `withdrawal-decide.test.ts` (ID do Pix, trava, faixa).
- Próxima: Envios.

### CP-293 — 2026-11-12 — Desempenho: Instagram, UGC e Origem com faixa e quadros; mínimo e kit no painel de Creators (D-PERFBOARD; aguarda OK)
- Ranking de vendas saiu do Desempenho (está no Início). `view.tsx` removido; página nova em `board.tsx` (faixa com
  quadros Instagram/UGC/Origem, `?aba=`), `instagram.tsx`, `ugc.tsx`, `origin.tsx`, `parts.tsx` (painel lateral em portal,
  mensagem em grupo, anel).
- Instagram: mais cresceram/perderam, posta sem cupom (botão "Lembrar do cupom"), cartões com painel (formato que engaja,
  cupom, frequência, posts que marcaram), perfis a corrigir (botão "Pedir a troca"), posts que marcaram a marca.
- UGC: `src/lib/performance/board.ts` (`ugcBoard`, `monthSalesByCreator`), `ugcPace` no domínio; anel X/Y, prazo,
  atrasadas no topo e já marcadas para "Cobrar"; vídeos do ciclo no painel.
- Origem: funil com taxas e `daysToFirstSale` em `originSummary`.
- Painel da lista de Creators: bloco "Mínimo do contrato" e "Kit do mês" (`creatorPeek.goal`). Tutorial `de-*` refeito.
- `monthPerformance` continua (ferramenta do Claude/MCP). Testes: `perf-board.test.ts` (unidade e integração), painel.
- Próxima: Pagamentos (Saques, Abertura, Conferência).

### CP-292 — 2026-11-12 — Cupons: faixa com progresso, conferência em cartões com sugestão de dona, PROMO em lote, parados e sem cupom (D-COUPONBOARD; aguarda OK)
- `src/lib/coupons/board.ts`: `couponBoard` (pedidos, vendas, 30 dias, primeiro/último uso, comissão parada, parado,
  sugestão), `confirmOwnerAndRate` (classifica como CREATOR, confirma dona e a comissão a confirmar),
  `classifyManyPromo` (só os sem tipo). `suggestOwner` em `src/domain/coupon.ts`.
- Tela `/admin/cupons` refeita: faixa com anel e cinco quadros que trocam a lista, busca, cartões A conferir com
  `OwnerQuick` ("É da X" num clique, outra creator, desde, comissão) e PROMO; barra "Marcar N como PROMO"; lista De
  creator/Parados com comissão, desconto, pedidos, 30 dias e último uso (chips por comissão); Promocionais com
  "Trocar tipo"; Sem cupom com link para a ficha. Tutorial `cp-*` atualizado.
- Testes: unidade de `suggestOwner`; integração `coupon-board.test.ts`. Capturas em 6 larguras sem estouro.
- Próxima: Desempenho (só Instagram, origem e UGC).

### CP-291 — 2026-11-12 — Produtos: ranking com foto, tendência, estoque, painel do produto; foto em todos os rankings (D-PRODUCTBOARD, D-PRODUCTTHUMB; aguarda OK)
- Pedido do responsável: a miniatura do produto (como no dash da Botanika) em todos os rankings, das três marcas.
  `Product.imageUrl` (migração `20261126090000_product_image`, trava `Product_image_url`: só https) vem da foto em
  destaque da Shopify de cada marca no catálogo diário (`featuredMedia`, 240 px); sem foto, a foto local do catálogo e
  depois a inicial (`ProductThumb`). Aplicado no Início (top produtos), em Produtos, na ficha ("O que ela mais vende")
  e no painel do pedido em Vendas. Em produção, as fotos chegam no próximo catálogo (diário) ou em Configurações →
  Shopify → "Atualizar catálogo".
- Produtos (`productBoard`): faixa da marca (com cupom × loja inteira, período, esconder valores) com receita e unidades
  contra o período anterior do mesmo tamanho, lucro do programa e "atenção" (acabando + sem custo). Ranking com posição,
  foto, nome, unidades com a seta, faturamento com barra e margem colorida (verde ≥ 60%, âmbar ≥ 35%, vermelha);
  estoque do Olist e "~N dias" quando acaba em até 15 dias no ritmo do período; brindes fora do ranking (o custo segue
  no lucro). Clique abre o painel (`productDetail`): preço, custo, margem, estoque, unidades em 12 semanas e as creators
  que mais vendem o produto.
- Coluna: subindo e caindo (unidades antes → agora), acabando no estoque, lucro do programa (conta aberta) e os
  produtos ativos que não venderam no período (extra sugerido no "que mais?").
- Sem estouro em 1920–390. Testes em `test/integration/product-cost.test.ts` e `shopify-products.test.ts`. Próxima: OK
  das capturas → merge → Cupons.

### CP-290 — 2026-11-12 — Vendas vira a conferência dos pedidos (D-SALESREVIEW; aguarda OK)
- Pedido do responsável: o Início já tem os números de vendas; a aba Vendas não deve repetir. Saem os 4 números, o
  gráfico por dia e o ranking de creators (estão no Início).
- Faixa da marca com o período (7/30/90 dias, este mês) e 8 quadros que filtram a lista (`salesReview`): aguardando
  pagamento, estornadas/canceladas (com a comissão devolvida), cupom sem tipo, cupom de creator sem dona na data, fora
  do sistema, pedidos grandes (pagos com 3× o ticket médio ou mais), cupom da marca (PROMO) e sem cupom. O motivo de cada
  pedido sai de `saleReasonKind` (a mesma regra da frase de antes). O CSV respeita o quadro escolhido.
- Lista compacta (data, pedido, situação, creator ou motivo com o cupom, produtos, comissão); clique abre o painel do
  pedido (`orderDetail`): creator e por quê (códigos da decisão), produtos e comissão com a taxa, itens, linha do tempo
  (feito, pago, comissão/estorno, cancelado) e "Abrir na Shopify"; ↑/↓ e Esc. O painel abre por cima da página
  (portal), com as cores da marca.
- Coluna: mapa de dia × hora das vendas com creator (pico), cupons fora do sistema agrupados (pedidos e valor; link
  para Cupons) e o ticket médio com o limite de "pedido grande". Extras escolhidos pelo responsável.
- Sem estouro em 1920–390. Teste em `test/integration/sales.test.ts`. Próxima: OK das capturas → merge → Produtos.

### CP-289 — 2026-11-11 — Hunters: ranking com funil, parados e cartões; Prospecção no mesmo padrão (D-HUNTERBOARD; aguarda OK)
- Plano do responsável para antes do portal: Hunters → Vendas → Pagamentos → Envios → Configurações. Decidido também:
  Início = painel, Vendas = conferência dos pedidos (sem os números repetidos); Desempenho perde o que repete o Início
  (ranking) e fica com Instagram, origem e UGC (próximas tarefas).
- Hunters (`hunterBoard`): faixa da marca com período (30 dias, 90 dias, tudo) e os totais (cliques, candidatas,
  aprovadas, vendas das aprovadas); um cartão por hunter, do melhor para o pior, com o funil cliques → candidatas →
  aprovadas → venderam (barras e % de cada etapa), vendas, mini gráfico de cliques (12 semanas), link para copiar,
  WhatsApp e telefone em edição rápida (lápis). Coluna com os parados (sem candidata há 30+ dias, botão do WhatsApp
  com mensagem pronta) e o formulário sem hunter. Extras do "que mais?": período e mini gráfico.
- Prospecção: faixa da marca com quadros que filtram (abordadas no mês, fazer follow up, forms enviado, inscritas) e
  perfis em cartões com a cor da etapa; formulários e mensagens prontas como antes.
- Sem estouro em 1920–390. Teste em `test/integration/hunters.test.ts`. Próxima: OK das capturas → merge → Vendas.

### CP-288 — 2026-11-11 — TikTok: faixa com quadros e cartões; afiliadas do TikTok Shop esperando a API (D-TIKTOKBOARD; aguarda OK)
- Redesenho da aba no padrão das outras: faixa da marca com quadros que filtram (com TikTok, TikTok Shop, candidatas,
  creators), busca na hora e cartões com situação, selo TikTok Shop, @ do TikTok e do Instagram, seguidores, cidade,
  nicho e "Chamar no WhatsApp". Continua só leitura e sem dinheiro (a Mafe usa esta aba). Links antigos (`?shop=1`,
  `?quem=`, `?q=`) continuam abrindo filtrados.
- Afiliadas do TikTok Shop: o responsável escolheu **só pela API oficial**. A API de afiliados existe (afiliadas e pedidos
  com comissão), mas vem desligada: precisa de app no TikTok Shop Partner Center, liberação pelo gerente de conta/parceria
  do TikTok e autorização da loja; a disponibilidade no Brasil não está confirmada na documentação. Quadro "Afiliadas
  Shop: esperando a API" na faixa. Quem cuida: a Mafe.
- Ideias de integração anotadas para quando a API liberar (decidir com o responsável): cruzar afiliada × creator pelo @;
  afiliadas que não são creators viram prospecção; creators sem afiliação recebem convite (colaboração direcionada);
  vendas do TikTok Shop na ficha separadas das do cupom; campanhas podendo contar o TikTok Shop.
- Sem estouro em 1920–390. Próxima: OK das capturas → merge → portal da creator (ou o que o responsável escolher).

### CP-287 — 2026-11-11 — Conteúdo: posts detectados no Instagram + registrados, mural, ranking e lembrete (D-CONTENTBOARD; aguarda OK)
- Dado que motivou: em produção quase ninguém registra post à mão (Botanika 0, Revita 4), mas o Instagram já detecta as
  marcações da marca (Botanika 23, Revita 13), que não apareciam em Conteúdo.
- Escolhas do responsável: juntar automático; mural de cartões; quem não postou (com lembrete); ranking de conteúdo;
  melhor dia e rede; detectados contam em "Sem post" das Ações. Extra sugerido ("que mais?"): filtros de período
  (30/60/90), rede e origem (detectado/registrado).
- `contentBoard`: marcação vira post da creator quando o @ bate com o Instagram do cadastro (sem @, minúsculo); mesmo
  link de um post registrado não conta duas vezes (curtidas passam para o registrado); o resto vai para "Quem mais falou
  da marca". Vendas em 3 dias × normal (mesma régua de D-POSTS).
- `lastPostDaysAll` (registrado ou detectado) passa a valer na fila de ações (Sem post) e em "Quem não postou".
- Tela: faixa com período em pílula e 4 números; mural com curtidas, comentários, campanha, vendas e selo acima do
  normal; coluna com quem não postou (marcar e mandar lembrete pelo WhatsApp da marca, leva a "Meus posts"), ranking,
  melhor dia e rede, e outras menções. Tirar post registrado continua (Gestão).
- Sem estouro em 1920–390. Testes em `test/posts.test.ts` e `test/integration/posts.test.ts`. Próxima: OK das capturas
  → merge → TikTok.

### CP-286 — 2026-11-11 — Campanhas: cartões vivos, pódio, resultado e recados pelo WhatsApp da marca (D-CAMPAIGNBOARD; aguarda OK)
- Escolhas do responsável: cartões vivos; pódio e placar com barras; convidar quem não se inscreveu; resultado da
  campanha; lembrete para as inscritas; integração com o AllianceOS fica para depois. Sugestão aceita no pedido ("que
  mais?"): duplicar campanha.
- Lista: faixa da marca (em andamento, inscritas agora de quantas podem, vendas agora, para confirmar) e um cartão por
  campanha (`campaignCards`): fase, quando começa/acaba, barra do tempo, inscritas de quantas podem (%), vendas no
  período, pódio e prêmios. Em andamento primeiro.
- Campanha: faixa com fase, dia N de M, barra do tempo e 4 números (`campaignImpact`: inscritas de quantas podem;
  vendas no período contra o mesmo tanto de dias antes; quantas venderam; prêmios previstos ou pagos e % das vendas).
  Pódio do top 3 e placar com barra, prêmio e "faltam R$ X para o Nº lugar / para a meta".
- Recados (`campaignMessage`, D-BULKMSG): convidar quem do público não se inscreveu ou lembrar as inscritas, marcando
  quem recebe, texto com {nome}/{cupom} e prévia; leva para Campanhas no portal; só publicada e não encerrada.
- Duplicar (`duplicateCampaign`): cópia em rascunho com as mesmas regras.
- Sem estouro em 1920–390. Teste em `test/integration/campaigns.test.ts`. Próxima: OK das capturas → merge → Conteúdo.

### CP-285 — 2026-11-11 — Ações: fila por urgência, progresso do dia e envio pelo WhatsApp da marca (D-ACTIONSBOARD; aguarda OK)
- Escolhas do responsável: fila única por urgência; mandar pelo WhatsApp da marca uma a uma e para todas de um tipo;
  prévia editável antes de mandar.
- Ordem (`actionRank`): contrato vencido → sem assinar → aniversário hoje → perto do mínimo → contrato vencendo → pediu
  acesso → kit → envio parado → parou de vender → sem post; faixa colorida pelo tom (urgente, atenção, informação).
- Faixa da marca com quantas na fila e quantas urgentes, anel com o progresso do dia (`actionsDoneToday`) e quadros por
  tipo que filtram.
- "Mensagem" abre a prévia (título e texto editáveis só para este envio): "Abrir no meu WhatsApp" (depois pergunta se
  mandou para marcar feito) ou "Mandar pelo WhatsApp da marca" (`sendActionMessages`: aviso `TEAM_MESSAGE` no portal +
  WhatsApp da marca, ou e-mail sem WhatsApp; a tarefa vira feita; auditoria `action.sent`; uma vez por tarefa).
- Com um tipo escolhido: "Mandar para as N", cada uma com a mensagem dela (exemplo antes de confirmar).
- Pediu acesso leva à aba Cadastro da ficha; envio parado leva a Envios. Sem estouro em 1920–390. Testes em
  `test/actions.test.ts` e `test/integration/actions.test.ts`. Próxima: OK das capturas → merge → Campanhas.

### CP-284 — 2026-11-11 — Candidatas: faixa com quadros, painel lateral e modo triagem (D-CANDBOARD; aguarda OK)
- Escolhas do responsável: painel lateral como na lista; depois de decidir, abre a próxima sozinho; quadros de
  prioridade alta, esperando 7+ dias, por hunter, repetidas, sem assinar e ritmo da equipe.
- Faixa da marca com a pílula de situação (Pendentes, Esperando assinatura, Aprovadas, Recusadas) e "Nova candidata".
  Quadros de Pendentes filtram a lista (alta, 7+ dias com a mais antiga, por hunter com os códigos não achados,
  repetidas); "Sem assinar" leva à aba e mostra quantas há 3+ dias; "Ritmo · 30 dias" mostra o tempo médio até decidir e
  aprovadas/recusadas (`applicationsPace`).
- Lista com a cor da prioridade na borda, avatar, WhatsApp, tipo, redes, de onde veio e aprovar/recusar; tabela ou
  cartões pela largura (container query).
- Painel lateral: cabeçalho da marca com prioridade e motivos, redes, todas as respostas, aviso de repetida e o aprovar
  já preenchido; Recusar com motivo; ↑/↓ e Esc. Modo triagem: decidiu, aparece o WhatsApp da decisão; ao concluir, a
  tela atualiza e abre a candidata que ficou no mesmo lugar da fila. Recusar várias continua.
- Sem estouro em 1920/1440/1280/1024/768/390. Teste: `test/integration/applications-pace.test.ts`. Próxima: OK das
  capturas → merge → Ações.

### CP-283 — 2026-11-11 — Ficha da creator: faixa da marca, saldo previsto, abas em gota e "O que falta" (D-CREATORFILE; aguarda OK)
- Escolhas do responsável: saldo previsto + aviso enquanto a abertura espera o Pagamento; faixa da marca + abas + coluna
  de ações; Resumo com vendas por mês, produtos, comparação com a média e último envio.
- Faixa da marca (`FileHero`): iniciais, situação e selos, redes em pílulas, cupom com o link para copiar, "Ver o portal
  como ela" e 4 números em vidro fosco (vendas 30d, aguardando pagamento, a liberar no dia 1, disponível).
- Abertura pendente (D-OPENINGPAID): saldo e disponível aparecem já sem o "já pago" dos comprovantes, com o aviso
  "Abertura esperando o Pagamento", o valor, a observação e o botão para Pagamentos → Abertura; o extrato real fica
  como "no extrato hoje". Nada muda no extrato até o Pagamento aprovar.
- Coluna "O que falta" (`creatorFileNeeds`): abertura, contrato vencido/vencendo/sem datas, dona do cupom, taxa,
  conferência, e-mail, acesso ao portal, sem vender, checklist; cada item leva à aba que resolve (`#contrato`…). Na mesma
  coluna: origem, tags e observação rápida.
- Abas da ficha no trilho de vidro com a gota da marca (`Tabs`), abrindo também por `#aba`.
- Resumo (`creatorInsights`): vendas por mês (12 meses, linha do mínimo quando a liberação é pelas vendas), posição e
  comparação com a média das ativas (30 dias), 5 produtos mais vendidos (12 meses, sem brindes) e último envio com as
  etapas (pedido, enviado, entregue/ela confirmou) e rastreio.
- Sem estouro em 1920/1440/1280/1024/768/390. Testes em `test/creator-list.test.ts` e
  `test/integration/creator-list-bulk.test.ts`. Próxima: OK das capturas → merge → Candidatas.

### CP-282 — 2026-11-11 — Creators: lista nova, painel lateral, ações em grupo e abas líquidas (D-CREATORLIST, D-BULKMSG; aguarda OK)
- Pedido do responsável ("a parte principal são as abas de creator"); escolhas dele: ordem Lista → Ficha → Candidatas →
  Ações → Campanhas → Conteúdo → TikTok; clique abre painel lateral; linha com vendas 30d + tendência + última venda;
  ações em grupo: mensagem, tag, convite e planilha (+ sugestões: filtros no endereço, atalhos, marcar todas da lista).
- Faixa da marca (`.brand-art`) com título, pílula Ativas/Pausadas/Encerradas e seis quadros que filtram (vendendo,
  pararam, nunca venderam, sem acesso, pendências, contrato). Busca (tecla /), ordem, tipos, "Filtros" (UF, origem, tag);
  tudo guardado no endereço (`?filtro=`, `?q=`…); links antigos (`contrato=1`, `semvenda=1`, `pendencia=1`) continuam.
- Linha: avatar, @, cupom (copiar), vendas 30d com seta contra os 30 anteriores, 12 semanas em barras, última venda
  colorida (verde ≤15 dias, âmbar ≤45, vermelho), total e sinais (sem acesso, pendência, contrato, vídeos, tags).
  Tabela ou cartões pela largura real do espaço (container query); sem estouro em 1920/1440/1280/1024/768/390.
- Painel lateral (`creatorPeek`): saldo para saque e a liberar + taxa (só quem vê dinheiro), vendas, 12 semanas,
  contrato, último envio, origem, tags e últimos acontecimentos; ↑/↓ passa de creator, Esc fecha; botão da ficha.
- Ações em grupo (só Gestão/super admin): mensagem da equipe (`TEAM_MESSAGE`, `{nome}`/`{cupom}`, prévia de como
  chega; portal + WhatsApp da marca ou e-mail; auditoria `creator.message.bulk`), tag pôr/tirar (`creator.tag.bulk_*`),
  convite só para quem não tem acesso, planilha CSV das marcadas. Migração `20261125090000_team_message`
  (`Notification_valid` com o tipo novo + `Notification_team_message_size`).
- Abas do grupo (`SectionTabs`) em trilho de vidro com a gota da cor da marca que escorrega até a aba aberta (todas as
  seções). "Nunca venderam" do Início passa a abrir `?filtro=nunca`.
- Testes: `test/creator-list.test.ts`, `test/integration/creator-list-bulk.test.ts`. Próxima: OK das capturas → merge →
  Ficha da creator.

### CP-281 — 2026-11-11 — Vidro líquido do Início (D-LIQUIDHOME; aguarda OK)
- Inspirado nas referências do responsável ("Waterline" e "Glass Folder"), sem copiar: arte da marca (`.brand-art`,
  manchas de `--brand`/`--brand-2`) atrás da faixa do topo com os números em placas de vidro fosco (`.frost-tile`);
  seletor de período em pílula com a gota que escorrega (`.liquid-pill`); painéis com borda de luz em degradê e brilho
  que segue o ponteiro (`GlassLight`, `--gx/--gy`). Sem dependência nova; respeita "reduzir movimento".

### CP-280 — 2026-11-11 — Início redesenhado: faixa da marca e "Sua fila" à direita (aguarda OK)
- Pedido do responsável ("não gostei dessa parte aqui em cima… pode aplicar mais cor"): faixa no topo na cor da marca
  (`--brand`, brilho com `--brand-2`) com período e os 4 números em branco; "Sua fila" numa coluna à direita que
  acompanha a rolagem (urgente em cartões vermelhos, o resto por área; no celular, em cima); cartões em grade por
  container query (`@container`, `@3xl`). Lógica igual (D-NEEDSAREA, D-HOMEINSIGHTS).

### CP-279 — 2026-11-11 — Início: retorno do programa e gráfico com período anterior e campanhas (página completa, aguarda OK)
- Cartão "Retorno do programa" (reaproveita `productReport`, D-COST): vendas por R$ 1 investido (comissão, produtos
  enviados, frete), custo dos vendidos, lucro do programa e o que falta para a conta (produto sem custo na Shopify,
  envio sem frete). Hoje faltam custos: Botanika 12 de 21 produtos, Revita e VermeFree todos.
- Gráfico: linha tracejada do período anterior (`prevDays`) e faixas das campanhas do Creator Club no período.
- Próximo: OK das capturas e merge do Início; depois os Inícios de Pagamento, Envios e Hunter, e as outras telas.

### CP-278 — 2026-11-11 — Início: saúde da base, caixa, movimentos e brindes fora do ranking (D-HOMEINSIGHTS; em andamento)
- `src/lib/staff/insights.ts`: `baseHealth` (candidatas, assinando, vendendo 30d, paradas, nunca venderam, mediana
  até a 1ª venda, 1ª venda no período) e `cashflow` (a liberar, disponível, pedidos, aprovados, preso na abertura).
- `staffDashboard`: movimentos (subindo/caindo contra o período anterior; caindo só quem vendia ≥ R$ 200), alerta de
  concentração (maior ≥ 40%), brindes (linha sem valor) fora do ranking; vendas mostram % da loja.
- Testes: `test/integration/home-insights.test.ts`, `dashboard.test.ts`. Página só vai ao ar inteira (com o OK).
- Próximo: item 4 (retorno do programa, custo pela Shopify, D-COST já existe) e item 6 (gráfico/campanhas).

### CP-277 — 2026-11-11 — Início: "Precisa de você" por área e urgência (D-NEEDSAREA; aguarda OK das capturas)
- Plano do novo Início (respostas do responsável): 1) Precisa de você por área/urgência; 2) saúde da base (funil);
  3) movimentos (subindo/caindo/1ª venda/concentração); 5) caixa do Pagamento; 4) retorno do programa (custo pela
  Shopify); 6) gráfico com período anterior e campanhas do AllianceOS + gamificação. Cada papel terá o seu Início.
- Feito o 1: `needsFor` agrupa por área (Gestão, Pagamento, Envios; super admin vê as três), urgente primeiro
  (candidata > 3 dias, kit a aprovar > 2, envio parado > 3, contrato vencido, janela de saque/prazo de pagamento
  em até 2 dias), ações por tipo com atalho; saiu "a conferir pela Ana". `staffHome` conta os atrasados.
  Testes: `test/staff-needs.test.ts`, `test/integration/staff-home-urgent.test.ts`.
- Próximo: item 2 (saúde da base).

### CP-276 — 2026-11-11 — Tela Equipe: convite em cima, equipe embaixo (aguarda OK das capturas, D-REVIEW)
- Pedido do responsável: o convite ocupa a largura (Nome, E-mail, Papel e Marca numa linha); as pessoas viram cartões
  em duas colunas na tela larga (uma no celular); convites pendentes no fim. Só layout
  (`src/app/admin/equipe/page.tsx`, `invite-form.tsx`). Botanika: Jeny saiu de hunter (continua na Gestão) e a
  Lorena virou hunter com o link `lorena` (feito pelo responsável na tela Equipe/Hunters).

### CP-275 — 2026-11-10 — O Pagamento confere e aprova o saldo de abertura sozinho (D-OPENINGBYPAY)
- Vanessa: "a gestora não confere os valores, é o Guilherme que confere"; o responsável: "segue o que a Vanessa
  pediu". `approveOpening` não exige mais "Conferi os números" (D-ANAREVIEW); a tela de Saldo de abertura mostra
  todas as pendentes em "A aprovar". A marcação na ficha continua existindo, sem travar. Teste em `opening.test.ts`.
- Próximo: Guilherme aprovar as 4 com o já recebido preenchido e as demais com zero.

### CP-274 — 2026-11-10 — Botanika: já recebido registrado e janela de saque 05–15 (dados, sem código)
- Com o OK da Vanessa (grupo da Botanika), registrado em `OpeningPaid` (auditoria `creator.opening_paid`, actor
  `system:claude`) o já recebido pelos comprovantes do Sr. Guilherme: Victoria R$ 23.428,62; Julia R$ 3.547,32;
  Fernanda R$ 31,22; Joingle R$ 1.357,20 (jun/jul pago pela Alliance e reembolsado pela Botanika). Nada lançado no
  extrato: vale quando o Pagamento aprova o saldo de abertura.
- Botanika: pedido de saque do dia 05 ao 15 e pagamento do 20 ao 25 (auditoria `brand.withdrawal_window`); saque do
  valor total disponível, como já era. Fluxo mantido: a gestora confere cupom e taxa ("Conferi os números"), o
  Guilherme confere o já pago e aprova.
- Próximo: gestora conferir as fichas; Guilherme aprovar; depois, erro de cupons da Revita só se voltar.

### CP-273 — 2026-11-10 — Saldo de abertura com o que foi pago de verdade (D-OPENINGPAID)
- Achado ao ler os comprovantes do Sr. Guilherme e a aba CONTROLE da planilha "Pagamentos influencers - Botanika":
  a planilha não foi toda paga (R$ 31.854,60 devidos, R$ 21.579,81 pagos até 30/10, mais Victoria 21/10 e Joingle
  22/10). A tela de abertura vinha preenchida com o total devido (D-LEGACYPAY), o que tiraria das creators o que
  ainda não receberam. Nenhuma das 19 com pagamento antigo estava liberada.
- Tabela `OpeningPaid` (um por creator, CHECKs `OpeningPaid_paid_cents` e `OpeningPaid_note`, RLS) e
  `setOpeningPaid` (Pagamento/super admin, só antes de aprovar, auditoria). A tela vem preenchida com o já recebido;
  a planilha aparece só como "Devido na planilha … não é o que foi pago". Teste em `test/integration/opening.test.ts`.
- Próximo: com o OK da Vanessa (e a Joingle confirmada pelo Guilherme), registrar o já recebido das 4 creators
  (Victoria R$ 23.428,62; Julia R$ 3.547,32; Fernanda R$ 31,22; Joingle R$ 844,57 ou R$ 1.357,20); a Ana confere e o
  Pagamento aprova.

### CP-272 — 2026-11-07 — Creator de uma marca se inscreve em outra com a mesma conta (D-MULTIBRAND)
- Caso Naiana (Botanika, sem senha) no cadastro da Revita: o formulário travava e mandava o "pedido de link" para a
  Botanika; a Fátima não achava. Agora quem já tem conta (e-mail/CPF) e ainda não é desta marca vira candidata desta
  marca ligada à mesma conta: sem login novo, a conta não muda (o que ela digitou fica na candidatura), repetir não
  duplica; sem senha, vira também o pedido do link (Ações). Tela "Recebemos a sua inscrição na <marca>!".
- Aprovação: a gestora da marca aprova sozinha quem já é de outra marca (tirada a trava de D-BRANDISOLATION para esse
  caso). Portal: a marca nova aparece na troca de marca, números separados.
- `src/lib/onboarding/signup.ts`, `src/app/inscricao/{actions.ts,form.tsx}`, `src/lib/onboarding/applications.ts`.
  Testes em `test/integration/signup.test.ts` e `applications.test.ts`.
- Próximo: a Naiana preenche o cadastro da Revita de novo; depois, erro ao remover cupom no checkout da Revita.

### CP-271 — 2026-11-06 — Contrato assinado no Autentique anexado sozinho (D-AUTOCONTRACTFILE)
- Pedido da Fátima: assinado no Autentique, o PDF assinado é baixado, guardado no bucket `contratos` e anexado na ficha
  (a creator vê em "Meu contrato"). Três marcas, inclusive quem já tinha assinado (12 Botanika e 3 Revita sem PDF).
- PDF anexado à mão pela equipe continua valendo (o do Autentique fica guardado). Até 5 tentativas por contrato.
- Migração `20261123090000_contract_signed_file`: `ContractRequest.signedFileId`, `signedFileAttempts` (CHECK 0..20),
  `signedFileError`. `src/lib/autentique/signed-file.ts` (tarefa `autentique.signed_file`, de hora em hora pelo worker).
  Teste `test/integration/signed-file.test.ts`.
- Próximo: investigar o erro ao remover cupom no checkout da Revita (TALITA5 + PAULAGUEDES juntos).

### CP-270 — 2026-11-06 — Git Guardrails ligado (D-SKILLS)
- Hook `.claude/hooks/block-dangerous-git.sh` (PreToolUse/Bash): bloqueia push forçado, push direto na `main`, apagar
  branch remota, `reset --hard`, `clean -f`, `branch -D`, `checkout .`/`restore .`, `stash drop/clear`. Push normal da
  branch liberado (regra 3). 19 casos testados à mão. Detalhes em `docs/SKILLS.md`.

### CP-269 — 2026-11-06 — Skills do Claude instaladas no repositório (D-SKILLS)
- `.claude/skills/` com 66 skills (os 50 itens do guia da Asimov; mapa em `docs/SKILLS.md`), GSD 1.42.3 e PAUL 1.4.0
  pelos instaladores oficiais (hooks revisados e testados; caminho do Node portátil). Claude Art Skill não existe mais
  no GitHub. `.vercelignore` tira `.claude/` do deploy. `CLAUDE.md`: regras do projeto acima de qualquer skill.
  Nenhum código do app mudou; próxima tarefa segue a mesma.

### CP-268 — 2026-11-06 — Queda do site: conexões do banco esgotadas (D-DBPOOL)
- Erro na Vercel: `(EMAXCONN) max client connections reached, limit: 200` no pooler do Supabase (1.156 vezes, 17
  pessoas, todas as telas). Cada instância abria até 10 conexões e as segurava quando era suspensa.
- `src/lib/db.ts`: pool próprio com `max` 3, conexões paradas fecham em 5 s, espera de 15 s, e `attachDatabasePool`
  (`@vercel/functions` 3.10.3) para fechar as conexões antes de a instância parar. Teste `test/db-pool.test.ts`.

### CP-267 — 2026-11-07 — Revita: texto das opções do envio inicial (D-WELCOMELABELS)
- `welcomeLabels` em `SIGNUP_BY_BRAND` (domínio) e `signupWelcomeLabels`; `signupWelcome` usa o texto da marca quando
  existe. Teste em `test/signup.test.ts` (texto e `welcomeChoice` reconhecendo cada opção).

### CP-266 — 2026-11-06 — SICOOB da Botanika completo (D-REMESSA)
- Produção: Botanika `bankConvenio` = 5732360 ("código do cliente" enviado pelo Sr. Guilherme; auditoria). Com agência 4027
  e conta 90666987-1, o arquivo de Pix (Saques → Aprovados) já pode ser gerado. Confirmar o convênio no 1º teste na
  homologação do SICOOB (nenhum saque aprovado em 06/11). Sobre a Alelo: nome da mãe confirmado como essencial; o
  modelo do arquivo de crédito chega hoje pelo representante.

### CP-265 — 2026-11-06 — Cartão Alelo: nome da mãe e planilha de pedido de cartão (D-ALELOCARD)
- Migração `20261122090000_alelo_card`: `CreatorAccount.motherName` (trava `CreatorAccount_mother_name`) e
  `Creator.aleloCardRequestedAt`. Cadastro (pessoa física: nome da mãe obrigatório, `cleanMotherName`), aviso
  `MotherAsk` no portal (`setMyMotherName`), ficha mostra nome da mãe e cartão pedido. `src/lib/withdrawals/alelo.ts`
  (`aleloCardStatus`, `aleloCardSheet`) + rota POST `/admin/saques/alelo` + cartão em Saques; `src/lib/xlsx.ts`
  (planilha .xlsx sem biblioteca). Testes `test/integration/alelo.test.ts` e no cadastro.
- Produção: Botanika `bankAgency` 4027, `bankAccount` 90666987, dígito 1 (auditoria). Falta o convênio do SICOOB.
- Pendente: modelo do arquivo de crédito da Alelo (valores), com o representante.

### CP-264 — 2026-11-06 — Olist: forma de envio e de frete no pedido (D-OLISTSHIP)
- `Brand.olistShippingMethod` e `Brand.olistFreightForm` (migração `20261121090000_olist_shipping`, Botanika =
  "Correios Log+ Extrema" / "PAC CORREIOS LOG+"); `buildOlistOrder` manda `forma_envio` e `forma_frete`.
- Pendente: respostas do Guilherme sobre a Alelo (nome da mãe, matrícula/centro de custo, modelo do arquivo de crédito).

### CP-263 — 2026-11-05 — Olist: resposta real com "registros" em objeto; confere antes de criar (D-OLISTORDER)
- 1º pedido real (Fátima Beatriz, Botanika) ficou com "Olist recusou: erro sem mensagem": a leitura só aceitava
  `registros` em lista (exemplo da documentação). Agora aceita lista ou objeto, pesquisa o número "CC-…" antes de criar
  (nunca dois pedidos para o mesmo envio) e, sem mensagem de erro, guarda o começo da resposta no envio.
- Depois do deploy: reenviar o pedido da Fátima Beatriz pela fila (liga ao pedido se já tiver sido criado).

### CP-262 — 2026-11-05 — Olist parte 2: pedido automático e rastreio de volta (D-OLISTORDER)
- Migração `20261120090000_olist_orders`: `Brand.olistNatureId` (Botanika = 337803880) e `Shipment.olistOrderId/
  olistOrderNumber/olistSentAt/olistError`. `src/lib/olist/orders.ts`: `buildOlistOrder`, `sendOlistOrder` (fila
  `olist.order`, agendada em `approveShipment`), `trackOlistOrders` (fila `olist.track`, a cada 30 min) e
  `markShippedFromOlist` (sistema como autor). `olistCallRaw` no cliente. Cartão de Envios mostra "No Olist: pedido nº"
  ou o motivo. Campos conferidos na documentação oficial da API v2 (api-docs.erp.olist.com). Teste
  `test/integration/olist-orders.test.ts` (Olist falso).
- Próxima: teste real com o Álvaro (1 pedido aprovado → conferir no Olist → nota/etiqueta → rastreio volta).

### CP-261 — 2026-11-05 — Pergunta do envio inicial de volta (Revita e Botanika) e anexo que libera (D-WELCOMEASK, D-ATTACHRELEASE)
- `signupWelcome` volta (com `SIGNUP_WELCOME_BRANDS` e 1 produto de até 2 opções); formulário, `hero` e `submitSignup`
  restaurados; recibo RPA da Revita mantido. `attachAndRelease` em `src/lib/contracts/attachment.ts` (ficha → anexar).
- Produção: Isabela Martins Silva (Revita) com `welcomeVideos` 3 (kit), auditoria `creator.welcome_change`; falta liberar
  (anexar de novo depois do deploy ou "Já assinou" em Esperando assinatura).

### CP-260 — 2026-11-05 — Candidatas: aba "Esperando assinatura" e botão "Desistiu" (D-WAITSIGN)
- `ApplicationFilter` ganha `WAITING` (aprovada com `Creator.awaitingContractAt`); Aprovadas e `listCreators` deixam
  essas de fora. Contagem das abas ajustada. `UndoApproval` com o texto "Desistiu (não vai assinar)". Teste em
  `autentique-application.test.ts` (antes e depois de assinar).

### CP-259 — 2026-11-05 — Revita: 1 produto à escolha (Sérum ou Gel) e contratos novos (D-WELCOMEPICK)
- `welcomePreset` com 1 produto devolve as opções da marca; `presetProductIds` maior que `products` = opções (portal e
  `chooseKit`). Marcas: duas opções em "1 produto". Migração `20261119090000_revita_welcome_pick`: trava
  `Brand_welcome_sizes` (1 produto até 2), contratos INFLUENCER_PF_1/PJ_1 da Revita em versão nova, Revita
  `welcomeOneIds` = Sérum + Gel e kits de boas-vindas de 1 produto ainda não pedidos com as duas opções (auditoria).

### CP-258 — 2026-11-04 — Registro profissional sai do cadastro e da ficha (D-NOREGISTRY)
- Campo tirado do formulário do site, do `ProfileForm`, da leitura do perfil e da etiqueta do topo da ficha.
  `CreatorAccount.professionalId` continua; `updateProfile` sem a chave preserva o valor (teste ajustado).

### CP-257 — 2026-11-04 — Lembrete dos produtos parados em Envios (D-KITREMINDER)
- `src/lib/shipments/kit-reminder.ts` (público, disparo, envio na fila `kit.reminder`), `kitReminderMessage` no domínio,
  `kitReminderAction` e cartão "Lembrar quem ainda não escolheu os produtos" em Envios (permissão `creators.edit`).
  Teste `test/integration/kit-reminder.test.ts`.

### CP-256 — 2026-11-04 — Contrato assinado anexado na ficha e visto no portal (D-CONTRACTFILE)
- `Creator.contractFileId` → `File` (migração `20261118090000_contract_file`). `src/lib/contracts/attachment.ts`
  (permissão, PDF, auditoria, local do arquivo); ações `prepareContractUpload`/`attachContractAction` na ficha
  (upload direto ao bucket por link assinado, como a NF); rotas `/admin/creators/[id]/contrato-pdf` e
  `/portal/[marca]/contrato-pdf`; cartão "Contrato assinado (PDF)" na aba Contrato e "Meu contrato" no Início do portal.
- Produção: bucket privado `contratos` (PDF, 10 MB) criado. Teste `test/integration/contract-file.test.ts`.

### CP-255 — 2026-11-04 — Cadastro sem envio inicial; Revita com recibo RPA e Gel Creme (D-REVITASIGNUP)
- `submitSignup` não pede nem grava "Envio inicial:"; o formulário e o `hero` não montam mais as opções (`signupWelcome`
  removido). Aprovação continua com o seletor "Envio inicial" (padrão 1 produto). `signupPayoutHint(slug)` no domínio.
- Produção: Revita `welcomeOneIds` = Gel Creme Nano Retinal (auditoria `brand.welcome`).
- Contrato de teste da Vanessa (Revita, 04/11): parou em "Autentique: unavailable_credits" (trava ligada de novo às 13:49).

### CP-254 — 2026-11-04 — Cadastro: aviso do campo que falta (D-SIGNUPINVALID)
- Reproduzido: sem escolher "Vai receber como" (rádio `sr-only` com `required`), o navegador barra o envio sem aviso
  visível no iPhone. `onInvalidCapture` no formulário (`src/app/inscricao/form.tsx`) troca o balão do navegador por
  erro em vermelho no campo, rola até o primeiro e mostra o resumo no botão; some ao preencher.

### CP-253 — 2026-11-03 — Instagram: leituras espaçadas e pausa no limite da Meta (D-IGLIMIT)
- Produção: `instagram.profile` falhava ~50%/dia com "(#4) Application request limit reached" (03/11: 87 ok, 105 falhas,
  todas depois de ~40 min de leituras). Agora 2 min entre leituras, `maxAttempts` 6 e `RetryLaterError` na fila
  (`src/lib/jobs/queue.ts`): no limite, a tarefa e as pendentes do Instagram passam 1 hora para frente. Testes novos em
  `instagram.test.ts` e `jobs.test.ts`. Conferir em 04/11 se as leituras do dia fecham sem falhas.

### CP-252 — 2026-11-03 — Alergias saem da inscrição, da ficha e de Envios (D-NOALLERGY)
- Campo tirado do formulário do site (3 marcas), do perfil na ficha e do aviso no cartão de Envios. Coluna
  `CreatorAccount.allergies` continua (sem migração); `updateProfile` sem a chave preserva o valor (teste ajustado).

### CP-251 — 2026-11-03 — Senha provisória e correção do e-mail de login (D-ACCESSFIX)
- Ficha → "Acesso ao portal": mostra "Entra com: <e-mail>"; botão **Criar senha provisória** (mensagem pronta para WhatsApp);
  **Corrigir e-mail de login** (Supabase + `User.email` + `CreatorAccount.email`). Coluna `User.mustChangePassword`
  (migração `20261117090000_temp_password`): portal e /conta mandam para `/entrar/nova-senha?provisoria=1` até ela trocar.
- Editar contato na ficha não troca mais o e-mail de quem já tem login: aponta para "Corrigir e-mail de login".
- Testes de integração novos em `access.test.ts`. Feito também no CP-252.

### CP-250 — 2026-11-01 — Link de assinatura do Autentique e diagnóstico das aprovadas presas
- **Diagnóstico (banco, 2026-11-01):** 28 creators esperando contrato (25 Revita, 2 Botanika, 1 VermeFree). Revita: 12
  sem contrato por **falta de créditos no Autentique** (`unavailable_credits`), 6 escolheram empresa sem CNPJ, 1 sem CPF
  válido; 6 Revita e 2 Botanika com contrato enviado só por e-mail, **sem link** (defeito). VermeFree: falta publicar o
  texto "Influencer · pessoa física (CPF)".
- **Feito:** o Autentique só devolve link para quem assina pelo link; quem recebe por e-mail vem sem link, e o sistema
  não mandava o WhatsApp nem mostrava "Assinar o contrato" no portal. Agora o sistema pede o link
  (`createLinkToSignature`) ao enviar e, na conferência periódica, para contratos já enviados sem link (salva e agenda
  o WhatsApp). As 6 da Revita sem CNPJ passaram a pessoa física direto no banco (auditoria `creator.payout_type`,
  pedido do responsável). Teste em `test/integration/autentique-application.test.ts`.
- **Pendente:** desligar a trava da Revita (libera as 25) até comprarem créditos no Autentique; publicar o contrato da
  VermeFree; CPF da creator Fátima Beatriz.
- **Próxima:** Olist parte 2 quando chegarem as respostas do Álvaro.

### CP-249 — 2026-10-30 — Autentique da Revita ligado (chave na Vercel)
- **Feito:** chave da API do Autentique da Revita guardada na Vercel como variável secreta própria
  `AUTENTIQUE_TOKEN_REVITA_DERMA` (só produção), sem mexer na `AUTENTIQUE_TOKENS` da Botanika e da VermeFree. O sistema
  lê primeiro a variável da marca (`AUTENTIQUE_TOKEN_<SLUG>`), depois o JSON. Teste em `test/autentique.test.ts`.
- **Pendente:** depois do deploy, ligar a trava da Revita em Candidatas → "Contrato na aprovação" e fazer uma aprovação
  de teste; conferir em Marcas → Revita os produtos do envio inicial.
- **Próxima:** Olist parte 2 quando chegarem as respostas do Álvaro.

### CP-248 — 2026-10-30 — Revita: regras do contrato novo para todas (D-REVITARULES)
- **Feito:** migração `20261116090000_revita_rules`: a Revita libera com **R$ 100 de comissão** acumulada (influencer e
  prescritor; versões de contrato com comissão também), saque pedido **do dia 5 ao 15** e pagamento **do dia 20 ao 25**
  (`Brand.withdrawalPayFromDay/withdrawalPayByDay`), produtos pelas vendas do mês a partir de **novembro**: R$ 1.000 → 1,
  R$ 2.000 → 2 (`REVITA_TIERS`, `tierTables` por marca). Contrato sem prazo: na Revita não há aviso de "contrato
  vencendo"; o "Parou de vender" (60 dias) diz que a parceria se encerra com 2 meses sem venda (a Gestão decide). Os
  textos de saque (portal, tutorial, aviso de comissão liberada, inscrição) e os lembretes da equipe (Gestão no dia
  seguinte ao fim do pedido; Pagamento 2 dias antes do prazo do Pix e no prazo) seguem os dias de cada marca. Testes:
  `test/revita-rules.test.ts` e `test/integration/withdrawal-reminders.test.ts`.
- **Pendente:** chave da API do Autentique da Revita; ligar a trava da Revita depois.
- **Próxima:** Olist parte 2 quando chegarem as respostas do Álvaro.

### CP-247 — 2026-10-30 — Revita: 4 contratos, envio inicial no cadastro e 1º pedido com os produtos (D-WELCOMECHOICE)
- **Feito:** os 4 contratos da Influencer da Revita (CPF/CNPJ × Sérum Pepti Code, 1 produto, ou Kit Revita, Sérum + Gel
  em Creme com 3 vídeos) publicados pela migração `20261115090000_revita_contracts` (modelos `INFLUENCER_PF_1/_2`,
  `INFLUENCER_PJ_1/_2`; campos novos `{{RAZAO_SOCIAL}}` e `{{CNPJ}}`); o envio escolhe o modelo do envio inicial, senão
  o de CPF/CNPJ, senão o do tipo. Em Marcas, "Envio inicial" guarda os produtos de cada opção (`Brand.welcomeOneIds/
  welcomeTwoIds`, migração `20261114090000_welcome_choice`; na Revita a migração já marca o Sérum e o Gel quando acha um
  produto com cada nome). Com as duas opções, o cadastro do site pergunta "Seu envio inicial" (obrigatório), a
  aprovação já vem com a escolha dela e, ao assinar, o 1º pedido nasce com esses produtos (`KitGrant.presetProductIds`;
  ela só confere o endereço e envia). Corrigido: o botão da aprovação agora segue a trava da marca (D-CONTRACTSWITCH).
  Testes: `contract-text`, `kits`, `autentique-application` e `signup` (integração).
- **Pendente:** chave da API do Autentique da Revita (não a senha); conferir em Marcas → Revita os produtos do envio
  inicial; ligar a trava da Revita quando a chave estiver guardada. Parte 2: regras da Revita pelo contrato.
- **Próxima:** Revita parte 2 (saque do dia 5 ao 15, mínimo R$ 100, produto a cada R$ 1.000/2 com R$ 2.000, aviso de
  2 meses sem venda).

### CP-246 — 2026-10-30 — Trava do contrato também pela Gestão da marca, em Candidatas
- **Feito:** a chave "Contrato na aprovação" (D-CONTRACTSWITCH) passa a poder ser ligada/desligada pela Gestão da
  marca (ex.: a Fátima, só Revita) além do super admin, e aparece no topo de Candidatas para a marca escolhida (Marcas
  continua para o super admin). Teste ajustado em `test/integration/autentique-application.test.ts`.
- **Próxima:** Olist parte 2 quando chegarem as respostas do Álvaro.

### CP-245 — 2026-10-30 — Data de nascimento obrigatória no cadastro (D-BIRTHREQ)
- **Feito:** no cadastro do site (`/inscricao/[marca]`, as 3 marcas), a data de nascimento deixou de ser opcional: sem
  ela o envio não passa ("Preencha este campo."). Vai para a conta e para as respostas que a Ana lê. Testes atualizados
  (`signup`, `cnpj`, `profile` e `test/integration/signup.test.ts`).
- **Próxima:** Olist parte 2 quando chegarem as respostas do Álvaro.

### CP-244 — 2026-10-30 — Chave da trava do contrato por marca (D-CONTRACTSWITCH)
- **Feito:** pedido da Fátima (áudio): enquanto o Autentique não funciona (falta a validação do contrato lá), as
  aprovadas seguem o fluxo de antes. Em Marcas, cada marca tem "Contrato na aprovação" com a trava ligada (padrão) ou
  desligada (`Brand.contractLock`, migração `20261113090000_contract_lock_switch`; só super admin; auditoria
  `brand.contract_lock`). Desligada: aprovar cria o cupom na Shopify e libera a plataforma na hora; ao desligar, quem
  está esperando o contrato é liberado (contrato em aberto cancelado no Autentique, cupom, plataforma e mensagem). Em
  Candidatas o botão segue a chave. Teste em `test/integration/autentique-application.test.ts`.
- **Pendente:** o responsável desligar a trava nas marcas (Marcas → Contrato na aprovação) e saber da Fátima o que falta
  validar no Autentique; depois religar.
- **Próxima:** Olist parte 2 quando chegarem as respostas do Álvaro.

### CP-243 — 2026-10-30 — Recusada volta para Pendentes (D-REOPENAPP)
- **Feito:** caso do Paulo Regis (prescritor, Botanika): cadastrou-se pelo site em 23/10 (conta com login) e a inscrição
  foi recusada no mesmo dia; ao tentar de novo, o CPF travava ("já tem acesso ao portal"). A inscrição dele voltou para
  Pendentes direto no banco (auditoria `application.reopened`, ator `claude:reopen`). Para os próximos casos, em
  Candidatas → Recusadas, a Gestão tem "Voltar para Pendentes" (só recusada; fica na auditoria). Teste em
  `test/integration/applications.test.ts`.
- **Próxima:** Olist parte 2 quando chegarem as respostas do Álvaro.

### CP-242 — 2026-10-29 — Novo envio para qualquer creator, desfazer aprovação, lembretes do contrato e aviso do 1º produto
- **Feito:** (1) **D-SHIPANYONE**: em Envios → Novo envio, qualquer creator ativa pode ser escolhida (Gestão, Envio e
  super admin); sem endereço no portal, abrem os campos (CEP preenche o resto) e o endereço vai no envio e fica salvo
  na conta dela. (2) **D-UNDOAPPROVAL**: em Candidatas → Aprovadas, "Desfazer aprovação (não assinou)" com motivo:
  contrato cancelado no Autentique, cupom reservado liberado, creator Desligada (nada apagado), candidatura em
  Recusadas, e o botão do WhatsApp com a mensagem de recusa. (3) **D-CONTRACTREMIND**: contrato sem assinar ganha
  lembrete no WhatsApp da marca no dia 3 e no dia 7 (com o link, das 9h às 20h, uma vez cada; colunas
  `ContractRequest.reminder3At/reminder7At`, migração `20261112090000_contract_reminders`); do dia 7 em diante entra em
  Ações como "Contrato sem assinar" (Gestão). (4) **D-FIRSTKITNOTICE**: em Envios, só para o super admin, "Avisar
  creators com 1º pedido liberado (N)" com o texto e os nomes; só dispara no clique, uma mensagem a cada 45 s, para
  quem ainda não pediu (`src/lib/shipments/first-kit-notice.ts`). Testes: `shipments`, `autentique-application`,
  `first-kit-notice` (integração) e `actions`.
- **Pendente:** OK do responsável nos textos do lembrete e do aviso do 1º produto; os 2 textos de contrato da
  Influencer que a Vanessa vai mandar; planilha/comprovantes da Juci para o saldo de abertura (D-OPENFLOW).
- **Próxima:** Olist parte 2 quando chegarem as respostas do Álvaro.

### CP-241 — 2026-10-29 — Olist ERP (Botanika), parte 1: estoque só leitura (D-OLIST)
- **Feito:** token da API v2 do Olist ERP da Botanika na variável secreta `OLIST_TOKENS` (Vercel, só produção; JSON por
  slug). Catálogo da Shopify passa a guardar o SKU (`Product.sku`); a cada 30 min (`olist.stock`) o saldo dos produtos
  do pedido das creators é lido no Olist pelo SKU (`Product.stockQty/stockSyncedAt/stockError`, migração
  `20261111090000_olist_stock`). Zerado aparece "sem estoque" e não pode ser escolhido (portal e servidor); com 20 ou
  menos, aviso diário no WhatsApp de Envio e Gestão. Em Marcas, cada produto mostra SKU e estoque do Olist (ou o
  motivo de não achar). Cliente em `src/lib/olist/client.ts`. Testes: `test/olist.test.ts`,
  `test/integration/olist-stock.test.ts`.
- **Pendente:** respostas do Álvaro (natureza de operação, valor, situação, transportadora, SKUs) para a parte 2
  (pedido automático no Olist e rastreio de volta); segundo token que o responsável vai mandar.
- **Próxima:** Olist parte 2 quando chegarem as respostas.

### CP-240 — 2026-10-29 — Termo e contrato do portal: a trava sai depois do aceite
- **Problema (teste da Vanessa com o Gabriel):** ao aceitar o termo, o aceite era gravado mas a tela do termo
  continuava (em todas as abas) até recarregar a página: a trava fica na moldura (layout) do portal e o redirecionamento
  da ação não a recarregava.
- **Feito:** `revalidatePath(/portal/<marca>, "layout")` antes do redirecionamento no aceite do termo e na assinatura do
  contrato no portal (docs do Next: revalidar antes do `redirect`).
- **Próxima:** perguntar ao responsável.

### CP-239 — 2026-10-29 — Autentique pela variável segura da Vercel (D-AUTENTIQUEENV)
- **Feito:** a chave do Autentique de cada marca também é lida da variável `AUTENTIQUE_TOKENS` (Vercel, só produção,
  tipo secreto; JSON por slug), quando não há conexão salva em Integrações (que continua valendo primeiro). Gravadas as
  chaves da Botanika e da VermeFree (enviadas pelo responsável); nada no repositório. Integrações mostra "Conectado
  pela chave guardada na Vercel". Sem o modelo de pessoa física/empresa publicado, o contrato usa o texto do tipo
  (Influencer). De hora em hora, quem espera o contrato e ainda não tem nenhum enviado é tentado de novo (as travadas
  pelo CP-238 recebem o contrato sozinhas). Testes em `test/autentique.test.ts` e
  `test/integration/autentique-application.test.ts`.
- **Próxima:** conferir no ar o primeiro contrato enviado; textos dos 2 modelos da Influencer.

### CP-238 — 2026-10-29 — Aprovar sempre trava até o contrato; cupom só com letras (D-CONTRACTLOCK, D-COUPONLETTERS)
- **Feito (pedidos da Vanessa e do responsável):** aprovar em Candidatas sempre deixa a creator esperando o contrato
  (portal, cupom e pedido travados), com ou sem Autentique. Libera quando ela assina no Autentique ou quando a Gestão
  clica "Contrato assinado (fora do Autentique)" na aba Aprovadas (`confirmSignedOutside`: contrato vale do dia,
  cancela o Autentique aberto e roda a ativação). Migração `20261110090000_contract_lock`: aprovadas desde 26/10 sem
  contrato assinado no Autentique voltam a esperar (o cupom delas continua) e recebem o contrato pela fila. Ativação
  e contrato usam o cupom que ela já tem quando não há cupom reservado. Cupom só com letras no cadastro (o campo tira
  os números) e na aprovação; a sugestão vem sem números; cupom reservado conta como em uso no cadastro. Testes
  ajustados (aprovar → "Contrato assinado").
- **Pendente do responsável:** colar a chave do Autentique em Integrações (Botanika e VermeFree); o sistema não
  alcança o banco nem a Vercel daqui para gravar.
- **Próxima:** perguntar ao responsável.

### CP-237 — 2026-10-29 — Botanika: Tri[Mg] e Whey 455 g (3 sabores) no pedido da creator (D-KITOPTIONS)
- **Feito (pedido do responsável):** migração `20261109090000_botanika_kit_options` marca como opção do pedido da
  Botanika o Tri[Mg] Complex e o Whey Balance 455 g Chocolate, Sem Sabor e Cappuccino (pelos ids da Shopify; os já
  marcados, Hair e TetraVit, continuam; auditado). Fotos do Whey nos 3 sabores em `public/produtos/` (da loja).
- **Próxima:** perguntar ao responsável.

### CP-236 — 2026-10-29 — Pedidos (prêmios) e Loja em abas separadas (D-SHOPTAB)
- **Feito:** aba nova **Loja** (`/portal/[marca]/loja`): comprar com o saldo (mesmo `ShopPicker`), aviso quando o saldo
  é R$ 0 (produtos e preços ficam visíveis) e "Minhas compras". Aba **Pedidos** reorganizada: "Liberado para você pedir"
  no topo (sempre aberto), "Seu próximo produto" sempre que houver progresso, "Seus prêmios" (histórico dos kits com a
  situação: liberado, em aprovação, enviado…), endereço e "Meus envios" com etiqueta (1º pedido, Prêmio, Loja, Envio da
  equipe). No celular a Loja fica em "Mais". Sem mudança no banco.
- **Próxima:** perguntar ao responsável.

### CP-235 — 2026-10-29 — Primeiro envio para quem nunca recebeu e "Seu próximo produto" (D-FIRSTKIT, D-KITPROGRESS)
- **Diagnóstico:** o pedido só aparece com um kit liberado (`KitGrant`). Creators que vieram das planilhas e nunca
  receberam produto não tinham kit de boas-vindas (ele nasce só na aprovação/assinatura) e, sem início da meta
  (`goalStartAt`), nunca ganhavam o produto da meta de R$ 1.000. O "+" travado era a visualização da equipe ("ver
  como"), que é só leitura (D-VIEWAS).
- **Feito:** migração `20261108090000_first_kit`: creator ativa sem nenhum envio e sem nenhum kit ganha 1 produto de
  boas-vindas; nas marcas sem a tabela mensal, quem não tinha início da meta começa hoje (auditado). Aba Pedidos: sem
  produto liberado, o quadro "Seu próximo produto" (Botanika: vendas do mês e quanto falta para a próxima faixa, com a
  tabela; outras: a janela da meta, vendido e quanto falta). No "ver como", aviso de que os botões ficam travados.
  Teste: `test/integration/kit-progress.test.ts`, `test/tier-kit.test.ts`.
- **Observação:** na Botanika o quadro aparece a partir de novembro (tabela mensal desde 2026-11).
- **Próxima:** perguntar ao responsável.

### CP-234 — 2026-10-29 — Lembretes dos saques no WhatsApp da equipe (D-WDREMIND)
- **Feito:** `src/lib/notifications/withdrawals.ts` (worker): a partir das 9h, quem é Pagamento recebe os saques
  aprovados sem pagar nos dias 13 ("faltam 2 dias") e 15 ("vence hoje") e, depois do 15, todo dia ("atrasados"), com
  nome, valor, total e o link de Saques; quem é Gestão recebe no dia 11 os saques pedidos esperando a aprovação. Sem
  nada pendente, nada sai; uma mensagem por marca, dia e pessoa (`SummaryRun`). Textos em
  `src/domain/shipping-alert.ts`. Teste: `test/integration/withdrawal-reminders.test.ts`. Sem mudança no banco.
- **Pendente do responsável:** WhatsApp da Juci e da Ana cadastrado em Equipe.
- **Próxima:** fila das telas da equipe concluída; perguntar ao responsável a próxima tarefa (Olist quando houver
  contrato; textos dos 2 contratos da Influencer).

### CP-233 — 2026-10-29 — Sem a escolha de 1 ou 2 produtos no cadastro; 2 modelos de contrato (D-CONTRACTFLOW)
- **Feito (pedido do responsável):** o cadastro do site não pergunta mais "Seu primeiro envio"; o envio inicial volta a
  ser escolhido pela gestora na aprovação (1 produto por padrão, ou 2 produtos + 3 vídeos). A Influencer passa a ter
  2 modelos de contrato: `INFLUENCER_PF` (pessoa física) e `INFLUENCER_PJ` (empresa), pela escolha "Vai receber como".
  Fluxo de assinatura e acesso à plataforma igual ao CP-231. Migração `20261107090000_contract_models_pf_pj` (os 4
  tipos antigos seguem aceitos na trava, sem uso). Testes ajustados.
- **Pendente do responsável:** os 2 textos de contrato da Influencer (CPF e CNPJ).
- **Próxima:** 6) lembrete da Juci no dia 15 com saques aprovados sem pagar.

### CP-232 — 2026-10-29 — Rastreio e avisos de envio para a creator (D-TRACKING)
- **Feito:** link do rastreio no domínio (`src/domain/tracking.ts`): Correios no site dos Correios; Jadlog, Loggi,
  Melhor Envio (e código fora do padrão dos Correios) no Melhor Rastreio. "Marcar enviado" com a transportadora em
  lista. Aviso "Seus produtos foram enviados" passa a listar os produtos e levar o link do rastreio. Equipe marcou
  "entregue": aviso "Seus produtos chegaram!" lembrando o cupom. 10 dias depois do envio sem "Recebi": aviso "Seus
  produtos chegaram?" uma vez (`src/lib/shipments/reminders.ts`, no worker; só envios de até 14 dias). Em Envios, o
  filtro "Sem Recebi há 10+ dias". Tipos de aviso novos na trava `Notification_valid` (migração
  `20261106090000_shipment_notices`). Testes em `test/shipments.test.ts` e `test/integration/shipments.test.ts`.
- **Conferir no ar:** abrir um link do Melhor Rastreio (o formato `/rastreio/<código>` não pôde ser testado daqui).
- **Próxima:** 6) lembrete da Juci no dia 15 com saques aprovados sem pagar.

### CP-231 — 2026-10-29 — Contrato depois da aprovação, nos 4 modelos (D-CONTRACTFLOW)
- **Feito:** cadastro do site com "Vai receber como" (pessoa física ou empresa; CNPJ só para empresa) e "Seu primeiro
  envio" (1 produto ou 2 produtos + 3 vídeos), gravados na candidatura (`payoutAnswer`, `welcomeAnswer`) e já
  marcados na aprovação. Nas marcas com Autentique, aprovar cria a creator esperando o contrato
  (`Creator.awaitingContractAt`), com o cupom só reservado (`pendingCouponCode`/`pendingDiscountBps`, travas
  `Creator_pending_coupon` e `Creator_pending_coupon_once`), sem cupom na Shopify nem kit; a tarefa
  `autentique.creator_contract` (gravada na aprovação) manda o contrato no modelo certo: Influencer em 4 textos novos
  em Contratos (`INFLUENCER_PF_1/PF_2/PJ_1/PJ_2`, trava `ContractDocument_valid` ampliada), Prescritor e UGC no texto do
  tipo. Portal travado com "Sua parceria foi aprovada: assine o contrato" (link). Assinou: contrato vale da assinatura,
  e a ativação cria o cupom na Shopify (tenta de novo se falhar), libera o kit de boas-vindas (1 ou 2), destrava o portal
  e manda a mensagem de aprovação ("parceria ativa", aviso `PARTNERSHIP_ACTIVE`) no portal, WhatsApp e e-mail.
  Candidatas: aprovar não espera mais a assinatura (D-AUTENTIQUE2 substituída); o quadro do contrato fica na aba
  Aprovadas (conferir, reenviar). Migração `20261105090000_contract_flow`. Teste:
  `test/integration/autentique-application.test.ts`.
- **Pendente do responsável:** os 2 textos de contrato da Influencer, CPF e CNPJ (publicar em Contratos; antes eram 4, ver CP-233); chave do Autentique da
  Botanika, VermeFree e Revita em Integrações.
- **Próxima:** 5) rastreio clicável e aviso "kit enviado" para a creator.

### CP-230 — 2026-10-29 — WhatsApp de quem é Envio: envios novos e parados (D-SHIPALERT)
- **Feito:** `src/lib/notifications/shipping.ts` (worker a cada minuto): das 9h às 20h, um resumo por hora dos envios que
  entraram em "Preparando" (`Shipment.staffNotifiedAt`, migração `20261104090000_shipment_staff_alert`, os que já
  existiam ficam marcados) e, todo dia a partir das 9h, a lista dos parados em "Preparando" há 3 dias corridos ou mais
  (desde a aprovação do pedido ou o registro). Só para quem tem a função Envio na marca, com o WhatsApp cadastrado em
  Equipe; marca com WhatsApp ligado. `SummaryRun` evita repetir; falha do n8n tenta de novo. Textos em
  `src/domain/shipping-alert.ts`. Teste: `test/integration/shipping-alerts.test.ts`.
- **Pendente do responsável:** WhatsApp do Álvaro cadastrado em Equipe (sem ele, nada é enviado).
- **Próxima:** 5) rastreio clicável e aviso "kit enviado" para a creator.

### CP-229 — 2026-10-29 — Planilha dos envios (D-SHIPCSV)
- **Feito:** "Baixar planilha" em Envios (`/admin/envios/csv`): a situação escolhida na tela e o período opcional pela
  data do pedido (dias de São Paulo), da marca do topo. Uma linha por envio: data, situação, tipo (boas-vindas, meta,
  kit do mês, loja com saldo, avulso), creator, @, CPF/CNPJ, telefone, e-mail, endereço em colunas, produtos,
  quantidade, custo, frete, transportadora, rastreio, enviado/entregue em e dias desde o pedido. Mesmo formato do CSV de
  vendas (";", acentos no Excel). Só quem vê o endereço (Envio, Gestão, super admin). Testes em
  `test/shipments-csv.test.ts` e `test/integration/shipments.test.ts`.
- **Próxima:** 4) WhatsApp do Álvaro quando um envio vai para "Preparando" + lembrete de envio parado há 3 dias.

### CP-228 — 2026-10-29 — Contrato pelo Autentique na candidatura (D-AUTENTIQUE2)
- **Feito:** (selo em `src/domain/contract-status.ts`) conexão do Autentique de volta em Integrações (chave cifrada; a de antes foi descartada em D-D4SIGN, então
  precisa colar de novo). `ContractRequest` passa a servir à candidata (`applicationId`, `creatorId` opcional, `rateBps`,
  `signLink`, `linkSentAt`; `CreatorApplication.contractError`; travas `ContractRequest_target`,
  `ContractRequest_rate_bps`, `ContractRequest_one_open_per_application`; migração `20261103090000_autentique_application`).
  Cadastro do site grava a tarefa `autentique.application_contract` na mesma transação: gera o PDF do tipo escolhido
  (versão de contrato mais nova do tipo), com o cupom sugerido e o padrão da marca, manda pelo Autentique (e-mail) e
  agenda o link no WhatsApp da marca (9h–20h, texto aprovado). Conferência a cada 5 min (`autentique.check`) e
  "Conferir agora". Candidatas: selo "contrato não enviado/não assinado/assinado/recusou", quadro do contrato com
  "Enviar contrato"/"Reenviar contrato" (cancela o anterior no Autentique), aprovar só depois de assinado e com os
  valores do contrato (contrato liga à creator; vigência da assinatura). Recusar cancela no Autentique e abre o
  WhatsApp com a mensagem de recusa (botão). Hunter vê "contrato assinado/não assinado" em Minhas indicações. Revita
  (sem Autentique) segue D-D4SIGN. Testes: `test/autentique.test.ts`, `test/integration/autentique-application.test.ts`,
  `autentique-connect.test.ts`.
- **Próxima:** responsável cola a chave do Autentique da Botanika e da VermeFree em Integrações; depois segue a fila das
  telas da equipe (3) planilha dos envios).

### CP-227 — 2026-10-29 — Etiqueta e declaração de conteúdo (D-LABEL)
- **Feito:** endereço de envio (remetente) por marca em Marcas (`Brand.shipFrom`, trava `Brand_shipFrom`, migração
  `20261102110000_brand_ship_from`); página `/imprimir/envios` (fora do painel, A4): etiquetas 4 por folha (destinatário
  grande, remetente embaixo) e uma declaração de conteúdo dos Correios por envio (remetente com CNPJ, destinatário com
  CPF/CNPJ, itens com o valor de custo, totais, peso em branco, texto da declaração e assinatura). Em Envios: botão
  "Imprimir etiquetas e declarações" (todos em Preparando) e "Etiqueta e declaração" em cada envio. Quem imprime:
  quem vê o endereço (Envio, Gestão, super admin).
- **Falta (responsável):** cadastrar o endereço de envio de cada marca em Configurações → Marcas.
- **Próxima:** item 3, planilha dos envios.

### CP-226 — 2026-10-29 — Campanha do link e "Como conheceu a marca?" (D-ORIGIN parte 2)
- **Feito:** o link do cadastro aceita `?origem=etiqueta` (ex.: `/inscricao/botanika?origem=stories-outubro`); a
  inscrição guarda `campaignTag` e a resposta opcional "Como conheceu a marca?" (`heardFrom`; lista padrão com "Outro:
  texto"); trava `CreatorApplication_campaign` (migração `20261102100000_application_campaign`). Aparece em Candidatas
  ("Veio de"), na ficha ("Veio de ... · campanha X · conheceu por: Y") e no Desempenho → Origem, onde o cadastro do site
  se abre por campanha. Dica de como montar o link em Hunters → "Formulário de inscrição".
- **Testes:** `test/origin.test.ts`, `test/integration/signup.test.ts`, `test/integration/origin.test.ts`.
- **Próxima:** fila das telas da equipe (item 2: etiqueta e declaração de conteúdo).

### CP-225 — 2026-10-29 — Candidatas: "Veio de" em destaque para quem aprova (D-ORIGIN)
- **Pedido do responsável:** quem aprova (ex.: Fátima na Revita) precisa ver de qual hunter a candidata veio na hora de
  decidir. Feito: coluna "Veio de" com selo "Hunter: Nome" (cor da marca); código digitado que não bate com nenhum
  hunter aparece em amarelo ("código X não encontrado"), e formulário de hunter sem código como "Hunter não
  informado"; no cartão aberto, faixa "Veio pela hunter Fulana (link x)". O atalho "trazidas por hunter" conta
  também esses casos.

### CP-224 — 2026-10-29 — De onde veio cada creator (D-ORIGIN, parte 1)
- **Feito:** origem pela inscrição aprovada (formulário Hunter, Captação, cadastro do site, equipe, prospecção; hunter
  pelo link/código) ou marcada à mão pela Gestão na ficha para quem não tem inscrição (`Creator.originKind`,
  `originHunterId`, `originNote`, trava `Creator_origin`; migração `20261102090000_creator_origin`). Na ficha:
  "Veio de". Na lista de Creators: "veio de" em cada linha e filtro por origem/hunter. Desempenho → aba "Origem":
  inscritas, aprovadas, ativas, quantas venderam e vendas do mês por origem e por hunter. Vê: Gestão, Leitura e
  super admin (`performance.view`).
- **Testes:** `test/origin.test.ts`, `test/integration/origin.test.ts`.
- **Próxima:** parte 2 (etiqueta de campanha e "Como conheceu a marca?").

### CP-223 — 2026-10-29 — "Precisa de você" por função (D-NEEDSROLE)
- **Feito:** revisão das telas do Álvaro (Envio), Juci (Pagamento) e Leitura com os usuários de teste. O "Precisa de
  você" do Início passa a mostrar só o que a pessoa resolve (`src/lib/staff/needs.ts`): Pagamento vê saques aprovados e
  aberturas; Envio, envios; Gestão, tudo o que já via. Quem só lê vê "Pendências da equipe".
- **Testes:** `test/staff-needs.test.ts`.
- **Próxima:** etiqueta e declaração de conteúdo.

### CP-222 — 2026-10-29 — Instagram da Revita ligado (D-INSTAGRAM)
- **Feito:** com o responsável na Meta: a Revita compartilhou a página e o @revitaderma.br com o portfólio Smarter
  ADS; atribuídos ao CreatorClub; testado (posts que marcam a marca aparecem). Migração
  `20261101100000_instagram_revita`. Aprendizado: além do Instagram, o usuário do sistema precisa da página do
  Facebook ligada a ele.
- **Falta:** VermeFree (Instagram fora do ar por denúncia; recurso feito).

### CP-221 — 2026-10-28 — Instagram: leitura diária, aba no Desempenho e quadro na ficha (D-INSTAGRAM)
- **Feito:** na Meta, com o responsável: app "Creator Club" (1512671070687204), usuário do sistema CreatorClub com a
  página e o @botanikabrasil; token na Vercel (`META_SYSTEM_TOKEN`); testado no navegador: lê o @botanikabrasil,
  outro perfil (business_discovery) e os posts que marcam a marca. Código: `src/lib/instagram/` (API, leitura diária a
  partir das 4h, uma pessoa a cada 30 s; ranking); tabelas `InstagramSnapshot` (só inserção), `InstagramPost`,
  `InstagramTag`, `Brand.instagramUserId` (Botanika ligada na migração `20261101090000_instagram`); aba "Instagram"
  em Desempenho; quadro "Instagram" na ficha (aba Conteúdo); queda de 40% no resumo semanal. Só a equipe vê; só
  creators ativas.
- **Testes:** API simulada (limite, perfil não lido, páginas), integração (leitura, ranking, ficha, agendamento, travas).
- **Próxima:** VermeFree e Revita na Meta; conferir a primeira leitura em produção.

### CP-220 — 2026-10-28 — Instagram: decisões e contas (M5.3, D-INSTAGRAM)
- **Feito:** `src/domain/instagram.ts` (engajamento em pontos-base, posts por semana, último post, melhor formato,
  queda de 40% em 30 dias contra os 90 anteriores, venda por mil seguidores, cupom na legenda, crescimento) e testes.
- **Próxima:** token da Meta; depois o plano da leitura diária e das telas.

### CP-219 — 2026-10-28 — P3 fechado (só documentação)
- **Feito:** os links `/r/` do app antigo não são mais usados (resposta do responsável); P3 marcado como feito.

### CP-218 — 2026-10-28 — Olist e Alelo: decididos e bloqueados (só documentação)
- **Feito:** respostas do responsável registradas: estoque pelo Olist só leitura nas 3 marcas (M5.2) e Alelo para PF
  sem chave Pix (D-ALELOPF). Os dois esperam contrato das marcas.
- **Próxima:** perguntar ao responsável a próxima tarefa.

### CP-217 — 2026-10-28 — Retorno SICOOB: pagos, agendados e recusados (D-RETORNO)
- **Feito:** `parseRetorno` em `src/domain/cnab240.ts` (códigos G059 do guia, "Seu Número" = saque, data e valor
  reais); `src/lib/withdrawals/retorno.ts` (`retornoPreview`, `applyRetorno`); bloco "Retorno do banco" em Saques →
  Aprovados: o Pagamento escolhe o arquivo, confere a prévia e confirma. "00" = pago (mesmo passo do botão);
  "BD" = agendado; "PD" = pendente de assinatura; recusa = sai da remessa, motivo no cartão do saque, aviso
  `WITHDRAWAL_BANK_REJECTED` no portal; nova remessa limpa o resultado. Trava `Withdrawal_bank_result`
  (migração `20261031090000_remittance_return`).
- **Testes:** unitários do leitor; integração (agendado → pago, subir de novo não repete, recusado avisa uma vez e
  volta na próxima remessa, trava).
- **Falta:** conferir com um retorno real do SICOOB (o leiaute foi montado pelo guia).

### CP-216 — 2026-10-28 — Remessa SICOOB de Pix, CNAB 240 (D-REMESSA)
- **Feito:** `src/domain/cnab240.ts` (leiaute do guia SICOOB, conferências e linhas de 240 posições);
  `src/lib/withdrawals/remessa.ts` (gera, marca os saques, número sequencial por marca, tira da remessa);
  `PaymentRemittance` (só inserção, RLS) e `Withdrawal.remittanceId`, migração `20261030090000_payment_remittance`;
  bloco "Remessa SICOOB (Pix)" em Saques → Aprovados; conta no SICOOB em Marcas.
- **Falta (responsável/equipe):** preencher em Marcas o convênio CNAB 240, agência e conta da Botanika; testar o arquivo
  na homologação do SICOOB (pontos a confirmar com o banco: tipo de conta "01" no Pix por chave e a densidade "01600").
- **Depois:** ler o arquivo de retorno do SICOOB (pagos/rejeitados sozinhos); Alelo para PF.
- **Verificado:** testes (unitários e de integração), typecheck, build, migração sem divergência e captura.

### CP-215 — 2026-10-28 — Cadastro PJ: regime tributário e endereço do CNPJ (D-PJADDR)
- **Feito:** regime no cadastro (`CreatorAccount.taxRegime`, migração `20261029180000_tax_regime`, trava
  `CreatorAccount_taxRegime`); `src/domain/cnpj.ts` e `src/lib/cnpj/lookup.ts` (BrasilAPI); o formulário preenche e
  trava o endereço do CNPJ; `submitSignup` e `updateMyAddress` conferem CEP e número fora do MEI.
- **Observação:** a sessão do Claude não alcança a BrasilAPI (rede); os testes usam respostas simuladas e a prévia usou
  uma consulta falsa. O servidor da Vercel consulta normalmente.
- **Próximo da reunião:** remessa SICOOB (CNAB 240, Pix); Alelo (depende dos contratos separados).
- **Verificado:** testes (unitários e de integração), typecheck, build, migração sem divergência e capturas.

### CP-214 — 2026-10-28 — Aviso de 45 dias sem vendas na Botanika (D-IDLE45)
- **Feito:** `Brand.idleNoticeDays` (Botanika = 45) e aviso `IDLE` na rodada diária dos avisos (portal, WhatsApp ou
  e-mail), uma vez por período parado; trava `Notification_valid` com o tipo novo; migração `20261029150000_idle_notice`.
- **Espera:** encerramento automático em 60 dias (parecer jurídico da Dra. Carolina, pelo Guilherme).
- **Próximo da reunião:** cadastro PJ (regime tributário, endereço = CNPJ, MEI exceção); remessa SICOOB; Alelo.
- **Verificado:** testes (unitários e de integração), typecheck, build e migração sem divergência.

### CP-213 — 2026-10-28 — Papel "Leitura" para Admin Botanika e Guilherme (D-VIEWER)
- **Feito:** `StaffRole.VIEWER` (migração `20261029120000_viewer_role`), permissões só de ver (creators, vendas, saques,
  envios, Desempenho, dados pessoais e fiscais); permissão nova `performance.view` para o Desempenho; "Leitura" nos
  convites, em Equipe e no texto do convite. Conferido na prévia: as telas abrem sem botões de aprovar, pagar ou editar.
- **Falta (responsável):** gerar o convite aberto em Equipe, papel Leitura, marca Botanika.
- **Próximo da reunião:** aviso de 45 dias sem vendas; cadastro PJ; remessa SICOOB; Alelo.
- **Verificado:** testes (unitários e de integração), typecheck, build, migração sem divergência e capturas.

### CP-212 — 2026-10-28 — E-mail ao financeiro a cada NF (D-NFMAIL)
- **Feito:** `Brand.financeEmail` (Marcas → "E-mail do financeiro"), migração `20261029090000_finance_email` (Botanika =
  financeiro@botanicabrasil.com, a confirmar a grafia); `emailNfToFinance` (`src/lib/withdrawals/finance-mail.ts`)
  chamado depois do pedido de saque com NF, PDF anexo (`attachments` no remetente do Resend), auditoria do envio.
- **Próximo da reunião:** acesso só de leitura (Admin Botanika e Guilherme); aviso de 45 dias sem vendas; cadastro PJ;
  remessa SICOOB; Alelo.
- **Verificado:** testes (unitários e de integração), typecheck, build e migração sem divergência.

### CP-211 — 2026-10-28 — Envio inicial: Opção 2 (2 produtos + 3 vídeos) na aprovação (D-WELCOMEVIDEO)
- **Feito:** campo "Envio inicial" na aprovação de Candidatas; Opção 2 libera 2 produtos de boas-vindas e guarda os 3
  vídeos combinados (`Creator.welcomeVideos`, migração `20261028230000_welcome_videos`); mensagem de aprovação e ficha
  mostram o combinado.
- **Próximo da reunião:** e-mail ao financeiro a cada NF (endereço editável em Marcas: a ata diz
  financeiro@botanicabrasil.com, o responsável não tem certeza se é com "c" ou "k"); acesso só de leitura; aviso de
  45 dias sem vendas; cadastro PJ; remessa SICOOB (manual recebido: `Guia_de_importacao_de_arquivos_CNAB_240_Piloto_SICOOB.pdf`); Alelo.
- **Verificado:** testes (unitários e de integração), typecheck, build e migração sem divergência.

### CP-210 — 2026-10-28 — Botanika: produtos pela tabela mensal (D-TIERKIT)
- **Respostas do responsável:** começa nas vendas de novembro; 3 primeiros meses contam da entrada de cada creator;
  libera na hora, por faixa; nos 3 primeiros meses vale a maior das duas tabelas.
- **Feito:** `Brand.monthlyKitFrom` (Botanika = 2026-11) e trava do `KitGrant` (mês por faixa usa `window` = total do
  mês), migração `20261028210000_monthly_tier_kits`; `tierProducts`/`isTierTrialMonth` em `src/domain/kit.ts`;
  `grantTierKits` (`src/lib/shipments/tier-kits.ts`) no worker; a meta antiga da Botanika só conta vendas até outubro.
- **Próximo:** Opção 2 do envio inicial (2 produtos + 3 vídeos, escolhida na aprovação).
- **Verificado:** testes (unitários e de integração), typecheck, build e migração sem divergência.

### CP-209 — 2026-10-28 — Botanika libera com R$ 100 de comissão (D-MIN100)
- **Origem:** reunião de 2026-10-27 (Vanessa, Guilherme, Admin Botanika, Álvaro) e as regras da Botanika no grupo;
  respostas do responsável: só Botanika por enquanto (preparado por marca), mínimo de R$ 100 de comissão (também
  prescritor), janela de saque mantida (1–10, pagamento até o 15).
- **Feito:** `ReleaseBasis` (SALES/COMMISSION) na marca e na liberação; migração `20261028180000_release_basis_commission`
  (Botanika COMMISSION com R$ 100 na marca e nos modelos de contrato, com auditoria); fechamento, progresso, aviso
  "perto do mínimo", fila de ações e Desempenho contam a comissão na Botanika; textos do portal, da ficha e do cadastro
  dizem "comissão acumulada" quando é o caso.
- **Próximo da reunião (na ordem):** tabela mensal de produtos da Botanika (R$ 500 nos 3 primeiros meses; depois
  1.000/4.000/6.000/10.000 → 1/2/3/4, na hora, por faixa); Opção 2 do envio inicial (2 produtos + 3 vídeos, na
  aprovação); e-mail ao financeiro a cada NF; acesso só de leitura (Admin Botanika e Guilherme); aviso de 45 dias sem
  vendas; cadastro PJ (regime tributário, endereço = CNPJ, MEI exceção); remessa SICOOB (Pix, CNAB 240); Alelo (PF).
- **Verificado:** testes (unitários e de integração), typecheck, build e migração sem divergência.

### CP-208 — 2026-10-28 — Trocar função na equipe e dados do destinatário no Envio (D-ROLECHANGE, D-SHIPRECIPIENT)
- **Pedido do responsável:** trocar a função de quem já está cadastrado (sem somar outra) e o Envio ver CPF e o que
  precisa para mandar o pedido, em todas as marcas (a Analise, do Envio da Revita, não conseguia conferir o CPF).
- **Feito:** `changeRoleGrant` (mesma marca, auditado) com a lista no selo do papel em Equipe; texto "Adicionar papel
  (outra marca ou mais uma função)". Fila de Envios com CPF, CNPJ, telefone e e-mail no cartão, só para quem vê o
  endereço; os dados não vão para a tela de quem não pode.
- **Verificado:** testes (unitários e de integração), typecheck, build e capturas (Equipe e Envios).

### CP-207 — 2026-10-27 — Telefone do cadastro sem o +55 (D-PHONE)
- **Pedido do responsável:** creators digitavam o +55 junto com o DDD e o número ficava errado (a máscara cortava em 11
  dígitos e gravava "(55) 31921-1323").
- **Feito:** `src/domain/phone.ts` (tira o 55 do país, formata e valida); campo do cadastro do site usa a regra, com o
  aviso "Só DDD e número, sem o +55"; o servidor grava o número já arrumado.
- **Cadastros antigos:** os que entraram cortados perderam os 2 últimos dígitos; não dá para recuperar sozinho.
- **Verificado:** testes (unitários e de integração), typecheck, build e captura do campo.

### CP-206 — 2026-10-27 — Domínio creatorclub.app.br e e-mail por marca (D-DOMAIN, D-EMAILFROM)
- **Feito fora do código:** DNS do domínio na Cloudflare (site e `www` para a Vercel, registros do Resend; `mail` sem
  proxy e SPF corrigido para as caixas do Turbo Cloud); domínio verificado na Vercel (certificado emitido) e no Resend.
- **Código:** `src/lib/site.ts` — todo link usa `APP_URL` (convites, cupons, indicações, hunters, prospecção, nova senha,
  conector do Claude, e-mails dos avisos, registro dos webhooks da Shopify); o proxy manda as telas abertas pelo
  endereço antigo para o domínio novo (integrações em `/api`, `/oauth`, `/.well-known` e `/r/` ficam). Remetente por
  marca no Resend (`EMAIL_DOMAIN` no lugar de `EMAIL_FROM`). Scripts dos formulários em `docs/forms/` com o domínio novo
  (os já instalados seguem funcionando no endereço antigo).
- **Falta (responsável):** criar as caixas `botanika@`, `vermefree@` e `revita@` no Turbo Cloud; no Supabase Auth,
  URL do site e de retorno com o domínio novo e o SMTP do Resend.
- **Verificado:** testes (unitários e de integração), typecheck e build.

### CP-205 — 2026-10-28 — Autentique desconectado e pedidos de assinatura cancelados (D-D4SIGN)
- **Pendente desde o CP-191:** com o Supabase do Claude sem permissão, vai por migração (`20261028150000_autentique_off`):
  conta do Autentique de cada marca desconectada (chave descartada) e pedidos de assinatura que esperavam marcados
  como cancelados, com auditoria; o histórico fica.
- **M5.2 (estoque):** parado até o Álvaro dizer se as marcas usam o Bling.
- **Verificado:** migração sem divergência e rodada num banco local.

### CP-204 — 2026-10-27 — Loja com o saldo (M5.1, D-SHOPBALANCE-2)
- **Decisões do responsável:** preço da loja com desconto (o % ainda não definido: fica 0% e editável em Marcas); frete
  da marca; todos os produtos ativos; Gestão aprova; sem nota.
- **Feito:** preço do produto no catálogo diário (`Product.priceCents`); `Brand.shopDiscountBps`; `Shipment.balanceCents`
  (reserva); lançamento `PURCHASE` ao aprovar (trava `LedgerEntry_sign_by_type` atualizada); reserva somada ao saque
  (`openReservations`); "Comprar com o saldo" no portal (com foto, preço riscado quando há desconto, total, sobra e
  endereço); o saque aberto continua sendo só saque. Travas `Brand_shopDiscount`, `Product_price`, `Shipment_balance`.
- **Atenção:** os preços aparecem depois da próxima atualização do catálogo (diária, ou "Atualizar catálogo" em Shopify).
- **Verificado:** 261 unitários (novo `shop.test.ts`), 266 de integração (novo `shop.test.ts`), typecheck, migração sem
  divergência, captura.

### CP-203 — 2026-10-27 — Acesso "TikTok" para a Mafe (D-TIKTOKLIST, passo 4d da Vanessa)
- **Feito:** papel TIKTOK (permissão `tiktok.view`, também na Gestão), convite e papel em Equipe, aba `/admin/tiktok`
  com a lista e filtros; quem só tem esse papel entra direto na lista e o menu mostra só ela.
- **Falta (responsável):** o e-mail da Mafe para o convite (Configurações → Equipe → papel "TikTok", nas 3 marcas).
- **Verificado:** 259 unitários, 264 de integração (novo `tiktok-list.test.ts`), typecheck, migração sem divergência,
  captura.

### CP-202 — 2026-10-27 — "Tem TikTok Shop ativo?" no cadastro do site (passo 4c da Vanessa)
- **Decisão do responsável:** só no cadastro do site (3 marcas).
- **Feito:** pergunta Sim/Não (opcional) logo abaixo do TikTok; vai para `CreatorAccount.tiktokShop` e para as
  respostas da candidata; a ficha mostra "· TikTok Shop" junto do @.
- **Verificado:** 259 unitários, 263 de integração, typecheck, migração sem divergência, captura.

### CP-201 — 2026-10-27 — Arquivar creator (D-ARCHIVECREATOR, passo 4b da Vanessa)
- **Feito:** `Creator.archivedAt/archivedById` (trava `Creator_archived`); `archiveCreator`/`unarchiveCreator` (Shopify
  primeiro: encerra ou reabre o cupom; depois o banco, com auditoria); botão na ficha; lista "Ver arquivadas"; busca
  sem arquivadas; situação não muda enquanto arquivada.
- **Verificado:** 258 unitários, 263 de integração (novo `archive-creator.test.ts`), typecheck, migração sem
  divergência, captura.

### CP-200 — 2026-10-27 — Mensagens sem "Creator Teste" e sem emoji que quebra
- **Pedido do responsável:** a mensagem de aprovação saía com "Creator Teste" e com emojis quebrados; conferir as
  mensagens das outras marcas.
- **Feito:** aprovação: "Para começar, você tem direito a escolher 1 produto…"; números em negrito (*1.*, *2.*, *3.*) no
  lugar dos emojis de tecla; 🩷 virou 💖. Prospecção (padrão da Botanika): "1 suplemento" no início e "mais um ao
  atingir R$ 1.000 em 45 dias" (era "3 suplementos"). Resumo semanal: 🚨 no lugar de ⚠️.
- **Verificado:** 258 unitários (teste novo: sem "teste", sem tecla, sem 🩷), typecheck.

### CP-199 — 2026-10-27 — Creator CPF ou CNPJ na aprovação (passo 4a da Vanessa)
- **Decisões do responsável:** escolher na aprovação (sugerido pelo formulário); nomes "Creator CPF" e "Creator CNPJ".
- **Feito:** "Tipo de recebimento" na aprovação (CNPJ se ela informou CNPJ, senão CPF; some para UGC); mesma escolha
  na ficha com os nomes novos; o saque já trata cada um (CPF com recibo, CNPJ com nota).
- **Verificado:** 258 unitários, 261 de integração, typecheck, captura.

### CP-198 — 2026-10-27 — Saque a partir de R$ 300 em vendas (D-MIN300, passo 3 da Vanessa)
- **Decisões do responsável:** todas (influencer e prescritor), nas 3 marcas; liberação continua no dia 1; vale já no
  fechamento de 1º de novembro.
- **Feito:** migração `20261027180000_release_min_300` põe R$ 300 em todas as versões de contrato com comissão e nos
  padrões das marcas (com auditoria); padrão do banco também R$ 300.
- **Atenção:** os textos de contrato publicados ainda falam em R$ 500 / R$ 1.000; revisar junto com o kit (CP-197).
- **Verificado:** 258 unitários, 261 de integração, migração sem divergência.

### CP-197 — 2026-10-27 — Produto pela meta de R$ 1.000 (D-GOALKIT, passo 2 da Vanessa)
- **Decisões do responsável:** substitui o kit mensal por faixa; janelas fixas (45 dias, depois 30 em 30); liberado na
  hora; quem já é creator conta a partir de hoje.
- **Feito:** `Creator.goalStartAt` (aprovação; migração põe 2026-10-27 em quem já existe); `KitGrant` tipo `GOAL` com o
  número da janela (`window`, índice único novo, trava `KitGrant_kind`); `grantGoalKits` no worker libera 1 produto e
  avisa ("Meta batida!"); o fechamento do mês não dá mais kit por faixa; portal mostra "Meta batida: você ganhou 1
  produto!".
- **Atenção:** os textos de contrato publicados ainda falam do kit mensal por faixa; revisar quando der.
- **Verificado:** 258 unitários (novo `goal-kit.test.ts`), 261 de integração (`kits.test.ts` refeito para a meta),
  typecheck, migração sem divergência.

### CP-196 — 2026-10-27 — Foto do produto no pedido da creator
- **Pedido do responsável:** foto de cada produto no pedido (aba Pedidos), com as fotos que ele mandou.
- **Feito:** 5 fotos em `public/produtos/` (Sérum Pepti Code, Hair Botanika, Tri Magnésio, TetraVit, Protocolo Adulto),
  ajustadas para 480×480; `productPhoto` acha a foto pelo nome do produto na marca (kit e combo sem foto).
- **Verificado:** 257 unitários (novo `product-photo.test.ts`), typecheck, captura.

### CP-195 — 2026-10-27 — Kit com um produto só já vem escolhido
- **Pedido do responsável:** na Revita (só o Sérum) e na VermeFree (só o protocolo adulto) a creator não precisa clicar
  no "+": o produto já vem escolhido; na Botanika (3 opções) segue escolhendo com o "+".
- **Feito:** com uma opção só, o kit mostra o produto com a quantidade e "Confira o endereço e envie o pedido".
- **Verificado:** 256 unitários, typecheck, captura.

### CP-194 — 2026-10-27 — Produtos que a creator pode escolher, marcados nas 3 marcas (D-KITOPTIONS)
- **Pedido do responsável:** a Fátima (Revita) ainda via os 3 produtos. Revita só o Sérum Pepti Code; Botanika Hair
  Botanika, Tri Magnésio e TetraVit; VermeFree o protocolo adulto.
- **Feito:** migração `20261027120000_kit_options_brands` marca esses produtos pelo nome (kits e combos de fora), com
  auditoria `product.kit_option`. Marca sem produto encontrado segue mostrando todos. A equipe confere em Marcas.
- **Por quê por migração:** o Supabase do Claude estava sem permissão; a migração roda no deploy de produção.
- **Verificado:** migração conferida num banco local (marca "Hair Botanika 60 cápsulas" e "Tri Magnésio", deixa
  "Kit 3 Hair Botanika" de fora).

### CP-193 — 2026-10-26 — Início da marca só com vendas de creators
- **Pedido do responsável:** tirar a loja inteira do Início das três marcas e deixar só as vendas de creators
  (influencers, UGC etc.). Respondeu: só no Início de cada marca (o Início da Alliance, a lista de Vendas e "Produtos
  e custo" continuam como estão).
- **Feito:** sai o cartão "Loja inteira" e o "x% da loja" em "Vendas de creators"; o gráfico de vendas por dia ocupa a
  largura toda.
- **Junto (pedido do responsável):** kits de boas-vindas ainda não escolhidos com mais de 1 produto (regra antiga, ex.: a
  conta de teste da Fátima na Revita) passam a 1, por migração com auditoria (`20261026230000_welcome_kit_pending_one`).
- **Verificado:** 256 unitários, typecheck, migração conferida localmente.

### CP-192 — 2026-10-26 — Pedidos do portal: produtos por marca, endereço no pedido, sem pedido livre (D-KITOPTIONS)
- **Pedido:** mensagens da Vanessa (26/10), aplicadas passo a passo. Este é o passo 1; a fila dos outros está em
  "Próxima tarefa".
- **Decisões do responsável:** Revita só o Pepti Code, em todos os pedidos; Botanika só Hair Botanika, Tri Magnésio e
  TetraVit; VermeFree o protocolo adulto; tirar o pedido livre; tirar a caixa do contrato na aprovação.
- **Feito:** "Produtos que a creator pode escolher" em Marcas (`Product.kitOption`; nenhum marcado = todos); a escolha
  do kit mostra "Entregar em" com o endereço (Alterar) ou, sem endereço, o informado no cadastro e os campos com CEP,
  e o botão "Enviar pedido" salva o endereço junto; "Pedir produtos" (D-PRODUCTREQ) removido; aprovação sem a caixa.
- **Falta (responsável ou eu, com o Supabase conectado):** marcar os produtos de cada marca em Marcas.
- **Verificado:** 256 unitários, 261 de integração (novo teste D-KITOPTIONS em `kits.test.ts`), typecheck, build,
  migração sem divergência.

### CP-191 — 2026-10-26 — Contrato pelo D4Sign, sem Autentique; aprovação nova e aba Pedidos (D-D4SIGN)
- **Pedido do responsável:** não usar mais o Autentique em nenhuma marca; o contrato vai pela gestora no WhatsApp
  (D4Sign) antes do cadastro; ela aprova no Creator Club e manda a mensagem de aprovação.
- **Decisões do responsável:** caixa obrigatória "Contrato assinado no D4Sign" na aprovação; contrato valendo da
  aprovação, sem trava no portal; 1 produto de boas-vindas em todas as marcas; aba "Envios" do portal vira "Pedidos";
  um produto sugerido por marca, escolhido em Marcas (sem escolha, a linha some); "Creator Teste" é só o nome da fase;
  desconectar o Autentique e cancelar os pedidos de assinatura pendentes, guardando o histórico.
- **Feito:** aprovação sempre cria o cupom na Shopify, marca o contrato assinado (início na aprovação, fim pelos meses
  da versão), não trava o portal e libera 1 produto de boas-vindas (com aviso); exige a caixa e, se a marca tem
  versões de contrato, a versão. Mensagem de aprovação nova com aba Pedidos, sugestão, cupom e acesso (login ou
  convite). "Produto sugerido na mensagem de aprovação" em Marcas (`Brand.approvalSuggestion`). Aba "Pedidos" no portal
  (rota `/envios` mantida; avisos e textos trocados). Código do Autentique tirado (conexão em Shopify, card e botões da
  ficha, conferência a cada 5 min, convite depois da assinatura e testes); o histórico segue na linha do tempo.
- **Dados em produção (2026-10-26, pedido do responsável):** Victoria Rodrigues (Botanika) com contrato assinado
  manual (desde a entrada, 21/07); todas as 24 creators ativas com acesso marcadas com contrato assinado (início na
  entrada, fim pelos meses da versão), trava do portal tirada e 1 produto de boas-vindas para as 18 que estavam travadas
  sem kit; auditoria `creator.contract_manual`. Depois do deploy: desconectar o Autentique das marcas e cancelar os
  pedidos de assinatura pendentes.
- **Verificado:** 257 unitários, 261 de integração (aprovação D-D4SIGN nova em `applications.test.ts`), typecheck, build e migração
  sem divergência.
- **Próxima:** Parte 2 de D-D4SIGN (2º produto ao vender R$ 1.000 em 45 dias), depois Fase 5.

### CP-190 — 2026-10-26 — Pedir produtos no portal e CEP que busca o endereço (D-PRODUCTREQ, D-CEPAUTO)
- **Pedido do responsável:** na aba Envios do portal, em todas as marcas, um botão para a creator solicitar envio; e o
  CEP buscando o endereço em todo lugar que se cadastra endereço.
- **Decisões do responsável:** pedir produtos quando quiser (não só o kit); até 3 por pedido e um pedido esperando por
  vez; a Gestão da marca aprova antes de ir para o Envio; só creators ativas com contrato assinado.
- **Feito:** "Pedir produtos" na aba Envios: escolhe até 3 produtos ativos da marca e diz para que vai usar (opcional);
  vira "Aguardando aprovação" (o mesmo do kit): a Gestão aprova (vai para "Preparando", fila do Envio) ou recusa com
  motivo (libera outro pedido). Pausada, encerrada ou sem contrato assinado vê o motivo. Endereço com busca pelo CEP
  (ViaCEP: rua, bairro, cidade e UF; o cursor vai para o número) no portal (Envios), no contrato do portal (com
  "Alterar endereço" quando já existe) e na "Nova candidata" da equipe (endereço opcional, guardado na candidatura).
- **Verificado:** 261 unitários, 271 de integração (novo `product-request.test.ts`), typecheck, build.

### CP-189 — 2026-10-26 — Link de nova senha não chega gasto pelo WhatsApp (D-ACCESS)
- **Origem:** o link de nova senha da Fátima abria "O link expirou ou já foi usado". O WhatsApp abre o link sozinho para
  montar a prévia; como a conferência do código era na abertura, o link de uso único chegava gasto.
- **Feito:** `/auth/confirm` virou uma tela com o botão "Criar minha nova senha"; o código só é conferido no toque.
  Links já gerados continuam no mesmo endereço.
- **Aplicado em produção (auditoria `role.grant` e `role.revoke`, a pedido do responsável):** fatimabtavaresc@gmail.com
  passa a Gestão (e continua Hunter) da Revita; creators.revitaderma@gmail.com deixa de ser Gestão e vira a conta de
  creator de teste (falta a Fátima cadastrar e aprovar a candidata com o cupom REVITATESTE; depois, ligar o login).
- **Verificado:** 260 unitários, `access.test.ts`, typecheck, build.

### CP-188 — 2026-10-26 — Quem já tem cadastro pede o acesso; convites em massa (D-ACCESSREQ)
- **Origem:** a Talita (Revita) tentou se cadastrar pelo site e o CPF e o e-mail deram "já tem cadastro": ela já estava
  no sistema (importada), sem senha. O responsável pediu para resolver nas três marcas.
- **Decisões do responsável:** não apagar cadastros; o cadastro avisa e pede o acesso à equipe; convites em massa na
  lista de creators.
- **Feito:** no cadastro (`/inscricao`), e-mail ou CPF de uma creator sem senha troca o erro por "Você já faz parte do
  Creator Club!" com o botão "Pedir meu link de acesso" (mesma resposta, ache ou não a conta; no máximo um pedido por
  hora). O pedido vira a tarefa "Pediu acesso" em Ações, para a Gestão de cada marca dela, com o botão "Gerar o convite"
  (abre a ficha no cartão do convite); sai quando ela ganha o login ou quando um convite é gerado depois do pedido.
  Quem já tem senha recebe "Você já tem acesso: entre (ou Esqueci a senha)". Em Creators, no filtro "sem acesso ao
  portal", a Gestão marca as creators (ou "Marcar todas") e toca em "Gerar convites": até 50 links de uma vez, cada um
  com "Mandar no WhatsApp" (mensagem pronta) e "Copiar mensagem"; quem está com e-mail provisório fica de fora.
- **Banco:** `CreatorAccount.accessRequestedAt`.
- **Verificado:** 260 unitários, 270 de integração, typecheck, build, migração sem divergência.
- **Para a Talita agora:** ficha dela → "Convite para o portal" → gerar e mandar o link (ou o "Gerar convites" da lista).

### CP-187 — 2026-10-24 — Faxina da fila
- **Pedido do responsável:** "pode, por favor" (faxina da fila antes da Fase 5).
- **Feito (só documentação):** "Onde estamos" reescrito: próxima tarefa numa linha (Fase 5, M5.1, perguntando antes),
  tabela "O que depende de quem" com os números conferidos em produção (cupons, donas e taxas a confirmar por marca;
  nenhum saldo de abertura aprovado; nenhuma marca com logo ou WhatsApp), bloqueios atualizados (`read_all_orders`
  concedido na Botanika e na VermeFree). Fila: E4.5, A2, A3 e U1 atualizados com o que já foi feito; M5.1 a M5.3
  entram na fila M com a decisão que cada uma espera.

### CP-186 — 2026-10-24 — Pagamentos antigos da VermeFree e planilhas no script (A2, D-LEGACYPAY, D-VFAUG)
- **Pedido do responsável:** compartilhou a pasta "creators e parcerias" (só leitura) com a conta operacional.
- **Decisões do responsável:** junho–julho foi todo pago (inclusive quem não tinha Pix CNPJ; a JULIANA recebeu os
  R$ 680,01 em duas vezes); a aba de agosto é cópia de junho–julho e **não foi paga**; setembro foi todo pago.
- **Aplicado em produção (auditoria `legacy_payment.import`):** 18 pagamentos antigos da "Pagamentos influencers -
  Verme Free" (9 de 23/06 a 31/07 e 9 de setembro/26), R$ 5.368,65, todos ligados à creator pelo cupom. Viram o valor
  sugerido do saldo de abertura (Pagamentos → Abertura), que a Juci confere e aprova.
- **Script:** `docs/sheets/leitura-vermefree.gs` com a Central (abas Creators, Prescritores e UGC) e a de Pagamentos
  (só conferência); falta instalar na conta da VermeFree (responsável).

### CP-185 — 2026-10-23 — Junho da VermeFree importado (A2)
- **Decisões do responsável:** disparar a carga desde 01/06; agosto (nunca calculado na planilha) entra no saldo das
  creators pelo cálculo do sistema, e o saldo de abertura desconta só o que a planilha de Pagamentos diz que já foi
  pago (D-VFAUG); o responsável compartilha a Central e a de Pagamentos da VermeFree com a conta operacional.
- **Aplicado em produção (auditoria `sync.backfill`, `claude-pedido-do-responsavel`):** carga histórica desde
  01/06/2026 (a loja agora tem `read_all_orders`): 3.020 pedidos lidos, 369 gravados, sem erro; junho tem 347 pedidos
  (primeiro em 01/06). Total da VermeFree: 3.020 pedidos. Nada virou comissão: 32 cupons sem tipo e 31 donas esperam a
  Ana em Cupons.
- **Falta:** a Ana confirmar os cupons da VermeFree; o responsável compartilhar a Central e a de Pagamentos da
  VermeFree; depois, importar os pagamentos antigos (D-LEGACYPAY) e a Juci aprovar o saldo de abertura.

### CP-184 — 2026-10-23 — Histórico da prospecção importado (U6, D-PROSPECT)
- **Decisões do responsável:** em nome da Ana (login de Gestão); perfis sem situação entram como "1ª mensagem".
- **Aplicado em produção (SQL atômico, auditoria `prospect.sheet_import`):** 169 perfis da aba "Prospecção Hunter" da
  Central da Botanika (29/09 a 13/10; lida só para leitura), com dia, situação e observação: 127 em 1ª mensagem,
  31 Forms enviado, 5 Follow up, 3 Inscrita (Forms? = Sim) e 3 Recusou. 9 já batem com candidatas pelo @ e viram
  Inscrita (ligadas à candidata) na primeira vez que a tela abrir. Os @ ficam só no banco (D-PUBLIC).

### CP-183 — 2026-10-23 — Portal na tela de início do celular (tarefa avulsa, D-INSTALLAPP)
- **Pedido do responsável:** mini tutorial no portal de como pôr o app na tela do celular, "estilo BigBoom".
- **Decisões do responsável:** tela de início (na tela de bloqueio um site não entra); cartão no Início, item no menu e
  aviso depois de entrar; ícone e nome da marca dela; no Android, botão "Instalar agora" além dos passos.
- **Feito:** manifesto por marca (`/marca/[slug]/manifest.webmanifest`: abre no Início do portal dela, em tela cheia,
  com o nome e a cor da marca) e ícone gerado (`/marca/[slug]/app-icon/[180|192|512]`: o logo de Marcas centrado em
  fundo branco; sem logo ou WebP, a inicial na cor da marca). No portal: cartão "Tenha o portal na tela do seu
  celular" no Início (só no celular, até ela fechar), aviso único depois do tutorial do Início, item "Instalar" no menu
  (página "Instalar app" com abas iPhone e Android, já na do aparelho dela). iPhone: passos do Safari (aberto pelo
  Instagram/WhatsApp/Chrome, avisa para abrir no Safari); Android: botão "Instalar agora" quando o Chrome oferece, e os
  passos. Aberto pelo ícone, o cartão, o aviso e o item somem.
- **Verificado:** 258 unitários (novo `install.test.ts`), 268 de integração, typecheck, build.

### CP-182 — 2026-10-23 — Prospecção antes do formulário (U6, D-PROSPECT)
- **Decisões do responsável:** prospecção no sistema, no lugar da aba "Prospecção Hunter" da Central; Gestão e hunters
  (a Gestão vê todos, a hunter só os dela); situações da planilha + Inscrita automática; importar a aba uma vez;
  follow up depois de 3 dias; @ repetido avisa e não duplica; mensagens prontas editáveis por marca. Conteúdo das
  influencers: o M4.6 já cobre.
- **Feito:** Hunters → Prospecção (`/admin/prospeccao`; para a hunter, item "Prospecção" no menu): números do mês,
  registrar um ou vários @ de uma vez (dia, situação, observação), mensagens prontas para copiar (inicial e proposta,
  com o nome de quem manda, o link de inscrição dela e o desconto e a comissão padrão da marca; a Gestão edita),
  lista com filtros (situação, fazer follow up, pessoa, busca), troca de situação e observação. Quem se inscreve com o
  mesmo @ vira "Inscrita" e liga à candidata (a situação trava). A Gestão ganhou `prospects.own`. A aba entrou no
  checklist da Central (M4.7). Auditoria.
- **Banco:** `Prospect` (travas `Prospect_handle_format`, `Prospect_note_length`, `Prospect_source`,
  `Prospect_application_signed_up`), `Brand.prospectFirstMessage`/`prospectProposalMessage` (`Brand_prospect_messages`).
- **Verificado:** 255 unitários, 268 de integração (novo `prospects.test.ts`), typecheck, build, migração sem divergência.
- **Falta (depois do deploy):** importar o histórico da aba (só leitura) em nome da Ana.

### CP-181 — 2026-10-23 — Convite do portal sozinho depois da assinatura e "Comissão" em Cupons (D-INVITEAUTO)
- **Origem:** dúvidas da Ana: a "Taxa" de 10% em Cupons é comissão ou desconto? E depois de assinar, a creator recebe o
  acesso sozinha ou a Ana libera o link?
- **Decisões do responsável:** trocar "Taxa" por "Comissão" e mostrar o desconto do cupom ao lado (só leitura);
  convite automático ao assinar.
- **Feito:** Cupons diz "Comissão dela · desconto do cupom X%", "Confirmar comissão" e "Comissão confirmada". O worker
  (`/api/jobs/run`) manda o convite do portal sozinho quando o contrato está assinado (e o cupom criado, se ficou para
  depois): por e-mail (com remetente configurado e e-mail real) e pelo WhatsApp da marca (instância em Marcas, 9h–20h).
  Uma vez por contrato (`ContractRequest.inviteSentAt`). Quem se cadastrou pelo site já tem senha: só marca. Sem canal,
  nada é criado e a Ana gera pela ficha (Cadastro → Convite para o portal). Nada entregue: o convite é cancelado e
  tenta de novo. Auditoria `creator_invite.auto`. Só contratos assinados nos últimos 30 dias.
- **Banco:** `ContractRequest.inviteSentAt`.
- **Verificado:** 250 unitários, 264 de integração (novo `invite-after-signature.test.ts`), typecheck, build, migração
  sem divergência.

### CP-180 — 2026-10-23 — Desligar as planilhas, marca a marca (M4.7, D-SHEETOFF)
- **Decisões do responsável:** botão por planilha com checklist; só super admin desliga e religa.
- **Feito:** em Configurações → Shopify → Planilhas, cada planilha (Central, Envios, Pagamentos) de cada marca mostra a
  situação (última leitura, ainda não lida ou "desligada em …"), o checklist "o que ela faz e onde fica no sistema" e
  o botão "Desligar leitura" / "Religar leitura". Desligada, o script continua rodando, mas o sistema responde
  "desligada" e não aplica nada. Religar a Central zera o ponto de partida (não aplica por cima do sistema o que mudou
  enquanto estava desligada); Envios mantém linha → envio (não duplica). Auditoria.
- **Banco:** `SheetSync.disabledAt` e `disabledById` (trava `SheetSync_disabled`).
- **Verificado:** testes (250), integração (novo: desligar/religar, permissão, ponto de partida, trava), typecheck,
  build, migração sem divergência.

### CP-179 — 2026-10-23 — Planilhas da VermeFree, só leitura (S4, D-SHEETVF)
- **Decisões do responsável:** ler as 3 planilhas da VermeFree (Central, Envios e Pagamentos), como na Botanika;
  "modelo para planilhas novas" não precisa (marcas novas, como a Revita, nascem no sistema).
- **Feito:** `docs/sheets/leitura-vermefree.gs` (mesmo leitor da Botanika, marca `vermefree`; Envios já com o código;
  Central e Pagamentos com espaço para o código, puladas até ter). O leitor de Envios passa a ler a coluna **FRETE**
  (só a VermeFree tem): vira o frete do envio (custo do programa, D-COST), sem trocar o que a equipe pôs no sistema.
  O script pula planilha sem código. Tela Shopify aponta o script certo de cada marca.
- **Não feito (acesso):** a Central e a de Pagamentos da VermeFree não aparecem para a conta operacional; as colunas
  delas serão conferidas na primeira leitura (diferença vira aviso em Shopify → Planilhas, sem criar nada).
- **Verificado:** testes (250), integração (256; novo: frete da planilha), typecheck, build.

### CP-178 — 2026-10-23 — Posts das creators e vendas depois do post (M4.6, D-POSTS)
- **Decisões do responsável:** a creator registra o link e o dia do post; "vendas depois do post" = vendas pagas em 3
  dias × o normal dos 14 dias antes; aba Conteúdo na ficha, tela geral de posts, a equipe também registra; extras:
  post ligado à campanha, tirar post errado e tarefa "sem post há 15 dias" (o responsável marcou todos).
- **Feito:** portal "Meus posts" (link, dia, campanha em que está inscrita; lista com as vendas e "acima do normal";
  tirar o próprio post) e atalho no Início; na campanha, "registre o link em Meus posts". Equipe: Creators →
  Conteúdo (posts de 60 dias e "os que mais venderam acima do normal"), aba Conteúdo na ficha (lista e "Registrar
  post" em nome dela), posts na página da campanha; tirar post (Gestão). Fila de ações: "Sem post" para parceira
  ativa sem post registrado há 15 dias (conta desde 24/10/2026, início dos registros), com mensagem pronta.
- **Banco:** tabela `CreatorPost` (RLS; trava `CreatorPost_valid`; tirar = `removedAt`).
- **Verificado:** testes (250), integração (255; novo: registro, permissões, janela em São Paulo, campanha, tirar,
  fila), typecheck, build, migração sem divergência.

### CP-177 — 2026-10-23 — Campanhas e desafios (M4.5, D-CAMPAIGN)
- **Decisões do responsável (decisão 10):** campanha criada no Creator Club (link do AllianceOS opcional); ranking de
  vendas e/ou meta individual na mesma campanha; prêmio em dinheiro entra no saldo, já disponível, quando a Gestão
  confirma; venda conta pela data do pagamento; inscrição no portal; placar com posição e primeiro nome (sem valores
  das outras); empate: quem chegou antes ao total; confirmação a partir de 7 dias depois do fim, sem mudar depois.
- **Feito:** Creators → Campanhas (equipe): lista com a fase, "Nova campanha" (nome, briefing, período, público por
  tipo e tag, prêmios do 1º ao 5º, meta e prêmio da meta, link do AllianceOS), rascunho → "Publicar" (depois disso
  período, público e prêmios travam), placar com prévia dos prêmios e "Confirmar ganhadoras" (lança "Prêmio de
  campanha" no extrato). Portal: cartão no Início quando há campanha aberta e a página Campanhas (prêmios, briefing,
  "Quero participar", posição, quanto falta para a de cima e para a meta, top 10 com primeiro nome, aviso do prêmio
  ganho). Auditoria em tudo. Fila: M0.0.3, M0.0.5 e M0.3 marcados (já entregues por outras etapas).
- **Banco:** `Campaign`, `CampaignEntry`, `CampaignPrize` (RLS; travas `Campaign_valid`, `CampaignPrize_valid`);
  tipo de lançamento `PRIZE` (crédito com motivo e quem confirmou, `LedgerEntry_sign_by_type`).
- **Verificado:** testes (247), integração (253; novo: fluxo completo, período em São Paulo, cancelada fora, empate,
  confirmação após 7 dias e uma vez só, público, travas), typecheck, build, migração sem divergência.

### CP-176 — 2026-10-23 — Último acesso e nova senha pela equipe (M4.4b, D-ACCESS)
- **Decisões do responsável:** último acesso e resetar senha (por e-mail e por link) para a equipe e para as creators;
  senha de creator: Gestão e super admin; senha de alguém da equipe: só super admin.
- **Feito:** o sistema grava o último acesso de cada login (no máximo uma escrita por hora). Em Equipe, cada pessoa
  mostra o último acesso e "Gerar link de nova senha" / "Mandar por e-mail"; na ficha da creator (Cadastro), cartão
  "Acesso ao portal" com o mesmo. O link (uso único, 1 hora, gerado pelo Supabase) abre `/auth/confirm`, que confere
  no servidor e leva à tela de nova senha; botão de copiar e de abrir o WhatsApp com a mensagem pronta. Ninguém vê
  senha; a própria senha continua em "Esqueci a senha"; auditoria em tudo. E-mail pelo Resend (sem remetente, avisa
  para usar o link).
- **Banco:** `User.lastSeenAt`.
- **Verificado:** testes (244), integração (todos os arquivos; novo: último acesso, permissões, link e e-mail),
  typecheck, build, migração sem divergência.

### CP-175 — 2026-10-23 — Padrões da marca e tela de entrar com o logo dela (M4.4a, D-BRANDLOGIN)
- **Decisões do responsável:** cada marca edita os próprios padrões (não há "padrão da Alliance"); só comissão e
  desconto padrão (mínimo de vendas e janela de saque continuam fixos); login com o logo da marca e fundo liso (a
  imagem de fundo foi tirada a pedido do responsável: "pode ser simples").
  Equipe (último acesso e resetar senha por e-mail e por link) fica na M4.4b.
- **Feito:** em Marcas → Editar dados, "Padrões para novas creators" (comissão e desconto em %, vêm preenchidos na
  aprovação; quem já é creator mantém os dela). "Tela de entrar da marca": enviar/tirar o logo (até 300 KB), só
  PNG/JPG/WebP conferidos pelos bytes (SVG fora). `/entrar?marca=<slug>` (e a volta para o portal da marca) abre com
  a cor e o logo dela; o link de entrar das boas-vindas já leva a marca. Logo servido em `/marca/<slug>/logo`, com
  cache e versão no endereço. Auditoria em tudo.
- **Banco:** tabela `BrandAsset` (RLS; trava `BrandAsset_valid`).
- **Verificado:** testes (243), integração (252; novo: logo, permissão, trava, padrões), typecheck, build,
  migração sem divergência.

### CP-174 — 2026-10-23 — Perfil opcional e cidade/UF (M4.3, D-PROFILEFIELDS)
- **Decisões do responsável:** os tipos continuam Influencer, UGC e Prescritor (decisão 9); campos novos, todos
  opcionais: registro profissional (CRN, CRM…), nicho (lista sugerida), YouTube, Kwai, alergias/restrições e link do
  mídia kit; cidade/UF na ficha e na lista, com filtro por estado.
- **Feito:** bloco "Sobre você" e YouTube/Kwai no cadastro do site (vão para a conta e para as respostas que a Ana lê);
  cartão "Perfil" na ficha (Cadastro) para editar; topo da ficha com cidade/UF, registro, nichos, YouTube e mídia kit;
  lista de Creators com cidade/UF e filtros "Todos os estados" e "Todas as tags" numa linha própria; alergias
  aparecem no cartão do envio (Envios). Auditoria ao salvar o perfil.
- **Banco:** colunas do perfil em `CreatorAccount` (trava `CreatorAccount_profile`: tamanhos e mídia kit só https).
- **Verificado:** testes (240), integração (250; novo: perfil na ficha, permissões, lista, envios, trava), typecheck,
  build, migração sem divergência.

### CP-173 — 2026-10-23 — Tags e aniversário das creators (M4.2, D-TAGS)
- **Decisões do responsável:** tags livres que a Gestão cria e marca (só a equipe vê); sem gerente por creator (quem
  cuida é a Gestão da marca, como no D-ACTIONS); data de nascimento opcional no cadastro do site e no portal (cartão no
  Início enquanto faltar); aniversariante na fila de ações de 3 dias antes até o dia, com mensagem de parabéns.
- **Feito:** tags na ficha (marcar escolhendo uma da marca ou criando; tirar no "x"; mesmo nome sem acento/maiúscula é
  a mesma tag), nas linhas da lista de Creators e filtro "Todas as tags". Nascimento: campo no cadastro do site, na
  "Nova candidata" (vai para a conta na aprovação), na ficha (Cadastro → Contato) e o cartão "Quando é o seu
  aniversário?" no Início do portal (uma vez; depois só a equipe corrige; nada muda na visualização da equipe). Selo
  🎂 dd/mm na ficha. Tarefa "Aniversário" na fila de ações (Gestão), com "Mandar no WhatsApp". Auditoria em tudo.
- **Banco:** `CreatorAccount.birthDate` e `CreatorApplication.birthDate` (DATE); tabelas `CreatorTag` e
  `CreatorTagLink` (RLS; chave composta com a marca; travas `CreatorTag_name`, `CreatorAccount_birthDate`,
  `CreatorApplication_birthDate`).
- **Verificado:** testes (238), integração (249; novo: tags e isolamento por marca, nascimento na ficha e no portal,
  fila de aniversário, candidata → conta), typecheck, build, migração sem divergência.

### CP-172 — 2026-10-23 — Candidatas: recusa em massa e nova candidata pela equipe (M4.1, D-MANUALAPP)
- **Decisões do responsável:** a aba continua "Candidatas"; em massa só recusar (aprovar segue uma a uma, porque cria
  cupom e contrato); quem não veio por formulário entra como candidata pela Gestão ou super admin.
- **Já existia:** Candidatas como aba de Creators, aprovar e recusar na linha.
- **Feito:** caixas de marcar nas pendentes (e "marcar todas"), barra "N marcadas → Recusar marcadas" com motivo
  opcional para todas (só as novas da marca de quem recusa; auditoria por candidata). Botão "Nova candidata" (nome,
  WhatsApp, e-mail opcional, Instagram, TikTok, seguidores, tipo, sugestão de cupom, observação) na marca do topo:
  origem "Cadastro da equipe" (filtro "Equipe"), aprovada pelo fluxo de sempre; auditoria com quem cadastrou.
- **Verificado:** testes (234), integração (246; novo: cadastro pela equipe e permissões, aprovação, recusa em massa
  só das novas e da marca), typecheck, build.

### CP-171 — 2026-10-23 — Conector do Creator Club no Claude (M3.4b, D-MCP)
- **Decisão do responsável:** "perguntar ao Claude" é um conector no Claude de cada pessoa, só leitura, com o login dela.
- **Feito:** servidor MCP em `/api/mcp` (HTTP, sem estado) com login OAuth 2.1: descoberta (`/.well-known/...`),
  registro do cliente, tela "Conectar o Claude ao Creator Club" (Permitir/Cancelar) com PKCE S256 obrigatório, código
  de uso único (10 min), acesso de 1 h e renovação de 30 dias que troca a cada uso. No banco só o hash dos códigos e
  tokens. Endereços de retorno aceitos: claude.ai e claude.com (e localhost para teste).
- **Ferramentas (só leitura, com as permissões e marcas de quem conectou):** listar marcas, resumo de vendas, produtos
  e lucro, desempenho do mês, buscar creator, ficha da creator (sem CPF, CNPJ, Pix, endereço, e-mail ou telefone),
  saques e pendências. Períodos por nome ou datas; valores em reais.
- **Tela:** Configurações → Claude ("Perguntar ao Claude"): passos, endereço para copiar, conexões ativas, última
  consulta e "Desconectar o Claude" (revoga tudo; auditoria). Gestão e Pagamento passam a ver Configurações só com
  essa aba.
- **Banco:** tabelas `McpClient`, `McpAuthCode` e `McpToken` (RLS; travas `McpToken_kind` e `McpAuthCode_s256`).
- **Verificado:** testes (234), integração (244; novo: fluxo completo, endereço recusado, PKCE, código de uso único,
  ferramentas só da marca dela, ficha sem dados pessoais, renovação, desconectar, usuário desativado), typecheck,
  build, migração sem divergência; fluxo testado no navegador local até `tools/call`.

### CP-170 — 2026-10-23 — Resumo semanal da gestão pelo WhatsApp (M3.4a, D-WEEKLY)
- **Decisões do responsável:** resumo pelo WhatsApp (n8n), toda segunda às 9h, um por marca para a Gestão da marca e o
  super admin; só a Botanika no começo (as outras quando a instância delas estiver em Marcas). "Perguntar ao Claude"
  será um conector no Claude de cada pessoa (M3.4b).
- **Feito:** o worker manda, segunda a partir das 9h (até as 20h), o resumo da semana anterior (segunda a domingo) de
  cada marca com instância da Evolution: vendas com cupom e a variação, pedidos, % da loja, comissão, lucro do programa
  (quando há custo), top 3 creators, pendências (candidatas, saques para aprovar e pagar, ações) e alertas (paradas,
  perto do mínimo, contratos, kits parados), com o link do painel. Uma vez por marca, semana e pessoa (`SummaryRun`);
  falha do n8n tenta de novo. Em Equipe, campo "WhatsApp" para Gestão e super admin (só celular do Brasil; auditoria).
- **Banco:** tabela `SummaryRun` (RLS).
- **Verificado:** testes (234), integração (243; novo: WhatsApp da equipe, segunda 9h, quem recebe, uma vez por semana,
  falha tenta de novo), typecheck, build, migração sem divergência.

### CP-169 — 2026-10-23 — Boas-vindas sem pedido de assinatura (pedido do responsável)
- **Feito:** a mensagem de boas-vindas depois de aprovar (WhatsApp) não fala mais de assinar o contrato: quando ela a
  recebe, o contrato já está assinado. A prévia do link do site deixou de dizer "da Botanika" ("Portal das creators da
  Alliance"). Revisadas as outras mensagens à creator: só o aviso "contrato no e-mail" (Autentique) fala de assinar,
  porque é nele que ela assina.
- **Verificado:** teste novo (boas-vindas nunca pede assinatura), testes, typecheck, build.

### CP-168 — 2026-10-23 — Retorno por creator (M3.3, D-RETURN)
- **Feito:** **lucro que cada creator deixa** (receita dos pedidos dela − custo dos produtos − comissão − kits enviados
  a ela − frete, a régua do D-COST) e **clientes novas × recorrentes** (nova = primeira compra registrada da cliente na
  loja). Desempenho: dois números novos no resumo do mês (lucro que deixaram, clientes novas) e, no ranking, o lucro e
  "novas · recorrentes" de cada uma. Ficha: cartão **Retorno (últimos 90 dias)** com receita, custos, lucro e clientes.
- **Clientes:** com `read_customers` no app, o pedido guarda **só o id da cliente na Shopify** (nada de nome, e-mail ou
  telefone). Sem a permissão, o campo não é pedido e nada é apagado; pedido antigo ganha o id ao ser reimportado.
- **Banco:** `Order.customerShopifyId` (índice por marca).
- **Conferido em produção:** Botanika, VermeFree e Revita conectadas, pedidos chegando, nenhuma tarefa com falha; na
  Revita faltam `read_all_orders` e `read_inventory` (só 2 pedidos).
- **Verificado:** testes (231), integração (242; novo: id da cliente, nova × recorrente, lucro por creator), typecheck,
  build, migração sem divergência; capturas no PR.

### CP-167 — 2026-10-23 — Produtos e custo (M3.2, D-COST); M3.1 já estava entregue
- **Feito:** aba **Vendas → Produtos**: por produto, unidades, pedidos, receita (valor da linha já com desconto), custo
  unitário (Shopify), custo total e margem; período (7, 30, 90 dias, este mês) e "com cupom de creator" × "loja
  inteira". Cartão **Lucro do programa de creators**: receita − custo dos produtos − comissão − kits enviados (custo dos
  produtos dos envios) − frete. O desconto do cupom não entra como custo. Custo vem da Shopify (primeira variante,
  campo "Custo por item") quando o app tem `read_inventory`; sem a permissão, o catálogo segue sem custo e a tela
  avisa. Linhas de pedido passam a guardar o produto da Shopify (as antigas casam pelo nome). Em Envios, ao marcar como
  enviado, campo opcional "frete R$".
- **Banco:** `Product.costCents`/`costSyncedAt`, `OrderLine.productShopifyId`, `Shipment.freightCents` (travas
  `Product_cost_not_negative`, `Shipment_freight_not_negative`).
- **Para ligar o custo (responsável):** nova versão do app do Creator Club em cada loja com `read_inventory`, e
  "Atualizar catálogo" em Configurações → Shopify.
- **Verificado:** testes (231), integração (241; novo: custo com e sem permissão, relatório, lucro, frete), typecheck,
  build, migração sem divergência; capturas no PR.

### CP-166 — 2026-10-23 — Prioridade nas candidatas (M2.3, D-PRIORITY); fim da Fase 2
- **Feito:** a lista de candidatas abre por **prioridade**, com selo Alta / Média / Baixa e os motivos em cada linha.
  Pontos: veio de hunter (3), prescritora (2), seguidores 10 mil+ (1) / 50 mil+ (2) / 100 mil+ (3), views nos stories
  1 mil+ (1) / 5 mil+ (2), tem @ (1), cadastro completo (1), nicho combina com a marca (1: saúde e bem-estar na
  Botanika e VermeFree; beleza e skincare na Revita), topa collab (1). Alta = 6+, Média = 3 a 5. Repetida vai para o
  fim ("resolver por último"). Empate: quem espera há mais tempo. As outras ordens continuam no seletor. Só ordena: a
  Ana decide uma por uma (D-SIGNUP).
- **Verificado:** testes (231), integração (239; novo: ordem por prioridade com repetida no fim), typecheck, build;
  capturas no PR.

### CP-165 — 2026-10-22 — Avisos à creator pelo WhatsApp da marca (M2.2, D-WHATSAPP)
- **Decisão 1 do plano respondida:** pelo n8n, com o WhatsApp (Evolution) de cada marca; avisos no WhatsApp e no
  portal, sem e-mail; das 9h às 20h.
- **Feito:** o worker entrega cada aviso novo (comissão liberada, kit, saque pago/aprovado/recusado, perto do mínimo,
  janela de saque, contrato…) ao fluxo do n8n, que manda pela instância da Evolution da marca. Só das 9h às 20h de São
  Paulo, só avisos das últimas 24 h, poucos por minuto; falha do n8n tenta de novo na rodada seguinte. Em Marcas, campo
  "Instância do WhatsApp para os avisos"; marca com instância deixa de receber e-mail. Fluxo
  "[Creator Club] Avisos WhatsApp" criado no n8n **desligado**, com senha.
- **Banco:** `Brand.whatsappInstance` (trava `Brand_whatsapp_instance_format`) e `Notification.whatsappAt`.
- **Para ligar (responsável):** `N8N_NOTICES_URL` (endereço de produção do fluxo) e `N8N_NOTICES_SECRET` na Vercel;
  instância de cada marca em Marcas; ligar o fluxo no n8n e testar com uma creator.
- **Verificado:** testes (228), integração (238; novo: instância, horário, 24 h, sem celular, falha do n8n, e-mail
  desligado), typecheck, build, migração sem divergência.

### CP-164 — 2026-10-22 — Fila de ações por creator (M2.1, D-ACTIONS)
- **Decisão 3 do plano respondida:** por enquanto a Ana cuida de todas; em breve cada marca terá a sua gerente (papel
  Gestão na marca, ex.: Fátima na Revita), e a fila já segue quem tem Gestão em cada marca.
- **Feito:** aba **Creators → Ações** com as tarefas do dia: parou de vender (60 dias), contrato vencendo (até 30 dias
  ou vencido), perto do mínimo (passou de 70% do mínimo do mês), kit sem escolher (7 dias) e envio parado em preparação
  (3 dias, tarefa de quem envia). Cada tarefa tem o motivo, o botão **"Mandar no WhatsApp"** com a mensagem pronta
  (sem telefone, copiar o texto) e **"Feito"**, que tira aquela ocorrência da fila; resolvido o motivo, ela some
  sozinha. Filtro por tipo e contador "ações com creators" no Início (quem envia vê "envios parados").
- **Banco:** tabela `ActionDone` (RLS, trava `ActionDone_key_format`).
- **Verificado:** testes (228), integração (237; novo: os cinco tipos, quem vê, feito, resolvido some), typecheck,
  build, migração sem divergência; capturas no PR.

### CP-163 — 2026-10-22 — Pagamento em lote (M1.5, D-WDBATCH); fim da Fase 1
- **Decisão 5 do plano respondida:** sem saque mínimo por pedido (M1.4 sai da fila; o mínimo continua sendo o de
  vendas do contrato, D-CONTRACT). **Decisão 6:** planilha basta, sem arquivo de banco.
- **Feito:** na aba Aprovados, quem paga vê "Pagamento em lote": **baixar a planilha dos aprovados** (CSV para o Excel:
  marca, creator, CPF/CNPJ, chave Pix, valor, datas, selo da nota e o código do saque, com total no fim) e, depois dos
  Pix, **marcar os selecionados como pagos** de uma vez (caixa "Incluir no lote" em cada cartão, "Selecionar todos" e
  confirmação com o total). Cada saque é pago no mesmo passo de sempre (lançamento no extrato, aviso, auditoria); o
  que mudou de situação ou é de outra marca volta com o motivo sem travar os outros.
- **Verificado:** testes (225), integração (236; novo: lote com saque fora de situação e de outra marca), typecheck,
  build; capturas no PR.

### CP-162 — 2026-10-22 — Dados para emitir a nota por marca (M1.3, D-NFDATA)
- **Decisão 2 do plano respondida:** sem aprovação automática; a Ana olha todo saque (M1.2 sai da fila).
- **Feito:** em Configurações → Marcas, cada marca define os dados que a creator usa para emitir a nota: razão social
  e CNPJ do tomador (já existiam), **código e descrição do serviço** (vazio = padrão 17.06.01, propaganda e
  publicidade) e **observações livres**. No portal, a aba Saque e o passo 1 do pedido mostram esses dados no modelo da
  referência, cada um com botão de copiar. A conferência da nota passa a exigir o código da marca (compara o item da
  lista: 17.06 aceita 17.06.01). Selo "dados para a nota" na marca exige razão social e CNPJ.
- **Banco:** `Brand.nfServiceCode` e `Brand.nfServiceDescription`, com travas `Brand_nf_service_code_format` e
  `Brand_nf_service_description_filled`.
- **Pendente do responsável:** preencher razão social e CNPJ de VermeFree e Revita Derma em Marcas (cada uma o seu).
- **Verificado:** testes (224), integração (235; novos: dados da nota na marca, código da marca na conferência),
  typecheck, build, migração sem divergência; capturas no PR.

### CP-161 — 2026-10-22 — Saques em duas etapas (M1.1, D-WDAPPROVE)
- **Feito:** saque passa a ter **em análise → aprovado → pago**. A Gestão (Ana) e o super admin aprovam ou recusam o
  pedido em análise; o Pagamento (Juci) faz o Pix e marca como pago, ou recusa o aprovado com motivo (o valor volta
  para a creator). Pedidos já em análise passam pela Ana também. Tela de saques com abas Em análise / Aprovados /
  Decididos (quem só paga abre nos Aprovados), selo da nota em cada pedido, botão "Conferir de novo" (lê a nota outra
  vez e grava o selo) e o resumo **"Comissão a pagar"**: sacável, em análise, aprovados, a liberar e aguardando (vendas
  ainda sem pagamento). Início da equipe e cartões das marcas: "saques para aprovar" e "saques para pagar". Portal:
  selo "Aprovado" e aviso novo "Saque aprovado" para a creator; aprovado não se cancela mais pela creator.
- **Banco:** status `APPROVED`, colunas `approvedAt`/`approvedById` e travas `Withdrawal_approved_has_author`,
  `Withdrawal_approval_pair`; aprovado conta como pedido aberto (`Withdrawal_one_open_per_creator`), segura a nota
  (`Withdrawal_nf_access_key_once`) e reserva o saldo. Aviso `WITHDRAWAL_APPROVED` em `Notification_valid`.
- **Permissões:** `withdrawals.view` (Gestão e Pagamento: fila, nota e recibo) e `withdrawals.approve` (Gestão);
  `withdrawals.manage` fica com o Pagamento (pagar, abertura, conferência da planilha).
- **Verificado:** testes (223), integração (233; novos: duas etapas, recusa do aprovado, resumo, conferir de novo,
  travas novas), typecheck, build, migração sem divergência; capturas no PR.

### CP-160 — 2026-10-22 — Busca de creator no painel inteiro (M0.5, D-SEARCH)
- **Feito:** "Buscar creator" no topo (Ctrl K / ⌘K), em todas as marcas do acesso: nome, cupom, @, e-mail e CPF (só
  com dado fiscal); o resultado abre a ficha já na marca certa. **Fim da Fase 0 e do M0.0 do plano de melhorias.**
- **Verificado:** integração nova (`creator-search`: marcas do acesso, CPF só com permissão), testes, typecheck, build;
  capturas; clicar no resultado abre a ficha.

### CP-159 — 2026-10-22 — Portal: aguardando pagamento, já usado, condições, mínimo e data do encerramento (M0.4)
- **Feito (D-PORTALM04):** Início com 6 cartões (disponível, a liberar, aguardando pagamento, vendas do mês, comissão
  do mês, já usado), a barra do mínimo do contrato, o desconto e a comissão dela no cartão do cupom e a data no aviso de
  encerramento. Tutorial do Início com os passos novos.
- **Verificado:** integração (`portal`: aguardando 30 dias, já usado, condições), testes, typecheck, build; capturas.

### CP-158 — 2026-10-22 — Marcas: todas em "Todas as marcas", só a escolhida dentro de uma marca
- **Pedido (responsável):** a tela Marcas, dentro da Botanika, mostrava e editava as três.
- **Feito:** Configurações de "Todas as marcas" abre Marcas com as três e a "Nova marca"; dentro de uma marca, Marcas
  mostra e edita só ela, com o atalho "Ver todas as marcas". A moldura reconhece Marcas aberta de "Todas as marcas".
- **Verificado:** unitário (menu e `inAllBrands`), testes, typecheck, build; capturas.

### CP-157 — 2026-10-22 — "Todas as marcas" no seletor; produto certo de cada marca (D-ALLBRANDS)
- **Feito (M0.0.4):** o seletor do topo tem "Todas as marcas" (o item "Alliance" saiu do menu); `/admin` virou o Início
  da Alliance: período com comparação, números somados das marcas, vendas por dia, comparação entre as marcas, top
  creators de todas (com a marca) e o cartão de cada marca com o que espera. Escolher uma marca de lá abre o Início dela.
- **Produto de cada marca (pedido do responsável):** Botanika e VermeFree, suplemento; Revita Derma, produto
  (dermocosméticos). Corrigido também no texto das faixas do contrato, no Desempenho e no endereço do cadastro.
- **Verificado:** integração nova (`alliance-dashboard`), unitários (`kitNoun`, `kitText`), testes, typecheck, build;
  capturas.

### CP-156 — 2026-10-22 — Kit de boas-vindas de 1 produto em todas as marcas (D-WELCOMEKIT1)
- **Pedido (responsável):** em Envios, no início ela escolhe só 1 produto (Botanika um suplemento, Revita um produto
  da marca, e assim por diante). Respostas: o mensal não muda; os kits ainda não escolhidos viram 1; qualquer produto
  ativo da marca.
- **Feito:** migração `20261022230000_welcome_kit_one` (contratos com 1 de boas-vindas, kits pendentes com 1, nova
  versão dos textos de contrato que citavam 3); o produto do kit se chama "suplemento" na Botanika e "produto" nas
  outras marcas (portal, aviso, nota do envio, mensagem de erro).
- **Fátima (D-HUNTERADMIN):** a senha nova do login de hunter foi gravada no banco; dar Gestão da Revita ao mesmo login
  ficou para o painel (Configurações → Equipe → dar papel), porque a conexão com o banco caiu antes.
- **Verificado:** integração nova (`welcome-kit-one`, migração sobre dados), unitário (`kitNoun`), testes, typecheck,
  build, sem divergência de schema.

### CP-155 — 2026-10-22 — Portal da creator com 4 telas (D-PORTAL4)
- **Feito (M0.0.5):** menu Início · Vendas · Saque · Envios; cupom, link (copiar e compartilhar) e cliques no Início,
  numa faixa abaixo dos números (no celular, um embaixo do outro); `/cupom` leva ao Início; avisos só no sininho.
  Tutorial do Início ganhou os passos do cupom, do link e dos cliques (o da tela Cupom saiu).
- **Verificado:** testes (tutorial), integração, typecheck, build; capturas no computador e no celular; `/cupom` redireciona.

### CP-154 — 2026-10-22 — Vendas no modelo da referência (gráfico e top creators)
- **Feito:** período (7, 30, 90 dias, este mês ou de–até; padrão 30 dias) com comparação com o período anterior;
  números (vendas da loja, vendas com cupom de creator e % da loja, comissão gerada, creators que venderam, tickets);
  gráfico de vendas de creators por dia; top creators; lista de todas as vendas em **tabela** (data, pedido, situação,
  cupom, creator ou motivo, produtos e total, comissão) com situação em abas, busca e filtro com/sem creator; no
  celular, cartões. **10 vendas por página**, com "1 de N" e setas em cima e embaixo (pedido do responsável: a tela
  esticava). A lista segue o período; busca sem período escolhido procura em todas as datas (achar pedido antigo).
  CSV com os mesmos filtros. "Olho" para esconder valores. Peças do Início reaproveitadas (`Stat`, `TopCreatorsCard`).
- **Verificado:** unitário (período e filtros), testes, integração, typecheck, build; capturas.

### CP-153 — 2026-10-22 — Editar comissão e desconto no cartão do cupom da ficha (D-RATEDISCOUNT)
- **Pedido (responsável):** antes do merge das Candidatas, um lugar para editar a comissão da creator e o desconto do
  cupom dela. Respostas: no topo da ficha; comissão só daqui pra frente; Gestão e super admin.
- **Feito:** o cartão de cupons da ficha virou "Cupom, comissão e desconto" (o topo ficou "muito em cima", pediu o
  responsável): mostra "Comissão X% · Desconto do cupom Y%", o desconto no selo do cupom e o botão "Editar comissão e
  desconto"; "Criar outro cupom" fica recolhido quando ela já tem cupom;
  desconto muda na Shopify (`discountCodeBasicUpdate`, só o valor, combinável; acha pelo código quando falta o id) e
  depois no banco; comissão abre nova vigência. Mensagens claras quando a Shopify recusa ou não responde.
- **Verificado:** integração nova (`coupon-discount`, Shopify falsa), testes, typecheck, build; capturas; comissão salva
  pela tela no banco local.

### CP-152 — 2026-10-22 — Candidatas no modelo da referência (aprovar/recusar na linha)
- **Feito (M0.0.2/M4.1):** situação Pendentes · Aprovadas · Recusadas; origem em abas (Todas, Site, Captação, Hunter);
  busca e filtros (tipo, hunter, marca de interesse, ordem); alertas clicáveis (esperando há mais de 7 dias, trazidas
  por hunter, podem ser repetidas); **tabela** com avatar, WhatsApp, Instagram e TikTok com seguidores, tipo, origem e
  hunter, há quantos dias chegou; **Aprovar** na linha abre cupom, tipo, comissão, desconto, contrato e e-mail já
  preenchidos para confirmar (cria o cupom na Shopify); **Recusar** na linha pede só o motivo opcional. Clicar na linha
  mostra tudo o que ela respondeu. No celular, cartões com os mesmos botões. Regra nova no `CLAUDE.md`: consultar o
  Drive (só leitura) antes de cada tarefa.
- **Verificado:** testes, integração, typecheck, build; capturas; recusa feita na tela de ponta a ponta (banco local).

### CP-151 — 2026-10-22 — Aprovação passa a copiar Instagram e TikTok; já aprovadas preenchidas
- **Pedido (responsável):** "não vi nenhuma com TikTok" — o formulário Hunter/Captação perguntava o @ do TikTok, mas a
  aprovação não copiava as redes para o cadastro da creator.
- **Feito:** aprovar copia Instagram e TikTok válidos (`usableHandle`); conta que já existia só ganha o que faltava.
  Migração `20261022200000_backfill_social_from_applications` preenche as já aprovadas a partir da candidatura, sem trocar
  o que já estava preenchido. Na lista, o TikTok aparece abaixo do Instagram. Seguidores: não (pedido do responsável).
- **Verificado:** integração (aprovação e migração sobre dados), unitário, typecheck, build, sem divergência de schema.

### CP-150 — 2026-10-22 — TikTok das creators: equipe e creator preenchem (D-SOCIALFILL)
- **Pedido (responsável):** "nenhuma tem TikTok?" — as creators antigas vieram sem o campo; fazer as duas coisas.
- **Feito:** ficha (aba Cadastro → Contato) com Instagram e TikTok editáveis pela equipe; Início do portal pede o
  @ do TikTok a quem não informou (salvar ou "Agora não"); visualização da equipe não altera; auditoria.
- **Verificado:** integração nova (`creator-social`), testes, typecheck, build; capturas.

### CP-149 — 2026-10-22 — Lista mais bonita e ficha completa da creator
- **Pedido (responsável):** lista no modelo da referência com mini ícones de Instagram, TikTok e WhatsApp; ao clicar
  no nome abrir a ficha com tudo da creator, como antes, otimizada e mais bonita.
- **Feito:** ícones próprios das redes (`src/components/ui/social-icons.tsx`); avatar com iniciais; **linha inteira
  clicável** (e o cartão no celular) abre a ficha, sem atrapalhar os links de rede e o copiar. **Ficha**: cabeçalho com
  avatar, situação, tipo, acesso ao portal, conferência, botões de Instagram, TikTok e WhatsApp, "Ver o portal como
  ela", cupom com o link (copiar) e os números principais (vendas 30 dias, ticket, aguardando pagamento, disponível);
  o resto em **abas** (`src/components/ui/tabs.tsx`): Resumo (saldo, conferência, UGC, cupons, últimos eventos),
  Extrato, Contrato, Cadastro e Linha do tempo. Nada saiu da ficha; o link do extrato do mês abre na aba Extrato.
- **Verificado:** testes, integração, typecheck, build; capturas no computador e no celular.

### CP-148 — 2026-10-22 — Lista de creators no modelo da referência
- **Feito (M0.0.2):** situação em abas (Ativas, Pausadas, Encerradas, Pendentes → candidatas) e **tipo em abas**
  (Todos, Influencer, UGC, Prescritor, com contadores); busca por nome, cupom, @, e-mail, WhatsApp ou CPF; **alertas
  clicáveis** (nunca venderam, pararam há 30 dias, sem vender há 60, sem acesso ao portal, com pendência, contrato
  vencendo); concentração das vendas; **tabela** com WhatsApp (abre a conversa), Instagram e TikTok (abrem o perfil),
  cupom (copiar), tipo, vendas totais e dos últimos 30 dias, pedidos, última venda e entrada, ordenável pelo título. No
  celular, cartões. Vendas só para quem vê dinheiro; CPF só para quem vê dado fiscal. Última venda = a mais recente
  entre o pedido do cupom e as vendas atribuídas.
- **Verificado:** integração (dados da lista) e os testes da lista que já existiam, typecheck, build; capturas.

### CP-147 — 2026-10-22 — Início com dashboard; Hunters no menu
- **Pedido (responsável):** o Início "ainda incomoda": modelar o dashboard da referência; Hunters é diferente de
  creator (elas trazem as creators): item próprio. Ordem aprovada: Início → Creators → Candidatas → Vendas; gráficos no
  Início e em Vendas; tipo de creator como abas.
- **Feito:** para quem vê dinheiro, `/admin/marca` virou dashboard: período (7, 30, 90 dias, este mês), tipo de
  creator, "olho" que esconde os valores; faixa **Precisa de você** (cadastros, contratos, sem vender, conferência da
  Ana, saques, aberturas, kits, envios, cupons, cada um leva à tela); 4 números com a variação contra o período
  anterior (vendas de creators e % da loja, comissão gerada, creators que venderam de X ativas, produtos vendidos e
  ticket); vendas por dia; loja inteira (pagas, aguardando, estornadas, canceladas); top 10 creators (abre a ficha) com
  a concentração; top 10 produtos com cupom. Venda conta pelo pagamento, a mesma régua da comissão. Envio e Hunter
  continuam com os cartões. Menu: Hunters virou item próprio.
- **Verificado:** integração do dashboard (período, variação, números, dias, tops, filtro de tipo), teste do menu,
  typecheck, build; capturas.

### CP-146 — 2026-10-22 — M0.0.1 Menu em grupos com abas
- **Pedido (responsável):** "muita tela"; juntar para ficar enxuto e intuitivo, sem perder função. Aprovadas as
  recomendações: Hunters como aba de Creators; aprovação da abertura em Pagamentos e conferência da Ana como alerta em
  Creators; no portal, cupom no Início e avisos só no sininho.
- **Feito (D-MENUGROUPS):** o menu da marca passou de até 15 itens para Início + 5 grupos (Creators, Vendas,
  Pagamentos, Envios, Configurações); cada grupo mostra as telas dele como **abas no topo** (`SectionTabs` na moldura)
  e só as que o papel pode usar. Marcas e Equipe saíram do painel Alliance para Configurações (o painel Alliance fica
  com "Marcas da Alliance" e Configurações até a M0.0.4). Plano atualizado com a etapa M0.0 (5 partes).
- **Verificado:** teste do menu (grupos por papel, abas, aba mais específica), typecheck, build; capturas.

### CP-145 — 2026-10-22 — M0.2 Ficha da creator: números, link e linha do tempo
- **Feito:** no cartão Saldo (quem vê dinheiro), vendas pagas e ticket médio dos últimos 30 dias, **aguardando
  pagamento** (pedidos com o cupom dela ainda não pagos, com a comissão estimada pela taxa de hoje — a taxa só congela
  no pagamento) e comissão estornada. Em Cupons, o **link rastreado** (`/r/marca/CUPOM`, D-LINK) com "Copiar link".
  **Linha do tempo** (cadastro, aprovação, conferência da Ana, convite, contrato, cupom, taxa, primeira venda,
  liberações, envios, saques, encerramento) com **observações da equipe** (D-CREATORNOTE). Saques, taxa e liberações
  só aparecem para quem vê dinheiro. Migração `20261022180000_creator_notes`.
- **Verificado:** integração (números, observação: permissão, tamanho, travas `CreatorNote_body_length` e somente
  inserção; linha do tempo e o que o Envio não vê), migração sem divergência, typecheck, build; capturas.

### CP-144 — 2026-10-22 — M0.1 Vendas da equipe
- **Feito:** tela `/admin/vendas` (menu "Vendas", para quem tem `money.view`: Gestão, Pagamento e super admin; só a
  marca escolhida): todas as vendas que chegaram da Shopify, mais novas primeiro, 50 por página; situação (paga,
  aguardando pagamento, estornada, cancelada, teste — a mesma régua da comissão), cupons, creator com link para a ficha
  ou o **motivo** de não ter creator (sem cupom, PROMO, cupom sem tipo, cupom de creator sem dona na data, fora do
  sistema), valor dos produtos e total, comissão já lançada ("quando pagar" se aguardando). Busca por pedido, cupom ou
  creator; filtro com/sem creator e período; contagem por situação; CSV com os mesmos filtros (`/admin/vendas/csv`,
  ";" e vírgula decimal para o Excel). Regras puras em `src/domain/sales.ts`, consulta em `src/lib/sales/list.ts`.
- **Verificado:** unitários (situação, motivo, CSV), integração (filtros, comissão, outra marca não vaza, CSV),
  typecheck, build; capturas.

### CP-143 — 2026-10-22 — Plano de melhorias aprovado
- **Pedido (responsável):** mapear o painel e o portal de referência (Bigboom) e montar um plano por setor; depois,
  revisar o plano pensando na Alliance ("o que você faria diferente?") e juntar os dois.
- **Feito:** `docs/PLANO-MELHORIAS.md` (fases 0 a 5, o que não muda, o que fica fora de propósito e 13 decisões em
  aberto) e a fila "M" no topo da fila de tarefas. Nada do app mudou.
- **Próxima:** M0.1 (Vendas da equipe).

### CP-142 — 2026-10-22 — Cupom do cadastro: exemplo com nome, sem número
- **Pedido (responsável):** o exemplo "SEUCUPOM10" sugere 10% de desconto ou comissão e pode conflitar com campanhas;
  orientar a usar o nome ou apelido. Número continua permitido.
- **Feito:** exemplo "SEUNOME" e a dica "Use o seu nome ou apelido (ex.: MARIA ou JUJUFIT), sem números de desconto";
  a mensagem de erro também cita só nome.
- **Verificado:** testes do cadastro; captura.

### CP-141 — 2026-10-22 — Cadastro de creator com conta, no modelo da referência
- **Pedido (responsável):** o formulário de inscrição estava burocrático; seguir o cadastro da referência (Bigboom) e
  adaptar o sistema a ele. Respostas: a conta nasce com senha e a Ana aprova depois; Pix pedido no saque; cupom igual
  à referência (letras e números, 3 a 20); tipo Influencer por padrão.
- **Feito (D-SIGNUPACCOUNT):** `/inscricao/[marca]` virou um cartão só (marca na cor dela, "Cadastro de creator") com
  Seus dados, Contato, Redes sociais (TikTok novo), Seu cupom (aviso na hora se já está em uso), Endereço (CEP
  primeiro) e Senha. O envio cria login, conta e inscrição ligada (migração `20261022120000_signup_account`: `tiktok` e
  `CreatorApplication.accountId`); falhou no banco, o login criado é apagado. Logada antes da aprovação, `/conta`
  mostra "cadastro em análise" (ou "não aprovado"). Na aprovação, a conta do cadastro é usada (e-mail do login, sem
  convite) e o WhatsApp de boas-vindas manda entrar com a senha. Cupom novo da equipe também aceita números, até 20.
- **Fora desta tarefa:** a página não mostra mais a abertura com "Como funciona a parceria" (a referência não tem);
  o bloco segue no código esperando as mudanças da Ana.
- **Verificado:** unitários, integração (conta + inscrição, cupom reservado, e-mail/CPF repetidos, limite, robô,
  login apagado em falha, aprovação usando a conta), typecheck, build, migração sem divergência; capturas.

### CP-140 — 2026-10-21 — Referência: portal de creators da Bigboom (tarefa avulsa, só documento)
- **Pedido do responsável:** engenharia reversa do portal da Bigboom (autorizada pelo dono) e comparação com o nosso,
  adaptada às 3 marcas. Tarefa fora da fila; a fila não muda e nada do app foi alterado.
- **Feito:** `docs/referencias/bigboom.md`, com o mapa das 5 telas do portal da creator, as regras visíveis, o que
  eles têm e nós não (loja com saldo, "aguardando pagamento", "já usado", condições no Início, aba de dados, aviso
  de encerramento) e as perguntas de negócio de cada item. **Nada disso é decisão.**
- **Limite:** o login disponível era de uma creator de teste encerrada e sem vendas; o lado da equipe (captação →
  envios) não foi visto. Capturas fora do repositório (têm dados pessoais da conta de teste).
- **Próxima:** segue A2 (VermeFree). Para completar a referência: login de equipe da Bigboom.

### CP-139 — 2026-10-20 — Endereço da inscrição em campos, com CEP primeiro
- **Pedido (responsável):** trocar a caixa grande "Endereço para entrega dos suplementos" por um campo para cada coisa,
  com o CEP primeiro preenchendo o máximo possível.
- **Feito (D-SIGNUPADDR):** no bloco "Receber e ganhar", campos CEP → rua, número, complemento (opcional), bairro, cidade e
  UF. Com os 8 números do CEP o formulário busca no ViaCEP (direto do navegador) e completa rua, bairro, cidade e UF; o
  cursor vai para o número. CEP não encontrado ou sem resposta: aviso e a pessoa preenche à mão. Erro mostrado em cada
  campo. A resposta continua gravada como texto na mesma pergunta ("Rua, nº — compl., bairro, cidade/UF, CEP 00000-000"),
  então a equipe lê igual e nada muda no banco.
- **Verificado:** testes unitários (montagem do texto e erros por campo), integração da inscrição, typecheck; capturas
  com a resposta do ViaCEP simulada (a rede do ambiente de teste não alcança o ViaCEP).

### CP-138 — 2026-10-20 — CI sem baixar imagem do Postgres
- **Pedido (responsável):** trocar a origem do banco de teste do CI, que falhava com "toomanyrequests: Data limit
  exceeded" ao baixar a imagem `postgres:16` (espelho do Docker Hub na AWS) antes de qualquer teste.
- **Feito:** `.github/workflows/ci.yml` usa o Postgres que já vem instalado na máquina do GitHub (liga o serviço, define a
  senha e cria o banco `creator_club_test`); sem `services`, sem download de imagem.
- **Verificado:** CI do próprio PR passando com o Postgres da máquina.

### CP-137 — 2026-10-19 — Leitura das 3 planilhas ligada (S2 e S3 concluídos)
- **Feito pelo responsável:** trocou o código do projeto "Creator Club - leitura" pelo `docs/sheets/leitura.gs`
  (Central, Envios e Pagamentos) e rodou "instalar".
- **Verificado (responsável):** registro de execução com as 3 respostas `"ok":true`. Planilha de Pagamentos sem
  alteração no Drive (última edição 07/10).
- **Próxima:** S4 (VermeFree e modelo para planilhas novas), quando o responsável pedir.

### CP-136 — 2026-10-19 — Planilha de pagamentos só para conferência (S3)
- **Decidido (responsável):** a planilha "Pagamentos influencers - Botanika" serve só para conferência: o sistema
  compara cada linha com o que calculou e mostra as diferenças; nada de dinheiro muda. Julho, agosto e setembro da
  planilha **já foram pagos** (fora do sistema) — fonte para o E0.2; registrar como saques pagos só com decisão própria.
- **Feito:** `src/domain/payments-sheet.ts` (período da aba: "VENDAS AGOSTO/26" ou "DO DIA 23/06 AO DIA 31/07";
  dinheiro e % da planilha; tolerância de R$ 1,00); `src/lib/sheets/pagamentos.ts` (`readPagamentos` guarda as linhas
  sem o Pix; `paymentsCheck` compara pelo cupom no período: vendas pela data do pagamento, pedidos, % congelada e
  comissão do extrato); rota `leitura` aceita `pagamentos`; `docs/sheets/leitura.gs` com a terceira planilha; tela
  `/admin/saques/conferencia` (quem tem `money.view`; só as diferenças ou todas) e link na tela de Saques.
- **Verificado:** unitário (período, dinheiro, %) e integração (confere, vendas e comissão diferentes, cupom fora do
  sistema, sem Pix guardado, extrato intacto). `npm test`, `npm run test:integration`, `npm run typecheck`,
  `npm run build` passando; capturas no PR.

### CP-135 — 2026-10-19 — Cadastros a revisar (limpeza de nomes e repetidas)
- **Pedido (responsável):** preparar a limpeza dos cadastros com nome errado (linha da planilha colada no nome, nome de
  cupom) e repetidos. Sem acesso ao banco de produção, a lista sai numa tela para a equipe corrigir na ficha.
- **Feito:** `src/domain/data-review.ts` (`nameProblems`: telefone, link, @ ou número longo no nome; nome com cara de
  cupom; `nameKey`: nome sem acento e sem de/da/do); `src/lib/creators/data-review.ts` (`dataReview`: também mesmo
  nome ou mesmo CPF na marca e criadas pela planilha em 16/10, com cupom, pedidos e extrato de cada uma); tela
  `/admin/creators/revisar` (só lista, com "Parecida com" e "Abrir ficha"; quem tem `creators.edit`) e link na lista
  de Creators. A correção é na ficha: editar o nome ou desligar a repetida (nada é apagado).
- **Verificado:** unitário e integração novos; `npm test`, `npm run test:integration`, `npm run typecheck`,
  `npm run build` passando; capturas no PR.

### CP-134 — 2026-10-19 — Seletor de creator com busca (Cupons e Envios)
- **Pedido (responsável):** trocar a lista longa de creators (`<select>` nativo) por um seletor mais fácil e bonito, em
  todas as telas que tinham esse tipo de lista.
- **Levantamento:** só duas telas escolhem uma creator numa lista: Cupons (confirmar a dona) e Envios (novo envio). As
  outras listas são curtas (mês, tipo, marca, papel, contrato) e ficam como estão.
- **Feito:** `src/components/ui/picker.tsx` (`Picker`: busca por nome, cupom, @ ou e-mail sem acento; setas, Enter e
  Esc; selo "inativa"/"sem endereço"; campo escondido para o formulário); `src/lib/creators/picker.ts` (detalhe
  "CUPOM · @ · e-mail", sem o e-mail falso da importação). Usado em `OwnerForm` (Cupons) e `NewShipmentForm` (Envios).
- **Verificado:** unitário novo; `npm test`, `npm run test:integration`, `npm run typecheck`, `npm run build`
  passando; capturas no PR.

### CP-133 — 2026-10-16 — Inscrição: aceite novo e "Como funciona a parceria" (pedido da Ana)
- **Decidido (responsável):** texto de aceite da Ana, com "Creator Club" no lugar de "Creator Hub"; bloco "Como
  funciona a parceria" no topo do formulário da marca com o texto aprovado.
- **Feito:** `signupConsentText` novo (marca no lugar de Botanika); `partnershipTerms` em `src/domain/signup.ts`
  (cupom e desconto, comissão, fechamento no dia 1 com o mínimo, saque do dia 1 ao 10 com NF e pagamento até o dia 15,
  produtos, contrato de 6 meses / UGC 3); números vêm da marca (`defaultDiscountBps`, `defaultCommissionBps`) e do
  contrato mais recente de cada tipo (mínimo e meses); sem número, o texto não cita. Bloco no topo de
  `/inscricao/[marca]`.
- **Verificado:** unitário novo (texto com e sem números) e aceite atualizado; `npm test`, `npm run typecheck`,
  `npm run build` passando; capturas no PR.

### CP-132 — 2026-10-16 — Planilha de envios lida pelo sistema (S2)
- **Decidido (responsável):** cada linha da planilha "Envios de pedidos creators - Botanika" vira um envio na ficha e
  no portal da creator (D-SHEETREADONLY).
- **Feito:** `src/lib/sheets/envios.ts` (`readEnvios`): creator pelo CPF ou e-mail (aceita os dois trocados de
  coluna); produtos em texto na nota, endereço em texto (`{ raw }`); "ENVIADO?" Sim com rastreio = Enviado (Correios
  quando o código tem o formato deles), senão Preparando; a mesma linha não duplica (ligação linha → envio guardada em
  `SheetSync.snapshot`); se a equipe já criou o envio, a linha com rastreio completa o envio dela ainda sem rastreio;
  nunca mexe em entregue/cancelado; não conta como kit; a primeira leitura traz o histórico sem avisar as creators,
  depois "Enviado" pela planilha avisa a creator; linha sem creator vira aviso. A rota
  `/api/sheets/[marca]/[planilha]/leitura` aceita `envios`. Script único `docs/sheets/leitura.gs` (Central + Envios;
  substitui `central-leitura.gs`). Cartão "Planilhas (só leitura)" na tela Sync com as duas planilhas e os avisos.
- **Falta (responsável):** trocar o código do projeto "Creator Club - leitura" e rodar "instalar".
- **Verificado:** integração nova (histórico sem aviso; CPF/e-mail trocados; não duplica; Não → Sim muda o mesmo envio
  e avisa; completa envio da equipe; sem creator vira aviso). `npm test`, `npm run test:integration`,
  `npm run typecheck`, `npm run build` passando.

### CP-131 — 2026-10-16 — Leitura da Central ligada (S1 concluído)
- **Feito pelo responsável:** projeto "Creator Club - leitura" no Apps Script da conta Botanika (fora da planilha),
  segredo colado, "instalar" executado (gatilho de 15 min).
- **Verificado:** registro de execução `{"ok":true,"rows":76,"matched":75,"unmatched":1,"applied":0,"baseline":false}`
  (a primeira execução marcou o ponto de partida; 1 linha sem creator no sistema virou aviso na tela Sync); a Central
  não foi modificada (Drive: última alteração é a restauração das 11h42).
- **Próxima:** S2 Envios de pedidos (só leitura), quando o responsável pedir.

### CP-130 — 2026-10-16 — Central lida pelo sistema, só leitura (S1)
- **S0 concluído:** a conferência do desfazer com a hora real da última edição da planilha (15/10 15h) deu 0 campos
  a voltar: nos 72 campos a planilha era mais nova que o sistema. As 9 creators criadas pela planilha ficam
  (responsável: "essas novas já têm que estar usando o creator club").
- **Mudou:** a chave da conta de serviço do Google é bloqueada pela política da organização
  (`iam.disableServiceAccountKeyCreation`); responsável escolheu o script separado: um projeto do Apps Script na conta
  da Botanika, fora da planilha, que só lê (D-SHEETREADONLY atualizada).
- **Feito:** migração `20261016180000_sheet_snapshot` (`SheetSync.snapshot`); `readCentral` em
  `src/lib/sheets/central.ts` (primeira leitura só marca o ponto de partida; depois só a célula que mudou entra, pela
  regra da edição mais recente; texto fora de Sim/Não no checklist é ignorado; linha sem creator no sistema vira aviso,
  sem criar creator); rota `/api/sheets/[marca]/central/leitura` (`FORMS_SECRET`); script
  `docs/sheets/central-leitura.gs` (só lê; título de coluna repetido vale só a primeira); cartão da tela Sync.
- **Falta (responsável):** colar o script em script.google.com com a conta da Botanika, pôr o segredo e rodar "instalar".
- **Verificado:** integração nova (ponto de partida; só o Pix mudado entra; telefone mudado pela equipe fica; "Vídeo
  entregue" não apaga; linha sem creator vira aviso). `npm test`, `npm run test:integration`, `npm run typecheck`,
  `npm run build` passando; migração × schema sem divergência.

### CP-129 — 2026-10-16 — Planilhas só leitura e desfazer a primeira ligação (S0)
- **Aconteceu:** ao rodar "instalar" (CP-128), o script escreveu na Central (coluna ID CREATOR CLUB, CPF/CNPJ
  formatados, a segunda coluna OBS da aba UGC por cima da primeira, "Vídeo entregue" apagado em CONTRATO ASS.) e
  mandou a planilha inteira ao sistema como "editada agora", trocando dados mais novos do sistema. O responsável:
  "não era pra ter editado nada nas planilhas... não podemos mudar nada no fluxo do povo".
- **Decidido:** D-SHEETREADONLY (substitui D-SHEETSYNC): o sistema só lê as planilhas, pelo Google, sem script e sem
  coluna nova; vale a edição mais recente (mudança detectada comparando com a leitura anterior); desfazer a ligação.
- **Feito pelo responsável:** apagou os acionadores e o código do script; restaurou a Central na versão de 15/10 15:00
  (a última antes do script; ninguém mais editou hoje).
- **Feito:** rota do script (`/api/sheets/[marca]/[planilha]`) responde 410; `docs/sheets/central-apps-script.gs`
  removido; `src/lib/sheets/undo.ts` + rota `/api/sheets/[marca]/central/desfazer` (`FORMS_SECRET`) voltam, campo a
  campo, o valor da cópia de segurança onde a última alteração ainda é da planilha (o que a equipe mudou depois fica;
  auditoria `sheet.undo`); workflow manual "Desfazer planilha" (`.github/workflows/sheet-undo.yml` +
  `scripts/sheet-undo.mjs`) abre a cópia das 3h57 de hoje num banco temporário e manda os valores antigos; log só com
  contagens. Cartão "Planilhas" da tela Sync diz que está desligada.
- **Falta (responsável):** segredo `FORMS_SECRET` no GitHub (Settings → Secrets → Actions) e rodar o workflow.
- **Verificado:** integração nova (conferência não muda nada; aplicar volta Pix, endereço, cidade, observação e
  checklist; telefone mudado pela equipe depois fica; rodar de novo não volta nada). `npm test`,
  `npm run test:integration`, `npm run typecheck`, `npm run build` passando.

### CP-128 — 2026-10-16 — Central de creators sincronizada com o sistema (S1)
- **Decidido:** D-SHEETSYNC (respostas do responsável: todas as planilhas em uso; vale a última alteração, de onde
  vier; nos dois sentidos; dinheiro entra a conferir).
- **Feito:** migração `20261016120000_sheet_sync` (`FieldStamp` + gatilho que carimba a hora de cada campo
  sincronizado de `CreatorAccount` e `Creator`; `SheetSync`; `SheetSyncIssue`); `src/domain/sheets.ts` (colunas da
  Central, Sim/Não, datas, cidade/UF); `src/lib/sheets/central.ts` (entrada campo a campo pela hora, creator nova pela
  aba, cupom vira aviso; volta com os dados do sistema e as creators novas); rota `/api/sheets/[marca]/[planilha]`
  (`FORMS_SECRET`); script `docs/sheets/central-apps-script.gs`; cartão "Planilhas" na tela Sync com os avisos.
- **Falta (responsável):** colar o script na Central da Botanika, pôr o segredo e rodar "instalar".
- **Verificado:** integração nova (edição mais nova aplica, mais antiga que o sistema não; carimbo do gatilho; cupom e
  CPF inválido viram aviso; linha nova vira creator; volta completa e por data) e unitário das colunas. `npm test`,
  `npm run test:integration`, `npm run typecheck`, `npm run build` passando; migração × schema sem divergência.

### CP-127 — 2026-10-15 — Formulário de inscrição por marca e um hunter por marca (U1)
- **Decidido:** D-SIGNUPBRAND (pedidos da Ana; respostas do responsável: link geral vira escolha de marca, travar um
  hunter por marca, identidade da marca com as cores do sistema). Giovanna sai da equipe (o responsável remove em
  Equipe); Vanessa fica hunter da Botanika.
- **Feito:** `/inscricao/[marca]` com as cores e o nome da marca; `/inscricao` escolhe a marca; perguntas e aceite com o
  nome da marca; candidatura só na marca do formulário; `/i/código` abre o formulário da marca do hunter; código único
  entre marcas e uma marca por hunter; link de hunter removido deixa de valer; tela Hunters mostra o link do formulário
  de cada marca.
- **Verificado:** integração nova (código único, uma marca por hunter, link de hunter removido, candidatura só na
  marca do formulário) e unitário (textos com a marca). `npm test`, `npm run test:integration`, `npm run typecheck`,
  `npm run build` passando; capturas com banco local.

### CP-126 — 2026-10-15 — Mensagem de aprovação da Ana, sem mensagem de recusa (U1)
- **Validado em produção:** contrato pelo Autentique da Botanika assinado de ponta a ponta (teste do responsável com a
  creator de teste da Ana, 2026-10-15): assinatura reconhecida, cupom e kit de boas-vindas liberados.
- **Feito (pedidos da Ana):** mensagem de WhatsApp de aprovada com contrato no Autentique trocada pelo texto da Ana
  (marca, tipo, nome e e-mail trocados sozinhos; frase do propósito e 💜 só na Botanika até virem as das outras
  marcas); recusa sem mensagem de WhatsApp; fim da inscrição: "caso você seja aprovado(a), te enviaremos um WhatsApp".
- **Próximo (já combinado):** formulário por marca com a cor da marca, link geral vira escolha de marca, um hunter por
  marca, perguntas com o nome da marca.
- **Verificado:** teste unitário da mensagem. `npm test`, `npm run typecheck`, `npm run build` passando.

### CP-125 — 2026-10-14 — Isolamento entre marcas para a equipe (U1)
- **Decidido:** D-BRANDISOLATION (pedido do responsável).
- **Feito:** auditoria de todas as telas da equipe, ações, rotas de NF e recibo e da escolha de marca (nenhum vazamento
  para Envio e Pagamento); aprovação recusa e-mail de creator de marca fora do acesso de quem aprova; painel e Início da
  hunter só com as marcas em que ela é hunter hoje. Convites do Álvaro e da Juci refeitos só para a Botanika (7 dias)
  e convite da Vanessa (super admin) conferido.
- **Verificado:** integração nova (aprovação entre marcas recusada sem ir à Shopify; quem tem as duas marcas aprova;
  hunter que deixou a marca). `npm test`, `npm run test:integration`, `npm run typecheck`, `npm run build` passando.

### CP-124 — 2026-10-14 — Instagram e WhatsApp clicáveis na candidata e na ficha (U1)
- **Pedido do responsável:** links das redes e do WhatsApp clicáveis onde estão os dados de quem quer entrar e de
  quem já é creator.
- **Feito:** `src/domain/social.ts` (perfil do Instagram a partir de "@ana", "ana" ou link; conversa no WhatsApp com
  55; links das respostas do formulário) e `src/components/ui/contact-links.tsx`; usados no cartão da candidata
  (Instagram, telefone e "Mais respostas") e no Contato da ficha.
- **Verificado:** teste unitário novo. `npm test`, `npm run typecheck`, `npm run build` passando; capturas com banco local.

### CP-123 — 2026-10-14 — Telefone do hunter (U1, pedido da Ana)
- **Feito:** coluna `phone` (opcional) em `User` (migração `20261014120000_user_phone`); telefone ao criar o link do
  hunter e "Adicionar/Salvar telefone" em cada hunter na tela Hunters, com atalho para o WhatsApp; troca auditada
  (`hunter.phone`), só para quem edita a marca.
- **Também nesta data:** chaves do Autentique da Botanika e da VermeFree conectadas pelo responsável (conta conferida
  pela API). Falta a Revita.
- **Verificado:** integração ampliada (telefone inválido, troca, limpar, sem permissão, não hunter). `npm test`,
  `npm run test:integration`, `npm run typecheck`, `npm run build` passando; migração × schema sem divergência;
  capturas com banco local.

### CP-122 — 2026-10-14 — Erro ao assinar o contrato no portal e telefone no contrato (U1)
- **Achado no teste da Ana (Ana Eliza):** ao assinar, "This page couldn't load". Causa: a carga de D-KITANA já tinha
  liberado o kit de boas-vindas dela, e a assinatura tentava criar outro (trava `KitGrant_creatorId_kind_month_key`).
  O endereço da inscrição era "." e aparecia pré-preenchido.
- **Feito:** a assinatura não cria kit de boas-vindas se já existe um; endereço da inscrição com menos de 10
  caracteres não é pré-preenchido; campo "Telefone (WhatsApp)" obrigatório no contrato (pedido do responsável),
  pré-preenchido do cadastro e gravado nele.
- **Verificado:** integração nova com o caso dela (kit já liberado + endereço "."). `npm test`,
  `npm run test:integration`, `npm run typecheck`, `npm run build` passando.

### CP-121 — 2026-10-13 — Mini tutoriais nas telas da equipe (U1)
- **Decidido:** D-TUTORIAL, parte da equipe (respostas do responsável: telas da rotina de cada um; balões por papel).
- **Feito:** 37 textos novos em `src/domain/tutorial.ts` para Início da marca, Candidatas, Creators, ficha, Cupons, Envios,
  Saques e Desempenho; "?" nos cartões (`Card` ganhou `help`) e botão "?" no topo da equipe; componente movido para
  `src/components/ui/tour.tsx`. O botão do topo some nas telas sem tutorial.
- **Falta:** o responsável revisar os textos nas capturas do PR.
- **Verificado:** teste unitário ampliado (telas da equipe pela URL; passo de botão que o papel não tem some). Capturas
  como Gestão, Envio e Pagamento com banco local. `npm test`, `npm run typecheck`, `npm run build` passando.

### CP-120 — 2026-10-13 — Mini tutoriais em balão no portal da creator (U1)
- **Decidido:** D-TUTORIAL (respostas do responsável: os dois formatos; portal das creators primeiro; nós escrevemos
  e ele revisa).
- **Feito:** textos em `src/domain/tutorial.ts` (24 textos, versão UGC sem comissão); passo a passo no primeiro
  acesso de cada tela e "?" em cada cartão (`src/components/portal/tour.tsx`); botão "?" no topo para ver de novo.
- **Falta:** o responsável revisar os textos nas capturas do PR.
- **Verificado:** teste unitário novo (tela pela URL, passos que faltam na tela, posição do balão, UGC sem
  comissão). `npm test`, `npm run typecheck`, `npm run build` passando; capturas com banco local (computador claro,
  celular escuro).

### CP-119 — 2026-10-13 — Pedido de kit pela creator com aprovação da Ana (U1)
- **Decidido:** D-KITAPPROVAL (respostas do responsável: só com kit liberado; até 3; tudo passa pela Ana).
- **Feito:** situação `AWAITING_APPROVAL` e colunas `approvedAt`, `approvedById`, `rejectReason` no envio (trava
  `Shipment_approval`); `approveShipment` e `rejectShipment` (kit volta a PENDING); botão "Solicitar pedido" e passos
  Solicitado → Aprovado → Enviado → Entregue no portal; aprovar ou recusar em Envios; "Pedidos a aprovar" no Início.
  O aviso "não cadastrou o endereço" some quando há endereço informado.
- **Verificado:** integração nova (Envio não envia antes; recusa devolve o kit; aprovação vai para Preparando;
  travas). `npm test`, `npm run test:integration`, `npm run typecheck`, `npm run build` passando; migração × schema
  sem divergência; capturas com banco local.

### CP-118 — 2026-10-13 — Kit de 3 e tabela da Ana em todos os contratos (U1)
- **Decidido:** D-KITANA (opção a do responsável).
- **Feito:** migração `20261013210000_kit_ana_table` (versões de contrato das 3 marcas, mínimo da marca, nova versão
  do texto de prescritor, kit de boas-vindas para as ativas que nunca receberam); fechamento do mês só dá kit mensal a
  quem já teve envio.
- **Verificar no deploy:** quantos kits de boas-vindas nasceram (esperado ~70: 28 Botanika, 37 VermeFree, 5 Revita).
- **Verificado:** teste de integração do kit mensal ajustado (quem nunca recebeu não ganha). `npm test`,
  `npm run test:integration`, `npm run typecheck`, `npm run build` passando; migração × schema sem divergência.

### CP-117 — 2026-10-13 — Autentique, parte 2: aprovar → contrato → assinado → cupom e kit (U1)
- **Decidido:** D-AUTENTIQUE (fluxo completo).
- **Feito:** tabela `ContractRequest` (RLS; travas `ContractRequest_signed_has_date`, `_rejected_has_date`,
  `_pending_coupon_discount`, `_one_open_per_creator`); `src/lib/autentique/contracts.ts` (envio, conferência, cupom
  depois da assinatura, kit de boas-vindas); tarefa `autentique.check` a cada 5 min; aprovação com Autentique;
  Candidatas mostra "contrato enviado" com WhatsApp novo; cartão "Contrato pelo Autentique" na ficha.
- **Teste combinado:** creator de teste da Ana (Botanika, influencer out/26), em modo teste.
- **Verificado:** integração nova (aprovação sem cupom até assinar, assinado cria cupom e kit de 3, recusado e
  reenvio, sem Autentique segue o portal). `npm test`, `npm run test:integration` (203), `npm run typecheck`,
  `npm run build` passando; migração × schema sem divergência; capturas com banco local.

### CP-116 — 2026-10-13 — Autentique, parte 1: conexão da conta por marca (U1)
- **Decidido:** D-AUTENTIQUE (Autentique obrigatório; chave da API por marca).
- **Feito:** `src/lib/autentique/` (cliente GraphQL JSON e multipart, conexão cifrada, PDF do contrato com `pdf-lib`
  1.17.1); cartão "Autentique (contratos)" na página Shopify com chave e modo teste.
- **Próximo:** parte 2 (aprovar → contrato pelo Autentique → assinado → cupom e kit); chave da Botanika recebida,
  VermeFree e Revita em breve. Depois, o kit (opção a).
- **Verificado:** testes unitários (cliente, multipart, PDF) e de integração (conexão cifrada, permissão, chave
  recusada). `npm test`, `npm run typecheck`, `npm run build` passando.

### CP-115 — 2026-10-13 — Endereço que não aparecia, texto da nota e emoji (U1, feedback da Ana)
- **Decidido:** D-ADDRINFORMED, D-NFSERVICE; tirado o emoji da mensagem de boas-vindas (chegava como "�").
- **Achado:** 63 creators ativas da Botanika e 19 da VermeFree têm o endereço da carga numa linha só (sem CEP); o
  sistema mostrava "não cadastrou". A ficha não mostrava endereço nenhum.
- **Feito:** `informedAddressFor`, `partialAddressText`, `zipFromText`; endereço na ficha (Contato); portal mostra o
  endereço informado e já preenche o CEP; texto do serviço na tela de saque (`NF_SERVICE_TEXT`).
- **Próximo (decidido pelo responsável):** kit de 3 produtos para todos (boas-vindas e mensal; mensal só depois de a
  creator estar rodando) e a tabela da Ana para todos os contratos; depois, Autentique (chave da Botanika recebida;
  VermeFree e Revita em breve).
- **Verificado:** testes unitários e de integração novos. `npm test`, `npm run test:integration` (199),
  `npm run typecheck`, `npm run build` passando; captura da ficha com banco local.

### CP-114 — 2026-10-13 — Primeiro feedback da Ana: último pedido, pendências e cupom só com letras (U1)
- **Decidido:** D-LASTORDER, D-CREATORPENDING, D-SIGNUPCOUPON. (O filtro por tipo pedido por ela já existia: D-CREATORCAT.)
- **Feito:** `lastOrderFor` (`src/lib/creators/last-order.ts`) e `creatorPendings` (domínio) na lista Creators: último
  pedido ao lado do nome, selos das pendências, filtro "Só com pendência". Inscrição: cupom só letras, 2 a 8.
- **Verificado:** testes unitários novos (pendências, cupom); integração nova (último pedido no período da dona,
  ignora cancelado e teste; pendências). `npm test`, `npm run test:integration` (198), `npm run typecheck`,
  `npm run build` passando; capturas com banco local.

### CP-113 — 2026-10-13 — Textos da inscrição mais atraentes (U1)
- **Feito (pedido do responsável):** topo "Sua influência vale dinheiro. Comece pelo seu cupom."; quatro vantagens
  (comissão em cada venda, cupom com o seu nome, produtos em casa, seu portal) e os 3 passos em linha; blocos com
  textos novos (Quem é você, Suas redes, Suas marcas, Receber e ganhar); etapa 2 "Marcas e comissão"; botão "Quero
  fazer parte"; tela final nova. Sem números de comissão (cada marca e contrato tem o seu).
- **Verificado:** capturas (computador claro, celular escuro). `npm test`, `npm run typecheck`, `npm run build` passando.

### CP-112 — 2026-10-13 — Inscrição em duas etapas (U1)
- **Decidido:** D-SIGNUPSTEPS mudada para duas etapas: "Você e suas redes" e "Marcas e pagamento".
- **Verificado:** teste das etapas ajustado; capturas das duas etapas. `npm test`, `npm run typecheck`, `npm run build`
  passando.

### CP-111 — 2026-10-13 — Inscrição em três etapas (U1)
- **Decidido:** D-SIGNUPSTEPS.
- **Feito:** `SIGNUP_STEPS` (Você · Perfil e marcas · Envio e pagamento); topo fixo com as etapas e a barra de
  progresso; "Continuar" confere a etapa; "Voltar"; erro do envio abre a etapa certa; ícone em cada bloco.
- **Verificado:** teste unitário novo (cada bloco em uma etapa); capturas das três etapas (computador claro, celular
  escuro). `npm test`, `npm run typecheck`, `npm run build` passando.

### CP-110 — 2026-10-13 — Novo visual da inscrição (U1)
- **Decidido:** D-SIGNUPDESIGN (pedido do responsável: sem etapas, preto e branco da Alliance, detalhes das marcas,
  animações, mais intuitiva).
- **Feito:** `/inscricao` refeita: topo preto com brilho nas cores das marcas e "como funciona" em 3 passos; blocos
  `SIGNUP_SECTIONS`; cartões de marca coloridos; opções com marcação animada; barra de progresso fixa; prévia do cupom
  (`signupCouponPreview`); tela de "inscrição recebida" animada. Mesmas perguntas, mesmo envio.
- **Verificado:** testes unitários novos (cada pergunta em um bloco; prévia do cupom); capturas com banco local (claro,
  escuro, celular). `npm test`, `npm run typecheck`, `npm run build` passando.

### CP-109 — 2026-10-13 — Seletor de categoria na lista Creators (U1)
- **Decidido:** D-CREATORCAT (pedido do responsável no dia 1 de teste).
- **Feito:** seletor "Todas as categorias / Influencer / UGC / Prescritor" com contagem, etiqueta da categoria em cada
  creator, `?categoria=` na URL. Filtro puro em `src/domain/creator-category.ts`.
- **Produção, a pedido do responsável:** Ana virou super admin (acesso igual ao do responsável; auditado). Vercel voltou
  às 12:11 (Brasília) depois do pagamento; fila sem pendências.
- **Verificado:** teste unitário novo; capturas com banco local. `npm test`, `npm run typecheck`, `npm run build` passando.

### CP-108 — 2026-10-11 — Convite em várias marcas; acessos do dia 1 de teste (U1)
- **Decidido:** D-INVITEBRANDS.
- **Feito:** migração `invite_extra_brands` (`StaffInvite.extraBrandIds`); convite com "Mesmo papel também em"; aceitar
  dá o papel em todas; o link mostra as marcas. Corrigido: depois de gerar o convite, o papel voltava a "Super admin"
  com a marca ainda aparecendo.
- **Acessos (produção, a pedido do responsável):** senha temporária para a Ana (nunca tinha entrado; auditoria
  `auth.temp_password`); convites abertos do Álvaro (Envio) e da Juci (Pagamento), nas três marcas.
- **Verificado:** integração nova (convite em três marcas, marca inexistente recusada); migração × schema sem
  divergência; capturas com banco local. `npm test`, `npm run test:integration` (197), `npm run typecheck`,
  `npm run build` passando.

### CP-107 — 2026-10-11 — Convite aberto da equipe: a pessoa escolhe o e-mail (U1)
- **Decidido:** D-OPENINVITE.
- **Feito:** migração `open_staff_invite` (`StaffInvite.email` opcional e trava `StaffInvite_open_not_super_admin`);
  `createStaffInvite` aceita e-mail em branco (não para super admin); `acceptStaffInvite` usa o e-mail da conta no
  convite aberto; `/convite/[token]` pede e-mail e senha; Equipe com "E-mail (opcional)" e "e-mail no primeiro acesso" nos
  pendentes; convite aberto não vai por e-mail.
- **Verificado:** integração nova (aceite com o e-mail escolhido, uso único, super admin recusado, trava pelo nome);
  migração × schema sem divergência; capturas com banco local. `npm test`, `npm run test:integration` (196),
  `npm run typecheck`, `npm run build` passando.

### CP-106 — 2026-10-11 — Revita Derma criada (A3, parte 1)
- **Decidido:** D-RDRULES. Varredura do Drive da Revita (relatório privado, fora do repositório).
- **Aplicado em produção (SQL atômico, auditoria `claude-pedido-do-responsavel`):** marca `revita-derma` (Sintonia
  Pharma, CNPJ, cor `#425466`, 10%/5%, sem mínimo para influencer, prescritor R$ 1.000, saque 1–15); versões de contrato
  influencer, prescritor e UGC com kit inicial de 2; Ana Gestão; 5 creators (4 contas novas, 1 já da Botanika) com
  contrato "não informado" e taxa de 10% a confirmar.
- **Falta (responsável):** site, domínio da loja, app e conexão.

### CP-105 — 2026-10-11 — Inscrição por marca e aceite da Alliance; rascunho dos textos da VermeFree (A2, parte 5)
- **Decidido:** D-SIGNUPBRANDS (já pedido pelo responsável em A1: uma candidatura por marca, aceite com a Alliance).
- **Feito:** `submitSignup` cria uma candidatura em cada marca escolhida que existe (sem nenhuma, na marca do endereço);
  limite por aparelho e "mesmo e-mail no dia" valem por marca; aceite novo. Rascunho do termo e dos 3 contratos da
  VermeFree em `docs/contratos/vermefree/` (com as diferenças e as dúvidas); o responsável não revisa, aguarda quem ele
  indicar. Nada publicado.
- **Verificado:** unitário (endereço das marcas) e integração nova (duas marcas, reenvio, só marca fora do sistema).
  `npm test`, `npm run test:integration` (195), `npm run typecheck`, `npm run build` passando.

### CP-104 — 2026-10-11 — Catálogo e envios da VermeFree em produção (A2, parte 4)
- **No ar:** catálogo da VermeFree carregado pelo app no primeiro minuto depois do deploy (5 produtos ativos: Adulto,
  Kids 2 a 4, Kids 5 a 9, Kit Família, Óleo de alho; 2 inativos). Botanika: 21 produtos, sem mudança.
- **Importado em produção (D-SHIPIMPORT, SQL atômico com auditoria `shipment.import`):** 28 envios da planilha
  "Envios - Vermefree" (27 entregues com data aproximada 01/09, 1 preparando: Keizy), 44 itens casados com o catálogo
  ("kids 4 anos"/"2 anos" = Kids 2 a 4; "kids 5" = Kids 5 a 9); entrega em mãos de Balneário Camboriú com o código
  "ENTREGA BC".

### CP-103 — 2026-10-11 — Catálogo de produtos de cada loja pelo app (A2, parte 3)
- **Por quê:** a VermeFree não tinha produtos no sistema (o conector da Shopify só alcança a Botanika); sem catálogo,
  não há envios nem kit de boas-vindas.
- **Feito:** `src/lib/shopify/products.ts` (`syncProducts`: pagina os produtos, cria, atualiza nome/ativo e desativa o
  que sumiu, sem apagar; tarefa `shopify.products.sync`; agenda diária pelo worker; pedido manual com permissão de
  conectar lojas). Conectar a loja já pede o catálogo. Tela Shopify: contagem de produtos ativos e "Atualizar catálogo".
- **Verificado:** 2 de integração novos (criar/atualizar/desativar; agenda diária e permissão). Capturas com banco
  local. `npm test`, `npm run test:integration` (194), `npm run typecheck`, `npm run build` passando.

### CP-102 — 2026-10-11 — VermeFree preparada para a Ana (A2, parte 2)
- **Decidido:** D-VFRULES e D-VFIMPORT (pedido do responsável: "deixar o máximo da nossa parte preparado"; Ana revisa,
  Juci paga; VICTORIA segue 10% na Botanika, já confirmado pela planilha de pagamentos em CP-62).
- **Aplicado em produção (SQL atômico, auditoria `claude-pedido-do-responsavel`):** regras da VermeFree (10%, 5%, sem
  mínimo para influencer, R$ 1.000 para prescritor, saque 1–15, site); 3 versões de contrato; Ana Gestão na VermeFree;
  65 creators (43 contas novas, 22 já da Botanika), 32 cupons sem tipo com dona a confirmar, 45 taxas de 10% a confirmar.
  Conferido: nenhum pedido da VermeFree atribuído nem lançado no extrato.
- **Achados (planilha de auditoria ao responsável):** setembro da VermeFree bate com a planilha de pagamentos; agosto da
  planilha é cópia de junho–julho (comissões de agosto nunca calculadas); pedidos importados começam em 01/07.
- **Código:** aprovação de candidata usa a taxa e o desconto padrão da marca.
- **Verificado:** `npm test`, `npm run test:integration` (192), `npm run typecheck` passando.

### CP-101 — 2026-10-11 — Telas só da marca escolhida e site da loja (A2, parte 1)
- **Pedido do responsável:** "tela da VermeFree somente com dados da VermeFree" (no print, Cupons dentro da VermeFree
  abria a Botanika); campo de site da loja no cadastro de marcas.
- **Feito:** Creators e Cupons seguem a marca do topo (sem botões de marca); ficha da creator e contrato assinado de
  outra marca mostram o aviso com "Entrar na [marca]" (`OtherBrandNotice`); Importar só na marca escolhida. Marca com
  `storeUrl` (normalizado para `https://`, sem barra no fim) e selo "site da loja" no cadastro; razão social só com
  números é recusada. Conferidas as outras telas: Início, Candidatas, Hunters, Envios, Saques, Abertura, Shopify,
  Desempenho, Termo e Contratos já eram só da marca escolhida.
- **No ar (responsável):** VermeFree criada e loja conectada; Vercel reativada depois de suspensão do plano
  (site fora das 3h06 às 9h15 de 2026-10-11; fila e reconciliação recuperaram sozinhas).
- **Verificado:** unitário novo (site da loja), integração de marcas ampliada (site salvo, razão social com CNPJ recusada).
  Capturas com banco local. `npm test`, `npm run test:integration`, `npm run typecheck` e `npm run build` passando.

### CP-100 — 2026-10-11 — Painel da Alliance em dois níveis (A1c)
- **Decidido:** ajuste da D-ALLIANCE (painel da Alliance só com as marcas; telas só dentro da marca).
- **Feito:** menus `allianceNav` e `staffNav` (Início da marca em `/admin/marca`); moldura `StaffFrame` escolhe menu,
  título e cor pela tela; cartão de cada marca com "Entrar na marca"; tela Shopify só da marca escolhida. Corrigido o
  teste de 60 dias, que falhava entre 0h e 3h UTC (gravava o dia em UTC, a regra conta no dia de São Paulo).
- **Verificado:** testes do menu (dois níveis; quem tem o painel da Alliance). Capturas com banco local. `npm test`,
  `npm run test:integration`, `npm run typecheck` e `npm run build` passando.

### CP-99 — 2026-10-11 — Marcas e papel em mais de uma marca (A1b)
- **Feito:** `src/lib/brands/manage.ts` (criar e editar marca: nome, endereço, cor, razão social, CNPJ; lista com o que
  falta para começar: loja, termo, contratos, versões de contrato, CNPJ); página `/admin/marcas` e item "Marcas" no
  menu do super admin; `grantRole` e "Adicionar papel em outra marca" na Equipe, para quem já está na equipe.
- **Verificado:** integração nova (criar e editar com validações e endereço único; Gestão não cria; papel em outra
  marca sem repetir; super admin sem marca; pessoa removida não ganha papel). Capturas com banco local. `npm test`,
  `npm run test:integration`, `npm run typecheck` e `npm run build` passando.

### CP-98 — 2026-10-11 — Painel da Alliance (A1a)
- **Decidido:** D-ALLIANCE (Alliance como guarda-chuva; marcas com loja própria; visão geral; equipe marca por marca;
  uma candidatura por marca; aceite da Alliance). Nova fila A1 a A3.
- **Feito:** `scopeGrants` (papéis dentro da marca escolhida) e `scopedActor`; Candidatas, Hunters, Envios, Saques,
  Abertura e o Início filtram pela marca do topo; visão geral `allianceOverview` com cartão por marca e atalhos que
  entram na marca já na tela; topo "Creator Club" / "Alliance · marca" com a troca de marca mantendo a tela.
- **Verificado:** unitário de `scopeGrants` e integração (cartão por marca com loja e candidatas; lista só da marca).
  Capturas com uma VermeFree de exemplo só no banco local. `npm test`, `npm run test:integration`,
  `npm run typecheck` e `npm run build` passando.

### CP-97 — 2026-10-11 — Avisos por data e e-mail (U5b)
- **Decidido:** D-NOTICES completada (rodada diária a partir das 9h; e-mail só com remetente, só avisos das últimas
  24 h, nunca para e-mail de importação).
- **Feito:** migração `notice_runs` (uma rodada por marca e dia); `src/lib/notifications/scheduled.ts` (janela de saque
  aberta e lembrete nos 3 últimos dias para quem tem saldo e não pediu; perto do mínimo, uma vez por mês; contrato
  vencendo em 30 dias; e-mail dos avisos, 20 por rodada); worker chama os dois; texto do e-mail em `noticeEmail`.
  Corrigido antes de ir ao ar: e-mails de importação ficavam na frente da fila e podiam travar o envio.
- **Verificado:** unitários dos textos, do e-mail e do endereço do site; integração (antes das 9h nada; uma rodada por
  dia; lembrete no dia 8; quem pediu saque não recebe; e-mail sem remetente/endereço não sai; avisos com mais de 24 h e
  e-mail de importação ficam de fora). `npm test`, `npm run test:integration`, `npm run typecheck` e `npm run build`
  passando.

### CP-96 — 2026-10-10 — Avisos no portal (U5a)
- **Decidido:** D-NOTICES (portal agora, e-mail depois; nove avisos; U5 em duas partes).
- **Feito:** migração `notifications` (tabela com chave única por creator, trava de tipos e de link interno, RLS);
  textos em `src/domain/notices.ts`; `src/lib/notifications/notify.ts` (gravar sem repetir, listar, não lidos, marcar
  lido); avisos gravados junto com o fechamento do mês (comissão e kit), assinatura do contrato (kit de boas-vindas),
  envio despachado, saque pago/recusado e primeira venda; sininho na moldura do portal e página `/avisos`.
- **Verificado:** 2 unitários e verificações novas nos testes de integração de liberação, kits, contrato, envios,
  saques e atribuição (incluindo venda antiga sem aviso). Capturas com banco local. `npm test`,
  `npm run test:integration`, `npm run typecheck` e `npm run build` passando.

### CP-95 — 2026-10-10 — Tela Desempenho (U4)
- **Decidido:** D-PERFORMANCE (tela nova, só Gestão e super admin; as quatro informações pedidas mais resumo, aviso de
  60 dias e filtro de quem não vendeu; UGC à parte).
- **Feito:** regras puras em `src/domain/performance.ts` (faixa do kit e próxima, variação, ordenação, meses);
  `monthPerformance` em `src/lib/creators/performance.ts` (vendas e pedidos por mês em lote, mínimo pela última
  liberação, 60 dias, ciclo UGC); página `/admin/desempenho` e item no menu.
- **Verificado:** 4 unitários e 1 de integração (mês atual e anterior, mínimo, kit, UGC à parte, mês inválido volta ao
  atual, Pagamento não abre). Capturas com vendas fictícias num banco local. `npm test`, `npm run test:integration`,
  `npm run typecheck` e `npm run build` passando.

### CP-94 — 2026-10-10 — Tela da hunter (U3)
- **Decidido:** D-HUNTERVIEW (nome, @, seguidores, data e situação; sem contato, sem motivo da recusa, sem vendas).
- **Feito:** `myHunterPanel` em `src/lib/onboarding/hunters.ts`; página `/admin/indicacoes` e item "Minhas indicações"
  no menu só para quem é hunter; cartão no Início da equipe com cliques e candidatas em análise.
- **Verificado:** integração nova (só o próprio link; sem WhatsApp, e-mail nem motivo; Gestão não abre) e menu da
  hunter atualizado. Capturas com banco local. `npm test`, `npm run test:integration`, `npm run typecheck` e
  `npm run build` passando.

### CP-93 — 2026-10-10 — Kit de boas-vindas do contrato (U2)
- **Decidido:** D-WELCOMEKIT (quantidade na versão do contrato; liberado ao assinar; a creator escolhe; vai para a
  fila do Envio).
- **Feito:** migração `welcome_kit` (`KitGrant.kind` MONTHLY/WELCOME com trava, chave única por tipo e mês;
  `ContractTemplate.welcomeProducts` 1/2/3 pelo tipo de texto); assinar o contrato cria o kit; escolha igual ao kit
  mensal, com a nota "Kit de boas-vindas"; aviso no Início do portal; em Envios, o endereço já informado aparece como
  referência. Texto corrigido: o endereço fica abaixo do kit, não acima.
- **Verificado:** integração ampliada (assinar → kit de boas-vindas → escolher → envio "Preparando"; travas novas;
  kit do mês e de boas-vindas no mesmo mês). Capturas com banco local. `npm test`, `npm run test:integration`,
  `npm run typecheck` e `npm run build` passando.

### CP-92 — 2026-10-10 — Alinhamento de uso real (U1 começa)
- **Decidido:** D-USOREAL (fila U1 a U6 a partir da rotina de cada pessoa; Ana como Gestão).
- **Feito:** papel da Ana trocado em produção (super admin → Gestão da Botanika, com auditoria); roteiro da semana de
  teste por pessoa em `docs/ROTEIRO-TESTE.md`.
- **Verificado:** papel conferido no banco (só Gestão na Botanika). Sem mudança de código.

### CP-91 — 2026-10-10 — Contrato assinado no portal (F4)
- **Decidido:** D-SIGNCONTRACT (assinatura no próprio portal, portal travado até assinar, só as novas, versão escolhida
  na aprovação, textos dos modelos do Drive ajustados às regras, termo continua separado).
- **Feito:** migração `contract_signature` (`ContractDocument` e `ContractSignature` só de inserção, com travas e RLS;
  `ContractTemplate.documentKind`; `Creator.contractRequiredAt`; textos v1 da Botanika). Preenchimento puro em
  `src/domain/contract-text.ts`; `src/lib/contracts/sign.ts` (pendente, assinar, publicar, visão geral, ficha);
  tela de assinatura no portal com o texto se preenchendo na hora; campo "Contrato" na aprovação; página Contratos
  (super admin); cartão na ficha e o texto assinado; saque também exige contrato assinado.
- **Verificado:** 3 unitários (preenchimento, kit, textos da migração sem campos desconhecidos nem marcas do Word) e
  2 de integração (aprovar → travado → assinar → liberado e ficha marcada; travas do banco). Capturas com banco local.
  `npm test`, `npm run test:integration`, `npm run typecheck` e `npm run build` passando.

### CP-90 — 2026-10-10 — Aprovar candidata com um clique (F3)
- **Decidido:** D-APPROVE (cupom na Shopify primeiro; se recusar, nada é gravado; comissão sempre escolhida pela
  equipe; WhatsApp de boas-vindas e de recusa com mensagem pronta, a equipe revisa e envia).
- **Feito:** `createDiscountInShopify` separado em `src/lib/coupons/create.ts` (usado pela ficha e pela aprovação; loja
  desconectada vira mensagem clara); `approveApplication` confere tudo, cria o desconto na Shopify e só então grava
  creator, cupom (com `shopifyId`), dona e taxa; a ação manda o convite por e-mail (D-EMAIL); mensagens e link
  `wa.me` em `src/domain/whatsapp.ts`; na tela, decidido um lado o outro some e a linha sai da lista no "Concluir".
- **Verificado:** 2 unitários e 1 de integração novos (Shopify falsa recusa → nada gravado; desconto fora da faixa não
  chama a Shopify; chamada combinável). Capturas com Shopify falsa e banco local (D-REALSTORE). `npm test`,
  `npm run test:integration`, `npm run typecheck` e `npm run build` passando.

### CP-89 — 2026-10-10 — Inscrição sem marca no endereço
- **Decidido:** D-SIGNUP atualizada (endereço `/inscricao` neutro "Creator Club"; marcas Botanika, VermeFree e Revita
  Derma em caixas de seleção, Shoty em breve; link curto do hunter `/i/[codigo]`; tudo entra na Botanika, com etiqueta).
- **Feito:** formulário e ação movidos para `src/app/inscricao/`; `/inscricao/[marca]` redireciona para `/inscricao`
  (mantendo o código do hunter); rota `/i/[codigo]` conta o clique e abre a inscrição; `SIGNUP_BRANDS` e `wantedBrands`
  em `src/domain/signup.ts` (lê também as respostas antigas do Google, "Botanika e VermeFree"); Candidatas troca
  "também VermeFree" por etiquetas das marcas e filtro "Quer ..."; Hunters mostra os links novos.
- **Verificado:** testes de marcas (opções, respostas antigas) e de link do hunter atualizados. `npm test`,
  `npm run test:integration`, `npm run typecheck` e `npm run build` passando. Capturas do formulário e de Hunters.

### CP-88 — 2026-10-10 — Candidatas organizadas (F2)
- **Decidido:** D-CANDLIST (busca, filtros, lista compacta e aviso de repetida; sem "Em conversa").
- **Feito:** regras puras em `src/domain/applications.ts` (`parseFollowers`, `findDuplicates`, `filterApplications`);
  `listApplications` aceita filtros e devolve repetidas, total e os hunters do filtro; tela em `view.tsx` (abas, busca,
  filtros) e `row.tsx` (linha compacta que abre o cartão, com o aviso de repetida e link para a creator).
- **Verificado:** 3 unitários e 1 de integração novos (repetida por e-mail e por @ de creator, outra marca fora,
  filtros e ordem). Capturas com dados de exemplo num banco local. `npm test`, `npm run test:integration`,
  `npm run typecheck` e `npm run build` passando.

### CP-87 — 2026-10-10 — Formulário de inscrição do próprio sistema (F1)
- **Decidido:** D-SIGNUP (um formulário só, mesmas perguntas, CNPJ e razão social opcionais, aceite obrigatório, sem
  triagem por enquanto). Nova fila "Captação no sistema" (F1 a F4).
- **Feito:** migração `site_signup` (`consentAt` e `ipHash` na candidata; trava `CreatorApplication_site_consent`;
  `HunterClick_form` aceita `inscricao`; índice parcial para o limite de envios). Perguntas e validação puras
  (`src/domain/signup.ts`, títulos iguais aos do Google, então a leitura é a mesma), `src/lib/onboarding/signup.ts`
  (robô, limite de 5 por hora por aparelho, mesmo e-mail no dia não duplica, hunter do link), página pública
  `/inscricao/[marca]` (o que foi digitado não se perde em erro). Link do hunter `/f/[marca]/inscricao/[codigo]`. Tela
  Hunters: link de inscrição de cada hunter e o link geral; saiu o passo de colar o link do Google. Candidatas mostram a
  origem ("Inscrição pelo site", "Captação (Google)", "Hunter (Google)").
- **Verificado:** 2 unitários e 2 de integração novos (fluxo completo, robô, erros, limite, trava pelo nome).
  Capturas com a página de verdade rodando num banco local (formulário, erro, recebida, Hunters). `npm test`,
  `npm run test:integration`, `npm run typecheck` e `npm run build` passando.

### CP-86 — 2026-10-10 — Ficha da creator organizada para o dia a dia
- **Decidido:** D-FICHA (pedido do responsável: tirar os blocos que não servem e organizar para o uso diário).
- **Feito:** `view.tsx` em duas colunas independentes; blocos sem uso para quem é só UGC escondidos; `ChecklistForm`
  com `noPayout` (campo oculto mantém o "Recebe como" guardado); cartão "Vídeos (UGC)" recebe o bloco da Central com o
  link da pasta; "Taxa de comissão" vazia diz "Nenhuma taxa definida".
- **Verificado:** capturas de UGC e influencer (computador e celular) sem erros no console. `npm test`,
  `npm run test:integration`, `npm run typecheck` e `npm run build` passando.

### CP-85 — 2026-10-10 — Permissões novas da Shopify e recuperação de chave cancelada
- **Feito (responsável):** versão `creator-club-v2-2` do app com `read_orders`, `read_all_orders`, `read_discounts`,
  `write_discounts`, `read_products`, `read_draft_orders`, `write_draft_orders` e `read_inventory`; app reinstalado e
  loja reconectada em `/admin/sync` (5 webhooks cadastrados de novo).
- **Achado:** a reinstalação cancelou a chave de acesso guardada em memória (até 24 h) e a reconciliação passou a dar
  401 sem se recuperar. **Correção:** `refreshingClient` (em 401 esquece a chave, pede outra e tenta de novo uma vez).
  E o aviso de permissões entende que `write_x` já inclui `read_x` (o Shopify não lista o `read_x` nesse caso).
- **Verificado:** 2 unitários novos (recupera de 401; não entra em laço se a chave nova também for recusada).
  `npm test`, `npm run test:integration`, `npm run typecheck` e `npm run build` passando.

### CP-84 — 2026-10-10 — Backup ligado (P1)
- **Feito:** segredos `BACKUP_PASSPHRASE`, `BACKUP_OLD_DATABASE_URL` e `BACKUP_DATABASE_URL` no GitHub (pelo
  responsável). No banco novo, usuário `backup_reader` só de leitura (`pg_read_all_data` + `BYPASSRLS`; conferido: lê
  dados, logins e Storage; não insere, altera, apaga nem cria), para não usar a senha principal. Primeiras cópias:
  app antigo (execução 38074439007) e banco novo (execução 38074894461, 74 tabelas com dados, 1,2 MB cifrado).
- **Falta (responsável):** baixar a cópia do app antigo e guardar no Drive da empresa (o artefato expira em 08/01/2027).

### CP-83 — 2026-10-10 — Conferência de setembro contra o Shopify (E5.5) e rede de segurança da comissão
- **Feito:** as 10 creators com mais pedidos pagos em setembro (fuso de São Paulo) conferidas pedido a pedido contra a
  loja (só leitura): mesmos pedidos e mesma soma do subtotal atual em 10 de 10 (291 pedidos, R$ 101.432,82). Regra da
  atribuição conferida (cupons promocionais antes do da creator não levam o pedido). Comissão = subtotal × taxa em
  9 de 10; a outra tinha 1 pedido pago, com dona e taxa congelada, **sem lançamento** (R$ 82,77; único em 909 desde
  junho) e nada o reavaliava. Correção: `sweepUnpostedCommissions` roda a cada reconciliação (15 min) e lança o que
  faltar (idempotente). Achados da busca na Shopify: `discount_code:` só acha o primeiro código do pedido e datas sem
  hora usam o fuso da loja (anotado para conferências futuras).
- **Verificado:** 1 teste de integração novo (lança uma vez; pendente, cancelado e teste ficam de fora).
  `npm test`, `npm run test:integration`, `npm run typecheck` e `npm run build` passando. Depois do deploy: conferir
  que o pedido sem lançamento foi lançado.

### CP-82 — 2026-10-10 — Backup cifrado diário pronto para ligar (P1)
- **Decidido:** D-BACKUP (GitHub Actions, cifra AES-256 com senha fora do repositório, 90 dias; cópia única do app
  antigo pelo mesmo caminho).
- **Feito:** `scripts/backup.sh` (pg_dump dos esquemas `public`, `auth` e `storage`, confere a cópia, cifra com `gpg`);
  `.github/workflows/backup.yml` (diário às 3h17 de São Paulo e à mão com alvo `creator-club` ou `app-antigo`; cliente
  do Postgres 17; ações fixadas por hash); `docs/BACKUP.md` (segredos, como restaurar, cuidados). De passagem: a tela de
  sync mostra sempre as permissões que faltam no app da Shopify e para que servem (incluídas `read_discounts` e
  `write_discounts`, que a criação de cupom usa).
- **Verificado:** ida e volta no banco local (copiar → cifrar → abrir → restaurar: mesmas 39 tabelas, 10 gatilhos e 277
  travas/chaves, com `btree_gist` criada antes; senha errada não abre). Este ambiente não alcança o banco de produção:
  a primeira cópia real roda no GitHub depois dos segredos. `npm test`, `npm run test:integration`,
  `npm run typecheck` e `npm run build` passando.

### CP-81 — 2026-10-10 — Convite por e-mail pronto para ligar (P2, código)
- **Decidido:** D-EMAIL (Resend com o domínio do projeto, que espera o P3; convite vai por e-mail ao ser gerado; link
  segue na tela). D-SMTP respondida.
- **Feito:** textos dos e-mails (`src/domain/email.ts`, com escape de HTML); remetente Resend por `fetch` com chave de
  idempotência por convite (`src/lib/email/sender.ts`; sem `RESEND_API_KEY`/`EMAIL_FROM` não envia nada);
  `src/lib/team/invite-email.ts` (envia, marca `emailedAt`, audita `invite.emailed` ou `invite.email_failed`; falha
  não desfaz o convite). Migração `invite_emailed` (`emailedAt` em `CreatorInvite` e `StaffInvite`). Ficha e Equipe
  avisam se foi por e-mail; convites pendentes da equipe mostram "enviado por e-mail". `.env.example` atualizado.
- **Falta (responsável):** domínio (P3), conta no Resend e DNS; depois eu configuro as variáveis e o SMTP do Auth.
- **Verificado:** 6 unitários novos (textos, escape, remetente com `fetch` falso); 3 de integração (envio marcado e
  auditado, falha sem desfazer, sem remetente não faz nada, convite da equipe). Nenhum e-mail real enviado. Migração ×
  schema sem divergência. `npm test`, `npm run test:integration`, `npm run typecheck` e `npm run build` passando.

### CP-80 — 2026-10-10 — Vídeos das UGC importados do Drive (I9)
- **Decidido:** D-UGCMARKS corrigida (✅/❌ é da pasta, não do vídeo) e D-UGCIMPORT detalhada (todos os vídeos, cópias
  repetidas contam uma vez).
- **Feito:** leitura (só leitura) das 17 pastas: 138 itens, 112 vídeos, 13 cópias repetidas, 3 pastas vazias. Gravados
  em produção 99 vídeos de 14 UGC (30/07 a 02/10/2026; 55 com produto), por `importacao-drive`, com 14 registros na
  auditoria (`ugc.videos_imported`); conferido por soma (md5) contra o arquivo preparado. Ficha e lista: UGC sem início
  de contrato mostra quantos vídeos tem ("9 vídeos · sem datas do contrato") em vez de "fora do ciclo".
- **Verificado:** `npm test`, `npm run test:integration`, `npm run typecheck` e `npm run build` passando.

### CP-79 — 2026-10-10 — Perguntas abertas da UGC respondidas (I8)
- **Decidido:** D-UGCMARKS (✅ aprovado, conta; ❌ refazer, não conta), D-COLLAB (post em collab no Instagram; só
  informação), D-UGCSTART (equipe preenche o início do contrato das UGC na ficha), D-UGCIMPORT (importar os vídeos das
  pastas do Drive). Nova tarefa I9.
- **Visto em produção:** migração `ugc_videos` aplicada; 24 UGC na Botanika (23 só UGC), 23 sem início de contrato, 17
  com pasta de vídeos; nenhuma ainda com login no portal.
- **Verificado:** só documentação.

### CP-78 — 2026-10-10 — Portal de quem é só UGC (I6c)
- **Decidido:** D-UGCPORTAL (só quem é apenas UGC; abas Início, Vendas, Cupom e Envios; vendas com número, data e valor;
  sem termo por enquanto). I6 concluída.
- **Feito:** `PortalContext.ugcOnly`; menu sem Saque (o filtro roda no componente de cliente do menu); Início
  simplificado (vendas e pedidos do mês, cupom); Vendas sem taxa e comissão (situação "Paga" ou estorno; gráfico sem
  comissão); termo não é pedido; saque recusado no servidor e páginas de saque fora do ar; ficha sem o cartão do termo
  para quem é só UGC. Corrigido de passagem: o eixo do gráfico de vendas dava erro de hidratação ("R$ 500,0" no
  servidor × "R$ 500" no navegador).
- **Verificado:** 1 unitário novo; 2 de integração novos (portal simplificado, sem termo, saque recusado, influencer +
  UGC com portal completo, visualização da equipe). `npm test`, `npm run test:integration`, `npm run typecheck` e
  `npm run build` passando; capturas sem erros no console.

### CP-77 — 2026-10-10 — Contador de vídeos da UGC (I6b)
- **Decidido:** D-UGCVIDEOS (ciclo = período do contrato; meta por creator na ficha, começa em 9; um registro por vídeo
  com link). Onde mais aparece ficou sem preferência: ficha e selo na lista.
- **Feito:** migração `ugc_videos` (`Creator.ugcVideoGoal`; tabela `UgcVideo` com RLS; travas `Creator_ugc_video_goal`,
  `UgcVideo_values`, índice `UgcVideo_url_once` e gatilho `UgcVideo_only_remove`: nada é apagado, só retirado uma vez).
  Regras puras (`src/domain/ugc.ts`), `src/lib/creators/ugc.ts` (registrar, retirar, meta, ciclo de cada UGC, com
  auditoria). Ficha: cartão "Vídeos (UGC)" com contador, barra, vídeos e formulários. Lista: selo "vídeos 5/9".
- **Verificado:** 3 unitários novos; 3 de integração novos (fluxo completo, permissão, travas pelo nome). Migração ×
  schema sem divergência. `npm test`, `npm run test:integration`, `npm run typecheck` e `npm run build` passando.

### CP-76 — 2026-10-10 — Criar cupom na Shopify pela ficha (I6a)
- **Decidido:** D-COUPONCREATE (escopo do I6 escolhido pelo responsável: cupom + contador de vídeos; o sistema cria o
  cupom na Shopify; portal da UGC só com vendas). I6 dividido em I6a, I6b e I6c.
- **Feito:** `src/lib/coupons/create.ts` (`discountCodeBasicCreate`: todos os produtos, qualquer cliente, combinável com
  pedido, produto e frete; depois do OK grava cupom CREATOR, dona confirmada, taxa 0% se permuta sem taxa e auditoria
  `coupon.created_in_shopify`). Ficha → Cupons: formulário "Criar cupom na Shopify" (código e desconto) para quem edita
  creators. Mensagens claras para código já usado (banco ou loja), recusa da Shopify e app sem permissão.
- **Falta (responsável):** liberar `write_discounts` e `read_discounts` no app da Shopify (Dev Dashboard → versão nova
  do app) e reconectar a loja em `/admin/sync`.
- **Verificado:** 4 testes de integração novos com Shopify falso (nenhum toca a loja real, D-REALSTORE): sucesso com
  mutação e `combinesWith` conferidos, recusas antes da Shopify, código já usado, erros da Shopify sem gravar nada.
  `npm test`, `npm run test:integration`, `npm run typecheck` e `npm run build` passando.

### CP-75 — 2026-10-10 — Link do formulário por hunter (I5)
- **Decidido:** D-HUNTERLINK detalhada: hunter é quem tem o papel Hunter na equipe; link curto do sistema
  `/f/[marca]/[formulario]/[codigo]` que conta o clique e abre o Google Forms com a pergunta "Código de quem te convidou"
  pré-preenchida; vale para os formulários Hunter e Captação.
- **Feito:** migração `hunter_links` (`HunterLink`, `HunterClick` só de inserção, `FormLink`, e na candidata `hunterCode` e
  `hunterLinkId`; RLS e travas `HunterLink_code_format`, `HunterClick_form`, `FormLink_values`). Regras puras do código e
  do link (`src/domain/hunter.ts`), `src/lib/onboarding/hunters.ts`, rota `/f/...`. Tela `/admin/hunters` (menu
  "Hunters", quem edita creators): criar o link de cada hunter, copiar os dois links, cliques em 30 dias, candidatas e
  aprovadas; colar o link pré-preenchido de cada formulário. Candidatas: "Trazida por <hunter>".
- **Falta (responsável):** adicionar a pergunta "Código de quem te convidou" (resposta curta, opcional) nos dois
  formulários, gerar o link pré-preenchido com CODIGO e colar em `/admin/hunters`; convidar os hunters em Equipe.
- **Verificado:** 2 unitários novos; 2 de integração novos (fluxo completo, permissão, travas pelo nome); migração ×
  schema sem divergência; typecheck; build.

### CP-74 — 2026-10-10 — Scripts dos formulários instalados; correção de duplicada
- **Feito (responsável):** scripts instalados nos formulários Hunter e Captação (`instalar` + `enviarTodas`). Chegaram as
  9 respostas do Hunter e 6 da Captação.
- **Feito (produção):** das 6 da Captação, 1 era a mesma resposta já importada (o nome veio com outra codificação e
  escapou da checagem) e 4 eram respostas repetidas mais antigas da mesma pessoa; as 5 foram recusadas com o motivo
  (nada apagado). Fica 1 resposta nova de verdade.
- **Corrigido:** a checagem de "já importada da planilha" compara só formulário + segundo, sem o nome.
- **Verificado:** teste de integração cobre nome com espaço a mais; typecheck.

### CP-73 — 2026-10-10 — Formulário de Captação como entrada de candidatas (I4)
- **Decidido:** D-CAPTACAO detalhada: respostas antigas entram; quem já é creator (mesmo CPF ou e-mail) entra como
  "Aprovada" ligada à ficha, o resto como "Nova"; repetidas entram uma vez (a mais recente); o STATUS da planilha vira
  observação; quem quer Botanika e VermeFree entra na Botanika com o selo "também VermeFree".
- **Feito:** migração `application_captacao` (`storiesViews`, `brandsWanted`, `collabInterest`, `note`). Leitura das
  perguntas da Captação; perguntas sem campo próprio aparecem em "Mais respostas". Rota `/api/forms/[marca]/captacao`
  (mesmo handler do Hunter, `src/lib/onboarding/form-route.ts`) e script `docs/forms/captacao-apps-script.gs`. Resposta
  que já veio da planilha (`planilha:` + segundo) não duplica quando o script manda as antigas. Candidatas: origem
  (Hunter/Captação), selo VermeFree, views, collab e observação; cartão separado em `card.tsx`.
- **Feito em produção (2026-10-10):** 112 respostas importadas da planilha (116 linhas, 4 repetidas): 7 já eram creators
  ("Aprovada", ligadas à ficha), 105 "Nova"; 10 com observação do STATUS; 92 com o selo VermeFree. Conferido por soma de
  verificação contra a planilha. Duas respostas no mesmo segundo: a segunda entrou como `planilha:<segundo>-2`.
- **Verificado:** 2 unitários novos; 1 de integração novo (campos novos, respostas extras, importada não duplica);
  migração × schema sem divergência; typecheck; build.

### CP-72 — 2026-10-10 — Saque de pessoa física com recibo (I3)
- **Decidido:** D-PFRECEIPT detalhada: sem retenção de imposto; a equipe marca "recebe como pessoa física" na ficha;
  qualquer chave Pix, e o Pagamento confere o nome no app do banco antes de pagar.
- **Feito:** migração `withdrawal_receipt` (`Creator.receivesAsIndividual`, `Brand.legalName` com a razão social da
  Botanika, método `RECEIPT_PIX`, tabela `WithdrawalReceipt` só de inserção com RLS e trava `WithdrawalReceipt_values`).
  Regra pura `receiptText` e `brlInWords` (valor por extenso). Pedido de saque com núcleo único para nota e recibo
  (`requestWithdrawalWithReceipt`): nome completo, CPF válido (igual ao da ficha; ficha sem CPF recebe o digitado),
  aceite; texto aceito, IP e navegador gravados. Portal: aba Saque explica o recibo; o passo a passo vira "confira e
  aceite o recibo". Pagamento: selo "pessoa física · recibo", aviso para conferir o nome do Pix e página do recibo
  (`/admin/saques/recibo/[id]`, CPF mascarado sem `personal.fiscal`). Ficha: "Recebe como" no cartão de contrato.
- **Verificado:** 2 unitários novos; 3 de integração novos (fluxo completo com ficha, portal, Pagamento e permissão;
  CPF diferente; travas pelo nome); migração × schema sem divergência; typecheck; build.

### CP-71 — 2026-10-10 — Conferência da NF no pedido de saque (I2)
- **Decidido:** D-NFCHECK detalhada: nota errada bloqueia na hora com o motivo; nota que o sistema não lê entra marcada
  "conferir a nota" para o Pagamento; confere tomadora, valor, emissor = CNPJ da ficha (ficha sem CNPJ recebe o da
  nota), código 17.06 e chave nunca usada (recusado ou cancelado libera a nota).
- **Feito:** leitura do DANFSe (NFS-e padrão nacional) com `unpdf` 1.8.1 (`src/lib/withdrawals/nf.ts`), regra pura
  `parseNfseText`/`checkNf` (`src/domain/nf.ts`). Migração `withdrawal_nf_check`: `Withdrawal.nfAccessKey` e
  `nfCheck` (OK/MANUAL), travas `Withdrawal_nf_access_key_format` e `Withdrawal_nf_access_key_once`. Pagamento: selos
  "nota conferida"/"conferir a nota" e aviso. Portal: instrução da nota cita código 17.06, CNPJ do cadastro e a
  conferência.
- **Verificado:** leitor testado com uma NF real do Drive (fora do repositório; passou como conferida); 5 unitários
  novos (PDF gerado no teste com dados fictícios); 5 de integração novos (nota certa, cada motivo de bloqueio, nota
  ilegível, nota repetida e liberada após recusa, travas pelo nome); migração × schema sem divergência; typecheck; build.

### CP-70 — 2026-10-10 — Aviso de 60 dias sem vender (I1)
- **Decidido:** D-IDLE60 detalhada (quem nunca vendeu conta desde o início do contrato; sem data, desde a entrada no
  sistema; aparece no painel, na lista e na ficha). Ficam fora do aviso: pausadas, desligadas e contrato de permuta.
- **Feito:** regra pura `idleStatus` (`IDLE_WARN_DAYS` = 60); `lastSaleAt` (último pagamento de pedido elegível
  atribuído). Painel: cartão "Sem vender" com atalho para `/admin/creators?semvenda=1`. Lista: selo "sem vender há N
  dias" / "nunca vendeu · N dias" e filtro. Ficha: última venda e dias sem vender no cartão de contrato.
- **Verificado:** 1 unitário novo; 1 de integração novo (venda cancelada não conta, nunca vendeu, contrato recente,
  pausada e permuta fora, painel); typecheck; build.

### CP-69 — 2026-10-10 — Perguntas do inventário do Drive respondidas
- **Decidido:** D-RATECONTRACT, D-IDLE60, D-PRESCNF, D-PFRECEIPT, D-NFCHECK, D-UGCQUOTA, D-UGCCOUPON, D-CAPTACAO,
  D-HUNTERLINK (respostas do responsável às perguntas 2 a 10 do doc "Inventário do Drive — Creator Club Botanika").
- **Feito:** fila "Inventário do Drive" (I1–I8) com o trabalho que sai dessas decisões. Só documentação.
- **Falta:** saber onde estão as NFs antigas (I7) e o significado de ✅/❌ e "collab" (I8).

### CP-68 — 2026-10-10 — Termo v3 publicado
- **Decidido:** texto do termo v3 aprovado pelo responsável (D-TERMS): mínimo de vendas do contrato de cada creator
  (no lugar de R$ 500/R$ 1.000 fixos), permuta sem comissão (3.6), kit mensal escolhido no portal (6) e vigência (8).
- **Feito:** migração `terms_v3` (nova versão do termo da Botanika + auditoria `terms.published`). Todas as creators
  aceitam de novo no próximo acesso.
- **Verificado:** migração testada num banco local (versão criada com o texto novo); migração × schema sem divergência.

### CP-67 — 2026-10-10 — Kit mensal: a creator escolhe os produtos no portal
- **Decidido:** D-KIT (o fechamento do mês concede o kit pela faixa de vendas do mês no contrato da creator; ela
  escolhe os produtos no portal; o kit espera sem prazo).
- **Feito:** migração `kit_grants` (tabela `KitGrant` com RLS e travas `KitGrant_month_format`, `KitGrant_values`,
  `KitGrant_chosen`). Regra pura `kitProductsFor` (faixa mais alta alcançada; faixa com teto só até o teto) e
  `validateKitChoice`. O fechamento (`closeBrandMonth`) grava o kit de cada creator ativa cujo modelo tem faixas.
  Portal, aba Envios: cartão "Você ganhou N suplementos", escolha com + e −, pede o endereço completo; confirmar cria
  o envio "Preparando" com a cópia do endereço e marca o kit como escolhido (uma vez só; auditado). Equipe: o painel
  mostra "Kits a escolher" no cartão de Envios; o envio aparece em `/admin/envios` como qualquer outro.
  Migração `kit_tier_gap`: no modelo influencer out/26, de R$ 4.000 a R$ 9.999,99 continua com 2 suplementos.
- **Observação:** setembro já fechou; os primeiros kits saem no fechamento de 01/11 (vendas de outubro).
- **Verificado:** 4 unitários novos; 3 de integração novos (fluxo completo, faixa mais alta e quem não ganha, travas
  pelo nome); migração × schema sem divergência; typecheck; build.

### CP-66 — 2026-10-10 — Cada creator segue o contrato que assinou
- **Decidido:** D-CONTRACTVER (cada creator segue a versão de contrato que assinou; quem não tem contrato no Drive
  segue o modelo de R$ 1.000 até a equipe trocar na ficha; DRANAI, prescritora com contrato de influencer, segue o
  de influencer). Inventário completo do Drive no doc "Inventário do Drive — Creator Club Botanika".
- **Feito:** migração `contract_templates` (tabela `ContractTemplate` com RLS e trava `ContractTemplate_values`;
  5 versões da Botanika: influencer set/26 R$ 1.000, influencer com faixas próprias, influencer out/26 R$ 500,
  prescritor, UGC permuta sem comissão; `Creator.contractTemplateId`; padrão da marca passa a R$ 1.000; cada creator
  ligada ao modelo pelo tipo). O fechamento mensal e o progresso usam o mínimo do modelo (sem comissão = não libera).
  Ficha: "Modelo de contrato assinado" no cartão de contrato.
- **Falta (produção, depois do deploy):** ligar RAFA ao modelo de faixas próprias e DRANAI ao de influencer.
- **Verificado:** unitário novo; 3 de integração novos (mínimo do modelo, permuta sem liberação, trava pelo nome,
  modelo de outra marca); migração × schema sem divergência; dados da migração conferidos num banco local; typecheck.

### CP-65 — 2026-10-10 — Histórico de envios importado das planilhas
- **Decidido:** D-SHIPIMPORT (envios com rastreio entram como entregues; data = "último pedido" da Central quando
  existe, senão a data de criação da planilha com a observação "data aproximada"; "Whey" sem sabor = Whey Sem Sabor;
  linhas sem rastreio entram como "Preparando"; endereço do envio = texto da planilha).
- **Feito:** `formatAddress` aceita o endereço em texto livre dos envios importados (`ShipmentAddress`). Importação em
  produção (Drive → banco): 46 envios (42 entregues, 4 preparando), 116 itens casados com o catálogo, 24 com data
  aproximada. 2 linhas sem creator no sistema ficaram de fora (passadas ao responsável).
- **Verificado:** unitário novo (endereço em texto); typecheck; testes.

### CP-64 — 2026-10-10 — Contrato e checklist na ficha (Central), com aviso de vencimento
- **Decidido:** D-CHECKLIST e D-CENTRAL. Cartão "Contrato e checklist" na ficha (início, fim — vazio = início + 6
  meses, UGC 3 —, contrato assinado, cupom cadastrado, seguimos no Instagram, grupo, etiquetada, observação), editável
  por quem edita creators. Aviso: cartão "Contratos" no Início (vencem em 30 dias / vencidos), selo na lista de
  creators e filtro "Só contratos vencendo ou vencidos"; nunca desliga sozinho. Importação da Central: criar as 20
  creators que não existem (ativas, cupom de creator 15% / desconto 5% confirmados, saque liberado), para quem existe
  só preencher dados vazios, e a aba UGC como creators tipo UGC (sem cupom) com pasta, situação dos vídeos e pedido.
- **Feito:** migração `contract_checklist` (colunas na `Creator`, `CreatorAccount.instagram`, trava
  `Creator_contract_period`). `src/domain/contract.ts` (meses por tipo, soma de meses, situação do contrato) e
  `src/lib/creators/contract.ts` (`updateChecklist`, com auditoria `creator.checklist`). Instagram na ficha.
- **Importado em produção (2026-10-10):** 20 creators/prescritores novos, 27 existentes completados (só campos
  vazios), 23 UGC novas e 1 existente com tipo UGC; 29 com datas de contrato. 4 linhas sem cupom e sem cadastro no
  sistema ficaram de fora (passadas ao responsável).
- **Verificado:** 3 unitários e 3 de integração novos (trava pelo nome, contagem do Início); typecheck; testes.

### CP-63 — 2026-10-10 — Pagamentos da planilha no sistema e sugestão do saldo de abertura
- **Decidido:** D-LEGACYPAY (a planilha "Pagamentos influencers" entra no sistema, pagamento por pagamento, só com os
  valores; tudo nela foi pago, segundo o responsável; a linha da LUDMILLA de R$ 14,16 repetida em julho e agosto foi
  paga uma vez). Importação direta pelo Claude (Drive → banco), sem dados pessoais no repositório.
- **Feito:** migração `legacy_payments` (tabela `LegacyPayment` com RLS, somente inserção e travas
  `LegacyPayment_month_format` e `LegacyPayment_amounts`). `/admin/abertura` já vem preenchida com o total pago e a
  descrição por mês; a equipe confere com os comprovantes e aprova.
- **Comparação planilha × sistema (por cupom, mês do pagamento):** batem julho de JULIACOLARES, FESTEVES, ORTOP e
  LUDMILLA; agosto de 9 cupons; setembro de 6. Diferem: JOINGLE (jul, ago, set), VICTORIA (jul, ago, set),
  JULIACOLARES (ago, set), FESTEVES, COLHER, LUCCA, LUDI, BRAUHER, ANAAMARAL (set). Fora da planilha: JULIANAROSA
  em julho e BARBIERI em agosto e setembro. As diferenças viram saldo (a receber ou a abater).
- **Importado em produção (2026-10-10):** 34 linhas (jul–set), R$ 31.807,80; resumo do saldo por cupom passado ao
  responsável (diferenças viram saldo a receber ou a abater).
- **Verificado:** integração (1 novo, travas pelo nome); migração × schema sem divergência; typecheck.

### CP-62 — 2026-10-10 — Correção de taxa desde o início (planilha de pagamentos × sistema)
- **Decidido:** D-RATEFIX. Comparando a planilha "Pagamentos influencers" com o sistema, duas taxas provisórias do app
  antigo (D-RATEPROV) estavam erradas: VICTORIA é 10% (sistema 15%) e CEMBRANELLI é 15% (sistema 20%). O responsável
  confirmou a planilha. Correção vale para todos os pedidos, com a diferença lançada no extrato.
- **Feito:** `src/lib/commission/rate-fix.ts` (`correctRateSinceStart`: só super admin, só com saque travado, só com
  uma taxa no histórico; muda a taxa e a taxa congelada dos pedidos e lança a diferença de cada pedido como
  estorno/comissão com nota e chave própria; auditoria `commission.correct`). Botão "Corrigir desde o início" no
  cartão de taxa da ficha.
- **Aplicado em produção (2026-10-10, a pedido do responsável):** VICTORIA 15% → 10% (661 pedidos, −R$ 11.283,78) e
  CEMBRANELLI 20% → 15% (4 pedidos, −R$ 40,89), pela mesma regra da função, em SQL numa transação, com auditoria
  `commission.correct` (autor `claude-a-pedido-do-responsavel`). Conferido: CEMBRANELLI agosto = R$ 122,72, igual à planilha.
- **Verificado:** integração (2 novos: estorno da diferença, reprocessar não duplica, permissões e travas); typecheck.

### CP-61 — 2026-10-10 — Termo v2 publicado (regras do contrato)
- **Decidido:** texto do termo v2 aprovado pelo responsável (só os itens 4 e 5 mudam: liberação mensal com mínimo de
  vendas de R$ 500 / R$ 1.000 e acúmulo; saque do valor total do dia 1 ao 10, pagamento até o dia 15). Publicado
  pelo Claude a pedido do responsável.
- **Feito:** migração `terms_v2` (nova versão da Botanika e registro `terms.published` na auditoria). Toda creator
  aceita de novo no próximo acesso (D-TERMS). Kit mensal e vigência entram numa v3 quando existirem no sistema.
- **Verificado:** migração aplicada num banco novo com a v1 (vira versão 2, com auditoria); migração × schema sem
  divergência; typecheck; testes.

### CP-60 — 2026-10-10 — Regras do contrato: fechamento mensal com mínimo de vendas e saque do dia 1 ao 10
- **Decidido:** D-CONTRACT (as regras dos contratos assinados valem sobre D-HOLD e D-WDRULES): comissão do mês fica a
  liberar e é liberada no dia 1 do mês seguinte só se as vendas acumuladas desde a última liberação chegam ao mínimo
  (R$ 500 influencer/UGC, R$ 1.000 prescritor); sem atingir, acumulam para o mês seguinte. NF do valor total liberado
  do dia 1 ao 10, pagamento até o dia 15, sem saque parcial e sem mínimo por pedido.
- **Feito:** migração `contract_monthly_release` (tabelas `CommissionRelease` e `MonthClosing` com RLS, somente
  inserção e travas `CommissionRelease_month_format`, `CommissionRelease_reached_min`, `MonthClosing_month_format`,
  `MonthClosing_releases_nonneg`, `Brand_releaseMin_positive`; mínimos na `Brand`; janela da Botanika 1–10, mínimo
  por pedido 1 centavo). `src/domain/release.ts` (plano de liberações, acumulado, mínimo por tipo) e
  `computeBalance` com liberação mensal (retido = líquido de cada mês não liberado). `src/lib/commission/release.ts`
  (fechamento pelo worker a cada minuto, 1 h depois da meia-noite do dia 1, uma vez por marca e mês; progresso da
  liberação). Saque exige o valor igual ao total disponível; formulário sem o passo "Valor". Portal (Início, Vendas,
  Saque) e ficha com "vendas acumuladas X de R$ 500" e "a liberar" sem data fixa.
- **Atenção:** o termo publicado (v1) ainda fala em saque do dia 10 ao 15 com mínimo de R$ 500 por pedido; o texto v2
  precisa do OK do responsável. No primeiro fechamento (01/11, ou no deploy para setembro e antes) o sistema percorre
  desde o primeiro mês com venda.
- **Verificado:** 127 unitários (12 novos); 141 de integração (3 novos, travas pelo nome); migração × schema sem
  divergência; typecheck; build. Capturas para o OK.

### CP-59 — 2026-10-10 — Candidatas do formulário Hunter no painel (onboarding, parte 1)
- **Decidido:** D-ONBOARD (o formulário Hunter que a Ana manda alimenta o sistema por um script do Google Forms que
  envia cada resposta na hora; a equipe aprova no painel com cupom, tipo, comissão 15% e desconto 5% editáveis;
  aprovar cria conta (ou reaproveita pelo e-mail), creator ativa, cupom de creator, dona e taxa confirmadas, saque
  liberado e conferência dispensada (creator nova não tem pagamento antigo) e gera o convite do portal; recusar
  guarda o motivo). Adianta parte do L2 por pedido do responsável: automatizar o máximo.
- **Feito:** migração `applications` (tabela `CreatorApplication` com RLS e travas `CreatorApplication_decided` e
  `CreatorApplication_name`). `src/lib/onboarding/applications.ts` (leitura das perguntas pelo título, tipo pelo
  "Sou:", cupom sugerido ajustado para só letras e até 8, aprovação em transação, recusa). Rota
  `POST /api/forms/[marca]/hunter` com `Authorization: Bearer $FORMS_SECRET` (mesma resposta não duplica). Script
  `docs/forms/hunter-apps-script.gs` (instalar + enviar as respostas antigas). Tela `/admin/candidatas` (menu
  "Candidatas") e cartão no Início quando há novas.
- **Falta (próximas partes):** criar o cupom sozinho na Shopify ao aprovar (precisa `write_discounts` no app e
  reconectar); checklist da Central na ficha (contrato de 6 meses, grupo, etiquetada, seguimos no Insta). Para ligar:
  `FORMS_SECRET` na Vercel e o script colado no formulário.
- **Verificado:** 115 unitários (4 novos); 138 de integração (3 novos, travas pelo nome); migração × schema sem
  divergência; typecheck; build. Capturas para o OK.

### CP-58 — 2026-10-10 — Feedback do responsável: cupons em abas e "Loja de teste" arquivada
- **Decidido:** D-COUPONTABS (Cupons separados em "A conferir", "Creators" e "Promocionais", com busca; trocar o
  tipo de um promocional fica em "Trocar tipo"), D-ARCHIVE (marca não é apagada; arquivada some de todas as telas;
  a "Loja de teste" de 09/10, sem dados, foi arquivada na migração com registro na auditoria).
- **Feito:** migração `brand_archive` (`Brand.archivedAt`); listas de marcas filtram arquivadas (painel, Creators,
  Cupons, Shopify, Equipe, Importar, telas de entrada). `src/app/admin/cupons/board.tsx` com abas e busca.
- **Feedback em andamento:** a equipe (Juci, Alvaro, Ana) vai mandar ajustes pelo WhatsApp; o responsável repassa.
- **Verificado:** 111 unitários; 135 de integração (1 novo: marca arquivada some); migração × schema sem
  divergência; typecheck; build. Capturas para o OK.

### CP-57 — 2026-10-10 — Termo de aceite da creator (P4)
- **Decidido:** D-TERMS (portal bloqueado até aceitar a versão mais nova; a creator digita nome completo e CPF, e
  ficam gravados data, IP e navegador; o CPF vai para o cadastro se estiver vazio e, se for diferente, o aceite é
  recusado; texto novo = versão nova = novo aceite; publicar é só do super admin; a equipe vendo o portal não é
  bloqueada; saque exige o termo aceito).
- **Feito:** migração `terms` (tabelas `TermsVersion` e `TermsAcceptance`, RLS, travas `TermsVersion_valid`,
  `TermsAcceptance_cpf`, `TermsAcceptance_name`, gatilhos de só inserção; versão 1 da Botanika com o rascunho).
  `src/lib/terms/terms.ts` (CPF com dígito verificador, aceite idempotente, publicação com versão seguinte, painel,
  situação na ficha). Tela de aceite no portal (`TermsGate` no layout), `/admin/termo` (menu "Termo") e bloco
  "Termo de aceite" na ficha (CPF mascarado).
- **Atenção ao subir:** com o merge, todas as creators da Botanika passam a ver o termo no próximo acesso
  (inclusive a Creator Teste).
- **Verificado:** 111 unitários (2 novos); 134 de integração (4 novos, travas pelo nome); migração × schema sem
  divergência; typecheck; build. Capturas e texto para o OK do responsável.

### CP-56 — 2026-10-10 — Mesmo visual em todo o sistema (D-DESIGNALL)
- **Decidido:** D-DESIGNALL (substitui D-ADMINUI): o *liquid glass* do portal vale para todas as telas da equipe e
  para login, senha e convite; menu por papel; Início da equipe com os números do papel; cor da marca escolhida.
- **Feito:** peças comuns (`src/components/ui/`: estilos, `Card`, `Kpi`, `PageHeader`, `Msg`); menu único
  (`src/components/portal/nav.tsx`, com "Mais" no celular) usado pelo portal e pela equipe; `src/lib/staff/` (menu por
  papel, testado; marca do topo por cookie `cc_brand`; números do Início); `/admin` (Início) e moldura em
  `src/app/admin/layout.tsx`. Telas refeitas: Creators (com busca), ficha (cartões), Cupons, Envios, Saques,
  Abertura, Equipe, Shopify, Importar, entrar, esqueci, nova senha, convite, página inicial. `/conta` leva a equipe
  ao painel e a creator ao portal. Telas de entrada com a cor da Botanika enquanto for a única marca (D-LOGINCOLOR). Ficha e Início separados em componentes de exibição (para as capturas).
- **Verificado:** 109 unitários (1 novo: menu por papel); 130 de integração; typecheck; build. Capturas para o OK.

### CP-55 — 2026-10-10 — Saldo de abertura e conferência da Ana (E6)
- **Decidido:** D-OPENFLOW (o Pagamento informa um total já pago + observação por creator; aprovar lança o "Saldo de
  abertura" negativo e libera o saque; saldo negativo é aceito com aviso, D-NEG; aprovam Pagamento e super admin;
  comprovantes guardados para conferir e automatizar depois), D-ANAREVIEW (as confirmações provisórias de taxa e
  cupom, D-RATEPROV, não contam como conferência: a Ana marca "Conferi os números" na ficha; sem isso a abertura
  fica travada).
- **Feito:** migração `opening_balance` (índice `LedgerEntry_one_opening_per_creator`; `Creator.reviewedAt/ById` com a
  trava `Creator_review_has_author`). `src/lib/withdrawals/opening.ts` (`openingList`, `approveOpening` em transação
  com `FOR UPDATE` e dupla aprovação impossível, `markReviewed`; tudo auditado). Telas `/admin/abertura` (link em
  `/conta`) e o bloco "Conferência da Ana" na ficha da creator.
- **Verificado:** 108 unitários; 130 de integração (6 novos: aprovar com corrida, nada pago, negativo, recusas,
  conferência da Ana, travas pelo nome); migração × schema sem divergência; typecheck; build.

### CP-54 — 2026-10-10 — Portal aberto pela equipe sem "ver como" não dá mais 404
- **Corrigido:** o responsável abriu o link `/portal/botanika` no celular e, depois de entrar como super admin, caiu
  num 404: a visualização "ver como creator" (D-VIEWAS) fica num cookie deste aparelho, e sem ela a equipe não tem
  portal próprio. Agora quem é da equipe vai para `/admin/creators` com o aviso de como abrir o portal de uma
  creator; creator sem acesso à marca continua com 404.
- **Feito também:** conta de teste "Creator Teste" (Botanika, e-mail do responsável, saldo fictício de R$ 1.000 por
  ajuste e saque liberado) para testar o portal de ponta a ponta; registrada na auditoria
  (`creator.test_account`). Passar para Desligada quando os testes terminarem.
- **Verificado:** typecheck, testes unitários e de integração, build.

### CP-53 — 2026-10-09 — Saques no painel do Pagamento (E8)
- **Decidido:** D-WDDECIDE (recusa com motivo obrigatório, que a creator vê; pago no dia do clique, sem comprovante;
  a creator pode cancelar o próprio pedido em análise; decidem Pagamento e super admin, Gestão não vê a fila),
  D-ACCEPTANA (sem piloto com creators: a Ana confere antes de liberar). Catálogo da loja carregado (E7.8).
- **Feito:** migração `withdrawal_decisions` (travas `Withdrawal_decided_has_author`, `Withdrawal_rejected_has_note`
  e índice `LedgerEntry_one_payment_per_withdrawal`). `src/lib/withdrawals/decide.ts` (pagar: lançamento WITHDRAWAL
  negativo na mesma transação; recusar; cancelar pela creator; fila com disponível antes do pedido e aviso de valor
  acima do saldo; tudo só a partir de "Em análise", à prova de dois cliques, e auditado). Telas `/admin/saques`
  (link em `/conta`), `/admin/saques/nf/[id]` (abre a NF por link assinado de 5 minutos) e "Cancelar pedido" na
  aba Saque; o motivo da recusa aparece como "motivo: …".
- **Não testado ponta a ponta:** abrir a NF real do Supabase (o ambiente de desenvolvimento não alcança a rede).
- **Verificado:** 108 unitários; 124 de integração (5 novos: pagar com corrida, recusar, cancelar, permissões,
  travas pelo nome; 1 ajustado à nova trava de autor); migração × schema sem divergência; typecheck; build.

### CP-52 — 2026-10-09 — Envios de produtos às creators (E7.8)
- **Decidido:** D-SHIPMENTS completada com D-SHIPADDR (endereço na ficha, mantido pela creator no portal; cada envio
  guarda a cópia do dia), D-SHIPSTATUS (Preparando → Enviado com transportadora e rastreio → Entregue pela equipe ou
  pelo "Recebi" da creator; cancelar antes da entrega; link de rastreio dos Correios), D-SHIPWHO (registram: Envio,
  Gestão e super admin; nova permissão `shipping.manage`), D-SHIPPRODUCTS (produtos da loja).
- **Feito:** migração `shipments`: endereço em `CreatorAccount` (`addr*`, travas `CreatorAccount_addr_zip` e
  `CreatorAccount_addr_state_uf`), tabelas `Product`, `Shipment` e `ShipmentItem` com RLS, travas
  `Shipment_status_dates` (cada situação com as suas datas e autores; enviado exige rastreio) e
  `ShipmentItem_quantity_positive`. `src/lib/shipments/` (endereço normalizado; registrar com produtos da mesma
  marca e cópia do endereço e dos nomes; mudanças de situação só a partir da situação esperada, à prova de dois
  cliques; tudo auditado; a visualização da equipe não altera nada). Telas `/portal/[marca]/envios` (item "Envios"
  no menu; a barra do celular passou a dividir o espaço entre 5 itens) e `/admin/envios` (link em `/conta`).
- **Falta:** carregar os 21 produtos da loja em `Product` depois do deploy (pelo conector, D-SHIPPRODUCTS); sem
  isso o formulário "Novo envio" mostra "Nenhum produto carregado".
- **Verificado:** 108 unitários (4 novos); 119 de integração (5 novos: fluxo completo, entregue/cancelado, corrida
  de dois cliques, recusas, travas pelo nome); migração × schema sem divergência; typecheck; build. Capturas para o
  OK do responsável.

### CP-51 — 2026-10-09 — Aba Saque com saldo, movimentações e pedido de saque com NF em PDF (E7.4 + E7.7)
- **Decidido:** D-WDTAB (o extrato não tem aba própria: a aba chama **Saque** e reúne saldo, botão, meus saques e
  movimentações por mês), D-WDLOCK (saque travado por creator até o Pagamento aprovar o saldo de abertura, E6; hoje
  todas travadas), D-WDRULES (janela 10–15, mínimo R$ 500 por pedido, parcial, um em aberto, NF em PDF até 10 MB,
  Pix), D-NF parcial (CNPJ do tomador 65.100.830/0001-36 da Botanika; descrição/código do serviço ainda em aberto),
  D-WDFLOW (valor → enviar a nota já emitida → confirmar; a aba mostra antes os dados para emitir), D-NF com
  sugestão de descrição e do subitem 17.06 (propaganda e publicidade), a confirmar com contador.
- **Feito:** migração `withdrawals_unlock` (`Creator.withdrawalsUnlockedAt/ById` com a trava
  `Creator_unlock_has_author`; `Brand.nfTakerDocument`). `src/lib/portal/withdrawals.ts` (aba: saldo, próxima
  liberação, motivos que travam o botão, meus saques, extrato do mês). `src/lib/withdrawals/request.ts`
  (`requestWithdrawal`: transação com `FOR UPDATE` na creator, saldo recalculado, regras do domínio, chave Pix exigida
  se faltar, PDF conferido pelos bytes `%PDF-`, `File` + `Withdrawal` + auditoria `withdrawal.request`, mesmo pedido
  nunca duplica, corrida entre dois pedidos: só um passa). PDF sobe do navegador direto para o bucket privado `nf`
  do Supabase por link assinado (a Vercel limita o corpo a 4,5 MB); o servidor baixa e confere. Bucket `nf` criado no
  staging (privado, só PDF, 10 MB). Telas `/portal/[marca]/saque` e `/saque/novo`; item "Saque" no menu.
- **Não testado ponta a ponta:** o envio real do PDF ao Supabase (o ambiente de desenvolvimento não alcança a rede);
  conferir no primeiro saque liberado.
- **Corrigido (testes intermitentes):** os testes geravam nomes aleatórios trocando todo dígito por "X" (só 7
  símbolos em 6 posições); com centenas de marcas e cupons por execução, às vezes dois nomes saíam iguais
  (`Brand_slug_key`, visto no CI deste PR e antes na atribuição). Agora `letters()` em `fixtures.ts` usa a entropia
  inteira do UUID (0→G … 9→P).
- **Verificado:** 104 unitários (2 novos); 114 de integração (6 novos, incluindo a trava pelo nome e a corrida);
  migração × schema sem divergência; typecheck; build. Capturas para o OK do responsável.

### CP-50 — 2026-10-09 — Cupom e link no portal (E7.5)
- **Decidido:** D-LINKFALLBACK (link de cupom desconhecido, promocional ou de creator desligada leva à página inicial
  da loja, sem cupom e sem contar clique; o link na bio nunca quebra). IP nunca gravado: hash diário.
- **Feito:** rota `/r/[marca]/[código]` (mesma do app antigo): grava o clique (`Click`, hash do IP que muda por dia,
  navegador, origem) antes de responder e redireciona para `<loja>/discount/<CÓDIGO>?redirect=<caminho>` (só
  caminhos da própria loja); fora do `proxy`. `src/lib/links/tracked.ts`. Aba Cupom (`/portal/[marca]/cupom`):
  código e link para copiar, compartilhar pelo celular, cliques no mês e no total; o link usa o endereço por onde o
  portal foi aberto (vale no domínio novo sem mudar nada). Item "Cupom" no menu; atalho no Início.
- **Atenção:** o link mostrado hoje é do endereço `creatorclub-six.vercel.app`; com o domínio próprio (P3) muda
  sozinho. Os links antigos nas bios apontam para o domínio do app antigo: redirecionar no corte (P3).
- **Verificado:** 102 unitários (3 novos); 108 de integração (1 novo: clique gravado sem IP, promocional e
  desconhecido vão à home, marca inexistente 404, desligada não conta, contagem do mês no fuso); typecheck; build.

### CP-49 — 2026-10-09 — Vendas no portal com período e gráfico por dia (E7.3)
- **Decidido:** D-PERIOD (seletor Hoje · Ontem · 7 dias · Este mês · Personalizado, em dias da marca; gráfico de
  vendas por dia com a comissão e os pedidos na ficha ao passar o dedo; cartões Pedidos, Vendas, Comissão e Ticket
  médio), D-SHIPMENTS (envios de produtos à creator), D-E7ORDER (ordem das próximas telas), D-PERKS (bônus, metas,
  gamificação e competições anotados para conversar com a Ana). Pedidos do responsável a partir de um print do
  painel da Botanika.
- **Feito:** `dayKey`, `startOfLocalDay` (funciona com horário de verão), `addDaysKey`/`nextDayKey` no domínio;
  `src/lib/portal/period.ts` (`resolvePeriod`: presets, personalizado até 366 dias, nunca depois de hoje, inválido
  volta para Este mês); `portalSales` por período (pedidos pagos atribuídos, sem teste nem nunca pago, sem dados do
  cliente; série por dia; totais com ticket médio). Tela `/portal/[marca]/vendas`: seletor numa linha acima de tudo,
  cartões (no celular, um cartão com uma linha por número), gráfico de uma série (área + linha 2px na cor da
  marca, cruz e ficha, setas do teclado, tabela para leitor de tela), lista de pedidos (tabela no computador, lista no
  celular). Item "Vendas" no menu.
- **Corrigido:** tema escuro. O React refazia o `<html>` no navegador e apagava `data-theme`; agora o CSS segue o
  aparelho sozinho e só a escolha do botão vira atributo, reaplicada ao montar (`ThemeSync`).
- **Verificado:** 99 unitários (5 novos: dias no fuso, período, situação); 107 de integração (período, dia do
  pagamento no fuso, estornada, teste e não pago fora, outra creator não vê); typecheck; build. Capturas
  (computador e celular, claro e escuro, personalizado) para o OK do responsável.

### CP-48 — 2026-10-09 — Histórico completo da loja e classificação dos cupons (no staging, pelo responsável)
- **Carga histórica:** exportação em lote pedida pelo conector da Shopify (só leitura; a loja começou em junho de
  2026) e importada pelo próprio worker (`shopify.backfill.import`, mesma `processOrder`): **4.592 pedidos** (igual
  ao total da loja), 2.925 com cupom. Contorna, só para o histórico, a falta de `read_all_orders` no app (D-HISTMCP).
- **Classificação (D-CLASSPEDRO):** o responsável decidiu no chat, gravado em nome dele com auditoria:
  BOTANIKA (1º pedido), ANOVA e os cupons de campanha/recuperação/frete são PROMO; VICTORIA, JULIACOLARES e os
  cupons com dona conhecida são CREATOR; cupons "DR…" são de prescritores (categoria PRESCRITOR).
  Cupons de creator sem cadastro (LUCCA, LARILESSA, LUDI, BRAUHER, DRALORENA, CRISCRUZ, CLEYARBS) viraram creators
  novas com o nome do código e e-mail a confirmar. Cadastros falsos do app antigo (BOTANIKA, ANOVA10, ANOVA7,
  BRASIL10, FRETEGRATIS, PALPITE12, VOLTEI10) ficaram Desligada.
- **Taxas (D-RATEPROV):** 15% para todas e 20% para a Raquel Cembranelli, confirmadas como provisórias para as
  comissões rodarem; a Ana revisa cada uma (há exceções). Taxa é congelada na atribuição: corrigir depois é por
  ajuste manual ou mudança de taxa para a frente.
- **Desde o 1º uso (D-SINCEFIRST):** dona e taxa valem desde 01/06/2026; vendas antes do cadastro no app antigo
  contam. O que já foi pago por fora abate no saldo de abertura (D-OPEN, E6).
- **Falta:** cupom `XGFA2YM4DGSE` sem tipo (parece código automático); e-mails reais das creators.

### CP-47 — 2026-10-09 — "Ver como creator" e novo jeito de revisar
- **Decidido:** D-VIEWAS ("ver como creator" só para super admin, só leitura, auditado; muda a regra "Entrar como
  fora do escopo" do `CLAUDE.md`), D-REVIEW (tela nova só com OK sobre capturas; prévias da Vercel continuam
  desligadas), D-GAPS (backup, Resend, domínio e termo entram antes do corte).
- **Feito:** permissão `portal.viewAs` (só SUPER_ADMIN); `portalContext` aceita a visualização (cookie `cc_view_as`
  com o id, permissão conferida a cada página; para quem não pode, o cookie é ignorado); `startViewAs` registra
  `portal.view_as` na auditoria; ações para começar e sair; aviso âmbar no portal; botão na ficha da creator.
  Moldura e Início viraram componentes de exibição (`PortalShell`, `HomeView`), o que permite capturas com dados de
  exemplo sem login.
- **Verificado:** 93 unitários; 106 de integração (2 novos: super admin vê e fica na auditoria, cookie de outra marca
  não vale, Gestão não vê, cookie forjado por outra creator é ignorado); typecheck; build. Capturas no PR.

### CP-46 — 2026-10-09 — Início do portal (E7.2)
- **Decidido:** D-HOMEKPI (4 cartões: disponível, a liberar com a próxima liberação, vendas do mês, comissão do mês;
  abaixo, as 8 últimas movimentações e o cartão do cupom).
- **Feito:** `readLedger` e `statementForMonth` separados de `creatorStatement` (a leitura sem checagem de acesso
  serve à equipe e à creator; quem chama decide o acesso). `src/lib/portal/home.ts` (`portalSummary`: vendas = pedidos
  pagos atribuídos no mês do pagamento, sem cancelados e teste, soma da base; comissão = comissões − estornos dos
  pedidos do mês; cupons em uso, nenhum para Desligada). Tela Início com os cartões, movimentações e botão de copiar
  o cupom. O link "ver extrato" entra com a tela de extrato (E7.4).
- **Verificado:** 93 unitários; 104 de integração (1 novo: saldo, próxima liberação, mês no fuso de São Paulo,
  cancelado fora, estorno abatendo, outra creator não vê nada); typecheck; build.

### CP-45 — 2026-10-09 — Base visual do portal e acesso da creator (E7.1)
- **Decidido:** D-PORTALNAV (celular com barra inferior; computador com barra lateral recolhível), D-GLASS (desfoque
  igual em todos os navegadores), D-THEME (segue o aparelho, botão troca e lembra), D-PORTALURL (`/portal/[marca]`),
  D-PORTALACCESS (Ativa, Pausada e Desligada entram; Desligada com aviso).
- **Feito:** migração `brand_colors` (`Brand.secondaryColor`; trava `Brand_colors_hex` só `#RRGGBB`, porque a cor vira
  CSS; Botanika `#323C91` + `#C4D78A`; padrão neutro `#18181B` no lugar do verde antigo). `src/lib/portal/context.ts`
  (`portalContext`: a creator só entra nas marcas em que participa; `portalHome`; `brandCssVars` com segunda trava).
  Tema por `data-theme` definido antes da pintura (layout raiz); utilitários `glass` e `portal-bg`. Portal:
  `/portal` leva à marca da creator; `/portal/[marca]` com moldura (menu lateral/inferior, troca de marca, tema,
  sair, aviso de Desligada) e Início provisório. `/conta` manda creator sem papel na equipe direto ao portal.
  `lucide-react` 1.54.0 (ícones). Conferido em capturas (claro, escuro, celular) numa página temporária.
- **Verificado:** 93 unitários (2 novos); 103 de integração (3 novos, incluindo a trava pelo nome); migração × schema
  sem divergência; typecheck; build.
- **CI:** imagem do Postgres trocada para o espelho `public.ecr.aws/docker/library/postgres:16` (o Docker Hub
  recusou o download por limite de acesso sem login duas vezes seguidas).
- **Atenção:** `next dev` acrescenta sozinho um bloco ao `CLAUDE.md`; não commitar esse bloco.

### CP-44 — 2026-10-09 — E7 detalhada; cor da Botanika, vendas sem cliente e destino do link decididos
- **Decidido:** D-BRANDCOLOR (Botanika `#323C91` + `#C4D78A`), D-SALESVIEW, D-LINK; ordem: E7 antes de E6 (E5.5
  espera a Ana, E6 espera a lista de saques do Pagamento).
- **Feito:** E7 quebrada em E7.1–E7.6.
- **Vercel:** pedido para conferir se o plano mudou; a API não mostra o plano e não há cobrança registrada em
  outubro. Prévias continuam desligadas (D-PREVIEW) de todo jeito: não têm banco.

### CP-43 — 2026-10-09 — Saldo e extrato por creator (E5.4)
- **Feito:** `src/lib/commission/statement.ts` (`creatorStatement`: saldo = soma do extrato, separado em a liberar,
  em saque e disponível, pode ficar negativo; meses com total líquido; lançamentos do mês com pedido, base e taxa;
  só `money.view` da marca). `monthKey`, `entryMonth` e `isMonthKey` no domínio. Na ficha da creator, seção
  "Saldo e extrato" com navegação por mês (`?mes=AAAA-MM`). Complemento de D-MONTH registrado.
- **Corrigido:** a seção E5 (E5.1–E5.5) não tinha sido escrita na fila no CP-38; agora está.
- **Verificado:** 91 unitários (3 novos); 100 de integração (2 novos: separação do saldo, mês do pagamento, estorno
  em outro mês, saldo negativo, permissão e mês inválido); typecheck; build.

### CP-42 — 2026-10-09 — Ajuste manual (E5.3) e importação feita no staging
- **No staging (a pedido do responsável, sem subir arquivo):** importação das 28 creators da Botanika com o
  `Creator_rows.csv` já enviado, pela mesma lógica de `/admin/importar` (rodada num banco descartável com os IDs do
  staging e gravada pelo conector do Supabase): 28 contas, 28 creators, 26 cupons novos + VICTORIA e BOTANIKA
  reaproveitados (já vistos nos pedidos), 28 donas e 28 taxas a confirmar (27 × 15%, 1 × 20%); auditoria
  `import.legacy`. Arquivos temporários com dados pessoais apagados deste ambiente. A tela de importação fica para
  o corte (comparação com o app antigo), se for preciso.
- **Feito (E5.3):** `src/lib/commission/adjust.ts` (só `ledger.adjust` = super admin; valor com sinal em reais
  convertido sem Float; motivo obrigatório; `requestId` da tela contra clique duplo; auditoria `ledger.adjust`);
  migração `adjustment_reason` com a trava `LedgerEntry_adjustment_has_reason` (motivo e autor obrigatórios). Na
  ficha: lista de ajustes para quem vê valores e formulário só para super admin.
- **Verificado:** 88 unitários (2 novos); 98 de integração (3 novos, incluindo a trava pelo nome); migração × schema
  sem divergência; typecheck; build.

### CP-41 — 2026-10-09 — Loja Botanika ligada e sync no ar (E3.7 concluída)
- **No staging:** o deploy liberou às ~20:00 UTC; loja `p01bpt-x2.myshopify.com` marcada como conectada (só
  `read_orders`) e os 5 webhooks cadastrados pelo conector do Supabase (pg_net com a chave de 24 h, sem trazê-la ao
  chat), auditoria `integration.connect`. A primeira reconciliação (20:01 UTC) gravou 10 pedidos reais, todos pagos,
  sem erro. Migrações `pending_confirmation` e `hold_7_days` aplicadas pelo deploy seguinte.
- **Corrigido:** `processOrder` passa a registrar os códigos dos pedidos como cupom (sem tipo) também quando a
  versão é repetida (os 10 pedidos foram gravados pela versão anterior, que não registrava).

### CP-40 — 2026-10-09 — Lançamentos de comissão (E5.2)
- **Feito:** `src/lib/commission/ledger.ts`: `postCommission` (devido − lançado por versão do pedido; COMMISSION ou
  REVERSAL; chave de idempotência com a versão; trava por pedido na transação contra lançamento em dobro; crédito
  disponível 7 dias depois do pagamento, débito na hora; não lança sem atribuição, sem taxa congelada, com imposto
  incluso ou moeda diferente) e `settleOrder` (atribuição + lançamento), usados por webhook, reconciliação e carga
  histórica; a reavaliação da marca também lança. `processOrder` passa a devolver o pedido mesmo quando a versão é
  repetida (a liquidação é refeita se algo falhou antes); o aviso de imposto só é registrado em versão nova.
- **Verificado:** 86 unitários; 95 de integração (5 novos: pago com retenção e repetição, reembolso parcial e
  cancelamento somando zero, 5 processos simultâneos lançando uma vez, casos que não lançam, pendente lançado pela
  reavaliação); typecheck; build.

### CP-39 — 2026-10-09 — Atribuição no banco (E5.1)
- **Feito:** `src/lib/commission/attribution.ts`: `decideAttribution` (decide uma vez, com os códigos como evidência;
  pendente não grava; taxa congelada só com pedido pago e política confirmada cobrindo o pagamento, nunca a atual
  por omissão; gravação à prova de corrida), `recheckBrand` (pedidos sem atribuição e atribuições pagas sem taxa) e
  tarefa `attribution.recheck`, pedida a cada confirmação da Ana (no máximo uma por minuto). Webhook, reconciliação
  e carga histórica passam a decidir a atribuição logo depois de gravar o pedido. Migração `hold_7_days`: retenção
  padrão de 7 dias (D-HOLD) e marcas existentes de 0 para 7.
- **Verificado:** 86 unitários; 90 de integração (6 novos: pendente → confirmado → atribuído → taxa congelada,
  decisão gravada não muda, taxa congela no pagamento, pago antes da vigência fica sem taxa, reavaliação em lote,
  retenção padrão); migração × schema sem divergência; typecheck; build.

### CP-38 — 2026-10-09 — E5 detalhada; D-HOLD, D-NEG, D-MONTH decididas
- **Decidido:** D-HOLD (7 dias), D-NEG (saldo negativo abate das próximas comissões), D-MONTH (mês do pagamento).
  `CLAUDE.md` atualizado.
- **Feito:** E5 quebrada em E5.1–E5.5; E4.5 marcada como bloqueada (deploy, importação, conferência da Ana).

### CP-37 — 2026-10-09 — Ficha da creator (E4.4)
- **Decidido:** D-STATUS (Ativa, Pausada, Desligada).
- **Feito:** `src/lib/creators/profile.ts`: lista e ficha (`creators.view`; CPF/CNPJ/Pix só com `personal.fiscal`);
  `updateContact` (nome, e-mail real, telefone; recusa e-mail falso, inválido ou de outra creator; quem já entrou no
  portal não troca o e-mail de login por aqui); `setCreatorStatus` (datas de ativação/desligamento); `changeRate`
  (só com a taxa atual confirmada: fecha a vigente agora e abre a nova confirmada, D-RATECHG); tudo auditado.
  Convite (E2.5) passa a recusar e-mail falso da importação. Telas `/admin/creators` e `/admin/creators/[id]`
  (contato, situação, cupons, taxas, "Gerar link de convite"); links em `/conta` e na conferência.
- **Verificado:** 86 unitários; 84 de integração (5 novos: e-mail falso → real → convite, e-mail repetido e login
  já criado, situação, mudança de taxa com vigência, permissões por papel); typecheck; build.

### CP-36 — 2026-10-09 — Tela de conferência da Ana (E4.3)
- **Feito:** `src/lib/coupons/review.ts` (só quem edita creators da marca: Gestão ou super admin): lista de cupons
  com pedidos que usaram cada código, tipo, dona e taxa vigentes; `classifyCoupon` (CREATOR/PROMO; cupom que já
  levou pedido não muda de tipo); `confirmOwner` (troca a dona importada errada antes de confirmar; cupom sem dona
  pede "desde quando"); `confirmRate` (corrige o valor e confirma; taxa digitada como 15 ou 12,5, sem Float);
  progresso "X de Y creators ativas confirmadas"; auditoria `coupon.classify`, `coupon.owner.confirm`,
  `commission.confirm`. Tela `/admin/cupons` (simples, D-ADMINUI) e link em `/conta`. Mudar taxa ou dona **já
  confirmadas** (com vigência nova) fica para a ficha (E4.4).
- **Verificado:** 86 unitários (2 novos); 79 de integração (4 novos: fluxo completo com auditoria e progresso, troca de
  dona e data obrigatória, PROMO e cupom com pedido, permissões por papel e marca); typecheck; build.

### CP-35 — 2026-10-09 — Importação das creators do app antigo (E4.2)
- **Decidido:** importação por tela, com o arquivo enviado pelo super admin (os dados pessoais não passam pelo chat).
- **Feito:** `src/lib/import/csv.ts` (CSV RFC 4180 sem dependência nova); `src/lib/import/legacy.ts` (só as linhas da
  marca pelo `legacyId`; conta, participação ACTIVE/INACTIVE, cupom sem tipo, dona e taxa a confirmar, datas do
  app antigo em UTC, taxa em pontos-base sem Float; e-mail repetido em outra conta é erro da linha; rodar de novo
  não cria nem sobrescreve e lista as diferenças; auditoria `import.legacy`); tela `/admin/importar` (super
  admin) e link em `/conta`. `processOrder` passa a registrar como cupom (sem tipo) todo código visto num pedido.
- **Ensaio com o arquivo real (banco local descartável, só totais):** 52 linhas, 28 da Botanika; criadas 28 contas,
  28 creators, 28 cupons, 28 donas e 28 taxas (27 × 15%, 1 × 20%), nenhum erro; 16 e-mails falsos
  (`@import.creatorclub`) a revisar; segunda rodada: nada criado, 28 sem mudança, 0 diferenças.
- **Verificado:** 84 unitários (3 novos); 75 de integração (3 novos); typecheck; build.

### CP-34 — 2026-10-09 — Estado "a confirmar" (E4.1)
- **Decidido:** D-PENDING (pedido com cupom a confirmar antes do de creator fica pendente; taxa a confirmar é erro).
- **Feito:** migração `pending_confirmation`: `Coupon.kind` passa a aceitar vazio (não classificado), com
  `classifiedAt`/`classifiedById`; `CouponAssignment` e `CommissionPolicy` ganham `confirmedAt`/`confirmedById`;
  travas `Coupon_classified_consistent`, `CouponAssignment_confirmed_has_author`,
  `CommissionPolicy_confirmed_has_author`. Domínio: `attributeOrder` devolve pendente
  (`unknown_coupon`/`unclassified`/`owner_unconfirmed`) e `rateAt` recusa taxa não confirmada.
- **Verificado:** 81 unitários (6 novos); 72 de integração (2 novos, exigindo o nome de cada trava); migração ×
  schema sem divergência; typecheck; build.

### CP-33 — 2026-10-09 — E4 detalhada
- **Decidido:** D-IMPORT (só as 28 da Botanika, exportação de hoje e conferência no corte), D-RATEIMPORT (taxa,
  dona e tipo "a confirmar" até a Ana), D-ADMINUI (telas internas simples até a E7).
- **Feito:** E4 quebrada em E4.1–E4.5. App "Creator Club - v2" instalado na loja pelo responsável; chave de acesso
  obtida pelo banco (`read_orders`). A loja segue **desligada** até o deploy com o código novo entrar no ar (o que
  está no ar não lê as credenciais novas e faria o Shopify desligar os webhooks por falha).
- **Risco anotado (plano):** webhooks de pedido podem exigir liberação de "protected customer data" no app; a
  reconciliação cobre enquanto isso.

### CP-32 — 2026-10-09 — App da Botanika criado e credenciais guardadas
- **No Shopify (pelo responsável):** app "Creator Club - v2" no Dev Dashboard da organização Botanika Brasil, versão
  `creator-club-v2-1` ativa, escopo `read_orders`, webhooks 2026-10. `read_all_orders` foi recusado na criação
  ("escopo inválido"): fica para a carga histórica (pedidos com mais de 60 dias).
- **Conferido:** pedido da chave de acesso feito pelo banco (pg_net) respondeu `app_not_installed`: credenciais
  aceitas, falta instalar o app na loja. A resposta guardada pelo pg_net tem só o erro, nenhuma chave.
- **No staging:** Client ID/secret cifrados com a `INTEGRATION_ENC_KEY` e gravados em `BrandIntegration` da marca
  `botanika` como DESCONECTADA (sem sync até conectar), com auditoria `integration.credentials`. Nada disso vai para o
  repositório (D-PUBLIC).
- **Feito no código:** "Reconectar" com Client ID/secret em branco reaproveita os guardados (para mudar escopos sem
  redigitar); `app_not_installed` vira mensagem clara; a tela mostra loja desconectada.
- **Verificado:** 75 unitários; 70 de integração (2 novos); typecheck.

### CP-31 — 2026-10-09 — Loja real da Botanika no lugar da loja de teste
- **Decidido:** D-REALSTORE (substitui D-DEVSTORE: a conta não cria loja de desenvolvimento; app só leitura até a
  E4, criado na organização da Botanika no Shopify) e D-PREVIEW (prévias da Vercel desligadas para `claude/**`).
- **Aconteceu:** a Vercel recusou deploys por limite do plano grátis (100/dia) a partir da prévia do PR #23.
- **No staging:** `INTEGRATION_ENC_KEY` salva na Vercel pelo responsável; marcas criadas pelo conector do Supabase,
  com auditoria `brand.create`: `teste` ("Loja de teste", desligada, sem uso) e `botanika` (Botanika, cor
  `#323C91`, `storeUrl` https://botanikabrasil.com.br, `legacyId` do app antigo, desligada para creators).
- **Feito no código:** `vercel.json` sem deploy para `claude/**`; permissões recomendadas na conexão passam a ser só
  `read_all_orders` (cupons ficam para a E4).
- **Verificado:** 75 unitários; 68 de integração; typecheck.

### CP-30 — 2026-10-09 — Agendamento no ar, conexão da loja e tela de saúde (E3.7, parte 1)
- **Decidido:** D-SYNCUI (tela simples). Complementos: D-SHOPAPP (Dev Dashboard, Client ID/secret, chave de 24 h,
  mesma organização) e D-CRON (ligado).
- **No staging:** `JOBS_SECRET` salva na Vercel pelo responsável; `pg_cron` e `pg_net` ligados, segredo no Vault,
  agendamento `creatorclub-worker` a cada minuto; chamadas de 19:00 e 19:01 UTC responderam 200 (fila vazia).
- **Feito:** `src/lib/shopify/token.ts` (troca Client ID/secret pela chave de 24 h, guarda em memória e renova
  10 min antes; erro claro para loja fora da organização; nunca ecoa o segredo); credenciais passam a ser Client
  ID + Client secret (o secret valida o HMAC do webhook); `src/lib/shopify/connect.ts` (só super admin: confere
  credenciais e permissão `read_orders`, avisa permissões recomendadas faltando e imposto incluso, grava cifrado,
  cadastra os 5 webhooks de pedido sem duplicar, audita `integration.connect`); `src/lib/shopify/health.ts` e a
  tela `/admin/sync` (loja, última reconciliação, pedidos, fila, falhas, webhooks 24 h, passadas, avisos,
  "Sincronizar agora", "Importar histórico", conectar/reconectar loja); link em `/conta`.
- **Verificado:** 75 unitários (3 novos); 68 de integração (4 novos: conectar com webhooks e auditoria, sem
  permissão não grava, aviso de imposto, tela de saúde por papel); typecheck; build.

### CP-29 — 2026-10-09 — Carga histórica (E3.6)
- **Feito:** `src/lib/shopify/backfill.ts`: `startHistoricalImport` (só super admin, uma carga por vez por marca;
  carga parada por tarefa que falhou de vez é fechada com erro e pode ser refeita; auditoria `sync.backfill`)
  → tarefa `start` (pede a Bulk Operation de pedidos criados desde a data) → `poll` a cada 30 s (até 2 h;
  FAILED/CANCELED/EXPIRED fecham a passada com o motivo) → `import` baixa o JSONL, remonta pedidos e itens e grava
  com `processOrder` em lotes de 200, retomando do ponto em que parou. Passada em `SyncRun` (`backfill`).
- **Conferido no Shopify:** mutação, consulta de acompanhamento e consulta da exportação validadas no schema
  `2026-10` (nada executado na loja).
- **Em aberto:** data de início da carga na loja real (primeiro cupom de creator) depende de D-CLASS.
- **Verificado:** 72 unitários (3 novos); 64 de integração (4 novos: fluxo completo com 2 lotes, exportação que
  falha, período sem pedidos, permissão e uma carga por vez); typecheck.

### CP-28 — 2026-10-09 — Reconciliação e agendamento (E3.5)
- **Feito:** `src/lib/shopify/reconcile.ts`: relê no Shopify os pedidos alterados desde o cursor da última passada
  boa menos 30 min (primeira passada: últimos 30 min; a carga histórica cobre o passado), 25 por página, até 20
  páginas por passada (o resto continua na seguinte); grava com `processOrder`; pedido com mais de 50 itens vira
  tarefa própria; cada passada em `SyncRun` (com erro, se houver; passada com erro não move a janela) e
  `lastSyncAt` da loja. O worker (`/api/jobs/run`) agenda uma reconciliação por loja conectada a cada 15 min.
  `requestSyncNow` ("sincronizar agora"): só super admin, no máximo uma por minuto, na auditoria.
  Roteiro do pg_cron em `docs/ops/agendamento.md` (segredo no Vault e na Vercel, nunca no repositório).
- **Conferido no Shopify (leitura):** filtro `updated_at:>=` com ordenação por `UPDATED_AT` funciona na loja.
- **Verificado:** 69 unitários; 60 de integração (6 novos: primeira passada, janela com margem, passada com erro
  não move a janela, pedido grande e limite de páginas, um agendamento por 15 min, permissão e limite do
  "sincronizar agora"); typecheck.

### CP-27 — 2026-10-09 — Webhook do Shopify (E3.4)
- **Feito:** `POST /api/webhooks/shopify/[marca]` (fora do `proxy`) e `src/lib/shopify/webhook.ts`: valida o HMAC
  do corpo cru com a chave do app (tempo constante) e o domínio da loja; grava `WebhookEvent` + tarefa
  `shopify.order.sync` na mesma transação e responde 200; aviso repetido (mesmo `Webhook-Id`) não duplica.
  Tópicos que viram tarefa: `orders/create`, `orders/updated`, `orders/paid`, `orders/cancelled`,
  `refunds/create`; os demais ficam gravados como IGNORED. Assinatura errada ou loja trocada = 401 sem gravar;
  marca sem Shopify = 404; sem tópico/id = 400. A tarefa marca o evento como PROCESSED.
  Testes de integração passam a rodar um arquivo por vez (a fila é global no schema de teste).
- **Verificado:** 69 unitários (4 novos); 54 de integração (6 novos), duas execuções seguidas; typecheck.

### CP-26 — 2026-10-09 — Gravação dos pedidos (E3.3)
- **Decidido:** D-PAIDAT (data do pagamento = primeira `SALE`/`CAPTURE` com sucesso), conferido em 5 pedidos
  reais da Botanika (leitura).
- **Feito:** `src/lib/shopify/orders.ts`: consulta do pedido (com todas as páginas de itens), conversão para
  centavos sem Float, cupons na ordem do Shopify, `processOrder` (cria; atualiza só se `updatedAt` for mais novo;
  igual ou antigo é ignorado, decidido pelo banco sem corrida; itens por `upsert`; avisa `taxes_included` e
  `currency_not_brl`). Tarefa `shopify.order.sync` (`src/lib/shopify/jobs.ts`) registrada no worker: busca o
  pedido, grava, e registra aviso na auditoria (`order.warning`) para a tela de saúde e para a E5.
- **Verificado:** 65 unitários (5 novos: conversão, reembolso/cancelado/teste, data do pagamento, paginação de
  itens, pedido inexistente); 48 de integração (6 novos: cria/atualiza/ignora versão antiga, marcas separadas,
  avisos, itens pela metade não grava, tarefa grava e audita aviso, pedido apagado e payload inválido); typecheck.

### CP-25 — 2026-10-09 — Credenciais e cliente do Shopify (E3.2)
- **Feito:** `src/lib/crypto/secret-box.ts` (AES-256-GCM, chave `INTEGRATION_ENC_KEY` de 32 bytes; a marca entra
  como dado autenticado, então o segredo de uma marca não abre em outra); `src/lib/shopify/credentials.ts` (token
  e segredo do webhook gravados cifrados em `BrandIntegration`; ler devolve `null` sem loja conectada);
  `src/lib/shopify/client.ts` (GraphQL Admin na versão fixa `2026-10`, a estável mais nova; só domínio
  `*.myshopify.com`; espera pelo custo em THROTTLED; nova tentativa em 429 com `Retry-After`, 5xx e rede, até 5
  vezes; 401/403 e erro de consulta falham na hora; mensagens sem o token).
- **Verificado:** 60 unitários (10 novos); 42 de integração (3 novos: grava cifrado e lê só com a chave certa,
  segredo de uma marca não abre em outra, sem loja = `null` e domínio inválido não grava); typecheck.
- **Falta (na E3.7):** gerar `INTEGRATION_ENC_KEY` e salvar na Vercel; gravar as credenciais da loja de dev.

### CP-24 — 2026-10-09 — Fila no Postgres e worker (E3.1)
- **Feito:** `src/lib/jobs/queue.ts`: `enqueueJob` (na transação de quem chama; `dedupeKey` repetida é ignorada),
  `claimJobs` (`FOR UPDATE SKIP LOCKED`, prazo de 5 min, cada pega conta uma tentativa), `runJobs` (espera de
  30 s dobrando até 1 h; última tentativa ou tipo desconhecido = FAILED; só quem segura a tarefa a conclui;
  tarefa presa na última tentativa vira FAILED). `POST /api/jobs/run` exige `Authorization: Bearer JOBS_SECRET`
  (mínimo 32 caracteres, comparação em tempo constante; sem segredo, 401 para todos) e fica fora do `proxy`.
  Testes de integração passam a usar `search_path` no schema de teste (SQL cru da fila).
- **Verificado:** 50 unitários (4 novos); 39 de integração (8 novos: dedupe, transação desfeita, dois workers sem
  pegar a mesma tarefa, agendada para depois, nova tentativa com espera, tipo desconhecido, tarefa presa
  retomada sem o worker antigo concluir, presa na última tentativa); typecheck; build.

### CP-23 — 2026-10-09 — E3 detalhada
- **Decidido:** D-DEVSTORE (staging numa loja de desenvolvimento), D-CRON (agendamento pelo pg_cron do Supabase),
  D-SHOPAPP (app novo do Creator Club, token cifrado), D-HIST (desde o primeiro cupom de creator).
- **Verificado no Shopify (D-TAX):** loja Botanika Brasil com `taxesIncluded = false`, `taxShipping = false`, BRL,
  fuso `America/Sao_Paulo`. A base da comissão (`currentSubtotalPriceSet`) não tem imposto a descontar.
- **Feito:** E3 quebrada em E3.1–E3.7.

### CP-22 — 2026-10-09 — E2 concluída (MFA adiado)
- **Decidido:** D-MFA (adiado; veio da auditoria feita por IA, não da equipe nem do plano).
- **Verificado no staging:** migração `creator_invites` aplicada pelo deploy (5 migrações; `CreatorInvite` com RLS;
  nenhuma tabela sem RLS).
- **E2 fechada:** login (E2.1), papéis (E2.2), super admins (E2.3), convite da equipe (E2.4), convite de creator
  (E2.5); MFA adiado (E2.6).

### CP-21 — 2026-10-09 — Convite de creator (E2.5)
- **Feito:** migração `creator_invites` (tabela `CreatorInvite`, RLS, trava `CreatorInvite_accepted_has_user`);
  `src/lib/team/creator-invites.ts` (criar com permissão `creators.edit` numa das marcas da creator; aceitar uma vez,
  e-mail da sessão = e-mail da conta, liga `CreatorAccount.userId`; auditoria); `/convite/[token]` passa a resolver
  convite de equipe ou de creator.
- **Verificado:** 46 unitários; 31 de integração (4 novos: Gestão convida e a creator aceita uma vez com o login
  ligado às participações; quem não edita creators da marca não convida; e-mail diferente e convite vencido não
  ligam a conta; trava no banco); migração × schema sem divergência; build.
- **Fica para a E4:** botão "Convidar" na ficha e confirmação dos e-mails reais das creators.

### CP-20 — 2026-10-09 — Convite da equipe no ar (E2.4 concluída)
- **Configurado (pelo responsável):** `SUPABASE_SECRET_KEY` na Vercel (Production e Preview, Secret).
- **Verificado no staging:** migração `staff_invites` aplicada pelo deploy (tabela com RLS; nenhuma tabela sem RLS).
  `/conta` mostra "Super admin (todas as marcas)" e o link da equipe; convite gerado em `/admin/equipe` para
  `pgustavo723@gmail.com`, aceito em janela anônima, login criado e papel concedido; auditoria com `invite.create` e
  `invite.accept`. `pgustavo723@gmail.com` fica como super admin de reserva (D-ADMIN).
- **Não testado ao vivo:** remover da equipe e tirar papel (cobertos pelos testes de integração).

### CP-19 — 2026-10-09 — Convite e remoção da equipe no código (E2.4, parte 1)
- **Decidido:** D-INVITE-LINK (link pelo WhatsApp até haver remetente). Em aberto: D-INVITE-TTL (7 dias em uso).
- **Feito:** migração `staff_invites` (tabela `StaffInvite`, RLS, travas `StaffInvite_global_only_super_admin` e
  `StaffInvite_accepted_has_user`); `src/lib/team/` (token com só o hash no banco; criar, aceitar uma única vez,
  cancelar convite; tirar papel; desativar pessoa; tudo com auditoria); `/admin/equipe`, `/convite/[token]`,
  link "Equipe e convites" em `/conta` para super admins; `src/lib/supabase/admin.ts` (chave secreta, só servidor).
- **Verificado:** 46 unitários (2 novos); 27 de integração (5 novos: convite aceito uma vez e com papel na marca;
  e-mail errado, vencido e cancelado recusados; só super admin convida; trava de convite global no banco; tirar
  papel e remover pessoa com auditoria, sem tirar o próprio super admin); migração × schema sem divergência; build.

### CP-18 — 2026-10-09 — Super admins Pedro e Ana (E2.3)
- **Decidido:** D-ADJUST (ajuste manual de saldo só SUPER_ADMIN; cada ajuste com motivo e autor). E-mail de login
  da Ana confirmado: `contato@anamedeiros.com`.
- **Feito:** `scripts/grant-super-admin.mjs` ("email:Nome", usa `DIRECT_URL`/`DATABASE_URL`); `/conta` mostra os
  papéis de quem entrou ou "acesso ainda não liberado".
- **No staging:** usuários do Auth criados no painel pelo responsável (Pedro às 17:42, Ana às 17:59, confirmados);
  SUPER_ADMIN global concedido aos dois com o mesmo SQL do script (pelo conector do Supabase, já que este ambiente
  não alcança o banco), 1 registro de auditoria cada.
- **Verificado:** 44 unitários; 22 de integração (3 novos: concede e audita, rodar de novo não duplica, e-mail sem
  usuário no Auth falha sem gravar); typecheck; build.

### CP-17 — 2026-10-09 — Papéis e checagem central (E2.2)
- **Decidido:** D-ADMIN (Pedro e Ana super admins), D-LOGIN (e-mail e senha), D-ROLES (tabela de permissões).
  Em aberto: D-ADJUST (Pagamento pode ajustar saldo? por ora só super admin, marcado no código) e D-HUNTERSRC (L2).
- **Feito:** `src/lib/auth/permissions.ts` (matriz, `brandsWith`, `can`; negar por padrão; papel global só vale para
  SUPER_ADMIN), `src/lib/auth/actor.ts` (`loadActor`, `staffBrandFilter`), `src/lib/auth/current.ts` (Actor da sessão).
- **Verificado:** 44 unitários (7 novos: matriz exata por papel, escopo por marca, negar por padrão); 19 de
  integração (3 novos: cada papel vê só as creators das marcas permitidas, usuário desativado/inexistente sem
  acesso, creator recebe só as próprias participações); typecheck.

### CP-16 — 2026-10-09 — Login no ar (E2.1 concluída)
- **Configurado (pelo responsável):** na Vercel, `NEXT_PUBLIC_SUPABASE_URL` e `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY`
  (Production e Preview). No Supabase Auth: cadastro aberto desligado, senha mínima 10, Site URL
  `https://creatorclub-six.vercel.app`, links de retorno `https://creatorclub-six.vercel.app/**` e
  `https://*-gestaoalliance.vercel.app/**` (prévias do time). Primeiro usuário criado no painel (sem e-mail).
- **Verificado:** login em `https://creatorclub-six.vercel.app/entrar` leva a `/conta` mostrando o e-mail; no banco,
  1 usuário confirmado com login às 17:42 UTC.
- **Design:** cor oficial da Botanika `#323C91` lida do tema da loja (D-BRANDCOLOR); VermeFree pendente.
- **Pendente:** e-mails do Auth (nova senha, convites) dependem de D-SMTP.

### CP-15 — 2026-10-09 — Direção de design registrada
- **Feito:** `docs/design/DESIGN.md` com a linha visual (*liquid glass*, monocromático, cor de destaque por marca,
  dashboard com sidebar recolhível) e as 3 referências de código recebidas em `docs/design/referencias/`.
  Só referência: não muda a fila. `CLAUDE.md` passa a exigir perguntar antes de executar qualquer dúvida e a ler
  o `DESIGN.md` antes de construir telas.
- **Em aberto:** D-BRANDCOLOR (cores oficiais; o app antigo tinha Botanika verde e VermeFree azul, o contrário do
  que foi dito).

### CP-14 — 2026-10-09 — Login com Supabase Auth no código (E2.1, parte 1)
- **Feito:** `@supabase/ssr` 0.12.7 e `@supabase/supabase-js` 2.117.2 (versões exatas); `src/proxy.ts` renova a
  sessão sem decidir acesso; `/entrar` (e-mail e senha, mensagem única que não revela se a conta existe),
  `/entrar/esqueci`, `/entrar/nova-senha`, `/auth/callback` (troca o código do e-mail por sessão), `/conta` com
  "Sair". Regras puras em `src/lib/auth/rules.ts`: senha mínima 10, e-mail normalizado e `safeNextPath`
  (depois de entrar, só caminhos internos: bloqueia `//site`, `/\site`, `https://...`).
- **Verificado:** 37 unitários (4 novos), typecheck, build; app local: `/entrar` 200, `/conta` sem sessão vai para
  `/entrar?next=/conta`, `/auth/callback` com `next=//evil.com` e sem código vai para `/entrar?erro=link`.
  Este ambiente não alcança o Supabase, então o login de verdade é testado no staging.

### CP-13 — 2026-10-09 — E2 detalhada
- **Feito:** E2 quebrada em E2.1–E2.6 a partir da seção "Login, papéis e segurança" do plano. Decisões novas em
  aberto: D-ADMIN (e-mail do primeiro super admin), D-SMTP (remetente dos e-mails de convite e senha), D-LOGIN.
- **Verificado:** deploy da `main` aplicou sozinho a migração `db_hardening` no staging (3 migrações, nenhuma
  tabela sem RLS, `search_path` da função fixo).

### CP-12 — 2026-10-09 — Staging com banco migrado (E1.4)
- **Causa do travamento (CP-11):** a `DIRECT_URL` salva na Vercel estava com a porta **6543** (transaction
  pooler); `prisma migrate deploy` trava nesse pooler. Corrigida para 5432 e feito redeploy.
- **Verificado no Supabase (projeto `Creator Club`):** `_prisma_migrations` com `core` e `rls_lockdown` aplicadas
  em 2026-10-09 16:59 UTC, sem rollback; 21 tabelas em `public`, **todas com RLS**.
- **Verificador de segurança do Supabase:** "RLS sem políticas" (21) é o esperado (D-RLS); `rls_auto_enable` é
  função do próprio Supabase (gatilho de evento, não chamável pela API); `forbid_update_delete` sem `search_path`
  fixo → corrigido na migração `db_hardening`; `btree_gist` no `public` → risco aceito (mover exige ser dono dos
  tipos da extensão, o papel `postgres` não é; testado localmente, a migração falharia).
- **Feito no código:** `vercel-build` recusa `DIRECT_URL` na porta 6543 com mensagem clara; migração
  `db_hardening`.
- **Verificado no app publicado:** `/api/ready` responde `{"ok":true,"db":"ok"}`; funções (`/`, `/api/health`,
  `/api/ready`) na região `gru1`; domínio de produção `creatorclub-six.vercel.app`. **E1.4 concluída.**
- **Verificado localmente:** 33 unitários; 16 de integração em banco comum e em banco com schema `extensions`
  (como o Supabase); migração × schema sem divergência; typecheck.

### CP-11 — 2026-10-09 — Primeiro deploy do staging travou na migração (E1.4)
- **Aconteceu:** com `DATABASE_URL` e `DIRECT_URL` na Vercel, o deploy da `main` (`4548e29`) conectou no banco
  pelo session pooler (senha ok: a primeira consulta da Prisma aparece no Postgres) e parou logo depois, sem erro,
  por mais de 5 minutos. Nenhuma tabela criada. Build cancelado.
- **Feito:** a migração no build ganha limite de 3 minutos (falha clara em vez de travar a fila do Hobby) e
  registro passo a passo do schema engine (`DEBUG=prisma:schemaEngine*`) para achar onde para.
- **Verificado:** caminho de produção do script testado localmente (migra, registra os passos, build ok).
- **Próximo:** novo deploy da `main` e leitura do registro.

### CP-10 — 2026-10-09 — Staging preparado no código (E1.4, parte 1)
- **Feito:** D-INFRA decidida (staging no Free, pago antes da E9). `vercel.json` com região `gru1`;
  `scripts/vercel-build.mjs` aplica migrações só no deploy de produção, com `DIRECT_URL`; migração
  `rls_lockdown` liga RLS em todas as tabelas (a Data API do Supabase não enxerga nada); `GET /api/ready`
  responde se o app alcança o banco (503 sem detalhes se não).
- **Verificado:** 33 unitários; 16 de integração contra Postgres 16 (o de RLS falha sem a migração nova e passa
  com ela); migração × schema sem divergência; typecheck; build. Caminho de produção do script testado localmente:
  aplica as 2 migrações, 21 tabelas com RLS, build ok; sem as variáveis, falha com mensagem clara.
- **Falta (E1.4, parte 2):** variáveis de banco na Vercel (o conector não enxerga o projeto) e primeiro deploy.

### CP-09 — 2026-10-09 — Backup do app antigo (fecha a pendência da E0.1)
- **Feito:** registrado que o `creator-hub` não tem backup (página Database → Backups vazia, plano Free),
  conforme conferido pelo responsável. Recomendado guardar um dump privado, fora do repositório.
- **Verificado:** CI verde na `main` após o merge do CP-08 (run 37950378777, commit `f66b809`).

### CP-08 — 2026-10-09 — Projeto Vercel do Creator Club
- **Feito:** registrado que o repositório está ligado ao projeto Vercel `creatorclub` (time GestaoAlliance).
  O duplicado `creatorclub-ksmg`, criado na mesma ligação, foi apagado pelo responsável no painel.
- **Verificado:** CI verde na `main` após o merge do CP-06/CP-07 (run 37949525868, commit `f87c36d`).
  A exclusão do `-ksmg` não pôde ser conferida daqui: o conector da Vercel não enxerga esses projetos.

### CP-07 — 2026-10-09 — Inventário do app antigo (E0.1)
- **Feito:** tabelas, colunas, contagens, creators por status, marcas e migrações do `creator-hub` registradas
  em `docs/CONTEXTO.md`. Leitura feita por consultas `select` rodadas no SQL Editor por quem tem acesso;
  nada foi alterado e nenhuma conta da Botanika foi conectada.
- **Principais achados:** 52 creators, todas `APPROVED` com cupom, cadastradas em lote (21–30/07); só 1 aceitou
  termo e só 1 tem login. **Nenhum saque** registrado no app. Duas lojas (Botanika e VermeFree) sem
  `read_all_orders`. Dinheiro em `double precision`.
- **Segurança:** um achado sobre o app antigo foi passado ao responsável e fica fora deste repositório, que é
  público (D-PUBLIC).
- **Pendente:** confirmar se há backup do `creator-hub`.

### CP-06 — 2026-10-09 — Separação das contas e fonte do inventário (D-ACCT, D-E0SRC)
- **Feito:** D-ACCT complementada (só o Claude fica na Botanika; todas as ferramentas na Gestão Alliance).
  D-E0SRC: E0.1 usa exportação do `creator-hub`, sem conectar a conta da Botanika. E0.1 marcada como
  bloqueada até a exportação chegar.
- **Verificado:** CI verde na `main` após o merge do CP-05 (run 37947443371, commit `6db46e8`).

### CP-05 — 2026-10-09 — Migração para as contas da Gestão Alliance (D-ACCT)
- **Feito:** histórico completo da `main` de `Botanika-HUb/botanika-creator-club` (7 commits, até `ad79a40`)
  enviado sem reescrita para `GestaoAlliance/creatorclub`. D-ACCT decidida (contas da Gestão Alliance);
  endereço novo no `CLAUDE.md` e aqui; contas conferidas registradas em `docs/CONTEXTO.md`.
- **Verificado (só leitura):** GitHub conectado como `GestaoAlliance`. Supabase: organização "Creator Club"
  (Free) com o projeto `Creator Club` (sa-east-1, schema `public` vazio). Vercel: time "GestaoAlliance" com só
  `alliance-os`. Nada foi criado nem alterado. CI no repositório novo: run 37946319707 (commit `ad79a40`),
  primeira execução, **verde**.
- **Pendente:** D-INFRA (Free ou pago) antes da E1.4; acesso de leitura à organização Supabase "Botanika" para o E0.1.

### CP-04 — 2026-10-09 — CI no GitHub Actions (E1.3)
- **Feito:** `.github/workflows/ci.yml` em todo push na `main` e em PR: `npm ci` (gera cliente Prisma),
  typecheck, testes unitários, testes de integração com Postgres 16 de serviço, checagem de divergência
  migração × schema (`prisma migrate diff --exit-code`) e build. Actions fixadas por hash de commit (v5, Node 24).
- **Verificado:** YAML válido; passo de divergência testado localmente (sai 0 sem divergência, 2 com divergência).
  Primeira execução no GitHub (run 37942062366, commit `30daa74`): **verde em todos os passos**, ~1 min.
  O log do Postgres do runner mostra cada trava disparando nos testes (somente inserção, sinal por tipo,
  FK por marca, saque aberto único, sobreposição de vigência, papéis).

### CP-03 — 2026-10-09 — Schema do banco (E1.2)
- **Feito:** Prisma 7.10.0 + `@prisma/adapter-pg`; schema com 20 tabelas do núcleo e migração `core`.
  Travas em SQL: taxas e descontos em faixa válida; vigência de taxa e de dona de cupom sem sobreposição
  (`EXCLUDE` com `btree_gist`); extrato e auditoria só de inserção (gatilho); sinal do lançamento coerente
  com o tipo; crédito/estorno exige pedido; um saque em aberto por creator (índice parcial); só SUPER_ADMIN
  global; FKs compostas `(id, brandId)` impedem misturar marcas; tudo com `Restrict`.
- **Verificado:** 13 testes de integração contra Postgres 16 real, cada um exigindo o nome exato da trava;
  32 unitários; typecheck; build. Migração aplicada em banco vazio sem divergência com o schema.
  Schemas de teste apagados ao fim (0 restantes).
- **Decisões técnicas:** D-INTCENTS e D-COUPONOWNER (ver `docs/DECISIONS.md`). Cliente Prisma gerado fora do Git.
- **Fora do escopo, de propósito:** convite de creator (`CreatorInvite`) entra na E2; contrato/envio/pipeline no L2.

### CP-02 — 2026-10-09 — Esqueleto do app (E1.1)
- **Feito:** Next.js 16.3.8 + React 19.3.0 + Tailwind 4 junto do núcleo de domínio; layout em pt-BR,
  página "Em construção", `GET /api/health` (liveness), cabeçalhos de segurança, alias `@/` em app e testes.
- **Verificado:** 32 testes; `npm run typecheck` e `npm run build` passando a partir de clone limpo
  (sem `.next/`); app subiu com `next start`: `/api/health` 200 com JSON, `/` 200, `X-Frame-Options: DENY`,
  sem `X-Powered-By`.
- **Decisão técnica:** `next-env.d.ts` fora do Git; `typecheck` roda `next typegen` antes do `tsc`
  (sem isso o typecheck quebra em clone limpo, ex.: CI).

### CP-01 — 2026-10-09 — Núcleo de domínio
- **Feito:** regras de dinheiro em `src/domain` (centavos/bps, cupom novo só letras ≤8, taxa com vigência,
  atribuição first_creator_code_v1, comissão incremental idempotente por versão do pedido, saldo com
  retenção/reserva sem corte em zero, regras de saque 10–15 em São Paulo).
- **Verificado:** 31 testes passando; typecheck limpo.
- **Commit:** `d46660a`.
- **Pendências registradas:** D-HOLD usa 0 dias até decisão.

## Como retomar em um chat novo

Cole isto no início do chat:

> Projeto Creator Club v2, repositório `GestaoAlliance/creatorclub`.
> Leia `CLAUDE.md`, `docs/PROGRESS.md` e `docs/DECISIONS.md` antes de qualquer coisa.
> Faça só a "Próxima tarefa" de `docs/PROGRESS.md`, uma por vez, e atualize o arquivo ao terminar.

import { randomBytes, randomUUID } from "node:crypto";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { loadActor } from "@/lib/auth/actor";
import {
  AUTENTIQUE_CHECK_JOB,
  awaitingContract,
  checkContracts,
  confirmOnboarding,
  confirmSignedOutside,
  CONTRACT_LINK_JOB,
  CONTRACT_SEND_JOB,
  enqueueDueContractChecks,
  remindUnsignedContracts,
  runCreatorContractJob,
  sendContractLink,
  sendCreatorContract,
  setContractLock,
  undoApproval,
} from "@/lib/autentique/applications";
import type { Fetcher } from "@/lib/autentique/client";
import { connectAutentique } from "@/lib/autentique/credentials";
import { publishContract } from "@/lib/contracts/sign";
import type { WhatsAppMessage } from "@/lib/notifications/whatsapp";
import { actionQueue } from "@/lib/actions/queue";
import { approveApplication, listApplications, receiveApplication } from "@/lib/onboarding/applications";
import { listCreators } from "@/lib/creators/profile";
import { CompanyOwnerError, setCompanyOwner } from "@/lib/creators/company-owner";
import type { ShopifyClient } from "@/lib/shopify/client";
import { expectDbError, letters, seedBrand, testClient } from "./fixtures";


const prisma = testClient();
const encKey = randomBytes(32);
const PREV_KEY = process.env.INTEGRATION_ENC_KEY;
beforeAll(() => {
  // A conexão guardada usa a chave de criptografia do ambiente; no teste, uma chave só do teste.
  process.env.INTEGRATION_ENC_KEY = encKey.toString("base64");
});
afterAll(async () => {
  process.env.INTEGRATION_ENC_KEY = PREV_KEY;
  await prisma.$disconnect();
});

/** Shopify falsa: nunca toca a loja real (D-REALSTORE). `fail` faz a próxima criação de cupom falhar. */
const shopCalls: unknown[] = [];
let shopFails = 0;
const shop = async () =>
  ({
    shop: "x",
    graphql: async (_q: string, v: unknown) => {
      if (shopFails > 0) {
        shopFails--;
        throw new Error("Shopify fora do ar");
      }
      shopCalls.push(v);
      return { discountCodeBasicCreate: { codeDiscountNode: { id: `gid://x/${randomUUID()}` }, userErrors: [] } };
    },
  }) as unknown as ShopifyClient;
/** Autentique falso: guarda o que foi enviado/cancelado e responde a situação que o teste mandar. */
function fakeAutentique() {
  const state: { sent: FormData[]; deleted: string[]; status: "none" | "signed" | "rejected"; noLink?: boolean; links: number } = { sent: [], deleted: [], status: "none", links: 0 };
  const fetcher: Fetcher = async (_url, init) => {
    const reply = (data: unknown) => ({ ok: true, status: 200, text: async () => JSON.stringify({ data }) });
    if (init.body instanceof FormData) {
      state.sent.push(init.body);
      const id = `doc-${state.sent.length}-${randomUUID()}`;
      // O Autentique de verdade manda o signatário de e-mail sem link (state.noLink): o sistema pede o link à parte.
      return reply({ createDocument: { id, signatures: [{ public_id: "dono", action: null, link: null }, { public_id: "s1", action: { name: "SIGN" }, link: state.noLink ? null : { short_link: `https://assina.ae/${id}` } }] } });
    }
    const q = JSON.parse(init.body as string) as { query: string; variables: { id?: string } };
    if (q.query.includes("me {")) return reply({ me: { id: "u", name: "Marca", email: "contratos@marca.com" } });
    if (q.query.includes("deleteDocument")) return (state.deleted.push(q.variables.id!), reply({ deleteDocument: true }));
    if (q.query.includes("createLinkToSignature")) return (state.links++, reply({ createLinkToSignature: { short_link: `https://assina.ae/link-${state.links}` } }));
    const signed = state.status === "signed" ? { created_at: "2026-10-29 18:00:00" } : null;
    const rejected = state.status === "rejected" ? { created_at: "2026-10-29 18:00:00", reason: "CPF errado" } : null;
    return reply({ document: { id: q.variables.id, files: { signed: null }, signatures: [{ public_id: "s1", email: "x@y.com", action: { name: "SIGN" }, link: null, signed, rejected }] } });
  };
  return { state, fetcher };
}

const BODY = "Contrato de teste. CONTRATADA: {{CONTRATADA}}. Cupom {{CUPOM}} com {{DESCONTO}}; comissão {{COMISSAO}}; mínimo {{MINIMO}}.\nKit:\n{{KIT}}\nPrazo {{MESES}}. {{DATA}}. ".padEnd(260, "x");

async function setup() {
  const { brand } = await seedBrand(prisma);
  await prisma.brand.update({ where: { id: brand.id }, data: { defaultCommissionBps: 1500, defaultDiscountBps: 1000, whatsappInstance: "botanika" } });
  const mk = async (role: "SUPER_ADMIN" | "GESTAO" | "HUNTER") => {
    const id = randomUUID();
    await prisma.user.create({ data: { id, email: `${id}@x.com`, name: role, roleGrants: { create: { role, brandId: role === "SUPER_ADMIN" ? null : brand.id } } } });
    return (await loadActor(prisma, id))!;
  };
  const sa = await mk("SUPER_ADMIN");
  const gestao = await mk("GESTAO");
  // D-CONTRACTFLOW: os 2 modelos da Influencer (aqui só o de pessoa física; o de empresa falta).
  for (const kind of ["INFLUENCER_PF"]) {
    await publishContract(prisma, sa, { brandId: brand.id, kind, title: `Contrato ${kind}`, body: `${kind}. ${BODY}` });
  }
  await prisma.contractTemplate.create({ data: { brandId: brand.id, key: "influencer-2026-01", name: "Influencer antigo", months: 3, documentKind: "INFLUENCER" } });
  const template = await prisma.contractTemplate.create({
    data: { brandId: brand.id, key: "influencer-2026-10", name: "Influencer 2026-10", releaseMinCents: 50_000, months: 6, kitTiers: [{ fromCents: 100_000, products: 1 }], documentKind: "INFLUENCER" },
  });
  const aut = fakeAutentique();
  await connectAutentique(prisma, sa, { brandId: brand.id, token: "t".repeat(40), sandbox: true }, aut.fetcher, encKey);
  return { brand, sa, gestao, template, aut, mk };
}

async function apply(slug: string, extra: Record<string, string> = {}) {
  return receiveApplication(prisma, {
    brandSlug: slug,
    source: "site_form",
    externalKey: randomUUID(),
    submittedAt: new Date(),
    consentAt: new Date(),
    answers: {
      "Seu nome completo:": "Maria da Silva",
      "EMAIL:": `maria${letters(5)}@exemplo.com`,
      "Seu whatsapp com DDD:": "(11) 98888-7777",
      "CPF: ": "529.982.247-25",
      "Vai receber como:": "Pessoa física (CPF)",
      "ENDEREÇO PARA ENTREGA DOS PRODUTOS": "Rua das Flores, 100, Centro, São Paulo/SP",
      "SUGESTÃO DE NOME DE CUPOM:": `MARIA${letters(4)}`,
      ...extra,
    },
  });
}

describe("contrato pelo Autentique depois da aprovação (D-CONTRACTFLOW, banco real)", () => {
  it("aprovar: creator esperando, cupom só reservado; contrato do modelo escolhido; portal travado; assinou: cupom, kit de 2 e mensagem", async () => {
    const s = await setup();
    const app = await apply(s.brand.slug);
    expect(await prisma.creatorApplication.findUniqueOrThrow({ where: { id: app.id } })).toMatchObject({ payoutAnswer: "Pessoa física (CPF)" });
    const code = letters(6);
    shopCalls.length = 0;
    const r = await approveApplication(
      prisma, s.gestao,
      { applicationId: app.id, couponCode: code, category: "INFLUENCER", rateBps: 1500, discountBps: 1000, receivesAsIndividual: true, welcomeWithVideos: true },
      shop,
    );
    expect(r.awaitingContract).toBe(true);
    expect(shopCalls).toHaveLength(0); // nada na Shopify antes da assinatura
    const creator = await prisma.creator.findUniqueOrThrow({ where: { id: r.creatorId }, include: { couponAssignments: true, kitGrants: true } });
    expect(creator).toMatchObject({ contractSigned: false, pendingCouponCode: code.toUpperCase(), pendingDiscountBps: 1000, contractTemplateId: s.template.id, welcomeVideos: 3, goalStartAt: null });
    expect(creator.awaitingContractAt).not.toBeNull();
    expect(creator.couponAssignments).toHaveLength(0);
    expect(creator.kitGrants).toHaveLength(0);
    expect(await prisma.job.count({ where: { type: CONTRACT_SEND_JOB, dedupeKey: `contract-creator:${r.creatorId}` } })).toBe(1);
    expect(await awaitingContract(prisma, r.creatorId)).toMatchObject({ signed: false, status: null });

    // Outra candidata não pega o cupom reservado.
    const other = await apply(s.brand.slug);
    await expect(approveApplication(prisma, s.gestao, { applicationId: other.id, couponCode: code, category: "INFLUENCER", rateBps: 1500, discountBps: 1000 }, shop)).rejects.toThrow(/reservado/);

    await runCreatorContractJob(prisma, r.creatorId, { fetcher: s.aut.fetcher, encKey });
    const req = await prisma.contractRequest.findFirstOrThrow({ where: { creatorId: r.creatorId } });
    expect(req).toMatchObject({ status: "SENT", applicationId: app.id, pendingCouponCode: code.toUpperCase(), rateBps: 1500 });
    expect(req.body.startsWith("INFLUENCER_PF.")).toBe(true); // modelo pessoa física
    expect(req.body).toContain(`Cupom ${code.toUpperCase()} com 10%; comissão 15%`);
    expect(await prisma.job.count({ where: { type: CONTRACT_LINK_JOB, dedupeKey: `contract-link:${req.id}` } })).toBe(1);
    await runCreatorContractJob(prisma, r.creatorId, { fetcher: s.aut.fetcher, encKey }); // a fila repetiu: não manda outro
    expect(s.aut.state.sent).toHaveLength(1);
    expect(await awaitingContract(prisma, r.creatorId)).toMatchObject({ signed: false, status: "SENT", signLink: req.signLink });

    const sent: WhatsAppMessage[] = [];
    expect(await sendContractLink(prisma, async (m) => void sent.push(m), req.id)).toBe(true);
    expect(sent[0]).toMatchObject({ instance: "botanika", phone: "5511988887777", kind: "CONTRACT_LINK" });

    // D-WAITSIGN: antes de assinar, fica em "Esperando assinatura" (fora de Aprovadas e da lista de Creators).
    const row = (await listApplications(prisma, s.gestao, "WAITING")).rows.find((x) => x.id === app.id)!;
    expect(row).toMatchObject({ awaitingContract: { signed: false }, contract: { status: "SENT" } });
    expect((await listApplications(prisma, s.gestao, "APPROVED")).rows.some((x) => x.id === app.id)).toBe(false);
    expect((await listCreators(prisma, s.gestao, s.brand.id)).some((c) => c.id === r.creatorId)).toBe(false);

    // D-ONBOARDFIRST: o onboarding só vem depois da assinatura.
    await expect(confirmOnboarding(prisma, s.gestao, r.creatorId, { clientFor: shop, origin: null })).rejects.toThrow(/ainda não assinou/);

    // Assinou: contrato vale; a plataforma espera o onboarding (nada na Shopify).
    await enqueueDueContractChecks(prisma);
    expect(await prisma.job.count({ where: { type: AUTENTIQUE_CHECK_JOB, brandId: s.brand.id } })).toBeGreaterThanOrEqual(1);
    s.aut.state.status = "signed";
    expect(await checkContracts(prisma, s.brand.id, { fetcher: s.aut.fetcher, encKey, clientFor: shop, origin: "https://x.test" })).toMatchObject({ signed: 1, activated: 0, errors: 0 });
    expect(await prisma.creator.findUniqueOrThrow({ where: { id: r.creatorId } })).toMatchObject({ contractSigned: true, pendingCouponCode: code.toUpperCase() });
    expect(await awaitingContract(prisma, r.creatorId)).toEqual({ onboarding: true, signed: true, status: "SIGNED", signLink: null, email: null });
    expect(await checkContracts(prisma, s.brand.id, { fetcher: s.aut.fetcher, encKey, clientFor: shop, origin: "https://x.test" })).toMatchObject({ activated: 0 });
    expect(shopCalls).toHaveLength(0);
    expect((await listApplications(prisma, s.gestao, "WAITING")).rows.find((x) => x.id === app.id)).toMatchObject({ awaitingContract: { signed: true, onboarding: true } });

    // Onboarding feito, mas a Shopify falhou: fica marcado e dá para tentar de novo (a conferência também tenta).
    shopFails = 1;
    expect(await confirmOnboarding(prisma, s.gestao, r.creatorId, { clientFor: shop, origin: null })).toMatchObject({ activated: false });
    expect(await prisma.creator.findUniqueOrThrow({ where: { id: r.creatorId } })).toMatchObject({ awaitingOnboardingAt: null, onboardedById: s.gestao.userId, pendingCouponCode: code.toUpperCase() });
    expect(await awaitingContract(prisma, r.creatorId)).toMatchObject({ onboarding: false, signed: true });
    expect(await checkContracts(prisma, s.brand.id, { fetcher: s.aut.fetcher, encKey, clientFor: shop, origin: "https://x.test" })).toMatchObject({ activated: 1 });
    const active = await prisma.creator.findUniqueOrThrow({ where: { id: r.creatorId }, include: { couponAssignments: { include: { coupon: true } }, kitGrants: true, notifications: true } });
    expect(active).toMatchObject({ awaitingContractAt: null, pendingCouponCode: null, pendingDiscountBps: null });
    expect((await listApplications(prisma, s.gestao, "APPROVED")).rows.some((x) => x.id === app.id)).toBe(true);
    expect((await listApplications(prisma, s.gestao, "WAITING")).rows.some((x) => x.id === app.id)).toBe(false);
    expect((await listCreators(prisma, s.gestao, s.brand.id)).some((c) => c.id === r.creatorId)).toBe(true);
    expect(active.goalStartAt).not.toBeNull();
    expect(active.contractStart).not.toBeNull();
    expect(active.couponAssignments[0]!.coupon).toMatchObject({ code: code.toUpperCase(), discountBps: 1000 });
    expect(active.kitGrants).toEqual([expect.objectContaining({ kind: "WELCOME", products: 2 })]);
    const welcome = active.notifications.find((n) => n.kind === "PARTNERSHIP_ACTIVE")!;
    expect(welcome.title).toBe(`Sua parceria com a ${s.brand.name} está ativa!`);
    expect(welcome.body).toContain(`*2. Seu cupom exclusivo:* ${code.toUpperCase()}`);
    expect(welcome.body).toContain("2 produtos");
    expect(await awaitingContract(prisma, r.creatorId)).toBeNull();
    expect(shopCalls).toHaveLength(1);
  });

  it("modelo que falta fica escrito para a Gestão; reenviar cancela o anterior; recusa no Autentique fica registrada", async () => {
    const s = await setup();
    const app = await apply(s.brand.slug, { "Vai receber como:": "Empresa (CNPJ)", "CNPJ: ": "11.222.333/0001-81" });
    const r = await approveApplication(prisma, s.gestao, { applicationId: app.id, couponCode: letters(6), category: "INFLUENCER", rateBps: 1500, discountBps: 1000, receivesAsIndividual: false, welcomeWithVideos: false }, shop);
    await runCreatorContractJob(prisma, r.creatorId, { fetcher: s.aut.fetcher, encKey });
    expect((await prisma.creatorApplication.findUniqueOrThrow({ where: { id: app.id } })).contractError).toMatch(/Influencer · empresa \(CNPJ\)"/);
    expect(await prisma.contractRequest.count({ where: { creatorId: r.creatorId } })).toBe(0);

    await publishContract(prisma, s.sa, { brandId: s.brand.id, kind: "INFLUENCER_PJ", title: "Contrato PJ", body: `INFLUENCER_PJ. ${BODY}` });
    const hunter = await s.mk("HUNTER");
    await expect(sendCreatorContract(prisma, hunter, r.creatorId, { fetcher: s.aut.fetcher, encKey })).rejects.toThrow(/Sem permissão/);
    const first = await sendCreatorContract(prisma, s.gestao, r.creatorId, { fetcher: s.aut.fetcher, encKey });
    expect((await prisma.contractRequest.findUniqueOrThrow({ where: { id: first!.requestId } })).body).toContain("11.222.333/0001-81");
    expect((await prisma.creatorApplication.findUniqueOrThrow({ where: { id: app.id } })).contractError).toBeNull();
    const second = await sendCreatorContract(prisma, s.gestao, r.creatorId, { fetcher: s.aut.fetcher, encKey });
    expect(await prisma.contractRequest.findUniqueOrThrow({ where: { id: first!.requestId } })).toMatchObject({ status: "CANCELLED" });
    expect(s.aut.state.deleted).toHaveLength(1);

    s.aut.state.status = "rejected";
    expect(await checkContracts(prisma, s.brand.id, { fetcher: s.aut.fetcher, encKey, clientFor: shop })).toMatchObject({ rejected: 1 });
    expect(await prisma.contractRequest.findUniqueOrThrow({ where: { id: second!.requestId } })).toMatchObject({ status: "REJECTED", rejectReason: "CPF errado" });
    expect(await awaitingContract(prisma, r.creatorId)).toMatchObject({ status: "REJECTED" });
  });

  it("travas: contrato de candidata ou creator; um em aberto por candidata; comissão válida; cupom reservado", async () => {
    const s = await setup();
    const app = await apply(s.brand.slug);
    const doc = await prisma.contractDocument.findFirstOrThrow({ where: { brandId: s.brand.id } });
    const base = { brandId: s.brand.id, contractDocumentId: doc.id, contractTemplateId: s.template.id, signerName: "M", signerEmail: "m@x.com", body: "b", bodySha256: "h", createdById: "t" };
    await expectDbError(prisma.contractRequest.create({ data: { ...base, externalId: randomUUID() } }), /ContractRequest_target/);
    await expectDbError(prisma.contractRequest.create({ data: { ...base, applicationId: app.id, externalId: randomUUID(), rateBps: 10_001 } }), /ContractRequest_rate_bps/);
    await prisma.contractRequest.create({ data: { ...base, applicationId: app.id, externalId: randomUUID() } });
    await expectDbError(prisma.contractRequest.create({ data: { ...base, applicationId: app.id, externalId: randomUUID() } }), /ContractRequest_one_open_per_application/);
    const { creator } = await seedBrand(prisma);
    await expectDbError(prisma.creator.update({ where: { id: creator.id }, data: { pendingCouponCode: "ABC" } }), /Creator_pending_coupon/);
    await expectDbError(prisma.creator.update({ where: { id: creator.id }, data: { pendingCouponCode: "abc", pendingDiscountBps: 500 } }), /Creator_pending_coupon/);
  });

  it("sem o modelo PF/PJ vale o texto do tipo; quem espera sem contrato enviado é tentado de novo a cada hora", async () => {
    const s = await setup();
    await publishContract(prisma, s.sa, { brandId: s.brand.id, kind: "INFLUENCER", title: "Contrato Influencer", body: `INFLUENCER. ${BODY}` });
    const app = await apply(s.brand.slug, { "Vai receber como:": "Empresa (CNPJ)", "CNPJ: ": "11.222.333/0001-81" });
    const r = await approveApplication(prisma, s.gestao, { applicationId: app.id, couponCode: letters(6), category: "INFLUENCER", rateBps: 1500, discountBps: 1000, receivesAsIndividual: false }, shop);
    const now = new Date("2026-11-03T15:10:00Z");
    await enqueueDueContractChecks(prisma, now);
    const hour = Math.floor(now.getTime() / 3_600_000);
    expect(await prisma.job.count({ where: { type: CONTRACT_SEND_JOB, dedupeKey: `contract-creator:${r.creatorId}:${hour}` } })).toBe(1);
    await runCreatorContractJob(prisma, r.creatorId, { fetcher: s.aut.fetcher, encKey });
    const req = await prisma.contractRequest.findFirstOrThrow({ where: { creatorId: r.creatorId } });
    expect(req.body.startsWith("INFLUENCER.")).toBe(true); // texto do tipo, sem o modelo de empresa publicado
    // Com contrato enviado, não entra mais na nova tentativa.
    await enqueueDueContractChecks(prisma, new Date(now.getTime() + 3_600_000));
    expect(await prisma.job.count({ where: { type: CONTRACT_SEND_JOB, dedupeKey: `contract-creator:${r.creatorId}:${hour + 1}` } })).toBe(0);
  });

  it("D-UNDOAPPROVAL: desfazer de quem não assinou cancela o contrato, libera o cupom, desliga e volta para Recusadas", async () => {
    const s = await setup();
    const app = await apply(s.brand.slug);
    const code = letters(6);
    const r = await approveApplication(prisma, s.gestao, { applicationId: app.id, couponCode: code, category: "INFLUENCER", rateBps: 1500, discountBps: 1000, receivesAsIndividual: true }, shop);
    const sent = await sendCreatorContract(prisma, s.gestao, r.creatorId, { fetcher: s.aut.fetcher, encKey });
    const hunter = await s.mk("HUNTER");
    await expect(undoApproval(prisma, hunter, r.creatorId, "não assinou", { fetcher: s.aut.fetcher, encKey })).rejects.toThrow(/Sem permissão/);
    await expect(undoApproval(prisma, s.gestao, r.creatorId, "  ", { fetcher: s.aut.fetcher, encKey })).rejects.toThrow(/motivo/);

    expect(await undoApproval(prisma, s.gestao, r.creatorId, "não assinou em 10 dias", { fetcher: s.aut.fetcher, encKey })).toMatchObject({ cancelled: 1 });
    expect(await prisma.contractRequest.findUniqueOrThrow({ where: { id: sent!.requestId } })).toMatchObject({ status: "CANCELLED" });
    expect(s.aut.state.deleted).toHaveLength(1);
    expect(await prisma.creator.findUniqueOrThrow({ where: { id: r.creatorId } })).toMatchObject({ status: "DEACTIVATED", awaitingContractAt: null, pendingCouponCode: null, pendingDiscountBps: null });
    expect(await prisma.creatorApplication.findUniqueOrThrow({ where: { id: app.id } })).toMatchObject({ status: "REJECTED", creatorId: null, decisionNote: "não assinou em 10 dias" });
    // O cupom reservado fica livre para outra aprovação.
    const other = await apply(s.brand.slug);
    await expect(approveApplication(prisma, s.gestao, { applicationId: other.id, couponCode: code, category: "INFLUENCER", rateBps: 1500, discountBps: 1000, receivesAsIndividual: true }, shop)).resolves.toMatchObject({ awaitingContract: true });
    await expect(undoApproval(prisma, s.gestao, r.creatorId, "de novo", { fetcher: s.aut.fetcher, encKey })).rejects.toThrow(/ainda não assinou/);
  });

  it("D-CONTRACTREMIND: lembrete no WhatsApp no dia 3 e no dia 7 (uma vez cada, no horário); no dia 7 entra em Ações", async () => {
    const s = await setup();
    const app = await apply(s.brand.slug);
    const r = await approveApplication(prisma, s.gestao, { applicationId: app.id, couponCode: letters(6), category: "INFLUENCER", rateBps: 1500, discountBps: 1000, receivesAsIndividual: true }, shop);
    const sentAt = new Date("2026-11-02T15:00:00Z");
    const sent = await sendCreatorContract(prisma, s.gestao, r.creatorId, { fetcher: s.aut.fetcher, encKey, now: sentAt });
    await prisma.contractRequest.update({ where: { id: sent!.requestId }, data: { sentAt } });
    const msgs: WhatsAppMessage[] = [];
    // Outros testes deixam contratos no mesmo banco: conta só os deste.
    const sender = async (m: WhatsAppMessage) => void (m.notificationId.startsWith(sent!.requestId) && msgs.push(m));
    const mine = async (iso: string) => {
      const before = msgs.length;
      await remindUnsignedContracts(prisma, sender, at(iso));
      return msgs.length - before;
    };
    const at = (iso: string) => new Date(iso);

    expect(await mine("2026-11-04T15:00:00Z")).toBe(0); // dia 2
    expect(await mine("2026-11-05T23:30:00Z")).toBe(0); // 20h30: fora do horário
    expect(await mine("2026-11-06T13:00:00Z")).toBe(1); // dia 3+
    expect(await mine("2026-11-06T14:00:00Z")).toBe(0);
    expect(msgs[0]).toMatchObject({ kind: "CONTRACT_REMINDER", notificationId: `${sent!.requestId}:3`, phone: "5511988887777" });
    expect(msgs[0]!.text).toContain("https://assina.ae/");
    expect((await actionQueue(prisma, s.brand.id, at("2026-11-06T14:00:00Z"))).some((t) => t.kind === "UNSIGNED")).toBe(false);

    expect(await mine("2026-11-09T16:00:00Z")).toBe(1); // dia 7
    expect(await mine("2026-11-10T16:00:00Z")).toBe(0);
    expect(msgs.map((m) => m.notificationId)).toEqual([`${sent!.requestId}:3`, `${sent!.requestId}:7`]);
    const tasks = await actionQueue(prisma, s.brand.id, at("2026-11-09T17:00:00Z"));
    expect(tasks.find((t) => t.kind === "UNSIGNED")).toMatchObject({ creatorId: r.creatorId, owner: "GESTAO", detail: expect.stringMatching(/há 7 dias/) });

    // Assinou: sai de Ações.
    await prisma.creator.update({ where: { id: r.creatorId }, data: { contractSigned: true } });
    expect((await actionQueue(prisma, s.brand.id, at("2026-11-09T17:00:00Z"))).some((t) => t.kind === "UNSIGNED")).toBe(false);
  });

  it("D-CONTRACTSWITCH: trava desligada marca o contrato de quem espera (o onboarding continua); aprovar sem trava espera o \"Contrato assinado\"; Gestão da marca ou super admin", async () => {
    const s = await setup();
    const deps = { fetcher: s.aut.fetcher, encKey, clientFor: shop, origin: null };
    const app = await apply(s.brand.slug);
    const r = await approveApplication(prisma, s.gestao, { applicationId: app.id, couponCode: letters(6), category: "INFLUENCER", rateBps: 1500, discountBps: 1000, receivesAsIndividual: true }, shop);
    const sent = await sendCreatorContract(prisma, s.gestao, r.creatorId, deps);
    await expect(setContractLock(prisma, await s.mk("HUNTER"), s.brand.id, false, deps)).rejects.toThrow(/Sem permissão/);

    // A Gestão da marca também pode (pedido do responsável: a Fátima, na Revita).
    shopCalls.length = 0;
    expect(await setContractLock(prisma, s.gestao, s.brand.id, false, deps)).toEqual({ released: 0, waitingOnboarding: 1, failed: [] });
    expect(shopCalls).toHaveLength(0); // D-ONBOARDFIRST: a plataforma só libera no "Onboarding feito"
    expect(await prisma.contractRequest.findUniqueOrThrow({ where: { id: sent!.requestId } })).toMatchObject({ status: "CANCELLED" });
    expect(await prisma.creator.findUniqueOrThrow({ where: { id: r.creatorId } })).toMatchObject({ contractSigned: true });
    expect(await awaitingContract(prisma, r.creatorId)).toMatchObject({ onboarding: true, signed: true });
    expect(await confirmOnboarding(prisma, s.gestao, r.creatorId, deps)).toEqual({ activated: true });
    expect(shopCalls).toHaveLength(1); // cupom criado na Shopify
    const released = await prisma.creator.findUniqueOrThrow({ where: { id: r.creatorId }, include: { couponAssignments: true } });
    expect(released).toMatchObject({ awaitingContractAt: null, awaitingOnboardingAt: null, contractSigned: true, pendingCouponCode: null });
    expect(released.couponAssignments).toHaveLength(1);
    await expect(confirmOnboarding(prisma, s.gestao, r.creatorId, deps)).rejects.toThrow(/já foi marcado/);

    // Aprovar com a trava desligada: nenhum contrato sai sozinho; a equipe marca "Contrato assinado" e depois o onboarding.
    const other = await apply(s.brand.slug);
    expect((await listApplications(prisma, s.gestao)).rows.find((x) => x.id === other.id)?.autentique).toBe(false);
    shopCalls.length = 0;
    const r2 = await approveApplication(prisma, s.gestao, { applicationId: other.id, couponCode: letters(6), category: "INFLUENCER", rateBps: 1500, discountBps: 1000, receivesAsIndividual: true, contractTemplateId: s.template.id }, shop);
    expect(await prisma.job.count({ where: { type: CONTRACT_SEND_JOB, dedupeKey: `contract-creator:${r2.creatorId}` } })).toBe(0);
    expect(await confirmSignedOutside(prisma, s.gestao, r2.creatorId, deps)).toEqual({ activated: false, onboarding: true });
    expect(shopCalls).toHaveLength(0);
    expect(await confirmOnboarding(prisma, s.gestao, r2.creatorId, deps)).toEqual({ activated: true });
    expect(shopCalls).toHaveLength(1);

    // Ligar de novo: aprovar volta a mandar o contrato sozinho.
    await setContractLock(prisma, s.sa, s.brand.id, true, deps);
    const third = await apply(s.brand.slug);
    const r3 = await approveApplication(prisma, s.gestao, { applicationId: third.id, couponCode: letters(6), category: "INFLUENCER", rateBps: 1500, discountBps: 1000, receivesAsIndividual: true }, shop);
    expect(r3.awaitingContract).toBe(true);
    expect(await prisma.job.count({ where: { type: CONTRACT_SEND_JOB, dedupeKey: `contract-creator:${r3.creatorId}` } })).toBe(1);
    expect(await prisma.auditLog.count({ where: { entityId: s.brand.id, action: "brand.contract_lock" } })).toBe(2);
  });

  it("D-WELCOMECHOICE: contrato no modelo do envio inicial e 1º pedido já com os produtos da opção", async () => {
    const s = await setup();
    const deps = { fetcher: s.aut.fetcher, encKey, clientFor: shop, origin: null };
    await publishContract(prisma, s.sa, { brandId: s.brand.id, kind: "INFLUENCER_PF_2", title: "Kit", body: `INFLUENCER_PF_2. {{RAZAO_SOCIAL}} ${BODY}` });
    const [serum, gel] = await Promise.all(["Sérum", "Gel em Creme"].map((title) => prisma.product.create({ data: { brandId: s.brand.id, shopifyId: `gid://shopify/Product/${randomUUID()}`, title, active: true } })));
    await prisma.brand.update({ where: { id: s.brand.id }, data: { welcomeOneIds: [serum!.id], welcomeTwoIds: [serum!.id, gel!.id] } });
    const app = await apply(s.brand.slug, { "Envio inicial:": "2 produtos + 3 vídeos para a marca: Sérum e Gel em Creme" });
    expect((await listApplications(prisma, s.gestao)).rows.find((x) => x.id === app.id)?.welcomeAnswer).toContain("2 produtos");
    const r = await approveApplication(prisma, s.gestao, { applicationId: app.id, couponCode: letters(6), category: "INFLUENCER", rateBps: 1500, discountBps: 1000, receivesAsIndividual: true, welcomeWithVideos: true }, shop);
    await runCreatorContractJob(prisma, r.creatorId, deps);
    const req = await prisma.contractRequest.findFirstOrThrow({ where: { creatorId: r.creatorId } });
    expect(req.body.startsWith("INFLUENCER_PF_2. Maria da Silva")).toBe(true);
    s.aut.state.status = "signed";
    await checkContracts(prisma, s.brand.id, { ...deps, creatorId: r.creatorId });
    await confirmOnboarding(prisma, s.gestao, r.creatorId, deps); // D-ONBOARDFIRST
    expect(await prisma.kitGrant.findFirstOrThrow({ where: { creatorId: r.creatorId, kind: "WELCOME" } })).toMatchObject({ products: 2, presetProductIds: [serum!.id, gel!.id] });
  });

  it("link de assinatura: pedido ao Autentique quando o envio vem só por e-mail; contrato antigo sem link ganha o link e o WhatsApp", async () => {
    const s = await setup();
    s.aut.state.noLink = true;
    const deps = { fetcher: s.aut.fetcher, encKey };
    const app = await apply(s.brand.slug);
    const r = await approveApplication(prisma, s.gestao, { applicationId: app.id, couponCode: letters(6), category: "INFLUENCER", rateBps: 1500, discountBps: 1000, receivesAsIndividual: true }, shop);
    const sent = await sendCreatorContract(prisma, s.gestao, r.creatorId, deps);
    expect(await prisma.contractRequest.findUniqueOrThrow({ where: { id: sent!.requestId } })).toMatchObject({ signLink: "https://assina.ae/link-1" });

    // Contrato que saiu antes da correção, sem link: a conferência pede o link e agenda o WhatsApp.
    await prisma.contractRequest.update({ where: { id: sent!.requestId }, data: { signLink: null } });
    await prisma.job.deleteMany({ where: { type: CONTRACT_LINK_JOB, dedupeKey: `contract-link:${sent!.requestId}` } });
    await checkContracts(prisma, s.brand.id, { ...deps, creatorId: r.creatorId });
    expect(await prisma.contractRequest.findUniqueOrThrow({ where: { id: sent!.requestId } })).toMatchObject({ signLink: "https://assina.ae/link-2" });
    expect(await prisma.job.count({ where: { type: CONTRACT_LINK_JOB, dedupeKey: `contract-link:${sent!.requestId}` } })).toBe(1);
    await checkContracts(prisma, s.brand.id, { ...deps, creatorId: r.creatorId });
    expect(s.aut.state.links).toBe(2); // com link, não pede de novo
  });
});

describe("quem assina pela empresa (D-COSIGNER, banco real)", () => {
  it("contrato vai para a creator e para a sócia; o link é o da creator; libera só com a assinatura da creator", async () => {
    const s = await setup();
    await prisma.brand.update({ where: { id: s.brand.id }, data: { contractSignerName: "Sócia da Marca", contractSignerEmail: "socia@empresa.test" } });
    const app = await apply(s.brand.slug);
    const r = await approveApplication(prisma, s.gestao, { applicationId: app.id, couponCode: letters(6), category: "INFLUENCER", rateBps: 1500, discountBps: 1000, receivesAsIndividual: true }, shop);
    const creatorEmail = (await prisma.creator.findUniqueOrThrow({ where: { id: r.creatorId }, include: { account: true } })).account.email.toLowerCase();
    // O Autentique devolve a sócia primeiro, com link: o link gravado precisa ser o da creator.
    let socia: "none" | "signed" = "none";
    let creator: "none" | "signed" = "none";
    const sentSigners: { email: string }[][] = [];
    const fetcher: Fetcher = async (url, init) => {
      const reply = (data: unknown) => ({ ok: true, status: 200, text: async () => JSON.stringify({ data }) });
      if (init.body instanceof FormData) {
        sentSigners.push(JSON.parse(String(init.body.get("operations"))).variables.signers);
        return reply({ createDocument: { id: `doc-${randomUUID()}`, signatures: [{ public_id: "dono", action: null, link: null }, { public_id: "s2", email: "socia@empresa.test", action: { name: "SIGN" }, link: { short_link: "https://assina.ae/socia" } }, { public_id: "s1", email: creatorEmail, action: { name: "SIGN" }, link: { short_link: "https://assina.ae/creator" } }] } });
      }
      const q = JSON.parse(init.body as string) as { query: string; variables: { id?: string } };
      if (q.query.includes("document(")) {
        const at = (v: string) => (v === "signed" ? { created_at: "2026-12-10 18:00:00" } : null);
        return reply({ document: { id: q.variables.id, files: { signed: null }, signatures: [{ public_id: "s2", email: "socia@empresa.test", action: { name: "SIGN" }, link: null, signed: at(socia), rejected: null }, { public_id: "s1", email: creatorEmail, action: { name: "SIGN" }, link: null, signed: at(creator), rejected: null }] } });
      }
      return s.aut.fetcher(url, init);
    };
    await runCreatorContractJob(prisma, r.creatorId, { fetcher, encKey });
    expect(sentSigners[0]!.map((x) => x.email)).toEqual([creatorEmail, "socia@empresa.test"]);
    const req = await prisma.contractRequest.findFirstOrThrow({ where: { creatorId: r.creatorId } });
    expect(req.signLink).toBe("https://assina.ae/creator");

    // Só a sócia assinou: continua esperando a creator.
    socia = "signed";
    expect(await checkContracts(prisma, s.brand.id, { fetcher, encKey, clientFor: shop, origin: "https://x.test" })).toMatchObject({ signed: 0 });
    // A creator assinou: libera, mesmo se a sócia ainda não tivesse assinado.
    socia = "none";
    creator = "signed";
    expect(await checkContracts(prisma, s.brand.id, { fetcher, encKey, clientFor: shop, origin: "https://x.test" })).toMatchObject({ signed: 1 });
    expect(await prisma.creator.findUniqueOrThrow({ where: { id: r.creatorId } })).toMatchObject({ contractSigned: true });
  });

  it("o banco exige nome e e-mail juntos, e-mail em minúsculas", async () => {
    const { brand } = await seedBrand(prisma);
    await expectDbError(prisma.brand.update({ where: { id: brand.id }, data: { contractSignerName: "Fulana de Tal" } }), /Brand_contract_signer_pair/);
    await expectDbError(prisma.brand.update({ where: { id: brand.id }, data: { contractSignerName: "Fulana de Tal", contractSignerEmail: "A@B.com" } }), /Brand_contract_signer_pair/);
  });
});

describe("CNPJ de outra pessoa: duas assinaturas (D-COMPANYOWNER, banco real)", () => {
  it("equipe informa a dona do CNPJ; contrato próprio vai para as duas; ativa só com as duas; recusa da dona conta", async () => {
    const s = await setup();
    await publishContract(prisma, s.sa, { brandId: s.brand.id, kind: "INFLUENCER_PJ", title: "Contrato PJ", body: `INFLUENCER_PJ. ${BODY}` });
    const app = await apply(s.brand.slug, { "Vai receber como:": "Empresa (CNPJ)", "CNPJ: ": "11.222.333/0001-81" });
    const r = await approveApplication(prisma, s.gestao, { applicationId: app.id, couponCode: letters(6), category: "INFLUENCER", rateBps: 1500, discountBps: 1000, receivesAsIndividual: false, welcomeWithVideos: false }, shop);
    await runCreatorContractJob(prisma, r.creatorId, { fetcher: s.aut.fetcher, encKey });
    await prisma.contractRequest.updateMany({ where: { creatorId: r.creatorId }, data: { status: "CANCELLED" } });

    // Validações: CPF e e-mail da própria creator não valem; Hunter não mexe.
    const hunter = await s.mk("HUNTER");
    const owner = { name: "Ana Pereira Souza", cpf: "111.444.777-35", email: "Ana.Dona@Empresa.test" };
    await expect(setCompanyOwner(prisma, hunter, r.creatorId, owner)).rejects.toThrow(/Sem permissão/);
    await expect(setCompanyOwner(prisma, s.gestao, r.creatorId, { ...owner, cpf: "529.982.247-25" })).rejects.toThrow(CompanyOwnerError);
    await setCompanyOwner(prisma, s.gestao, r.creatorId, owner);
    const acc = (await prisma.creator.findUniqueOrThrow({ where: { id: r.creatorId }, include: { account: true } })).account;
    expect(acc).toMatchObject({ companyOwnerName: "Ana Pereira Souza", companyOwnerCpf: "11144477735", companyOwnerEmail: "ana.dona@empresa.test" });
    expect(await prisma.auditLog.count({ where: { action: "creator.company_owner", entityId: acc.id } })).toBe(1);

    // Sem o texto de CNPJ de outra pessoa publicado: não cai no PJ comum.
    await expect(sendCreatorContract(prisma, s.gestao, r.creatorId, { fetcher: s.aut.fetcher, encKey })).rejects.toThrow(/CNPJ de outra pessoa/);
    await publishContract(prisma, s.sa, { brandId: s.brand.id, kind: "INFLUENCER_PJ_TERCEIRO", title: "Contrato PJ terceiro", body: `TERCEIRO {{REPRESENTANTE}} {{REPRESENTANTE_CPF}}. ${BODY}` });

    const creatorEmail = acc.email.toLowerCase();
    const st: Record<string, "none" | "signed" | "rejected"> = { creator: "none", dona: "none" };
    const sentSigners: { email: string }[][] = [];
    const fetcher: Fetcher = async (url, init) => {
      const reply = (data: unknown) => ({ ok: true, status: 200, text: async () => JSON.stringify({ data }) });
      if (init.body instanceof FormData) {
        sentSigners.push(JSON.parse(String(init.body.get("operations"))).variables.signers);
        return reply({ createDocument: { id: `doc-${randomUUID()}`, signatures: [{ public_id: "dono", action: null, link: null }, { public_id: "s1", email: creatorEmail, action: { name: "SIGN" }, link: { short_link: "https://assina.ae/creator" } }, { public_id: "s2", email: "ana.dona@empresa.test", action: { name: "SIGN" }, link: { short_link: "https://assina.ae/dona" } }] } });
      }
      const q = JSON.parse(init.body as string) as { query: string; variables: { id?: string } };
      if (q.query.includes("document(")) {
        const sig = (v: string) => ({ signed: v === "signed" ? { created_at: "2026-12-15 18:00:00" } : null, rejected: v === "rejected" ? { created_at: "2026-12-15 18:00:00", reason: "Não sou sócia" } : null });
        return reply({ document: { id: q.variables.id, files: { signed: null }, signatures: [{ public_id: "s1", email: creatorEmail, action: { name: "SIGN" }, link: null, ...sig(st.creator!) }, { public_id: "s2", email: "ana.dona@empresa.test", action: { name: "SIGN" }, link: null, ...sig(st.dona!) }] } });
      }
      return s.aut.fetcher(url, init);
    };
    const sent = await sendCreatorContract(prisma, s.gestao, r.creatorId, { fetcher, encKey });
    expect(sentSigners[0]!.map((x) => x.email)).toEqual([creatorEmail, "ana.dona@empresa.test"]);
    const req = await prisma.contractRequest.findUniqueOrThrow({ where: { id: sent!.requestId } });
    expect(req).toMatchObject({ ownerSignerEmail: "ana.dona@empresa.test", signLink: "https://assina.ae/creator" });
    expect(req.body).toContain("TERCEIRO Ana Pereira Souza 111.444.777-35");

    // Só a creator assinou: espera a dona.
    st.creator = "signed";
    expect(await checkContracts(prisma, s.brand.id, { fetcher, encKey, clientFor: shop, origin: "https://x.test" })).toMatchObject({ signed: 0 });
    expect(await prisma.creator.findUniqueOrThrow({ where: { id: r.creatorId } })).toMatchObject({ contractSigned: false });
    // A dona recusou: o contrato fica recusado, com o motivo dela.
    st.dona = "rejected";
    expect(await checkContracts(prisma, s.brand.id, { fetcher, encKey, clientFor: shop, origin: "https://x.test" })).toMatchObject({ rejected: 1 });
    expect((await prisma.contractRequest.findUniqueOrThrow({ where: { id: req.id } })).rejectReason).toMatch(/Dona do CNPJ recusou: Não sou sócia/);

    // Reenviado: as duas assinaram, libera.
    st.creator = "none";
    st.dona = "none";
    const again = await sendCreatorContract(prisma, s.gestao, r.creatorId, { fetcher, encKey });
    st.creator = "signed";
    st.dona = "signed";
    expect(await checkContracts(prisma, s.brand.id, { fetcher, encKey, clientFor: shop, origin: "https://x.test" })).toMatchObject({ signed: 1 });
    expect(await prisma.contractRequest.findUniqueOrThrow({ where: { id: again!.requestId } })).toMatchObject({ status: "SIGNED" });
    expect(await prisma.creator.findUniqueOrThrow({ where: { id: r.creatorId } })).toMatchObject({ contractSigned: true });
  });

  it("o banco exige os três dados juntos, CPF com 11 dígitos e e-mail em minúsculas", async () => {
    const { creator } = await seedBrand(prisma);
    const where = { id: creator.accountId };
    await expectDbError(prisma.creatorAccount.update({ where, data: { companyOwnerName: "Ana" } }), /CreatorAccount_company_owner_all/);
    await expectDbError(prisma.creatorAccount.update({ where, data: { companyOwnerName: "Ana", companyOwnerCpf: "123", companyOwnerEmail: "a@b.com" } }), /CreatorAccount_company_owner_all/);
    await expectDbError(prisma.creatorAccount.update({ where, data: { companyOwnerName: "Ana", companyOwnerCpf: "11144477735", companyOwnerEmail: "A@b.com" } }), /CreatorAccount_company_owner_all/);
    await expectDbError(prisma.contractDocument.create({ data: { brandId: creator.brandId, kind: "OUTRO", version: 1, title: "t", body: "b", createdById: "x" } }), /ContractDocument_valid/);
  });
});

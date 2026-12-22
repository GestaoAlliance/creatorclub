import { confirmOnboarding, confirmSignedOutside } from "@/lib/autentique/applications";
import { randomUUID } from "node:crypto";
import { afterAll, describe, expect, it } from "vitest";
import { loadActor } from "@/lib/auth/actor";
import { approveApplication, listApplications, receiveApplication, rejectApplication, reopenApplication } from "@/lib/onboarding/applications";
import { COUPON_CREATE_MUTATION } from "@/lib/coupons/create";
import type { ShopifyClient } from "@/lib/shopify/client";
import { expectDbError, letters, seedBrand, testClient } from "./fixtures";

const prisma = testClient();
afterAll(() => prisma.$disconnect());

/** Shopify falso: nunca toca a loja real (D-REALSTORE). Grava as chamadas e responde o que o teste mandar. */
function fakeShopify(reply: () => unknown = () => ({ discountCodeBasicCreate: { codeDiscountNode: { id: "gid://shopify/DiscountCodeNode/9" }, userErrors: [] } })) {
  const calls: { query: string; variables: unknown }[] = [];
  const client = { shop: "x", graphql: async (query: string, variables: unknown) => (calls.push({ query, variables }), reply()) } as unknown as ShopifyClient;
  return { clientFor: async () => client, calls };
}
const shop = fakeShopify();

async function userWith(role: "GESTAO" | "PAGAMENTO" | "ENVIO", brandId: string) {
  const id = randomUUID();
  await prisma.user.create({ data: { id, email: `${id}@x.com`, name: role, roleGrants: { create: { role, brandId } } } });
  return (await loadActor(prisma, id))!;
}

const answers = (email: string, extra: object = {}) => ({
  "Seu nome completo:": "Maria da Silva",
  "Sou:": "Influencer",
  "EMAIL:": email,
  "SUGESTÃO DE NOME DE CUPOM:": "maria",
  "CPF:": "529.982.247-25",
  "PIX PARA PAGAMENTO (pix da conta CNPJ)": "maria@pix.com",
  ...extra,
});

async function received(slug: string, email = `${randomUUID()}@exemplo.com`) {
  return receiveApplication(prisma, { brandSlug: slug, source: "hunter_form", externalKey: randomUUID(), submittedAt: new Date(), answers: answers(email) });
}

describe("candidatas do formulário Hunter (banco real)", () => {
  it("D-MULTIBRAND: a Gestão de uma marca aprova quem já é creator de outra marca, com a mesma conta e tudo separado", async () => {
    const a = await seedBrand(prisma);
    const b = await seedBrand(prisma);
    const other = await prisma.creatorAccount.findFirstOrThrow({ where: { creators: { some: { id: b.creator.id } } }, select: { id: true, email: true } });
    const app = await received(a.brand.slug);
    const gestaoA = await userWith("GESTAO", a.brand.id);
    const r = await approveApplication(prisma, gestaoA, { applicationId: app.id, couponCode: letters(6), category: "INFLUENCER", rateBps: 1500, discountBps: 500, email: other.email }, shop.clientFor);
    const created = await prisma.creator.findUniqueOrThrow({ where: { id: r.creatorId }, select: { accountId: true, brandId: true } });
    expect(created).toEqual({ accountId: other.id, brandId: a.brand.id });
    expect(await prisma.creator.count({ where: { accountId: other.id } })).toBe(2); // uma por marca
  });

  it("D-SELFAPPROVE: quem é da equipe não aprova a própria inscrição (teste); outra pessoa da Gestão aprova", async () => {
    const { brand } = await seedBrand(prisma);
    const app = await received(brand.slug);
    const me = await userWith("GESTAO", brand.id);
    await prisma.user.update({ where: { id: me.userId }, data: { name: "Maria Silva" } });
    const input = { applicationId: app.id, couponCode: letters(6), category: "INFLUENCER" as const, rateBps: 1500, discountBps: 500 };
    await expect(approveApplication(prisma, me, input, shop.clientFor)).rejects.toThrow(/seu nome: parece um teste/);
    expect(await prisma.creatorApplication.findUniqueOrThrow({ where: { id: app.id }, select: { status: true } })).toEqual({ status: "NEW" });
    const other = await userWith("GESTAO", brand.id);
    await expect(approveApplication(prisma, other, input, shop.clientFor)).resolves.toMatchObject({ awaitingContract: true });
  });

  it("recebe a resposta uma vez só; Gestão aprova: creator, cupom, dona, taxa confirmadas e saque liberado", async () => {
    const { brand } = await seedBrand(prisma);
    const key = randomUUID();
    const email = `${randomUUID()}@exemplo.com`;
    const input = { brandSlug: brand.slug, source: "hunter_form", externalKey: key, submittedAt: new Date(), answers: answers(email) };
    const first = await receiveApplication(prisma, input);
    expect(first.created).toBe(true);
    expect(await receiveApplication(prisma, input)).toEqual({ id: first.id, created: false });

    const gestao = await userWith("GESTAO", brand.id);
    const list = await listApplications(prisma, gestao);
    expect(list.rows.find((r) => r.id === first.id)).toMatchObject({ couponProposal: "MARIA", categoryProposal: "INFLUENCER", cpf: "529.982.247-25", canDecide: true });

    const code = letters(6);
    const before = shop.calls.length;
    const r = await approveApplication(prisma, gestao, { applicationId: first.id, couponCode: code, category: "INFLUENCER", rateBps: 1500, discountBps: 500 }, shop.clientFor);
    // D-CONTRACTLOCK: aprovar trava (cupom só reservado, nada na Shopify); "Contrato assinado" ativa a parceria.
    expect(r.awaitingContract).toBe(true);
    expect(shop.calls.length).toBe(before);
    expect(await prisma.creator.findUniqueOrThrow({ where: { id: r.creatorId } })).toMatchObject({ pendingCouponCode: code, contractSigned: false });
    // D-ONBOARDFIRST: contrato → onboarding → plataforma.
    await expect(confirmOnboarding(prisma, gestao, r.creatorId)).rejects.toThrow(/ainda não assinou/);
    expect(await confirmSignedOutside(prisma, gestao, r.creatorId, { clientFor: shop.clientFor, origin: null })).toEqual({ activated: false, onboarding: true });
    expect(shop.calls.length).toBe(before);
    expect(await confirmOnboarding(prisma, gestao, r.creatorId, { clientFor: shop.clientFor, origin: null })).toEqual({ activated: true });
    const creator = await prisma.creator.findUniqueOrThrow({
      where: { id: r.creatorId },
      include: { account: true, couponAssignments: { include: { coupon: true } }, commissionPolicies: true },
    });
    expect(creator).toMatchObject({ status: "ACTIVE", categories: ["INFLUENCER"], source: "hunter_form", account: { email, cpf: "52998224725", pixKey: "maria@pix.com" } });
    expect(creator.withdrawalsUnlockedAt).not.toBeNull();
    expect(creator.receivesAsIndividual).toBe(true); // sem CNPJ no formulário: creator CPF
    expect(creator.reviewedAt).not.toBeNull();
    expect(creator.couponAssignments[0]).toMatchObject({ coupon: { code, kind: "CREATOR", discountBps: 500, shopifyId: "gid://shopify/DiscountCodeNode/9" } });
    // F3: o cupom foi criado na Shopify (falsa), combinável e com o desconto escolhido.
    expect(shop.calls.at(-1)).toMatchObject({
      query: COUPON_CREATE_MUTATION,
      variables: { input: { code, customerGets: { value: { percentage: 0.05 } }, combinesWith: { orderDiscounts: true, productDiscounts: true, shippingDiscounts: true } } },
    });
    expect(creator.couponAssignments[0]!.confirmedAt).not.toBeNull();
    expect(creator.commissionPolicies[0]).toMatchObject({ rateBps: 1500 });
    expect(creator.commissionPolicies[0]!.confirmedAt).not.toBeNull();
    await expect(approveApplication(prisma, gestao, { applicationId: first.id, couponCode: letters(6), category: "INFLUENCER", rateBps: 1500, discountBps: 500 }, shop.clientFor)).rejects.toThrow(/já foi decidida/);
    expect(await prisma.auditLog.count({ where: { action: "application.approved", entityId: first.id } })).toBe(1);
  });

  it("D-CONTRACTLOCK: aprovar trava (sem cupom, sem kit); 'Contrato assinado' vale do dia, cria cupom e kit e manda a mensagem", async () => {
    const { brand } = await seedBrand(prisma);
    const gestao = await userWith("GESTAO", brand.id);
    const template = await prisma.contractTemplate.create({ data: { brandId: brand.id, key: `inf-${letters(4)}`, name: "Influencer", months: 6, welcomeProducts: 3 } });
    const a = await received(brand.slug);
    const base = { applicationId: a.id, couponCode: letters(6), category: "INFLUENCER" as const, rateBps: 1500, discountBps: 500 };
    await expect(approveApplication(prisma, gestao, { ...base, couponCode: "MARIA10" }, shop.clientFor)).rejects.toThrow(/só com letras/);
    const r = await approveApplication(prisma, gestao, { ...base, contractTemplateId: template.id, receivesAsIndividual: false }, shop.clientFor, new Date("2026-10-26T15:00:00Z"));
    expect(await prisma.creator.findUniqueOrThrow({ where: { id: r.creatorId } })).toMatchObject({ contractSigned: false, contractStart: null, contractTemplateId: template.id, receivesAsIndividual: false, pendingCouponCode: base.couponCode });
    expect(await prisma.kitGrant.count({ where: { creatorId: r.creatorId } })).toBe(0);
    expect(await prisma.coupon.count({ where: { brandId: brand.id, code: base.couponCode } })).toBe(0);
    // D-ONBOARDFIRST: o contrato sai na aprovação (marca com Autentique); o onboarding vem depois da assinatura.
    expect(await prisma.job.count({ where: { type: "autentique.creator_contract", dedupeKey: `contract-creator:${r.creatorId}` } })).toBe(1);
    await expect(confirmOnboarding(prisma, gestao, r.creatorId)).rejects.toThrow(/ainda não assinou/);

    await expect(confirmSignedOutside(prisma, await userWith("PAGAMENTO", brand.id), r.creatorId)).rejects.toThrow(/permissão/);
    const now = new Date("2026-10-28T15:00:00Z");
    expect(await confirmSignedOutside(prisma, gestao, r.creatorId, { clientFor: shop.clientFor, origin: null, now })).toEqual({ activated: false, onboarding: true });
    expect(await prisma.kitGrant.count({ where: { creatorId: r.creatorId } })).toBe(0);
    await expect(confirmOnboarding(prisma, await userWith("PAGAMENTO", brand.id), r.creatorId)).rejects.toThrow(/permissão/);
    expect(await confirmOnboarding(prisma, gestao, r.creatorId, { clientFor: shop.clientFor, origin: null, now })).toEqual({ activated: true });
    expect(await prisma.creator.findUniqueOrThrow({ where: { id: r.creatorId } })).toMatchObject({ awaitingOnboardingAt: null, onboardedAt: now, onboardedById: gestao.userId });
    await expect(confirmOnboarding(prisma, gestao, r.creatorId)).rejects.toThrow(/já foi marcado/);
    expect(await prisma.creator.findUniqueOrThrow({ where: { id: r.creatorId } })).toMatchObject({
      contractSigned: true, awaitingContractAt: null, pendingCouponCode: null,
      contractStart: new Date("2026-10-28T00:00:00Z"), contractEnd: new Date("2027-04-28T00:00:00Z"), goalStartAt: new Date("2026-10-28T00:00:00Z"),
    });
    expect(await prisma.kitGrant.findMany({ where: { creatorId: r.creatorId }, select: { kind: true, products: true, month: true } })).toEqual([{ kind: "WELCOME", products: 1, month: "2026-10" }]);
    expect(await prisma.notification.count({ where: { creatorId: r.creatorId, kind: "PARTNERSHIP_ACTIVE" } })).toBe(1);
    expect(await prisma.coupon.count({ where: { brandId: brand.id, code: base.couponCode } })).toBe(1);
    await expect(confirmSignedOutside(prisma, gestao, r.creatorId)).rejects.toThrow(/não está esperando/);
  });

  it("recusa: cupom repetido ou inválido, sem e-mail, já creator; Pagamento vê mas não decide; Envio nem vê; recusar", async () => {
    const { brand } = await seedBrand(prisma);
    const gestao = await userWith("GESTAO", brand.id);
    const a = await received(brand.slug);
    const existing = letters(6);
    await prisma.coupon.create({ data: { brandId: brand.id, code: existing, kind: "PROMO", classifiedAt: new Date(), classifiedById: "x" } });
    await expect(approveApplication(prisma, gestao, { applicationId: a.id, couponCode: existing, category: "INFLUENCER", rateBps: 1500, discountBps: 500 }, shop.clientFor)).rejects.toThrow(/já existe/);
    await expect(approveApplication(prisma, gestao, { applicationId: a.id, couponCode: "AB-12", category: "INFLUENCER", rateBps: 1500, discountBps: 500 }, shop.clientFor)).rejects.toThrow(/só letras/);
    await expect(approveApplication(prisma, gestao, { applicationId: a.id, couponCode: letters(6), category: "INFLUENCER", rateBps: 1500, discountBps: 500, email: "x" }, shop.clientFor)).rejects.toThrow(/e-mail/);

    const pagamento = await userWith("PAGAMENTO", brand.id);
    const seen = (await listApplications(prisma, pagamento)).rows;
    expect(seen.find((r) => r.id === a.id)?.canDecide).toBe(false);
    await expect(approveApplication(prisma, pagamento, { applicationId: a.id, couponCode: letters(6), category: "INFLUENCER", rateBps: 1500, discountBps: 500 }, shop.clientFor)).rejects.toThrow(/permissão/);
    await expect(listApplications(prisma, await userWith("ENVIO", brand.id))).rejects.toThrow(/permissão/);

    await rejectApplication(prisma, gestao, a.id, "perfil fora do nicho");
    await expect(rejectApplication(prisma, gestao, a.id, "")).rejects.toThrow(/já foi decidida/);
    // D-REOPENAPP: recusada por engano volta para Pendentes (só Gestão; só recusada).
    await expect(reopenApplication(prisma, pagamento, a.id)).rejects.toThrow(/permissão/);
    await reopenApplication(prisma, gestao, a.id);
    expect(await prisma.creatorApplication.findUniqueOrThrow({ where: { id: a.id } })).toMatchObject({ status: "NEW", decidedAt: null, decisionNote: null });
    expect(await prisma.auditLog.count({ where: { entityId: a.id, action: "application.reopened" } })).toBe(1);
    await expect(reopenApplication(prisma, gestao, a.id)).rejects.toThrow(/Só uma candidata recusada/);
    await rejectApplication(prisma, gestao, a.id, "perfil fora do nicho");

    // Mesma pessoa (e-mail) em duas respostas: a segunda aprovação é recusada.
    const email = `${randomUUID()}@exemplo.com`;
    const b1 = await received(brand.slug, email);
    const b2 = await received(brand.slug, email);
    await approveApplication(prisma, gestao, { applicationId: b1.id, couponCode: letters(6), category: "INFLUENCER", rateBps: 1500, discountBps: 500 }, shop.clientFor);
    await expect(approveApplication(prisma, gestao, { applicationId: b2.id, couponCode: letters(6), category: "INFLUENCER", rateBps: 1500, discountBps: 500 }, shop.clientFor)).rejects.toThrow(/já é creator/);
  });

  it("F3/D-CONTRACTLOCK: conferências antes de aprovar; Shopify recusando o cupom na ativação não libera e tenta de novo", async () => {
    const { brand } = await seedBrand(prisma);
    const gestao = await userWith("GESTAO", brand.id);
    const a = await received(brand.slug);
    // Desconto fora de 0,01%–50%: recusa sem chamar a Shopify.
    const spy = fakeShopify();
    await expect(approveApplication(prisma, gestao, { applicationId: a.id, couponCode: letters(6), category: "UGC", rateBps: 0, discountBps: 5100 }, spy.clientFor)).rejects.toThrow(/50%/);
    await expect(approveApplication(prisma, gestao, { applicationId: a.id, couponCode: letters(6), category: "UGC", rateBps: 0, discountBps: 0 }, spy.clientFor)).rejects.toThrow(/0,01%/);
    expect(spy.calls).toHaveLength(0);

    const code = letters(6);
    const r = await approveApplication(prisma, gestao, { applicationId: a.id, couponCode: code, category: "UGC", rateBps: 0, discountBps: 1000 }, spy.clientFor);
    expect(spy.calls).toHaveLength(0); // aprovar não vai à Shopify
    expect(await prisma.commissionPolicy.findFirstOrThrow({ where: { creatorId: r.creatorId } })).toMatchObject({ rateBps: 0 });
    // Outra candidata não pega o cupom reservado.
    const b = await received(brand.slug);
    await expect(approveApplication(prisma, gestao, { applicationId: b.id, couponCode: code, category: "UGC", rateBps: 0, discountBps: 1000 }, spy.clientFor)).rejects.toThrow(/reservado/);

    await confirmSignedOutside(prisma, gestao, r.creatorId, { clientFor: spy.clientFor, origin: null });
    const refuses = fakeShopify(() => ({ discountCodeBasicCreate: { codeDiscountNode: null, userErrors: [{ field: ["code"], code: "TAKEN", message: "Code must be unique" }] } }));
    const out = await confirmOnboarding(prisma, gestao, r.creatorId, { clientFor: refuses.clientFor, origin: null });
    expect(out).toMatchObject({ activated: false, error: expect.stringMatching(/já existe na loja/) });
    expect(await prisma.coupon.count({ where: { brandId: brand.id, code } })).toBe(0);
    expect(await prisma.creator.findUniqueOrThrow({ where: { id: r.creatorId } })).toMatchObject({ contractSigned: true, pendingCouponCode: code, awaitingOnboardingAt: null });
    // "Tentar ativar de novo": o onboarding já está marcado, só a ativação roda.
    expect(await confirmOnboarding(prisma, gestao, r.creatorId, { clientFor: spy.clientFor, origin: null })).toEqual({ activated: true });
    expect(spy.calls).toHaveLength(1);
  });

  it("D-ONBOARDFIRST: marca sem Autentique: aprovar espera o contrato; 'Contrato assinado' e depois 'Onboarding feito' ativa (cupom, kit, portal, mensagem)", async () => {
    const { brand } = await seedBrand(prisma);
    await prisma.brand.update({ where: { id: brand.id }, data: { contractLock: false } });
    const gestao = await userWith("GESTAO", brand.id);
    const a = await received(brand.slug);
    const code = letters(6);
    const spy = fakeShopify();
    const r = await approveApplication(prisma, gestao, { applicationId: a.id, couponCode: code, category: "INFLUENCER", rateBps: 1500, discountBps: 500 }, spy.clientFor);
    // Nada na loja, nenhum kit, nenhum contrato automático: espera o contrato com o portal travado.
    expect(spy.calls).toHaveLength(0);
    expect(await prisma.creator.findUniqueOrThrow({ where: { id: r.creatorId } })).toMatchObject({ contractSigned: false, pendingCouponCode: code, onboardedAt: null });
    expect((await prisma.creator.findUniqueOrThrow({ where: { id: r.creatorId } })).awaitingOnboardingAt).not.toBeNull();
    expect(await prisma.kitGrant.count({ where: { creatorId: r.creatorId } })).toBe(0);
    expect(await prisma.job.count({ where: { dedupeKey: `contract-creator:${r.creatorId}` } })).toBe(0);
    const waiting = await listApplications(prisma, gestao, "WAITING");
    expect(waiting.rows.find((x) => x.id === a.id)?.awaitingContract).toEqual({ signed: false, onboarding: true });

    const now = new Date("2026-12-23T15:00:00Z");
    await expect(confirmOnboarding(prisma, gestao, r.creatorId, { clientFor: spy.clientFor, origin: null, now })).rejects.toThrow(/ainda não assinou/);
    expect(await confirmSignedOutside(prisma, gestao, r.creatorId, { clientFor: spy.clientFor, origin: null, now })).toEqual({ activated: false, onboarding: true });
    expect((await listApplications(prisma, gestao, "WAITING")).rows.find((x) => x.id === a.id)?.awaitingContract).toEqual({ signed: true, onboarding: true });
    expect(spy.calls).toHaveLength(0);
    expect(await confirmOnboarding(prisma, gestao, r.creatorId, { clientFor: spy.clientFor, origin: null, now })).toEqual({ activated: true });
    expect(spy.calls).toHaveLength(1);
    expect(await prisma.creator.findUniqueOrThrow({ where: { id: r.creatorId } })).toMatchObject({
      awaitingOnboardingAt: null, awaitingContractAt: null, contractSigned: true, contractStart: new Date("2026-12-23T00:00:00Z"), onboardedAt: now, onboardedById: gestao.userId,
    });
    expect(await prisma.kitGrant.count({ where: { creatorId: r.creatorId, kind: "WELCOME" } })).toBe(1);
    expect(await prisma.coupon.count({ where: { brandId: brand.id, code } })).toBe(1);
    expect(await prisma.notification.count({ where: { creatorId: r.creatorId, kind: "PARTNERSHIP_ACTIVE" } })).toBe(1);
    expect(await prisma.auditLog.count({ where: { action: "creator.onboarded", entityId: r.creatorId } })).toBe(1);
  });

  it("trava do banco: decisão coerente e nome preenchido", async () => {
    const { brand } = await seedBrand(prisma);
    const a = await received(brand.slug);
    // D-ONBOARDFIRST: esperar o onboarding é uma etapa da espera do contrato.
    const c = await prisma.creator.findFirstOrThrow({ where: { brandId: brand.id } });
    await expectDbError(prisma.creator.update({ where: { id: c.id }, data: { awaitingOnboardingAt: new Date(), awaitingContractAt: null } }), /Creator_onboarding_waits_contract/);
    await expectDbError(prisma.creatorApplication.update({ where: { id: a.id }, data: { status: "APPROVED", decidedAt: new Date(), decidedById: "x" } }), /CreatorApplication_decided/);
    await expectDbError(prisma.creatorApplication.update({ where: { id: a.id }, data: { fullName: " " } }), /CreatorApplication_name/);
  });
});

describe("candidatas do formulário de Captação (D-CAPTACAO, banco real)", () => {
  it("guarda views, marcas e collab; mostra as outras respostas; resposta já importada da planilha não duplica", async () => {
    const { brand } = await seedBrand(prisma);
    const at = new Date("2026-09-25T13:45:12.000Z");
    // Linha importada da planilha (chave própria, mesmo segundo e mesmo nome da resposta do formulário).
    const imported = await prisma.creatorApplication.create({
      data: { brandId: brand.id, source: "captacao_form", externalKey: "planilha:1", submittedAt: at, fullName: "Maria da Silva", raw: {}, note: "Planilha: Em contato" },
    });
    const extra = {
      "Tenho interesse em representar:": "Botanika e VermeFree",
      "Quantos visualizações tem seus stories? ": "900",
      "Estamos selecionando alguns parceiros para fazermos Colabs com o perfil do instagram da Botanika e da VermeFree para divulgar": "Sim",
      "Por que você acredita que faz sentido divulgar as marcas para a sua audiência?": "Uso os produtos",
    };
    // Nome com acento em outra codificação (NFD) e espaço a mais: ainda é a mesma resposta.
    const nfd = { ...answers("m@x.com", extra), "Seu nome completo:": " Maria  da Silva".normalize("NFD") };
    const again = await receiveApplication(prisma, { brandSlug: brand.slug, source: "captacao_form", externalKey: randomUUID(), submittedAt: new Date(at.getTime() + 400), answers: nfd });
    expect(again).toEqual({ id: imported.id, created: false });

    const fresh = await receiveApplication(prisma, { brandSlug: brand.slug, source: "captacao_form", externalKey: randomUUID(), submittedAt: new Date(), answers: answers("n@x.com", extra) });
    expect(fresh.created).toBe(true);
    const gestao = await userWith("GESTAO", brand.id);
    const rows = (await listApplications(prisma, gestao)).rows;
    expect(rows.find((r) => r.id === fresh.id)).toMatchObject({
      source: "captacao_form",
      storiesViews: "900",
      collabInterest: "Sim",
      brands: ["Botanika", "VermeFree"],
      extras: [{ question: "Por que você acredita que faz sentido divulgar as marcas para a sua audiência?", answer: "Uso os produtos" }],
    });
    expect(rows.find((r) => r.id === imported.id)).toMatchObject({ note: "Planilha: Em contato", brands: [] });
  });
});

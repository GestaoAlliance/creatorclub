import { randomUUID } from "node:crypto";
import { afterAll, describe, expect, it } from "vitest";
import { loadActor } from "@/lib/auth/actor";
import { approveApplication, listApplications, rejectApplication } from "@/lib/onboarding/applications";
import { returnInfo, returnToApplications, returnedPending } from "@/lib/onboarding/return";
import { originsFor } from "@/lib/creators/origin";
import type { ShopifyClient } from "@/lib/shopify/client";
import { expectDbError, letters, seedBrand, testClient } from "./fixtures";

const prisma = testClient();
afterAll(() => prisma.$disconnect());

const client = { shop: "x", graphql: async () => ({ discountCodeBasicCreate: { codeDiscountNode: { id: "gid://shopify/DiscountCodeNode/9" }, userErrors: [] } }) } as unknown as ShopifyClient;
const clientFor = async () => client;

async function gestaoOf(brandId: string) {
  const id = randomUUID();
  await prisma.user.create({ data: { id, email: `${id}@x.com`, name: "Gestão", roleGrants: { create: { role: "GESTAO", brandId } } } });
  return (await loadActor(prisma, id))!;
}

/** Creator ativa que entrou sem contrato: inscrição antiga aprovada, taxa, envio inicial ainda não escolhido. */
async function looseCreator(brandId: string) {
  const s = letters(6);
  const account = await prisma.creatorAccount.create({ data: { name: `Solta ${s}`, email: `solta-${s.toLowerCase()}@example.com`, phone: "11999990000" } });
  const creator = await prisma.creator.create({ data: { brandId, accountId: account.id, categories: ["INFLUENCER"], status: "ACTIVE" } });
  await prisma.creatorApplication.create({
    data: {
      brandId, source: "hunter_form", externalKey: randomUUID(), submittedAt: new Date("2026-10-01T12:00:00Z"), fullName: account.name, email: account.email,
      address: "Rua A, 1", suggestedCoupon: "SOLTA", raw: {}, status: "APPROVED", decidedAt: new Date("2026-10-02T12:00:00Z"), decidedById: "x", creatorId: creator.id,
    },
  });
  await prisma.commissionPolicy.create({ data: { brandId, creatorId: creator.id, rateBps: 1500, validFrom: new Date("2026-10-02T12:00:00Z"), confirmedAt: new Date("2026-10-02T12:00:00Z"), confirmedById: "x" } });
  await prisma.kitGrant.create({ data: { brandId, creatorId: creator.id, kind: "WELCOME", month: "2026-10", salesCents: 0, products: 1 } });
  return { account, creator };
}

describe("voltar para Candidatas (D-RETURNAPP, banco real)", () => {
  it("volta Pausada com candidatura nova que aponta o mesmo cadastro; quem tem cupom fica de fora; aprovar reativa a mesma creator", async () => {
    const { brand, creator: withCoupon, coupon } = await seedBrand(prisma);
    await prisma.couponAssignment.create({ data: { brandId: brand.id, couponId: coupon.id, creatorId: withCoupon.id, validFrom: new Date(), createdById: "x" } });
    const gestao = await gestaoOf(brand.id);
    const { account, creator } = await looseCreator(brand.id);
    expect(await returnInfo(prisma, creator.id)).toEqual({ blocker: null, pendingSince: null });

    const now = new Date("2026-12-07T15:00:00Z");
    const r = await returnToApplications(prisma, gestao, [creator.id, withCoupon.id], now);
    expect(r.returned.map((x) => x.creatorId)).toEqual([creator.id]);
    expect(r.skipped).toEqual([expect.objectContaining({ creatorId: withCoupon.id, reason: "tem cupom de creator" })]);
    expect(await prisma.creator.findUniqueOrThrow({ where: { id: creator.id }, select: { status: true } })).toEqual({ status: "INACTIVE" });
    const app = await prisma.creatorApplication.findUniqueOrThrow({ where: { id: r.returned[0]!.applicationId } });
    expect(app).toMatchObject({ status: "NEW", source: "returned", returningCreatorId: creator.id, accountId: account.id, address: "Rua A, 1", suggestedCoupon: "SOLTA", creatorId: null });
    expect(await prisma.auditLog.count({ where: { action: "creator.returned_to_applications", entityId: creator.id } })).toBe(1);
    expect(await returnedPending(prisma, creator.id)).toEqual({ since: now });
    expect(await returnInfo(prisma, creator.id)).toMatchObject({ blocker: "já está em Candidatas esperando aprovação", pendingSince: now });

    // Em Candidatas: aparece, sem acusar repetida da própria creator nem da inscrição antiga dela.
    const row = (await listApplications(prisma, gestao)).rows.find((x) => x.id === app.id);
    expect(row).toMatchObject({ source: "returned", returningCreatorId: creator.id, duplicates: [] });
    // Origem continua a da inscrição antiga.
    expect((await originsFor(prisma, [creator.id])).get(creator.id)).toMatchObject({ kind: "HUNTER" });
    // Voltar de novo: fica de fora.
    expect((await returnToApplications(prisma, gestao, [creator.id], now)).skipped[0]?.reason).toBe("já está em Candidatas esperando aprovação");

    const at = new Date("2026-12-08T15:00:00Z");
    const ok = await approveApplication(prisma, gestao, { applicationId: app.id, couponCode: letters(6), category: "INFLUENCER", rateBps: 1200, discountBps: 500 }, clientFor, at);
    expect(ok.creatorId).toBe(creator.id);
    expect(await prisma.creator.count({ where: { accountId: account.id } })).toBe(1);
    expect(await prisma.creator.findUniqueOrThrow({ where: { id: creator.id } })).toMatchObject({ status: "ACTIVE", awaitingContractAt: at, contractSigned: false, activatedAt: at });
    const policies = await prisma.commissionPolicy.findMany({ where: { creatorId: creator.id }, orderBy: { validFrom: "asc" }, select: { rateBps: true, validTo: true } });
    expect(policies).toEqual([{ rateBps: 1500, validTo: at }, { rateBps: 1200, validTo: null }]);
    expect(await prisma.creatorApplication.findUniqueOrThrow({ where: { id: app.id }, select: { status: true, creatorId: true } })).toEqual({ status: "APPROVED", creatorId: creator.id });
    expect(await returnedPending(prisma, creator.id)).toBeNull();
    expect(await prisma.kitGrant.count({ where: { creatorId: creator.id } })).toBe(1);
  });

  it("recusada continua Pausada e pode voltar de novo; sem permissão fica de fora; envio bloqueia", async () => {
    const { brand } = await seedBrand(prisma);
    const gestao = await gestaoOf(brand.id);
    const other = await seedBrand(prisma);
    const { creator } = await looseCreator(brand.id);
    const r = await returnToApplications(prisma, gestao, [creator.id, other.creator.id]);
    expect(r.skipped).toEqual([expect.objectContaining({ creatorId: other.creator.id, reason: "sem permissão nesta marca" })]);
    await rejectApplication(prisma, gestao, r.returned[0]!.applicationId, "não respondeu");
    expect(await prisma.creator.findUniqueOrThrow({ where: { id: creator.id }, select: { status: true } })).toEqual({ status: "INACTIVE" });
    expect((await returnToApplications(prisma, gestao, [creator.id])).returned).toHaveLength(1);

    const { creator: shipped } = await looseCreator(brand.id);
    await prisma.shipment.create({ data: { brandId: brand.id, creatorId: shipped.id, status: "AWAITING_APPROVAL", address: {}, createdById: "x" } });
    expect((await returnToApplications(prisma, gestao, [shipped.id])).skipped[0]?.reason).toBe("já recebeu ou pediu produtos");
  });

  it("travas do banco: só a candidatura de volta aponta a creator, e só uma esperando por creator", async () => {
    const { brand } = await seedBrand(prisma);
    const { creator } = await looseCreator(brand.id);
    const base = { brandId: brand.id, submittedAt: new Date(), fullName: "X", raw: {} };
    await expectDbError(prisma.creatorApplication.create({ data: { ...base, source: "returned", externalKey: randomUUID() } }), /CreatorApplication_returned/);
    await expectDbError(prisma.creatorApplication.create({ data: { ...base, source: "hunter_form", externalKey: randomUUID(), returningCreatorId: creator.id } }), /CreatorApplication_returned/);
    await prisma.creatorApplication.create({ data: { ...base, source: "returned", externalKey: randomUUID(), returningCreatorId: creator.id } });
    await expectDbError(prisma.creatorApplication.create({ data: { ...base, source: "returned", externalKey: randomUUID(), returningCreatorId: creator.id } }), /CreatorApplication_returning_open/);
  });
});

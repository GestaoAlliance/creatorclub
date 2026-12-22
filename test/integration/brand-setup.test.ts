import { randomUUID } from "node:crypto";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { SETUP_DECISIONS } from "@/domain";
import { loadActor, type Actor } from "@/lib/auth/actor";
import { decideSetup, setupFacts } from "@/lib/brands/setup";
import { updateBrand } from "@/lib/brands/manage";
import { approveApplication, createStaffApplication, rejectApplication } from "@/lib/onboarding/applications";
import { submitSignup } from "@/lib/onboarding/signup";
import { myProspectMessages } from "@/lib/prospects/prospects";
import { grantGoalKits } from "@/lib/shipments/goal-kits";
import { expectDbError, seedBrand, testClient } from "./fixtures";

const prisma = testClient();
afterAll(() => prisma.$disconnect());

let shoty: { id: string };
let admin: Actor;
let gestao: Actor;
const user = async (role: "SUPER_ADMIN" | "GESTAO", brandId: string | null) => {
  const id = randomUUID();
  await prisma.user.create({ data: { id, email: `${id}@x.com`, name: role, roleGrants: { create: { role, brandId } } } });
  return (await loadActor(prisma, id))!;
};
const candidate = (category: "INFLUENCER" | "UGC" = "INFLUENCER") => ({
  fullName: "Bia Teste", phone: "11912345678", email: `${randomUUID()}@x.com`, instagram: "@bia", tiktok: "", followers: "", category, suggestedCoupon: "", note: "", birthDate: "", address: "",
});

beforeAll(async () => {
  shoty = await prisma.brand.findUniqueOrThrow({ where: { slug: "shoty" } });
  admin = await user("SUPER_ADMIN", null);
  gestao = await user("GESTAO", shoty.id);
});

describe("Shoty em preparação (D-SHOTY, D-BRANDSETUP, banco real)", () => {
  it("a migração cria a marca fechada, sem mexer nas regras das outras", async () => {
    const b = await prisma.brand.findUniqueOrThrow({ where: { id: shoty.id } });
    expect(b).toMatchObject({ name: "Shoty", setupPending: [...SETUP_DECISIONS], creatorGoal: 50, creatorKinds: ["INFLUENCER"], contractLock: true, goalKits: false, welcomeTwoOffered: false, monthlyKitFrom: null, ladderFrom: null, whatsappInstance: null });
    expect(b.productRequestsPausedAt).not.toBeNull();
    const { brand } = await seedBrand(prisma);
    expect(await prisma.brand.findUniqueOrThrow({ where: { id: brand.id } })).toMatchObject({ setupPending: [], creatorKinds: [], goalKits: true, intakeUrl: null });
  });

  it("cadastra candidata, mas ninguém é aprovada: nem pela tela, nem direto no banco; recusar continua", async () => {
    await expect(createStaffApplication(prisma, gestao, shoty.id, candidate("UGC"))).rejects.toThrow(/tipo de creator/);
    const { id } = await createStaffApplication(prisma, gestao, shoty.id, candidate());
    await expect(approveApplication(prisma, admin, { applicationId: id, couponCode: "BIATESTE", category: "INFLUENCER", rateBps: 1000, discountBps: 500 })).rejects.toThrow(/em preparação.*comissão/);
    const account = await prisma.creatorAccount.create({ data: { name: "Bia", email: `${randomUUID()}@x.com` } });
    await expectDbError(prisma.creator.create({ data: { brandId: shoty.id, accountId: account.id, categories: ["INFLUENCER"] } }), /em preparação/);
    const other = await seedBrand(prisma);
    await expectDbError(prisma.creator.update({ where: { id: other.creator.id }, data: { brandId: shoty.id } }), /em preparação|foreign key/i);
    await rejectApplication(prisma, gestao, id, "");
    expect(await prisma.creator.count({ where: { brandId: shoty.id } })).toBe(0);
  });

  it("cadastro público fica na bio e a proposta pronta não sai com número padrão", async () => {
    await expect(submitSignup(prisma, { brandSlug: "shoty", values: {}, password: "", honeypot: "", hunterCode: null, ip: null }, {} as never)).rejects.toThrow(/não é feito por aqui/);
    const m = await myProspectMessages(prisma, gestao, shoty.id, "https://x.test");
    expect(m).toMatchObject({ inSetup: true, vars: { link: "https://social.useshoty.com.br" } });
  });

  it("só o super admin decide; cada decisão grava o valor e o histórico; editar a marca não muda comissão pendente", async () => {
    await expect(decideSetup(prisma, gestao, shoty.id, { decision: "COMMISSION", value: "10" })).rejects.toThrow(/super admin/);
    await expect(decideSetup(prisma, admin, shoty.id, { decision: "COMMISSION", value: "" })).rejects.toThrow(/porcentagem/);
    await expect(decideSetup(prisma, admin, shoty.id, { decision: "OPEN" })).rejects.toThrow(/Ainda falta/);
    await expect(decideSetup(prisma, admin, shoty.id, { decision: "PRODUCT" })).rejects.toThrow(/produto/);
    await expect(decideSetup(prisma, admin, shoty.id, { decision: "PAYMENT", value: "250" })).rejects.toThrow(/vendas ou em comissão/);
    await decideSetup(prisma, admin, shoty.id, { decision: "COMMISSION", value: "12,5" });
    await decideSetup(prisma, admin, shoty.id, { decision: "DISCOUNT", value: "7%" });
    await decideSetup(prisma, admin, shoty.id, { decision: "PROFILE", value: "texto da faixa" });
    await decideSetup(prisma, admin, shoty.id, { decision: "PAYMENT", value: "R$ 1.250,50", basis: "COMMISSION" });
    await updateBrand(prisma, admin, shoty.id, { name: "Shoty", primaryColor: "#D81F7A", legalName: "Empresa Teste", cnpj: "11222333000181", nfServiceCode: "17.06", financeEmail: "fin@x.com" });
    expect(await prisma.brand.findUniqueOrThrow({ where: { id: shoty.id } })).toMatchObject({ defaultCommissionBps: 1250, defaultDiscountBps: 700, releaseMinCents: 125_050, releaseBasis: "COMMISSION", setupPending: ["PRODUCT", "CONTRACT", "OPEN"] });
    expect(await prisma.auditLog.count({ where: { brandId: shoty.id, action: "brand.setup" } })).toBe(4);
  });

  it("com tudo pronto, liberar abre a marca e não cria creator, cupom, kit nem aviso", async () => {
    const p = await prisma.product.create({ data: { brandId: shoty.id, shopifyId: `gid://p/${randomUUID()}`, title: "Produto Teste" } });
    await prisma.brand.update({ where: { id: shoty.id }, data: { welcomeOneIds: [p.id], shipFrom: { zip: "01001000" } } });
    await prisma.brandIntegration.create({ data: { brandId: shoty.id, kind: "SHOPIFY", status: "CONNECTED" } });
    await prisma.contractDocument.create({ data: { brandId: shoty.id, kind: "INFLUENCER", version: 1, title: "Contrato", body: "Texto", createdById: admin.userId } });
    await prisma.termsVersion.create({ data: { brandId: shoty.id, version: 1, title: "Termo", body: "Texto", createdById: admin.userId } });
    await decideSetup(prisma, admin, shoty.id, { decision: "PRODUCT" });
    await decideSetup(prisma, admin, shoty.id, { decision: "CONTRACT", value: "0" });
    expect((await setupFacts(prisma, shoty.id)).pending).toEqual(["OPEN"]);
    await decideSetup(prisma, admin, shoty.id, { decision: "OPEN" });
    expect(await prisma.contractTemplate.findFirstOrThrow({ where: { brandId: shoty.id } })).toMatchObject({ months: 0, releaseMinCents: 125_050, documentKind: "INFLUENCER" });
    await grantGoalKits(prisma);
    const brandId = shoty.id;
    expect([await prisma.creator.count({ where: { brandId } }), await prisma.coupon.count({ where: { brandId } }), await prisma.kitGrant.count({ where: { brandId } }), await prisma.notification.count({ where: { brandId } })]).toEqual([0, 0, 0, 0]);
    await expect(decideSetup(prisma, admin, shoty.id, { decision: "COMMISSION", value: "9" })).rejects.toThrow(/já foram liberadas/);
    // Aberta: a aprovação passa a existir, e a creator espera o contrato.
    const { id } = await createStaffApplication(prisma, gestao, shoty.id, candidate());
    const r = await approveApplication(prisma, gestao, { applicationId: id, couponCode: "SHOTYBIA", category: "INFLUENCER", rateBps: 1250, discountBps: 700 }, async () => { throw new Error("sem loja"); });
    expect(r.awaitingContract).toBe(true);
  });
});

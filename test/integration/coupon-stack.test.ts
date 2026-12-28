import { randomUUID } from "node:crypto";
import { afterAll, expect, it } from "vitest";
import { loadActor } from "@/lib/auth/actor";
import { changeCouponDiscount } from "@/lib/coupons/discount";
import { createDiscountInShopify } from "@/lib/coupons/create";
import { archiveCreator, unarchiveCreator } from "@/lib/creators/archive";
import type { ShopifyClient } from "@/lib/shopify/client";
import { letters, seedBrand, testClient } from "./fixtures";

const prisma = testClient();
afterAll(() => prisma.$disconnect());

it("Botanika: criar, mudar o desconto, arquivar e desarquivar gravam o cupom sem somar com outro cupom de pedido (D-COUPONSTACK)", async () => {
  const s = await seedBrand(prisma);
  await prisma.brand.update({ where: { id: s.brand.id }, data: { slug: "botanika" } });
  try {
    const id = "gid://shopify/DiscountCodeNode/9";
    await prisma.coupon.update({ where: { id: s.coupon.id }, data: { shopifyId: id, discountBps: 500 } });
    const uid = randomUUID();
    await prisma.user.create({ data: { id: uid, email: `${uid}@x.com`, name: "G", roleGrants: { create: { role: "GESTAO", brandId: s.brand.id } } } });
    await prisma.couponAssignment.create({ data: { brandId: s.brand.id, couponId: s.coupon.id, creatorId: s.creator.id, validFrom: new Date("2026-01-01"), createdById: uid, confirmedAt: new Date(), confirmedById: uid } });
    const actor = (await loadActor(prisma, uid))!;
    const inputs: { combinesWith: object }[] = [];
    const client = {
      shop: "x",
      graphql: async (_q: string, v: { input: { combinesWith: object } }) => {
        inputs.push(v.input);
        const ok = { codeDiscountNode: { id }, userErrors: [] };
        return { discountCodeBasicCreate: ok, discountCodeBasicUpdate: ok };
      },
    } as unknown as ShopifyClient;
    const clientFor = async () => client;

    await createDiscountInShopify(prisma, s.brand.id, letters(6), 500, clientFor);
    await changeCouponDiscount(prisma, actor, { creatorId: s.creator.id, discountBps: 700 }, clientFor);
    await archiveCreator(prisma, actor, s.creator.id, clientFor);
    await unarchiveCreator(prisma, actor, s.creator.id, clientFor);
    expect(inputs).toHaveLength(4);
    for (const i of inputs) expect(i.combinesWith).toEqual({ orderDiscounts: false, productDiscounts: true, shippingDiscounts: true });
  } finally {
    await prisma.brand.update({ where: { id: s.brand.id }, data: { slug: s.brand.slug } });
  }
});

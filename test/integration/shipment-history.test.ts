import { randomUUID } from "node:crypto";
import { afterAll, describe, expect, it } from "vitest";
import { loadActor } from "@/lib/auth/actor";
import { creatorShipmentHistory } from "@/lib/creators/shipment-history";
import { seedBrand, testClient } from "./fixtures";

const prisma = testClient();
afterAll(() => prisma.$disconnect());

async function gestaoOf(...brandIds: string[]) {
  const id = randomUUID();
  await prisma.user.create({ data: { id, email: `${id}@x.com`, name: "Gestão", roleGrants: { create: brandIds.map((brandId) => ({ role: "GESTAO" as const, brandId })) } } });
  return (await loadActor(prisma, id))!;
}

async function ship(brandId: string, creatorId: string, at: string, extra: Record<string, unknown> = {}, title = "Sérum") {
  const product = await prisma.product.create({ data: { brandId, shopifyId: `gid://shopify/Product/${randomUUID()}`, title } });
  const s = await prisma.shipment.create({ data: { brandId, creatorId, address: {}, createdById: "x", createdAt: new Date(at), ...extra } });
  await prisma.shipmentItem.create({ data: { brandId, shipmentId: s.id, productId: product.id, title, quantity: 2 } });
  return s;
}

describe("histórico de envios da ficha (D-SHIPHISTORY, banco real)", () => {
  it("junta as marcas dela que quem olha pode ver; a marca sem acesso não aparece; meses pelo pedido", async () => {
    const a = await seedBrand(prisma);
    const b = await seedBrand(prisma);
    // A mesma conta também é creator da marca B.
    const inB = await prisma.creator.create({ data: { brandId: b.brand.id, accountId: a.account.id, categories: ["INFLUENCER"] } });
    await ship(a.brand.id, a.creator.id, "2026-11-30T12:00:00Z", { status: "DELIVERED", shippedAt: new Date("2026-12-01T12:00:00Z"), deliveredAt: new Date("2026-12-04T12:00:00Z"), deliveredBy: "CREATOR", trackingCode: "AA123456789BR", shippedById: "x" });
    // 01/12 às 01h UTC = 30/11 em São Paulo.
    await ship(b.brand.id, inB.id, "2026-12-01T01:00:00Z", { status: "CANCELLED", cancelledAt: new Date("2026-12-02T12:00:00Z"), cancelledById: "x" }, "Gel");
    await ship(a.brand.id, a.creator.id, "2026-12-05T12:00:00Z", { status: "PREPARING" });

    const both = await creatorShipmentHistory(prisma, await gestaoOf(a.brand.id, b.brand.id), a.creator.id);
    expect(both.shipments.map((s) => [s.month, s.own, s.status])).toEqual([
      ["2026-12", true, "PREPARING"],
      ["2026-11", false, "CANCELLED"],
      ["2026-11", true, "DELIVERED"],
    ]);
    expect(both.months).toEqual([{ month: "2026-12", count: 1 }, { month: "2026-11", count: 2 }]);
    expect(both.otherBrands).toEqual([b.brand.name]);
    expect(both.shipments[2]).toMatchObject({ items: [{ title: "Sérum", quantity: 2 }], deliveredBy: "CREATOR", trackingCode: "AA123456789BR" });

    // Só da marca A: nada da marca B, nem como aviso (D-WHOBRAND).
    const onlyA = await creatorShipmentHistory(prisma, await gestaoOf(a.brand.id), a.creator.id);
    expect(onlyA.shipments.every((s) => s.own)).toBe(true);
    expect(onlyA.shipments).toHaveLength(2);
    expect(onlyA.otherBrands).toEqual([]);

    // Pela ficha da marca B, quem é das duas vê os envios da A como "outra marca".
    const fromB = await creatorShipmentHistory(prisma, await gestaoOf(a.brand.id, b.brand.id), inB.id);
    expect(fromB.shipments.filter((s) => s.own)).toHaveLength(1);
    expect(fromB.otherBrands).toEqual([a.brand.name]);
  });
});

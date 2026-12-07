import { randomUUID } from "node:crypto";
import { afterAll, describe, expect, it } from "vitest";
import { loadActor } from "@/lib/auth/actor";
import { portalContext } from "@/lib/portal/context";
import { myPendingKits } from "@/lib/shipments/kits";
import { createShipment, shipmentFormData, updateMyAddress } from "@/lib/shipments/shipments";
import { seedBrand, testClient } from "./fixtures";

const prisma = testClient();
afterAll(() => prisma.$disconnect());

const ADDRESS = { zip: "01310-100", street: "Av. Paulista", number: "1000", district: "Bela Vista", city: "São Paulo", state: "SP" };

async function setup() {
  const a = await seedBrand(prisma);
  const userId = randomUUID();
  await prisma.user.create({ data: { id: userId, email: `${userId}@x.com`, name: "Creator" } });
  await prisma.creatorAccount.update({ where: { id: a.account.id }, data: { userId } });
  const ctx = await portalContext(prisma, (await loadActor(prisma, userId))!, a.brand.slug);
  await updateMyAddress(prisma, ctx, userId, ADDRESS);
  const serum = await prisma.product.create({ data: { brandId: a.brand.id, shopifyId: `gid://shopify/Product/${randomUUID()}`, title: "Sérum", active: true } });
  const id = randomUUID();
  await prisma.user.create({ data: { id, email: `${id}@x.com`, name: "Envio", roleGrants: { create: { role: "ENVIO", brandId: a.brand.id } } } });
  const envio = (await loadActor(prisma, id))!;
  const kit = await prisma.kitGrant.create({ data: { brandId: a.brand.id, creatorId: a.creator.id, kind: "WELCOME", month: "2026-11", salesCents: 0, products: 1 } });
  return { ...a, ctx, serum, envio, kit };
}

describe("Novo envio da equipe pergunta se é o kit de boas-vindas (D-TEAMWELCOME, banco real)", () => {
  it("o formulário sabe quem tem o kit esperando; 'não' mantém o kit; 'sim' fecha o kit no envio", async () => {
    const s = await setup();
    const form = await shipmentFormData(prisma, s.envio);
    expect(form.creators.find((c) => c.id === s.creator.id)?.welcomePending).toBe(true);

    await createShipment(prisma, s.envio, { creatorId: s.creator.id, items: [{ productId: s.serum.id, quantity: 1 }], welcome: false });
    expect((await myPendingKits(prisma, s.ctx)).kits.map((k) => k.id)).toEqual([s.kit.id]);

    const id = await createShipment(prisma, s.envio, { creatorId: s.creator.id, items: [{ productId: s.serum.id, quantity: 1 }], welcome: true });
    expect(await prisma.kitGrant.findUniqueOrThrow({ where: { id: s.kit.id } })).toMatchObject({ status: "CHOSEN", shipmentId: id });
    expect((await myPendingKits(prisma, s.ctx)).kits).toEqual([]);
    expect((await shipmentFormData(prisma, s.envio)).creators.find((c) => c.id === s.creator.id)?.welcomePending).toBe(false);

    // Sem kit esperando: não cria o envio.
    await expect(createShipment(prisma, s.envio, { creatorId: s.creator.id, items: [{ productId: s.serum.id, quantity: 1 }], welcome: true })).rejects.toThrow(/boas-vindas/);
    expect(await prisma.shipment.count({ where: { creatorId: s.creator.id } })).toBe(2);
  });
});

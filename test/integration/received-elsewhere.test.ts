import { randomUUID } from "node:crypto";
import { afterAll, describe, expect, it } from "vitest";
import { loadActor } from "@/lib/auth/actor";
import { creatorShipmentHistory } from "@/lib/creators/shipment-history";
import { portalContext } from "@/lib/portal/context";
import { chooseKit, myPendingKits, rejectShipment } from "@/lib/shipments/kits";
import { updateMyAddress } from "@/lib/shipments/shipments";
import { expectDbError, seedBrand, testClient } from "./fixtures";

const prisma = testClient();
afterAll(() => prisma.$disconnect());

const ADDRESS = { zip: "01310-100", street: "Av. Paulista", number: "1000", district: "Bela Vista", city: "São Paulo", state: "SP" };
const NOW = new Date("2026-12-07T15:00:00Z");

async function setup() {
  const a = await seedBrand(prisma);
  const userId = randomUUID();
  await prisma.user.create({ data: { id: userId, email: `${userId}@x.com`, name: "Creator" } });
  await prisma.creatorAccount.update({ where: { id: a.account.id }, data: { userId } });
  const ctx = await portalContext(prisma, (await loadActor(prisma, userId))!, a.brand.slug);
  await updateMyAddress(prisma, ctx, userId, ADDRESS);
  const whey = await prisma.product.create({ data: { brandId: a.brand.id, shopifyId: `gid://shopify/Product/${randomUUID()}`, title: "Whey", active: true } });
  const gid = randomUUID();
  await prisma.user.create({ data: { id: gid, email: `${gid}@x.com`, name: "Gestão", roleGrants: { create: { role: "GESTAO", brandId: a.brand.id } } } });
  const gestao = (await loadActor(prisma, gid))!;
  const kit = (kind: "WELCOME" | "GOAL") => prisma.kitGrant.create({ data: { brandId: a.brand.id, creatorId: a.creator.id, kind, month: "2026-11", salesCents: 0, products: 1 } });
  const order = (kitId: string) => chooseKit(prisma, ctx, userId, kitId, [{ productId: whey.id, quantity: 1 }]);
  return { ...a, ctx, gestao, kit, order };
}

describe("já recebeu fora do Creator Club (D-RECEIVEDELSEWHERE, banco real)", () => {
  it("fecha o kit de boas-vindas: some do portal, entra no histórico; recusa normal devolve o kit", async () => {
    const s = await setup();
    const welcome = await s.kit("WELCOME");
    const first = await s.order(welcome.id);

    // Recusa normal: o kit volta para ela escolher.
    await rejectShipment(prisma, s.gestao, first, "Sem estoque", NOW);
    expect((await myPendingKits(prisma, s.ctx)).kits.map((k) => k.id)).toEqual([welcome.id]);

    const second = await s.order(welcome.id);
    await expect(rejectShipment(prisma, s.gestao, second, "Já tem", NOW, { from: "  ", at: null })).rejects.toThrow(/onde ela recebeu/);
    await expect(rejectShipment(prisma, s.gestao, second, "Já tem", NOW, { from: "TikTok Shop", at: new Date("2026-12-08T03:00:00Z") })).rejects.toThrow(/futuro/);
    await rejectShipment(prisma, s.gestao, second, "Já tem produto pelo TikTok", NOW, { from: " TikTok  Shop ", at: new Date("2026-11-20T03:00:00Z") });

    expect(await prisma.shipment.findUniqueOrThrow({ where: { id: second } })).toMatchObject({ status: "CANCELLED", receivedElsewhere: true });
    expect(await prisma.kitGrant.findUniqueOrThrow({ where: { id: welcome.id } })).toMatchObject({
      status: "RECEIVED", shipmentId: null, receivedFrom: "TikTok Shop", receivedMarkedAt: NOW, receivedById: s.gestao.userId,
    });
    expect((await myPendingKits(prisma, s.ctx)).kits).toEqual([]);
    const audit = await prisma.auditLog.findFirstOrThrow({ where: { entityId: second, action: "shipment.rejected" } });
    expect(audit.after).toMatchObject({ receivedElsewhere: { from: "TikTok Shop", at: "2026-11-20T03:00:00.000Z" } });

    const h = await creatorShipmentHistory(prisma, s.gestao, s.creator.id);
    expect(h.shipments.find((x) => x.status === "ELSEWHERE")).toMatchObject({ id: welcome.id, elsewhereFrom: "TikTok Shop", kit: "Kit de boas-vindas", month: "2026-11" });
    expect(h.shipments).toHaveLength(3); // 2 pedidos recusados + 1 recebido fora
  });

  it("só o pedido do kit de boas-vindas pode ser fechado assim; nada muda se recusar", async () => {
    const s = await setup();
    const goal = await s.kit("GOAL");
    const id = await s.order(goal.id);
    await expect(rejectShipment(prisma, s.gestao, id, "Já tem", NOW, { from: "TikTok Shop", at: null })).rejects.toThrow(/boas-vindas/);
    expect(await prisma.shipment.findUniqueOrThrow({ where: { id } })).toMatchObject({ status: "AWAITING_APPROVAL", receivedElsewhere: false });
    expect(await prisma.kitGrant.findUniqueOrThrow({ where: { id: goal.id } })).toMatchObject({ status: "CHOSEN" });
  });

  it("travas do banco: RECEIVED exige onde/quem/quando; recebido fora só em pedido cancelado", async () => {
    const s = await setup();
    const welcome = await s.kit("WELCOME");
    await expectDbError(prisma.kitGrant.update({ where: { id: welcome.id }, data: { status: "RECEIVED" } }), /KitGrant_received/);
    await expectDbError(prisma.kitGrant.update({ where: { id: welcome.id }, data: { receivedFrom: "TikTok Shop", receivedMarkedAt: NOW, receivedById: "x" } }), /KitGrant_received/);
    const id = await s.order(welcome.id);
    await expectDbError(prisma.shipment.update({ where: { id }, data: { receivedElsewhere: true } }), /Shipment_received_elsewhere/);
  });
});

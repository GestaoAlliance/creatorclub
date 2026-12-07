import { randomUUID } from "node:crypto";
import { afterAll, describe, expect, it } from "vitest";
import { loadActor } from "@/lib/auth/actor";
import { assertNotLocked, contractLock, lockInfo, lockUntilSigned, releaseSignedLocks, unlockContract } from "@/lib/contracts/lock";
import { creatorTimeline } from "@/lib/creators/timeline";
import { expectDbError, letters, seedBrand, testClient } from "./fixtures";

const prisma = testClient();
afterAll(() => prisma.$disconnect());

async function gestaoOf(brandId: string) {
  const id = randomUUID();
  await prisma.user.create({ data: { id, email: `${id}@x.com`, name: "Gestão", roleGrants: { create: { role: "GESTAO", brandId } } } });
  return (await loadActor(prisma, id))!;
}

async function creatorOf(brandId: string, status: "ACTIVE" | "DEACTIVATED" = "ACTIVE") {
  const s = letters(6);
  const account = await prisma.creatorAccount.create({ data: { name: `Sem Contrato ${s}`, email: `sc-${s.toLowerCase()}@example.com` } });
  return prisma.creator.create({ data: { brandId, accountId: account.id, categories: ["INFLUENCER"], status } });
}

/** Contrato antigo do Autentique ligado à creator (D-LEGACYCONTRACT). */
const legacy = (brandId: string, creatorId: string, name: string) =>
  prisma.autentiqueLegacyContract.create({ data: { brandId, externalId: randomUUID(), name, signedAt: new Date(), status: "MATCHED", creatorId, matchedBy: "EMAIL" } });

describe("bloqueio até assinar o contrato (D-SIGNLOCK, banco real)", () => {
  it("bloqueia quem não assinou; quem assinou e a desligada ficam de fora; distrato não conta", async () => {
    const { brand } = await seedBrand(prisma);
    const gestao = await gestaoOf(brand.id);
    const loose = await creatorOf(brand.id);
    const onlyDistrato = await creatorOf(brand.id);
    const signed = await creatorOf(brand.id);
    const ended = await creatorOf(brand.id, "DEACTIVATED");
    await legacy(brand.id, onlyDistrato.id, "Distrato - parceria");
    await legacy(brand.id, signed.id, "Contrato Influencer");

    const now = new Date("2026-12-07T18:00:00Z");
    const r = await lockUntilSigned(prisma, gestao, [loose.id, onlyDistrato.id, signed.id, ended.id], now);
    expect(r.locked.map((x) => x.creatorId).sort()).toEqual([loose.id, onlyDistrato.id].sort());
    expect(r.skipped).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ creatorId: signed.id, reason: "já assinou um contrato" }),
        expect.objectContaining({ creatorId: ended.id, reason: "está desligada" }),
      ]),
    );
    expect(await prisma.creator.findUniqueOrThrow({ where: { id: loose.id }, select: { status: true, contractLockAt: true, contractLockById: true } })).toEqual({
      status: "ACTIVE",
      contractLockAt: now,
      contractLockById: gestao.userId,
    });
    expect(await prisma.auditLog.count({ where: { action: "creator.contract_lock", entityId: loose.id } })).toBe(1);
    expect(await lockInfo(prisma, loose.id)).toEqual({ lockedSince: now, blocker: "já está bloqueada" });

    // Portal: o aviso, e as ações (kit, loja, saque) recusam.
    expect(await contractLock(prisma, loose.id)).toEqual({ since: now, signLink: null, email: null });
    await expect(assertNotLocked(prisma, loose.id, Error)).rejects.toThrow("assinar o contrato");

    // A assinatura dela entra (contrato antigo do Autentique ligado à ficha): libera sozinho, com histórico.
    await legacy(brand.id, loose.id, "Contrato Influencer PF");
    expect(await releaseSignedLocks(prisma, { brandId: brand.id })).toBe(1);
    expect((await prisma.creator.findUniqueOrThrow({ where: { id: loose.id } })).contractLockAt).toBeNull();
    expect(await prisma.auditLog.findFirst({ where: { action: "creator.contract_unlock", entityId: loose.id }, select: { actorType: true, after: true } })).toEqual({
      actorType: "SYSTEM",
      after: { by: "signature" },
    });
    expect(await contractLock(prisma, loose.id)).toBeNull();
    // Só o distrato: continua bloqueada.
    expect((await prisma.creator.findUniqueOrThrow({ where: { id: onlyDistrato.id } })).contractLockAt).toEqual(now);
    const titles = (await creatorTimeline(prisma, gestao, loose.id)).map((e) => e.title);
    expect(titles).toEqual(expect.arrayContaining(["Portal bloqueado até assinar o contrato", "Portal liberado: contrato assinado"]));
  });

  it("a Gestão libera na mão; o portal libera na hora se a assinatura já entrou; trava do banco", async () => {
    const { brand } = await seedBrand(prisma);
    const gestao = await gestaoOf(brand.id);
    const a = await creatorOf(brand.id);
    const b = await creatorOf(brand.id);
    await lockUntilSigned(prisma, gestao, [a.id, b.id]);

    await unlockContract(prisma, gestao, a.id);
    expect((await prisma.creator.findUniqueOrThrow({ where: { id: a.id } })).contractLockAt).toBeNull();
    await expect(unlockContract(prisma, gestao, a.id)).rejects.toThrow("não está bloqueada");

    // Assinou no Autentique antes do worker passar: ao abrir o portal, libera.
    await legacy(brand.id, b.id, "Contrato Influencer");
    expect(await contractLock(prisma, b.id)).toBeNull();
    expect((await prisma.creator.findUniqueOrThrow({ where: { id: b.id } })).contractLockAt).toBeNull();

    // Outra marca: sem permissão.
    const other = await seedBrand(prisma);
    const c = await creatorOf(other.brand.id);
    expect((await lockUntilSigned(prisma, gestao, [c.id])).skipped).toEqual([expect.objectContaining({ reason: "sem permissão nesta marca" })]);

    await expectDbError(prisma.creator.update({ where: { id: c.id }, data: { contractLockAt: new Date() } }), /Creator_contract_lock_by/);
  });
});

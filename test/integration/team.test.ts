import { randomUUID } from "node:crypto";
import { afterAll, describe, expect, it } from "vitest";
import { loadActor, type Actor } from "@/lib/auth/actor";
import {
  acceptStaffInvite,
  changeRoleGrant,
  createStaffInvite,
  disableStaffUser,
  grantRole,
  inviteByToken,
  revokeRoleGrant,
  revokeStaffInvite,
  teamOverview,
} from "@/lib/team/invites";
import { expectDbError, seedBrand, testClient } from "./fixtures";

const prisma = testClient();
afterAll(() => prisma.$disconnect());

async function superAdmin(): Promise<Actor> {
  const id = randomUUID();
  await prisma.user.create({
    data: { id, email: `sa-${id}@example.com`, name: "SA", roleGrants: { create: { role: "SUPER_ADMIN", brandId: null } } },
  });
  return (await loadActor(prisma, id))!;
}

const email = () => `pessoa-${randomUUID()}@example.com`;

describe("convite da equipe", () => {
  it("e-mail que já tem conta no Creator Club não ganha convite (D-INVITEDUP)", async () => {
    const admin = await superAdmin();
    const { brand } = await seedBrand(prisma);
    const creatorEmail = email();
    await prisma.user.create({ data: { id: randomUUID(), email: creatorEmail, name: "Fátima Creator" } });
    await expect(createStaffInvite(prisma, admin, { email: creatorEmail.toUpperCase(), name: "Fátima", role: "HUNTER", brandId: brand.id })).rejects.toThrow(
      /já tem conta no Creator Club \(Fátima Creator\)\. Use outro e-mail/,
    );
    const staffEmail = email();
    await prisma.user.create({ data: { id: randomUUID(), email: staffEmail, name: "Fátima Equipe", roleGrants: { create: { role: "GESTAO", brandId: brand.id } } } });
    await expect(createStaffInvite(prisma, admin, { email: staffEmail, name: "Fátima", role: "HUNTER", brandId: brand.id })).rejects.toThrow(/na Equipe\. Para dar outro acesso/);
    expect(await prisma.staffInvite.count({ where: { email: { in: [creatorEmail, staffEmail] } } })).toBe(0);
  });

  it("super admin convida; a pessoa aceita uma vez e ganha o papel na marca", async () => {
    const admin = await superAdmin();
    const { brand } = await seedBrand(prisma);
    const to = email();
    const { token } = await createStaffInvite(prisma, admin, { email: to.toUpperCase(), name: "Juci", role: "PAGAMENTO", brandId: brand.id });

    expect((await inviteByToken(prisma, token)).state).toBe("valid");
    const userId = randomUUID();
    await acceptStaffInvite(prisma, token, { userId, email: to });
    const actor = await loadActor(prisma, userId);
    expect(actor?.grants).toEqual([{ role: "PAGAMENTO", brandId: brand.id }]);
    expect((await inviteByToken(prisma, token)).state).toBe("used");

    await expect(acceptStaffInvite(prisma, token, { userId, email: to })).rejects.toThrow(/já usado/);
    expect(await prisma.auditLog.count({ where: { action: { in: ["invite.create", "invite.accept"] }, actorId: { in: [admin.userId, userId] } } })).toBe(2);
  });

  it("recusa outro e-mail, convite expirado e convite cancelado", async () => {
    const admin = await superAdmin();
    const to = email();
    const past = new Date("2020-01-01T00:00:00Z");
    const { token: oldToken } = await createStaffInvite(prisma, admin, { email: to, name: "X", role: "SUPER_ADMIN", brandId: "" }, past);
    expect((await inviteByToken(prisma, oldToken)).state).toBe("expired");
    await expect(acceptStaffInvite(prisma, oldToken, { userId: randomUUID(), email: to })).rejects.toThrow(/expirado/);

    const { token, invite } = await createStaffInvite(prisma, admin, { email: to, name: "X", role: "SUPER_ADMIN", brandId: "" });
    await expect(acceptStaffInvite(prisma, token, { userId: randomUUID(), email: email() })).rejects.toThrow(/outro e-mail/);
    await revokeStaffInvite(prisma, admin, invite.id);
    expect((await inviteByToken(prisma, token)).state).toBe("revoked");
    expect((await inviteByToken(prisma, "token-que-nao-existe")).state).toBe("invalid");
  });

  it("só super admin convida; papel de marca exige marca", async () => {
    const admin = await superAdmin();
    const { brand } = await seedBrand(prisma);
    const gestorId = randomUUID();
    await prisma.user.create({ data: { id: gestorId, email: email(), name: "G", roleGrants: { create: { role: "GESTAO", brandId: brand.id } } } });
    const gestor = await loadActor(prisma, gestorId);
    await expect(createStaffInvite(prisma, gestor, { email: email(), name: "X", role: "ENVIO", brandId: brand.id })).rejects.toThrow(/Sem permissão/);
    await expect(createStaffInvite(prisma, null, { email: email(), name: "X", role: "ENVIO", brandId: brand.id })).rejects.toThrow(/Sem permissão/);
    await expect(createStaffInvite(prisma, admin, { email: email(), name: "X", role: "ENVIO", brandId: "" })).rejects.toThrow(/Escolha a marca/);
  });

  it("convite aberto (D-OPENINVITE): sem e-mail, quem abrir o link entra com o próprio e-mail; nunca super admin", async () => {
    const admin = await superAdmin();
    const { brand } = await seedBrand(prisma);
    const { token, invite } = await createStaffInvite(prisma, admin, { email: "  ", name: "Álvaro", role: "ENVIO", brandId: brand.id });
    expect(invite.email).toBeNull();
    const userId = randomUUID();
    const chosen = email();
    await acceptStaffInvite(prisma, token, { userId, email: chosen.toUpperCase() });
    expect(await prisma.user.findUniqueOrThrow({ where: { id: userId } })).toMatchObject({ email: chosen, name: "Álvaro" });
    expect((await loadActor(prisma, userId))?.grants).toEqual([{ role: "ENVIO", brandId: brand.id }]);
    await expect(acceptStaffInvite(prisma, token, { userId: randomUUID(), email: email() })).rejects.toThrow(/já usado/);

    await expect(createStaffInvite(prisma, admin, { email: "", name: "X", role: "SUPER_ADMIN", brandId: "" })).rejects.toThrow(/super admin precisa do e-mail/);
    await expect(createStaffInvite(prisma, admin, { email: "nao-e-email", name: "X", role: "ENVIO", brandId: brand.id })).rejects.toThrow(/E-mail inválido/);
    await expectDbError(
      prisma.staffInvite.create({ data: { email: null, name: "X", role: "SUPER_ADMIN", brandId: null, tokenHash: randomUUID(), expiresAt: new Date(), createdById: "x" } }),
      /StaffInvite_open_not_super_admin/,
    );
  });

  it("convite em várias marcas (D-INVITEBRANDS): ao aceitar, o mesmo papel em todas", async () => {
    const admin = await superAdmin();
    const [{ brand: a }, { brand: b }, { brand: c }] = await Promise.all([seedBrand(prisma), seedBrand(prisma), seedBrand(prisma)]);
    const { token, invite } = await createStaffInvite(prisma, admin, { email: "", name: "Juci", role: "PAGAMENTO", brandId: a.id, extraBrandIds: [b.id, c.id, a.id, ""] });
    expect(invite.extraBrandIds.sort()).toEqual([b.id, c.id].sort());
    const userId = randomUUID();
    await acceptStaffInvite(prisma, token, { userId, email: email() });
    const grants = (await loadActor(prisma, userId))!.grants.map((g) => g.brandId).sort();
    expect(grants).toEqual([a.id, b.id, c.id].sort());
    await expect(createStaffInvite(prisma, admin, { email: email(), name: "X", role: "ENVIO", brandId: a.id, extraBrandIds: [randomUUID()] })).rejects.toThrow(/Marca não encontrada/);
  });

  it("o banco recusa convite global para papel que não é super admin", async () => {
    await expectDbError(
      prisma.staffInvite.create({
        data: { email: email(), name: "X", role: "GESTAO", brandId: null, tokenHash: randomUUID(), expiresAt: new Date(), createdById: "x" },
      }),
      /StaffInvite_global_only_super_admin/,
    );
  });
});

describe("remover da equipe", () => {
  it("tira papel e desativa pessoa, com auditoria; ninguém tira o próprio super admin", async () => {
    const admin = await superAdmin();
    const other = await superAdmin();
    const { brand } = await seedBrand(prisma);
    const personId = randomUUID();
    await prisma.user.create({ data: { id: personId, email: email(), name: "P", roleGrants: { create: { role: "ENVIO", brandId: brand.id } } } });
    const grant = await prisma.roleGrant.findFirstOrThrow({ where: { userId: personId } });

    await revokeRoleGrant(prisma, admin, grant.id);
    expect((await loadActor(prisma, personId))?.grants).toEqual([]);

    const ownSuper = await prisma.roleGrant.findFirstOrThrow({ where: { userId: admin.userId } });
    await expect(revokeRoleGrant(prisma, admin, ownSuper.id)).rejects.toThrow(/próprio super admin/);
    await expect(disableStaffUser(prisma, admin, admin.userId)).rejects.toThrow(/a si mesmo/);

    await disableStaffUser(prisma, admin, other.userId);
    expect(await loadActor(prisma, other.userId)).toBeNull();
    expect(await prisma.auditLog.count({ where: { actorId: admin.userId, action: { in: ["role.revoke", "user.disable"] } } })).toBe(2);
  });

  it("quem foi removido e aceita um convite novo volta só com o papel do convite", async () => {
    const admin = await superAdmin();
    const ex = await superAdmin();
    const { brand } = await seedBrand(prisma);
    const exUser = await prisma.user.findUniqueOrThrow({ where: { id: ex.userId } });
    await disableStaffUser(prisma, admin, ex.userId);
    expect(await prisma.roleGrant.count({ where: { userId: ex.userId } })).toBe(0);
    // Removido antes desta correção (papéis ainda guardados): o convite também limpa.
    await prisma.roleGrant.create({ data: { userId: ex.userId, role: "SUPER_ADMIN", brandId: null } });
    const { token } = await createStaffInvite(prisma, admin, { email: "", name: "Hunter", role: "HUNTER", brandId: brand.id });
    await acceptStaffInvite(prisma, token, { userId: ex.userId, email: exUser.email });
    expect((await loadActor(prisma, ex.userId))?.grants).toEqual([{ role: "HUNTER", brandId: brand.id }]);
  });
});

describe("papel Equipe: dá, troca e tira funções (D-TEAMROLES, banco real)", () => {
  async function staff(grants: { role: "GESTAO" | "ENVIO" | "EQUIPE" | "SUPER_ADMIN"; brandId: string | null }[]) {
    const id = randomUUID();
    await prisma.user.create({ data: { id, email: `eq-${id}@example.com`, name: `Pessoa ${id.slice(0, 4)}`, roleGrants: { create: grants } } });
    return id;
  }

  it("só nas marcas dela, nunca super admin nem o próprio papel Equipe; sem convite e sem remover pessoa", async () => {
    const { brand: mine } = await seedBrand(prisma);
    const { brand: other } = await seedBrand(prisma);
    const fatimaId = await staff([{ role: "GESTAO", brandId: mine.id }, { role: "EQUIPE", brandId: mine.id }]);
    const fatima = (await loadActor(prisma, fatimaId))!;
    const pamela = await staff([{ role: "ENVIO", brandId: mine.id }]);

    // Dá, troca e tira na marca dela, com auditoria em nome dela.
    await grantRole(prisma, fatima, { userId: pamela, role: "GESTAO", brandId: mine.id });
    const gestao = await prisma.roleGrant.findFirstOrThrow({ where: { userId: pamela, role: "GESTAO" } });
    await changeRoleGrant(prisma, fatima, { grantId: gestao.id, role: "VIEWER" });
    await revokeRoleGrant(prisma, fatima, gestao.id);
    expect((await loadActor(prisma, pamela))!.grants).toEqual([{ role: "ENVIO", brandId: mine.id }]);
    expect(await prisma.auditLog.count({ where: { actorId: fatimaId, action: { in: ["role.grant", "role.change", "role.revoke"] } } })).toBe(3);

    // Fora da marca dela, super admin e o papel Equipe: só o super admin.
    await expect(grantRole(prisma, fatima, { userId: pamela, role: "ENVIO", brandId: other.id })).rejects.toThrow(/Sem permissão nessa marca/);
    await expect(grantRole(prisma, fatima, { userId: pamela, role: "EQUIPE", brandId: mine.id })).rejects.toThrow(/Só o super admin/);
    await expect(grantRole(prisma, fatima, { userId: pamela, role: "SUPER_ADMIN", brandId: null })).rejects.toThrow();
    const envio = await prisma.roleGrant.findFirstOrThrow({ where: { userId: pamela, role: "ENVIO" } });
    await expect(changeRoleGrant(prisma, fatima, { grantId: envio.id, role: "EQUIPE" })).rejects.toThrow(/Só o super admin/);
    const ownEquipe = await prisma.roleGrant.findFirstOrThrow({ where: { userId: fatimaId, role: "EQUIPE" } });
    await expect(revokeRoleGrant(prisma, fatima, ownEquipe.id)).rejects.toThrow(/Só o super admin/);
    const boss = await staff([{ role: "SUPER_ADMIN", brandId: null }, { role: "GESTAO", brandId: mine.id }]);
    const bossGestao = await prisma.roleGrant.findFirstOrThrow({ where: { userId: boss, role: "GESTAO" } });
    await expect(revokeRoleGrant(prisma, fatima, bossGestao.id)).rejects.toThrow(/outro super admin/);
    const bossSuper = await prisma.roleGrant.findFirstOrThrow({ where: { userId: boss, role: "SUPER_ADMIN" } });
    await expect(revokeRoleGrant(prisma, fatima, bossSuper.id)).rejects.toThrow(/Sem permissão nessa marca/);
    const outsider = await staff([{ role: "ENVIO", brandId: other.id }]);
    const outsiderGrant = await prisma.roleGrant.findFirstOrThrow({ where: { userId: outsider } });
    await expect(changeRoleGrant(prisma, fatima, { grantId: outsiderGrant.id, role: "GESTAO" })).rejects.toThrow(/Sem permissão nessa marca/);
    await expect(createStaffInvite(prisma, fatima, { email: email(), name: "Nova", role: "ENVIO", brandId: mine.id })).rejects.toThrow(/Sem permissão/);
    await expect(disableStaffUser(prisma, fatima, pamela)).rejects.toThrow(/Sem permissão/);

    // A lista dela: só as marcas e as pessoas dela, sem convites.
    const view = await teamOverview(prisma, fatima);
    expect(view.admin).toBe(false);
    expect(view.brands.map((b) => b.id)).toEqual([mine.id]);
    expect(view.users.map((u) => u.id)).not.toContain(outsider);
    expect(view.users.flatMap((u) => u.roleGrants).every((g) => g.brandId === mine.id)).toBe(true);
    expect(view.invites).toEqual([]);
  });

  it("só o super admin dá o papel Equipe", async () => {
    const admin = await superAdmin();
    const { brand } = await seedBrand(prisma);
    const gestora = await staff([{ role: "GESTAO", brandId: brand.id }]);
    await grantRole(prisma, admin, { userId: gestora, role: "EQUIPE", brandId: brand.id });
    expect((await loadActor(prisma, gestora))!.grants).toContainEqual({ role: "EQUIPE", brandId: brand.id });
  });
});

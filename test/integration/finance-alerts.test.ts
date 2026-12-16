import { randomUUID } from "node:crypto";
import { afterAll, describe, expect, it } from "vitest";
import type { EmailMessage } from "@/lib/email/sender";
import { loadActor } from "@/lib/auth/actor";
import { runFinanceAlerts } from "@/lib/notifications/finance";
import { setStaffAlerts } from "@/lib/team/invites";
import { WhatsAppError, type WhatsAppMessage } from "@/lib/notifications/whatsapp";
import { seedBrand, testClient } from "./fixtures";

const prisma = testClient();
afterAll(() => prisma.$disconnect());

async function user(role: "PAGAMENTO" | "GESTAO" | "ENVIO", brandId: string, phone: string | null) {
  const id = randomUUID();
  await prisma.user.create({ data: { id, email: `${id}@x.com`, name: role, phone, roleGrants: { create: { role, brandId } } } });
  return id;
}

describe("avisos do financeiro (D-FINALERT, banco real)", () => {
  it("pedido na hora para Gestão e Pagamento; resumo do dia útil uma vez; Pix só para o Pagamento; fora do horário e fim de semana, nada", async () => {
    const s = await seedBrand(prisma);
    await prisma.brand.update({ where: { id: s.brand.id }, data: { whatsappInstance: "botanika", withdrawalPayByDay: 15 } });
    await prisma.creatorAccount.update({ where: { id: s.account.id }, data: { name: "Ana Exemplo" } });
    const acc2 = await prisma.creatorAccount.create({ data: { name: "Bia Exemplo", email: `${randomUUID()}@x.com` } });
    const c2 = await prisma.creator.create({ data: { brandId: s.brand.id, accountId: acc2.id, categories: ["INFLUENCER"] } });
    const pay = await user("PAGAMENTO", s.brand.id, "31 99111-2222"); // D-TEAMPHONE: como a equipe digita
    const gestao = await user("GESTAO", s.brand.id, null); // sem WhatsApp: só e-mail
    await user("ENVIO", s.brand.id, "5531955556666"); // não recebe
    const wa: WhatsAppMessage[] = [];
    const mail: EmailMessage[] = [];
    const ch = { whatsapp: async (m: WhatsAppMessage) => void wa.push(m), email: async (m: EmailMessage) => (mail.push(m), { id: "x" }), origin: "https://x.test" };
    const mineWa = () => wa.filter((m) => m.brand === s.brand.name);
    const mineMail = () => mail.filter((m) => m.brand?.slug === s.brand.slug);

    const wed = new Date("2026-12-02T13:05:00Z"); // quarta, 10h05 em SP
    await prisma.withdrawal.create({ data: { brandId: s.brand.id, creatorId: s.creator.id, amountCents: 12_345, idempotencyKey: randomUUID(), requestedAt: new Date("2026-12-02T12:00:00Z") } });
    await prisma.withdrawal.create({ data: { brandId: s.brand.id, creatorId: c2.id, amountCents: 50_000, idempotencyKey: randomUUID(), status: "APPROVED", approvedAt: new Date("2026-11-30T15:00:00Z"), approvedById: "x", requestedAt: new Date("2026-11-20T12:00:00Z") } });

    // Fora do horário (7h em SP): nada.
    expect(await runFinanceAlerts(prisma, ch, new Date("2026-12-02T10:00:00Z"))).toBe(0);

    await runFinanceAlerts(prisma, ch, wed);
    // Na hora: o pedido da Ana (o da Bia é antigo e já aprovado).
    const fresh = mineWa().filter((m) => m.kind === "FINANCE_NEW_WITHDRAWAL");
    expect(fresh).toHaveLength(1); // só o Pagamento tem WhatsApp
    expect(fresh[0]!.text).toContain("Ana Exemplo pediu R$");
    expect(fresh[0]!.phone).toBe("5531991112222");
    expect(mineMail().filter((m) => m.subject.startsWith(`${s.brand.name}: novo pedido`)).map((m) => m.to).sort()).toEqual([`${gestao}@x.com`, `${pay}@x.com`].sort());
    // Resumo: Pagamento vê aprovar + Pix; Gestão só aprovar.
    const digestMail = mineMail().filter((m) => m.subject.includes("o que está esperando"));
    expect(digestMail).toHaveLength(2);
    expect(digestMail.find((m) => m.to === `${pay}@x.com`)!.text).toContain("Bia Exemplo");
    expect(digestMail.find((m) => m.to === `${gestao}@x.com`)!.text).not.toContain("Bia Exemplo");

    // De novo no mesmo dia: nada repete.
    const before = mineWa().length + mineMail().length;
    await runFinanceAlerts(prisma, ch, new Date(wed.getTime() + 3_600_000));
    expect(mineWa().length + mineMail().length).toBe(before);

    // Sábado: sem resumo.
    await runFinanceAlerts(prisma, ch, new Date("2026-12-05T13:05:00Z"));
    expect(mineWa().length + mineMail().length).toBe(before);
  });

  it("D-TEAMWAFAIL: WhatsApp recusado grava o motivo, o resumo tenta de novo depois de 30 min só no WhatsApp e o envio certo apaga o motivo", async () => {
    const s = await seedBrand(prisma);
    await prisma.brand.update({ where: { id: s.brand.id }, data: { whatsappInstance: "botanika" } });
    await prisma.withdrawal.create({ data: { brandId: s.brand.id, creatorId: s.creator.id, amountCents: 10_000, idempotencyKey: randomUUID(), status: "APPROVED", approvedAt: new Date("2026-11-30T15:00:00Z"), approvedById: "x", requestedAt: new Date("2026-11-20T12:00:00Z") } });
    const pay = await user("PAGAMENTO", s.brand.id, "31996240000");
    let refuse = true;
    const wa: WhatsAppMessage[] = [];
    const mail: EmailMessage[] = [];
    const ch = {
      whatsapp: async (m: WhatsAppMessage) => { if (refuse && m.brand === s.brand.name) throw new WhatsAppError("O n8n recusou o aviso (400): número sem WhatsApp"); wa.push(m); },
      email: async (m: EmailMessage) => (mail.push(m), { id: "x" }),
      origin: "https://x.test",
    };
    const mine = () => ({ wa: wa.filter((m) => m.brand === s.brand.name).length, mail: mail.filter((m) => m.brand?.slug === s.brand.slug).length });
    const t0 = new Date("2026-12-02T12:00:00Z"); // quarta, 9h em SP

    await runFinanceAlerts(prisma, ch, t0);
    expect(mine()).toEqual({ wa: 0, mail: 1 });
    expect(await prisma.user.findUniqueOrThrow({ where: { id: pay }, select: { whatsappErrorAt: true, whatsappError: true } })).toEqual({ whatsappErrorAt: t0, whatsappError: "O n8n recusou o aviso (400): número sem WhatsApp" });

    // Dentro da espera: nem tenta.
    refuse = false;
    await runFinanceAlerts(prisma, ch, new Date(t0.getTime() + 10 * 60_000));
    expect(mine()).toEqual({ wa: 0, mail: 1 });

    // Passou a espera: só o WhatsApp sai (o e-mail não repete) e o motivo some.
    await runFinanceAlerts(prisma, ch, new Date(t0.getTime() + 31 * 60_000));
    expect(mine()).toEqual({ wa: 1, mail: 1 });
    expect(await prisma.user.findUniqueOrThrow({ where: { id: pay }, select: { whatsappErrorAt: true, whatsappError: true } })).toEqual({ whatsappErrorAt: null, whatsappError: null });

    // Depois disso, nada repete no dia.
    await runFinanceAlerts(prisma, ch, new Date(t0.getTime() + 90 * 60_000));
    expect(mine()).toEqual({ wa: 1, mail: 1 });
  });

  it("D-STAFFMUTE: quem teve os avisos desligados não recebe e-mail nem WhatsApp; ligar de novo volta; só super admin muda", async () => {
    const s = await seedBrand(prisma);
    await prisma.brand.update({ where: { id: s.brand.id }, data: { whatsappInstance: "botanika" } });
    const muted = await user("GESTAO", s.brand.id, "31 99111-3333");
    const other = await user("GESTAO", s.brand.id, null);
    const adminId = randomUUID();
    await prisma.user.create({ data: { id: adminId, email: `${adminId}@x.com`, name: "SA", roleGrants: { create: { role: "SUPER_ADMIN" } } } });
    const admin = (await loadActor(prisma, adminId))!;
    await expect(setStaffAlerts(prisma, (await loadActor(prisma, other))!, muted, false)).rejects.toThrow();
    await setStaffAlerts(prisma, admin, muted, false);
    expect(await prisma.auditLog.count({ where: { action: "staff.alerts", entityId: muted } })).toBe(1);

    const wa: WhatsAppMessage[] = [];
    const mail: EmailMessage[] = [];
    const ch = { whatsapp: async (m: WhatsAppMessage) => void wa.push(m), email: async (m: EmailMessage) => (mail.push(m), { id: "x" }), origin: "https://x.test" };
    const w = await prisma.withdrawal.create({ data: { brandId: s.brand.id, creatorId: s.creator.id, amountCents: 10_000, idempotencyKey: randomUUID(), requestedAt: new Date("2026-12-09T12:00:00Z") } });
    await runFinanceAlerts(prisma, ch, new Date("2026-12-09T13:05:00Z"));
    const mine = () => [...mail.filter((m) => m.brand?.slug === s.brand.slug).map((m) => m.to), ...wa.filter((m) => m.brand === s.brand.name).map((m) => m.phone)];
    expect(mine().sort()).toEqual([`${other}@x.com`, `${other}@x.com`]); // pedido na hora + resumo, só para a outra

    await setStaffAlerts(prisma, admin, muted, true);
    await prisma.withdrawal.update({ where: { id: w.id }, data: { requestedAt: new Date("2026-12-10T12:00:00Z") } });
    await runFinanceAlerts(prisma, ch, new Date("2026-12-10T13:05:00Z"));
    expect(mine()).toContain(`${muted}@x.com`);
    expect(mine()).toContain("5531991113333");
  });
});

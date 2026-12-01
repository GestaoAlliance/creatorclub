import { randomUUID } from "node:crypto";
import { afterAll, describe, expect, it } from "vitest";
import type { EmailMessage } from "@/lib/email/sender";
import { runFinanceAlerts } from "@/lib/notifications/finance";
import type { WhatsAppMessage } from "@/lib/notifications/whatsapp";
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
});

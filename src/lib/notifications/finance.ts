import type { PrismaClient } from "@/generated/prisma/client";
import { dayKey, financeAlertEmail, financeDigest, newWithdrawalAlert, whatsappNumber, type WithdrawalAlertItem } from "@/domain";
import { EmailError, type EmailSender } from "@/lib/email/sender";
import { withdrawBlocks } from "@/lib/payouts/withdraw-blocks";
import { sendTeamWhatsApp, waitingRetry } from "./team-whatsapp";
import { inWhatsAppHours, type WhatsAppSender } from "./whatsapp";

/**
 * D-FINALERT: avisos do financeiro (WhatsApp pela instância da marca e e-mail), das 9h às 20h de São Paulo.
 * (1) Na hora: cada saque pedido vai para a Gestão e o Pagamento da marca. (2) Resumo do dia, em dia útil: o que espera
 * aprovação (Gestão e Pagamento), o Pix a fazer com o prazo e a Abertura com saldo esperando (só Pagamento). Sem
 * pendência, nada sai. `SummaryRun` garante uma vez por pedido/dia, pessoa e canal. Substitui D-WDREMIND.
 */
const TZ = "America/Sao_Paulo";
/** Pedidos de antes do aviso existir não disparam a mensagem "na hora" (entram só no resumo). */
export const FINANCE_ALERT_START = new Date("2026-11-30T12:00:00Z");

type Person = { id: string; name: string; email: string; phone: string | null; pays: boolean; whatsappErrorAt: Date | null };
type Channels = { whatsapp: WhatsAppSender | null; email: EmailSender | null; origin: string | null };

async function claim(prisma: PrismaClient, key: string, brandId: string, userId: string) {
  return (await prisma.summaryRun.createMany({ data: [{ key, brandId, userId }], skipDuplicates: true })).count === 1;
}

async function send(prisma: PrismaClient, ch: Channels, brand: { id: string; name: string; slug: string; whatsappInstance: string | null }, u: Person, key: string, kind: string, msg: { title: string; body: string }, now: Date) {
  let sent = 0;
  const link = ch.origin ? `${ch.origin}/admin/saques` : null;
  const phone = whatsappNumber(u.phone); // D-TEAMPHONE
  if (ch.whatsapp && brand.whatsappInstance && phone && !waitingRetry(u, now) && (await claim(prisma, `${key}:wa:${u.id}`, brand.id, u.id))) {
    const text = [`*${msg.title}*`, msg.body, link].filter(Boolean).join("\n\n");
    if (await sendTeamWhatsApp(prisma, ch.whatsapp, u, { instance: brand.whatsappInstance, phone, text, notificationId: `${key}:wa:${u.id}`, kind, brand: brand.name }, now)) sent++;
    else await prisma.summaryRun.deleteMany({ where: { key: `${key}:wa:${u.id}` } }); // D-TEAMWAFAIL: tenta de novo depois
  }
  if (ch.email && link && (await claim(prisma, `${key}:mail:${u.id}`, brand.id, u.id))) {
    try {
      await ch.email({ ...financeAlertEmail({ brandName: brand.name, name: u.name, title: msg.title, body: msg.body, link }), to: u.email, brand: { slug: brand.slug, name: brand.name }, idempotencyKey: `${key}:mail:${u.id}` });
      sent++;
    } catch (error) {
      await prisma.summaryRun.deleteMany({ where: { key: `${key}:mail:${u.id}` } });
      if (!(error instanceof EmailError)) throw error;
    }
  }
  return sent;
}

const weekday = (now: Date) => new Intl.DateTimeFormat("en-US", { timeZone: TZ, weekday: "short" }).format(now);

export async function runFinanceAlerts(prisma: PrismaClient, ch: Channels, now = new Date()): Promise<number> {
  if (!inWhatsAppHours(now) || (!ch.whatsapp && !ch.email)) return 0;
  const today = dayKey(now, TZ);
  const day = Number(today.slice(8, 10));
  const workday = !["Sat", "Sun"].includes(weekday(now));
  const brands = await prisma.brand.findMany({ where: { archivedAt: null }, select: { id: true, name: true, slug: true, whatsappInstance: true, withdrawalPayByDay: true } });
  let total = 0;
  for (const b of brands) {
    const users = await prisma.user.findMany({
      where: { disabledAt: null, alertsMutedAt: null, roleGrants: { some: { brandId: b.id, role: { in: ["GESTAO", "PAGAMENTO"] } } } },
      select: { id: true, name: true, email: true, phone: true, whatsappErrorAt: true, roleGrants: { where: { brandId: b.id }, select: { role: true } } },
    });
    if (!users.length) continue;
    const people: Person[] = users.map((u) => ({ id: u.id, name: u.name, email: u.email, phone: u.phone, whatsappErrorAt: u.whatsappErrorAt, pays: u.roleGrants.some((g) => g.role === "PAGAMENTO") }));

    // (1) Saques pedidos (desde o início do aviso, nos últimos 3 dias): um aviso por pedido e pessoa.
    const fresh = await prisma.withdrawal.findMany({
      where: { brandId: b.id, status: "REQUESTED", requestedAt: { gte: new Date(Math.max(FINANCE_ALERT_START.getTime(), now.getTime() - 3 * 86_400_000)) } },
      select: { id: true, amountCents: true, method: true, nfCheck: true, creator: { select: { account: { select: { name: true } } } } },
    });
    for (const w of fresh) {
      const msg = newWithdrawalAlert(b.name, { creator: w.creator.account.name, amountCents: w.amountCents, method: w.method, nfCheck: w.nfCheck });
      for (const u of people) total += await send(prisma, ch, b, u, `wd-new:${w.id}`, "FINANCE_NEW_WITHDRAWAL", msg, now);
    }

    // (2) Resumo do dia (dias úteis), montado uma vez por dia e marca (D-EGRESS: não a cada minuto).
    if (!workday) continue;
    // D-TEAMWAFAIL: montado de novo só enquanto falta o WhatsApp de quem já recebeu o resumo do dia por e-mail (fora da
    // espera entre tentativas); quem já recebeu não repete (chave por canal e pessoa).
    const done = new Set((await prisma.summaryRun.findMany({ where: { key: { startsWith: `fin-daily:${b.slug}:${today}:` } }, select: { key: true } })).map((r) => r.key));
    const waPending = (u: Person) => Boolean(ch.whatsapp && b.whatsappInstance && whatsappNumber(u.phone) && !waitingRetry(u, now) && done.has(`fin-daily:${b.slug}:${today}:mail:${u.id}`) && !done.has(`fin-daily:${b.slug}:${today}:wa:${u.id}`));
    if (done.size && !people.some(waPending)) continue;
    const list = async (status: "REQUESTED" | "APPROVED"): Promise<WithdrawalAlertItem[]> =>
      (await prisma.withdrawal.findMany({ where: { brandId: b.id, status }, orderBy: { requestedAt: "asc" }, select: { amountCents: true, creator: { select: { account: { select: { name: true } } } } } })).map((w) => ({ creator: w.creator.account.name, amountCents: w.amountCents }));
    const [approve, pay] = await Promise.all([list("REQUESTED"), list("APPROVED")]);
    const openings = people.some((p) => p.pays) ? [...(await withdrawBlocks(prisma, b.id, now)).values()].filter((x) => x.reasons.includes("LOCKED")).length : 0;
    for (const u of people) {
      const msg = financeDigest(b.name, { approve, pay: u.pays ? pay : [], payBy: b.withdrawalPayByDay, day, openings: u.pays ? openings : 0 });
      if (msg) total += await send(prisma, ch, b, u, `fin-daily:${b.slug}:${today}`, "FINANCE_DAILY", msg, now);
    }
  }
  return total;
}

import type { PrismaClient } from "@/generated/prisma/client";
import { WhatsAppError, type WhatsAppMessage, type WhatsAppSender } from "./whatsapp";

/**
 * D-TEAMWAFAIL (2026-12-02): avisos da equipe pelo WhatsApp (financeiro, envios, estoque, resumo semanal). Quando o
 * WhatsApp recusa, o motivo fica na pessoa (`User.whatsappError`, aparece em Equipe) e a próxima tentativa para ela
 * espera `RETRY_MS`, em vez de bater no n8n a cada minuto. O envio que der certo apaga o motivo.
 */
export const RETRY_MS = 30 * 60_000;

export type TeamPerson = { id: string; whatsappErrorAt?: Date | null };

/** A pessoa teve recusa há menos de `RETRY_MS`: espera antes de tentar de novo. */
export function waitingRetry(u: TeamPerson, now: Date): boolean {
  return Boolean(u.whatsappErrorAt && now.getTime() - u.whatsappErrorAt.getTime() < RETRY_MS);
}

/** Manda; devolve true se o n8n aceitou. Recusa (WhatsAppError) vira motivo gravado; outro erro sobe. */
export async function sendTeamWhatsApp(prisma: PrismaClient, sender: WhatsAppSender, u: TeamPerson, m: WhatsAppMessage, now = new Date()): Promise<boolean> {
  try {
    await sender(m);
  } catch (error) {
    if (!(error instanceof WhatsAppError)) throw error;
    await prisma.user.update({ where: { id: u.id }, data: { whatsappErrorAt: now, whatsappError: error.message.slice(0, 300) } });
    return false;
  }
  if (u.whatsappErrorAt !== null) await prisma.user.updateMany({ where: { id: u.id, whatsappErrorAt: { not: null } }, data: { whatsappErrorAt: null, whatsappError: null } });
  return true;
}

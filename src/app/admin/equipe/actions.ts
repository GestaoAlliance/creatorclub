"use server";

import { headers } from "next/headers";
import { publicOrigin } from "@/lib/site";
import { revalidatePath } from "next/cache";
import { currentActor } from "@/lib/auth/current";
import { db } from "@/lib/db";
import { changeRoleGrant, createStaffInvite, disableStaffUser, grantRole, revokeRoleGrant, revokeStaffInvite, setStaffAlerts, setStaffPhone, TeamError } from "@/lib/team/invites";
import { emailStaffInvite } from "@/lib/team/invite-email";
import { configuredSender } from "@/lib/email/sender";

export type InviteState = { error?: string; link?: string; email?: string | null; mailed?: boolean; mailError?: string } | undefined;

export async function inviteAction(_prev: InviteState, form: FormData): Promise<InviteState> {
  try {
    const actor = await currentActor();
    const { token, invite } = await createStaffInvite(db(), actor, {
      email: form.get("email"),
      name: form.get("name"),
      role: form.get("role"),
      brandId: form.get("brandId"),
      extraBrandIds: form.getAll("extraBrandIds"),
    });
    const origin = publicOrigin(await headers());
    const link = `${origin}/convite/${token}`;
    // D-EMAIL: com remetente configurado, o convite também vai por e-mail.
    const mail = await emailStaffInvite(db(), configuredSender(), { inviteId: invite.id, actorId: actor!.userId, link });
    revalidatePath("/admin/equipe");
    return { link, email: invite.email, ...(mail ? (mail.sent ? { mailed: true } : { mailError: mail.reason }) : {}) };
  } catch (error) {
    if (error instanceof TeamError) return { error: error.message };
    throw error;
  }
}

async function run(fn: () => Promise<void>): Promise<void> {
  try {
    await fn();
  } catch (error) {
    if (!(error instanceof TeamError)) throw error;
    // Erro de regra (ex.: último super admin): a lista recarrega sem mudar nada.
  }
  revalidatePath("/admin/equipe");
}

export async function revokeInviteAction(form: FormData) {
  await run(async () => revokeStaffInvite(db(), await currentActor(), String(form.get("id"))));
}

export async function revokeGrantAction(form: FormData) {
  await run(async () => revokeRoleGrant(db(), await currentActor(), String(form.get("id"))));
}

export async function disableUserAction(form: FormData) {
  await run(async () => disableStaffUser(db(), await currentActor(), String(form.get("id"))));
}

export type GrantState = { error?: string; ok?: string } | undefined;

/** A1b: mais um papel para quem já está na equipe (ex.: Gestão também na VermeFree). */
export async function grantRoleAction(_prev: GrantState, form: FormData): Promise<GrantState> {
  try {
    await grantRole(db(), await currentActor(), { userId: String(form.get("userId") ?? ""), role: form.get("role"), brandId: form.get("brandId") });
    revalidatePath("/admin/equipe");
    return { ok: "Papel adicionado." };
  } catch (error) {
    if (error instanceof TeamError) return { error: error.message };
    throw error;
  }
}

/** D-ROLECHANGE: troca a função de um papel na mesma marca. */
export async function changeRoleAction(_prev: GrantState, form: FormData): Promise<GrantState> {
  try {
    await changeRoleGrant(db(), await currentActor(), { grantId: String(form.get("id") ?? ""), role: form.get("role") });
    revalidatePath("/admin/equipe");
    return { ok: "Função trocada." };
  } catch (error) {
    if (error instanceof TeamError) return { error: error.message };
    throw error;
  }
}

/** M3.4: WhatsApp da pessoa (resumo semanal). */
export async function phoneAction(_prev: GrantState, form: FormData): Promise<GrantState> {
  try {
    await setStaffPhone(db(), await currentActor(), String(form.get("userId") ?? ""), String(form.get("phone") ?? ""));
    revalidatePath("/admin/equipe");
    return { ok: "WhatsApp salvo." };
  } catch (error) {
    if (error instanceof TeamError) return { error: error.message };
    throw error;
  }
}

/** D-STAFFMUTE: liga ou desliga os avisos automáticos da pessoa. */
export async function alertsAction(_prev: GrantState, form: FormData): Promise<GrantState> {
  try {
    const receive = form.get("receive") === "1";
    await setStaffAlerts(db(), await currentActor(), String(form.get("userId") ?? ""), receive);
    revalidatePath("/admin/equipe");
    return { ok: receive ? "Avisos ligados." : "Avisos desligados: não recebe mais e-mail nem WhatsApp do sistema." };
  } catch (error) {
    if (error instanceof TeamError) return { error: error.message };
    throw error;
  }
}

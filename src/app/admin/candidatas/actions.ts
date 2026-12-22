"use server";

import { currentActor } from "@/lib/auth/current";
import { db } from "@/lib/db";
import { approveApplication, ApplicationError, createStaffApplication, rejectApplication, reopenApplication, rejectApplications, type Category } from "@/lib/onboarding/applications";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { staffContext } from "@/lib/staff/context";
import { percentToBps, ReviewError } from "@/lib/coupons/review";
import { createCreatorInvite } from "@/lib/team/creator-invites";
import { TeamError } from "@/lib/team/invites";
import { headers } from "next/headers";
import { publicOrigin } from "@/lib/site";
import { configuredSender } from "@/lib/email/sender";
import { emailCreatorInvite } from "@/lib/team/invite-email";
import { checkCreatorNow, confirmOnboarding, confirmSignedOutside, undoApproval, ContractSendError, sendCreatorContract } from "@/lib/autentique/applications";

export type ApproveState =
  | {
      error?: string;
      ok?: {
        coupon: string; discountBps: number; creatorId: string; link: string | null; inviteError?: string; mail?: string; mailError?: string;
        /** D-SIGNUPACCOUNT: ela criou a senha no cadastro; não há convite, ela entra com o e-mail. */
        loginUrl?: string;
        /** D-D4SIGN: aba Pedidos (passando pelo login) e produto sugerido da marca, para a mensagem de aprovação. */
        ordersUrl?: string;
        suggestion: string | null;
        /** D-CONTRACTFLOW: aprovada esperando o contrato do Autentique (cupom reservado, sem mensagem agora). */
        awaitingContract?: boolean;
      };
    }
  | undefined;

export async function approveAction(_prev: ApproveState, form: FormData): Promise<ApproveState> {
  const actor = await currentActor();
  try {
    const discountBps = percentToBps(String(form.get("discount") ?? ""));
    // F3: o cupom é criado na Shopify primeiro; se ela recusar, nada é gravado e a mensagem pede outro código.
    const r = await approveApplication(db(), actor, {
      applicationId: String(form.get("applicationId") ?? ""),
      couponCode: String(form.get("coupon") ?? ""),
      category: String(form.get("category") ?? "") as Category,
      rateBps: percentToBps(String(form.get("rate") ?? "")),
      discountBps,
      email: String(form.get("email") ?? ""),
      contractTemplateId: String(form.get("contractTemplateId") ?? "") || null,
      ...(form.has("payout") ? { receivesAsIndividual: form.get("payout") === "cpf" } : {}),
      welcomeWithVideos: form.get("welcome") === "videos",
    });
    // Sem revalidatePath aqui: a linha sumiria da aba "Novas" junto com o convite e o botão de WhatsApp. A tela
    // atualiza quando a equipe clica em "Concluir" (router.refresh).
    const origin = publicOrigin(await headers());
    const { brand } = await db().creator.findUniqueOrThrow({ where: { id: r.creatorId }, select: { brand: { select: { slug: true, approvalSuggestion: true } } } });
    const suggestion = brand.approvalSuggestion;
    // D-SIGNUPACCOUNT: quem se cadastrou pelo site já tem senha: sem convite, ela entra pelo login.
    const account = await db().creatorAccount.findUnique({ where: { id: r.accountId }, select: { userId: true } });
    if (account?.userId) {
      // M4.4a (D-BRANDLOGIN): o link de entrar abre com a cara da marca.
      return {
        ok: {
          coupon: r.couponCode, discountBps, creatorId: r.creatorId, link: null, suggestion, awaitingContract: r.awaitingContract,
          loginUrl: `${origin}/entrar?marca=${brand.slug}`, ordersUrl: `${origin}/entrar?next=/portal/${brand.slug}/envios`,
        },
      };
    }
    // O convite sai logo depois; se falhar (ex.: pessoa já tem login), a creator já está criada e o aviso aparece.
    let link: string | null = null;
    let inviteError: string | undefined;
    let mail: string | undefined;
    let mailError: string | undefined;
    try {
      const { token, invite } = await createCreatorInvite(db(), actor, r.accountId);
      link = `${origin}/convite/${token}`;
      // D-EMAIL: com remetente configurado, o convite também vai por e-mail; sem ele, só o link e o WhatsApp.
      const sent = await emailCreatorInvite(db(), configuredSender(), { inviteId: invite.id, actorId: actor!.userId, link });
      if (sent?.sent) mail = sent.to;
      else if (sent) mailError = sent.reason;
    } catch (error) {
      if (!(error instanceof TeamError)) throw error;
      inviteError = error.message;
    }
    return {
      ok: {
        coupon: r.couponCode, discountBps, creatorId: r.creatorId, link, suggestion, awaitingContract: r.awaitingContract,
        ...(inviteError ? { inviteError } : {}), ...(mail ? { mail } : {}), ...(mailError ? { mailError } : {}),
      },
    };
  } catch (error) {
    if (error instanceof ApplicationError || error instanceof ReviewError) return { error: error.message };
    throw error;
  }
}

export type RejectState = { error?: string; ok?: string } | undefined;

/** D-REOPENAPP: recusada volta para Pendentes. */
export async function reopenAction(_prev: RejectState, form: FormData): Promise<RejectState> {
  try {
    await reopenApplication(db(), await currentActor(), String(form.get("applicationId") ?? ""));
    revalidatePath("/admin/candidatas");
    return { ok: "Voltou para Pendentes." };
  } catch (error) {
    if (error instanceof ApplicationError) return { error: error.message };
    throw error;
  }
}

export async function rejectAction(_prev: RejectState, form: FormData): Promise<RejectState> {
  try {
    const r = await rejectApplication(db(), await currentActor(), String(form.get("applicationId") ?? ""), String(form.get("note") ?? ""));
    // Como no aprovar: a tela atualiza no "Concluir", depois do WhatsApp de resposta.
    return { ok: r.cancelled ? "Candidata recusada; contrato cancelado no Autentique." : "Candidata recusada." };
  } catch (error) {
    if (error instanceof ApplicationError) return { error: error.message };
    throw error;
  }
}

/** M4.1 (D-MANUALAPP): recusar as marcadas de uma vez (mesmo motivo opcional para todas). */
export async function rejectManyAction(_prev: RejectState, form: FormData): Promise<RejectState> {
  try {
    const ids = form.getAll("applicationId").map(String).filter(Boolean);
    const r = await rejectApplications(db(), await currentActor(), ids, String(form.get("note") ?? ""));
    revalidatePath("/admin/candidatas");
    const many = r.rejected === 1 ? "1 candidata recusada" : `${r.rejected} candidatas recusadas`;
    return { ok: r.skipped > 0 ? `${many}; ${r.skipped} já tinham sido decididas.` : `${many}.` };
  } catch (error) {
    if (error instanceof ApplicationError) return { error: error.message };
    throw error;
  }
}

export type CreateState = { error?: string } | undefined;

/** M4.1 (D-MANUALAPP): "Nova candidata" pela equipe, na marca escolhida no topo; abre a lista de pendentes. */
export async function createApplicationAction(_prev: CreateState, form: FormData): Promise<CreateState> {
  const actor = await currentActor();
  if (!actor) return { error: "Sem permissão." };
  const brand = (await staffContext(actor)).brand;
  if (!brand) return { error: "Escolha a marca no topo." };
  const f = (k: string) => String(form.get(k) ?? "");
  try {
    await createStaffApplication(db(), actor, brand.id, {
      fullName: f("fullName"), phone: f("phone"), email: f("email"), instagram: f("instagram"), tiktok: f("tiktok"),
      followers: f("followers"), category: f("category") as Category, suggestedCoupon: f("suggestedCoupon"), note: f("note"), birthDate: f("birthDate"), address: f("address"),
    });
  } catch (error) {
    if (error instanceof ApplicationError) return { error: error.message };
    throw error;
  }
  revalidatePath("/admin/candidatas");
  redirect("/admin/candidatas?origem=staff_form");
}

export type ContractState = { error?: string; ok?: string } | undefined;

/** D-CONTRACTFLOW: reenvia o contrato da creator aprovada (o anterior, não assinado, é cancelado no Autentique). */
export async function sendContractAction(_prev: ContractState, form: FormData): Promise<ContractState> {
  try {
    const r = await sendCreatorContract(db(), await currentActor(), String(form.get("creatorId") ?? ""));
    revalidatePath("/admin/candidatas");
    return { ok: `Contrato enviado para ${r?.email}${r?.sandbox ? " (modo teste)" : ""}.${r?.signLink ? " O link vai também pelo WhatsApp da marca." : ""}` };
  } catch (error) {
    if (error instanceof ContractSendError) return { error: error.message };
    throw error;
  }
}

/** D-CONTRACTFLOW: "Conferir agora" (o sistema confere sozinho a cada 5 minutos). */
export async function checkContractAction(_prev: ContractState, form: FormData): Promise<ContractState> {
  try {
    const r = await checkCreatorNow(db(), await currentActor(), String(form.get("creatorId") ?? ""));
    revalidatePath("/admin/candidatas");
    if (r.activated) return { ok: "Contrato assinado: cupom criado, plataforma liberada e mensagem enviada." };
    if (r.signed) return { ok: "Contrato assinado. Agora é o onboarding: depois dele, clique em \"Onboarding feito\" para liberar a plataforma." };
    if (r.rejected) return { ok: "Ela recusou o contrato no Autentique." };
    if (r.errors) return { error: "Não deu para concluir agora; o sistema tenta de novo em 5 minutos." };
    return { ok: "Ainda não assinado." };
  } catch (error) {
    if (error instanceof ContractSendError) return { error: error.message };
    throw error;
  }
}

/** D-CONTRACTLOCK: "Contrato assinado" (assinou fora do Autentique): libera cupom, kit, portal e a mensagem. */
/** D-UNDOAPPROVAL: desfaz a aprovação de quem não assinou (a tela atualiza no "Concluir", depois do WhatsApp). */
export async function undoApprovalAction(_prev: ContractState, form: FormData): Promise<ContractState> {
  try {
    const r = await undoApproval(db(), await currentActor(), String(form.get("creatorId") ?? ""), String(form.get("note") ?? ""));
    return { ok: r.cancelled ? "Aprovação desfeita: contrato cancelado no Autentique, cupom liberado e candidata em Recusadas." : "Aprovação desfeita: cupom liberado e candidata em Recusadas." };
  } catch (error) {
    if (error instanceof ContractSendError) return { error: error.message };
    throw error;
  }
}

export async function signedOutsideAction(_prev: ContractState, form: FormData): Promise<ContractState> {
  try {
    const r = await confirmSignedOutside(db(), await currentActor(), String(form.get("creatorId") ?? ""));
    revalidatePath("/admin/candidatas");
    if ("onboarding" in r && r.onboarding) return { ok: "Contrato marcado como assinado. Falta o onboarding: depois dele, clique em \"Onboarding feito\" para liberar a plataforma." };
    return r.activated ? { ok: "Contrato marcado como assinado: cupom criado, plataforma liberada e mensagem enviada." } : { error: `Contrato marcado como assinado, mas a ativação falhou (${r.error}). O sistema tenta de novo em 5 minutos.` };
  } catch (error) {
    if (error instanceof ContractSendError) return { error: error.message };
    throw error;
  }
}

/** D-ONBOARDFIRST: "Onboarding feito" (depois do contrato assinado): ativa a parceria na hora. */
export async function onboardedAction(_prev: ContractState, form: FormData): Promise<ContractState> {
  try {
    const r = await confirmOnboarding(db(), await currentActor(), String(form.get("creatorId") ?? ""));
    revalidatePath("/admin/candidatas");
    return r.activated
      ? { ok: "Onboarding marcado: cupom criado, plataforma liberada e mensagem enviada." }
      : { error: `Onboarding marcado, mas a ativação falhou (${r.error}). O sistema tenta de novo em 5 minutos.` };
  } catch (error) {
    if (error instanceof ContractSendError) return { error: error.message };
    throw error;
  }
}

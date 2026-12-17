"use server";

import { headers } from "next/headers";
import { publicOrigin } from "@/lib/site";
import { revalidatePath } from "next/cache";
import { currentActor } from "@/lib/auth/current";
import { db } from "@/lib/db";
import { percentToBps, ReviewError } from "@/lib/coupons/review";
import { changeRate, ProfileError, setCreatorCategories, setCreatorStatus, updateContact, updateProfile, type CreatorStatusValue } from "@/lib/creators/profile";
import { createCreatorInvite } from "@/lib/team/creator-invites";
import { emailCreatorInvite } from "@/lib/team/invite-email";
import { configuredSender } from "@/lib/email/sender";
import { AdjustError, brlToCents, createAdjustment } from "@/lib/commission/adjust";
import { TeamError } from "@/lib/team/invites";
import { markReviewed, OpeningError } from "@/lib/withdrawals/opening";
import { correctRateSinceStart, RateFixError } from "@/lib/commission/rate-fix";
import { ContractError, updateChecklist } from "@/lib/creators/contract";
import { CouponCreateError, createCouponInShopify } from "@/lib/coupons/create";
import { changeCouponDiscount, DiscountChangeError } from "@/lib/coupons/discount";
import { addUgcVideo, removeUgcVideo, setUgcVideoGoal, UgcError } from "@/lib/creators/ugc";
import { formatBRL } from "@/domain";
import { addCreatorNote, NoteError } from "@/lib/creators/timeline";
import { addCreatorTag, removeCreatorTag, TagError } from "@/lib/creators/tags";
import { archiveCreator, ArchiveError, unarchiveCreator } from "@/lib/creators/archive";
import { ApplicationError } from "@/lib/onboarding/applications";
import { returnResultText, returnToApplications } from "@/lib/onboarding/return";
import { ContractLockError, lockResultText, lockUntilSigned, unlockContract } from "@/lib/contracts/lock";
import { OriginError, setCreatorOrigin } from "@/lib/creators/origin";
import { supabaseAdmin } from "@/lib/supabase/admin";
import { assertCanAttach, assertUploadId, attachAndRelease, CONTRACT_BUCKET, ContractFileError, contractFilePath, MAX_CONTRACT_BYTES } from "@/lib/contracts/attachment";
import { ContractSendError } from "@/lib/autentique/applications";
import { changePixKey, PixError } from "@/lib/creators/pix";
import { CompanyOwnerError, setCompanyOwner } from "@/lib/creators/company-owner";
import { ShipmentError, staffUpdateAddress } from "@/lib/shipments/shipments";
import { cancelTermination, scheduleTermination, sendDistrato, TerminationError } from "@/lib/creators/termination";

export type State = { error?: string; ok?: string; link?: string } | undefined;

async function run(id: string, fn: () => Promise<State | void>, ok: string): Promise<State> {
  try {
    const r = await fn();
    revalidatePath(`/admin/creators/${id}`);
    return r ?? { ok };
  } catch (error) {
    if (error instanceof ProfileError || error instanceof ReviewError || error instanceof TeamError || error instanceof AdjustError || error instanceof OpeningError || error instanceof RateFixError || error instanceof ContractError || error instanceof CouponCreateError || error instanceof UgcError || error instanceof NoteError || error instanceof DiscountChangeError || error instanceof TagError || error instanceof ArchiveError || error instanceof OriginError || error instanceof ContractFileError || error instanceof ContractSendError || error instanceof PixError || error instanceof CompanyOwnerError || error instanceof ShipmentError || error instanceof TerminationError) {
      return { error: error.message };
    }
    throw error;
  }
}

export async function contactAction(_p: State, form: FormData): Promise<State> {
  const id = String(form.get("creatorId"));
  return run(id, async () => updateContact(db(), await currentActor(), id, {
    name: String(form.get("name") ?? ""),
    email: String(form.get("email") ?? ""),
    phone: String(form.get("phone") ?? ""),
    instagram: String(form.get("instagram") ?? ""),
    tiktok: String(form.get("tiktok") ?? ""),
    birthDate: String(form.get("birthDate") ?? ""),
  }), "Contato salvo.");
}

export async function statusAction(_p: State, form: FormData): Promise<State> {
  const id = String(form.get("creatorId"));
  return run(id, async () => setCreatorStatus(db(), await currentActor(), id, String(form.get("status")) as CreatorStatusValue), "Situação salva.");
}

export async function categoriesAction(_p: State, form: FormData): Promise<State> {
  const id = String(form.get("creatorId"));
  return run(id, async () => setCreatorCategories(db(), await currentActor(), id, form.getAll("category").map(String)), "Tipo salvo. Regra de liberação nova vale a partir do próximo fechamento.");
}

export async function rateAction(_p: State, form: FormData): Promise<State> {
  const id = String(form.get("creatorId"));
  return run(id, async () => changeRate(db(), await currentActor(), id, percentToBps(String(form.get("rate") ?? ""))), "Taxa nova vale a partir de agora.");
}

export async function rateFixAction(_p: State, form: FormData): Promise<State> {
  const id = String(form.get("creatorId") ?? "");
  return run(id, async () => {
    const r = await correctRateSinceStart(db(), await currentActor(), id, percentToBps(String(form.get("rate") ?? "")));
    return { ok: `Taxa corrigida desde o início: ${r.orders} pedido(s), diferença de ${formatBRL(r.deltaCents)} no extrato.` };
  }, "");
}

const triState = (v: FormDataEntryValue | null) => (v === "sim" ? true : v === "nao" ? false : null);
const dayOrNull = (v: FormDataEntryValue | null) => (typeof v === "string" && v.trim() ? v.trim() : null);

export async function checklistAction(_p: State, form: FormData): Promise<State> {
  const id = String(form.get("creatorId") ?? "");
  return run(
    id,
    async () => {
      const r = await updateChecklist(db(), await currentActor(), id, {
        start: dayOrNull(form.get("start")),
        end: dayOrNull(form.get("end")),
        contractSigned: triState(form.get("contractSigned")),
        couponRegistered: triState(form.get("couponRegistered")),
        followsOnInstagram: triState(form.get("followsOnInstagram")),
        inGroup: triState(form.get("inGroup")),
        tagged: triState(form.get("tagged")),
        note: String(form.get("note") ?? ""),
        templateId: String(form.get("templateId") ?? "") || null,
        receivesAsIndividual: form.get("receivesAsIndividual") === "pf",
      });
      return { ok: r.end ? `Salvo. Contrato até ${r.end.split("-").reverse().join("/")}.` : "Salvo." };
    },
    "",
  );
}

export async function inviteAction(_p: State, form: FormData): Promise<State> {
  const id = String(form.get("creatorId"));
  return run(id, async () => {
    const actor = await currentActor();
    const { token, invite } = await createCreatorInvite(db(), actor, String(form.get("accountId")));
    const origin = publicOrigin(await headers());
    const link = `${origin}/convite/${token}`;
    // D-EMAIL: com remetente configurado, o convite também vai por e-mail; sem ele, só o link na tela.
    const mail = await emailCreatorInvite(db(), configuredSender(), { inviteId: invite.id, actorId: actor!.userId, link });
    if (!mail) return { link };
    return mail.sent ? { link, ok: `Convite enviado por e-mail para ${mail.to}.` } : { link, error: `O e-mail não foi enviado (${mail.reason}) Mande o link pelo WhatsApp.` };
  }, "");
}

export async function adjustAction(_p: State, form: FormData): Promise<State> {
  const id = String(form.get("creatorId"));
  return run(id, async () => {
    const r = await createAdjustment(db(), await currentActor(), {
      creatorId: id,
      amountCents: brlToCents(String(form.get("amount") ?? "")),
      reason: String(form.get("reason") ?? ""),
      requestId: String(form.get("requestId") ?? ""),
    });
    return { ok: r.created ? "Ajuste lançado no extrato." : "Este ajuste já tinha sido lançado." };
  }, "");
}

export async function reviewedAction(_p: State, form: FormData): Promise<State> {
  const id = String(form.get("creatorId"));
  return run(id, async () => markReviewed(db(), await currentActor(), id), "Conferência registrada.");
}

export async function couponCreateAction(_p: State, form: FormData): Promise<State> {
  const id = String(form.get("creatorId") ?? "");
  return run(
    id,
    async () => {
      const r = await createCouponInShopify(db(), await currentActor(), {
        creatorId: id,
        code: String(form.get("code") ?? ""),
        discountBps: percentToBps(String(form.get("discount") ?? "")),
      });
      return { ok: `Cupom ${r.code} criado na Shopify e ligado à creator.` };
    },
    "",
  );
}

export async function ugcVideoAction(_p: State, form: FormData): Promise<State> {
  const id = String(form.get("creatorId") ?? "");
  return run(id, async () => {
    await addUgcVideo(db(), await currentActor(), {
      creatorId: id,
      url: String(form.get("url") ?? ""),
      day: String(form.get("day") ?? ""),
      product: String(form.get("product") ?? ""),
    });
  }, "Vídeo registrado.");
}

export async function ugcVideoRemoveAction(_p: State, form: FormData): Promise<State> {
  const id = String(form.get("creatorId") ?? "");
  return run(id, async () => removeUgcVideo(db(), await currentActor(), String(form.get("videoId") ?? "")), "Vídeo retirado da contagem.");
}

export async function ugcGoalAction(_p: State, form: FormData): Promise<State> {
  const id = String(form.get("creatorId") ?? "");
  return run(id, async () => setUgcVideoGoal(db(), await currentActor(), id, Number(String(form.get("goal") ?? "").trim() || NaN)), "Meta salva.");
}

/** M0.2: observação da equipe na linha do tempo (só a equipe vê). */
export async function noteAction(_p: State, form: FormData): Promise<State> {
  const id = String(form.get("creatorId"));
  return run(id, async () => void (await addCreatorNote(db(), await currentActor(), id, String(form.get("body") ?? ""))), "Observação salva.");
}

/**
 * Comissão e desconto juntos, no topo da ficha (D-RATEDISCOUNT). O desconto vai primeiro (Shopify); a comissão vale
 * para pedidos pagos daqui pra frente. Se o desconto passar e a comissão não, a mensagem diz o que ficou salvo.
 */
export async function pricingAction(_p: State, form: FormData): Promise<State> {
  const id = String(form.get("creatorId") ?? "");
  const rate = form.get("rate");
  const discount = form.get("discount");
  return run(id, async () => {
    const actor = await currentActor();
    const done: string[] = [];
    if (typeof discount === "string" && discount.trim()) {
      const r = await changeCouponDiscount(db(), actor, { creatorId: id, discountBps: percentToBps(discount) });
      if (r.changed) done.push(`desconto do cupom ${r.code} mudado na Shopify`);
    }
    if (typeof rate === "string" && rate.trim()) {
      try {
        const before = await db().commissionPolicy.findFirst({ where: { creatorId: id, validTo: null }, select: { rateBps: true } });
        const rateBps = percentToBps(rate);
        await changeRate(db(), actor, id, rateBps);
        if (!before) done.push("comissão definida, vale para pedidos pagos a partir de agora"); // D-FIRSTRATE
        else if (before.rateBps !== rateBps) done.push("comissão nova vale para pedidos pagos a partir de agora");
      } catch (error) {
        if (done.length && (error instanceof ProfileError || error instanceof ReviewError)) return { error: `Desconto salvo, mas a comissão não: ${error.message}` };
        throw error;
      }
    }
    return { ok: done.length ? `Salvo: ${done.join("; ")}.` : "Nada mudou." };
  }, "");
}

/** M4.2 (D-TAGS): marcar e tirar tags da creator. */
export async function addTagAction(_p: State, form: FormData): Promise<State> {
  const id = String(form.get("creatorId") ?? "");
  return run(id, async () => {
    const tag = await addCreatorTag(db(), await currentActor(), id, String(form.get("tag") ?? ""));
    return { ok: `Tag "${tag.name}" marcada.` };
  }, "Tag marcada.");
}

export async function removeTagAction(_p: State, form: FormData): Promise<State> {
  const id = String(form.get("creatorId") ?? "");
  return run(id, async () => removeCreatorTag(db(), await currentActor(), id, String(form.get("tagId") ?? "")), "Tag retirada.");
}

/** M4.3 (D-PROFILEFIELDS): perfil opcional (nichos, redes, mídia kit; alergias e registro saíram das telas em D-NOALLERGY). */
export async function profileAction(_p: State, form: FormData): Promise<State> {
  const id = String(form.get("creatorId") ?? "");
  const f = (k: string) => String(form.get(k) ?? "");
  return run(id, async () => updateProfile(db(), await currentActor(), id, {
    niches: form.getAll("niches").map(String), youtube: f("youtube"), kwai: f("kwai"), mediaKitUrl: f("mediaKitUrl"),
  }), "Perfil salvo.");
}

/** D-ARCHIVECREATOR: arquivar (some das telas, cupom encerrado na Shopify) ou desarquivar. */
export async function archiveAction(_p: State, form: FormData): Promise<State> {
  const id = String(form.get("creatorId") ?? "");
  const undo = form.get("undo") === "1";
  return run(id, async () => (undo ? unarchiveCreator(db(), await currentActor(), id) : archiveCreator(db(), await currentActor(), id)), undo ? "Desarquivada: voltou como Pausada, com o cupom valendo." : "Arquivada.");
}

/** D-ORIGIN: a Gestão marca de onde veio quem não tem inscrição (importadas). */
export async function originAction(_p: State, form: FormData): Promise<State> {
  const id = String(form.get("creatorId") ?? "");
  return run(
    id,
    async () => setCreatorOrigin(db(), await currentActor(), id, { kind: String(form.get("kind") ?? ""), hunterId: String(form.get("hunterId") ?? "") || null, note: String(form.get("note") ?? "") }),
    "Origem salva.",
  );
}

/** D-CONTRACTFILE: link de envio de uso único para o PDF ir direto do navegador ao bucket privado (a Vercel limita o corpo). */
export async function prepareContractUpload(creatorId: string, uploadId: string): Promise<{ ok: true; signedUrl: string } | { ok: false; error: string }> {
  try {
    assertUploadId(uploadId);
    const { brandId } = await assertCanAttach(db(), await currentActor(), creatorId);
    const { data, error } = await supabaseAdmin().storage.from(CONTRACT_BUCKET).createSignedUploadUrl(contractFilePath(brandId, creatorId, uploadId), { upsert: true });
    if (error || !data) throw new Error(error?.message ?? "sem link");
    return { ok: true, signedUrl: data.signedUrl };
  } catch (error) {
    if (error instanceof ContractFileError) return { ok: false, error: error.message };
    console.error("contract-file.prepare", error);
    return { ok: false, error: "Não foi possível preparar o envio. Tente de novo em instantes." };
  }
}

/** D-CONTRACTFILE: confere o PDF que chegou ao bucket e anexa na ficha. */
export async function attachContractAction(_p: State, form: FormData): Promise<State> {
  const id = String(form.get("creatorId") ?? "");
  const uploadId = String(form.get("uploadId") ?? "");
  return run(id, async () => {
    assertUploadId(uploadId);
    const actor = await currentActor();
    const { brandId } = await assertCanAttach(db(), actor, id);
    const { data, error } = await supabaseAdmin().storage.from(CONTRACT_BUCKET).download(contractFilePath(brandId, id, uploadId));
    if (error || !data) throw new ContractFileError("O arquivo não chegou. Envie o PDF de novo.");
    if (data.size > MAX_CONTRACT_BYTES) throw new ContractFileError("O PDF passa de 10 MB.");
    // D-ATTACHRELEASE: quem esperava assinar e teve o contrato assinado anexado é liberada na hora (como "Já assinou").
    const r = await attachAndRelease(db(), actor, id, uploadId, new Uint8Array(await data.arrayBuffer()));
    if (r.released) {
      revalidatePath("/admin/candidatas");
      return r.activated
        ? { ok: "Contrato anexado e parceria liberada: cupom criado, plataforma liberada e mensagem enviada." }
        : { ok: `Contrato anexado e marcado como assinado. A ativação falhou agora (${r.error}); o sistema tenta de novo em 5 minutos.` };
    }
  }, "Contrato anexado. Ela já vê no portal.");
}

/** D-PIXCHANGE: a equipe troca a chave Pix, com o motivo. */
export async function pixAction(_p: State, form: FormData): Promise<State> {
  const id = String(form.get("creatorId"));
  return run(id, async () => {
    const r = await changePixKey(db(), { kind: "staff", actor: await currentActor(), reason: String(form.get("reason") ?? "") }, id, String(form.get("pixKey") ?? ""));
    return { ok: `Chave trocada para ${r.masked}. A creator recebe um aviso.` };
  }, "Chave trocada.");
}

/** D-COMPANYOWNER: dona do CNPJ quando a empresa é de outra pessoa (os 3 campos vazios = a creator é a dona). */
export async function companyOwnerAction(_p: State, form: FormData): Promise<State> {
  const id = String(form.get("creatorId"));
  const f = (k: string) => String(form.get(k) ?? "");
  return run(id, async () => {
    const owner = await setCompanyOwner(db(), await currentActor(), id, { name: f("ownerName"), cpf: f("ownerCpf"), email: f("ownerEmail") });
    return { ok: owner ? "Dona do CNPJ salva. O próximo contrato vai para as duas assinarem." : "Dona do CNPJ removida: o contrato volta a ir só para a creator." };
  }, "Salvo.");
}

/** D-ADDRSTAFF: a Gestão ou o Envio corrige o endereço. */
export async function addressAction(_p: State, form: FormData): Promise<State> {
  const id = String(form.get("creatorId"));
  const f = (k: string) => String(form.get(k) ?? "");
  return run(id, async () => {
    revalidatePath("/admin/envios");
    const r = await staffUpdateAddress(db(), await currentActor(), id, { zip: f("zip"), street: f("street"), number: f("number"), complement: f("complement"), district: f("district"), city: f("city"), state: f("state") }, form.get("alsoPending") === "on");
    return { ok: r.pendingUpdated ? `Endereço salvo e trocado em ${r.pendingUpdated} ${r.pendingUpdated === 1 ? "envio ainda não enviado" : "envios ainda não enviados"}.` : "Endereço salvo." };
  }, "Endereço salvo.");
}

/** D-DISTRATO: encerrar a parceria (data hoje ou futura), desfazer antes da data, ou mandar o distrato depois. */
export async function terminationAction(_p: State, form: FormData): Promise<State> {
  const id = String(form.get("creatorId") ?? "");
  const op = String(form.get("op") ?? "");
  if (op === "cancel") return run(id, async () => cancelTermination(db(), await currentActor(), id), "Encerramento desfeito: o cupom volta a valer.");
  if (op === "send") {
    return run(id, async () => {
      const r = await sendDistrato(db(), await currentActor(), String(form.get("terminationId") ?? ""));
      return { ok: `Distrato enviado para ${r?.email ?? "o e-mail dela"} pelo Autentique.` };
    }, "Distrato enviado.");
  }
  return run(id, async () => {
    const r = await scheduleTermination(db(), await currentActor(), id, String(form.get("endDay") ?? ""), {}, { sendDistrato: form.get("distrato") === "on" });
    return { ok: r.immediate ? "Parceria encerrada agora: ela já está Desligada." : "Encerramento agendado." };
  }, "Encerramento agendado.");
}

/** D-RETURNAPP: volta para Candidatas (sem contrato, cupom, venda nem envio); fica Pausada até a nova aprovação. */
export async function returnAction(_p: State, form: FormData): Promise<State> {
  const id = String(form.get("creatorId") ?? "");
  try {
    const r = await returnToApplications(db(), await currentActor(), [id]);
    revalidatePath(`/admin/creators/${id}`);
    revalidatePath("/admin/candidatas");
    return returnResultText(r.returned.length, r.skipped);
  } catch (error) {
    if (error instanceof ApplicationError) return { error: error.message };
    throw error;
  }
}

/** D-SIGNLOCK: bloqueia o portal até ela assinar um contrato (libera sozinho na assinatura). */
export async function lockAction(_p: State, form: FormData): Promise<State> {
  const id = String(form.get("creatorId") ?? "");
  try {
    const r = await lockUntilSigned(db(), await currentActor(), [id]);
    revalidatePath(`/admin/creators/${id}`);
    return lockResultText(r.locked.length, r.skipped);
  } catch (error) {
    if (error instanceof ContractLockError) return { error: error.message };
    throw error;
  }
}

/** D-SIGNLOCK: a Gestão libera na mão (ex.: contrato assinado fora do Autentique). */
export async function unlockAction(_p: State, form: FormData): Promise<State> {
  const id = String(form.get("creatorId") ?? "");
  try {
    await unlockContract(db(), await currentActor(), id);
    revalidatePath(`/admin/creators/${id}`);
    return { ok: "Acesso liberado." };
  } catch (error) {
    if (error instanceof ContractLockError) return { error: error.message };
    throw error;
  }
}

/** D-SIGNLOCK: o mesmo botão da ficha bloqueia ou libera (campo `mode`). */
export async function lockToggleAction(p: State, form: FormData): Promise<State> {
  return form.get("mode") === "unlock" ? unlockAction(p, form) : lockAction(p, form);
}

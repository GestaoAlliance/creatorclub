"use client";

import { FileSignature, RefreshCw, Users } from "lucide-react";
import { useActionState, useState } from "react";
import { Msg } from "@/components/ui/msg";
import { badge, ui } from "@/components/ui/styles";
import { contractBadge, contractLinkNote, rejectionMessage } from "@/domain";
import { checkContractAction, onboardedAction, sendContractAction, signedOutsideAction, undoApprovalAction } from "./actions";
import { Done, WhatsAppButton } from "./forms";

const when = (d: Date) => d.toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo", day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" });
const pct = (bps: number) => (bps / 100).toLocaleString("pt-BR", { maximumFractionDigits: 2 });

export type ContractInfo = {
  status: "SENT" | "SIGNED" | "REJECTED" | "CANCELLED";
  sandbox: boolean;
  sentAt: Date;
  signedAt: Date | null;
  rejectedAt: Date | null;
  rejectReason: string | null;
  signLink: string | null;
  linkSentAt: Date | null;
  lastCheckedAt: Date | null;
  lastError: string | null;
  coupon: string | null;
  discountBps: number | null;
  rateBps: number | null;
  templateName: string;
  category: string;
  /** A marca tem WhatsApp ligado (D-LINKCHANNEL). */
  whatsapp: boolean;
};

/**
 * Contrato pelo Autentique depois da aprovação (D-CONTRACTFLOW): situação, link de assinatura, conferir agora e
 * reenviar (cancela o contrato ainda não assinado e manda de novo, com os valores da aprovação).
 */
type ContractBoxProps = {
  creatorId: string;
  contract: ContractInfo | null;
  error: string | null;
  awaiting: { signed: boolean; onboarding?: boolean } | null;
  canManage: boolean;
  person: { name: string; phone: string | null; brand: string };
};

export function ContractBox(p: ContractBoxProps) {
  // D-ONBOARDFIRST: contrato assinado e esperando o onboarding: a caixa mostra o botão do onboarding.
  // Assinado e ainda travado: esperando o onboarding, ou o onboarding foi marcado e a ativação falhou (tentar de novo).
  return p.awaiting?.signed ? <OnboardingBox creatorId={p.creatorId} canManage={p.canManage} person={p.person} retry={!p.awaiting.onboarding} /> : <ContractDetails {...p} />;
}

function ContractDetails(p: ContractBoxProps) {
  const c = p.contract;
  const b = p.awaiting?.signed && c?.status === "SIGNED" ? { label: "assinado: ativando a parceria", tone: "amber" as const } : !p.awaiting && c?.status === "SIGNED" ? { label: "parceria ativa", tone: "green" as const } : contractBadge(c, p.error);
  const [check, checkAction, checking] = useActionState(checkContractAction, undefined);
  const [send, sendAction, sending] = useActionState(sendContractAction, undefined);
  const [outside, outsideAction, confirming] = useActionState(signedOutsideAction, undefined);
  const canSend = p.canManage && p.awaiting !== null && !p.awaiting.signed;
  return (
    <section className={`${ui.inset} flex flex-col gap-2 text-sm`}>
      <p className="flex flex-wrap items-center gap-2">
        <FileSignature className="size-4 text-stone-500" />
        <span className="font-medium">Contrato (Autentique)</span>
        <span className={badge[b.tone]}>{b.label}</span>
        {c?.sandbox && <span className={badge.neutral}>modo teste</span>}
      </p>
      {!c && p.error && <p className="text-red-800 dark:text-red-300">Não saiu sozinho: {p.error}</p>}
      {!c && !p.error && <p className={ui.hint}>O contrato sai sozinho em até 1 minuto depois da aprovação.</p>}
      {c && (
        <>
          <p className={ui.hint}>
            {c.templateName} · cupom <span className="font-mono">{c.coupon}</span> · comissão {c.rateBps !== null ? `${pct(c.rateBps)}%` : "—"} · desconto {c.discountBps !== null ? `${pct(c.discountBps)}%` : "—"}
          </p>
          <p className={ui.hint}>
            Enviado em {when(c.sentAt)}
            {contractLinkNote(c, c.whatsapp, when)}
            {c.signedAt && ` · assinado em ${when(c.signedAt)}`}
            {c.rejectedAt && ` · recusado em ${when(c.rejectedAt)}${c.rejectReason ? ` (“${c.rejectReason}”)` : ""}`}
            {c.status === "SENT" && c.lastCheckedAt && ` · conferido em ${when(c.lastCheckedAt)}`}
          </p>
          {c.lastError && <p className="text-xs text-amber-800 dark:text-amber-300">Último aviso: {c.lastError}</p>}
          {c.status === "SENT" && c.signLink && (
            <p className="text-xs">
              Link de assinatura: <a href={c.signLink} target="_blank" rel="noopener noreferrer" className={ui.link}>{c.signLink}</a>
            </p>
          )}
        </>
      )}
      {p.canManage && p.awaiting && (
        <div className="flex flex-wrap items-center gap-2">
          {(c?.status === "SENT" || p.awaiting.signed) && (
            <form action={checkAction}>
              <input type="hidden" name="creatorId" value={p.creatorId} />
              <button className={`${ui.ghostSm} inline-flex items-center gap-1.5`} disabled={checking}>
                <RefreshCw className="size-3.5" /> {checking ? "Conferindo…" : "Conferir agora"}
              </button>
            </form>
          )}
          {/* D-CONTRACTLOCK: assinou fora do Autentique (ex.: D4Sign) ou a marca ainda não tem Autentique. */}
          {canSend && (
            <form action={outsideAction} onSubmit={(e) => { if (!confirm("Confirmar que ela já assinou o contrato? Isso cria o cupom, libera a plataforma e manda a mensagem.")) e.preventDefault(); }}>
              <input type="hidden" name="creatorId" value={p.creatorId} />
              <button className={ui.ghostSm} disabled={confirming}>{confirming ? "Liberando…" : "Contrato assinado (fora do Autentique)"}</button>
            </form>
          )}
          {canSend && (
            <form action={sendAction}>
              <input type="hidden" name="creatorId" value={p.creatorId} />
              <button className={ui.btnSm} disabled={sending}>{sending ? "Enviando…" : c?.status === "SENT" ? "Reenviar contrato" : "Enviar contrato"}</button>
            </form>
          )}
        </div>
      )}
      {canSend && <UndoApproval creatorId={p.creatorId} person={p.person} />}
      <Msg state={check} />
      <Msg state={send} />
      <Msg state={outside} />
    </section>
  );
}

/** D-ONBOARDFIRST: contrato assinado, esperando o onboarding com a equipe. "Onboarding feito" ativa a parceria na hora. */
function OnboardingBox(p: { creatorId: string; canManage: boolean; retry: boolean; person: { name: string; phone: string | null; brand: string } }) {
  const [state, action, pending] = useActionState(onboardedAction, undefined);
  return (
    <section className={`${ui.inset} flex flex-col gap-2 text-sm`}>
      <p className="flex flex-wrap items-center gap-2">
        <Users className="size-4 text-stone-500" />
        <span className="font-medium">Onboarding</span>
        <span className={badge.amber}>{p.retry ? "contrato assinado · ativando" : "contrato assinado · aguardando onboarding"}</span>
      </p>
      <p className={ui.hint}>
        {p.retry
          ? "Contrato assinado. A ativação (cupom na Shopify) não terminou: tente de novo."
          : "Contrato assinado e cupom reservado. Depois do onboarding, \"Onboarding feito\" cria o cupom na Shopify, libera o produto de boas-vindas, abre a plataforma e manda a mensagem."}
      </p>
      {p.canManage && !state?.ok && (
        <form action={action} onSubmit={(e) => { if (!p.retry && !confirm(`Confirmar que ${p.person.name} já fez o onboarding? Isso cria o cupom, libera a plataforma e manda a mensagem.`)) e.preventDefault(); }}>
          <input type="hidden" name="creatorId" value={p.creatorId} />
          <button className={`${ui.btnSm} self-start`} disabled={pending}>{pending ? "Marcando…" : p.retry ? "Tentar ativar de novo" : "Onboarding feito"}</button>
        </form>
      )}
      <Msg state={state} />
    </section>
  );
}

/** D-UNDOAPPROVAL: não assinou → desfaz (contrato cancelado, cupom liberado, Desligada, Recusadas) e abre a recusa no WhatsApp. */
function UndoApproval(p: { creatorId: string; person: { name: string; phone: string | null; brand: string } }) {
  const [state, action, pending] = useActionState(undoApprovalAction, undefined);
  const [open, setOpen] = useState(false);
  if (state?.ok)
    return (
      <Done>
        <p>{p.person.name}: {state.ok}</p>
        <WhatsAppButton phone={p.person.phone} label="Abrir WhatsApp com a recusa" text={rejectionMessage({ name: p.person.name, brand: p.person.brand })} />
      </Done>
    );
  if (!open)
    return (
      <button type="button" className={`${ui.ghostSm} self-start text-red-800 dark:text-red-300`} onClick={() => setOpen(true)}>
        Desistiu (não vai assinar)
      </button>
    );
  return (
    <form action={action} className="flex flex-col gap-1.5">
      <input type="hidden" name="creatorId" value={p.creatorId} />
      <p className={ui.hint}>O contrato é cancelado no Autentique, o cupom reservado fica livre, ela fica Desligada (nada é apagado) e a candidatura vai para Recusadas.</p>
      <div className="flex flex-wrap gap-2">
        <input name="note" required maxLength={300} defaultValue="Desistiu do contrato" placeholder="Motivo (só a equipe vê)" className={`${ui.inputSm} min-w-0 flex-1`} />
        <button className={ui.dangerSm} disabled={pending}>{pending ? "Desfazendo…" : "Confirmar desistência"}</button>
        <button type="button" className={ui.ghostSm} onClick={() => setOpen(false)}>Voltar</button>
      </div>
      <Msg state={state} />
    </form>
  );
}

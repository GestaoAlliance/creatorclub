"use client";

import { Tag as TagIcon, X } from "lucide-react";
import { useActionState, useEffect, useState } from "react";
import { pricingAction, adjustAction, checklistAction, contactAction, couponCreateAction, inviteAction, categoriesAction, rateAction, rateFixAction, reviewedAction, statusAction, ugcGoalAction, ugcVideoAction, ugcVideoRemoveAction, type State, noteAction, addTagAction, removeTagAction, profileAction, archiveAction, returnAction, terminationAction, lockToggleAction } from "./actions";

import { Msg } from "@/components/ui/msg";
import { CREATOR_CATEGORIES, CREATOR_CATEGORY_LABEL, NICHES } from "@/domain";
import { ui } from "@/components/ui/styles";

const input = ui.input;
const btn = `${ui.btn} self-start`;

export function ContactForm(p: { creatorId: string; name: string; email: string; phone: string | null; fakeEmail: boolean; instagram: string | null; tiktok: string | null; birthDate: string | null }) {
  const [state, action, pending] = useActionState(contactAction, undefined);
  return (
    <form action={action} className="flex flex-col gap-3">
      <input type="hidden" name="creatorId" value={p.creatorId} />
      <label className={ui.label}>Nome<input className={input} name="name" defaultValue={p.name} required /></label>
      <label className={ui.label}>E-mail
        <input className={input} name="email" type="email" defaultValue={p.fakeEmail ? "" : p.email} placeholder={p.fakeEmail ? "e-mail real (o do app antigo era falso)" : ""} required />
      </label>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className={ui.label}>Telefone<input className={input} name="phone" defaultValue={p.phone ?? ""} /></label>
        <label className={ui.label}>Data de nascimento<input className={input} name="birthDate" type="date" defaultValue={p.birthDate ?? ""} /></label>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className={ui.label}>Instagram<input className={input} name="instagram" defaultValue={p.instagram ?? ""} placeholder="@ dela" autoCapitalize="none" /></label>
        <label className={ui.label}>TikTok<input className={input} name="tiktok" defaultValue={p.tiktok ?? ""} placeholder="@ dela (se tiver)" autoCapitalize="none" /></label>
      </div>
      <Msg state={state} />
      <button className={btn} disabled={pending}>Salvar contato</button>
    </form>
  );
}

export function StatusForm({ creatorId, status, labels }: { creatorId: string; status: string; labels: Record<string, string> }) {
  const [state, action, pending] = useActionState(statusAction, undefined);
  return (
    <form action={action} className="flex flex-wrap items-center gap-2">
      <input type="hidden" name="creatorId" value={creatorId} />
      <select className={ui.inputSm} name="status" defaultValue={status}>
        {Object.entries(labels).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
      </select>
      <button className={btn} disabled={pending}>Salvar situação</button>
      <Msg state={state} />
    </form>
  );
}

/** D-CATEDIT: tipo da creator (pode ter mais de um). */
export function CategoriesForm({ creatorId, categories }: { creatorId: string; categories: readonly string[] }) {
  const [state, action, pending] = useActionState(categoriesAction, undefined);
  return (
    <form action={action} className="flex flex-col gap-2">
      <input type="hidden" name="creatorId" value={creatorId} />
      <div className="flex flex-wrap items-center gap-3 text-sm">
        <span className="text-stone-500">Tipo</span>
        {CREATOR_CATEGORIES.map((c) => (
          <label key={c} className="inline-flex items-center gap-1.5">
            <input type="checkbox" name="category" value={c} defaultChecked={categories.includes(c)} />
            {CREATOR_CATEGORY_LABEL[c]}
          </label>
        ))}
        <button className={btn} disabled={pending}>Salvar tipo</button>
      </div>
      <p className={ui.hint}>Se o tipo mudar a regra de liberação (ex.: Prescritor), ela vale a partir do próximo fechamento. O que já foi liberado não muda.</p>
      <Msg state={state} />
    </form>
  );
}

export function RateChangeForm({ creatorId, first = false }: { creatorId: string; first?: boolean }) {
  const [state, action, pending] = useActionState(rateAction, undefined);
  return (
    <form action={action} className="flex flex-wrap items-center gap-2">
      <input type="hidden" name="creatorId" value={creatorId} />
      <input className={`${ui.inputSm} w-20`} name="rate" placeholder="15" inputMode="decimal" required />%
      <button className={btn} disabled={pending}>{first ? "Definir taxa" : "Mudar taxa a partir de agora"}</button>
      <Msg state={state} />
    </form>
  );
}

type Checklist = {
  start: string | null;
  end: string | null;
  contractSigned: boolean | null;
  couponRegistered: boolean | null;
  followsOnInstagram: boolean | null;
  inGroup: boolean | null;
  tagged: boolean | null;
  note: string | null;
  templateId: string | null;
  receivesAsIndividual: boolean;
};

const CHECK_ITEMS: { name: keyof Checklist; label: string }[] = [
  { name: "contractSigned", label: "Contrato assinado" },
  { name: "couponRegistered", label: "Cupom cadastrado" },
  { name: "followsOnInstagram", label: "Seguimos no Instagram" },
  { name: "inGroup", label: "Grupo" },
  { name: "tagged", label: "Etiquetada" },
];

const tri = (v: unknown) => (v === true ? "sim" : v === false ? "nao" : "");

/** Contrato e checklist (D-CHECKLIST): fim vazio = início + 6 meses (UGC 3). */
/** `noPayout`: só UGC (sem comissão nem saque) não vê "Recebe como"; o valor guardado segue igual (campo oculto). */
export function ChecklistForm({ creatorId, c, templates, noPayout = false }: { creatorId: string; c: Checklist; templates: { id: string; name: string }[]; noPayout?: boolean }) {
  const [state, action, pending] = useActionState(checklistAction, undefined);
  return (
    <form action={action} className="flex flex-col gap-3">
      <input type="hidden" name="creatorId" value={creatorId} />
      <label className={ui.label}>
        Modelo de contrato assinado
        <select name="templateId" defaultValue={c.templateId ?? ""} className={ui.input}>
          <option value="">— (padrão da marca)</option>
          {templates.map((t) => (
            <option key={t.id} value={t.id}>{t.name}</option>
          ))}
        </select>
      </label>
      {noPayout ? (
        <input type="hidden" name="receivesAsIndividual" value={c.receivesAsIndividual ? "pf" : "pj"} />
      ) : (
        <label className={ui.label}>
          Tipo de recebimento
          <select name="receivesAsIndividual" defaultValue={c.receivesAsIndividual ? "pf" : "pj"} className={ui.input}>
            <option value="pj">Creator CNPJ (saque com nota fiscal)</option>
            <option value="pf">Creator CPF (saque com recibo no portal)</option>
          </select>
        </label>
      )}
      <div className="grid grid-cols-2 gap-3">
        <label className={ui.label}>
          Início
          <input type="date" name="start" defaultValue={c.start ?? ""} className={ui.input} />
        </label>
        <label className={ui.label}>
          Fim
          <input type="date" name="end" defaultValue={c.end ?? ""} className={ui.input} />
        </label>
      </div>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {CHECK_ITEMS.map((i) => (
          <label key={i.name} className={ui.label}>
            {i.label}
            <select name={i.name} defaultValue={tri(c[i.name])} className={ui.input}>
              <option value="">—</option>
              <option value="sim">Sim</option>
              <option value="nao">Não</option>
            </select>
          </label>
        ))}
      </div>
      <label className={ui.label}>
        Observação
        <input name="note" maxLength={300} defaultValue={c.note ?? ""} placeholder="ex.: @ não encontrado" className={ui.input} />
      </label>
      <div className="flex flex-wrap items-center gap-3">
        <button className={btn} disabled={pending}>Salvar</button>
        <Msg state={state} />
      </div>
    </form>
  );
}

/** Correção da taxa desde o início (D-RATEFIX): só super admin e só com o saque travado. */
export function RateFixForm({ creatorId }: { creatorId: string }) {
  const [state, action, pending] = useActionState(rateFixAction, undefined);
  return (
    <form
      action={action}
      onSubmit={(e) => { if (!confirm("Corrigir a taxa de todos os pedidos desta creator? A diferença entra no extrato.")) e.preventDefault(); }}
      className="flex flex-wrap items-center gap-2"
    >
      <input type="hidden" name="creatorId" value={creatorId} />
      <input className={`${ui.inputSm} w-20`} name="rate" placeholder="10" inputMode="decimal" required />%
      <button className={btn} disabled={pending}>Corrigir desde o início</button>
      <Msg state={state} />
    </form>
  );
}

export function InviteButton({ creatorId, accountId }: { creatorId: string; accountId: string }) {
  const [state, action, pending] = useActionState(inviteAction, undefined);
  const [copied, setCopied] = useState(false);
  return (
    <div className="flex flex-col gap-3">
      <form action={action}>
        <input type="hidden" name="creatorId" value={creatorId} />
        <input type="hidden" name="accountId" value={accountId} />
        <button className={btn} disabled={pending}>Gerar link de convite</button>
      </form>
      <Msg state={state} />
      {state?.link && (
        <div className={ui.label}>
          <p>Link de uso único (vale 7 dias); ele não aparece de novo. {state.ok ? "Se quiser, mande também pelo WhatsApp." : "Envie pelo WhatsApp."}</p>
          <code className={`${ui.inset} break-all font-mono text-xs`}>{state.link}</code>
          <button type="button" className={ui.ghostSm + " self-start"} onClick={() => { void navigator.clipboard.writeText(state.link!); setCopied(true); }}>
            {copied ? "Copiado" : "Copiar link"}
          </button>
        </div>
      )}
    </div>
  );
}

export function AdjustForm({ creatorId, requestId }: { creatorId: string; requestId: string }) {
  const [state, action, pending] = useActionState(adjustAction, undefined);
  return (
    <form action={action} className="flex flex-col gap-3">
      <input type="hidden" name="creatorId" value={creatorId} />
      <input type="hidden" name="requestId" value={requestId} />
      <label className={ui.label}>Valor (R$; negativo para descontar)
        <input className={input} name="amount" placeholder="150,00 ou -20,50" inputMode="decimal" required />
      </label>
      <label className={ui.label}>Motivo (aparece no extrato)
        <input className={input} name="reason" minLength={5} required />
      </label>
      <Msg state={state} />
      <button className={btn} disabled={pending}>Lançar ajuste</button>
    </form>
  );
}

/** "Conferi os números" (D-ANAREVIEW): libera o saldo de abertura desta creator para o Pagamento. */
export function ReviewedButton({ creatorId }: { creatorId: string }) {
  const [state, action, pending] = useActionState(reviewedAction, undefined);
  return (
    <form
      action={action}
      onSubmit={(e) => {
        if (!confirm("Confirmar que você conferiu cupons, taxa e vendas desta creator?")) e.preventDefault();
      }}
      className="flex flex-col gap-1"
    >
      <input type="hidden" name="creatorId" value={creatorId} />
      <button className={btn} disabled={pending}>Conferi os números desta creator</button>
      <Msg state={state} />
    </form>
  );
}

export function CouponCreateForm({ creatorId }: { creatorId: string }) {
  const [state, action, pending] = useActionState(couponCreateAction, undefined);
  return (
    <form action={action} className="flex flex-col gap-2">
      <input type="hidden" name="creatorId" value={creatorId} />
      <div className="flex flex-wrap items-end gap-2">
        <label className={ui.label}>Código
          <input className={`${ui.inputSm} font-mono uppercase`} name="code" placeholder="LETRAS E NÚMEROS, ATÉ 20" maxLength={20} required />
        </label>
        <label className={ui.label}>Desconto (%)
          <input className={`${ui.inputSm} w-20`} name="discount" defaultValue="5" inputMode="decimal" required />
        </label>
        <button className={btn} disabled={pending}>{pending ? "Criando…" : "Criar cupom na Shopify"}</button>
      </div>
      <p className={ui.hint}>Vale para todos os produtos e combina com outros descontos. Sem taxa definida em contrato de permuta, a taxa fica 0%.</p>
      <Msg state={state} />
    </form>
  );
}

export function UgcGoalForm({ creatorId, goal }: { creatorId: string; goal: number }) {
  const [state, action, pending] = useActionState(ugcGoalAction, undefined);
  return (
    <form action={action} className="flex flex-wrap items-end gap-2">
      <input type="hidden" name="creatorId" value={creatorId} />
      <label className={ui.label}>Meta de vídeos no ciclo
        <input className={`${ui.inputSm} w-20`} name="goal" type="number" min={1} max={100} defaultValue={goal} required />
      </label>
      <button className={btn} disabled={pending}>Salvar meta</button>
      <Msg state={state} />
    </form>
  );
}

export function UgcVideoForm({ creatorId, today }: { creatorId: string; today: string }) {
  const [state, action, pending] = useActionState(ugcVideoAction, undefined);
  return (
    <form action={action} className="flex flex-col gap-2">
      <input type="hidden" name="creatorId" value={creatorId} />
      <label className={ui.label}>Link do vídeo
        <input className={ui.inputSm} name="url" type="url" placeholder="https://drive.google.com/..." required />
      </label>
      <div className="flex flex-wrap items-end gap-2">
        <label className={ui.label}>Entregue em
          <input className={ui.inputSm} name="day" type="date" defaultValue={today} max={today} required />
        </label>
        <label className={`${ui.label} min-w-40 flex-1`}>Produto (opcional)
          <input className={ui.inputSm} name="product" maxLength={100} />
        </label>
      </div>
      <button className={btn} disabled={pending}>{pending ? "Registrando…" : "Registrar vídeo"}</button>
      <Msg state={state} />
    </form>
  );
}

export function UgcVideoRemoveButton({ creatorId, videoId }: { creatorId: string; videoId: string }) {
  const [state, action, pending] = useActionState(ugcVideoRemoveAction, undefined);
  return (
    <form action={action} onSubmit={(e) => { if (!confirm("Retirar este vídeo da contagem?")) e.preventDefault(); }}>
      <input type="hidden" name="creatorId" value={creatorId} />
      <input type="hidden" name="videoId" value={videoId} />
      <button className={`${ui.link} text-xs`} disabled={pending}>Retirar</button>
      {state?.error && <Msg state={state} />}
    </form>
  );
}

/** M0.2: observação da equipe (entra na linha do tempo; só a equipe vê; não se apaga). */
export function NoteForm({ creatorId }: { creatorId: string }) {
  const [state, action, pending] = useActionState(noteAction, undefined);
  return (
    <form key={state?.ok ? Date.now() : "nota"} action={action} className="flex flex-col gap-2">
      <input type="hidden" name="creatorId" value={creatorId} />
      <textarea name="body" required maxLength={1000} rows={2} placeholder="Observação para a equipe (ex.: combinou post na sexta)" className={`${input} resize-y`} />
      <Msg state={state} />
      <button className={`${btn} self-start`} disabled={pending}>{pending ? "Salvando…" : "Salvar observação"}</button>
    </form>
  );
}

const pctText = (bps: number | null) => (bps === null ? "—" : `${(bps / 100).toLocaleString("pt-BR", { maximumFractionDigits: 2 })}%`);
const pctInput = (bps: number | null) => (bps === null ? "" : String(bps / 100).replace(".", ","));

/**
 * Comissão e desconto no topo da ficha (D-RATEDISCOUNT): mostra os dois e, para quem edita, abre os campos juntos.
 * Comissão vale para pedidos pagos daqui pra frente; o desconto muda o cupom na Shopify na hora.
 */
export function PricingEditor(p: { creatorId: string; rateBps: number | null; discountBps: number | null; coupon: string | null; canEdit: boolean; rateLocked: string | null }) {
  const [open, setOpen] = useState(false);
  const [state, action, pending] = useActionState(pricingAction, undefined);
  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
        <p className="text-sm"><span className="text-stone-500">Comissão</span> <strong className="text-base tabular-nums">{pctText(p.rateBps)}</strong></p>
        {p.coupon && <p className="text-sm"><span className="text-stone-500">Desconto do cupom</span> <strong className="text-base tabular-nums">{pctText(p.discountBps)}</strong></p>}
        {p.canEdit && !open && <button type="button" onClick={() => setOpen(true)} className={ui.ghostSm}>Editar comissão e desconto</button>}
      </div>
      {open && (
        <form action={action} className="flex flex-col gap-3">
          <input type="hidden" name="creatorId" value={p.creatorId} />
          <div className="grid gap-3">
            <label className={ui.label}>
              Comissão dela (%)
              <input name="rate" defaultValue={pctInput(p.rateBps)} inputMode="decimal" disabled={!!p.rateLocked} className={input} />
              <span className={ui.hint}>{p.rateLocked ?? (p.rateBps === null ? "Primeira taxa: vale para pedidos pagos a partir de agora." : "Vale para pedidos pagos a partir de agora; o que já foi lançado não muda.")}</span>
            </label>
            {p.coupon && (
              <label className={ui.label}>
                Desconto do cupom {p.coupon} para as clientes (%)
                <input name="discount" defaultValue={pctInput(p.discountBps)} inputMode="decimal" placeholder={p.discountBps === null ? "ex.: 5" : undefined} className={input} />
                <span className={ui.hint}>Muda o cupom na Shopify na hora, para todas as compras novas. De 0,01% a 50%.</span>
              </label>
            )}
          </div>
          <Msg state={state} />
          <div className="flex flex-wrap gap-2">
            <button className={btn} disabled={pending}>{pending ? "Salvando…" : "Salvar"}</button>
            <button type="button" onClick={() => setOpen(false)} className={`${ui.ghost} self-start`}>Fechar</button>
          </div>
        </form>
      )}
    </div>
  );
}

/** M4.2 (D-TAGS): tags da creator; quem edita marca (escolhendo uma da marca ou criando) e tira. Só a equipe vê. */
export function TagsEditor({ creatorId, tags, suggestions, canEdit }: { creatorId: string; tags: { id: string; name: string }[]; suggestions: string[]; canEdit: boolean }) {
  const [state, action, pending] = useActionState(addTagAction, undefined);
  const [removeState, remove, removing] = useActionState(removeTagAction, undefined);
  const [value, setValue] = useState("");
  useEffect(() => {
    if (state?.ok) setValue("");
  }, [state]);
  const free = suggestions.filter((n) => !tags.some((t) => t.name === n));
  return (
    <div className="flex flex-col gap-2">
      <div className="flex flex-wrap items-center gap-1.5">
        {tags.length === 0 && <span className="text-xs text-stone-500">Sem tags.</span>}
        {tags.map((t) => (
          <form key={t.id} action={remove} className="inline-flex">
            <input type="hidden" name="creatorId" value={creatorId} />
            <input type="hidden" name="tagId" value={t.id} />
            <span className="inline-flex items-center gap-1 rounded-full border border-brand/30 bg-brand/10 px-2.5 py-0.5 text-xs font-medium text-brand dark:border-brand-2/30 dark:bg-brand-2/15 dark:text-brand-2">
              <TagIcon className="size-3" /> {t.name}
              {canEdit && (
                <button disabled={removing} aria-label={`Tirar a tag ${t.name}`} className="-mr-1 rounded-full p-0.5 hover:bg-brand/15">
                  <X className="size-3" />
                </button>
              )}
            </span>
          </form>
        ))}
      </div>
      {canEdit && (
        <form action={action} className="flex flex-wrap items-center gap-2">
          <input type="hidden" name="creatorId" value={creatorId} />
          <input
            name="tag"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            list={`tags-${creatorId}`}
            maxLength={30}
            placeholder="Nova tag ou escolha uma da marca"
            aria-label="Tag"
            className={`${ui.inputSm} min-w-0 flex-1 sm:max-w-64`}
          />
          <datalist id={`tags-${creatorId}`}>{free.map((n) => <option key={n} value={n} />)}</datalist>
          <button className={ui.btnSm} disabled={pending || !value.trim()}>Marcar</button>
        </form>
      )}
      <Msg state={state?.error ? state : removeState?.error ? removeState : undefined} />
    </div>
  );
}

/** M4.3 (D-PROFILEFIELDS): perfil opcional da creator na ficha. */
export function ProfileForm({ creatorId, p }: { creatorId: string; p: { professionalId: string | null; niches: string[]; youtube: string | null; kwai: string | null; allergies: string | null; mediaKitUrl: string | null } }) {
  const [state, action, pending] = useActionState(profileAction, undefined);
  return (
    <form action={action} className="flex flex-col gap-3">
      <input type="hidden" name="creatorId" value={creatorId} />
      <fieldset className="flex flex-col gap-1.5">
        <legend className="mb-1 text-sm text-stone-600 dark:text-stone-300">Nicho</legend>
        <div className="flex flex-wrap gap-x-4 gap-y-1.5">
          {NICHES.map((n) => (
            <label key={n} className="inline-flex items-center gap-1.5 text-sm">
              <input type="checkbox" name="niches" value={n} defaultChecked={p.niches.includes(n)} className="size-4 accent-current" /> {n}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="grid gap-3 sm:grid-cols-2">
        <label className={ui.label}>Link do mídia kit<input className={input} name="mediaKitUrl" defaultValue={p.mediaKitUrl ?? ""} maxLength={500} placeholder="https://" /></label>
        <label className={ui.label}>YouTube<input className={input} name="youtube" defaultValue={p.youtube ?? ""} placeholder="@ do canal" autoCapitalize="none" /></label>
        <label className={ui.label}>Kwai<input className={input} name="kwai" defaultValue={p.kwai ?? ""} placeholder="@ dela" autoCapitalize="none" /></label>
      </div>
      <Msg state={state} />
      <button className={btn} disabled={pending}>Salvar perfil</button>
    </form>
  );
}

/** D-RETURNAPP: voltar para Candidatas pede confirmação; já voltou: mostra desde quando espera e o link. */
export function ReturnForm({ creatorId, pendingSince }: { creatorId: string; pendingSince: Date | null }) {
  const [state, action, pending] = useActionState(returnAction, undefined);
  const [confirm, setConfirm] = useState(false);
  if (pendingSince)
    return (
      <p className={ui.hint}>
        Voltou para Candidatas em {pendingSince.toLocaleDateString("pt-BR", { timeZone: "America/Sao_Paulo" })} e espera a nova aprovação.{" "}
        <a href="/admin/candidatas?origem=returned" className="font-medium text-brand underline">Ver em Candidatas</a>
      </p>
    );
  return (
    <form action={action} className="flex flex-col gap-2">
      <input type="hidden" name="creatorId" value={creatorId} />
      {!confirm ? (
        <button type="button" className={`${ui.ghostSm} self-start`} onClick={() => setConfirm(true)}>Voltar para Candidatas</button>
      ) : (
        <>
          <p className={ui.hint}>
            Para quem entrou sem contrato, cupom, venda nem envio. Ela fica Pausada e aparece em Candidatas como &quot;Voltou das ativas&quot;; aprovando,
            segue o fluxo certo (contrato, depois cupom e portal). Nenhuma mensagem sai para ela; no portal ela vê &quot;Cadastro em análise&quot;.
          </p>
          <div className="flex gap-2">
            <button className={ui.btnSm} disabled={pending}>{pending ? "Voltando…" : "Sim, voltar para Candidatas"}</button>
            <button type="button" className={ui.ghostSm} onClick={() => setConfirm(false)}>Cancelar</button>
          </div>
        </>
      )}
      <Msg state={state} />
    </form>
  );
}

/** D-SIGNLOCK: bloquear até assinar (pede confirmação) ou, bloqueada, desde quando e o botão de liberar na mão. */
export function LockForm({ creatorId, lockedSince }: { creatorId: string; lockedSince: Date | null }) {
  const [state, action, pending] = useActionState(lockToggleAction, undefined);
  const [confirm, setConfirm] = useState(false);
  const day = lockedSince?.toLocaleDateString("pt-BR", { timeZone: "America/Sao_Paulo" });
  return (
    <form action={action} className="flex flex-col gap-2">
      <input type="hidden" name="creatorId" value={creatorId} />
      <input type="hidden" name="mode" value={lockedSince ? "unlock" : "lock"} />
      {lockedSince && <p className={ui.hint}>Portal bloqueado desde {day} até ela assinar um contrato. Libera sozinho quando a assinatura dela entra (portal ou Autentique).</p>}
      {!confirm ? (
        <button type="button" className={`${ui.ghostSm} self-start`} onClick={() => setConfirm(true)}>{lockedSince ? "Liberar agora" : "Bloquear até assinar o contrato"}</button>
      ) : (
        <>
          <p className={ui.hint}>
            {lockedSince
              ? "Libera o portal sem esperar a assinatura (ex.: contrato assinado fora do Autentique). Nenhuma mensagem sai para ela."
              : "Ela só vê no portal o aviso para assinar, com o link do contrato se ele já foi enviado. Comissão, saldo e cupom continuam iguais; kit, loja com o saldo e saque esperam a assinatura. Nenhuma mensagem sai para ela."}
          </p>
          <div className="flex gap-2">
            <button className={ui.btnSm} disabled={pending}>{pending ? "Salvando…" : lockedSince ? "Sim, liberar" : "Sim, bloquear"}</button>
            <button type="button" className={ui.ghostSm} onClick={() => setConfirm(false)}>Cancelar</button>
          </div>
        </>
      )}
      <Msg state={state} />
    </form>
  );
}

/** D-ARCHIVECREATOR: arquivar pede confirmação (o cupom é encerrado na Shopify). */
export function ArchiveForm({ creatorId, archived }: { creatorId: string; archived: boolean }) {
  const [state, action, pending] = useActionState(archiveAction, undefined);
  const [confirm, setConfirm] = useState(false);
  if (archived)
    return (
      <form action={action} className="flex flex-col gap-2">
        <input type="hidden" name="creatorId" value={creatorId} />
        <input type="hidden" name="undo" value="1" />
        <p className={ui.hint}>Arquivada: não aparece nas listas nem na busca, e o cupom está encerrado na Shopify. Desarquivar volta como Pausada, com o cupom valendo.</p>
        <button className={`${btn} self-start`} disabled={pending}>{pending ? "Desarquivando…" : "Desarquivar"}</button>
        <Msg state={state} />
      </form>
    );
  return (
    <form action={action} className="flex flex-col gap-2">
      <input type="hidden" name="creatorId" value={creatorId} />
      {!confirm ? (
        <button type="button" className={`${ui.ghostSm} self-start`} onClick={() => setConfirm(true)}>Arquivar creator</button>
      ) : (
        <>
          <p className={ui.hint}>Ela some das listas e da busca, fica Desligada e o cupom para de funcionar na loja. Vendas, extrato e saques ficam guardados.</p>
          <div className="flex gap-2">
            <button className={ui.dangerSm} disabled={pending}>{pending ? "Arquivando…" : "Sim, arquivar"}</button>
            <button type="button" className={ui.ghostSm} onClick={() => setConfirm(false)}>Cancelar</button>
          </div>
        </>
      )}
      <Msg state={state} />
    </form>
  );
}

export type TerminationInfo = {
  id: string; endDay: string; processedAt: Date | null; sendDistrato: boolean; sentAt: Date | null; signedAt: Date | null; rejectedAt: Date | null;
  signLink: string | null; signerEmail: string | null; lastError: string | null; sandbox: boolean; preparing: number;
};

const br = (day: string) => day.split("-").reverse().join("/");

/**
 * D-DISTRATO: "Encerrar parceria" com a data (hoje ou futura). Agendado: o cupom vale até 23h59 do dia; dá para desfazer
 * até a data. Depois: Desligada e o distrato pelo Autentique (ou o motivo de ainda não ter saído).
 */
export function TerminationForm({ creatorId, today, t }: { creatorId: string; today: string; t: TerminationInfo | null }) {
  const [state, action, pending] = useActionState(terminationAction, undefined);
  const [open, setOpen] = useState(false);
  if (!t)
    return (
      <form action={action} className="flex flex-col gap-2">
        <input type="hidden" name="creatorId" value={creatorId} />
        {!open ? (
          <button type="button" className={`${ui.ghostSm} self-start`} onClick={() => setOpen(true)}>Encerrar parceria</button>
        ) : (
          <>
            <label className={ui.label}>Data de encerramento
              <input className={`${input} max-w-48`} type="date" name="endDay" min={today} defaultValue={today} required />
            </label>
            <p className={ui.hint}>
              Com a data de hoje, a parceria termina na hora. Com data futura, o cupom funciona até 23h59 desse dia e as vendas
              pagas até ali contam; no dia seguinte ela fica Desligada. Ao encerrar, os produtos liberados e não escolhidos expiram,
              os pedidos esperando aprovação são cancelados e, se marcado abaixo, o termo de distrato sai pelo Autentique. Data
              futura dá para desfazer até o dia.
            </p>
            <label className="flex items-start gap-2 text-sm">
              <input type="checkbox" name="distrato" defaultChecked className="mt-0.5 size-4" />
              <span>Enviar o termo de distrato pelo Autentique para ela assinar (desmarcado, não sai nada; dá para enviar depois aqui na ficha).</span>
            </label>
            <div className="flex gap-2">
              <button className={ui.dangerSm} disabled={pending}>{pending ? "Agendando…" : "Encerrar nessa data"}</button>
              <button type="button" className={ui.ghostSm} onClick={() => setOpen(false)}>Cancelar</button>
            </div>
          </>
        )}
        <Msg state={state} />
      </form>
    );
  if (!t.processedAt)
    return (
      <form action={action} className="flex flex-col gap-2">
        <input type="hidden" name="creatorId" value={creatorId} />
        <input type="hidden" name="op" value="cancel" />
        <p className="text-sm"><strong>Encerramento agendado para {br(t.endDay)}.</strong> O cupom funciona até 23h59 desse dia; no dia seguinte ela fica Desligada{t.sendDistrato ? " e o distrato sai" : " (sem distrato)"}.</p>
        <button className={`${ui.ghostSm} self-start`} disabled={pending}>{pending ? "Desfazendo…" : "Desfazer encerramento"}</button>
        <Msg state={state} />
      </form>
    );
  return (
    <form action={action} className="flex flex-col gap-2">
      <input type="hidden" name="creatorId" value={creatorId} />
      <input type="hidden" name="op" value="send" />
      <input type="hidden" name="terminationId" value={t.id} />
      <p className="text-sm"><strong>Parceria encerrada em {br(t.endDay)}.</strong></p>
      {t.signedAt ? (
        <p className={ui.hint}>Distrato assinado em {t.signedAt.toLocaleDateString("pt-BR", { timeZone: "America/Sao_Paulo" })}.</p>
      ) : t.rejectedAt ? (
        <p className={ui.hint}>Ela recusou o distrato no Autentique{t.lastError ? `: ${t.lastError}` : "."}</p>
      ) : t.sentAt ? (
        <p className={ui.hint}>
          Distrato enviado para {t.signerEmail}{t.sandbox ? " (teste)" : ""}, esperando a assinatura.
          {t.signLink && <> <a className={ui.link} href={t.signLink} target="_blank" rel="noreferrer">Link de assinatura</a></>}
        </p>
      ) : (
        <>
          <p className={ui.hint}>{t.sendDistrato ? <>Distrato ainda não enviado{t.lastError ? `: ${t.lastError}` : "."}</> : "Encerrada sem distrato (escolha da equipe). Se precisar, dá para enviar agora."}</p>
          <button className={`${ui.ghostSm} self-start`} disabled={pending}>{pending ? "Enviando…" : "Enviar distrato"}</button>
        </>
      )}
      {t.preparing > 0 && <p className={ui.hint}>{t.preparing === 1 ? "1 envio está" : `${t.preparing} envios estão`} em Preparando (já foram para o Olist): decida em Envios.</p>}
      <Msg state={state} />
    </form>
  );
}

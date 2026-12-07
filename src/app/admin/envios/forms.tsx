"use client";

import { CARRIERS } from "@/domain";
import { useActionState, useState } from "react";
import { approveAction, cancelAction, createShipmentAction, firstKitNoticeAction, kitReminderAction, deliveredAction, rejectAction, shippedAction } from "./actions";

import { AddressFields } from "@/components/ui/address-fields";
import { Msg } from "@/components/ui/msg";
import { Picker } from "@/components/ui/picker";
import { ui } from "@/components/ui/styles";

const field = ui.inputSm;

export function NewShipmentForm(props: {
  creators: { id: string; name: string; detail: string; hasAddress: boolean; welcomePending: boolean }[];
  products: { id: string; title: string }[];
}) {
  const [state, action, pending] = useActionState(createShipmentAction, undefined);
  const [creatorId, setCreatorId] = useState("");
  const picked = props.creators.find((c) => c.id === creatorId);
  const noAddress = picked?.hasAddress === false;
  return (
    <form action={action} className={ui.card}>
      <h2 className={ui.h2}>Novo envio</h2>
      <div className={ui.label}>
        Creator
        <Picker
          name="creatorId"
          required
          placeholder="Escolher a creator…"
          onChange={setCreatorId}
          options={props.creators.map((c) => ({ id: c.id, name: c.name, detail: c.detail, tag: c.hasAddress ? null : "sem endereço" }))}
        />
      </div>
      {noAddress && (
        <fieldset className={`${ui.inset} flex flex-col gap-2`}>
          <legend className="text-xs font-medium text-stone-500">Endereço de entrega</legend>
          <p className={ui.hint}>Ela ainda não tem endereço no portal. O endereço digitado vai neste envio e fica salvo na conta dela.</p>
          <AddressFields key={creatorId} inputClass={ui.input} />
        </fieldset>
      )}
      {/* D-TEAMWELCOME: quem ainda tem o kit de boas-vindas para escolher: a equipe responde se é ele (obrigatório). */}
      {picked?.welcomePending && (
        <fieldset key={creatorId} className={`${ui.inset} flex flex-col gap-2`}>
          <legend className="text-xs font-medium text-stone-500">Kit de boas-vindas</legend>
          <p className="text-sm">Ela ainda tem o kit de boas-vindas para escolher no portal. Este envio é o kit de boas-vindas dela?</p>
          <div className="flex flex-wrap gap-4 text-sm">
            <label className="flex items-center gap-1.5"><input type="radio" name="welcome" value="sim" required className="size-3.5" />Sim, é o kit de boas-vindas (sai do portal dela)</label>
            <label className="flex items-center gap-1.5"><input type="radio" name="welcome" value="nao" required className="size-3.5" />Não, é outro envio (o kit continua para ela escolher)</label>
          </div>
        </fieldset>
      )}
      <fieldset className="flex flex-col gap-1">
        <legend className="mb-2 text-xs font-medium text-stone-500">Produtos (quantidade)</legend>
        {props.products.length === 0 && <p className={ui.hint}>Nenhum produto carregado da loja ainda.</p>}
        <div className="grid gap-2 md:grid-cols-2">
          {props.products.map((p) => (
            <label key={p.id} className={`${ui.inset} flex items-center gap-3 py-2`}>
              <input name={`qty:${p.id}`} type="number" min={0} max={99} defaultValue={0} className={`${field} w-16 text-center`} />
              <span className="text-sm">{p.title}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <label className={ui.label}>
        Observação (a creator vê)
        <input name="note" maxLength={500} className={ui.input} />
      </label>
      <div className="flex items-center gap-3">
        <button className={ui.btn} disabled={pending}>Registrar envio</button>
        <Msg state={state} />
      </div>
    </form>
  );
}

export function ShippedForm({ shipmentId }: { shipmentId: string }) {
  const [state, action, pending] = useActionState(shippedAction, undefined);
  return (
    <form action={action} className="flex flex-wrap items-center gap-1.5">
      <input type="hidden" name="shipmentId" value={shipmentId} />
      {/* D-TRACKING: lista, para o link do rastreio sempre funcionar. */}
      <select name="carrier" defaultValue="Correios" className={`${field} w-32`} aria-label="Transportadora">
        {CARRIERS.map((c) => <option key={c} value={c}>{c}</option>)}
      </select>
      <input name="trackingCode" required placeholder="código de rastreio" className={`${field} w-40 font-mono`} />
      <input name="freight" inputMode="decimal" placeholder="frete R$ (opcional)" className={`${field} w-36`} aria-label="Frete pago (R$)" />
      <button className={ui.btnSm} disabled={pending}>Marcar enviado</button>
      <Msg state={state} />
    </form>
  );
}

export function DeliveredForm({ shipmentId }: { shipmentId: string }) {
  const [state, action, pending] = useActionState(deliveredAction, undefined);
  return (
    <form action={action} className="inline-flex flex-wrap items-center gap-1.5">
      <input type="hidden" name="shipmentId" value={shipmentId} />
      <button className={ui.btnSm} disabled={pending}>Marcar entregue</button>
      <Msg state={state} />
    </form>
  );
}

export function CancelForm({ shipmentId, hasKit = false, purchase = false }: { shipmentId: string; hasKit?: boolean; purchase?: boolean }) {
  const [state, action, pending] = useActionState(cancelAction, undefined);
  return (
    <form
      action={action}
      onSubmit={(e) => {
        const kit = (e.currentTarget.elements.namedItem("returnKit") as HTMLInputElement | null)?.checked;
        const msg = purchase ? "Cancelar este envio? O valor da compra volta para o saldo dela." : kit ? "Cancelar este envio? O kit volta para ela escolher de novo." : "Cancelar este envio?";
        if (!confirm(msg)) e.preventDefault();
      }}
      className="inline-flex flex-wrap items-center gap-1.5"
    >
      <input type="hidden" name="shipmentId" value={shipmentId} />
      {/* D-SHIPCANCEL: desmarcado; só quando ela vai escolher de novo (não quando a equipe refaz o envio à mão). */}
      {hasKit && <label className="flex items-center gap-1.5 text-xs"><input type="checkbox" name="returnKit" className="size-3.5" />Devolver o kit para ela escolher de novo</label>}
      <button className={ui.dangerSm} disabled={pending}>Cancelar envio</button>
      <Msg state={state} />
    </form>
  );
}

/** D-KITAPPROVAL: aprovar o pedido da creator ou recusar com motivo (ela vê o motivo e escolhe de novo). */
export function ApprovalForms({ shipmentId, welcome = false }: { shipmentId: string; welcome?: boolean }) {
  const [okState, approve, approving] = useActionState(approveAction, undefined);
  const [noState, reject, rejecting] = useActionState(rejectAction, undefined);
  const [elsewhere, setElsewhere] = useState(false);
  return (
    <div className="flex flex-col gap-2">
      <form action={approve}>
        <input type="hidden" name="shipmentId" value={shipmentId} />
        <button className={`${ui.btnSm} self-start`} disabled={approving}>Aprovar pedido</button>
      </form>
      <Msg state={okState} />
      <form action={reject} className="flex flex-col gap-2">
        <input type="hidden" name="shipmentId" value={shipmentId} />
        <div className="flex flex-wrap items-center gap-2">
          <input name="reason" placeholder="Motivo para recusar (ela vê no portal)" className={`${ui.inputSm} min-w-0 flex-1`} />
          <button className={ui.dangerSm} disabled={rejecting}>Recusar</button>
        </div>
        {/* D-RECEIVEDELSEWHERE: só no kit de boas-vindas. Sem marcar, o kit volta para ela escolher de novo. */}
        {welcome && (
          <>
            <label className="flex items-center gap-1.5 text-xs">
              <input type="checkbox" name="elsewhere" checked={elsewhere} onChange={(e) => setElsewhere(e.target.checked)} className="size-3.5" />
              Ela já recebeu os produtos fora do Creator Club (o kit de boas-vindas fecha e não volta para ela pedir)
            </label>
            {elsewhere && (
              <div className="flex flex-wrap items-center gap-2">
                <input name="receivedFrom" placeholder="Onde recebeu (ex.: TikTok Shop)" defaultValue="TikTok Shop" className={`${ui.inputSm} min-w-40 flex-1`} />
                <label className="flex items-center gap-1.5 text-xs text-stone-500">
                  Quando (se souber)
                  <input type="date" name="receivedAt" className={ui.inputSm} />
                </label>
              </div>
            )}
          </>
        )}
      </form>
      <Msg state={noState} />
    </div>
  );
}

/** D-FIRSTKITNOTICE (só super admin): mostra quantas e o texto; dispara só no clique, espaçado no WhatsApp. */
export function FirstKitNotice(p: { count: number; names: string[]; text: string; hasWhatsApp: boolean }) {
  const [state, action, pending] = useActionState(firstKitNoticeAction, undefined);
  return (
    <details className={ui.card}>
      <summary className="cursor-pointer text-sm font-medium">Avisar creators com 1º pedido liberado ({p.count})</summary>
      <div className="mt-3 flex flex-col gap-3 text-sm">
        <p className={ui.hint}>Vai pelo WhatsApp da marca, uma mensagem a cada 45 segundos (das 9h às 20h), só para quem ainda não pediu o produto.</p>
        <pre className={`${ui.inset} whitespace-pre-wrap font-sans text-sm`}>{p.text}</pre>
        <p className={ui.hint}>Para: {p.names.join(", ")}</p>
        {!p.hasWhatsApp && <p className="text-amber-800 dark:text-amber-300">Esta marca ainda não tem WhatsApp ligado.</p>}
        <form action={action} onSubmit={(e) => { if (!confirm(`Mandar o aviso para ${p.count} creators?`)) e.preventDefault(); }} className="flex items-center gap-3">
          <button className={ui.btnSm} disabled={pending || !p.hasWhatsApp}>{pending ? "Colocando na fila…" : `Mandar para ${p.count}`}</button>
          <Msg state={state} />
        </form>
      </div>
    </details>
  );
}

/** D-KITREMINDER (Gestão da marca): lembrete de quem tem produto liberado e não escolheu; dispara só no clique. */
export function KitReminder(p: { count: number; names: string[]; text: string; hasWhatsApp: boolean }) {
  const [state, action, pending] = useActionState(kitReminderAction, undefined);
  return (
    <details className={ui.card}>
      <summary className="cursor-pointer text-sm font-medium">Lembrar quem ainda não escolheu os produtos ({p.count})</summary>
      <div className="mt-3 flex flex-col gap-3 text-sm">
        <p className={ui.hint}>Vai pelo WhatsApp da marca, uma mensagem a cada 45 segundos (das 9h às 20h), uma vez por pessoa, só para quem ainda não escolheu.</p>
        <pre className={`${ui.inset} whitespace-pre-wrap font-sans text-sm`}>{p.text}</pre>
        <p className={ui.hint}>Para: {p.names.join(", ")}</p>
        {!p.hasWhatsApp && <p className="text-amber-800 dark:text-amber-300">Esta marca ainda não tem WhatsApp ligado.</p>}
        <form action={action} onSubmit={(e) => { if (!confirm(`Mandar o lembrete para ${p.count} creators?`)) e.preventDefault(); }} className="flex items-center gap-3">
          <button className={ui.btnSm} disabled={pending || !p.hasWhatsApp}>{pending ? "Colocando na fila…" : `Mandar para ${p.count}`}</button>
          <Msg state={state} />
        </form>
      </div>
    </details>
  );
}

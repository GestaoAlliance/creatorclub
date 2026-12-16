"use client";

import { useActionState } from "react";
import { Msg } from "@/components/ui/msg";
import { ui } from "@/components/ui/styles";
import { alertsAction, changeRoleAction, grantRoleAction, phoneAction } from "./actions";

// D-TEAMROLES: "Equipe (funções)" só aparece para o super admin (quem tem o papel Equipe não dá esse papel).
const roleOptions = (admin: boolean) => (
  <>
    <option value="GESTAO">Gestão</option>
    <option value="ENVIO">Envio</option>
    <option value="PAGAMENTO">Pagamento</option>
    <option value="HUNTER">Hunter</option>
    <option value="TIKTOK">TikTok (só a lista do TikTok)</option>
    <option value="VIEWER">Leitura (vê tudo, não muda nada)</option>
    {admin && <option value="EQUIPE">Equipe (só dá e troca funções)</option>}
  </>
);

/** D-ROLECHANGE: troca a função do papel na mesma marca; muda ao escolher na lista. */
export function RoleSelect({ grantId, role, brandName, admin }: { grantId: string; role: string; brandName: string; admin: boolean }) {
  const [state, action, pending] = useActionState(changeRoleAction, undefined);
  return (
    <form action={action} className="inline-flex items-center gap-1.5">
      <input type="hidden" name="id" value={grantId} />
      <select
        name="role"
        key={role}
        defaultValue={role}
        disabled={pending}
        aria-label={`Função na ${brandName}`}
        onChange={(e) => e.currentTarget.form?.requestSubmit()}
        className="rounded-md border border-stone-300 bg-white px-1.5 py-0.5 text-xs dark:border-white/15 dark:bg-white/[0.04]"
      >
        {roleOptions(admin)}
      </select>
      <span>· {brandName}</span>
      {state?.error && <Msg state={state} />}
    </form>
  );
}

/** A1b (D-ALLIANCE): dar mais um papel, marca por marca, a quem já está na equipe. */
export function GrantForm({ userId, brands, admin }: { userId: string; brands: { id: string; name: string }[]; admin: boolean }) {
  const [state, action, pending] = useActionState(grantRoleAction, undefined);
  return (
    <details>
      <summary className="cursor-pointer text-xs text-stone-500 hover:underline">Adicionar papel (outra marca ou mais uma função)</summary>
      <form action={action} className="mt-2 flex flex-wrap items-center gap-2">
        <input type="hidden" name="userId" value={userId} />
        <select name="role" aria-label="Papel" className={ui.inputSm} defaultValue="GESTAO">
          {roleOptions(admin)}
        </select>
        <select name="brandId" aria-label="Marca" className={ui.inputSm}>
          {brands.map((b) => <option key={b.id} value={b.id}>{b.name}</option>)}
        </select>
        <button className={ui.btnSm} disabled={pending}>Adicionar</button>
        <Msg state={state} />
      </form>
    </details>
  );
}

/** M3.4 (D-WEEKLY): WhatsApp da pessoa, para o resumo semanal (Gestão e super admin). */
export function PhoneForm({ userId, phone }: { userId: string; phone: string | null }) {
  const [state, action, pending] = useActionState(phoneAction, undefined);
  return (
    <form action={action} className="flex flex-wrap items-center gap-2">
      <input type="hidden" name="userId" value={userId} />
      <input name="phone" defaultValue={phone ? phone.replace(/^55/, "") : ""} inputMode="tel" placeholder="WhatsApp com DDD" aria-label="WhatsApp" className={`${ui.inputSm} w-48`} />
      <button className={ui.ghostSm} disabled={pending}>Salvar WhatsApp</button>
      <Msg state={state} />
    </form>
  );
}

/** D-STAFFMUTE: avisos automáticos (e-mail e WhatsApp) da pessoa. */
export function AlertsForm({ userId, muted }: { userId: string; muted: boolean }) {
  const [state, action, pending] = useActionState(alertsAction, undefined);
  return (
    <form action={action} className="liquid-tile flex flex-wrap items-center justify-between gap-2 rounded-2xl px-3 py-2 text-sm">
      <input type="hidden" name="userId" value={userId} />
      <input type="hidden" name="receive" value={muted ? "1" : "0"} />
      <span className="min-w-0">
        <span className="block font-medium">{muted ? "Não recebe avisos" : "Recebe avisos"}</span>
        <span className="block text-xs text-stone-500">{muted ? "Nenhum e-mail ou WhatsApp automático do sistema. Continua usando o painel." : "Saques, resumo do dia e da semana, envios e estoque, por e-mail e WhatsApp, conforme o papel."}</span>
      </span>
      <button className={ui.ghostSm} disabled={pending}>{muted ? "Ligar avisos" : "Desligar avisos"}</button>
      <Msg state={state} />
    </form>
  );
}

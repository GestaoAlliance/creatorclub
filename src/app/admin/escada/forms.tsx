"use client";

import { Pencil } from "lucide-react";
import { useActionState, useState } from "react";
import { Msg } from "@/components/ui/msg";
import { ui } from "@/components/ui/styles";
import { saveTiersAction, setLevelAction } from "./actions";

type Tier = { key: "BRONZE" | "PRATA" | "OURO"; name: string; minCents: number; benefits: readonly string[] };
const reais = (c: number) => (c / 100).toLocaleString("pt-BR", { minimumFractionDigits: 0, maximumFractionDigits: 2 });

/** Gestão muda nome, mínimo e benefícios de cada nível (D-LADDER). */
export function TiersForm({ brandId, tiers }: { brandId: string; tiers: readonly Tier[] }) {
  const [open, setOpen] = useState(false);
  const [state, action, pending] = useActionState(saveTiersAction, undefined);
  if (!open)
    return (
      <div className="flex flex-wrap items-center gap-2">
        <button type="button" className={ui.ghostSm} onClick={() => setOpen(true)}><Pencil className="size-3.5" />Mudar faixas e benefícios</button>
        <Msg state={state} />
      </div>
    );
  return (
    <form action={action} className="flex flex-col gap-3">
      <input type="hidden" name="brandId" value={brandId} />
      <div className="grid gap-3 md:grid-cols-3">
        {tiers.map((t) => (
          <fieldset key={t.key} className={`${ui.inset} flex flex-col gap-2`}>
            <label className={ui.label}>Nome<input name={`${t.key}.name`} defaultValue={t.name} className={ui.inputSm} required /></label>
            <label className={ui.label}>Vendas mínimas no mês (R$)<input name={`${t.key}.min`} defaultValue={reais(t.minCents)} className={ui.inputSm} inputMode="decimal" required /></label>
            <label className={ui.label}>Benefícios (um por linha)<textarea name={`${t.key}.benefits`} defaultValue={t.benefits.join("\n")} rows={4} className={ui.inputSm} /></label>
          </fieldset>
        ))}
      </div>
      <p className={ui.hint}>As faixas novas valem na próxima revisão do dia 1º. Quem já foi revisada fica com o nível que tem.</p>
      <div className="flex flex-wrap items-center gap-2">
        <button className={ui.btnSm} disabled={pending}>Salvar faixas</button>
        <button type="button" className={ui.ghostSm} onClick={() => setOpen(false)}>Cancelar</button>
        <Msg state={state} />
      </div>
    </form>
  );
}

/** Ajuste manual do nível que vale agora, com motivo (Gestão). */
export function LevelForm({ creatorId, level, tiers }: { creatorId: string; level: string | null; tiers: readonly Tier[] }) {
  const [open, setOpen] = useState(false);
  const [state, action, pending] = useActionState(setLevelAction, undefined);
  if (!open) return <button type="button" className="self-start text-xs text-stone-500 underline-offset-2 hover:underline" onClick={() => setOpen(true)}>ajustar</button>;
  return (
    <form action={action} className="flex flex-wrap items-center gap-1.5">
      <input type="hidden" name="creatorId" value={creatorId} />
      <select name="level" defaultValue={level ?? ""} className={ui.inputSm} aria-label="Nível">
        <option value="">Sem nível</option>
        {tiers.map((t) => <option key={t.key} value={t.key}>{t.name}</option>)}
      </select>
      <input name="reason" placeholder="Motivo (obrigatório)" className={`${ui.inputSm} w-48`} required minLength={5} />
      <button className={ui.btnSm} disabled={pending}>Salvar</button>
      <button type="button" className={ui.ghostSm} onClick={() => setOpen(false)}>Cancelar</button>
      <Msg state={state} />
    </form>
  );
}

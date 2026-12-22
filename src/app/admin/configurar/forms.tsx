"use client";

import { useActionState } from "react";
import { Msg } from "@/components/ui/msg";
import { ui } from "@/components/ui/styles";
import type { SetupDecision } from "@/domain";
import { decideAction } from "./actions";

const FIELD: Partial<Record<SetupDecision, { label: string; placeholder: string; mode: "text" | "decimal" | "numeric" }>> = {
  PROFILE: { label: "Faixa de seguidores", placeholder: "de quantos a quantos seguidores", mode: "text" },
  COMMISSION: { label: "Comissão (%)", placeholder: "digite a porcentagem", mode: "decimal" },
  DISCOUNT: { label: "Desconto do cupom (%)", placeholder: "digite a porcentagem", mode: "decimal" },
  PAYMENT: { label: "Mínimo para liberar (R$)", placeholder: "digite o valor", mode: "decimal" },
  CONTRACT: { label: "Duração em meses (0 = sem prazo)", placeholder: "digite os meses", mode: "numeric" },
};
const BUTTON: Record<SetupDecision, string> = {
  PROFILE: "Salvar faixa",
  COMMISSION: "Salvar comissão",
  DISCOUNT: "Salvar desconto",
  PRODUCT: "Confirmar produto",
  PAYMENT: "Confirmar pagamento",
  CONTRACT: "Confirmar contrato",
  OPEN: "Liberar aprovações",
};

/** Uma decisão da tela Configurar. O campo nasce vazio: o sistema não sugere valor. */
export function DecisionForm({ brandId, brandName, decision, decided, block }: { brandId: string; brandName: string; decision: SetupDecision; decided: boolean; block: string | null }) {
  const [state, action, pending] = useActionState(decideAction, undefined);
  const field = FIELD[decision];
  return (
    <form
      action={action}
      onSubmit={(e) => {
        if (decision === "OPEN" && !confirm(`Liberar as aprovações da ${brandName}? Ninguém é aprovada agora e nenhuma mensagem sai. As regras passam a ser mudadas em Marcas.`)) e.preventDefault();
      }}
      className={`${ui.inset} flex flex-col gap-3`}
    >
      <input type="hidden" name="brandId" value={brandId} />
      <input type="hidden" name="decision" value={decision} />
      {field && (
        <div className="flex flex-wrap items-end gap-3">
          <label className={`${ui.label} min-w-0 flex-[1_1_14rem]`}>
            {field.label}
            <input name="value" required inputMode={field.mode} placeholder={field.placeholder} disabled={block !== null} className={ui.input} />
          </label>
          {decision === "PAYMENT" && (
            <label className={`${ui.label} min-w-0 flex-[1_1_12rem]`}>
              O mínimo conta em
              <select name="basis" required defaultValue="" disabled={block !== null} className={ui.input}>
                <option value="" disabled>escolha</option>
                <option value="SALES">vendas da creator</option>
                <option value="COMMISSION">comissão acumulada</option>
              </select>
            </label>
          )}
        </div>
      )}
      {block && <p className={ui.hint}>{block}</p>}
      <button className={`${ui.btnSm} self-start`} disabled={pending || block !== null}>{pending ? "Salvando…" : decided ? "Mudar" : BUTTON[decision]}</button>
      <Msg state={state} />
    </form>
  );
}

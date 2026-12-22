import { Check, ChevronDown, CircleAlert, Hourglass, Link2, Unlink } from "lucide-react";
import Link from "next/link";
import { Card } from "@/components/ui/page";
import { badge, ui } from "@/components/ui/styles";
import { SETUP_LINKS, setupDecisionBlock, setupSteps, type SetupFacts, type SetupState } from "@/domain";
import { DecisionForm } from "./forms";

const STATE: Record<SetupState, { label: string; tone: string }> = {
  pronto: { label: "pronto", tone: badge.green },
  falta: { label: "falta", tone: badge.amber },
  opcional: { label: "opcional", tone: badge.neutral },
  esperando: { label: "depois", tone: badge.neutral },
};
const date = (d: string | null) => (d ? d.split("-").reverse().join("/") : "sem data");
const daysTo = (from: string, to: string | null) => (to ? Math.round((Date.parse(to) - Date.parse(from)) / 86_400_000) : null);
const inDays = (n: number | null) => (n === null ? "" : n > 1 ? `faltam ${n} dias` : n === 1 ? "é amanhã" : n === 0 ? "é hoje" : "já passou");

/** Tela "Configurar" (D-BRANDSETUP): o que falta na marca, uma etapa por vez, com quem resolve. Só exibe. */
export function SetupView({ brandId, facts, admin }: { brandId: string; facts: SetupFacts; admin: boolean }) {
  const steps = setupSteps(facts);
  const done = steps.filter((s) => s.state === "pronto").length;
  const next = steps.find((s) => s.state === "falta") ?? null;
  const opened = !facts.pending.includes("OPEN");
  const tiles = [
    { label: "Creators", value: `${facts.activeCreators}${facts.creatorGoal ? ` de ${facts.creatorGoal}` : ""}`, hint: "ativas na marca" },
    { label: "Candidatas", value: String(facts.candidates), hint: "esperando decisão" },
    { label: "Produto na mão", value: date(facts.productDueOn).slice(0, 5), hint: inDays(daysTo(facts.today, facts.productDueOn)) },
    { label: "Pré-lançamento", value: date(facts.launchOn).slice(0, 5), hint: inDays(daysTo(facts.today, facts.launchOn)) },
  ];
  return (
    <>
      <section className="@container relative isolate overflow-hidden rounded-[32px] text-white shadow-[0_30px_60px_-34px_var(--brand)]">
        <div aria-hidden className="brand-art absolute inset-0 -z-10" />
        <div className="flex flex-col gap-5 p-5 md:p-7">
          <div className="min-w-0">
            <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">Configurar {facts.brandName}</h1>
            <p className="mt-1 max-w-2xl text-sm text-white/90">
              {done} de {steps.length} etapas prontas. {opened ? "As aprovações estão liberadas." : `Ninguém pode ser aprovada ainda.${next ? ` Comece por: ${next.title}.` : ""}`}
            </p>
          </div>
          <div className="grid grid-cols-2 gap-2 @3xl:grid-cols-4">
            {tiles.map((t) => (
              <div key={t.label} className="frost-tile flex min-w-0 flex-col gap-0.5 rounded-2xl px-3.5 py-3 text-stone-900 dark:text-white">
                <span className="truncate text-xs font-semibold text-stone-600 dark:text-stone-300">{t.label}</span>
                <span className="text-xl font-semibold tabular-nums leading-tight">{t.value}</span>
                <span className="truncate text-xs text-stone-600 dark:text-stone-300">{t.hint}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {!admin && <p className={ui.muted}>Você acompanha por aqui. Quem define as regras é o super admin.</p>}

      <ol className="flex flex-col gap-3">
        {steps.map((s, i) => (
          <li key={s.key}>
            <details open={s.key === next?.key} className="glass group rounded-3xl">
              <summary className="flex cursor-pointer list-none items-center gap-3 p-4 md:px-6">
                <span className={`grid size-8 shrink-0 place-content-center rounded-full text-sm font-semibold ${s.state === "pronto" ? "bg-emerald-600 text-white" : "bg-stone-500/15"}`}>
                  {s.state === "pronto" ? <Check className="size-4" aria-hidden /> : i + 1}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold">{s.title}</span>
                  <span className="block text-sm text-stone-600 dark:text-stone-400">{s.owner}</span>
                </span>
                <span className={STATE[s.state].tone}>{STATE[s.state].label}</span>
                <ChevronDown className="size-4 shrink-0 text-stone-500 transition-transform group-open:rotate-180" aria-hidden />
              </summary>
              <div className="flex flex-col gap-4 px-4 pb-5 md:px-6 md:pl-[4.25rem]">
                <p className="text-sm">{s.why}</p>
                <ul className="flex flex-col gap-2 text-sm">
                  {s.checks.map((c) => (
                    <li key={c.label} className="flex items-start gap-2">
                      {c.ok ? <Check className="mt-0.5 size-4 shrink-0 text-emerald-600" aria-label="Pronto" /> : c.optional ? <Hourglass className="mt-0.5 size-4 shrink-0 text-stone-400" aria-label="Opcional" /> : <CircleAlert className="mt-0.5 size-4 shrink-0 text-amber-600" aria-label="Falta" />}
                      <span>
                        {c.label}
                        {c.optional && !c.ok && <span className="text-stone-500"> (opcional)</span>}
                        {c.hint && !c.ok && <span className="block text-stone-600 dark:text-stone-400">{c.hint}</span>}
                      </span>
                    </li>
                  ))}
                </ul>
                <div>
                  <p className="text-sm font-semibold">Como fazer</p>
                  <ol className="mt-1 list-decimal space-y-1 pl-5 text-sm">{s.how.map((h) => <li key={h}>{h}</li>)}</ol>
                </div>
                {s.link && (admin || s.key === "captacao") && <Link href={s.link.href} className={`${ui.ghostSm} self-start`}>{s.link.label}</Link>}
                {s.decision && admin && !opened && (
                  <DecisionForm brandId={brandId} brandName={facts.brandName} decision={s.decision} decided={!facts.pending.includes(s.decision)} block={setupDecisionBlock(facts, s.decision)} />
                )}
              </div>
            </details>
          </li>
        ))}
      </ol>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card title="O que já está ligado" icon={<Link2 className="size-4" />}>
          <ul className="flex list-disc flex-col gap-2 pl-5 text-sm">{SETUP_LINKS.connected.map((t) => <li key={t}>{t}</li>)}</ul>
        </Card>
        <Card title="O que continua separado" icon={<Unlink className="size-4" />}>
          <ul className="flex list-disc flex-col gap-2 pl-5 text-sm">{SETUP_LINKS.separate.map((t) => <li key={t}>{t}</li>)}</ul>
        </Card>
      </div>
    </>
  );
}

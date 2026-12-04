import Link from "next/link";
import { ChevronRight, Mountain } from "lucide-react";
import { Avatar } from "@/components/ui/avatar";
import { ui } from "@/components/ui/styles";
import { formatBRL, levelName, type LadderLevelKey } from "@/domain";
import type { PortalLadder } from "@/lib/ladder";

const M = ({ children }: { children: React.ReactNode }) => <span className="money">{children}</span>;
const dm = (k: string) => `${k.slice(8, 10)}/${k.slice(5, 7)}`;
const dmy = (k: string) => `${k.slice(8, 10)}/${k.slice(5, 7)}/${k.slice(0, 4)}`;

export function LevelPill({ level, tiers, big = false }: { level: LadderLevelKey; tiers: PortalLadder["tiers"]; big?: boolean }) {
  const t = tiers.find((x) => x.key === level);
  const size = big ? "px-3.5 py-1 text-sm" : "px-2.5 py-0.5 text-xs";
  if (!t) return <span className={`inline-flex items-center rounded-full bg-stone-500/15 font-semibold text-stone-700 dark:text-stone-300 ${size}`}>{levelName(null, tiers)}</span>;
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full font-semibold ${size}`} style={{ backgroundColor: `${t.color}2e`, color: t.color }}>
      <span className="size-2 rounded-full" style={{ backgroundColor: t.color }} />
      {t.name}
    </span>
  );
}

function Progress({ l }: { l: PortalLadder }) {
  // Vendas do mês abaixo do nível que ela tem: a barra mostra quanto falta para manter esse nível.
  const cur = l.keepMissingCents !== null ? l.tiers.find((t) => t.key === l.level) : null;
  if (cur && l.keepMissingCents !== null)
    return (
      <div className="flex flex-col gap-1.5">
        <div className="h-2 w-full overflow-hidden rounded-full bg-stone-200/70 dark:bg-white/10">
          <div className="h-full rounded-full" style={{ width: `${Math.round(Math.min(1, l.salesCents / cur.minCents) * 100)}%`, backgroundColor: cur.color }} />
        </div>
        <p className="text-sm">
          Faltam <strong><M>{formatBRL(l.keepMissingCents)}</M></strong> em vendas este mês para manter o {cur.name} na revisão de {dm(l.nextReviewDay)}.
        </p>
      </div>
    );
  const next = l.next ? l.tiers.find((t) => t.key === l.next!.key) : null;
  if (!next || !l.next) return <p className="text-sm font-medium">Você chegou ao topo da Escada este mês. 🏆</p>;
  return (
    <div className="flex flex-col gap-1.5">
      <div className="h-2 w-full overflow-hidden rounded-full bg-stone-200/70 dark:bg-white/10">
        <div className="h-full rounded-full" style={{ width: `${Math.round(l.next.ratio * 100)}%`, backgroundColor: next.color }} />
      </div>
      <p className="text-sm">
        {l.close ? "Falta pouco! " : ""}Faltam <strong><M>{formatBRL(l.next.missingCents)}</M></strong> em vendas este mês para chegar ao {next.name}.
      </p>
    </div>
  );
}

/** Frase do nível: antes da 1ª revisão, a simulação; depois, o que vale e o que manter. */
function Status({ l }: { l: PortalLadder }) {
  if (!l.reviewed)
    return (
      <p className={ui.hint}>
        A Escada começa a contar com as vendas deste mês. O seu primeiro nível sai em {dmy(l.firstReviewDay)}.
        {l.salesCents > 0 && <> Com as vendas de hoje, você ficaria <strong>{levelName(l.projected, l.tiers)}</strong>.</>}
      </p>
    );
  if (l.keepMissingCents !== null) {
    const below = l.tiers.findIndex((t) => t.key === l.level) - 1;
    return (
      <p className={ui.hint}>
        Se não chegar, você desce só um nível, para {below >= 0 ? l.tiers[below]!.name : "Sem nível"}
        {below >= 0 ? " (sem nenhuma venda no mês, fica sem nível)" : ""}. Todo mês dá para subir de novo.
      </p>
    );
  }
  return <p className={ui.hint}>Próxima revisão em {dm(l.nextReviewDay)}, com as vendas deste mês.</p>;
}

/** Cartão da Escada no Início (D-LADDER, parte 2). */
export function LadderCard({ l, base }: { l: PortalLadder; base: string }) {
  return (
    <Link href={`${base}/escada`} className="glass flex flex-col gap-3 rounded-3xl p-4 hover:shadow-sm md:p-5">
      <div className="flex items-center gap-3">
        <span className="grid size-9 shrink-0 place-content-center rounded-2xl bg-brand/10 text-brand dark:bg-brand-2/15 dark:text-brand-2"><Mountain className="size-4" /></span>
        <span className="min-w-0 flex-1">
          <span className="block font-semibold">Sua Escada</span>
          <span className="text-sm text-stone-600 dark:text-stone-300">{l.position ? `Você está em ${l.position}º no ranking do mês` : "Sua primeira venda do mês já coloca você no ranking"}</span>
        </span>
        <LevelPill level={l.level} tiers={l.tiers} />
        <ChevronRight className="size-4 shrink-0 text-stone-400" />
      </div>
      <Progress l={l} />
      <Status l={l} />
    </Link>
  );
}

/** Página da Escada no portal: nível, quanto falta, os níveis com benefícios, o ranking (só nome e posição) e as regras. */
export function LadderView({ l, brandName, otherBrands }: { l: PortalLadder; brandName: string; otherBrands: string[] }) {
  const moved = l.lastMove && l.lastMove.move !== "manteve" ? l.lastMove : null;
  return (
    <div className="flex flex-col gap-4 md:gap-6">
      <section className={`${ui.card}`}>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h1 className={ui.title}>Escada {brandName}</h1>
          <LevelPill level={l.level} tiers={l.tiers} big />
        </div>
        {moved && (
          <p className="text-sm">
            {moved.move === "subiu"
              ? <>Você subiu de {levelName(moved.from, l.tiers)} para <strong>{levelName(l.level, l.tiers)}</strong> na última revisão. Parabéns!</>
              : <>Na última revisão você foi de {levelName(moved.from, l.tiers)} para {levelName(l.level, l.tiers)}. Dá para voltar já no próximo mês.</>}
          </p>
        )}
        <div className="grid grid-cols-2 gap-2">
          <div className={ui.inset}><p className={ui.hint}>Vendas no mês</p><p className="text-xl font-semibold tabular-nums"><M>{formatBRL(l.salesCents)}</M></p></div>
          <div className={ui.inset}><p className={ui.hint}>Sua posição</p><p className="text-xl font-semibold tabular-nums">{l.position ? `${l.position}º de ${l.ranked}` : "—"}</p></div>
        </div>
        <Progress l={l} />
        <Status l={l} />
      </section>

      <section className={ui.card}>
        <h2 className={ui.h2}>Os níveis</h2>
        <ul className="flex flex-col gap-2">
          {l.tiers.map((t) => (
            <li key={t.key} className={`${ui.inset} flex flex-col gap-1.5 ${t.key === l.level ? "ring-2" : ""}`} style={t.key === l.level ? { ["--tw-ring-color" as string]: t.color } : undefined}>
              <div className="flex items-center justify-between gap-2">
                <LevelPill level={t.key} tiers={l.tiers} />
                <span className="text-sm font-medium tabular-nums">a partir de <M>{formatBRL(t.minCents)}</M> no mês</span>
              </div>
              {t.benefits.length > 0 && <ul className="list-disc pl-5 text-sm">{t.benefits.map((b) => <li key={b}>{b}</li>)}</ul>}
            </li>
          ))}
        </ul>
      </section>

      <section className={ui.card}>
        <h2 className={ui.h2}>Ranking do mês</h2>
        {l.ranking.length === 0 ? (
          <p className={ui.muted}>Ninguém vendeu ainda este mês. A primeira venda já coloca você no topo!</p>
        ) : (
          <ol className="flex flex-col gap-1.5 text-sm">
            {l.ranking.map((r) => (
              <li key={r.id} className={`flex items-center gap-2 ${r.me ? "font-semibold" : ""}`}>
                <span className="w-8 tabular-nums text-stone-500">{r.position}º</span>
                <Avatar name={r.name} id={r.id} size="sm" />
                {r.me ? "Você" : r.name}
              </li>
            ))}
          </ol>
        )}
        {l.notYet > 0 && <p className={ui.hint}>{l.notYet === 1 ? "1 creator ainda não vendeu" : `${l.notYet} creators ainda não venderam`} este mês.</p>}
        <p className={ui.hint}>No ranking aparecem só o nome e a posição; o valor de cada uma fica só com ela. Empate: fica na frente quem chegou primeiro ao valor.</p>
      </section>

      <section className={ui.card}>
        <h2 className={ui.h2}>Como funciona</h2>
        <ul className="flex list-disc flex-col gap-1 pl-5 text-sm">
          <li>Contam as vendas pagas com o seu cupom ou link no mês, pela data do pagamento.</li>
          <li>No dia 1º o mês fecha e sai o seu nível para o mês que começa.</li>
          <li>Se vender mais, você sobe direto para o nível das suas vendas, mesmo pulando um.</li>
          <li>Se vender menos, desce no máximo um nível por mês. Sem nenhuma venda no mês, fica sem nível.</li>
          <li>Todo mês começa do zero: vale o que você vender no mês.</li>
          {otherBrands.length > 0 && <li>Cada marca tem a sua Escada e o seu ranking. Na {otherBrands.join(" e na ")} você vê a Escada de lá ao trocar de marca.</li>}
        </ul>
      </section>
    </div>
  );
}

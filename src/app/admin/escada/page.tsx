import { Download } from "lucide-react";
import Link from "next/link";
import { redirect } from "next/navigation";
import { Card, Kpi, PageHeader } from "@/components/ui/page";
import { badge, ui } from "@/components/ui/styles";
import { formatBRL, levelName, monthNamePt, type LadderLevelKey, type LadderTier } from "@/domain";
import { can } from "@/lib/auth/permissions";
import { currentActor } from "@/lib/auth/current";
import { db } from "@/lib/db";
import { ladderBoard } from "@/lib/ladder";
import { staffContext } from "@/lib/staff/context";
import { LevelForm, TiersForm } from "./forms";

export const dynamic = "force-dynamic";

const monthText = (m: string) => `${monthNamePt(m)} de ${m.slice(0, 4)}`;
const dayText = (k: string) => `${k.slice(8, 10)}/${k.slice(5, 7)}/${k.slice(0, 4)}`;

function LevelBadge({ level, tiers }: { level: LadderLevelKey; tiers: readonly LadderTier[] }) {
  const t = tiers.find((x) => x.key === level);
  if (!t) return <span className={badge.neutral}>{levelName(null, tiers)}</span>;
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-semibold" style={{ backgroundColor: `${t.color}26`, color: t.color }}>
      <span className="size-2 rounded-full" style={{ backgroundColor: t.color }} />
      {t.name}
    </span>
  );
}

/**
 * D-LADDER: tela da Escada para a equipe. O mês corrente ao vivo (vendas, posição, quanto falta), o nível que vale (da
 * revisão do dia 1º), a simulação "se o mês fechasse hoje", as faixas da marca e o ajuste manual com motivo.
 */
export default async function LadderPage() {
  const actor = await currentActor();
  if (!actor) redirect("/entrar?next=/admin/escada");
  const { brand } = await staffContext(actor);
  if (!brand) return <p className={ui.muted}>Nenhuma marca.</p>;
  if (!can(actor.grants, "creators.view", brand.id) || !can(actor.grants, "money.view", brand.id)) redirect("/admin");
  const b = await ladderBoard(db(), actor, brand.id);
  const reviewed = b.lastReviewedMonth !== null;
  const nextReview = (() => {
    const [y, m] = b.month.split("-").map(Number) as [number, number];
    return m === 12 ? `${y + 1}-01-01` : `${y}-${String(m + 1).padStart(2, "0")}-01`;
  })();
  const moves = b.lastReview?.moves ?? [];
  const up = moves.filter((m) => m.move === "subiu");
  const down = moves.filter((m) => m.move === "desceu");
  const nameOf = new Map(b.rows.map((r) => [r.creatorId, r.name]));

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        title="Escada"
        actions={<a href="/admin/escada/planilha" className={ui.ghostSm}><Download className="size-3.5" />Planilha (Excel)</a>}
      >
        Bronze, Prata e Ouro pelas vendas do mês (pela data do pagamento). No dia 1º o sistema revisa o mês que fechou: sobe direto para o nível
        das vendas, desce no máximo um nível, e quem não vendeu nada fica sem nível. UGC e desligadas ficam fora. O ranking é só desta marca.
      </PageHeader>

      {!b.enabled ? (
        <Card><p className={ui.muted}>A Escada não está ligada nesta marca.</p></Card>
      ) : !reviewed ? (
        <div className={`${ui.inset} text-sm`}>
          A primeira revisão é em <b>{b.firstReviewDay ? dayText(b.firstReviewDay) : "—"}</b>, com as vendas de {b.ladderFrom ? monthText(b.ladderFrom) : "—"}. Até lá todas
          aparecem sem nível; a coluna <b>Se fechasse hoje</b> mostra o que a revisão daria com as vendas de agora.
        </div>
      ) : null}

      {b.tiersProblem && <p className={ui.error}>Faixas com problema: {b.tiersProblem}</p>}

      <Card title={`Faixas desta marca`}>
        <div className="grid gap-3 md:grid-cols-3">
          {b.tiers.map((t) => (
            <div key={t.key} className={`${ui.inset} flex flex-col gap-2`}>
              <div className="flex items-center justify-between gap-2">
                <LevelBadge level={t.key} tiers={b.tiers} />
                <span className="text-sm font-semibold tabular-nums">a partir de {formatBRL(t.minCents)}</span>
              </div>
              {t.benefits.length > 0 ? (
                <ul className="list-disc pl-5 text-sm">{t.benefits.map((x) => <li key={x}>{x}</li>)}</ul>
              ) : (
                <p className={ui.hint}>Sem benefício cadastrado.</p>
              )}
              <p className={ui.hint}>
                Agora: {b.counts.now[t.key]} · se fechasse hoje: {b.counts.projected[t.key]}
              </p>
            </div>
          ))}
        </div>
        <p className={ui.hint}>Sem nível agora: {b.counts.now.SEM} · se fechasse hoje: {b.counts.projected.SEM}</p>
        {b.canEdit && <TiersForm brandId={brand.id} tiers={b.tiers} />}
      </Card>

      {b.lastReview && (
        <Card title={`Revisão de ${monthText(b.lastReview.month)}`}>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            <Kpi label="Subiram" value={up.length} />
            <Kpi label="Desceram" value={down.length} tone={down.length ? "amber" : undefined} />
            <Kpi label="Mantiveram" value={moves.length - up.length - down.length} />
            <Kpi label="Revisadas" value={moves.length} />
          </div>
          {(up.length > 0 || down.length > 0) && (
            <ul className="flex flex-col gap-1 text-sm">
              {[...up, ...down].map((m) => (
                <li key={m.creatorId}>
                  {nameOf.get(m.creatorId) ?? "—"}: {levelName(m.from, b.tiers)} → {levelName(m.to, b.tiers)}
                </li>
              ))}
            </ul>
          )}
        </Card>
      )}

      <Card title={`Ranking de ${monthText(b.month)}`}>
        <p className={ui.hint}>
          Vendas ao vivo do mês. Próxima revisão em {dayText(nextReview)}. Empate: fica na frente quem chegou primeiro ao valor.
        </p>
        <ul className={`${ui.list} md:hidden`}>
          {b.rows.map((r) => {
            const next = r.nextKey ? b.tiers.find((t) => t.key === r.nextKey) : null;
            return (
              <li key={r.creatorId} className={ui.row}>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="mr-1.5 tabular-nums text-stone-500">{r.position ?? "—"}</span>
                    <Link href={`/admin/creators/${r.creatorId}`} className="font-medium hover:underline">{r.name}</Link>
                    <span className="block text-xs text-stone-500">{r.orders} {r.orders === 1 ? "pedido" : "pedidos"}</span>
                  </div>
                  <span className="text-right font-semibold tabular-nums">{formatBRL(r.salesCents)}</span>
                </div>
                <div className="flex flex-wrap items-center gap-1.5 text-xs">
                  <span className="text-stone-500">Vale:</span><LevelBadge level={r.level} tiers={b.tiers} />
                  <span className="ml-2 text-stone-500">Se fechasse hoje:</span><LevelBadge level={r.projected} tiers={b.tiers} />
                </div>
                {next && <span className="text-xs">faltam {formatBRL(r.nextMissingCents ?? 0)} para {next.name}{r.close && <span className={`${badge.amber} ml-1`}>falta pouco</span>}</span>}
                {r.keepMissingCents !== null && <span className="text-xs text-amber-700 dark:text-amber-300">faltam {formatBRL(r.keepMissingCents)} para manter</span>}
                {r.manual && <span className={ui.hint}>ajustado: {r.manual.reason}</span>}
                {b.canEdit && reviewed && <LevelForm creatorId={r.creatorId} level={r.level} tiers={b.tiers} />}
              </li>
            );
          })}
        </ul>
        <div className="hidden overflow-x-auto md:block">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-left text-xs uppercase tracking-wide text-stone-500">
                <th className="py-2 pr-3">#</th>
                <th className="py-2 pr-3">Creator</th>
                <th className="py-2 pr-3">Nível que vale</th>
                <th className="py-2 pr-3 text-right">Vendas do mês</th>
                <th className="py-2 pr-3">Próximo nível</th>
                <th className="py-2 pr-3">Se fechasse hoje</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-200/70 dark:divide-white/10">
              {b.rows.map((r) => {
                const next = r.nextKey ? b.tiers.find((t) => t.key === r.nextKey) : null;
                const ratio = next ? Math.min(1, r.salesCents / next.minCents) : 1;
                return (
                  <tr key={r.creatorId} className="align-top">
                    <td className="py-2.5 pr-3 tabular-nums text-stone-500">{r.position ?? "—"}</td>
                    <td className="py-2.5 pr-3">
                      <Link href={`/admin/creators/${r.creatorId}`} className="font-medium hover:underline">{r.name}</Link>
                      {r.instagram && <span className="block text-xs text-stone-500">@{r.instagram.replace(/^@/, "")}</span>}
                    </td>
                    <td className="py-2.5 pr-3">
                      <div className="flex flex-col items-start gap-1">
                        <LevelBadge level={r.level} tiers={b.tiers} />
                        {r.manual && <span className={ui.hint} title={r.manual.reason}>ajustado: {r.manual.reason}</span>}
                        {b.canEdit && reviewed && <LevelForm creatorId={r.creatorId} level={r.level} tiers={b.tiers} />}
                      </div>
                    </td>
                    <td className="py-2.5 pr-3 text-right tabular-nums">
                      {formatBRL(r.salesCents)}
                      <span className="block text-xs text-stone-500">{r.orders} {r.orders === 1 ? "pedido" : "pedidos"}</span>
                    </td>
                    <td className="py-2.5 pr-3">
                      {next ? (
                        <div className="flex min-w-40 flex-col gap-1">
                          <div className="h-1.5 w-full overflow-hidden rounded-full bg-stone-200/70 dark:bg-white/10">
                            <div className="h-full rounded-full" style={{ width: `${Math.round(ratio * 100)}%`, backgroundColor: next.color }} />
                          </div>
                          <span className="text-xs">
                            faltam {formatBRL(r.nextMissingCents ?? 0)} para {next.name}
                            {r.close && <span className={`${badge.amber} ml-1`}>falta pouco</span>}
                          </span>
                        </div>
                      ) : (
                        <span className="text-xs text-stone-500">no topo</span>
                      )}
                      {r.keepMissingCents !== null && <span className="block text-xs text-amber-700 dark:text-amber-300">faltam {formatBRL(r.keepMissingCents)} para manter</span>}
                    </td>
                    <td className="py-2.5 pr-3"><LevelBadge level={r.projected} tiers={b.tiers} /></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {b.rows.length === 0 && <p className={ui.muted}>Nenhuma creator na Escada.</p>}
      </Card>
    </div>
  );
}

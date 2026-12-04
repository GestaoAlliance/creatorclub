import { headers } from "next/headers";
import { publicOrigin } from "@/lib/site";
import { HomeView } from "@/components/portal/home-view";
import { KitBanner } from "@/components/portal/kit-banner";
import { InstallCard } from "@/components/portal/install-app";
import { db } from "@/lib/db";
import { portalHomeExtras } from "@/lib/portal/motivation";
import { currentPortalContext } from "@/lib/portal/current";
import { portalCoupons } from "@/lib/portal/coupons";
import { portalSummary } from "@/lib/portal/home";
import { portalCampaigns } from "@/lib/campaigns/campaigns";
import { portalLadder } from "@/lib/ladder";
import { LadderCard } from "@/components/portal/ladder-view";
import Link from "next/link";
import { Sparkles, Trophy } from "lucide-react";
import { signupBrands } from "@/app/inscricao/hero";

export const dynamic = "force-dynamic";

// Início do portal (E7.2; M0.0.5: com o cupom, o link e os cliques). O acesso é conferido de novo aqui (cada página decide, não só a moldura).
export default async function PortalHome({ params }: { params: Promise<{ marca: string }> }) {
  const { marca } = await params;
  const ctx = await currentPortalContext(marca);
  const base = `/portal/${ctx.brand.slug}`;
  const [summary, kit, coupons, extras, ladder] = await Promise.all([
    portalSummary(db(), ctx),
    // Kit esperando escolha (D-WELCOMEKIT, D-KIT): aviso no topo, boas-vindas primeiro.
    db().kitGrant.findFirst({ where: { creatorId: ctx.creatorId, brandId: ctx.brand.id, status: "PENDING" }, orderBy: [{ kind: "desc" }, { month: "asc" }], select: { kind: true, products: true } }),
    portalCoupons(db(), ctx),
    // D-PORTALHOME: próximos passos, dica do dia, próximo kit, conquistas e faixa de posição.
    portalHomeExtras(db(), ctx),
    // D-LADDER: o nível dela na Escada da marca.
    portalLadder(db(), ctx),
  ]);
  // M4.5 (D-CAMPAIGN): campanha aberta (em breve ou acontecendo) aparece no Início.
  const open = (await portalCampaigns(db(), ctx)).filter((c) => c.phase === "SOON" || c.phase === "RUNNING");
  // D-DOMAIN: o link sai sempre com o domínio do site (APP_URL).
  const origin = publicOrigin(await headers());
  // D-JOINBRAND: marcas da Alliance em que ela ainda não está (o cadastro abre já preenchido, sem senha).
  const mine = new Set(ctx.brands.map((b) => b.slug));
  const others = ctx.viewAs || ctx.status !== "ACTIVE" ? [] : (await signupBrands()).filter((b) => !mine.has(b.slug));
  return (
    <div className="flex flex-col gap-6">
      {kit && <KitBanner base={base} brandSlug={ctx.brand.slug} products={kit.products} welcome={kit.kind === "WELCOME"} />}
      {/* D-INSTALLAPP / D-PORTALSIMPLE: um cartão pequeno, só no primeiro acesso. */}
      {!ctx.viewAs && <InstallCard brandName={ctx.brand.name} base={base} />}
      <HomeView top={(ladder || open.length > 0) && (<>
        {ladder && <LadderCard l={ladder} base={base} />}
        {open.length > 0 && (
        <Link href={`${base}/campanhas`} className="glass flex items-center gap-3 rounded-3xl p-4 hover:shadow-sm md:p-5">
          <span className="grid size-9 shrink-0 place-content-center rounded-2xl bg-amber-100 text-amber-700 dark:bg-amber-900/40 dark:text-amber-300"><Trophy className="size-4" /></span>
          <span className="min-w-0 flex-1">
            <span className="block font-semibold">{open.length === 1 ? open[0]!.name : `${open.length} campanhas abertas`}</span>
            <span className="text-sm text-stone-600 dark:text-stone-300">{open.some((c) => c.canJoin) ? "Veja os prêmios e participe →" : "Veja o seu lugar no placar →"}</span>
          </span>
        </Link>
        )}
      </>)} s={summary} base={base} ugc={ctx.ugcOnly} extras={extras} brandSlug={ctx.brand.slug} coupons={{ list: coupons, origin, brandName: ctx.brand.name, deactivated: ctx.status === "DEACTIVATED" }} />
      {others.length > 0 && (
        <section className="glass flex flex-col gap-3 rounded-3xl p-4 md:p-5">
          <p className="flex items-center gap-2 font-semibold"><Sparkles className="size-4" /> Quer divulgar outra marca da Alliance?</p>
          <p className="text-sm text-stone-600 dark:text-stone-300">Com a mesma conta: seus dados já vão preenchidos. A equipe da marca analisa e, aprovada, o contrato chega para você assinar. Cada marca tem o seu cupom, as suas vendas e o seu saldo.</p>
          <div className="flex flex-wrap gap-2">
            {others.map((b) => (
              <Link key={b.slug} href={`/inscricao/${b.slug}`} className="rounded-full px-4 py-2 text-sm font-semibold text-white shadow-sm" style={{ background: b.color }}>
                Divulgar a {b.name}
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

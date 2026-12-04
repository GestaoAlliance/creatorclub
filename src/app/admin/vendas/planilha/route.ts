import { dayKey } from "@/domain";
import { can } from "@/lib/auth/permissions";
import { currentActor } from "@/lib/auth/current";
import { db } from "@/lib/db";
import { productReport } from "@/lib/reports/products";
import { productsSheet, rankingSheet, RANKING_SORTS, sortRanking, type RankingSort } from "@/lib/reports/sales-export";
import { staffContext } from "@/lib/staff/context";
import { staffDashboard, type DashCategory } from "@/lib/staff/dashboard";
import { staffPeriod } from "@/lib/staff/period";
import { buildXlsxBook, XLSX_TYPE } from "@/lib/xlsx";

export const dynamic = "force-dynamic";

const CATS: DashCategory[] = ["", "INFLUENCER", "PRESCRITOR", "UGC"];
const br = (k: string) => `${k.slice(8, 10)}/${k.slice(5, 7)}/${k.slice(0, 4)}`;

// D-REPORTS: Excel da tela de Vendas (mesmo período, tipo, busca e ordem): ranking de creators e top produtos.
export async function GET(req: Request) {
  const actor = await currentActor();
  if (!actor) return new Response("Entre para baixar.", { status: 401 });
  const { brand } = await staffContext(actor);
  if (!brand) return new Response("Nenhuma marca.", { status: 404 });
  if (!can(actor.grants, "money.view", brand.id)) return new Response("Sem permissão.", { status: 403 });
  const q = new URL(req.url).searchParams;
  const tz = (await db().brand.findUniqueOrThrow({ where: { id: brand.id }, select: { timezone: true } })).timezone;
  const sp = Object.fromEntries(["p", "periodo", "de", "ate"].flatMap((k) => (q.get(k) ? [[k, q.get(k)!]] : [])));
  const period = await staffPeriod(sp, tz);
  const category = CATS.find((c) => c === q.get("tipo")) ?? "";
  const ordem = (RANKING_SORTS.find((o) => o === q.get("ordem")) ?? "vendas") as RankingSort;
  const [d, products] = await Promise.all([staffDashboard(db(), brand.id, period, category), productReport(db(), brand.id, period, "creators")]);
  const label = `${br(period.from)} a ${br(period.to)}`;
  const file = buildXlsxBook([rankingSheet(sortRanking(d.ranking, ordem, q.get("q") ?? ""), label), productsSheet(products, label)]);
  return new Response(new Uint8Array(file), {
    headers: {
      "Content-Type": XLSX_TYPE,
      "Content-Disposition": `attachment; filename="vendas-${brand.slug}-${period.from}_${period.to}-${dayKey(new Date())}.xlsx"`,
      "Cache-Control": "no-store",
    },
  });
}

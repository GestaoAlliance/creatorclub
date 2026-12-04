import { dayKey } from "@/domain";
import { currentActor } from "@/lib/auth/current";
import { creatorsReportSheet } from "@/lib/creators/report";
import { ProfileError } from "@/lib/creators/profile";
import { db } from "@/lib/db";
import { scopedActor, staffContext } from "@/lib/staff/context";
import { staffPeriod } from "@/lib/staff/period";
import { buildXlsxBook, XLSX_TYPE } from "@/lib/xlsx";

export const dynamic = "force-dynamic";

// D-REPORTS: ficha completa em Excel (todas da lista ou as marcadas em `ids`), cada bloco conforme a permissão.
export async function GET(req: Request) {
  const actor = await currentActor();
  if (!actor) return new Response("Entre para baixar.", { status: 401 });
  const { brand } = await staffContext(actor);
  if (!brand) return new Response("Nenhuma marca.", { status: 404 });
  const q = new URL(req.url).searchParams;
  const tz = (await db().brand.findUniqueOrThrow({ where: { id: brand.id }, select: { timezone: true } })).timezone;
  const p = q.get("p");
  const period = await staffPeriod(p ? { p } : {}, tz);
  const ids = (q.get("ids") ?? "").split(",").filter((x) => /^[0-9a-f-]{36}$/.test(x));
  try {
    const sheet = await creatorsReportSheet(db(), scopedActor(actor, brand.id), brand.id, period, ids);
    return new Response(new Uint8Array(buildXlsxBook([sheet])), {
      headers: {
        "Content-Type": XLSX_TYPE,
        "Content-Disposition": `attachment; filename="creators-${brand.slug}-${ids.length ? `${ids.length}-marcadas-` : ""}${dayKey(new Date(), tz)}.xlsx"`,
        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    if (error instanceof ProfileError) return new Response(error.message, { status: 403 });
    throw error;
  }
}

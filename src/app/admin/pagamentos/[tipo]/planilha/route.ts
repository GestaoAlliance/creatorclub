import { dayKey } from "@/domain";
import { currentActor } from "@/lib/auth/current";
import { db } from "@/lib/db";
import { scopedActor, staffContext } from "@/lib/staff/context";
import { staffPeriod } from "@/lib/staff/period";
import { PayFlowError } from "@/lib/payouts/month-board";
import { PayCheckError } from "@/lib/payouts/check";
import { payReportSheets } from "@/lib/payouts/report";
import { buildXlsxBook, XLSX_TYPE } from "@/lib/xlsx";

export const dynamic = "force-dynamic";

// D-REPORTS: Excel com todas as etapas da fila (os pagos, do período escolhido) e a conta de cada creator na aba 2.
export async function GET(req: Request, ctx: RouteContext<"/admin/pagamentos/[tipo]/planilha">) {
  const { tipo } = await ctx.params;
  const kind = tipo === "cpf" ? "CPF" : tipo === "cnpj" ? "CNPJ" : null;
  if (!kind) return new Response("Não encontrado.", { status: 404 });
  const actor = await currentActor();
  if (!actor) return new Response("Entre para baixar.", { status: 401 });
  const { brand } = await staffContext(actor);
  if (!brand) return new Response("Nenhuma marca.", { status: 404 });
  const q = new URL(req.url).searchParams;
  try {
    const tz = (await db().brand.findUniqueOrThrow({ where: { id: brand.id }, select: { timezone: true } })).timezone;
    const p = q.get("p");
    const period = await staffPeriod(p ? { p } : {}, tz);
    const sheets = await payReportSheets(db(), scopedActor(actor, brand.id), brand.id, kind, period);
    return new Response(new Uint8Array(buildXlsxBook(sheets)), {
      headers: {
        "Content-Type": XLSX_TYPE,
        "Content-Disposition": `attachment; filename="pagamentos-${tipo}-${brand.slug}-pagos-${period.from}_${period.to}-${dayKey(new Date())}.xlsx"`,
        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    if (error instanceof PayFlowError || error instanceof PayCheckError) return new Response(error.message, { status: 403 });
    throw error;
  }
}

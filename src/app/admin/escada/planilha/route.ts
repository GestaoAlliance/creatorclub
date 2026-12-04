import { dayKey } from "@/domain";
import { can } from "@/lib/auth/permissions";
import { currentActor } from "@/lib/auth/current";
import { db } from "@/lib/db";
import { ladderBoard } from "@/lib/ladder";
import { ladderHistorySheet, ladderNowSheet } from "@/lib/ladder/report";
import { staffContext } from "@/lib/staff/context";
import { buildXlsxBook, XLSX_TYPE } from "@/lib/xlsx";

export const dynamic = "force-dynamic";

// D-LADDER: Excel da Escada (mês ao vivo + histórico das revisões), com a mesma conta da tela.
export async function GET() {
  const actor = await currentActor();
  if (!actor) return new Response("Entre para baixar.", { status: 401 });
  const { brand } = await staffContext(actor);
  if (!brand) return new Response("Nenhuma marca.", { status: 404 });
  if (!can(actor.grants, "creators.view", brand.id) || !can(actor.grants, "money.view", brand.id)) return new Response("Sem permissão.", { status: 403 });
  const board = await ladderBoard(db(), actor, brand.id);
  const file = buildXlsxBook([ladderNowSheet(board), await ladderHistorySheet(db(), brand.id, board.tiers)]);
  return new Response(new Uint8Array(file), {
    headers: {
      "Content-Type": XLSX_TYPE,
      "Content-Disposition": `attachment; filename="escada-${brand.slug}-${dayKey(new Date())}.xlsx"`,
      "Cache-Control": "no-store",
    },
  });
}

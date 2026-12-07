import { closeDueMonths } from "@/lib/commission/release";
import { runDueLadderReviews } from "@/lib/ladder";
import { grantGoalKits } from "@/lib/shipments/goal-kits";
import { isKitTick } from "@/domain";
import { grantTierKits } from "@/lib/shipments/tier-kits";
import { db } from "@/lib/db";
import { configuredSender } from "@/lib/email/sender";
import { emailPendingNotices, runDueNotices, siteOrigin } from "@/lib/notifications/scheduled";
import { configuredWhatsApp, whatsappPendingNotices } from "@/lib/notifications/whatsapp";
import { runWeeklySummaries } from "@/lib/notifications/weekly";
import { runShippingAlerts } from "@/lib/notifications/shipping";
import { remindReceipts } from "@/lib/shipments/reminders";
import { runFinanceAlerts } from "@/lib/notifications/finance";
import { jobHandlers } from "@/lib/jobs/handlers";
import { runJobs } from "@/lib/jobs/queue";
import { isAuthorizedBearer } from "@/lib/jobs/secret";
import { enqueueDueProductSyncs } from "@/lib/shopify/products";
import { enqueueDueReconciles } from "@/lib/shopify/reconcile";
import { enqueueDueInstagram } from "@/lib/instagram/sync";
import { enqueueDueContractChecks, remindUnsignedContracts } from "@/lib/autentique/applications";
import { enqueueDueOlistStock, runStockAlerts } from "@/lib/olist/stock";
import { enqueueDueOlistTracking } from "@/lib/olist/orders";
import { enqueueDueSignedFiles } from "@/lib/autentique/signed-file";
import { revertWindowExtensions } from "@/lib/brands/calendar";
import { enqueueDueDistratoChecks, processDueTerminations } from "@/lib/creators/termination";
import { enqueueDueLegacyScans } from "@/lib/autentique/legacy-import";
import { releaseSignedLocks } from "@/lib/contracts/lock";

// Worker da fila: chamado a cada minuto pelo pg_cron do Supabase (D-CRON), com o segredo JOBS_SECRET.
// Também agenda a reconciliação de cada loja a cada 15 min, o catálogo de produtos uma vez por dia, roda o fechamento do mês no dia 1 (D-CONTRACT) e os avisos.
export const dynamic = "force-dynamic";
export const maxDuration = 60;

export async function POST(request: Request): Promise<Response> {
  if (!isAuthorizedBearer(request.headers.get("authorization"), process.env.JOBS_SECRET)) {
    return Response.json({ ok: false }, { status: 401 });
  }
  try {
    const prisma = db();
    // D-INSTAGRAM: leitura diária do Instagram (a partir das 4h). D-AUTENTIQUE2: contratos das candidatas a cada 5 min.
    const scheduled = (await enqueueDueReconciles(prisma)) + (await enqueueDueProductSyncs(prisma)) + (await enqueueDueInstagram(prisma)) + (await enqueueDueContractChecks(prisma)) + (await enqueueDueOlistStock(prisma)) + (await enqueueDueOlistTracking(prisma)) + (await enqueueDueSignedFiles(prisma)) + (await enqueueDueDistratoChecks(prisma)) + (await enqueueDueLegacyScans(prisma));
    // D-CALENDAR: janela estendida num mês que passou volta ao fim normal (antes dos avisos do dia).
    const windowsRestored = await revertWindowExtensions(prisma);
    // D-DISTRATO: parcerias com a data de encerramento vencida (antes do fechamento: Desligada libera tudo, D-ENDRELEASE).
    const terminated = await processDueTerminations(prisma);
    // D-SIGNLOCK: quem estava bloqueada e já assinou um contrato é liberada.
    const unlocked = await releaseSignedLocks(prisma);
    const released = await closeDueMonths(prisma);
    // D-LADDER: revisão da Escada no dia 1º, depois do fechamento (uma vez por marca e mês).
    const ladder = await runDueLadderReviews(prisma);
    // D-GOALKIT: produto liberado quando a creator bate R$ 1.000 na janela da meta. D-TIERKIT: na Botanika (desde
    // 2026-11), produtos pela tabela mensal, por faixa. D-EGRESS (responsável, 2026-11-23): a cada 15 min, não a cada
    // minuto (as duas somam as vendas de todas as creators; rodar todo minuto estourou o tráfego do Supabase).
    const kitTick = isKitTick(new Date());
    const goalKits = kitTick ? await grantGoalKits(prisma) : 0;
    const tierKits = kitTick ? await grantTierKits(prisma) : 0;
    // U5b (D-NOTICES): avisos por data (uma rodada por marca e dia) e e-mail dos avisos recentes, se houver remetente.
    const notices = await runDueNotices(prisma);
    // D-TRACKING: "Seus produtos chegaram?" 10 dias depois do envio sem "Recebi".
    const receipts = await remindReceipts(prisma);
    // M2.2 (D-WHATSAPP): com o n8n configurado, a marca com instância da Evolution avisa pelo WhatsApp (sem e-mail).
    const whatsapp = configuredWhatsApp();
    const emailed = await emailPendingNotices(prisma, configuredSender(), siteOrigin(), new Date(), { whatsappOn: whatsapp !== null });
    const whatsapped = await whatsappPendingNotices(prisma, whatsapp, siteOrigin());
    // M3.4 (D-WEEKLY): resumo semanal da gestão, segunda a partir das 9h.
    const weekly = await runWeeklySummaries(prisma, whatsapp, siteOrigin());
    // D-SHIPALERT: envios novos (de hora em hora) e parados há 3 dias (9h) no WhatsApp de quem é Envio.
    const shipping = await runShippingAlerts(prisma, whatsapp, siteOrigin());
    // D-FINALERT (substitui D-WDREMIND): saque pedido na hora e resumo do dia para a Gestão e o Pagamento (WhatsApp e e-mail).
    const withdrawalReminders = await runFinanceAlerts(prisma, { whatsapp, email: configuredSender(), origin: siteOrigin() });
    // D-OLIST: estoque baixo no Olist (Envio e Gestão, uma vez por dia).
    const stockAlerts = await runStockAlerts(prisma, whatsapp, siteOrigin());
    // D-CONTRACTREMIND: contrato sem assinar há 3 e há 7 dias (WhatsApp da marca para a creator, com o link).
    const contractReminders = await remindUnsignedContracts(prisma, whatsapp);
    const result = await runJobs(prisma, jobHandlers(), { budgetMs: 35_000 });
    return Response.json({ ok: true, scheduled, windowsRestored, terminated, unlocked, released, ladder, notices, emailed, whatsapped, weekly, shipping, withdrawalReminders, contractReminders, stockAlerts, receipts, goalKits, tierKits, ...result });
  } catch {
    return Response.json({ ok: false, error: "erro" }, { status: 500 });
  }
}

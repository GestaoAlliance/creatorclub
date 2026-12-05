import { randomUUID } from "node:crypto";
import { afterAll, describe, expect, it } from "vitest";
import { loadActor } from "@/lib/auth/actor";
import { ladderBoard, ladderDailyNotices, LadderError, portalLadder, publicName, reviewLadderMonth, runDueLadderReviews, saveLadderTiers, setLadderLevel } from "@/lib/ladder";
import { ladderHistorySheet, ladderNowSheet } from "@/lib/ladder/report";
import { expectDbError, seedBrand, testClient } from "./fixtures";

const prisma = testClient();
afterAll(() => prisma.$disconnect());

async function staff(role: "GESTAO" | "PAGAMENTO", brandId: string) {
  const id = randomUUID();
  await prisma.user.create({ data: { id, email: `${id}@x.com`, name: role, roleGrants: { create: { role, brandId } } } });
  return (await loadActor(prisma, id))!;
}

/** Marca com a Escada da Revita (R$ 1.000 / 2.500 / 3.500) desde dezembro de 2026. */
async function revitaLike() {
  const s = await seedBrand(prisma);
  await prisma.brand.update({ where: { id: s.brand.id }, data: { ladderFrom: "2026-12" } });
  for (const [key, name, min, ord, bps] of [["BRONZE", "Bronze", 100_000, 1, null], ["PRATA", "Prata", 250_000, 2, null], ["OURO", "Ouro", 350_000, 3, 1200]] as const)
    await prisma.ladderLevel.create({ data: { brandId: s.brand.id, key, name, minCents: min, sortOrder: ord, color: "#000", commissionBps: bps } });
  let n = 0;
  const creator = async (name: string, categories: ("INFLUENCER" | "UGC")[] = ["INFLUENCER"], status: "ACTIVE" | "DEACTIVATED" = "ACTIVE") => {
    const acc = await prisma.creatorAccount.create({ data: { name, email: `${randomUUID()}@x.com` } });
    return (await prisma.creator.create({ data: { brandId: s.brand.id, accountId: acc.id, categories, status } })).id;
  };
  const sale = async (creatorId: string, cents: number, paidAt: string, extra: { financialStatus?: string; cancelledAt?: Date; test?: boolean } = {}) => {
    const coupon = await prisma.coupon.findFirstOrThrow({ where: { brandId: s.brand.id } });
    const o = await prisma.order.create({
      data: { brandId: s.brand.id, shopifyId: `gid://shopify/Order/${randomUUID()}`, name: `#L${++n}`, createdAtShop: new Date(paidAt), paidAt: new Date(paidAt), financialStatus: extra.financialStatus ?? "PAID", cancelledAt: extra.cancelledAt ?? null, test: extra.test ?? false, subtotalCents: cents, totalCents: cents, discountCodes: [coupon.code], shopifyUpdatedAt: new Date(paidAt) },
    });
    await prisma.orderAttribution.create({ data: { brandId: s.brand.id, orderId: o.id, creatorId, couponId: coupon.id, rateBps: 1000, rule: "test", evidenceCodes: [coupon.code] } });
  };
  return { ...s, creator, sale };
}

describe("Escada (D-LADDER, banco real)", () => {
  it("revisão do dia 1º: vendas de dezembro dão o nível de janeiro; UGC e desligada fora; descer um por mês; ajuste manual", async () => {
    const b = await revitaLike();
    const ana = await b.creator("Ana Ouro");
    const bia = await b.creator("Bia Prata");
    const cris = await b.creator("Cris Sem");
    const ugc = await b.creator("Duda UGC", ["UGC"]);
    const off = await b.creator("Eva Desligada", ["INFLUENCER"], "DEACTIVATED");
    // Dezembro (horário de Brasília): Ana R$ 3.800; Bia R$ 2.700 com 1 cancelado e 1 de teste fora; Cris R$ 999,99.
    await b.sale(ana, 200_000, "2026-12-02T15:00:00Z");
    await b.sale(ana, 180_000, "2026-12-20T15:00:00Z");
    await b.sale(bia, 270_000, "2026-12-10T15:00:00Z");
    await b.sale(bia, 50_000, "2026-12-11T15:00:00Z", { cancelledAt: new Date("2026-12-12T00:00:00Z") });
    await b.sale(bia, 50_000, "2026-12-11T16:00:00Z", { test: true });
    await b.sale(cris, 99_999, "2026-12-31T23:00:00Z"); // 20h de 31/12 em Brasília: conta em dezembro
    await b.sale(cris, 10_000, "2027-01-01T04:00:00Z"); // 01h de 01/01 em Brasília: janeiro
    await b.sale(ugc, 500_000, "2026-12-05T15:00:00Z");
    await b.sale(off, 500_000, "2026-12-05T15:00:00Z");

    // Antes da revisão (20/12): a tela mostra o mês ao vivo e a simulação.
    const g = await staff("GESTAO", b.brand.id);
    const live = await ladderBoard(prisma, g, b.brand.id, new Date("2026-12-31T23:30:00Z"));
    const ids = live.rows.map((r) => r.creatorId);
    expect(ids).toEqual(expect.arrayContaining([ana, bia, cris]));
    expect(ids).not.toContain(ugc);
    expect(ids).not.toContain(off);
    expect(live.rows.find((r) => r.creatorId === ana)).toMatchObject({ level: null, salesCents: 380_000, position: 1, projected: "OURO", nextMissingCents: null });
    expect(live.rows.find((r) => r.creatorId === cris)).toMatchObject({ salesCents: 99_999, projected: null, nextKey: "BRONZE", nextMissingCents: 1, close: true });
    expect(live.counts.projected).toMatchObject({ OURO: 1, PRATA: 1, BRONZE: 0 });

    // O worker só revisa depois do fechamento (dia 1º, com a folga de 1 h) e uma vez só.
    expect(await runDueLadderReviews(prisma, new Date("2027-01-01T03:30:00Z"))).toBe(0);
    const done = await runDueLadderReviews(prisma, new Date("2027-01-01T05:00:00Z"));
    expect(done).toBeGreaterThanOrEqual(4);
    expect(await reviewLadderMonth(prisma, b.brand.id, "2026-12")).toBe(0);
    const dec = await prisma.ladderMonth.findMany({ where: { brandId: b.brand.id, month: "2026-12" } });
    const row = (id: string) => dec.find((r) => r.creatorId === id)!;
    expect(row(ana)).toMatchObject({ salesCents: 380_000, orders: 2, position: 1, previousLevel: null, level: "OURO" });
    expect(row(bia)).toMatchObject({ salesCents: 270_000, orders: 1, position: 2, level: "PRATA" });
    expect(row(cris)).toMatchObject({ salesCents: 99_999, position: 3, level: null });
    expect(dec.some((r) => r.creatorId === ugc || r.creatorId === off)).toBe(false);

    // Em janeiro, o nível que vale é o da revisão; Ana vende R$ 800 → desce um (Prata), não direto para sem nível.
    const jan = await ladderBoard(prisma, g, b.brand.id, new Date("2027-01-15T12:00:00Z"));
    expect(jan.rows.find((r) => r.creatorId === ana)).toMatchObject({ level: "OURO", salesCents: 0, keepMissingCents: 350_000 });
    await b.sale(ana, 80_000, "2027-01-10T15:00:00Z");
    await runDueLadderReviews(prisma, new Date("2027-02-01T05:00:00Z"));
    const janRows = await prisma.ladderMonth.findMany({ where: { brandId: b.brand.id, month: "2027-01" } });
    expect(janRows.find((r) => r.creatorId === ana)).toMatchObject({ previousLevel: "OURO", level: "PRATA" });
    expect(janRows.find((r) => r.creatorId === bia)).toMatchObject({ previousLevel: "PRATA", salesCents: 0, level: null });

    // Ajuste manual: só a Gestão, com motivo; vale para o mês atual e fica no histórico.
    const pag = await staff("PAGAMENTO", b.brand.id);
    const feb = new Date("2027-02-10T12:00:00Z");
    await expect(setLadderLevel(prisma, pag, bia, "BRONZE", "venda perdida no cupom", feb)).rejects.toThrow(/Só a Gestão/);
    await expect(setLadderLevel(prisma, g, bia, "BRONZE", "ok", feb)).rejects.toThrow(/motivo/);
    await setLadderLevel(prisma, g, bia, "BRONZE", "Venda no cupom antigo que não entrou", feb);
    expect((await ladderBoard(prisma, g, b.brand.id, feb)).rows.find((r) => r.creatorId === bia)).toMatchObject({ level: "BRONZE", manual: { reason: "Venda no cupom antigo que não entrou" } });
    expect(await prisma.auditLog.count({ where: { entityId: bia, action: "ladder.manual_level" } })).toBe(1);
    // Trava: ajuste sem autor não entra.
    await expectDbError(prisma.ladderMonth.update({ where: { creatorId_month: { creatorId: cris, month: "2027-01" } }, data: { manualReason: "sem autor" } }), /LadderMonth_manual_has_author/);
  });

  it("travas dos níveis e do histórico", async () => {
    const b = await revitaLike();
    const c = await b.creator("Trava");
    await expectDbError(prisma.ladderLevel.create({ data: { brandId: b.brand.id, key: "DIAMANTE", name: "x", minCents: 1, sortOrder: 4, color: "#000" } }), /LadderLevel_key_valid/);
    await expectDbError(prisma.ladderMonth.createMany({ data: [{ brandId: b.brand.id, creatorId: c, month: "2026-13", salesCents: 0, orders: 0 }] }), /LadderMonth_month_valid/);
    await expectDbError(prisma.ladderMonth.createMany({ data: [{ brandId: b.brand.id, creatorId: c, month: "2026-12", salesCents: 0, orders: 0, level: "OURO2" }] }), /LadderMonth_levels_valid/);
  });

  it("Gestão muda as faixas (com histórico); Pagamento não; planilha com o mês e o histórico", async () => {
    const b = await revitaLike();
    const g = await staff("GESTAO", b.brand.id);
    const p = await staff("PAGAMENTO", b.brand.id);
    const ana = await b.creator("Ana");
    await b.sale(ana, 260_000, "2026-12-05T15:00:00Z");
    const tiers = [
      { key: "BRONZE" as const, name: "Bronze", minCents: 100_000, benefits: ["Kit do mês"] },
      { key: "PRATA" as const, name: "Prata", minCents: 300_000, benefits: [" Kit maior ", ""] },
      { key: "OURO" as const, name: "Ouro", minCents: 500_000, benefits: [] },
    ];
    await expect(saveLadderTiers(prisma, p, b.brand.id, tiers)).rejects.toThrow(LadderError);
    await expect(saveLadderTiers(prisma, g, b.brand.id, [tiers[0]!, { ...tiers[1]!, minCents: 50_000 }, tiers[2]!])).rejects.toThrow(/Prata precisa ser maior/);
    await saveLadderTiers(prisma, g, b.brand.id, tiers);
    const saved = await prisma.ladderLevel.findMany({ where: { brandId: b.brand.id }, orderBy: { sortOrder: "asc" } });
    expect(saved.map((t) => [t.key, t.minCents, t.benefits])).toEqual([["BRONZE", 100_000, ["Kit do mês"]], ["PRATA", 300_000, ["Kit maior"]], ["OURO", 500_000, []]]);
    expect(saved.find((t) => t.key === "OURO")!.commissionBps).toBe(1200); // a comissão do Ouro não muda por aqui
    expect(await prisma.auditLog.count({ where: { entityId: b.brand.id, action: "ladder.tiers_saved" } })).toBe(1);
    // Com R$ 2.600 e Prata agora em R$ 3.000, a simulação dá Bronze.
    const board = await ladderBoard(prisma, p, b.brand.id, new Date("2026-12-20T12:00:00Z"));
    expect(board.rows[0]).toMatchObject({ creatorId: ana, projected: "BRONZE", nextKey: "PRATA", nextMissingCents: 40_000 });
    const now = ladderNowSheet(board);
    expect(now.rows[2]).toEqual([1, "Ana", null, "Sem nível", null, { brl: 260_000 }, 1, "Bronze", "Bronze", { brl: 40_000 }, null]);
    await reviewLadderMonth(prisma, b.brand.id, "2026-12");
    const hist = await ladderHistorySheet(prisma, b.brand.id, board.tiers);
    expect(hist.rows[1]).toEqual(["12/2026", "Ana", { brl: 260_000 }, 1, 1, "Sem nível", "Bronze", "Bronze", null]);
  });

  it("portal: o nível e quanto falta dela; das outras só nome e posição; UGC e desligada fora", async () => {
    const b = await revitaLike();
    const ana = await b.creator("Ana Maria Souza");
    const bia = await b.creator("Bia");
    const cris = await b.creator("Cris Lima");
    const ugc = await b.creator("Duda UGC", ["UGC"]);
    await b.sale(ana, 260_000, "2026-12-05T15:00:00Z");
    await b.sale(bia, 90_000, "2026-12-06T15:00:00Z");
    const ctx = (id: string, extra: Partial<{ ugcOnly: boolean; status: string }> = {}) => ({ creatorId: id, brand: { id: b.brand.id }, ugcOnly: false, status: "ACTIVE", ...extra });
    const dec = new Date("2026-12-20T12:00:00Z");
    const l = (await portalLadder(prisma, ctx(bia), dec))!;
    expect(l).toMatchObject({ level: null, reviewed: false, position: 2, ranked: 2, notYet: 2, salesCents: 90_000, reached: null, projected: null, firstReviewDay: "2027-01-01", nextReviewDay: "2027-01-01" });
    expect(l.next).toMatchObject({ key: "BRONZE", missingCents: 10_000 });
    expect(l.close).toBe(true);
    expect(l.ranking).toEqual([{ position: 1, name: "Ana S.", id: ana, me: false }, { position: 2, name: "Bia", id: bia, me: true }]);
    // Nenhum valor das outras sai para o portal.
    expect(JSON.stringify(l)).not.toContain("260000");
    expect(await portalLadder(prisma, ctx(ugc, { ugcOnly: true }), dec)).toBeNull();
    expect(await portalLadder(prisma, ctx(ugc), dec)).toBeNull(); // só UGC: fora da Escada
    expect(await portalLadder(prisma, ctx(cris, { status: "DEACTIVATED" }), dec)).toBeNull();
    // Depois da revisão: Ana Prata; em janeiro ainda sem venda, falta para manter.
    await reviewLadderMonth(prisma, b.brand.id, "2026-12");
    const jan = (await portalLadder(prisma, ctx(ana), new Date("2027-01-10T12:00:00Z")))!;
    expect(jan).toMatchObject({ level: "PRATA", reviewed: true, position: null, keepMissingCents: 250_000, lastMove: { move: "subiu", from: null } });
    expect(publicName("  Maria  da Silva ")).toBe("Maria S.");
  });

  it("avisos: subiu/desceu na revisão (WhatsApp); no dia a dia, posição e falta pouco (só sininho), um de posição por dia", async () => {
    const b = await revitaLike();
    const ana = await b.creator("Ana Paula Reis");
    const bia = await b.creator("Bia Costa");
    await b.sale(ana, 230_000, "2026-12-05T15:00:00Z");
    await b.sale(bia, 50_000, "2026-12-05T16:00:00Z");
    await b.sale(bia, 200_000, "2026-12-10T23:00:00Z"); // 20h de 10/12 em Brasília, depois do aviso das 9h
    const brand = { id: b.brand.id, timezone: "America/Sao_Paulo" };
    // Dia 1º: nada (o mês recomeça).
    expect(await ladderDailyNotices(prisma, brand, new Date("2026-12-01T13:00:00Z"))).toEqual([]);
    // 10/12 às 10h: nada mudou ontem. A venda da Bia às 20h de 10/12 (depois do aviso) entra no aviso de 11/12, que
    // olha o dia de ontem inteiro; antes ela ficava de fora.
    const early = await ladderDailyNotices(prisma, brand, new Date("2026-12-10T13:00:00Z"));
    expect(early.filter((r) => r.notice.kind !== "LADDER_CLOSE")).toEqual([]);
    const rows = await ladderDailyNotices(prisma, brand, new Date("2026-12-11T12:00:00Z"));
    const of = (id: string) => rows.filter((r) => r.creatorId === id).map((r) => r.notice);
    expect(of(bia)).toEqual([expect.objectContaining({ kind: "LADDER_POSITION_UP", dedupeKey: "ladder-pos:2026-12-11", title: "Você subiu para 1º" })]);
    expect(of(ana)).toEqual([
      expect.objectContaining({ kind: "LADDER_PASSED", dedupeKey: "ladder-pos:2026-12-11", body: `Bia C. passou você no ranking da Escada ${b.brand.name}. Você está em 2º.` }),
      expect.objectContaining({ kind: "LADDER_CLOSE", dedupeKey: "ladder-close:2026-12:PRATA", body: "Faltam R$ 200,00 em vendas para você chegar ao Prata este mês." }),
    ]);
    expect(JSON.stringify(of(ana)[0])).not.toMatch(/2\.?500|250/); // o valor da Bia não aparece
    // Revisão de dezembro (1º/01): Ana Bronze e Bia Prata sobem; avisos gravados com o texto aprovado.
    await reviewLadderMonth(prisma, b.brand.id, "2026-12");
    const up = await prisma.notification.findMany({ where: { brandId: b.brand.id, kind: "LADDER_UP" }, orderBy: { title: "asc" } });
    expect(up.map((n) => [n.creatorId, n.title])).toEqual(expect.arrayContaining([[ana, `Você subiu para Bronze na Escada ${b.brand.name}! 🎉`], [bia, `Você subiu para Prata na Escada ${b.brand.name}! 🎉`]]));
    expect(up.find((n) => n.creatorId === bia)!.body).toBe(`Oi, Bia! Com as suas vendas de dezembro, você subiu para Prata na Escada ${b.brand.name}. Veja no seu portal.`);
    expect(up[0]!.href).toBe(`/portal/${b.brand.slug}/escada`);
    // Janeiro sem venda da Bia: desce para Sem nível... não: sem venda volta para sem nível (desceu); Ana vende e mantém.
    await b.sale(ana, 120_000, "2027-01-15T15:00:00Z");
    await reviewLadderMonth(prisma, b.brand.id, "2027-01");
    const down = await prisma.notification.findMany({ where: { brandId: b.brand.id, kind: "LADDER_DOWN" } });
    expect(down.map((n) => [n.creatorId, n.body])).toEqual([[bia, `Oi, Bia, tudo bem? Na revisão da Escada ${b.brand.name}, o seu nível de fevereiro ficou Sem nível. Todo mês recomeça: vendendo R$ 2.500,00 este mês, você volta para Prata. Qualquer dúvida, fala com a gente. Veja no portal.`]]);
    expect(await prisma.notification.count({ where: { creatorId: ana, kind: { in: ["LADDER_UP", "LADDER_DOWN"] } } })).toBe(1); // manteve: nada novo
  });
});

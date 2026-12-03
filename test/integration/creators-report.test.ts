import { randomUUID } from "node:crypto";
import { afterAll, describe, expect, it } from "vitest";
import { loadActor } from "@/lib/auth/actor";
import { creatorsReportSheet } from "@/lib/creators/report";
import { commissionEntry, seedBrand, testClient } from "./fixtures";

const prisma = testClient();
afterAll(() => prisma.$disconnect());

async function staff(role: "GESTAO" | "PAGAMENTO" | "ENVIO", brandId: string) {
  const id = randomUUID();
  await prisma.user.create({ data: { id, email: `${id}@x.com`, name: role, roleGrants: { create: { role, brandId } } } });
  return (await loadActor(prisma, id))!;
}

const period = { from: "2026-09-01", to: "2026-09-30" };
const now = new Date("2026-10-15T12:00:00Z");

describe("ficha completa das creators em Excel (D-REPORTS, banco real)", () => {
  it("cada papel recebe só os blocos que pode ver; números batem com o extrato; só as marcadas", async () => {
    const a = await seedBrand(prisma);
    await prisma.creatorAccount.update({ where: { id: a.account.id }, data: { name: "Ana Exemplo", cpf: "52998224725", pixKey: "ana@pix.com", motherName: "Maria Exemplo", addrZip: "01310100", addrStreet: "Av. Paulista", addrCity: "São Paulo", addrState: "SP" } });
    await prisma.creator.update({ where: { id: a.creator.id }, data: { status: "ACTIVE", receivesAsIndividual: true } });
    await prisma.ledgerEntry.create({ data: commissionEntry({ brandId: a.brand.id, creatorId: a.creator.id, orderId: a.order.id }, { amountCents: 1_500, availableAt: new Date("2026-09-08T00:00:00Z") }) });
    const other = await prisma.creatorAccount.create({ data: { name: "Bia Exemplo", email: `${randomUUID()}@x.com` } });
    const bia = await prisma.creator.create({ data: { brandId: a.brand.id, accountId: other.id, categories: ["UGC"] } });

    const col = (rows: unknown[][], name: string) => (rows[0] as string[]).indexOf(name);
    const g = await creatorsReportSheet(prisma, await staff("GESTAO", a.brand.id), a.brand.id, period, undefined, now);
    expect(g.rows).toHaveLength(3); // cabeçalho + 2
    for (const h of ["Saldo total (com o que falta liberar)", "CPF", "Chave Pix", "Nome da mãe", "CEP", "Rua"]) expect(col(g.rows, h)).toBeGreaterThan(-1);
    const ana = g.rows.find((r) => r[0] === "Ana Exemplo")!;
    expect(ana[col(g.rows, "Saldo total (com o que falta liberar)")]).toEqual({ brl: 1_500 });
    expect(ana[col(g.rows, "CPF")]).toBe("52998224725");
    expect(ana[col(g.rows, "Rua")]).toBe("Av. Paulista");
    expect(ana[col(g.rows, "Recebe como")]).toBe("Pessoa física (CPF)");

    // Pagamento: dinheiro e fiscal, sem endereço.
    const p = await creatorsReportSheet(prisma, await staff("PAGAMENTO", a.brand.id), a.brand.id, period, undefined, now);
    expect(col(p.rows, "CPF")).toBeGreaterThan(-1);
    expect(col(p.rows, "CEP")).toBe(-1);
    // Envio não vê a lista de creators: sem planilha.
    await expect(creatorsReportSheet(prisma, await staff("ENVIO", a.brand.id), a.brand.id, period, undefined, now)).rejects.toThrow(/Sem permissão/);

    // Só as marcadas.
    const only = await creatorsReportSheet(prisma, await staff("GESTAO", a.brand.id), a.brand.id, period, [bia.id], now);
    expect(only.rows.slice(1).map((r) => r[0])).toEqual(["Bia Exemplo"]);
    // Outra marca não vê.
    await expect(creatorsReportSheet(prisma, await staff("GESTAO", (await seedBrand(prisma)).brand.id), a.brand.id, period, undefined, now)).rejects.toThrow(/Sem permissão/);
  });
});

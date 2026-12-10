import type { PrismaClient } from "@/generated/prisma/client";

/**
 * D-COSIGNER (Fátima, 2026-12-10): quem assina pela empresa no Autentique (contrato e distrato), configurado em
 * Marcas. Vai junto com a creator, ao mesmo tempo; o portal libera só com a assinatura dela (o acompanhamento lê a
 * assinatura pelo e-mail da creator). Sem configuração, ou com o mesmo e-mail da creator, só ela assina.
 */
export async function companyCosigners(prisma: Pick<PrismaClient, "brand">, brandId: string, creatorEmail: string): Promise<{ name: string; email: string }[]> {
  const b = await prisma.brand.findUnique({ where: { id: brandId }, select: { contractSignerName: true, contractSignerEmail: true } });
  if (!b?.contractSignerName || !b.contractSignerEmail) return [];
  if (b.contractSignerEmail.toLowerCase() === creatorEmail.trim().toLowerCase()) return [];
  return [{ name: b.contractSignerName, email: b.contractSignerEmail }];
}

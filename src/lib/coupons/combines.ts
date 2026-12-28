import type { PrismaClient } from "@/generated/prisma/client";
import { creatorCouponCombinesWith } from "@/domain";

/** Regra de soma do cupom de creator (D-COUPONSTACK) para a marca; vai em toda gravação de cupom na Shopify. */
export async function combinesWithFor(prisma: PrismaClient, brandId: string) {
  const { slug } = await prisma.brand.findUniqueOrThrow({ where: { id: brandId }, select: { slug: true } });
  return creatorCouponCombinesWith(slug);
}

import type { PrismaClient } from "@/generated/prisma/client";
import { dayKey } from "@/domain";
import type { Actor } from "@/lib/auth/actor";
import { can } from "@/lib/auth/permissions";

/**
 * D-SHIPHISTORY (pedido do responsável, 2026-12-07): na ficha, tudo o que já foi enviado para a creator e quando, em
 * todas as marcas dela (a conta é uma só). Cada pessoa da equipe vê só as marcas em que trabalha (D-WHOBRAND): envio de
 * marca sem acesso não aparece, nem como aviso. Só os envios do Creator Club. Mês = mês do pedido no fuso da marca da ficha.
 */

export type HistoryShipment = {
  id: string;
  brandId: string;
  brandName: string;
  /** Da marca desta ficha (false = de outra marca dela). */
  own: boolean;
  status: string;
  kit: string | null;
  items: { title: string; quantity: number }[];
  createdAt: Date;
  approvedAt: Date | null;
  shippedAt: Date | null;
  deliveredAt: Date | null;
  deliveredBy: string | null;
  cancelledAt: Date | null;
  rejectReason: string | null;
  carrier: string | null;
  trackingCode: string | null;
  olistOrderNumber: string | null;
  /** Compra com o saldo (D-SHOPBALANCE), em centavos. */
  balanceCents: number | null;
  review: { rating: number; comment: string | null } | null;
  /** D-RECEIVEDELSEWHERE: recebido fora do Creator Club (ex.: "TikTok Shop"); status "ELSEWHERE", sem produtos. */
  elsewhereFrom: string | null;
  month: string;
};

export type ShipmentHistory = {
  shipments: HistoryShipment[];
  months: { month: string; count: number }[];
  /** Marcas mostradas (além da desta ficha), para o aviso "inclui envios de…". */
  otherBrands: string[];
};

export const KIT_KIND_LABEL: Record<string, string> = { WELCOME: "Kit de boas-vindas", MONTHLY: "Kit do mês", GOAL: "Kit da meta" };

/** Histórico de envios da creator em todas as marcas que quem olha pode ver, mais recente primeiro. */
export async function creatorShipmentHistory(prisma: PrismaClient, actor: Actor, creatorId: string): Promise<ShipmentHistory> {
  const c = await prisma.creator.findUniqueOrThrow({ where: { id: creatorId }, select: { brandId: true, accountId: true, brand: { select: { timezone: true } } } });
  const siblings = await prisma.creator.findMany({ where: { accountId: c.accountId }, select: { id: true, brandId: true } });
  const visible = siblings.filter((s) => s.brandId === c.brandId || can(actor.grants, "creators.view", s.brandId));
  const rows = await prisma.shipment.findMany({
    where: { creatorId: { in: visible.map((s) => s.id) } },
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      brandId: true,
      status: true,
      createdAt: true,
      approvedAt: true,
      shippedAt: true,
      deliveredAt: true,
      deliveredBy: true,
      cancelledAt: true,
      rejectReason: true,
      carrier: true,
      trackingCode: true,
      olistOrderNumber: true,
      balanceCents: true,
      brand: { select: { name: true } },
      kits: { select: { kind: true }, orderBy: { kind: "desc" } },
      items: { select: { title: true, quantity: true } },
      review: { select: { rating: true, comment: true } },
    },
  });
  // D-RECEIVEDELSEWHERE: kit fechado porque ela já recebeu fora do Creator Club (data = quando recebeu, se souberem).
  const outside = await prisma.kitGrant.findMany({
    where: { creatorId: { in: visible.map((s) => s.id) }, status: "RECEIVED" },
    select: { id: true, brandId: true, kind: true, receivedFrom: true, receivedAt: true, receivedMarkedAt: true, brand: { select: { name: true } } },
  });
  const fromOutside = outside.map((k): HistoryShipment => {
    const at = k.receivedAt ?? k.receivedMarkedAt!;
    return {
      id: k.id, brandId: k.brandId, brandName: k.brand.name, own: k.brandId === c.brandId, status: "ELSEWHERE",
      kit: KIT_KIND_LABEL[k.kind] ?? null, items: [], createdAt: at, approvedAt: null, shippedAt: null, deliveredAt: k.receivedAt, deliveredBy: null,
      cancelledAt: null, rejectReason: null, carrier: null, trackingCode: null, olistOrderNumber: null, balanceCents: null, review: null,
      elsewhereFrom: k.receivedFrom, month: dayKey(at, c.brand.timezone).slice(0, 7),
    };
  });
  const shipments = rows.map((s): HistoryShipment => ({
    id: s.id,
    brandId: s.brandId,
    brandName: s.brand.name,
    own: s.brandId === c.brandId,
    status: s.status,
    kit: s.kits[0] ? (KIT_KIND_LABEL[s.kits[0].kind] ?? null) : s.balanceCents !== null ? "Compra com o saldo" : null,
    items: s.items,
    createdAt: s.createdAt,
    approvedAt: s.approvedAt,
    shippedAt: s.shippedAt,
    deliveredAt: s.deliveredAt,
    deliveredBy: s.deliveredBy,
    cancelledAt: s.cancelledAt,
    rejectReason: s.rejectReason,
    carrier: s.carrier,
    trackingCode: s.trackingCode,
    olistOrderNumber: s.olistOrderNumber,
    balanceCents: s.balanceCents,
    review: s.review,
    elsewhereFrom: null,
    month: dayKey(s.createdAt, c.brand.timezone).slice(0, 7),
  })).concat(fromOutside).sort((x, y) => y.createdAt.getTime() - x.createdAt.getTime());
  const counts = new Map<string, number>();
  for (const s of shipments) counts.set(s.month, (counts.get(s.month) ?? 0) + 1);
  return {
    shipments,
    months: [...counts].map(([month, count]) => ({ month, count })),
    otherBrands: [...new Set(shipments.filter((s) => !s.own).map((s) => s.brandName))],
  };
}

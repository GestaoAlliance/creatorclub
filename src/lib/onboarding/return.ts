import type { PrismaClient } from "@/generated/prisma/client";
import type { Actor } from "@/lib/auth/actor";
import { can } from "@/lib/auth/permissions";
import { ApplicationError, KIND_ANSWER, type Category } from "./applications";

/**
 * D-RETURNAPP (pedido da Fátima, 2026-12-07): creator que entrou como ativa sem contrato, sem cupom de creator, sem
 * venda e sem envio volta para Candidatas, para a parceria ser feita do jeito certo (aprovação → contrato → cupom e
 * portal). Ela fica Pausada (nada é apagado) e ganha uma candidatura nova "Voltou das ativas" que aponta o mesmo
 * cadastro; aprovar reativa esta creator, recusar deixa como está. Nenhuma mensagem sai para ela: no portal ela vê
 * "cadastro em análise" até a decisão.
 */

export type ReturnSkip = { creatorId: string; name: string; reason: string };

/** Por que esta creator não pode voltar para Candidatas (null = pode). */
export function returnBlocker(c: {
  status: string;
  archivedAt: Date | null;
  awaitingContractAt: Date | null;
  contractSigned: boolean | null;
  creatorCoupons: number;
  sales: number;
  ledger: number;
  shipments: number;
  signatures: number;
  legacyContracts: number;
  openReturn: boolean;
}): string | null {
  if (c.archivedAt) return "está arquivada";
  if (c.status === "DEACTIVATED") return "está desligada";
  if (c.openReturn) return "já está em Candidatas esperando aprovação";
  if (c.awaitingContractAt) return "já foi aprovada e espera o contrato";
  if (c.contractSigned === true || c.signatures > 0 || c.legacyContracts > 0)
    return "tem contrato assinado";
  if (c.creatorCoupons > 0) return "tem cupom de creator";
  if (c.sales > 0 || c.ledger > 0) return "tem venda ou lançamento no extrato";
  if (c.shipments > 0) return "já recebeu ou pediu produtos";
  return null;
}

async function candidates(prisma: PrismaClient, creatorIds: readonly string[]) {
  return prisma.creator.findMany({
    where: { id: { in: [...creatorIds] } },
    select: {
      id: true,
      brandId: true,
      accountId: true,
      status: true,
      archivedAt: true,
      awaitingContractAt: true,
      contractSigned: true,
      categories: true,
      account: {
        select: {
          name: true,
          email: true,
          phone: true,
          instagram: true,
          tiktok: true,
          cpf: true,
          cnpj: true,
          pixKey: true,
          birthDate: true,
        },
      },
      _count: {
        select: {
          couponAssignments: { where: { coupon: { kind: "CREATOR" } } },
          attributions: true,
          ledgerEntries: true,
          shipments: true,
          contractSignatures: true,
          legacyContracts: true,
          returnedApplications: { where: { status: "NEW" } },
        },
      },
    },
  });
}

/**
 * Volta para Candidatas as creators marcadas (ficha: uma; lista: várias). Quem não pode (venda, cupom, contrato,
 * envio, outra marca sem permissão) é pulada com o motivo. Uma auditoria por creator.
 */
export async function returnToApplications(
  prisma: PrismaClient,
  actor: Actor | null,
  creatorIds: readonly string[],
  now = new Date(),
) {
  if (!actor) throw new ApplicationError("Sem permissão.");
  const ids = [...new Set(creatorIds)].slice(0, 200);
  if (ids.length === 0)
    throw new ApplicationError("Marque ao menos uma creator.");
  const list = await candidates(prisma, ids);
  const skipped: ReturnSkip[] = [];
  const returned: { creatorId: string; applicationId: string; name: string }[] =
    [];
  for (const id of ids)
    if (!list.some((c) => c.id === id))
      skipped.push({ creatorId: id, name: "?", reason: "não encontrada" });
  for (const c of list) {
    const name = c.account.name;
    if (!can(actor.grants, "creators.edit", c.brandId)) {
      skipped.push({
        creatorId: c.id,
        name,
        reason: "sem permissão nesta marca",
      });
      continue;
    }
    const reason = returnBlocker({
      status: c.status,
      archivedAt: c.archivedAt,
      awaitingContractAt: c.awaitingContractAt,
      contractSigned: c.contractSigned,
      creatorCoupons: c._count.couponAssignments,
      sales: c._count.attributions,
      ledger: c._count.ledgerEntries,
      shipments: c._count.shipments,
      signatures: c._count.contractSignatures,
      legacyContracts: c._count.legacyContracts,
      openReturn: c._count.returnedApplications > 0,
    });
    if (reason) {
      skipped.push({ creatorId: c.id, name, reason });
      continue;
    }
    // A candidatura nova leva os dados da última inscrição (endereço, empresa, cupom sugerido) ou, sem inscrição, os da conta.
    const last = await prisma.creatorApplication.findFirst({
      where: { creatorId: c.id },
      orderBy: { submittedAt: "desc" },
    });
    const a = c.account;
    const fields = {
      fullName: a.name,
      email: a.email,
      phone: a.phone ?? last?.phone ?? null,
      instagram: a.instagram ?? last?.instagram ?? null,
      tiktok: a.tiktok ?? last?.tiktok ?? null,
      followers: last?.followers ?? null,
      niche: last?.niche ?? null,
      kindAnswer:
        last?.kindAnswer ??
        (c.categories[0] ? KIND_ANSWER[c.categories[0] as Category] : null) ??
        null,
      address: last?.address ?? null,
      suggestedCoupon: last?.suggestedCoupon ?? null,
      cpf: a.cpf ?? last?.cpf ?? null,
      cnpj: a.cnpj ?? last?.cnpj ?? null,
      companyName: last?.companyName ?? null,
      pixKey: a.pixKey ?? last?.pixKey ?? null,
      storiesViews: last?.storiesViews ?? null,
      birthDate: a.birthDate ?? last?.birthDate ?? null,
      payoutAnswer: last?.payoutAnswer ?? null,
      welcomeAnswer: last?.welcomeAnswer ?? null,
    };
    const applicationId = await prisma.$transaction(async (tx) => {
      const { count } = await tx.creator.updateMany({
        where: {
          id: c.id,
          status: c.status,
          awaitingContractAt: null,
          archivedAt: null,
        },
        data: { status: "INACTIVE" },
      });
      if (count === 0)
        throw new ApplicationError(
          `${name} mudou enquanto isso; tente de novo.`,
        );
      const app = await tx.creatorApplication.create({
        data: {
          brandId: c.brandId,
          source: "returned",
          externalKey: `voltou:${c.id}:${now.toISOString()}`,
          submittedAt: now,
          accountId: c.accountId,
          returningCreatorId: c.id,
          note: "Voltou das ativas: entrou sem contrato, cupom, venda nem envio.",
          raw: {
            voltouDasAtivas: true,
            creatorId: c.id,
            ultimaInscricao: last?.id ?? null,
          },
          ...fields,
        },
        select: { id: true },
      });
      await tx.auditLog.create({
        data: {
          brandId: c.brandId,
          actorType: "USER",
          actorId: actor.userId,
          action: "creator.returned_to_applications",
          entity: "Creator",
          entityId: c.id,
          before: { status: c.status },
          after: { status: "INACTIVE", applicationId: app.id },
        },
      });
      return app.id;
    });
    returned.push({ creatorId: c.id, applicationId, name });
  }
  return { returned, skipped };
}

/** Portal travado (D-RETURNAPP): a creator voltou para Candidatas e espera a decisão da equipe. */
export async function returnedPending(prisma: PrismaClient, creatorId: string) {
  const app = await prisma.creatorApplication.findFirst({
    where: { returningCreatorId: creatorId, status: "NEW" },
    select: { submittedAt: true },
  });
  return app ? { since: app.submittedAt } : null;
}

/** Texto do resultado da volta para Candidatas (lista e ficha). */
export function returnResultText(returned: number, skipped: readonly ReturnSkip[]): { ok?: string; error?: string } {
  const out = skipped.length ? ` Ficaram de fora: ${skipped.map((s) => `${s.name} (${s.reason})`).join("; ")}.` : "";
  if (returned === 0) return { error: `Nenhuma voltou para Candidatas.${out}` };
  const one = returned === 1;
  return { ok: `${returned} ${one ? "voltou" : "voltaram"} para Candidatas e ${one ? "ficou Pausada" : "ficaram Pausadas"}.${out}` };
}

/** Ficha (D-RETURNAPP): se esta creator pode voltar para Candidatas e, se já voltou, desde quando espera. */
export async function returnInfo(prisma: PrismaClient, creatorId: string): Promise<{ blocker: string | null; pendingSince: Date | null }> {
  const [c] = await candidates(prisma, [creatorId]);
  if (!c) return { blocker: "não encontrada", pendingSince: null };
  const pending = await returnedPending(prisma, creatorId);
  return {
    pendingSince: pending?.since ?? null,
    blocker: returnBlocker({
      status: c.status, archivedAt: c.archivedAt, awaitingContractAt: c.awaitingContractAt, contractSigned: c.contractSigned,
      creatorCoupons: c._count.couponAssignments, sales: c._count.attributions, ledger: c._count.ledgerEntries, shipments: c._count.shipments,
      signatures: c._count.contractSignatures, legacyContracts: c._count.legacyContracts, openReturn: c._count.returnedApplications > 0,
    }),
  };
}

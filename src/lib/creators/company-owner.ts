import type { PrismaClient } from "@/generated/prisma/client";
import { CompanyOwnerError, parseCompanyOwner } from "@/domain";
import type { Actor } from "@/lib/auth/actor";
import { can } from "@/lib/auth/permissions";
import { allowedInAllBrands, OTHER_BRAND_MESSAGE } from "./shared-account";

export { CompanyOwnerError };

/** Quem vê os dados fiscais e edita creators. */
export const canEditCompanyOwner = (actor: Actor, brandId: string) => can(actor.grants, "personal.fiscal", brandId) && can(actor.grants, "creators.edit", brandId);

/**
 * D-COMPANYOWNER: a equipe informa (ou tira) a dona do CNPJ na ficha. Vale para todas as marcas da creator (a conta é
 * uma só). Contrato já enviado não muda: para valer, reenviar o contrato.
 */
export async function setCompanyOwner(prisma: PrismaClient, actor: Actor | null, creatorId: string, raw: { name: string; cpf: string; email: string }) {
  const c = await prisma.creator.findUnique({
    where: { id: creatorId },
    select: { brandId: true, accountId: true, account: { select: { cpf: true, email: true, companyOwnerName: true, companyOwnerCpf: true, companyOwnerEmail: true } } },
  });
  if (!c) throw new CompanyOwnerError("Creator não encontrada.");
  if (!actor || !canEditCompanyOwner(actor, c.brandId)) throw new CompanyOwnerError("Sem permissão para mudar os dados fiscais.");
  const staff = actor;
  if (!(await allowedInAllBrands(prisma, c.accountId, (b) => canEditCompanyOwner(staff, b)))) throw new CompanyOwnerError(OTHER_BRAND_MESSAGE);
  const owner = parseCompanyOwner(raw, c.account);
  const before = { name: c.account.companyOwnerName, cpf: c.account.companyOwnerCpf, email: c.account.companyOwnerEmail };
  const after = { name: owner?.name ?? null, cpf: owner?.cpf ?? null, email: owner?.email ?? null };
  if (before.name === after.name && before.cpf === after.cpf && before.email === after.email) return owner;
  await prisma.$transaction([
    prisma.creatorAccount.update({ where: { id: c.accountId }, data: { companyOwnerName: after.name, companyOwnerCpf: after.cpf, companyOwnerEmail: after.email } }),
    prisma.auditLog.create({ data: { brandId: c.brandId, actorType: "USER", actorId: staff.userId, action: "creator.company_owner", entity: "CreatorAccount", entityId: c.accountId, before, after } }),
  ]);
  return owner;
}

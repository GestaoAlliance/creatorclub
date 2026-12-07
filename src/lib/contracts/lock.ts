import type { PrismaClient } from "@/generated/prisma/client";
import type { Actor } from "@/lib/auth/actor";
import { can } from "@/lib/auth/permissions";

/**
 * D-SIGNLOCK (pedido do responsável, 2026-12-07, lista da Fátima): creator ativa que não assinou nenhum contrato fica
 * com o portal bloqueado até assinar. Vale só a assinatura da própria creator: no portal (D-SIGNCONTRACT), no contrato
 * enviado pelo Creator Club (Autentique) ou num contrato antigo do Autentique ligado à ficha (D-LEGACYCONTRACT); as
 * assinaturas da empresa não contam e o distrato não é contrato. Um contrato assinado basta. Comissão, saldo e cupom
 * seguem iguais; kit, loja com o saldo e saque esperam. A trava sai sozinha quando a assinatura entra.
 */

export class ContractLockError extends Error {}

const SYSTEM = "system:contract-lock";

/** Distrato não conta como contrato (pelo nome do documento no Autentique). */
export function isTerminationDocument(name: string): boolean {
  return name.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().includes("distrato");
}

/** Por que esta creator não pode ser bloqueada (null = pode). */
export function lockBlocker(c: { status: string; archivedAt: Date | null; contractLockAt: Date | null; signed: boolean }): string | null {
  if (c.archivedAt) return "está arquivada";
  if (c.status === "DEACTIVATED") return "está desligada";
  if (c.contractLockAt) return "já está bloqueada";
  if (c.signed) return "já assinou um contrato";
  return null;
}

/** Quais destas creators têm a própria assinatura em algum contrato. */
export async function signedCreators(prisma: PrismaClient, creatorIds: readonly string[]): Promise<Set<string>> {
  const ids = [...new Set(creatorIds)];
  if (!ids.length) return new Set();
  const [portal, requests, legacy] = await Promise.all([
    prisma.contractSignature.findMany({ where: { creatorId: { in: ids } }, select: { creatorId: true } }),
    prisma.contractRequest.findMany({ where: { creatorId: { in: ids }, status: "SIGNED" }, select: { creatorId: true } }),
    prisma.autentiqueLegacyContract.findMany({ where: { creatorId: { in: ids }, status: "MATCHED" }, select: { creatorId: true, name: true } }),
  ]);
  const out = new Set<string>();
  for (const s of portal) out.add(s.creatorId);
  for (const r of requests) if (r.creatorId) out.add(r.creatorId);
  for (const l of legacy) if (l.creatorId && !isTerminationDocument(l.name)) out.add(l.creatorId);
  return out;
}

export type LockSkip = { creatorId: string; name: string; reason: string };

/** Bloqueia até assinar (ficha: uma; lista: várias). Quem não pode fica de fora com o motivo. Uma auditoria por creator. */
export async function lockUntilSigned(prisma: PrismaClient, actor: Actor | null, creatorIds: readonly string[], now = new Date()) {
  if (!actor) throw new ContractLockError("Sem permissão.");
  const ids = [...new Set(creatorIds)].slice(0, 200);
  if (!ids.length) throw new ContractLockError("Marque ao menos uma creator.");
  const list = await prisma.creator.findMany({
    where: { id: { in: ids } },
    select: { id: true, brandId: true, status: true, archivedAt: true, contractLockAt: true, account: { select: { name: true } } },
  });
  const signed = await signedCreators(prisma, ids);
  const locked: { creatorId: string; name: string }[] = [];
  const skipped: LockSkip[] = [];
  for (const id of ids) if (!list.some((c) => c.id === id)) skipped.push({ creatorId: id, name: "?", reason: "não encontrada" });
  for (const c of list) {
    const name = c.account.name;
    if (!can(actor.grants, "creators.edit", c.brandId)) {
      skipped.push({ creatorId: c.id, name, reason: "sem permissão nesta marca" });
      continue;
    }
    const reason = lockBlocker({ ...c, signed: signed.has(c.id) });
    if (reason) {
      skipped.push({ creatorId: c.id, name, reason });
      continue;
    }
    const done = await prisma.$transaction(async (tx) => {
      const { count } = await tx.creator.updateMany({
        where: { id: c.id, contractLockAt: null, archivedAt: null, status: { not: "DEACTIVATED" } },
        data: { contractLockAt: now, contractLockById: actor.userId },
      });
      if (count === 0) return false;
      await tx.auditLog.create({
        data: { brandId: c.brandId, actorType: "USER", actorId: actor.userId, action: "creator.contract_lock", entity: "Creator", entityId: c.id, after: { contractLockAt: now.toISOString() } },
      });
      return true;
    });
    if (done) locked.push({ creatorId: c.id, name });
    else skipped.push({ creatorId: c.id, name, reason: "mudou enquanto isso; tente de novo" });
  }
  return { locked, skipped };
}

/** A Gestão libera na mão (ex.: contrato assinado fora do Autentique). */
export async function unlockContract(prisma: PrismaClient, actor: Actor | null, creatorId: string) {
  const c = await prisma.creator.findUnique({ where: { id: creatorId }, select: { brandId: true, contractLockAt: true } });
  if (!c) throw new ContractLockError("Creator não encontrada.");
  if (!actor || !can(actor.grants, "creators.edit", c.brandId)) throw new ContractLockError("Sem permissão.");
  if (!c.contractLockAt) throw new ContractLockError("Ela não está bloqueada. Atualize a página.");
  await prisma.$transaction(async (tx) => {
    const { count } = await tx.creator.updateMany({ where: { id: creatorId, contractLockAt: { not: null } }, data: { contractLockAt: null, contractLockById: null } });
    if (count === 0) throw new ContractLockError("Ela não está bloqueada. Atualize a página.");
    await tx.auditLog.create({
      data: { brandId: c.brandId, actorType: "USER", actorId: actor.userId, action: "creator.contract_unlock", entity: "Creator", entityId: creatorId, before: { contractLockAt: c.contractLockAt!.toISOString() }, after: { by: "team" } },
    });
  });
}

/** Libera sozinho quem está bloqueada e já tem a própria assinatura (worker, Autentique, portal). */
export async function releaseSignedLocks(prisma: PrismaClient, where: { brandId?: string; creatorId?: string } = {}) {
  const locked = await prisma.creator.findMany({
    where: { contractLockAt: { not: null }, ...(where.brandId ? { brandId: where.brandId } : {}), ...(where.creatorId ? { id: where.creatorId } : {}) },
    select: { id: true, brandId: true, contractLockAt: true },
  });
  if (!locked.length) return 0;
  const signed = await signedCreators(prisma, locked.map((c) => c.id));
  let released = 0;
  for (const c of locked) {
    if (!signed.has(c.id)) continue;
    await prisma.$transaction(async (tx) => {
      const { count } = await tx.creator.updateMany({ where: { id: c.id, contractLockAt: { not: null } }, data: { contractLockAt: null, contractLockById: null } });
      if (count === 0) return;
      released++;
      await tx.auditLog.create({
        data: { brandId: c.brandId, actorType: "SYSTEM", actorId: SYSTEM, action: "creator.contract_unlock", entity: "Creator", entityId: c.id, before: { contractLockAt: c.contractLockAt!.toISOString() }, after: { by: "signature" } },
      });
    });
  }
  return released;
}

/** Portal: bloqueada? Antes confere se a assinatura já entrou (libera na hora). Traz o link de assinatura, se houver. */
export async function contractLock(prisma: PrismaClient, creatorId: string) {
  const c = await prisma.creator.findUnique({ where: { id: creatorId }, select: { contractLockAt: true } });
  if (!c?.contractLockAt) return null;
  if (await releaseSignedLocks(prisma, { creatorId })) return null;
  const req = await prisma.contractRequest.findFirst({ where: { creatorId, status: "SENT" }, orderBy: { sentAt: "desc" }, select: { signLink: true, signerEmail: true } });
  return { since: c.contractLockAt, signLink: req?.signLink ?? null, email: req?.signerEmail ?? null };
}

/** Ficha (D-SIGNLOCK): bloqueada desde quando e, se não, se pode bloquear. */
export async function lockInfo(prisma: PrismaClient, creatorId: string): Promise<{ lockedSince: Date | null; blocker: string | null }> {
  const c = await prisma.creator.findUnique({ where: { id: creatorId }, select: { status: true, archivedAt: true, contractLockAt: true } });
  if (!c) return { lockedSince: null, blocker: "não encontrada" };
  const signed = (await signedCreators(prisma, [creatorId])).has(creatorId);
  return { lockedSince: c.contractLockAt, blocker: lockBlocker({ ...c, signed }) };
}

/** Trava das ações do portal (kit, loja com o saldo, saque). */
export async function assertNotLocked(prisma: PrismaClient, creatorId: string, ErrorClass: new (m: string) => Error) {
  if (await contractLock(prisma, creatorId)) throw new ErrorClass("Seu acesso está pausado até você assinar o contrato da parceria.");
}

/** Texto do resultado (lista e ficha). */
export function lockResultText(locked: number, skipped: readonly LockSkip[]): { ok?: string; error?: string } {
  const out = skipped.length ? ` Ficaram de fora: ${skipped.map((s) => `${s.name} (${s.reason})`).join("; ")}.` : "";
  if (locked === 0) return { error: `Nenhuma foi bloqueada.${out}` };
  return { ok: `${locked} ${locked === 1 ? "bloqueada" : "bloqueadas"} até assinar o contrato.${out}` };
}

import type { Metadata, Viewport } from "next";
import { notFound, redirect } from "next/navigation";
import type { ReactNode } from "react";
import { PortalShell } from "@/components/portal/shell";
import { currentActor } from "@/lib/auth/current";
import { mustChangePassword } from "@/lib/auth/access";
import { PortalError } from "@/lib/portal/context";
import { currentPortalContext } from "@/lib/portal/current";
import { TermsGate } from "@/components/portal/terms-gate";
import { db } from "@/lib/db";
import { pendingTerms } from "@/lib/terms/terms";
import { ContractGate } from "@/components/portal/contract-gate";
import { pendingContract } from "@/lib/contracts/sign";
import { AwaitingContractGate } from "@/components/portal/awaiting-contract";
import { awaitingContract } from "@/lib/autentique/applications";
import { ReturnedGate } from "@/components/portal/returned-gate";
import { returnedPending } from "@/lib/onboarding/return";
import { LockGate } from "@/components/portal/lock-gate";
import { contractLock } from "@/lib/contracts/lock";
import { unreadCount } from "@/lib/notifications/notify";
import { loginBrand } from "@/lib/brands/assets";

export const dynamic = "force-dynamic";

// D-INSTALLAPP: o portal vira app na tela de início do celular, com o nome, o ícone e a cor da marca.
export async function generateMetadata({ params }: { params: Promise<{ marca: string }> }): Promise<Metadata> {
  const b = await loginBrand(db(), (await params).marca);
  if (!b) return {};
  const v = b.logo ? `?v=${b.logo}` : "";
  return {
    title: `${b.name} · Creator Club`,
    manifest: `/marca/${b.slug}/manifest.webmanifest`,
    appleWebApp: { capable: true, title: b.name, statusBarStyle: "default" },
    icons: { icon: `/marca/${b.slug}/app-icon/192${v}`, apple: `/marca/${b.slug}/app-icon/180${v}` },
  };
}

export async function generateViewport({ params }: { params: Promise<{ marca: string }> }): Promise<Viewport> {
  const b = await loginBrand(db(), (await params).marca);
  return b ? { themeColor: b.primaryColor } : {};
}

// Portal da creator: confere o acesso (ou a visualização da equipe, D-VIEWAS), o termo (D-TERMS) e monta a moldura.
export default async function PortalLayout({ children, params }: { children: ReactNode; params: Promise<{ marca: string }> }) {
  const { marca } = await params;
  const actor = await currentActor();
  if (!actor) redirect(`/entrar?next=/portal/${marca}`);
  // D-ACCESSFIX: senha provisória da equipe: primeiro cria a própria senha.
  if (await mustChangePassword(db(), actor.userId)) redirect("/entrar/nova-senha?provisoria=1");
  let ctx;
  try {
    ctx = await currentPortalContext(marca);
  } catch (error) {
    if (!(error instanceof PortalError)) throw error;
    // Equipe sem a visualização ativa (ex.: abriu o link do portal em outro aparelho): manda escolher a creator.
    if (actor.grants.length > 0) redirect("/admin/creators?portal=1");
    notFound();
  }
  const unread = await unreadCount(db(), ctx);
  const endedAt = ctx.status === "DEACTIVATED" ? (await db().creator.findUnique({ where: { id: ctx.creatorId }, select: { deactivatedAt: true } }))?.deactivatedAt ?? null : null;
  // D-RETURNAPP: voltou para Candidatas: só o aviso de cadastro em análise até a equipe decidir.
  if (!ctx.viewAs && (await returnedPending(db(), ctx.creatorId))) {
    return (
      <PortalShell ctx={ctx} unread={unread} endedAt={endedAt}>
        <ReturnedGate brandName={ctx.brand.name} />
      </PortalShell>
    );
  }
  // D-CONTRACTFLOW: aprovada esperando o contrato do Autentique: nada do portal até a parceria ficar ativa.
  const wait = ctx.viewAs ? null : await awaitingContract(db(), ctx.creatorId);
  if (wait) {
    return (
      <PortalShell ctx={ctx} unread={unread} endedAt={endedAt}>
        <AwaitingContractGate brandName={ctx.brand.name} wait={wait} />
      </PortalShell>
    );
  }
  // Contrato pendente (D-SIGNCONTRACT): quem foi aprovada em Candidatas assina antes de tudo, depois vem o termo.
  const contract = ctx.viewAs ? null : await pendingContract(db(), ctx);
  if (contract) {
    return (
      <PortalShell ctx={ctx} unread={unread} endedAt={endedAt}>
        <ContractGate marca={ctx.brand.slug} brandName={ctx.brand.name} contract={contract} />
      </PortalShell>
    );
  }
  // D-SIGNLOCK: sem a própria assinatura em nenhum contrato: só o aviso para assinar (libera sozinho na assinatura).
  const lock = ctx.viewAs ? null : await contractLock(db(), ctx.creatorId);
  if (lock) {
    return (
      <PortalShell ctx={ctx} unread={unread} endedAt={endedAt}>
        <LockGate brandName={ctx.brand.name} lock={lock} />
      </PortalShell>
    );
  }
  // Termo pendente (D-TERMS): a creator só vê o termo até aceitar. A equipe vendo o portal não é bloqueada.
  const terms = ctx.viewAs ? null : await pendingTerms(db(), ctx);
  if (terms) {
    const renewal = (await db().termsAcceptance.count({ where: { creatorId: ctx.creatorId } })) > 0;
    return (
      <PortalShell ctx={ctx} unread={unread} endedAt={endedAt}>
        <TermsGate marca={ctx.brand.slug} brandName={ctx.brand.name} terms={terms} defaultName={ctx.name} renewal={renewal} />
      </PortalShell>
    );
  }
  return <PortalShell ctx={ctx} unread={unread} endedAt={endedAt}>{children}</PortalShell>;
}

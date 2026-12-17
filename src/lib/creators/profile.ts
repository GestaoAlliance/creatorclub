import { allowedInAllBrands, OTHER_BRAND_MESSAGE } from "./shared-account";
import type { PrismaClient } from "@/generated/prisma/client";
import { addDaysKey, assertBps, CREATOR_CATEGORIES, cleanProfile, contractStatus, creatorPendings, dayKey, LIST_WEEKS, nextDayKey, startOfLocalDay, parseBirthDate, socialHandle, weekIndex, type CreatorCategoryValue, type ProfileKey } from "@/domain";
import { dayOf } from "./contract";
import { idleFor } from "./idle";
import { lastOrderFor } from "./last-order";
import { addressOf, formatAddress } from "@/lib/shipments/address";
import { canEditPix } from "./pix";
import { canEditCompanyOwner } from "./company-owner";
import { informedAddressFor } from "@/lib/shipments/shipments";
import { ugcCyclesFor, ugcVideosOf } from "./ugc";
import type { Actor } from "@/lib/auth/actor";
import { can } from "@/lib/auth/permissions";
import { normalizeEmail } from "@/lib/auth/rules";
import { FAKE_EMAIL_DOMAIN } from "@/lib/import/legacy";
import { originsFor } from "./origin";

/**
 * Ficha da creator (E4.4): contato, situação (D-STATUS), cupons, taxa e convite.
 * Ver: `creators.view`; mudar: `creators.edit` da marca. CPF e Pix só para quem tem `personal.fiscal`.
 */

export class ProfileError extends Error {}

export const STATUS_LABEL = { ACTIVE: "Ativa", INACTIVE: "Pausada", DEACTIVATED: "Desligada" } as const;
export type CreatorStatusValue = keyof typeof STATUS_LABEL;

async function loadCreator(prisma: PrismaClient, creatorId: string) {
  const creator = await prisma.creator.findUnique({ where: { id: creatorId }, include: { account: true } });
  if (!creator) throw new ProfileError("Creator não encontrada.");
  return creator;
}

function audit(prisma: PrismaClient, actor: Actor, brandId: string, action: string, entity: string, entityId: string, before: object, after: object) {
  return prisma.auditLog.create({ data: { brandId, actorType: "USER", actorId: actor.userId, action, entity, entityId, before, after } });
}

/** `period` (D-PERIODPICK): vendas e comissão de cada uma no período e no anterior do mesmo tamanho (padrão: 30 dias). */
export async function listCreators(prisma: PrismaClient, actor: Actor | null, brandId: string, archived = false, period?: { from: string; to: string }) {
  if (!actor || !can(actor.grants, "creators.view", brandId)) throw new ProfileError("Sem permissão.");
  const [creators, brand] = await Promise.all([
    prisma.creator.findMany({
      // D-ARCHIVECREATOR: arquivadas só na lista própria ("Ver arquivadas"). D-WAITSIGN: quem espera assinar o contrato
      // fica em Candidatas → Esperando assinatura até assinar.
      where: { brandId, archivedAt: archived ? { not: null } : null, ...(archived ? {} : { awaitingContractAt: null }) },
      orderBy: { account: { name: "asc" } },
      include: {
        account: { select: { name: true, email: true, userId: true, phone: true, instagram: true, tiktok: true, cpf: true, birthDate: true, addrCity: true, addrState: true, niches: true } },
        contractTemplate: { select: { releaseMinCents: true } },
        couponAssignments: { where: { validTo: null }, select: { confirmedAt: true, coupon: { select: { code: true, kind: true } } } },
        commissionPolicies: { where: { validTo: null }, select: { confirmedAt: true } },
        tagLinks: { select: { tag: { select: { id: true, name: true } } } },
      },
    }),
    prisma.brand.findUniqueOrThrow({ where: { id: brandId }, select: { timezone: true } }),
  ]);
  const money = can(actor.grants, "money.view", brandId);
  const fiscal = can(actor.grants, "personal.fiscal", brandId);
  // D-ORIGIN: de onde veio (Gestão, Leitura e super admin).
  const showOrigin = can(actor.grants, "performance.view", brandId);
  const [idle, ugc, lastOrders, sales, origins] = await Promise.all([
    idleFor(prisma, creators, brand.timezone),
    ugcCyclesFor(prisma, creators, brand.timezone),
    lastOrderFor(prisma, creators.map((c) => c.id)),
    // Lista no modelo da referência (M0.0.2): vendas de cada creator (pagas, pela régua da comissão), só para quem vê dinheiro.
    money
      ? prisma.order.findMany({
          where: { brandId, cancelledAt: null, test: false, financialStatus: { in: ["PAID", "PARTIALLY_REFUNDED"] }, attribution: { isNot: null } },
          select: { subtotalCents: true, paidAt: true, attribution: { select: { creatorId: true } } },
        })
      : Promise.resolve([]),
    showOrigin ? originsFor(prisma, creators.map((c) => c.id)) : Promise.resolve(null),
  ]);
  const now = new Date();
  const tz = brand.timezone;
  const cur = period ?? { from: dayKey(new Date(now.getTime() - 29 * 86_400_000), tz), to: dayKey(now, tz) };
  const len = Math.round((Date.parse(`${cur.to}T12:00:00Z`) - Date.parse(`${cur.from}T12:00:00Z`)) / 86_400_000) + 1;
  const prev = { from: addDaysKey(cur.from, -len) };
  const curGte = startOfLocalDay(cur.from, tz).getTime();
  const curLt = startOfLocalDay(nextDayKey(cur.to), tz).getTime();
  const prevGte = startOfLocalDay(prev.from, tz).getTime();
  // Comissão do período (comissões menos estornos dos pedidos pagos no período).
  const commission = money
    ? await prisma.ledgerEntry.groupBy({
        by: ["creatorId"],
        where: { brandId, type: { in: ["COMMISSION", "REVERSAL"] }, order: { paidAt: { gte: new Date(curGte), lt: new Date(curLt) }, cancelledAt: null, test: false, financialStatus: { in: ["PAID", "PARTIALLY_REFUNDED"] } } },
        _sum: { amountCents: true },
      })
    : [];
  const commissionBy = new Map(commission.map((c) => [c.creatorId, c._sum.amountCents ?? 0]));
  type Stats = { salesCents: number; orders: number; sales30Cents: number; prev30Cents: number; commissionCents: number; weeks: number[]; lastPaidAt: Date | null };
  const empty = (): Stats => ({ salesCents: 0, orders: 0, sales30Cents: 0, prev30Cents: 0, commissionCents: 0, weeks: Array<number>(LIST_WEEKS).fill(0), lastPaidAt: null });
  const stats = new Map<string, Stats>();
  for (const o of sales) {
    const id = o.attribution!.creatorId;
    const st = stats.get(id) ?? empty();
    st.salesCents += o.subtotalCents;
    st.orders++;
    // D-CREATORLIST + D-PERIODPICK: o período escolhido (sales30Cents), o anterior do mesmo tamanho (tendência) e as
    // semanas do mini gráfico.
    const t = o.paidAt?.getTime() ?? null;
    if (t !== null && t >= curGte && t < curLt) st.sales30Cents += o.subtotalCents;
    else if (t !== null && t >= prevGte && t < curGte) st.prev30Cents += o.subtotalCents;
    const w = o.paidAt ? weekIndex(o.paidAt, now) : null;
    if (w !== null) st.weeks[w]! += o.subtotalCents;
    if (o.paidAt && (!st.lastPaidAt || o.paidAt > st.lastPaidAt)) st.lastPaidAt = o.paidAt;
    stats.set(id, st);
  }
  return creators.map((c) => {
    const fakeEmail = c.account.email.endsWith(FAKE_EMAIL_DOMAIN);
    const contract = contractStatus(dayOf(c.contractEnd), new Date());
    const last = lastOrders.get(c.id);
    return {
      id: c.id,
      name: c.account.name,
      status: c.status as CreatorStatusValue,
      categories: c.categories as CreatorCategoryValue[],
      fakeEmail,
      hasLogin: c.account.userId !== null,
      reviewed: c.reviewedAt !== null,
      contract,
      idle: idle.get(c.id) ?? null,
      ugcCycle: ugc.get(c.id) ?? null,
      // Última venda: a mais recente entre o pedido do cupom (D-LASTORDER) e as vendas atribuídas.
      lastOrder: (() => {
        const st = stats.get(c.id);
        if (st?.lastPaidAt && (!last || st.lastPaidAt > last.paidAt)) return { name: "", day: dayKey(st.lastPaidAt, brand.timezone) };
        return last ? { name: last.name, day: dayKey(last.paidAt, brand.timezone) } : null;
      })(),
      joinedAt: c.createdAt,
      origin: origins?.get(c.id) ?? null,
      email: fakeEmail ? null : c.account.email,
      phone: c.account.phone,
      instagram: c.account.instagram,
      tiktok: c.account.tiktok,
      // M4.2 (D-TAGS): tags da marca e o dia do aniversário.
      tags: c.tagLinks.map((l) => l.tag).sort((x, y) => x.name.localeCompare(y.name, "pt-BR")),
      birthDate: c.account.birthDate ? c.account.birthDate.toISOString().slice(0, 10) : null,
      // M4.3 (D-PROFILEFIELDS): cidade/UF do endereço e nichos.
      city: c.account.addrCity,
      state: c.account.addrState,
      niches: c.account.niches,
      cpf: fiscal ? (c.account.cpf ?? null) : null,
      coupon: c.couponAssignments.find((a) => a.coupon.kind === "CREATOR")?.coupon.code ?? c.couponAssignments[0]?.coupon.code ?? null,
      // D-COUPONSIMPLE: ativa sem cupom de creator (aviso e filtro "Sem cupom" em Creators; antes era um quadro de Cupons).
      noCreatorCoupon: !c.couponAssignments.some((a) => a.coupon.kind === "CREATOR"),
      // D-SIGNLOCK: portal bloqueado até ela assinar um contrato.
      contractLocked: c.contractLockAt !== null,
      stats: money ? (({ lastPaidAt: _, ...v }) => ({ ...v, commissionCents: commissionBy.get(c.id) ?? 0 }))(stats.get(c.id) ?? empty()) : null,
      pendings: creatorPendings({
        status: c.status,
        reviewed: c.reviewedAt !== null,
        ownerPending: c.couponAssignments.some((a) => a.confirmedAt === null),
        ratePending: c.commissionPolicies.some((p) => p.confirmedAt === null),
        fakeEmail,
        contract: contract.status,
      }),
    };
  });
}

export async function creatorProfile(prisma: PrismaClient, actor: Actor | null, creatorId: string) {
  const creator = await loadCreator(prisma, creatorId);
  if (!actor || !can(actor.grants, "creators.view", creator.brandId)) throw new ProfileError("Sem permissão.");
  const [template, brand] = await Promise.all([
    creator.contractTemplateId
      ? prisma.contractTemplate.findUnique({ where: { id: creator.contractTemplateId }, select: { releaseMinCents: true } })
      : Promise.resolve(null),
    prisma.brand.findUniqueOrThrow({ where: { id: creator.brandId }, select: { timezone: true } }),
  ]);
  const [idleMap, ugcMap, ugcVideos] = await Promise.all([
    idleFor(prisma, [{ ...creator, contractTemplate: template }], brand.timezone),
    ugcCyclesFor(prisma, [creator], brand.timezone),
    ugcVideosOf(prisma, creator.id),
  ]);
  const idle = idleMap.get(creator.id) ?? null;
  const ugcCycle = ugcMap.get(creator.id) ?? null;
  const fiscal = can(actor.grants, "personal.fiscal", creator.brandId);
  const seeAddress = can(actor.grants, "personal.address", creator.brandId);
  const full = addressOf(creator.account);
  // D-ADDRINFORMED: sem endereço completo, mostra o que já está no sistema em texto (carga, inscrição, contrato, envio).
  const address = !seeAddress ? null : full ? { lines: formatAddress(full), confirmed: true } : await informedAddressFor(prisma, creator.id).then((t) => (t ? { lines: [t], confirmed: false } : { lines: [], confirmed: false }));
  const money = can(actor.grants, "money.view", creator.brandId);
  const [assignments, policies, invites, adjustments, templates, tags] = await Promise.all([
    prisma.couponAssignment.findMany({ where: { creatorId }, orderBy: { validFrom: "desc" }, include: { coupon: true } }),
    prisma.commissionPolicy.findMany({ where: { creatorId }, orderBy: { validFrom: "desc" } }),
    prisma.creatorInvite.findMany({ where: { accountId: creator.accountId }, orderBy: { createdAt: "desc" }, take: 3 }),
    money
      ? prisma.ledgerEntry.findMany({ where: { creatorId, type: "ADJUSTMENT" }, orderBy: { createdAt: "desc" }, take: 20 })
      : Promise.resolve([]),
    prisma.contractTemplate.findMany({ where: { brandId: creator.brandId }, orderBy: { name: "asc" }, select: { id: true, name: true } }),
    prisma.creatorTagLink.findMany({ where: { creatorId }, select: { tag: { select: { id: true, name: true } } } }),
  ]);
  const a = creator.account;
  return {
    id: creator.id,
    brandId: creator.brandId,
    accountId: a.id,
    status: creator.status as CreatorStatusValue,
    archivedAt: creator.archivedAt,
    canEdit: can(actor.grants, "creators.edit", creator.brandId),
    canAdjust: can(actor.grants, "ledger.adjust", creator.brandId),
    canViewAs: can(actor.grants, "portal.viewAs", creator.brandId),
    adjustments: money ? adjustments.map((e) => ({ at: e.createdAt, amountCents: e.amountCents, reason: e.note ?? "" })) : null,
    contact: { name: a.name, email: a.email, phone: a.phone, fakeEmail: a.email.endsWith(FAKE_EMAIL_DOMAIN) },
    fiscal: fiscal ? { cpf: a.cpf, cnpj: a.cnpj, pixKey: a.pixKey, pixKeyChangedAt: a.pixKeyChangedAt, motherName: a.motherName, aleloCardRequestedAt: creator.aleloCardRequestedAt, companyOwner: a.companyOwnerName && a.companyOwnerCpf && a.companyOwnerEmail ? { name: a.companyOwnerName, cpf: a.companyOwnerCpf, email: a.companyOwnerEmail } : null } : null,
    address,
    /** D-ADDRSTAFF: endereço completo para corrigir (quem vê endereço e cuida de envios ou edita creators). */
    addressFull: seeAddress && (can(actor.grants, "shipping.manage", creator.brandId) || can(actor.grants, "creators.edit", creator.brandId)) ? (full ?? { zip: "", street: "", number: "", complement: "", district: "", city: "", state: "" }) : null,
    /** D-PIXCHANGE: pode trocar a chave Pix na ficha. */
    canEditPix: canEditPix(actor, creator.brandId),
    canEditCompanyOwner: canEditCompanyOwner(actor, creator.brandId),
    hasLogin: a.userId !== null,
    /** M4.4b (D-ACCESS): login dela e o último acesso. */
    userId: a.userId,
    lastSeenAt: a.userId ? ((await prisma.user.findUnique({ where: { id: a.userId }, select: { lastSeenAt: true } }))?.lastSeenAt?.toISOString() ?? null) : null,
    /** D-CONTRACTFILE: PDF do contrato assinado anexado pela equipe. */
    contractFile: (await prisma.creator.findUnique({ where: { id: creator.id }, select: { contractFile: { select: { createdAt: true, sizeBytes: true } } } }))?.contractFile ?? null,
    /** D-ACCESSFIX: o e-mail com que ela entra no portal. */
    loginEmail: a.userId ? ((await prisma.user.findUnique({ where: { id: a.userId }, select: { email: true } }))?.email ?? null) : null,
    reviewedAt: creator.reviewedAt,
    withdrawalsUnlocked: creator.withdrawalsUnlockedAt !== null,
    categories: creator.categories,
    instagram: a.instagram,
    tiktok: a.tiktok,
    tiktokShop: a.tiktokShop,
    /** M4.2 (D-TAGS): data de nascimento ("AAAA-MM-DD") e tags da creator. */
    birthDate: a.birthDate ? a.birthDate.toISOString().slice(0, 10) : null,
    tags: tags.map((l) => l.tag).sort((x, y) => x.name.localeCompare(y.name, "pt-BR")),
    /** M4.3 (D-PROFILEFIELDS): perfil opcional e cidade/UF do endereço. */
    profile: { professionalId: a.professionalId, niches: a.niches, youtube: a.youtube, kwai: a.kwai, allergies: a.allergies, mediaKitUrl: a.mediaKitUrl },
    place: a.addrCity && a.addrState ? `${a.addrCity}/${a.addrState}` : (a.addrState ?? null),
    contract: {
      start: dayOf(creator.contractStart),
      end: dayOf(creator.contractEnd),
      ...contractStatus(dayOf(creator.contractEnd), new Date()),
      contractSigned: creator.contractSigned,
      couponRegistered: creator.couponRegistered,
      followsOnInstagram: creator.followsOnInstagram,
      inGroup: creator.inGroup,
      tagged: creator.tagged,
      note: creator.checklistNote,
      templateId: creator.contractTemplateId,
      receivesAsIndividual: creator.receivesAsIndividual,
      welcomeVideos: creator.welcomeVideos,
    },
    idle,
    contractTemplates: templates,
    ugc: creator.ugcFolderUrl || creator.ugcVideoStatus || creator.ugcOrder
      ? { folderUrl: creator.ugcFolderUrl, videoStatus: creator.ugcVideoStatus, order: creator.ugcOrder }
      : null,
    ugcCycle,
    ugcVideos: ugcCycle ? ugcVideos : [],
    notes: creator.notes,
    coupons: assignments.map((x) => ({
      code: x.coupon.code,
      kind: x.coupon.kind,
      discountBps: x.coupon.discountBps,
      since: x.validFrom,
      until: x.validTo,
      confirmed: x.confirmedAt !== null,
    })),
    policies: policies.map((p) => ({ rateBps: p.rateBps, since: p.validFrom, until: p.validTo, confirmed: p.confirmedAt !== null })),
    invites: invites.map((i) => ({ createdAt: i.createdAt, expiresAt: i.expiresAt, acceptedAt: i.acceptedAt, revokedAt: i.revokedAt })),
  };
}

export async function updateContact(
  prisma: PrismaClient,
  actor: Actor | null,
  creatorId: string,
  input: { name: string; email: string; phone: string; instagram?: string; tiktok?: string; birthDate?: string },
  now = new Date(),
) {
  const creator = await loadCreator(prisma, creatorId);
  if (!actor || !can(actor.grants, "creators.edit", creator.brandId)) throw new ProfileError("Sem permissão.");
  if (!(await allowedInAllBrands(prisma, creator.account.id, (b) => can(actor.grants, "creators.edit", b)))) throw new ProfileError(OTHER_BRAND_MESSAGE);
  const name = input.name.trim();
  const email = normalizeEmail(input.email);
  const phone = input.phone.trim() || null;
  if (!name) throw new ProfileError("Informe o nome.");
  if (!email || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) throw new ProfileError("E-mail inválido.");
  if (email.endsWith(FAKE_EMAIL_DOMAIN)) throw new ProfileError("Use o e-mail real da creator.");
  const a = creator.account;
  if (email !== a.email && a.userId) {
    throw new ProfileError("Ela já tem login: para trocar o e-mail, use \"Corrigir e-mail de login\" no cartão Acesso ao portal.");
  }
  if (email !== a.email && (await prisma.creatorAccount.findUnique({ where: { email } }))) {
    throw new ProfileError("Este e-mail já é de outra creator.");
  }
  // Redes: só mudam quando o formulário as envia (vazio apaga). Gravadas sem @ e sem o endereço do site.
  const instagram = input.instagram === undefined ? a.instagram : socialHandle(input.instagram) || null;
  const tiktok = input.tiktok === undefined ? a.tiktok : socialHandle(input.tiktok) || null;
  // M4.2 (D-TAGS): nascimento só muda quando o formulário o envia (vazio apaga).
  let birthDate = a.birthDate;
  if (input.birthDate !== undefined) {
    const b = parseBirthDate(input.birthDate, dayKey(now, "America/Sao_Paulo"));
    if (!b.ok) throw new ProfileError(b.error);
    birthDate = b.day ? new Date(`${b.day}T00:00:00Z`) : null;
  }
  const day = (d: Date | null) => (d ? d.toISOString().slice(0, 10) : null);
  await prisma.$transaction([
    prisma.creatorAccount.update({ where: { id: a.id }, data: { name, email, phone, instagram, tiktok, birthDate } }),
    audit(
      prisma, actor, creator.brandId, "creator.contact", "CreatorAccount", a.id,
      { name: a.name, email: a.email, phone: a.phone, instagram: a.instagram, tiktok: a.tiktok, birthDate: day(a.birthDate) },
      { name, email, phone, instagram, tiktok, birthDate: day(birthDate) },
    ),
  ]);
}

/** M4.3 (D-PROFILEFIELDS): perfil opcional da creator na ficha (quem edita creators). Vazio apaga. */
export async function updateProfile(
  prisma: PrismaClient,
  actor: Actor | null,
  creatorId: string,
  input: Partial<Record<ProfileKey, string | readonly string[]>>,
) {
  const creator = await loadCreator(prisma, creatorId);
  if (!actor || !can(actor.grants, "creators.edit", creator.brandId)) throw new ProfileError("Sem permissão.");
  if (!(await allowedInAllBrands(prisma, creator.account.id, (b) => can(actor.grants, "creators.edit", b)))) throw new ProfileError(OTHER_BRAND_MESSAGE);
  const r = cleanProfile(input);
  if (!r.ok) throw new ProfileError(Object.values(r.errors)[0]!);
  const a = creator.account;
  await prisma.$transaction([
    // D-NOALLERGY: alergias e registro profissional saíram das telas; sem o campo no pedido, o que já foi preenchido fica guardado.
    prisma.creatorAccount.update({
      where: { id: a.id },
      data: { ...r.value, ...("allergies" in input ? {} : { allergies: a.allergies }), ...("professionalId" in input ? {} : { professionalId: a.professionalId }) },
    }),
    audit(
      prisma, actor, creator.brandId, "creator.profile", "CreatorAccount", a.id,
      { professionalId: a.professionalId, niches: a.niches, youtube: a.youtube, kwai: a.kwai, allergies: a.allergies, mediaKitUrl: a.mediaKitUrl },
      r.value,
    ),
  ]);
}

export async function setCreatorStatus(prisma: PrismaClient, actor: Actor | null, creatorId: string, status: CreatorStatusValue) {
  const creator = await loadCreator(prisma, creatorId);
  if (!actor || !can(actor.grants, "creators.edit", creator.brandId)) throw new ProfileError("Sem permissão.");
  if (!(status in STATUS_LABEL)) throw new ProfileError("Situação inválida.");
  if (creator.archivedAt) throw new ProfileError("Creator arquivada: desarquive antes de mudar a situação.");
  if (creator.status === status) return;
  const now = new Date();
  await prisma.$transaction([
    prisma.creator.update({
      where: { id: creatorId },
      data: {
        status,
        ...(status === "ACTIVE" ? { activatedAt: creator.activatedAt ?? now, deactivatedAt: null } : {}),
        ...(status === "DEACTIVATED" ? { deactivatedAt: now } : {}),
      },
    }),
    audit(prisma, actor, creator.brandId, "creator.status", "Creator", creatorId, { status: creator.status }, { status }),
  ]);
}

/**
 * Muda a taxa já confirmada (D-RATECHG): a atual termina agora e a nova vale para pedidos pagos daqui em diante.
 * Taxa ainda "a confirmar" se resolve na conferência (/admin/cupons), não aqui.
 */
export async function changeRate(prisma: PrismaClient, actor: Actor | null, creatorId: string, rateBps: number, now = new Date()) {
  const creator = await loadCreator(prisma, creatorId);
  if (!actor || !can(actor.grants, "creators.edit", creator.brandId)) throw new ProfileError("Sem permissão.");
  try {
    assertBps(rateBps);
  } catch {
    throw new ProfileError("Taxa inválida.");
  }
  const current = await prisma.commissionPolicy.findFirst({ where: { creatorId, validTo: null } });
  if (!current) return firstRate(prisma, actor, creator.brandId, creatorId, rateBps, now);
  if (!current.confirmedAt) throw new ProfileError("Confirme a taxa atual na conferência antes de mudar.");
  if (current.rateBps === rateBps) return;
  if (current.validFrom >= now) throw new ProfileError("A taxa atual começou agora; tente de novo em instantes.");
  await prisma.$transaction(async (tx) => {
    await tx.commissionPolicy.update({ where: { id: current.id }, data: { validTo: now } });
    const created = await tx.commissionPolicy.create({
      data: { brandId: creator.brandId, creatorId, rateBps, validFrom: now, createdById: actor.userId, confirmedAt: now, confirmedById: actor.userId },
    });
    await tx.auditLog.create({
      data: {
        brandId: creator.brandId,
        actorType: "USER",
        actorId: actor.userId,
        action: "commission.change",
        entity: "CommissionPolicy",
        entityId: created.id,
        before: { rateBps: current.rateBps },
        after: { rateBps, validFrom: now.toISOString() },
      },
    });
  });
}

/**
 * D-CATEDIT: a Gestão (ou super admin) troca o tipo da creator na ficha. Pelo menos um tipo. Regra de dinheiro que
 * depende do tipo (mínimo de vendas para liberar, ex.: Prescritor) vale a partir do próximo fechamento: o que já foi
 * liberado não muda. Cada troca vai para o histórico (de qual para qual).
 */
export async function setCreatorCategories(prisma: PrismaClient, actor: Actor | null, creatorId: string, raw: readonly string[]) {
  const creator = await loadCreator(prisma, creatorId);
  if (!actor || !can(actor.grants, "creators.edit", creator.brandId)) throw new ProfileError("Sem permissão.");
  if (creator.archivedAt) throw new ProfileError("Creator arquivada: desarquive antes de mudar o tipo.");
  const categories = CREATOR_CATEGORIES.filter((c) => raw.includes(c));
  if (raw.some((c) => !(CREATOR_CATEGORIES as string[]).includes(c))) throw new ProfileError("Tipo inválido.");
  if (categories.length === 0) throw new ProfileError("Escolha pelo menos um tipo.");
  const before = CREATOR_CATEGORIES.filter((c) => creator.categories.includes(c));
  if (before.join() === categories.join()) return;
  await prisma.$transaction([
    prisma.creator.update({ where: { id: creatorId }, data: { categories } }),
    audit(prisma, actor, creator.brandId, "creator.categories", "Creator", creatorId, { categories: before }, { categories }),
  ]);
}

/**
 * D-FIRSTRATE: creator sem taxa vigente (entrou sem passar pela aprovação) ganha a primeira taxa na ficha. Vale para
 * pedidos pagos a partir de agora e já entra confirmada (quem define é a equipe); pedidos antigos sem taxa são
 * reavaliados pela rotina de sempre (`recheckBrand`) só se pagos depois disso.
 */
async function firstRate(prisma: PrismaClient, actor: Actor, brandId: string, creatorId: string, rateBps: number, now: Date) {
  await prisma.$transaction(async (tx) => {
    const created = await tx.commissionPolicy.create({
      data: { brandId, creatorId, rateBps, validFrom: now, createdById: actor.userId, confirmedAt: now, confirmedById: actor.userId },
    });
    await tx.auditLog.create({
      data: { brandId, actorType: "USER", actorId: actor.userId, action: "commission.first", entity: "CommissionPolicy", entityId: created.id, after: { creatorId, rateBps } },
    });
  });
}

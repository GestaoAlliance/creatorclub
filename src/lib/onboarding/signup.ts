import { randomUUID } from "node:crypto";
import type { PrismaClient } from "@/generated/prisma/client";
import { cnpjAddressLine, heardFromValue, PAYOUT_PF, PAYOUT_PJ, mustShipToCnpj, normalizeCampaignTag, normalizeHunterCode, sameShipAddress, signupBrandFor, signupConsentText, signupWelcomeLabels, validateSignup } from "@/domain";
import { lookupCnpj, type CnpjLookup } from "@/lib/cnpj/lookup";
import { passwordProblem } from "@/lib/auth/rules";
import { hashIp } from "@/lib/links/tracked";
import { ApplicationError, receiveApplication } from "./applications";

/**
 * Cadastro de creator pelo site (D-SIGNUPACCOUNT, substitui D-SIGNUP no envio): a conta nasce com login (e-mail e senha)
 * e uma inscrição "Nova" na marca do endereço, ligada a ela. A pessoa já entra e vê "cadastro em análise"; a Ana aprova
 * como antes (contrato e cupom). O cupom escolhido fica reservado: não pode repetir um cupom da marca nem o de outra
 * inscrição ainda em análise. Proteções do formulário aberto: campo invisível que só robô preenche, limite de envios
 * por IP (hash do dia), e-mail e CPF que já têm cadastro não criam outro.
 */

export const SIGNUP_SOURCE = "site_form";
export const SIGNUP_LIMIT_PER_HOUR = 5;
const HUNTER_QUESTION = "Código de quem te convidou";
const BRANDS_QUESTION = "Tenho interesse em representar:";

/** Login do Supabase Auth (trocado nos testes). */
export type SignupAuth = {
  createUser(email: string, password: string): Promise<{ userId: string } | { error: "exists" | "failed" }>;
  deleteUser(userId: string): Promise<void>;
  /** A senha digitada é a do login desta pessoa? (auditoria de 2026-11-17: só a dona da conta a leva a outra marca) */
  checkPassword(userId: string, password: string): Promise<boolean>;
};

/** `existing: "request"`: e-mail ou CPF de uma creator já cadastrada que ainda não criou a senha (D-ACCESSREQ). */
/** `joined`: já tinha conta (de outra marca) e virou candidata desta marca com a mesma conta (D-MULTIBRAND). */
export type SignupOutcome = { ok: true; email: string | null; joined?: "login" | "nologin" } | { ok: false; errors: Record<string, string>; existing?: "request" };

/** Cupom já usado na marca ou reservado por outra inscrição em análise. */
export async function signupCouponTaken(prisma: PrismaClient, brandId: string, code: string): Promise<boolean> {
  const c = code.toUpperCase();
  const [coupon, pending, reserved] = await Promise.all([
    prisma.coupon.findFirst({ where: { brandId, code: { equals: c, mode: "insensitive" } }, select: { id: true } }),
    prisma.creatorApplication.findFirst({ where: { brandId, status: "NEW", suggestedCoupon: { equals: c, mode: "insensitive" } }, select: { id: true } }),
    // D-CONTRACTFLOW: cupom reservado para quem foi aprovada e espera o contrato.
    prisma.creator.findFirst({ where: { brandId, pendingCouponCode: c }, select: { id: true } }),
  ]);
  return Boolean(coupon || pending || reserved);
}

/** D-WELCOMEASK (2026-11-05): marcas em que o cadastro pergunta o envio inicial (volta a pedido da Revita e da Botanika). */
export const SIGNUP_WELCOME_BRANDS: readonly string[] = ["revita-derma", "botanika"];

/**
 * D-WELCOMECHOICE: as duas opções do envio inicial da marca (configuradas em Marcas), com os nomes dos produtos. Marca
 * fora de SIGNUP_WELCOME_BRANDS, sem as duas opções (ou com produto fora da loja): o cadastro não pergunta.
 * D-WELCOMEPICK: "1 produto" com duas opções aparece como "A ou B" (ela escolhe no portal).
 */
export async function signupWelcome(prisma: PrismaClient, brand: { slug: string; welcomeOneIds: string[]; welcomeTwoIds: string[] }): Promise<{ one: string; two: string } | null> {
  if (!SIGNUP_WELCOME_BRANDS.includes(brand.slug)) return null;
  if (brand.welcomeOneIds.length < 1 || brand.welcomeOneIds.length > 2 || brand.welcomeTwoIds.length !== 2) return null;
  const ids = [...brand.welcomeOneIds, ...brand.welcomeTwoIds];
  const rows = await prisma.product.findMany({ where: { id: { in: ids }, active: true }, select: { id: true, title: true } });
  const title = new Map(rows.map((r) => [r.id, r.title]));
  if (ids.some((id) => !title.has(id))) return null;
  // D-WELCOMELABELS: marca com texto próprio (ex.: Revita) mostra o texto dela; a escolha continua começando por
  // "1 produto" / "2 produtos" (é assim que a aprovação reconhece a opção).
  const custom = signupWelcomeLabels(brand.slug);
  if (custom) return custom;
  const one = brand.welcomeOneIds.map((id) => title.get(id)!).join(" ou ");
  return { one: `1 produto: ${one}${brand.welcomeOneIds.length > 1 ? " (você escolhe no portal)" : ""}`, two: `2 produtos + 3 vídeos para a marca: ${brand.welcomeTwoIds.map((id) => title.get(id)!).join(" e ")}` };
}

export async function submitSignup(
  prisma: PrismaClient,
  input: { brandSlug: string; values: Record<string, string | undefined>; password: string; honeypot: string; hunterCode: string | null; ip: string | null; campaignTag?: string | null; sessionUserId?: string | null },
  auth: SignupAuth,
  now = new Date(),
  cnpjLookup: CnpjLookup = lookupCnpj,
): Promise<SignupOutcome> {
  const brand = await prisma.brand.findUnique({ where: { slug: input.brandSlug.toLowerCase() }, select: { id: true, slug: true, name: true, archivedAt: true, intakeUrl: true, setupPending: true, welcomeOneIds: true, welcomeTwoIds: true } });
  if (!brand || brand.archivedAt) throw new ApplicationError("Marca não encontrada.");
  // D-SHOTY: marca com porta de entrada própria (bio) ou em preparação não recebe cadastro por aqui.
  if (brand.intakeUrl || brand.setupPending.length > 0) throw new ApplicationError(`O cadastro da ${brand.name} não é feito por aqui.`);
  // Campo invisível preenchido: robô. Responde como se tivesse dado certo e não grava nada.
  if (input.honeypot.trim()) return { ok: true, email: null };

  const brandName = signupBrandFor(brand.slug) ?? brand.name;
  const checked = validateSignup(input.values);
  const errors: Record<string, string> = checked.ok ? {} : { ...checked.errors };
  // D-JOINBRAND: quem entra logada na própria conta (outra marca) não digita senha; conferido mais abaixo.
  const badPassword = passwordProblem(input.password);
  if (badPassword && !input.sessionUserId) errors.password = badPassword;
  // D-WELCOMECHOICE: marca com as duas opções do envio inicial pergunta qual ela quer.
  const welcomeOptions = await signupWelcome(prisma, brand);
  const welcome = welcomeOptions ? (input.values.welcome === "1" ? welcomeOptions.one : input.values.welcome === "2" ? welcomeOptions.two : null) : null;
  if (welcomeOptions && !welcome) errors.welcome = "Escolha o seu envio inicial.";
  if (!checked.ok || Object.keys(errors).length) return { ok: false, errors };
  const acc = checked.account;

  const ipHash = hashIp(input.ip, brand.id, now);
  if (ipHash) {
    const recent = await prisma.creatorApplication.count({ where: { brandId: brand.id, ipHash, createdAt: { gte: new Date(now.getTime() - 3_600_000) } } });
    if (recent >= SIGNUP_LIMIT_PER_HOUR) return { ok: false, errors: { _form: "Recebemos muitos cadastros deste aparelho agora. Tente de novo mais tarde." } };
  }

  const [byEmail, staff, byCpf, couponTaken] = await Promise.all([
    prisma.creatorAccount.findUnique({ where: { email: acc.email }, select: { id: true, userId: true } }),
    prisma.user.findUnique({ where: { email: acc.email }, select: { id: true } }),
    prisma.creatorAccount.findFirst({ where: { cpf: acc.cpf }, select: { id: true, userId: true } }),
    signupCouponTaken(prisma, brand.id, acc.coupon),
  ]);
  // D-ACCESSREQ: creator que já está no sistema (importada ou aprovada) e nunca criou a senha: em vez do erro, o
  // formulário oferece pedir o link de acesso à equipe. Quem já tem senha continua indo para "Entrar".
  const found = [byEmail, byCpf].filter((a) => a !== null);
  // D-MULTIBRAND (pedido do responsável, 2026-11-07): creator de outra marca que se inscreve nesta vira candidata desta
  // marca com a mesma conta (mesmo login). A conta não muda: o que ela digitou fica na candidatura para a gestora conferir.
  const sameAccount = found.length > 0 && new Set(found.map((a) => a.id)).size === 1 ? found[0] : null;
  const joining =
    sameAccount &&
    !(await prisma.creator.findFirst({ where: { brandId: brand.id, accountId: sameAccount.id }, select: { id: true } })) &&
    !(await prisma.creatorApplication.findFirst({ where: { brandId: brand.id, accountId: sameAccount.id, status: { not: "NEW" } }, select: { id: true } })) &&
    // Inscrição feita pelo próprio cadastro desta marca (conta nasceu aqui): não é "outra marca".
    (await prisma.creator.count({ where: { accountId: sameAccount.id } })) > 0
      ? sameAccount
      : null;
  // Conta com login: só quem sabe a senha dela a leva para esta marca (senão qualquer um inscreveria a conta de outra).
  const bySession = Boolean(joining?.userId && input.sessionUserId && joining.userId === input.sessionUserId);
  if (!joining && badPassword) return { ok: false, errors: { password: badPassword } };
  if (joining?.userId && !bySession && !(await auth.checkPassword(joining.userId, input.password)))
    return { ok: false, errors: { password: "Para se inscrever com a conta que você já tem, use a mesma senha do seu login (ou toque em \"Esqueci a senha\" em Entrar)." } };
  // Já mandou esta inscrição (em análise): repetir o cadastro só mostra a mesma resposta.
  if (joining && (await prisma.creatorApplication.findFirst({ where: { brandId: brand.id, accountId: joining.id, status: "NEW" }, select: { id: true } })))
    return { ok: true, email: null, joined: joining.userId ? "login" : "nologin" };
  if (!joining && !staff && found.length > 0 && found.every((a) => a.userId === null)) return { ok: false, errors: {}, existing: "request" };
  if (!joining && (byEmail || staff)) errors.email = "Você já tem acesso com este e-mail. Entre com ele (ou toque em \"Esqueci a senha\").";
  if (!joining && byCpf) errors.cpf = "Este CPF já tem acesso ao portal. Entre com o seu e-mail (ou toque em \"Esqueci a senha\").";
  if (couponTaken) errors.coupon = "Este cupom já está em uso. Escolha outro.";
  if (Object.keys(errors).length) return { ok: false, errors };

  // D-PJADDR: empresa que não é MEI recebe os produtos no endereço do CNPJ (dados públicos da Receita).
  let cnpjNote: string | null = null;
  if (mustShipToCnpj(acc.cnpj, acc.taxRegime)) {
    const info = await cnpjLookup(acc.cnpj!);
    if (info === "notfound") return { ok: false, errors: { cnpj: "Não encontramos este CNPJ na Receita. Confira os números." } };
    if (info === "unavailable") cnpjNote = "não conferido (consulta da Receita fora do ar)";
    else if (!sameShipAddress(acc.address, info.address))
      return { ok: false, errors: { addrZip: `Para empresa que não é MEI, os produtos vão para o endereço do CNPJ: ${cnpjAddressLine(info.address)}.` } };
    else cnpjNote = `conferido com a Receita (${info.legalName})`;
  }

  const code = normalizeHunterCode(input.hunterCode);
  // D-ORIGIN: etiqueta de campanha do link e "Como conheceu a marca?" (opcional).
  const campaignTag = normalizeCampaignTag(input.campaignTag);
  const heardFrom = heardFromValue(input.values.heardFrom, input.values.heardFromOther);
  const answers: Record<string, string> = {
    ...(heardFrom ? { "Como conheceu a marca?": heardFrom } : {}),
    ...(campaignTag ? { "Campanha do link:": campaignTag } : {}),
    ...checked.answers,
    [BRANDS_QUESTION]: brandName,
    ...(code ? { [HUNTER_QUESTION]: code } : {}),
    ...(cnpjNote ? { "Endereço do CNPJ:": cnpjNote } : {}),
    ...(welcome ? { "Envio inicial:": welcome } : {}),
    Aceite: signupConsentText(brandName),
  };
  if (joining) {
    {
      await prisma.$transaction(async (tx) => {
        const app = await receiveApplication(tx as unknown as PrismaClient, {
          brandSlug: brand.slug,
          source: SIGNUP_SOURCE,
          externalKey: `site:${randomUUID()}`,
          submittedAt: now,
          answers,
          consentAt: now,
          ipHash,
          accountId: joining.id,
        });
        if (campaignTag || heardFrom) await tx.creatorApplication.update({ where: { id: app.id }, data: { campaignTag, heardFrom } });
        // Sem senha ainda (ex.: importada): vira também o pedido do link de acesso (D-ACCESSREQ) para a equipe.
        if (!joining.userId) await tx.creatorAccount.update({ where: { id: joining.id }, data: { accessRequestedAt: now } });
        // D-JOINMOTHER: o nome da mãe digitado aqui (CPF, cartão Alelo) completa a conta; o que ela já tem não é trocado.
        // Só quem provou ser a dona (sessão ou senha conferida acima); sem login, quem só sabe o e-mail não grava na conta.
        if (acc.motherName && joining.userId) await tx.creatorAccount.updateMany({ where: { id: joining.id, motherName: null }, data: { motherName: acc.motherName } });
        await tx.auditLog.create({
          data: { brandId: brand.id, actorType: "SYSTEM", actorId: "signup:other-brand", action: "signup.other_brand", entity: "CreatorApplication", entityId: app.id, after: { accountId: joining.id, coupon: acc.coupon } },
        });
      });
    }
    return { ok: true, email: null, joined: joining.userId ? "login" : "nologin" };
  }

  const login = await auth.createUser(acc.email, input.password);
  if ("error" in login) {
    return login.error === "exists"
      ? { ok: false, errors: { email: "Este e-mail já tem cadastro. Entre com ele ou fale com a equipe." } }
      : { ok: false, errors: { _form: "Não foi possível criar a conta agora. Tente de novo em instantes." } };
  }

  try {
    await prisma.$transaction(async (tx) => {
      await tx.user.create({ data: { id: login.userId, email: acc.email, name: acc.name, phone: acc.phone } });
      const account = await tx.creatorAccount.create({
        data: {
          userId: login.userId,
          name: acc.name,
          email: acc.email,
          phone: acc.phone,
          cpf: acc.cpf,
          cnpj: acc.cnpj,
          taxRegime: acc.taxRegime,
          instagram: acc.instagram,
          tiktok: acc.tiktok,
          tiktokShop: acc.tiktokShop,
          birthDate: acc.birthDate ? new Date(`${acc.birthDate}T00:00:00Z`) : null,
          motherName: acc.motherName,
          ...acc.profile,
          addrZip: acc.address.zip,
          addrStreet: acc.address.street,
          addrNumber: acc.address.number,
          addrComplement: acc.address.complement,
          addrDistrict: acc.address.district,
          addrCity: acc.address.city,
          addrState: acc.address.state,
        },
        select: { id: true },
      });
      const app = await receiveApplication(tx as unknown as PrismaClient, {
        brandSlug: brand.slug,
        source: SIGNUP_SOURCE,
        externalKey: `site:${randomUUID()}`,
        submittedAt: now,
        answers,
        consentAt: now,
        ipHash,
        accountId: account.id,
      });
      if (campaignTag || heardFrom) await tx.creatorApplication.update({ where: { id: app.id }, data: { campaignTag, heardFrom } });
      await tx.auditLog.create({
        data: { brandId: brand.id, actorType: "USER", actorId: login.userId, action: "signup.account", entity: "CreatorApplication", entityId: app.id, after: { accountId: account.id, coupon: acc.coupon } },
      });
    });
  } catch (error) {
    // Nada gravado: o login criado agora é apagado para a pessoa poder tentar de novo com o mesmo e-mail.
    await auth.deleteUser(login.userId).catch(() => {});
    if (String(error).includes("Unique constraint")) return { ok: false, errors: { email: "Este e-mail já tem cadastro. Entre com ele ou fale com a equipe." } };
    throw error;
  }
  return { ok: true, email: acc.email };
}

/** Intervalo mínimo entre dois pedidos de acesso da mesma conta (evita repetir a tarefa da equipe). */
const ACCESS_REQUEST_EVERY = 60 * 60 * 1000;

/**
 * Pedido do link de acesso (D-ACCESSREQ): a creator já cadastrada (sem senha) tentou se cadastrar de novo e tocou em
 * "Pedir meu link de acesso". Marca a conta (pelo e-mail ou pelo CPF digitados) e a Gestão de cada marca dela vê a
 * tarefa em Ações. Nada é revelado a quem pediu: a resposta é a mesma, ache ou não a conta.
 */
export async function requestPortalAccess(prisma: PrismaClient, values: Record<string, string | undefined>, now = new Date()): Promise<void> {
  const checked = validateSignup(values);
  if (!checked.ok) return;
  const { email, cpf } = checked.account;
  const accounts = await prisma.creatorAccount.findMany({
    where: { userId: null, OR: [{ email }, ...(cpf ? [{ cpf }] : [])] },
    select: { id: true, accessRequestedAt: true, creators: { select: { brandId: true } } },
  });
  for (const a of accounts) {
    if (a.accessRequestedAt && now.getTime() - a.accessRequestedAt.getTime() < ACCESS_REQUEST_EVERY) continue;
    await prisma.$transaction([
      prisma.creatorAccount.update({ where: { id: a.id }, data: { accessRequestedAt: now } }),
      prisma.auditLog.create({
        data: { brandId: a.creators[0]?.brandId ?? null, actorType: "SYSTEM", actorId: "signup:access-request", action: "creator.access_request", entity: "CreatorAccount", entityId: a.id },
      }),
    ]);
  }
}

/**
 * D-JOINBRAND (responsável, 2026-11-30): creator logada que abre o cadastro de outra marca. `member`: já é desta marca;
 * `join`: os dados da conta para o formulário já vir preenchido (ela confere e escolhe só o que é da marca nova).
 */
export type JoinPrefill = { status: "member" } | { status: "join"; otherBrands: string[]; values: Record<string, string> } | null;

export async function joinPrefill(prisma: PrismaClient, userId: string | null, brandSlug: string): Promise<JoinPrefill> {
  if (!userId) return null;
  const a = await prisma.creatorAccount.findUnique({
    where: { userId },
    select: {
      name: true, email: true, phone: true, cpf: true, cnpj: true, motherName: true, taxRegime: true, birthDate: true, instagram: true, tiktok: true, tiktokShop: true,
      youtube: true, kwai: true, niches: true, mediaKitUrl: true, addrZip: true, addrStreet: true, addrNumber: true, addrComplement: true, addrDistrict: true, addrCity: true, addrState: true,
      creators: { select: { receivesAsIndividual: true, brand: { select: { slug: true, name: true } } } },
    },
  });
  if (!a || a.creators.length === 0) return null;
  if (a.creators.some((c) => c.brand.slug === brandSlug)) return { status: "member" };
  const d = (s: string | null) => (s ?? "").replace(/\D/g, "");
  const cpf = d(a.cpf);
  const cnpj = d(a.cnpj);
  const zip = d(a.addrZip);
  const pj = a.creators.some((c) => !c.receivesAsIndividual) && cnpj.length === 14;
  const values: Record<string, string> = {
    fullName: a.name,
    cpf: cpf.length === 11 ? `${cpf.slice(0, 3)}.${cpf.slice(3, 6)}.${cpf.slice(6, 9)}-${cpf.slice(9)}` : (a.cpf ?? ""),
    payoutAs: pj ? PAYOUT_PJ : PAYOUT_PF,
    cnpj: cnpj.length === 14 ? `${cnpj.slice(0, 2)}.${cnpj.slice(2, 5)}.${cnpj.slice(5, 8)}/${cnpj.slice(8, 12)}-${cnpj.slice(12)}` : "",
    motherName: a.motherName ?? "",
    taxRegime: a.taxRegime ?? "",
    birthDate: a.birthDate ? a.birthDate.toISOString().slice(0, 10) : "",
    email: a.email,
    phone: a.phone ?? "",
    instagram: a.instagram ?? "",
    tiktok: a.tiktok ?? "",
    tiktokShop: a.tiktokShop === true ? "Sim" : a.tiktokShop === false ? "Não" : "",
    youtube: a.youtube ?? "",
    kwai: a.kwai ?? "",
    niches: a.niches.join("|"),
    mediaKitUrl: a.mediaKitUrl ?? "",
    addrZip: zip.length === 8 ? `${zip.slice(0, 5)}-${zip.slice(5)}` : "",
    addrStreet: a.addrStreet ?? "",
    addrNumber: a.addrNumber ?? "",
    addrComplement: a.addrComplement ?? "",
    addrDistrict: a.addrDistrict ?? "",
    addrCity: a.addrCity ?? "",
    addrState: a.addrState ?? "",
  };
  return { status: "join", otherBrands: [...new Set(a.creators.map((c) => c.brand.name))], values };
}

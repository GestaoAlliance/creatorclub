import { AddressForm, CompanyOwnerForm, PixForm } from "./data-forms";
import type { CreatorReturn } from "@/lib/reports/creator-return";
import { ArrowLeft, ClipboardCheck, FileSignature, Eye, History, Mail, MapPin, Percent, Receipt, Scale, Ticket, TrendingUp, UserRound, Sparkles, FileText, Play, KeyRound } from "lucide-react";
import { CopyButton } from "@/components/portal/copy-button";
import { InstagramIcon, TikTokIcon, WhatsAppIcon } from "@/components/ui/social-icons";
import { Tabs } from "@/components/ui/tabs";
import type { creatorNumbers, TimelineEvent, TimelineKind } from "@/lib/creators/timeline";
import Link from "next/link";
import { HelpTip } from "@/components/ui/tour";
import { InstagramLink, WhatsappLink } from "@/components/ui/contact-links";
import { Card, Kpi } from "@/components/ui/page";
import { ReleaseProgressBar, releaseWhat } from "@/components/ui/release-progress";
import { badge, ui } from "@/components/ui/styles";
import type { WithdrawBlock } from "@/lib/payouts/withdraw-blocks";
import { birthdayLabel, CREATOR_CATEGORY_LABEL, creatorFileNeeds, formatBRL, instagramUrl, isUgcOnly, whatsappChatUrl, type CreatorCategoryValue } from "@/domain";
import { viewAsAction } from "@/app/portal/actions";
import { LEDGER_LABEL, OPENING_TAB, statementTabLabel, type creatorStatement } from "@/lib/commission/statement";
import { STATUS_LABEL, type creatorProfile } from "@/lib/creators/profile";
import type { creatorTermsStatus } from "@/lib/terms/terms";
import type { creatorContractSignature } from "@/lib/contracts/sign";
import { CONTRACT_KIND_LABEL, formatCpf, type ContractKind } from "@/domain";
import { CategoriesForm, PricingEditor, AdjustForm, ChecklistForm, ContactForm, CouponCreateForm, InviteButton, NoteForm, RateChangeForm, RateFixForm, ReviewedButton, StatusForm, ArchiveForm, ReturnForm, LockForm, TerminationForm, type TerminationInfo, TagsEditor, ProfileForm } from "./forms";
import { AccessBox, NewAccessBox } from "@/components/staff/access-box";
import { PostForm, PostList } from "@/components/posts";
import type { PostWithSales } from "@/lib/posts/posts";
import { InstagramCard } from "./ig-card";
import { OriginLine } from "./origin-form";
import type { Origin } from "@/domain";
import { UgcVideosCard } from "./ugc-card";
import { ContractFileForm } from "./contract-file";
import { PeriodPicker } from "@/components/staff/period-picker";
import { SalesTable } from "@/app/admin/vendas/sales-table";
import { periodPhrase, pickPeriod, whyAvailable, whyHeld } from "@/domain";
import type { creatorPeriodSales } from "@/lib/sales/creator-period";
import { ShipmentHistoryCard } from "./shipment-history";
import type { ShipmentHistory } from "@/lib/creators/shipment-history";
import { CompareCard, FileHero, MonthlyCard, NeedsList, ProductsCard, ShipmentCard, type HeroTile } from "./file-parts";
import type { CreatorInsights } from "@/lib/creators/insights";
import { releaseNote } from "@/components/ui/release-progress";

const date = (d: Date | null) => (d ? d.toLocaleDateString("pt-BR", { timeZone: "America/Sao_Paulo" }) : "—");
const dmy = (day: string | null) => (day ? day.split("-").reverse().join("/") : "—");
const pct = (bps: number) => `${(bps / 100).toString().replace(".", ",")}%`;
const STATUS_BADGE = { ACTIVE: badge.green, INACTIVE: badge.amber, DEACTIVATED: badge.neutral } as const;

type Profile = Awaited<ReturnType<typeof creatorProfile>>;
type Statement = Awaited<ReturnType<typeof creatorStatement>>;
type Terms = Awaited<ReturnType<typeof creatorTermsStatus>>;
type ContractSig = Awaited<ReturnType<typeof creatorContractSignature>>;
type Numbers = Awaited<ReturnType<typeof creatorNumbers>>;
type FilePeriod = {
  key: string;
  today: string;
  sales: Awaited<ReturnType<typeof creatorPeriodSales>> | null;
  orders: { total: number; rows: Parameters<typeof SalesTable>[0]["rows"] } | null;
};

const when = (d: Date) => d.toLocaleString("pt-BR", { timeZone: "America/Sao_Paulo", dateStyle: "short", timeStyle: "short" });
const KIND_DOT: Record<TimelineKind, string> = {
  signup: "bg-sky-500", approval: "bg-emerald-500", invite: "bg-sky-500", contract: "bg-violet-500", coupon: "bg-brand", rate: "bg-brand",
  sale: "bg-emerald-500", release: "bg-emerald-500", shipment: "bg-amber-500", withdrawal: "bg-emerald-600", status: "bg-stone-400", note: "bg-stone-700 dark:bg-stone-300",
};

/** M0.2: linha do tempo da creator com as observações da equipe. */
function Timeline({ events, creatorId, canEdit }: { events: TimelineEvent[]; creatorId: string; canEdit: boolean }) {
  return (
    <Card title="Linha do tempo" icon={<History className="size-4" />}>
      {/* D-CREATORSIMPLE: a observação se escreve na coluna "O que falta" (uma caixa só). */}
      {events.length === 0 ? (
        <p className={ui.muted}>Nada registrado ainda.</p>
      ) : (
        <ol className="relative flex flex-col gap-3 border-l border-stone-200 pl-4 dark:border-white/10">
          {events.map((e, i) => (
            <li key={i} className="relative">
              <span className={`absolute -left-[1.3rem] top-1.5 size-2 rounded-full ${KIND_DOT[e.kind]}`} />
              <p className={`text-sm ${e.kind === "note" ? "whitespace-pre-line rounded-xl bg-stone-500/10 px-3 py-2" : "font-medium"}`}>{e.title}</p>
              <p className={ui.hint}>
                {when(e.at)}
                {e.detail && ` · ${e.kind === "note" ? `por ${e.detail}` : e.detail}`}
              </p>
            </li>
          ))}
        </ol>
      )}
    </Card>
  );
}

/**
 * D-CREATORSIMPLE: acesso ao portal num cartão só, no topo do Resumo, com a situação clara (já entrou / acesso criado
 * e ainda não entrou / convite enviado e não aberto / convite vencido / sem acesso). Principal: senha provisória
 * (D-ACCESSDIRECT, funciona na hora); o convite por link fica como opção.
 */
function AccessCard({ p, joinLinks = [] }: { p: Profile; joinLinks?: { name: string; url: string }[] }) {
  const now = Date.now();
  const inv = p.invites.find((i) => !i.revokedAt && !i.acceptedAt) ?? null;
  const open = inv && new Date(inv.expiresAt).getTime() > now;
  const state = p.userId
    ? p.lastSeenAt
      ? { tone: badge.green, text: `Já entra no portal · último acesso ${date(new Date(p.lastSeenAt))}` }
      : { tone: badge.amber, text: "Acesso criado, mas ela ainda não entrou" }
    : open
      ? { tone: badge.amber, text: `Convite enviado em ${date(inv!.createdAt)}: ainda não abriu (vale até ${date(inv!.expiresAt)})` }
      : inv
        ? { tone: badge.red, text: `Convite de ${date(inv.createdAt)} venceu sem ser aberto` }
        : { tone: badge.red, text: "Sem acesso: nunca entrou e não tem convite" };
  return (
    <div id="convite" className="scroll-mt-24">
      <Card title="Acesso ao portal" icon={<KeyRound className="size-4" />}>
        <p><span className={state.tone}>{state.text}</span></p>
        {p.userId ? (
          <AccessBox userId={p.userId} lastSeenAt={p.lastSeenAt} canReset={p.canEdit} name={p.contact.name} phone={p.contact.phone} loginEmail={p.loginEmail} />
        ) : p.canEdit ? (
          <>
            <NewAccessBox accountId={p.accountId} email={p.contact.email} emailOk={!p.contact.fakeEmail} name={p.contact.name} phone={p.contact.phone} />
            {!p.contact.fakeEmail && (
              <details>
                <summary className="cursor-pointer text-sm text-stone-500 hover:underline">Ou mandar convite por link (ela cria a própria senha)</summary>
                <div className="mt-2"><InviteButton creatorId={p.id} accountId={p.accountId} /></div>
              </details>
            )}
          </>
        ) : null}
        {/* D-JOINBRAND: ela entra com o login dela e o cadastro da outra marca abre já preenchido (o contrato sai na aprovação). */}
        {p.canEdit && joinLinks.length > 0 && (
          <details>
            <summary className="cursor-pointer text-sm text-stone-500 hover:underline">Convidar para outra marca</summary>
            <div className="mt-2 flex flex-col gap-2 text-sm">
              {!p.userId && <p className={ui.hint}>Primeiro ela precisa ter acesso ao portal (convite acima). Com o acesso, o link abaixo abre o cadastro da outra marca já preenchido.</p>}
              {joinLinks.map((l) => {
                const msg = `Oi, ${p.contact.name.trim().split(/\s+/)[0]}! Para divulgar também a ${l.name}, entre com o seu login do Creator Club por este link: ${l.url} Seus dados já vão preenchidos; é só escolher o seu cupom e enviar. Depois a equipe aprova e o contrato da ${l.name} chega para você assinar 💜`;
                const chat = whatsappChatUrl(p.contact.phone);
                return (
                  <div key={l.url} className="flex flex-col gap-1 rounded-2xl bg-white/50 p-3 dark:bg-white/5">
                    <span className="font-medium">{l.name}</span>
                    <span className="break-all text-xs text-stone-500">{l.url}</span>
                    {chat && <a href={`${chat}?text=${encodeURIComponent(msg)}`} target="_blank" rel="noreferrer" className={`${ui.link} text-xs`}>Mandar no WhatsApp dela</a>}
                  </div>
                );
              })}
            </div>
          </details>
        )}
      </Card>
    </div>
  );
}

/** Ficha da creator (E4.4) no visual do sistema (D-DESIGNALL). Só exibe; os dados vêm da página. */
export function CreatorProfileView({ p, st, terms, contract, requestId, numbers, timeline, linkBase, mes, ret = null, period = null, initialTab, tagSuggestions = [], posts = [], postCampaigns = [], today = "", ig = null, origin = null, insights = null, termination = null, returning = null, lock = null, shipHistory = null, withdrawBlock = null, joinLinks = [] }: { returning?: { blocker: string | null; pendingSince: Date | null } | null; lock?: { lockedSince: Date | null; blocker: string | null } | null; shipHistory?: ShipmentHistory | null; joinLinks?: { name: string; url: string }[]; withdrawBlock?: WithdrawBlock | null; termination?: TerminationInfo | null; insights?: CreatorInsights | null; origin?: { origin: Origin; hunters: { id: string; name: string }[] } | null; ig?: Parameters<typeof InstagramCard>[0]["ig"] | null; posts?: PostWithSales[]; postCampaigns?: { id: string; name: string }[]; today?: string; tagSuggestions?: string[]; mes?: string | undefined; ret?: CreatorReturn | null; period?: FilePeriod | null; initialTab?: string | undefined; p: Profile; st: Statement | null; terms: Terms; contract: ContractSig; requestId: string; numbers: Numbers | null; timeline: TimelineEvent[]; linkBase: string }) {
  // Só UGC (D-UGCPORTAL): sem comissão nem saque, então saldo, taxa, extrato, ajustes, termo e conferência somem.
  const ugcOnly = isUgcOnly(p.categories);
  const mainCoupon = p.coupons.find((x) => !x.until && x.kind === "CREATOR") ?? p.coupons.find((x) => !x.until) ?? null;
  // D-CREATORFILE: enquanto o Pagamento não aprova a abertura, o saldo aparece já sem o que foi pago antes (previsto).
  const opening = insights?.money?.opening ?? null;
  const openingPending = Boolean(opening && !opening.approved && !ugcOnly);
  const paidBefore = openingPending ? (opening?.paidCents ?? 0) : 0;
  const tiles: HeroTile[] = [];
  // D-PERIODPICK: o período escolhido (o mesmo das outras telas).
  const picked = period ? pickPeriod(period.key, period.today) : null;
  const phrase = picked ? periodPhrase(picked) : "nos últimos 30 dias";
  if (numbers && period?.sales && picked) {
    const s = period.sales;
    tiles.push({
      label: `Vendas · ${picked.label}`,
      value: formatBRL(s.salesCents),
      hint: `${s.orders} ${s.orders === 1 ? "pedido" : "pedidos"} · comissão ${formatBRL(s.commissionCents)}`,
      why: s.orders === 0
        ? `Nenhum pedido pago ${phrase}${mainCoupon ? ` com o cupom ${mainCoupon.code}` : ""}.`
        : `${s.orders} ${s.orders === 1 ? "pedido pago" : "pedidos pagos"} ${phrase}${mainCoupon ? ` com o cupom ${mainCoupon.code}` : ""}. A venda conta no dia em que o pagamento cai. Comissão dessas vendas: ${formatBRL(s.commissionCents)}.`,
    });
  } else if (numbers) {
    tiles.push({ label: "Vendas em 30 dias", value: formatBRL(numbers.last30.salesCents), hint: `${numbers.last30.orders} ${numbers.last30.orders === 1 ? "pedido" : "pedidos"} · ticket ${formatBRL(numbers.last30.ticketCents)}` });
  }
  if (numbers) {
    tiles.push({
      label: "Aguardando pagamento",
      value: formatBRL(numbers.pending.salesCents),
      hint: `${numbers.pending.orders} ${numbers.pending.orders === 1 ? "pedido" : "pedidos"}${numbers.pending.commissionCents !== null ? ` · ≈ ${formatBRL(numbers.pending.commissionCents)} de comissão` : ""}`,
      why: numbers.pending.orders === 0
        ? "Nenhum pedido com o cupom dela esperando o cliente pagar."
        : "Pedidos com o cupom dela que o cliente ainda não pagou. Quando o pagamento cai, entram em Vendas e viram comissão; se o pedido for cancelado, não contam.",
    });
  }
  if (st && !ugcOnly) {
    tiles.push({ label: "A liberar no dia 1", value: formatBRL(Math.max(0, st.balance.heldCents)), hint: releaseNote(st.release), why: whyHeld(st.why) });
    const avail = st.balance.availableCents - paidBefore;
    tiles.push({
      label: openingPending ? "Disponível (previsto)" : "Disponível para saque",
      value: formatBRL(avail),
      tone: avail < 0 ? "red" : openingPending ? "amber" : undefined,
      hint: openingPending ? "saque bloqueado até aprovar a abertura" : `saldo ${formatBRL(st.balance.totalCents)}`,
      why: whyAvailable({ ...st.why, pendingOpeningCents: paidBefore }),
    });
  } else if (numbers) tiles.push({ label: "Comissão estornada", value: formatBRL(numbers.reversedCents) });
  const needs = creatorFileNeeds({
    status: p.status,
    ugcOnly,
    hasLogin: p.hasLogin,
    fakeEmail: p.contact.fakeEmail,
    reviewed: p.reviewedAt !== null,
    ownerPending: p.coupons.some((c) => !c.until && !c.confirmed),
    ratePending: p.policies.some((x) => !x.until && !x.confirmed),
    contract: { status: p.contract.status, daysLeft: p.contract.daysLeft, end: p.contract.end },
    checklist: p.contract,
    opening: opening ? { approved: opening.approved, paidCents: opening.paidCents } : null,
    idleDays: p.idle?.idle ? p.idle.days : null,
    withdraw: withdrawBlock,
  });
  return (
    <>
      <Link href="/admin/creators" className={`${ui.link} inline-flex items-center gap-1 self-start text-sm`}>
        <ArrowLeft className="size-4" /> Creators
      </Link>
      {/* D-CREATORFILE: faixa da marca com quem é, redes, cupom com o link e os números principais. */}
      <FileHero
        id={p.id}
        name={p.contact.name}
        status={p.status}
        categories={p.categories}
        hasLogin={p.hasLogin}
        reviewed={p.reviewedAt !== null}
        birthDate={p.birthDate}
        place={p.place}
        niches={p.profile.niches}
        instagram={p.instagram}
        tiktok={p.tiktok}
        tiktokShop={Boolean(p.tiktokShop)}
        youtube={p.profile.youtube}
        kwai={p.profile.kwai}
        mediaKitUrl={p.profile.mediaKitUrl}
        phone={p.contact.phone}
        coupon={mainCoupon?.code ?? null}
        link={mainCoupon ? `${linkBase}${mainCoupon.code}` : null}
        canViewAs={p.canViewAs}
        canEditPhoto={p.canEdit}
        tiles={tiles}
        picker={period ? <PeriodPicker value={period.key} today={period.today} tone="brand" /> : undefined}
      />

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_300px] xl:items-start">
      <aside aria-label="O que falta" className="glass flex flex-col gap-4 rounded-3xl p-4 xl:sticky xl:top-4 xl:order-2">
        <h2 className={ui.h2}>O que falta</h2>
        <NeedsList needs={needs} />
        {origin && <OriginLine creatorId={p.id} origin={origin.origin} hunters={origin.hunters} canEdit={p.canEdit} />}
        <div className="flex flex-col gap-1.5">
          <span className="text-[11px] font-semibold uppercase tracking-wide text-stone-500">Tags</span>
          <TagsEditor creatorId={p.id} tags={p.tags} suggestions={tagSuggestions} canEdit={p.canEdit} />
        </div>
        {p.canEdit && (
          <div className="flex flex-col gap-1.5">
            <span className="text-[11px] font-semibold uppercase tracking-wide text-stone-500">Observação rápida</span>
            <NoteForm creatorId={p.id} />
          </div>
        )}
      </aside>
      <div className="min-w-0 xl:order-1">
      <Tabs
        initial={st?.month && mes ? "extrato" : initialTab}
        tabs={[
          {
            id: "resumo",
            label: "Resumo",
            content: (
              <>
      <AccessCard p={p} joinLinks={joinLinks} />
      {st && !ugcOnly && (
        <Card title="Saldo" icon={<Receipt className="size-4" />} help="fi-saldo">
          {openingPending && (
            <div className="flex flex-wrap items-start justify-between gap-3 rounded-2xl border border-amber-500/40 bg-amber-500/10 p-3.5 text-sm text-amber-950 dark:text-amber-100">
              <div className="flex flex-col gap-0.5">
                <p className="font-semibold">Abertura esperando o Pagamento</p>
                <p>
                  {paidBefore > 0 ? <>Já pago antes do Creator Club (comprovantes): <strong className="tabular-nums">{formatBRL(paidBefore)}</strong>. </> : "Nada informado como já pago. "}
                  Saque bloqueado até aprovar; os números abaixo já descontam o que foi pago.
                </p>
                {opening?.note && <p className="text-xs opacity-80">{opening.note}</p>}
              </div>
              <Link href="/admin/abertura" className={ui.btnSm}>Abrir a Abertura →</Link>
            </div>
          )}
          <div className="grid grid-cols-2 gap-4 2xl:grid-cols-4 [&_p.text-2xl]:whitespace-nowrap [&_p.text-2xl]:text-xl">
            <Kpi label={openingPending ? "Saldo previsto" : "Saldo"} value={formatBRL(st.balance.totalCents - paidBefore)} tone={st.balance.totalCents - paidBefore < 0 ? "red" : undefined} hint={openingPending && paidBefore > 0 ? `no extrato hoje ${formatBRL(st.balance.totalCents)} (sem o desconto ainda)` : undefined} />
            <Kpi label="A liberar" value={formatBRL(st.balance.heldCents)} />
            <Kpi label="Em saque" value={formatBRL(st.balance.reservedCents)} />
            <Kpi label={openingPending ? "Disponível (previsto)" : "Disponível"} value={formatBRL(st.balance.availableCents - paidBefore)} tone={st.balance.availableCents - paidBefore < 0 ? "red" : undefined} />
          </div>
          <ReleaseProgressBar r={st.release} />
          <p className={ui.hint}>
            {st.release.minCents === null
              ? "Contrato sem comissão (permuta)"
              : `Comissão liberada no fechamento do mês (dia 1) quando a ${releaseWhat(st.release)} chega a ${formatBRL(st.release.minCents)}`}
            {st.releasedThrough ? `; liberada até ${st.releasedThrough.slice(5)}/${st.releasedThrough.slice(0, 4)}` : "; nada liberado ainda"}. Venda conta no mês do pagamento.
          </p>
        </Card>
      )}
                <div className="grid gap-6">
                  <div className="flex min-w-0 flex-col gap-6">
          {p.ugcCycle && <UgcVideosCard creatorId={p.id} status={p.status} canEdit={p.canEdit} cycle={p.ugcCycle} videos={p.ugcVideos} legacy={p.ugc} />}
          <Card title="Cupom, comissão e desconto" icon={<Ticket className="size-4" />} help="fi-cupons">
            {p.coupons.length === 0 && <p className={ui.muted}>Nenhum.</p>}
            <ul className={ui.list}>
              {p.coupons.map((c, i) => (
                <li key={i} className="flex flex-wrap items-center justify-between gap-2 py-2.5 first:pt-0">
                  <span className="flex min-w-0 max-w-full flex-col gap-1">
                    <span>
                    <span className="font-mono font-semibold">{c.code}</span>
                    <span className={`${ui.hint} ml-2`}>desde {date(c.since)}{c.until && ` até ${date(c.until)}`}</span>
                    </span>
                    {/* M0.2: o link que ela divulga (rastreado, D-LINK), pronto para copiar. */}
                    {!c.until && c.kind === "CREATOR" && (
                      <span className="flex min-w-0 items-center gap-2">
                        <span className="min-w-0 truncate font-mono text-xs text-stone-500">{linkBase}{c.code}</span>
                        <CopyButton value={`${linkBase}${c.code}`} label="Copiar link" />
                      </span>
                    )}
                  </span>
                  <span className="flex gap-1.5">
                    {!c.until && c.discountBps !== null && <span className={badge.sky}>{pct(c.discountBps)} de desconto</span>}
                    <span className={badge.neutral}>{c.kind ?? "sem tipo"}</span>
                    <span className={c.confirmed ? badge.green : badge.amber}>{c.confirmed ? "dona confirmada" : "dona a confirmar"}</span>
                  </span>
                </li>
              ))}
            </ul>
            {/* D-RATEDISCOUNT: comissão e desconto do cupom, editáveis aqui. */}
            <div className={`${ui.inset} flex flex-col gap-2`}>
              {(() => {
          const c = p.coupons.find((x) => !x.until && x.kind === "CREATOR");
          const rate = p.policies.find((x) => !x.until) ?? null;
          const locked = !rate ? null : !rate.confirmed ? "Confirme a taxa atual na conferência antes de mudar." : null;
          return ugcOnly && !c ? null : (
            <PricingEditor creatorId={p.id} rateBps={rate?.rateBps ?? null} discountBps={c?.discountBps ?? null} coupon={c?.code ?? null} canEdit={p.canEdit && p.status !== "DEACTIVATED"} rateLocked={locked} />
          );
        })()}
            </div>
            {p.canEdit && p.status !== "DEACTIVATED" && (p.coupons.some((x) => !x.until && x.kind === "CREATOR") ? (
              <details>
                <summary className="cursor-pointer text-sm text-stone-500 hover:underline">Criar outro cupom</summary>
                <div className="mt-2"><CouponCreateForm creatorId={p.id} /></div>
              </details>
            ) : (
              <CouponCreateForm creatorId={p.id} />
            ))}
            <Link href="/admin/cupons" className={`${ui.link} text-sm`}>Abrir a conferência de cupons</Link>
          </Card>
                  </div>
                </div>
              </>
            ),
          },
          ...(period?.orders && picked ? [{ id: "vendas", label: "Vendas", content: (
            <>
      {ret && !ugcOnly && (
        <Card title={`Retorno ${phrase}`} icon={<TrendingUp className="size-4" />} help="fi-retorno">
          <div className="grid grid-cols-2 gap-4 2xl:grid-cols-4 [&_p.text-2xl]:whitespace-nowrap [&_p.text-2xl]:text-xl">
            <Kpi label="Receita" value={formatBRL(ret.revenueCents)} hint={`${ret.orders} pedidos`} />
            <Kpi label="Custos" value={formatBRL(ret.cogsCents + ret.commissionCents + ret.kitsCents + ret.freightCents)} hint={`produtos ${formatBRL(ret.cogsCents)} · comissão ${formatBRL(ret.commissionCents)} · kits e frete ${formatBRL(ret.kitsCents + ret.freightCents)}`} />
            <Kpi label="Lucro que deixa" value={formatBRL(ret.profitCents)} tone={ret.profitCents < 0 ? "red" : undefined} hint={ret.unitsWithoutCost ? `${ret.unitsWithoutCost} un. sem custo na Shopify` : undefined} />
            <Kpi
              label="Clientes"
              value={ret.customers.unknown < ret.orders ? `${ret.customers.new} novas` : "—"}
              hint={ret.customers.unknown < ret.orders ? `${ret.customers.returning} recorrentes${ret.customers.unknown ? ` · ${ret.customers.unknown} sem dado` : ""}` : "precisa de read_customers no app"}
            />
          </div>
        </Card>
      )}
      {insights?.money && <MonthlyCard months={insights.money.months} minCents={st && st.release.basis !== "COMMISSION" ? st.release.minCents : null} />}
      {insights?.money && <CompareCard c={insights.money.compare} label={phrase} />}
      {insights?.money && <ProductsCard products={insights.money.products} label={phrase} />}
            <Card title={`Vendas ${phrase}`} icon={<TrendingUp className="size-4" />}>
              {period.sales && (
                <p className="text-sm text-stone-600 dark:text-stone-300">
                  <strong className="tabular-nums">{formatBRL(period.sales.salesCents)}</strong> em {period.sales.orders} {period.sales.orders === 1 ? "pedido pago" : "pedidos pagos"} · comissão <strong className="tabular-nums">{formatBRL(period.sales.commissionCents)}</strong> · ticket {formatBRL(period.sales.ticketCents)}
                </p>
              )}
              {period.orders.rows.length === 0 ? (
                <p className={ui.muted}>Nenhum pedido dela {phrase}.</p>
              ) : (
                <div className="-mx-4 md:-mx-5"><SalesTable rows={period.orders.rows} /></div>
              )}
              <p className={ui.hint}>
                {period.orders.total > period.orders.rows.length ? `Mostrando os ${period.orders.rows.length} mais recentes de ${period.orders.total}. ` : ""}
                Os pedidos feitos no período (pagos, aguardando, estornados e cancelados); o total em cima conta só os pagos, pela data do pagamento.{" "}
                <Link href={`/admin/vendas/pedidos?creator=${p.id}${period.key ? `&p=${encodeURIComponent(period.key)}` : ""}#lista`} className={ui.link}>Abrir em Vendas</Link>
              </p>
            </Card>
            </>
          ) }] : []),
          ...(st && !ugcOnly ? [{ id: "extrato", label: "Extrato", content: <>
          {st && !ugcOnly && (
            <Card title="Extrato" icon={<Receipt className="size-4" />} help="fi-extrato">
              {st.months.length > 0 && (
                <nav aria-label="Mês" className="flex flex-wrap gap-2">
                  {st.months.map((m) => (
                    <Link prefetch={false} key={m.month} href={`/admin/creators/${p.id}?mes=${m.month}`} className={m.month === st.month ? ui.pillOn : ui.pill}>
                      {statementTabLabel(m.month)} · {formatBRL(m.totalCents)}
                    </Link>
                  ))}
                </nav>
              )}
              {st.month === OPENING_TAB && (
                <p className={ui.hint}>
                  O que ela recebeu antes do Creator Club, descontado do saldo uma vez só. Fica separado dos meses para cada
                  mês mostrar só as comissões e os saques dele.
                </p>
              )}
              {st.lines.length === 0 ? (
                <p className={ui.muted}>Nenhum lançamento.</p>
              ) : (
                <ul className={ui.list}>
                  {st.lines.map((l) => (
                    <li key={l.id} className="flex items-start justify-between gap-3 py-3 first:pt-0">
                      <div className="min-w-0">
                        <p className="text-sm font-medium">
                          {LEDGER_LABEL[l.type]}
                          {l.orderName && <span className="font-normal text-stone-500"> · pedido {l.orderName}</span>}
                        </p>
                        <p className={ui.hint}>
                          {date(l.orderPaidAt ?? l.createdAt)}
                          {l.baseCents !== null && l.rateBps !== null && ` · ${pct(l.rateBps)} de ${formatBRL(l.baseCents)}`}
                          {l.held && " · a liberar"}
                          {l.note && ` · ${l.note}`}
                        </p>
                      </div>
                      <span className={`shrink-0 text-sm font-semibold tabular-nums ${l.amountCents < 0 ? "text-red-700 dark:text-red-400" : ""}`}>
                        {formatBRL(l.amountCents)}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </Card>
          )}
          </> }] : []),
          {
            id: "contrato",
            label: "Contrato",
            content: (
              <div className="grid gap-6 2xl:grid-cols-2 2xl:items-start">
                <div className="flex min-w-0 flex-col gap-6">
          <Card title="Contrato e checklist" icon={<FileSignature className="size-4" />} help="fi-contrato">
            {p.contract.status === "EXPIRED" && <p className="text-sm font-medium text-red-700 dark:text-red-400">Contrato vencido em {dmy(p.contract.end)}: renovar ou encerrar.</p>}
            {p.contract.status === "EXPIRING" && (
              <p className="text-sm font-medium text-amber-700 dark:text-amber-300">
                Contrato vence em {p.contract.daysLeft} {p.contract.daysLeft === 1 ? "dia" : "dias"} ({dmy(p.contract.end)}).
              </p>
            )}
            {p.idle && (
              <p className={p.idle.idle ? "text-sm font-medium text-amber-700 dark:text-amber-300" : ui.muted}>
                {p.idle.lastSaleDay ? `Última venda em ${dmy(p.idle.lastSaleDay)}` : "Ainda não vendeu"}
                {(p.idle.lastSaleDay === null || p.idle.days > 0) && ` · ${p.idle.days} ${p.idle.days === 1 ? "dia" : "dias"} sem vender`}
                {p.idle.idle && ": falar com a creator."}
              </p>
            )}
            {p.canEdit ? (
              <ChecklistForm creatorId={p.id} c={p.contract} templates={p.contractTemplates} noPayout={ugcOnly} />
            ) : (
              <p className="text-sm">
                {p.contractTemplates.find((t) => t.id === p.contract.templateId)?.name ?? "Modelo padrão da marca"} ·{" "}
                {p.contract.start ? `${dmy(p.contract.start)} a ${dmy(p.contract.end)}` : "sem datas de contrato"}
                {!ugcOnly && (p.contract.receivesAsIndividual ? " · Creator CPF (saque com recibo)" : " · Creator CNPJ (saque com nota)")}
                {p.contract.welcomeVideos > 0 && ` · Envio inicial: 2 produtos + ${p.contract.welcomeVideos} vídeos combinados`}
              </p>
            )}
            {p.notes && <p className={ui.hint}>Obs.: {p.notes}</p>}
          </Card>
                </div>
                <div className="flex min-w-0 flex-col gap-6">
          {/* D-CONTRACTFILE: PDF do contrato assinado, anexado pela equipe; a creator vê no portal. */}
          <Card title="Contrato assinado (PDF)" icon={<FileText className="size-4" />}>
            {p.contractFile ? (
              <p className="text-sm">
                Anexado em {date(p.contractFile.createdAt)} ·{" "}
                <a href={`/admin/creators/${p.id}/contrato-pdf`} target="_blank" rel="noopener noreferrer" className={ui.link}>Abrir o PDF</a>
              </p>
            ) : (
              <p className={ui.hint}>Nenhum contrato anexado. Anexe o PDF assinado: ela vê e baixa no portal. Se ela ainda esperava assinar, anexar já libera a plataforma (cupom e mensagem).</p>
            )}
            {p.canEdit && <ContractFileForm creatorId={p.id} has={!!p.contractFile} />}
          </Card>
          {(contract.required || contract.signature) && (
            <Card title="Contrato no portal" icon={<FileSignature className="size-4" />}>
              {contract.signature ? (
                <>
                  <p className={ui.ok}>
                    Assinou o contrato {CONTRACT_KIND_LABEL[contract.signature.kind as ContractKind] ?? contract.signature.kind} (versão {contract.signature.version}) em {date(contract.signature.at)}.
                  </p>
                  <p className={ui.hint}>Registro: {contract.signature.name} · CPF {contract.signature.cpf}{contract.signature.ip ? ` · IP ${contract.signature.ip}` : ""}</p>
                  {p.fiscal && <Link prefetch={false} href={`/admin/creators/${p.id}/contrato`} className={`${ui.link} text-sm`}>Ler o contrato assinado</Link>}
                </>
              ) : (
                <p className="text-sm text-amber-700 dark:text-amber-300">
                  Ainda não assinou. O portal pede a assinatura no primeiro acesso{p.contract.templateId ? "" : " (escolha a versão do contrato em \"Contrato e checklist\")"}.
                </p>
              )}
            </Card>
          )}
          {terms.currentVersion !== null && !ugcOnly && (
            <Card title="Termo de aceite" icon={<FileSignature className="size-4" />}>
              {terms.last?.version === terms.currentVersion ? (
                <p className={ui.ok}>Aceitou a versão {terms.last.version} em {date(terms.last.at)}.</p>
              ) : (
                <p className="text-sm text-amber-700 dark:text-amber-300">
                  Ainda não aceitou a versão {terms.currentVersion}{terms.last ? ` (aceitou a ${terms.last.version} em ${date(terms.last.at)})` : ""}. O portal pede o aceite no próximo acesso.
                </p>
              )}
              {terms.last && <p className={ui.hint}>Registro: {terms.last.name} · CPF {terms.last.cpf}{terms.last.ip ? ` · IP ${terms.last.ip}` : ""}</p>}
            </Card>
          )}
                </div>
              </div>
            ),
          },
          {
            id: "cadastro",
            label: "Cadastro",
            content: (
              <div className="grid gap-6 2xl:grid-cols-2 2xl:items-start">
                <div className="flex min-w-0 flex-col gap-6">
          <Card title="Contato" icon={<UserRound className="size-4" />}>
            {p.canEdit ? (
              <ContactForm creatorId={p.id} name={p.contact.name} email={p.contact.email} phone={p.contact.phone} fakeEmail={p.contact.fakeEmail} instagram={p.instagram} tiktok={p.tiktok} birthDate={p.birthDate} />
            ) : (
              <p className="text-sm">{p.contact.fakeEmail ? "e-mail a confirmar" : p.contact.email} · {p.contact.phone ?? "sem telefone"}</p>
            )}
            {(p.instagram || p.contact.phone) && (
              <div className="flex flex-wrap gap-x-5 gap-y-1.5 text-sm">
                {p.instagram && <InstagramLink handle={p.instagram} />}
                {p.contact.phone && <WhatsappLink phone={p.contact.phone} />}
              </div>
            )}
            {p.fiscal && (
              <div className={`${ui.inset} grid gap-1 text-sm`}>
                <p><span className="text-stone-500">CPF</span> {p.fiscal.cpf ?? "—"}</p>
                <p><span className="text-stone-500">CNPJ</span> {p.fiscal.cnpj ?? "—"}</p>
                {/* D-COMPANYOWNER: CNPJ de outra pessoa, que assina o contrato junto. */}
                {p.fiscal.companyOwner && (
                  <p><span className="text-stone-500">Dona do CNPJ</span> {p.fiscal.companyOwner.name} · CPF {formatCpf(p.fiscal.companyOwner.cpf)} · {p.fiscal.companyOwner.email} <span className="text-xs text-stone-500">(assina o contrato junto)</span></p>
                )}
                {p.canEditCompanyOwner && !p.contract.receivesAsIndividual && <CompanyOwnerForm creatorId={p.id} current={p.fiscal.companyOwner} />}
                <p className="flex flex-wrap items-center gap-x-2">
                  <span className="text-stone-500">Pix</span> {p.fiscal.pixKey ?? "—"}
                  {p.fiscal.pixKeyChangedAt && <span className="text-xs text-stone-500">(trocada em {date(p.fiscal.pixKeyChangedAt)})</span>}
                </p>
                {p.canEditPix && <PixForm creatorId={p.id} current={p.fiscal.pixKey} />}
                {/* D-ALELOCARD: dados do cartão Alelo (pessoa física). */}
                <p><span className="text-stone-500">Nome da mãe</span> {p.fiscal.motherName ?? "—"}</p>
                {p.fiscal.aleloCardRequestedAt && <p><span className="text-stone-500">Cartão Alelo</span> pedido em {date(p.fiscal.aleloCardRequestedAt)}</p>}
              </div>
            )}
            {p.address && (
              <div className={`${ui.inset} grid gap-1 text-sm`}>
                <p className="flex items-center gap-2">
                  <MapPin className="size-3.5 text-stone-500" />
                  <span className="text-stone-500">Endereço de entrega</span>
                  {p.address.lines.length > 0 && !p.address.confirmed && <span className={badge.amber}>a confirmar pela creator</span>}
                </p>
                {p.address.lines.length ? p.address.lines.map((l) => <p key={l}>{l}</p>) : <p className="text-stone-500">Nenhum endereço no sistema.</p>}
                {p.addressFull && <AddressForm creatorId={p.id} address={p.addressFull} />}
              </div>
            )}
          </Card>
          {/* D-CREATORSIMPLE: o acesso ao portal está no topo do Resumo. */}
          {insights && <ShipmentCard s={insights.shipment} count={insights.shipments} />}
          {/* M4.3 (D-PROFILEFIELDS): perfil opcional. */}
          <Card title="Perfil" icon={<Sparkles className="size-4" />}>
            {p.canEdit ? (
              <ProfileForm creatorId={p.id} p={p.profile} />
            ) : (
              <div className="grid gap-1 text-sm">
                <p><span className="text-stone-500">Nicho</span> {p.profile.niches.join(", ") || "—"}</p>
              </div>
            )}
          </Card>
                </div>
                <div className="flex min-w-0 flex-col gap-6">
          {p.canEdit && (
            <Card title="Situação">
              {!p.archivedAt && <StatusForm creatorId={p.id} status={p.status} labels={STATUS_LABEL} />}
              {!p.archivedAt && <CategoriesForm creatorId={p.id} categories={p.categories} />}
              {!p.archivedAt && (termination || p.status !== "DEACTIVATED") && <TerminationForm creatorId={p.id} today={today} t={termination} />}
              {lock && (lock.lockedSince || !lock.blocker) && <LockForm creatorId={p.id} lockedSince={lock.lockedSince} />}
              {returning && (returning.pendingSince || !returning.blocker) && <ReturnForm creatorId={p.id} pendingSince={returning.pendingSince} />}
              <ArchiveForm creatorId={p.id} archived={p.archivedAt !== null} />
            </Card>
          )}
          {!ugcOnly && (
            <Card title="Taxa de comissão" icon={<Percent className="size-4" />} help="fi-taxa">
              {p.policies.length === 0 && <p className={ui.muted}>Nenhuma taxa definida.</p>}
              <ul className={ui.list}>
                {p.policies.map((t, i) => (
                  <li key={i} className="flex flex-wrap items-center justify-between gap-2 py-2.5 first:pt-0">
                    <span>
                      <span className="text-lg font-semibold">{pct(t.rateBps)}</span>
                      <span className={`${ui.hint} ml-2`}>desde {date(t.since)}{t.until && ` até ${date(t.until)}`}</span>
                    </span>
                    <span className={t.confirmed ? badge.green : badge.amber}>{t.confirmed ? "confirmada" : "a confirmar"}</span>
                  </li>
                ))}
              </ul>
              {p.canEdit && p.policies[0]?.confirmed && !p.policies[0].until && (
                <>
                  <p className={ui.hint}>Mudar a taxa vale só para pedidos pagos depois da mudança; o passado não muda.</p>
                  <RateChangeForm creatorId={p.id} />
                </>
              )}
              {/* D-FIRSTRATE: sem taxa vigente, a equipe define a primeira aqui. */}
              {p.canEdit && p.status !== "DEACTIVATED" && !p.policies.some((t) => !t.until) && (
                <>
                  <p className={ui.hint}>Vale para pedidos pagos a partir de agora. Depois dá para criar o cupom.</p>
                  <RateChangeForm creatorId={p.id} first />
                </>
              )}
              {p.canAdjust && !p.withdrawalsUnlocked && p.policies.length === 1 && (
                <div className={`${ui.inset} flex flex-col gap-2`}>
                  <p className={ui.hint}>
                    Taxa errada desde o começo (veio do app antigo)? Corrija para todos os pedidos: a diferença entra no extrato como
                    estorno ou comissão. Só enquanto o saque está travado.
                  </p>
                  <RateFixForm creatorId={p.id} />
                </div>
              )}
            </Card>
          )}
          {p.adjustments && !ugcOnly && (
            <Card title="Ajustes manuais" icon={<Scale className="size-4" />} help="fi-ajustes">
              {p.adjustments.length === 0 && <p className={ui.muted}>Nenhum.</p>}
              <ul className={ui.list}>
                {p.adjustments.map((a, i) => (
                  <li key={i} className="flex justify-between gap-3 py-2.5 text-sm first:pt-0">
                    <span>{date(a.at)} · {a.reason}</span>
                    <span className="font-semibold tabular-nums">{formatBRL(a.amountCents)}</span>
                  </li>
                ))}
              </ul>
              {p.canAdjust && (
                <>
                  <p className={ui.hint}>Só super admin. Cada ajuste é uma linha nova no extrato; para corrigir, lance outro.</p>
                  <AdjustForm creatorId={p.id} requestId={requestId} />
                </>
              )}
            </Card>
          )}
                </div>
              </div>
            ),
          },
          // M4.6 (D-POSTS): posts dela, vendas depois de cada um; a Gestão registra em nome dela.
          {
            id: "conteudo",
            label: "Conteúdo",
            badge: posts.length,
            content: (
              <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr] lg:items-start">
                {ig && <div className="lg:col-span-2"><InstagramCard ig={ig} /></div>}
                <Card title="Posts">
                  <PostList posts={posts} canRemove={p.canEdit} />
                </Card>
                {p.canEdit && (
                  <Card title="Registrar post">
                    <PostForm creatorId={p.id} today={today} campaigns={postCampaigns} />
                  </Card>
                )}
              </div>
            ),
          },
          ...(shipHistory ? [{ id: "envios", label: "Envios", badge: shipHistory.shipments.length, content: <ShipmentHistoryCard h={shipHistory} /> }] : []),
          { id: "historico", label: "Linha do tempo", badge: timeline.length, content: <Timeline events={timeline} creatorId={p.id} canEdit={p.canEdit} /> },
        ]}
      />
      </div>
      </div>
    </>
  );
}

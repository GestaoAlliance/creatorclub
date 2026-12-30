import { kitNoun, type KitTier } from "./kit";
import { formatBRL } from "./money";

/**
 * Contrato assinado no portal (D-SIGNCONTRACT). O texto de cada tipo (influencer, prescritor, UGC) tem campos entre
 * chaves duplas que o sistema preenche com os dados da creator e da versão do contrato dela. A creator assina o texto
 * já preenchido; esse texto é guardado exatamente como foi assinado.
 */

export const CONTRACT_KINDS = ["INFLUENCER", "PRESCRITOR", "UGC"] as const;
export type ContractKind = (typeof CONTRACT_KINDS)[number];
export const CONTRACT_KIND_LABEL: Record<ContractKind, string> = { INFLUENCER: "Influencer", PRESCRITOR: "Prescritor", UGC: "UGC (permuta)" };

/**
 * D-CONTRACTFLOW: textos de contrato publicados em Contratos. Além do texto de cada tipo, a Influencer tem 2 modelos
 * pelo que ela escolheu no cadastro: pessoa física (CPF) ou empresa (CNPJ). D-WELCOMECHOICE (Revita, 2026-10-30): e
 * mais 4, quando o contrato muda com o envio inicial (1 produto ou 2 produtos + 3 vídeos).
 */
export const CONTRACT_TEXT_KINDS = [
  ...CONTRACT_KINDS,
  "INFLUENCER_PF",
  "INFLUENCER_PJ",
  "INFLUENCER_PF_1",
  "INFLUENCER_PF_2",
  "INFLUENCER_PJ_1",
  "INFLUENCER_PJ_2",
  // D-COMPANYOWNER: o CNPJ é de outra pessoa (ex.: a empresa da esposa), que assina junto com a creator.
  "INFLUENCER_PJ_TERCEIRO",
  // D-DISTRATO: termo de distrato no encerramento da parceria (pessoa física, empresa, ou um só para as duas).
  "DISTRATO_PF",
  "DISTRATO_PJ",
  "DISTRATO",
] as const;
export type ContractTextKind = (typeof CONTRACT_TEXT_KINDS)[number];
export const CONTRACT_TEXT_LABEL: Record<ContractTextKind, string> = {
  ...CONTRACT_KIND_LABEL,
  INFLUENCER_PF: "Influencer · pessoa física (CPF)",
  INFLUENCER_PJ: "Influencer · empresa (CNPJ)",
  INFLUENCER_PF_1: "Influencer · CPF · 1 produto",
  INFLUENCER_PF_2: "Influencer · CPF · 2 produtos + 3 vídeos",
  INFLUENCER_PJ_1: "Influencer · CNPJ · 1 produto",
  INFLUENCER_PJ_2: "Influencer · CNPJ · 2 produtos + 3 vídeos",
  INFLUENCER_PJ_TERCEIRO: "Influencer · CNPJ de outra pessoa (2 assinaturas)",
  DISTRATO_PF: "Distrato · pessoa física (CPF)",
  DISTRATO_PJ: "Distrato · empresa (CNPJ)",
  DISTRATO: "Distrato · CPF e CNPJ",
};
export const isDistratoKind = (k: string) => k.startsWith("DISTRATO");

/** D-DISTRATO: texto do distrato pelo jeito que ela recebe (vale o primeiro publicado). */
export function distratoTextKinds(receivesAsIndividual: boolean): ContractTextKind[] {
  return [receivesAsIndividual ? "DISTRATO_PF" : "DISTRATO_PJ", "DISTRATO"];
}
export const isContractTextKind = (k: string): k is ContractTextKind => (CONTRACT_TEXT_KINDS as readonly string[]).includes(k);

/**
 * Textos que servem para o envio pelo Autentique, do mais específico ao mais geral (vale o primeiro publicado): a
 * Influencer usa o modelo do envio inicial (se a marca publicou), senão o de pessoa física/empresa, senão o do tipo.
 */
export function contractTextKinds(category: ContractKind, receivesAsIndividual: boolean, withVideos = false, companyOfOther = false): ContractTextKind[] {
  if (category !== "INFLUENCER") return [category];
  // D-COMPANYOWNER: só o texto próprio serve (o de empresa comum diria que a creator é a dona da empresa).
  if (companyOfOther && !receivesAsIndividual) return ["INFLUENCER_PJ_TERCEIRO"];
  const who = receivesAsIndividual ? "PF" : "PJ";
  return [`INFLUENCER_${who}_${withVideos ? 2 : 1}`, `INFLUENCER_${who}`, "INFLUENCER"] as ContractTextKind[];
}

/** O modelo preferido (o primeiro da lista acima). */
export function contractTextKind(category: ContractKind, receivesAsIndividual: boolean, withVideos = false): ContractTextKind {
  return contractTextKinds(category, receivesAsIndividual, withVideos)[0]!;
}

/** Campos que o texto pode usar. */
export const CONTRACT_FIELDS = {
  CONTRATADA: "qualificação: nome, CPF e endereço (ou empresa, CNPJ e representante)",
  NOME: "nome completo",
  CPF: "CPF",
  ENDERECO: "endereço completo",
  RAZAO_SOCIAL: "razão social da empresa (ou o nome, sem empresa)",
  CNPJ: "CNPJ da empresa",
  CUPOM: "código do cupom",
  DESCONTO: "desconto do cupom (ex.: 5%)",
  COMISSAO: "comissão (ex.: 15%)",
  COMISSAO_EXTENSO: "comissão com extenso (ex.: 10% (dez por cento))",
  MINIMO: "mínimo de vendas para liberar a comissão",
  KIT: "faixas do kit mensal, uma por linha",
  MESES: "prazo do contrato (ex.: 6 (seis) meses)",
  VIDEOS: "meta de vídeos da UGC no período",
  DATA: "data da assinatura (ex.: 10 de outubro de 2026)",
  INSTAGRAM: "perfil do Instagram (ex.: @maria)",
  EMAIL: "e-mail da creator",
  INICIO: "início do contrato (distrato)",
  ENCERRAMENTO: "data de encerramento da parceria (distrato)",
  REPRESENTANTE: "dona do CNPJ quando a empresa é de outra pessoa (nome completo)",
  REPRESENTANTE_CPF: "CPF da dona do CNPJ quando a empresa é de outra pessoa",
} as const;
export type ContractField = keyof typeof CONTRACT_FIELDS;

export type ContractData = {
  fullName: string;
  cpf: string;
  address: string;
  cnpj: string | null;
  companyName: string | null;
  coupon: string | null;
  discountBps: number | null;
  rateBps: number | null;
  releaseMinCents: number | null;
  kitTiers: readonly KitTier[];
  /** Marca do contrato: o kit é de suplementos (Botanika, VermeFree) ou de produtos (Revita Derma). */
  brandSlug?: string;
  months: number;
  videoGoal: number;
  signedAt: Date;
  /** Perfil do Instagram, sem o @ (contratos da Botanika de 2026-11-17: "titular do perfil"). */
  instagram?: string | null;
  /** D-DISTRATO: e-mail, início do contrato e data de encerramento (dias "AAAA-MM-DD"). */
  email?: string | null;
  contractStartDay?: string | null;
  endDay?: string | null;
  /** D-COMPANYOWNER: dona do CNPJ quando a empresa é de outra pessoa. */
  companyOwnerName?: string | null;
  companyOwnerCpf?: string | null;
};

const WORDS = ["zero", "um", "dois", "três", "quatro", "cinco", "seis", "sete", "oito", "nove", "dez", "onze", "doze"];
const spelled = (n: number) => (WORDS[n] ? `${String(n).padStart(2, "0")} (${WORDS[n]})` : String(n));
const pct = (bps: number) => `${(bps / 100).toLocaleString("pt-BR", { minimumFractionDigits: 0, maximumFractionDigits: 2 })}%`;
const UNITS = ["zero", "um", "dois", "três", "quatro", "cinco", "seis", "sete", "oito", "nove", "dez", "onze", "doze", "treze", "quatorze", "quinze", "dezesseis", "dezessete", "dezoito", "dezenove"];
const TENS = ["", "", "vinte", "trinta", "quarenta", "cinquenta", "sessenta", "setenta", "oitenta", "noventa"];
/** Porcentagem inteira por extenso (0 a 100); fora disso, sem extenso. */
function percentWords(n: number): string | null {
  if (!Number.isInteger(n) || n < 0 || n > 100) return null;
  if (n === 100) return "cem";
  if (n < 20) return UNITS[n]!;
  return n % 10 === 0 ? TENS[n / 10]! : `${TENS[Math.floor(n / 10)]} e ${UNITS[n % 10]}`;
}
/** D-NEWRATE10: "10% (dez por cento)", com a taxa da ficha. */
export function pctSpelled(bps: number): string {
  const words = percentWords(bps / 100);
  return words ? `${pct(bps)} (${words} por cento)` : pct(bps);
}
const money = (cents: number) => formatBRL(cents).replace(/ /g, " ");
export const formatCpf = (d: string) => d.replace(/^(\d{3})(\d{3})(\d{3})(\d{2})$/, "$1.$2.$3-$4");
export const formatCnpj = (d: string) => d.replace(/^(\d{2})(\d{3})(\d{3})(\d{4})(\d{2})$/, "$1.$2.$3/$4-$5");

/** Data por extenso no fuso de São Paulo. */
export function longDate(d: Date): string {
  return d.toLocaleDateString("pt-BR", { timeZone: "America/Sao_Paulo", day: "numeric", month: "long", year: "numeric" });
}

/** Dia "AAAA-MM-DD" por extenso, sem fuso (ex.: 30 de novembro de 2026). */
export function longDay(day: string): string {
  return new Date(`${day}T12:00:00Z`).toLocaleDateString("pt-BR", { timeZone: "UTC", day: "numeric", month: "long", year: "numeric" });
}

/** Faixas do kit em linhas legíveis (D-KIT: vendas do mês; vale a faixa mais alta alcançada). */
export function kitText(tiers: readonly KitTier[], brandSlug = "botanika"): string {
  const sorted = [...tiers].sort((a, b) => a.fromCents - b.fromCents);
  if (sorted.length === 0) return "Esta versão do contrato não tem kit mensal.";
  const lines = [`Vendas do mês abaixo de ${money(sorted[0]!.fromCents)}: sem novo kit;`];
  sorted.forEach((t, i) => {
    const next = sorted[i + 1];
    const range = t.toCents != null
      ? `de ${money(t.fromCents)} até ${money(t.toCents)}`
      : next ? `de ${money(t.fromCents)} a ${money(next.fromCents - 1)}` : `a partir de ${money(t.fromCents)}`;
    lines.push(`Vendas do mês ${range}: ${spelled(t.products)} ${kitNoun(brandSlug, t.products)}${next ? ";" : "."}`);
  });
  return lines.join("\n");
}

function values(d: ContractData): Record<ContractField, string> {
  const cpf = formatCpf(d.cpf);
  const contratada = d.cnpj
    ? `${d.companyName || d.fullName}, inscrita no CNPJ sob o nº ${formatCnpj(d.cnpj)}, com endereço em ${d.address}, neste ato representada por ${d.fullName}, inscrita no CPF sob o nº ${cpf}`
    : `${d.fullName}, inscrita no CPF sob o nº ${cpf}, residente em ${d.address}`;
  return {
    CONTRATADA: contratada,
    NOME: d.fullName,
    CPF: cpf,
    ENDERECO: d.address,
    RAZAO_SOCIAL: d.companyName || d.fullName,
    CNPJ: d.cnpj ? formatCnpj(d.cnpj) : "(sem CNPJ)",
    CUPOM: d.coupon ?? "(a definir)",
    DESCONTO: d.discountBps != null ? pct(d.discountBps) : "(a definir)",
    COMISSAO: d.rateBps != null ? pct(d.rateBps) : "(a definir)",
    COMISSAO_EXTENSO: d.rateBps != null ? pctSpelled(d.rateBps) : "(a definir)",
    MINIMO: d.releaseMinCents != null ? money(d.releaseMinCents) : "(sem comissão)",
    KIT: kitText(d.kitTiers, d.brandSlug),
    MESES: `${spelled(d.months)} meses`,
    VIDEOS: spelled(d.videoGoal),
    DATA: longDate(d.signedAt),
    EMAIL: d.email?.trim() || "(não informado)",
    INICIO: d.contractStartDay ? longDay(d.contractStartDay) : "(data do contrato não registrada)",
    ENCERRAMENTO: d.endDay ? longDay(d.endDay) : "(a definir)",
    REPRESENTANTE: d.companyOwnerName?.trim() || "(não informado)",
    REPRESENTANTE_CPF: d.companyOwnerCpf ? formatCpf(d.companyOwnerCpf) : "(não informado)",
    INSTAGRAM: d.instagram?.trim() ? `@${d.instagram.trim().replace(/^@+/, "")}` : "(não informado)",
  };
}

/** Campos usados no texto que o sistema não conhece (erro de digitação ao editar o contrato). */
export function unknownContractFields(body: string): string[] {
  const used = [...body.matchAll(/\{\{\s*([A-Z_]+)\s*\}\}/g)].map((m) => m[1]!);
  return [...new Set(used.filter((f) => !(f in CONTRACT_FIELDS)))];
}

/** Texto final do contrato com os dados da creator. */
export function renderContract(body: string, data: ContractData): string {
  const v = values(data);
  return body.replace(/\{\{\s*([A-Z_]+)\s*\}\}/g, (all, f: string) => (f in v ? v[f as ContractField] : all));
}

/** Tipo de texto pela versão do contrato escolhida na ficha. */
export const isContractKind = (k: string): k is ContractKind => (CONTRACT_KINDS as readonly string[]).includes(k);

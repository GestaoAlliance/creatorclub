-- D-COMPANYOWNER: o CNPJ da creator é de outra pessoa; essa pessoa também assina o contrato.
ALTER TABLE "CreatorAccount" ADD COLUMN "companyOwnerName" TEXT,
ADD COLUMN "companyOwnerCpf" TEXT,
ADD COLUMN "companyOwnerEmail" TEXT;

ALTER TABLE "ContractRequest" ADD COLUMN "ownerSignerEmail" TEXT;

-- Os 3 juntos (ou os 3 vazios); CPF só com os 11 dígitos; e-mail em minúsculas.
ALTER TABLE "CreatorAccount" ADD CONSTRAINT "CreatorAccount_company_owner_all" CHECK (
  ("companyOwnerName" IS NULL AND "companyOwnerCpf" IS NULL AND "companyOwnerEmail" IS NULL)
  OR ("companyOwnerName" IS NOT NULL AND "companyOwnerCpf" ~ '^[0-9]{11}$' AND "companyOwnerEmail" IS NOT NULL AND "companyOwnerEmail" = lower("companyOwnerEmail"))
);

-- Texto do contrato para quando o CNPJ é de outra pessoa.
ALTER TABLE "ContractDocument" DROP CONSTRAINT "ContractDocument_valid";
ALTER TABLE "ContractDocument" ADD CONSTRAINT "ContractDocument_valid" CHECK ("kind" IN ('INFLUENCER', 'PRESCRITOR', 'UGC', 'INFLUENCER_PF', 'INFLUENCER_PJ', 'INFLUENCER_PF_1', 'INFLUENCER_PF_2', 'INFLUENCER_PJ_1', 'INFLUENCER_PJ_2', 'INFLUENCER_PJ_TERCEIRO', 'DISTRATO_PF', 'DISTRATO_PJ', 'DISTRATO') AND "version" > 0 AND btrim("title") <> '' AND btrim("body") <> '');

-- D-COSIGNER: quem assina pela empresa no Autentique (contrato e distrato), junto com a creator.
ALTER TABLE "Brand" ADD COLUMN "contractSignerName" TEXT,
ADD COLUMN "contractSignerEmail" TEXT;

-- Nome e e-mail juntos (ou os dois vazios); e-mail em minúsculas.
ALTER TABLE "Brand" ADD CONSTRAINT "Brand_contract_signer_pair" CHECK (
  ("contractSignerName" IS NULL AND "contractSignerEmail" IS NULL)
  OR ("contractSignerName" IS NOT NULL AND "contractSignerEmail" IS NOT NULL AND "contractSignerEmail" = lower("contractSignerEmail"))
);

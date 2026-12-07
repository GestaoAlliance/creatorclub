-- D-RETURNAPP: creator ativa sem contrato, cupom, venda nem envio volta para Candidatas. A candidatura nova aponta a
-- creator que já existe (a aprovação reativa o mesmo cadastro; nada é apagado).
ALTER TABLE "CreatorApplication" ADD COLUMN "returningCreatorId" TEXT;

ALTER TABLE "CreatorApplication" ADD CONSTRAINT "CreatorApplication_returningCreatorId_brandId_fkey"
  FOREIGN KEY ("returningCreatorId", "brandId") REFERENCES "Creator"("id", "brandId") ON DELETE RESTRICT ON UPDATE CASCADE;

CREATE INDEX "CreatorApplication_returningCreatorId_idx" ON "CreatorApplication"("returningCreatorId");

-- Só a candidatura de volta aponta uma creator existente, e toda candidatura de volta aponta uma.
ALTER TABLE "CreatorApplication"
  ADD CONSTRAINT "CreatorApplication_returned" CHECK (("source" = 'returned') = ("returningCreatorId" IS NOT NULL));

-- Uma creator tem no máximo uma volta esperando decisão.
CREATE UNIQUE INDEX "CreatorApplication_returning_open" ON "CreatorApplication"("returningCreatorId") WHERE "status" = 'NEW';

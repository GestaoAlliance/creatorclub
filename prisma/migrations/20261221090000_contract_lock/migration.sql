-- D-SIGNLOCK: creator ativa sem a própria assinatura em nenhum contrato fica com o portal bloqueado até assinar.
-- Comissão, saldo e cupom não mudam; a trava sai sozinha quando a assinatura dela entra (portal ou Autentique).
ALTER TABLE "Creator" ADD COLUMN "contractLockAt" TIMESTAMP(3);
ALTER TABLE "Creator" ADD COLUMN "contractLockById" TEXT;

-- Quem bloqueou anda junto com quando.
ALTER TABLE "Creator"
  ADD CONSTRAINT "Creator_contract_lock_by" CHECK (("contractLockAt" IS NULL) = ("contractLockById" IS NULL));

-- D-MINBALANCE: a liberação também vale quando a comissão nova, somada ao saldo já disponível para saque, chega ao
-- mínimo. `baseCents` guarda esse saldo como evidência (0 = chegou ao mínimo sozinha).
ALTER TABLE "CommissionRelease" ADD COLUMN "baseCents" INTEGER NOT NULL DEFAULT 0;

ALTER TABLE "CommissionRelease" DROP CONSTRAINT "CommissionRelease_reached_min";
ALTER TABLE "CommissionRelease"
  ADD CONSTRAINT "CommissionRelease_reached_min" CHECK (
    "minCents" > 0 AND "baseCents" >= 0
    AND ("salesCents" >= "minCents" OR ("salesCents" > 0 AND "salesCents" + "baseCents" >= "minCents"))
  );

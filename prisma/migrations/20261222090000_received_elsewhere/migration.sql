-- D-RECEIVEDELSEWHERE: kit de boas-vindas fechado porque ela já recebeu os produtos fora do Creator Club.
ALTER TYPE "KitStatus" ADD VALUE 'RECEIVED';

ALTER TABLE "KitGrant" ADD COLUMN "receivedFrom" TEXT;
ALTER TABLE "KitGrant" ADD COLUMN "receivedAt" TIMESTAMP(3);
ALTER TABLE "KitGrant" ADD COLUMN "receivedMarkedAt" TIMESTAMP(3);
ALTER TABLE "KitGrant" ADD COLUMN "receivedById" TEXT;

ALTER TABLE "Shipment" ADD COLUMN "receivedElsewhere" BOOLEAN NOT NULL DEFAULT false;

-- Marcado como recebido fora: tem onde, quem e quando marcou (e só nesse estado). O valor novo do enum só pode ser
-- usado depois do COMMIT, então a trava compara o texto.
ALTER TABLE "KitGrant" ADD CONSTRAINT "KitGrant_received" CHECK (
  ("status"::text = 'RECEIVED') = ("receivedFrom" IS NOT NULL AND btrim("receivedFrom") <> '' AND "receivedMarkedAt" IS NOT NULL AND "receivedById" IS NOT NULL)
);
-- Só o envio recusado (cancelado) pode dizer que ela já recebeu fora.
ALTER TABLE "Shipment" ADD CONSTRAINT "Shipment_received_elsewhere" CHECK (NOT "receivedElsewhere" OR "status" = 'CANCELLED');

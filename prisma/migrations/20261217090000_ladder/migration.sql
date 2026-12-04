-- AlterTable
ALTER TABLE "Brand" ADD COLUMN     "ladderFrom" TEXT;

-- CreateTable
CREATE TABLE "LadderLevel" (
    "id" TEXT NOT NULL,
    "brandId" TEXT NOT NULL,
    "key" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "minCents" INTEGER NOT NULL,
    "sortOrder" INTEGER NOT NULL,
    "color" TEXT NOT NULL,
    "benefits" TEXT[] DEFAULT ARRAY[]::TEXT[],
    "commissionBps" INTEGER,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "LadderLevel_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "LadderMonth" (
    "id" TEXT NOT NULL,
    "brandId" TEXT NOT NULL,
    "creatorId" TEXT NOT NULL,
    "month" TEXT NOT NULL,
    "salesCents" INTEGER NOT NULL,
    "orders" INTEGER NOT NULL,
    "position" INTEGER,
    "previousLevel" TEXT,
    "computedLevel" TEXT,
    "level" TEXT,
    "manualReason" TEXT,
    "manualById" TEXT,
    "manualAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "LadderMonth_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "LadderLevel_brandId_key_key" ON "LadderLevel"("brandId", "key");

-- CreateIndex
CREATE INDEX "LadderMonth_brandId_month_idx" ON "LadderMonth"("brandId", "month");

-- CreateIndex
CREATE UNIQUE INDEX "LadderMonth_creatorId_month_key" ON "LadderMonth"("creatorId", "month");

-- AddForeignKey
ALTER TABLE "LadderLevel" ADD CONSTRAINT "LadderLevel_brandId_fkey" FOREIGN KEY ("brandId") REFERENCES "Brand"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "LadderMonth" ADD CONSTRAINT "LadderMonth_brandId_fkey" FOREIGN KEY ("brandId") REFERENCES "Brand"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "LadderMonth" ADD CONSTRAINT "LadderMonth_creatorId_brandId_fkey" FOREIGN KEY ("creatorId", "brandId") REFERENCES "Creator"("id", "brandId") ON DELETE RESTRICT ON UPDATE CASCADE;


-- D-RLS
ALTER TABLE "LadderLevel" ENABLE ROW LEVEL SECURITY;
ALTER TABLE "LadderMonth" ENABLE ROW LEVEL SECURITY;

-- D-LADDER: travas
ALTER TABLE "LadderLevel" ADD CONSTRAINT "LadderLevel_key_valid" CHECK ("key" IN ('BRONZE', 'PRATA', 'OURO'));
ALTER TABLE "LadderLevel" ADD CONSTRAINT "LadderLevel_min_valid" CHECK ("minCents" > 0);
ALTER TABLE "LadderLevel" ADD CONSTRAINT "LadderLevel_commission_valid" CHECK ("commissionBps" IS NULL OR "commissionBps" BETWEEN 0 AND 10000);
ALTER TABLE "LadderMonth" ADD CONSTRAINT "LadderMonth_month_valid" CHECK ("month" ~ '^\d{4}-(0[1-9]|1[0-2])$');
ALTER TABLE "LadderMonth" ADD CONSTRAINT "LadderMonth_levels_valid" CHECK (
  ("previousLevel" IS NULL OR "previousLevel" IN ('BRONZE', 'PRATA', 'OURO'))
  AND ("computedLevel" IS NULL OR "computedLevel" IN ('BRONZE', 'PRATA', 'OURO'))
  AND ("level" IS NULL OR "level" IN ('BRONZE', 'PRATA', 'OURO'))
);
ALTER TABLE "LadderMonth" ADD CONSTRAINT "LadderMonth_sales_valid" CHECK ("salesCents" >= 0 AND "orders" >= 0 AND ("position" IS NULL OR "position" > 0));
ALTER TABLE "LadderMonth" ADD CONSTRAINT "LadderMonth_manual_has_author" CHECK (
  ("manualAt" IS NULL AND "manualById" IS NULL AND "manualReason" IS NULL)
  OR ("manualAt" IS NOT NULL AND "manualById" IS NOT NULL AND length(trim("manualReason")) >= 5)
);
ALTER TABLE "Brand" ADD CONSTRAINT "Brand_ladderFrom_valid" CHECK ("ladderFrom" IS NULL OR "ladderFrom" ~ '^\d{4}-(0[1-9]|1[0-2])$');

-- D-LADDER: valores das marcas (Fátima, 2026-12-04). Vendas desde dezembro de 2026; 1ª revisão em 01/01/2027.
INSERT INTO "LadderLevel" ("id", "brandId", "key", "name", "minCents", "sortOrder", "color", "benefits", "commissionBps", "updatedAt")
SELECT gen_random_uuid()::text, b."id", v.key, v.name, v.min, v.ord, v.color, v.benefits, v.bps, now()
FROM "Brand" b
JOIN (VALUES
  ('botanika', 'BRONZE', 'Bronze', 100000, 1, '#B87333', ARRAY[]::TEXT[], NULL::INTEGER),
  ('botanika', 'PRATA', 'Prata', 300000, 2, '#9CA3AF', ARRAY[]::TEXT[], NULL),
  ('botanika', 'OURO', 'Ouro', 800000, 3, '#D4A017', ARRAY[]::TEXT[], NULL),
  ('vermefree', 'BRONZE', 'Bronze', 100000, 1, '#B87333', ARRAY['Kit de reposição', 'Conteúdo pronto da semana', 'Entrada na corrida mensal'], NULL),
  ('vermefree', 'PRATA', 'Prata', 300000, 2, '#9CA3AF', ARRAY['Tudo do Bronze', 'Kit maior', 'Collab na rotina semanal de collabs', 'Prioridade nos lançamentos'], NULL),
  ('vermefree', 'OURO', 'Ouro', 400000, 3, '#D4A017', ARRAY['Tudo do Prata', 'Seu conteúdo vira anúncio da marca, com o seu link e o seu cupom'], NULL),
  ('revita-derma', 'BRONZE', 'Bronze', 100000, 1, '#B87333', ARRAY['1 produto de reposição para escolher (Pepti Code ou Gel Creme Nano Retinal)', 'Conteúdo pronto da semana', 'Entrada na corrida do mês'], NULL),
  ('revita-derma', 'PRATA', 'Prata', 250000, 2, '#9CA3AF', ARRAY['Kit Pepti Code + Gel Creme Nano Retinal', 'Collab no perfil da Revita', 'Prioridade nos lançamentos'], NULL),
  ('revita-derma', 'OURO', 'Ouro', 350000, 3, '#D4A017', ARRAY['Kit Pepti Code + Gel Creme Nano Retinal', 'Comissão de 12%', 'Anúncio seu publicado pela Revita, com o seu link de compra'], 1200)
) AS v(slug, key, name, min, ord, color, benefits, bps) ON v.slug = b."slug";

UPDATE "Brand" SET "ladderFrom" = '2026-12' WHERE "slug" IN ('botanika', 'vermefree', 'revita-derma');

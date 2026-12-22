-- D-SHOTY: a Shoty entra no Creator Club como 4ª marca, separada das outras, em preparação (pré-lançamento).
-- D-BRANDSETUP: enquanto a marca tiver decisão pendente em "setupPending", nenhuma creator pode ser criada nela.
ALTER TABLE "Brand" ADD COLUMN "setupPending" TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
ADD COLUMN "launchOn" DATE,
ADD COLUMN "productDueOn" DATE,
ADD COLUMN "creatorGoal" INTEGER,
ADD COLUMN "creatorProfile" TEXT,
ADD COLUMN "creatorKinds" "CreatorCategory"[] NOT NULL DEFAULT ARRAY[]::"CreatorCategory"[],
ADD COLUMN "intakeUrl" TEXT,
ADD COLUMN "goalKits" BOOLEAN NOT NULL DEFAULT true;

ALTER TABLE "Brand" ADD CONSTRAINT "Brand_setup_pending_known" CHECK (
  "setupPending" <@ ARRAY['PROFILE', 'COMMISSION', 'DISCOUNT', 'PRODUCT', 'PAYMENT', 'CONTRACT', 'OPEN']::TEXT[]
);
ALTER TABLE "Brand" ADD CONSTRAINT "Brand_creator_goal_positive" CHECK ("creatorGoal" IS NULL OR "creatorGoal" > 0);
ALTER TABLE "Brand" ADD CONSTRAINT "Brand_intake_url_https" CHECK ("intakeUrl" IS NULL OR "intakeUrl" LIKE 'https://%');

-- Trava no banco: vale para aprovação, importação e qualquer outro caminho.
CREATE FUNCTION forbid_creator_in_setup() RETURNS trigger LANGUAGE plpgsql AS $$
DECLARE pending integer;
BEGIN
  EXECUTE format('SELECT cardinality("setupPending") FROM %I."Brand" WHERE "id" = $1', TG_TABLE_SCHEMA) INTO pending USING NEW."brandId";
  IF pending > 0 THEN
    RAISE EXCEPTION 'Marca em preparação: ainda não aceita creators'
      USING ERRCODE = 'restrict_violation';
  END IF;
  RETURN NEW;
END;
$$;
CREATE TRIGGER "Creator_brand_setup"
  BEFORE INSERT OR UPDATE OF "brandId" ON "Creator"
  FOR EACH ROW EXECUTE FUNCTION forbid_creator_in_setup();

-- Comissão, desconto, mínimo e calendário nascem com o padrão das colunas, mas NÃO são regra da Shoty: ficam pendentes.
INSERT INTO "Brand" ("id", "slug", "name", "primaryColor", "secondaryColor", "contractLock", "productRequestsPausedAt", "welcomeTwoOffered", "goalKits",
  "setupPending", "launchOn", "productDueOn", "creatorGoal", "creatorProfile", "creatorKinds", "intakeUrl", "updatedAt")
SELECT gen_random_uuid()::text, 'shoty', 'Shoty', '#D81F7A', '#FFE04A', true, now(), false, false,
  ARRAY['PROFILE', 'COMMISSION', 'DISCOUNT', 'PRODUCT', 'PAYMENT', 'CONTRACT', 'OPEN'], DATE '2027-01-19', DATE '2027-01-04', 50, 'Microinfluenciadoras',
  ARRAY['INFLUENCER']::"CreatorCategory"[], 'https://social.useshoty.com.br', now()
WHERE NOT EXISTS (SELECT 1 FROM "Brand" WHERE "slug" = 'shoty');

INSERT INTO "AuditLog" ("id", "brandId", "actorType", "actorId", "action", "entity", "entityId", "after", "createdAt")
SELECT gen_random_uuid(), "id", 'SYSTEM', 'migration:shoty_brand', 'brand.create', 'Brand', "id",
       jsonb_build_object('slug', 'shoty', 'setupPending', "setupPending", 'launchOn', "launchOn", 'productDueOn', "productDueOn", 'creatorGoal', "creatorGoal"), now()
FROM "Brand" WHERE "slug" = 'shoty' AND cardinality("setupPending") > 0;

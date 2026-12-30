-- D-NEWRATE10 (Vitor, 2026-12-29; respostas do responsável, 2026-12-30): novas influencers com 10% de comissão, em
-- todas as marcas. Quem já foi aprovada mantém a taxa que recebeu. (1) Padrão da aprovação de cada marca vai para 10%.
-- (2) Os textos de Influencer que trazem "15% (quinze por cento)" escrito ganham versão nova com {{COMISSAO_EXTENSO}}:
-- o contrato passa a mostrar a taxa da ficha de cada creator (aprovadas antes com 15% continuam vendo 15%).

INSERT INTO "AuditLog" ("id", "brandId", "actorType", "actorId", "action", "entity", "entityId", "before", "after", "createdAt")
SELECT gen_random_uuid(), b."id", 'SYSTEM', 'migration:new_influencer_rate', 'brand.default_rate', 'Brand', b."id",
  jsonb_build_object('defaultCommissionBps', b."defaultCommissionBps"), jsonb_build_object('defaultCommissionBps', 1000), now()
FROM "Brand" b WHERE b."defaultCommissionBps" <> 1000;

UPDATE "Brand" SET "defaultCommissionBps" = 1000 WHERE "defaultCommissionBps" <> 1000;

INSERT INTO "ContractDocument" ("id", "brandId", "kind", "version", "title", "body", "createdById", "createdAt")
SELECT gen_random_uuid(), d."brandId", d."kind", d."version" + 1, d."title",
  replace(d."body", '15% (quinze por cento)', '{{COMISSAO_EXTENSO}}'), 'migration:new_influencer_rate', now()
FROM "ContractDocument" d
WHERE d."kind"::text LIKE 'INFLUENCER%'
  AND d."version" = (SELECT max(x."version") FROM "ContractDocument" x WHERE x."brandId" = d."brandId" AND x."kind" = d."kind")
  AND d."body" LIKE '%15\% (quinze por cento)%';

INSERT INTO "AuditLog" ("id", "brandId", "actorType", "actorId", "action", "entity", "entityId", "after", "createdAt")
SELECT gen_random_uuid(), d."brandId", 'SYSTEM', 'migration:new_influencer_rate', 'contract.published', 'ContractDocument', d."id",
  jsonb_build_object('kind', d."kind", 'version', d."version", 'motivo', 'comissão pela ficha (D-NEWRATE10)'), now()
FROM "ContractDocument" d WHERE d."createdById" = 'migration:new_influencer_rate';

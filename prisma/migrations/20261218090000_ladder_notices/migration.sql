-- D-LADDER (parte 3): avisos da Escada (subiu/desceu na revisão; posição e "falta pouco" só no sininho).
ALTER TABLE "Notification" DROP CONSTRAINT "Notification_valid";
ALTER TABLE "Notification"
  ADD CONSTRAINT "Notification_valid" CHECK (
    "kind" IN ('COMMISSION_RELEASED', 'KIT_AVAILABLE', 'SHIPPED', 'WITHDRAWAL_PAID', 'WITHDRAWAL_APPROVED', 'WITHDRAWAL_REJECTED', 'FIRST_SALE',
               'WITHDRAWAL_WINDOW', 'NEAR_MINIMUM', 'CONTRACT_ENDING', 'IDLE', 'WITHDRAWAL_BANK_REJECTED', 'PARTNERSHIP_ACTIVE',
               'SHIPMENT_DELIVERED', 'RECEIPT_CHECK', 'TEAM_MESSAGE', 'CAMPAIGN_NEW', 'PIX_CHANGED',
               'LADDER_UP', 'LADDER_DOWN', 'LADDER_PASSED', 'LADDER_POSITION_UP', 'LADDER_CLOSE')
    AND btrim("title") <> '' AND btrim("body") <> '' AND btrim("dedupeKey") <> ''
    AND ("href" IS NULL OR "href" ~ '^/portal/')
  );

-- D-ONBOARDFIRST: creator aprovada espera o onboarding com a equipe antes do contrato.
ALTER TABLE "Creator" ADD COLUMN "awaitingOnboardingAt" TIMESTAMP(3),
ADD COLUMN "onboardedAt" TIMESTAMP(3),
ADD COLUMN "onboardedById" TEXT;

-- Esperar o onboarding é uma etapa da espera do contrato (portal travado, cupom reservado).
ALTER TABLE "Creator" ADD CONSTRAINT "Creator_onboarding_waits_contract"
  CHECK ("awaitingOnboardingAt" IS NULL OR "awaitingContractAt" IS NOT NULL);

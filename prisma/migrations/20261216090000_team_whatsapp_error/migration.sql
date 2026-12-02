-- D-TEAMWAFAIL: motivo da última recusa do WhatsApp nos avisos da equipe.
ALTER TABLE "User" ADD COLUMN "whatsappErrorAt" TIMESTAMP(3),
ADD COLUMN "whatsappError" TEXT;

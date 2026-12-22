import { redirect } from "next/navigation";
import { HistoryCard } from "@/components/staff/settings-hero";
import { GlassLight } from "@/components/ui/glass-light";
import { brandsWith, can } from "@/lib/auth/permissions";
import { currentActor } from "@/lib/auth/current";
import { setupFacts } from "@/lib/brands/setup";
import { db } from "@/lib/db";
import { staffContext } from "@/lib/staff/context";
import { SetupView } from "./view";

export const dynamic = "force-dynamic";

// D-BRANDSETUP: guia da marca em preparação (Shoty). A Gestão da marca acompanha; só o super admin define as regras.
export default async function ConfigurarPage() {
  const actor = await currentActor();
  if (!actor) redirect("/entrar?next=/admin/configurar");
  const { brand } = await staffContext(actor);
  if (!brand?.guided || !can(actor.grants, "creators.edit", brand.id)) redirect("/admin");
  const admin = brandsWith(actor.grants, "staff.manage") === "ALL";
  return (
    <GlassLight className="dash flex flex-col gap-4">
      <SetupView brandId={brand.id} facts={await setupFacts(db(), brand.id)} admin={admin} />
      {admin && <HistoryCard brandId={brand.id} prefixes={["brand.setup"]} />}
    </GlassLight>
  );
}

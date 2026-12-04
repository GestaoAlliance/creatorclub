import { notFound } from "next/navigation";
import { LadderView } from "@/components/portal/ladder-view";
import { db } from "@/lib/db";
import { portalLadder } from "@/lib/ladder";
import { currentPortalContext } from "@/lib/portal/current";

export const dynamic = "force-dynamic";

// D-LADDER (parte 2): a Escada da marca no portal. O acesso é conferido de novo aqui (cada página decide).
export default async function PortalLadderPage({ params }: { params: Promise<{ marca: string }> }) {
  const { marca } = await params;
  const ctx = await currentPortalContext(marca);
  const l = await portalLadder(db(), ctx);
  if (!l) notFound();
  return <LadderView l={l} brandName={ctx.brand.name} otherBrands={ctx.brands.filter((b) => b.slug !== ctx.brand.slug).map((b) => b.name)} />;
}

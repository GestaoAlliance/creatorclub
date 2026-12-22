import "server-only";
import { cookies } from "next/headers";
import type { Actor } from "@/lib/auth/actor";
import { scopeGrants } from "@/lib/auth/permissions";
import { db } from "@/lib/db";

/** Cookie da marca escolhida no painel da equipe (só muda a cor e a marca mostrada no topo). */
export const STAFF_BRAND_COOKIE = "cc_brand";

export type StaffBrand = { id: string; slug: string; name: string; primaryColor: string; secondaryColor: string | null; /** Marca com a tela Configurar (D-BRANDSETUP). */ guided: boolean; /** Ainda não aprova creators. */ inSetup: boolean };

/** Marcas da pessoa da equipe (todas para o super admin) e a escolhida (D-DESIGNALL: a cor segue a marca). */
export async function staffContext(actor: Actor) {
  const global = actor.grants.some((g) => g.brandId === null && g.role === "SUPER_ADMIN");
  const ids = [...new Set(actor.grants.map((g) => g.brandId).filter((b): b is string => b !== null))];
  const [rows, user] = await Promise.all([
    db().brand.findMany({
      where: { archivedAt: null, ...(global ? {} : { id: { in: ids } }) },
      orderBy: { name: "asc" },
      select: { id: true, slug: true, name: true, primaryColor: true, secondaryColor: true, launchOn: true, setupPending: true },
    }),
    db().user.findUnique({ where: { id: actor.userId }, select: { name: true } }),
  ]);
  const brands: StaffBrand[] = rows.map(({ launchOn, setupPending, ...b }) => ({ ...b, guided: launchOn !== null || setupPending.length > 0, inSetup: setupPending.length > 0 }));
  const chosen = (await cookies()).get(STAFF_BRAND_COOKIE)?.value;
  const brand: StaffBrand | null = brands.find((b) => b.slug === chosen) ?? brands[0] ?? null;
  return { brands, brand, firstName: (user?.name ?? "").split(" ")[0] || "equipe", isCreator: Object.keys(actor.creatorIds).length > 0 };
}

/** A1 (D-ALLIANCE): a pessoa vista dentro da marca escolhida no topo (para as listas mostrarem só ela). */
export function scopedActor(actor: Actor, brandId: string | null | undefined): Actor {
  return brandId ? { ...actor, grants: scopeGrants(actor.grants, brandId) } : actor;
}

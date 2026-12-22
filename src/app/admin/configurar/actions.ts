"use server";

import { revalidatePath } from "next/cache";
import { currentActor } from "@/lib/auth/current";
import { decideSetup, SetupError } from "@/lib/brands/setup";
import { db } from "@/lib/db";

export type SetupState = { error?: string; ok?: string } | undefined;

/** D-BRANDSETUP: grava uma decisão do responsável (super admin). Não aprova ninguém nem manda mensagem. */
export async function decideAction(_prev: SetupState, form: FormData): Promise<SetupState> {
  const f = (k: string) => String(form.get(k) ?? "");
  try {
    await decideSetup(db(), await currentActor(), f("brandId"), { decision: f("decision"), value: f("value"), basis: f("basis") });
  } catch (error) {
    if (error instanceof SetupError) return { error: error.message };
    throw error;
  }
  revalidatePath("/admin", "layout");
  return { ok: "Salvo." };
}

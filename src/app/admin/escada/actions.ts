"use server";

import { revalidatePath } from "next/cache";
import { LADDER_KEYS, reaisInputToCents, type LadderLevelKey } from "@/domain";
import { currentActor } from "@/lib/auth/current";
import { db } from "@/lib/db";
import { LadderError, saveLadderTiers, setLadderLevel, type TierInput } from "@/lib/ladder";

export type ActionState = { error?: string; ok?: string } | undefined;

async function run(fn: () => Promise<void>, ok: string): Promise<ActionState> {
  try {
    await fn();
    revalidatePath("/admin/escada");
    return { ok };
  } catch (error) {
    if (error instanceof LadderError) return { error: error.message };
    throw error;
  }
}

/** Faixas da marca: nome, mínimo (em reais) e benefícios (um por linha) de cada nível. */
export async function saveTiersAction(_prev: ActionState, form: FormData): Promise<ActionState> {
  const brandId = String(form.get("brandId"));
  const tiers: TierInput[] = [];
  for (const key of LADDER_KEYS) {
    const min = reaisInputToCents(String(form.get(`${key}.min`) ?? ""));
    if (min === null) return { error: `Mínimo do ${key.toLowerCase()} inválido. Escreva em reais, por exemplo 3.500.` };
    tiers.push({ key, name: String(form.get(`${key}.name`) ?? ""), minCents: min, benefits: String(form.get(`${key}.benefits`) ?? "").split("\n") });
  }
  return run(async () => saveLadderTiers(db(), await currentActor(), brandId, tiers), "Faixas salvas. Valem a partir da próxima revisão do dia 1º.");
}

/** Ajuste manual do nível que vale agora, com motivo. */
export async function setLevelAction(_prev: ActionState, form: FormData): Promise<ActionState> {
  const raw = String(form.get("level") ?? "");
  const level = (LADDER_KEYS as readonly string[]).includes(raw) ? (raw as LadderLevelKey) : null;
  return run(async () => setLadderLevel(db(), await currentActor(), String(form.get("creatorId")), level, String(form.get("reason") ?? "")), "Nível mudado.");
}

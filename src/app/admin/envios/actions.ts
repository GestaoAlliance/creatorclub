"use server";

import { revalidatePath } from "next/cache";
import { FirstKitNoticeError, startFirstKitNotices } from "@/lib/shipments/first-kit-notice";
import { KitReminderError, startKitReminders } from "@/lib/shipments/kit-reminder";
import { staffContext } from "@/lib/staff/context";
import { currentActor } from "@/lib/auth/current";
import { db } from "@/lib/db";
import { approveShipment, rejectShipment } from "@/lib/shipments/kits";
import type { AddressInput } from "@/lib/shipments/address";
import { cancelShipment, createShipment, markDeliveredByStaff, markShipped, ShipmentError } from "@/lib/shipments/shipments";

export type ActionState = { error?: string; ok?: string } | undefined;

async function run(fn: () => Promise<unknown>, ok: string): Promise<ActionState> {
  try {
    await fn();
    revalidatePath("/admin/envios");
    return { ok };
  } catch (error) {
    if (error instanceof ShipmentError) return { error: error.message };
    throw error;
  }
}

export async function createShipmentAction(_prev: ActionState, form: FormData): Promise<ActionState> {
  const items = [...form.entries()]
    .filter(([k]) => k.startsWith("qty:"))
    .map(([k, v]) => ({ productId: k.slice(4), quantity: Number(String(v) || "0") }))
    .filter((i) => i.quantity !== 0);
  return run(
    async () =>
      createShipment(db(), await currentActor(), {
        creatorId: String(form.get("creatorId") ?? ""),
        items,
        note: String(form.get("note") ?? ""),
        // D-TEAMWELCOME: só vem quando ela tem kit de boas-vindas esperando (pergunta obrigatória no formulário).
        welcome: form.get("welcome") === "sim",
        // D-SHIPANYONE: só vem quando a creator não tem endereço (campos abertos no formulário).
        address: form.has("zip")
          ? (Object.fromEntries(["zip", "street", "number", "complement", "district", "city", "state"].map((k) => [k, String(form.get(k) ?? "")])) as AddressInput)
          : undefined,
      }),
    "Envio registrado.",
  );
}

export async function shippedAction(_prev: ActionState, form: FormData): Promise<ActionState> {
  return run(
    async () =>
      markShipped(db(), await currentActor(), {
        shipmentId: String(form.get("shipmentId")),
        carrier: String(form.get("carrier") ?? ""),
        trackingCode: String(form.get("trackingCode") ?? ""),
        freight: String(form.get("freight") ?? ""),
      }),
    "Marcado como enviado.",
  );
}

export async function deliveredAction(_prev: ActionState, form: FormData): Promise<ActionState> {
  return run(async () => markDeliveredByStaff(db(), await currentActor(), String(form.get("shipmentId"))), "Marcado como entregue.");
}

export async function cancelAction(_prev: ActionState, form: FormData): Promise<ActionState> {
  return run(async () => cancelShipment(db(), await currentActor(), String(form.get("shipmentId")), { returnKit: form.get("returnKit") === "on" }), "Envio cancelado.");
}

/** D-KITAPPROVAL: a Gestão aprova o pedido da creator (vai para o Envio). */
export async function approveAction(_prev: ActionState, form: FormData): Promise<ActionState> {
  return run(async () => approveShipment(db(), await currentActor(), String(form.get("shipmentId"))), "Pedido aprovado: foi para o Envio.");
}

/** D-KITAPPROVAL: a Gestão recusa com motivo (o kit volta para ela escolher de novo). */
export async function rejectAction(_prev: ActionState, form: FormData): Promise<ActionState> {
  // D-RECEIVEDELSEWHERE: "ela já recebeu fora do Creator Club" fecha o kit de boas-vindas (data = meia-noite em São Paulo).
  const elsewhere = form.get("elsewhere") === "on";
  const day = String(form.get("receivedAt") ?? "");
  const at = /^\d{4}-\d{2}-\d{2}$/.test(day) ? new Date(`${day}T03:00:00Z`) : null;
  return run(
    async () => rejectShipment(db(), await currentActor(), String(form.get("shipmentId")), String(form.get("reason") ?? ""), new Date(), elsewhere ? { from: String(form.get("receivedFrom") ?? ""), at } : null),
    elsewhere ? "Pedido recusado: o kit de boas-vindas fechou (ela já recebeu)." : "Pedido recusado.",
  );
}

/** D-FIRSTKITNOTICE: o super admin dispara o aviso do 1º produto da marca escolhida no topo. */
export async function firstKitNoticeAction(_prev: ActionState): Promise<ActionState> {
  const actor = await currentActor();
  try {
    const brandId = actor ? (await staffContext(actor)).brand?.id : undefined;
    if (!brandId) return { error: "Escolha a marca no topo." };
    const r = await startFirstKitNotices(db(), actor, brandId);
    revalidatePath("/admin/envios");
    return { ok: `${r.queued} avisos na fila do WhatsApp.` };
  } catch (error) {
    if (error instanceof FirstKitNoticeError) return { error: error.message };
    throw error;
  }
}

/** D-KITREMINDER: a Gestão da marca dispara o lembrete de quem tem produto liberado e não escolheu. */
export async function kitReminderAction(_prev: ActionState): Promise<ActionState> {
  const actor = await currentActor();
  try {
    const brandId = actor ? (await staffContext(actor)).brand?.id : undefined;
    if (!brandId) return { error: "Escolha a marca no topo." };
    const r = await startKitReminders(db(), actor, brandId);
    revalidatePath("/admin/envios");
    return { ok: `${r.queued} lembretes na fila do WhatsApp.` };
  } catch (error) {
    if (error instanceof KitReminderError) return { error: error.message };
    throw error;
  }
}

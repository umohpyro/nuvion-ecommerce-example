import "server-only";
import { Nuvion, type Account } from "@umohpyro/nuvion";
import { getConfig } from "@/lib/config";
import { pickable } from "@/lib/entities";

/** The SDK client for a given key, for the Settings page while the visitor is still connecting. */
export const nuvionAs = (apiKey: string) => new Nuvion({ apiKey, environment: "sandbox" });

/** The SDK client with the visitor's own key. Server-only: the key never reaches the browser. */
export const nuvion = async () => nuvionAs((await getConfig()).apiKey);

/** The entities a visitor can pick from. A key's accounts, asked for without `entity_id`, are its own entity's. */
export async function listEntities(apiKey: string) {
  const api = nuvionAs(apiKey);
  const [accounts, listed] = await Promise.all([api.accounts.list({ limit: 1 }), api.entities.list({ limit: 50 })]);
  const ownId = accounts.data[0]?.entity_id;
  return pickable(ownId ? (await api.entities.get(ownId)).entity : undefined, listed.data);
}

/* ---------- Types: only the fields this app reads ---------- */

export type IntentStatus = "requires_action" | "processing" | "completed" | "cancelled" | "failed";
export type ActionStatus = "pending" | "pending_user_action" | "completed" | "failed";

export interface IntentAction {
  id: string;
  status: ActionStatus;
  status_reason?: string | null;
  amount: number;
  applicable_fee: number;
  refunded_amount: number;
  requires_action?: boolean | null;
  next_action?: { type: string; url: string } | null;
  payment_type_data?: { last_four_digits?: string; card_brand?: string };
}

export interface PaymentIntent {
  id: string;
  currency: string;
  amount: number;
  reference: string;
  description?: string;
  status: IntentStatus;
  status_reason?: string | null;
  created: number;
  intent_action: IntentAction | null;
}

export interface ApiAccount extends Account {
  id: string;
  entity_id: string;
  currency: string;
  display_name: string;
  status: string;
  balance: { current: number; available: number; posted: number; outstanding: number };
}


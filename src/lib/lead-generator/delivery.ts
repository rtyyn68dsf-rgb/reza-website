import "server-only";

import { createHash } from "node:crypto";
import type { Lead } from "@/lib/lead-generator/contract";
import {
  sendInternalLeadMail,
  sendLeadConfirmationMail,
  type DeliveryReceipt,
} from "@/lib/lead-generator/mailer";

/*
 * Aflevering in twee stappen met idempotency:
 *
 * 1. Interne leadmail. Pas als Zoho die heeft geaccepteerd, is de lead
 *    "binnen". Mislukt of time-out: fout naar de generator, niets
 *    onthouden, een nieuwe poging mag direct.
 * 2. Transactionele bevestiging aan de invuller, alleen na stap 1.
 *    Mislukt die, dan blijft stap 1 onthouden: een herhaalde submit met
 *    dezelfde sessie herneemt uitsluitend de bevestiging en levert geen
 *    tweede interne leadmail op.
 *
 * Sleutel: merk + sessionId (+ een hash van e-mail en profiel, zodat twee
 * verschillende personen met een gedeelde of ontbrekende sessie-ID elkaar
 * niet wegfilteren). Opslag is in-memory per serverinstantie: een
 * best-effort extra laag, géén duurzame database-garantie. Na een cold
 * start of op een andere instantie kan een dubbele submit alsnog twee
 * mails opleveren.
 */

const STEP_TIMEOUT_MS = 15_000;
const TTL_MS = 60 * 60 * 1000;
const MAX_ENTRIES = 1_000;

export class LeadDeliveryTimeoutError extends Error {
  constructor() {
    super("Mailprovider reageerde niet op tijd.");
    this.name = "LeadDeliveryTimeoutError";
  }
}

export type ConfirmationStatus = "sent" | "failed";

export type LeadDeliveryResult = {
  receipt: DeliveryReceipt;
  confirmation: ConfirmationStatus;
  /** true als de interne leadmail bij een eerdere poging al was afgeleverd. */
  duplicate: boolean;
};

type Entry = {
  expiresAt: number;
  internal: Promise<DeliveryReceipt>;
  confirmation: Promise<boolean> | null;
  confirmed: boolean;
};

const entries = new Map<string, Entry>();

export function idempotencyKey(lead: Lead): string {
  const fingerprint = createHash("sha256")
    .update(`${lead.email}|${lead.profile.id}`)
    .digest("hex")
    .slice(0, 16);
  return `${lead.brand}:${lead.sessionId}:${fingerprint}`;
}

function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T> {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new LeadDeliveryTimeoutError()), ms);
    promise.then(
      (value) => {
        clearTimeout(timer);
        resolve(value);
      },
      (error) => {
        clearTimeout(timer);
        reject(error);
      },
    );
  });
}

function prune(now: number) {
  if (entries.size < MAX_ENTRIES) return;
  for (const [key, entry] of entries) {
    if (entry.expiresAt <= now) entries.delete(key);
  }
  while (entries.size >= MAX_ENTRIES) {
    const oldest = entries.keys().next().value;
    if (oldest === undefined) break;
    entries.delete(oldest);
  }
}

export type DeliveryOptions = {
  notify?: (lead: Lead) => Promise<DeliveryReceipt>;
  confirm?: (lead: Lead) => Promise<unknown>;
  timeoutMs?: number;
  now?: number;
};

async function runConfirmation(entry: Entry, lead: Lead, options: DeliveryOptions): Promise<boolean> {
  if (entry.confirmed) return true;
  if (!entry.confirmation) {
    const confirm = options.confirm ?? sendLeadConfirmationMail;
    entry.confirmation = withTimeout(Promise.resolve().then(() => confirm(lead)), options.timeoutMs ?? STEP_TIMEOUT_MS).then(
      () => true,
      () => false,
    );
  }
  const ok = await entry.confirmation;
  if (ok) entry.confirmed = true;
  else entry.confirmation = null; // volgende poging mag de bevestiging opnieuw proberen
  return ok;
}

export async function deliverLead(lead: Lead, options: DeliveryOptions = {}): Promise<LeadDeliveryResult> {
  const now = options.now ?? Date.now();
  const key = idempotencyKey(lead);
  let entry = entries.get(key);
  let duplicate = false;

  if (entry && entry.expiresAt <= now) {
    entries.delete(key);
    entry = undefined;
  }

  if (entry) {
    duplicate = true;
  } else {
    prune(now);
    const notify = options.notify ?? sendInternalLeadMail;
    entry = {
      expiresAt: now + TTL_MS,
      internal: withTimeout(Promise.resolve().then(() => notify(lead)), options.timeoutMs ?? STEP_TIMEOUT_MS),
      confirmation: null,
      confirmed: false,
    };
    entries.set(key, entry);
  }

  let receipt: DeliveryReceipt;
  try {
    receipt = await entry.internal;
  } catch (error) {
    if (entries.get(key) === entry) entries.delete(key);
    throw error;
  }

  const confirmed = await runConfirmation(entry, lead, options);
  return { receipt, confirmation: confirmed ? "sent" : "failed", duplicate };
}

export function resetLeadDeliveryForTests(): void {
  entries.clear();
}

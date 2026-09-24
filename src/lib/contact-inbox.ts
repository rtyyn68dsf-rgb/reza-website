import "server-only";

import { createHash } from "node:crypto";
import {
  sendContactConfirmation,
  sendContactEmail,
  type ConfirmationLocale,
  type ContactSubmission,
  type DeliveryReceipt,
} from "@/lib/mailer";

const DELIVERY_TIMEOUT_MS = 15_000;
const IDEMPOTENCY_TTL_MS = 10 * 60 * 1000;

type DeliveryEntry = {
  expiresAt: number;
  promise: Promise<DeliveryReceipt>;
};

const deliveries = new Map<string, DeliveryEntry>();

export class ContactDeliveryTimeoutError extends Error {
  constructor() {
    super("Contact delivery provider timed out.");
    this.name = "ContactDeliveryTimeoutError";
  }
}

export function createContactFingerprint(submission: ContactSubmission): string {
  return createHash("sha256")
    .update(
      JSON.stringify([
        submission.email.trim().toLowerCase(),
        submission.phone?.trim() ?? "",
        submission.interest ?? "",
        submission.message.trim(),
      ]),
    )
    .digest("hex");
}

function withTimeout<T>(promise: Promise<T>, timeoutMs: number): Promise<T> {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new ContactDeliveryTimeoutError()), timeoutMs);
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

export async function deliverContactSubmission(
  submission: ContactSubmission,
  options: {
    send?: (value: ContactSubmission) => Promise<DeliveryReceipt>;
    timeoutMs?: number;
    now?: number;
  } = {},
): Promise<DeliveryReceipt> {
  const now = options.now ?? Date.now();
  const key = createContactFingerprint(submission);
  const existing = deliveries.get(key);

  if (existing && existing.expiresAt > now) {
    return existing.promise;
  }
  if (existing) deliveries.delete(key);

  const send = options.send ?? sendContactEmail;
  const promise = withTimeout(send(submission), options.timeoutMs ?? DELIVERY_TIMEOUT_MS);
  deliveries.set(key, { expiresAt: now + IDEMPOTENCY_TTL_MS, promise });

  try {
    return await promise;
  } catch (error) {
    // Een mislukte poging mag direct opnieuw geprobeerd worden.
    if (deliveries.get(key)?.promise === promise) deliveries.delete(key);
    throw error;
  }
}

export function resetContactInboxForTests(): void {
  deliveries.clear();
}

/**
 * Ontvangstbevestiging aan de bezoeker, best effort: de aanvraag is op dit
 * punt al bij REZA binnen. Mislukt de bevestiging, dan wordt dat gelogd
 * (zonder persoonsgegevens) en krijgt de bezoeker een eerlijke melding.
 */
export async function confirmContactSubmission(
  submission: ContactSubmission,
  locale: ConfirmationLocale,
  options: { send?: (s: ContactSubmission, l: ConfirmationLocale) => Promise<void>; timeoutMs?: number } = {},
): Promise<boolean> {
  try {
    await withTimeout((options.send ?? sendContactConfirmation)(submission, locale), options.timeoutMs ?? DELIVERY_TIMEOUT_MS);
    return true;
  } catch {
    console.error("[REZA contact] Ontvangstbevestiging aan bezoeker niet verzonden.");
    return false;
  }
}

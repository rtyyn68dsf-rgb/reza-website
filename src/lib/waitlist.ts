/*
 * Wachtlijsten (11-11-2026, verzoek Roberto Djaló).
 *
 * Twee lijsten, één formulier:
 * - "app": periodieke updates over het bouwproces van de REZA Strength Tracker
 *   (features, ontwikkelingen, sneak peeks), tot en met de lancering;
 * - "2028": op de hoogte blijven van de verrassing van 2028.
 *
 * Grondslag is toestemming (art. 6 lid 1 sub a AVG; art. 11.7 Telecommunicatiewet):
 * een los, niet vooraf aangevinkt vakje per lijst. Gevraagd wordt alleen wat
 * nodig is: een e-mailadres, en optioneel een voornaam voor de aanhef.
 *
 * Dit bestand is puur (geen server- of browser-API's), zodat de validatie in
 * tests en in de server action dezelfde is.
 */
export const WAITLIST_TOPICS = ["app", "2028"] as const;
export type WaitlistTopic = (typeof WAITLIST_TOPICS)[number];

/** Versie van de toestemmingstekst; meegegeven aan de Lead Desk. Ophogen bij een inhoudelijke wijziging van die tekst. */
export const WAITLIST_CONSENT_VERSION = "wachtlijst-1.0";

/** Route-hint in de Lead Desk, zodat beide lijsten los te filteren zijn. */
export const WAITLIST_ROUTE_HINT: Record<WaitlistTopic, string> = {
  app: "wachtlijst_strength_tracker",
  "2028": "wachtlijst_2028",
};

export function isWaitlistTopic(value: unknown): value is WaitlistTopic {
  return typeof value === "string" && (WAITLIST_TOPICS as readonly string[]).includes(value);
}

export type WaitlistErrorCode = "required" | "invalidEmail" | "tooLong" | "consent";
export type WaitlistFieldErrors = Partial<Record<"firstName" | "email" | "consent", WaitlistErrorCode>>;

export type WaitlistValues = { firstName: string; email: string; consent: boolean };

export type WaitlistState =
  | { status: "idle" }
  | { status: "error"; errors: WaitlistFieldErrors; formError?: "rateLimited" | "sendFailed"; values: { firstName: string; email: string } }
  | { status: "success"; confirmed: boolean };

export const initialWaitlistState: WaitlistState = { status: "idle" };

/** Bewust ruim: een eenvoudige vormcontrole, de mailprovider is de echte toets. */
const EMAIL = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[a-z]{2,}$/i;

export function validateWaitlist(values: WaitlistValues): WaitlistFieldErrors {
  const errors: WaitlistFieldErrors = {};
  if (values.firstName.length > 60) errors.firstName = "tooLong";
  if (values.email === "") errors.email = "required";
  else if (values.email.length > 254) errors.email = "tooLong";
  else if (!EMAIL.test(values.email)) errors.email = "invalidEmail";
  if (!values.consent) errors.consent = "consent";
  return errors;
}

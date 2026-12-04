/*
 * Kennismakingsformulier personal training (28-11-2026, verzoek David en Roberto).
 *
 * Wie interesse heeft, laat naam en e-mailadres achter, eventueel een
 * telefoonnummer, hoe hij of zij benaderd wil worden en een vrij notitieveld
 * voor verdere vragen. Grondslag: maatregelen op verzoek van de bezoeker
 * voorafgaand aan een overeenkomst (art. 6 lid 1 sub b AVG), zoals in de
 * privacyverklaring (artikel "Het contactformulier"). Geen marketingtoestemming.
 *
 * Dit bestand is puur (geen server- of browser-API's), zodat de validatie in
 * tests en in de server action dezelfde is.
 */
export const CONTACT_VOORKEUREN = ["email", "telefoon", "whatsapp"] as const;
export type ContactVoorkeur = (typeof CONTACT_VOORKEUREN)[number];

export const INTERESSE_FORMULES = ["1-op-1", "1-op-2", "weet-niet"] as const;
export type InteresseFormule = (typeof INTERESSE_FORMULES)[number];

/** Versie van de formuliertekst; meegegeven aan de Lead Desk. */
export const KENNISMAKING_CONSENT_VERSION = "kennismaking-1.0";
export const KENNISMAKING_ROUTE_HINT = "kennismaking_personal_training";

export const KENNISMAKING_LIMITS = { name: 100, email: 254, phone: 30, message: 2000 } as const;

export type KennismakingErrorCode = "required" | "invalidEmail" | "invalidPhone" | "phoneRequired" | "tooLong";
export type KennismakingField = "name" | "email" | "phone" | "message";
export type KennismakingFieldErrors = Partial<Record<KennismakingField, KennismakingErrorCode>>;

export type KennismakingValues = {
  name: string;
  email: string;
  phone: string;
  contactVoorkeur: ContactVoorkeur;
  formule: InteresseFormule | "";
  message: string;
};

export type KennismakingState =
  | { status: "idle" }
  | { status: "error"; errors: KennismakingFieldErrors; formError?: "rateLimited" | "sendFailed"; values: KennismakingValues }
  | { status: "success"; confirmed: boolean };

export const initialKennismakingState: KennismakingState = { status: "idle" };

export const emptyKennismakingValues: KennismakingValues = {
  name: "",
  email: "",
  phone: "",
  contactVoorkeur: "email",
  formule: "",
  message: "",
};

export function isContactVoorkeur(value: unknown): value is ContactVoorkeur {
  return typeof value === "string" && (CONTACT_VOORKEUREN as readonly string[]).includes(value);
}

export function isInteresseFormule(value: unknown): value is InteresseFormule {
  return typeof value === "string" && (INTERESSE_FORMULES as readonly string[]).includes(value);
}

/** Leest de velden uit een formulier; onbekende keuzes vallen terug op de standaard. */
export function readKennismaking(formData: FormData): KennismakingValues {
  const text = (key: string) => String(formData.get(key) ?? "").trim();
  const voorkeur = text("contactVoorkeur");
  const formule = text("formule");
  return {
    name: text("name"),
    email: text("email"),
    phone: text("phone"),
    contactVoorkeur: isContactVoorkeur(voorkeur) ? voorkeur : "email",
    formule: isInteresseFormule(formule) ? formule : "",
    message: text("message"),
  };
}

/** Bewust ruim: een eenvoudige vormcontrole, de mailprovider is de echte toets. */
const EMAIL = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[a-z]{2,}$/i;
/** Cijfers met spaties, streepjes, haakjes en een optionele + vooraan; minstens negen cijfers. */
const PHONE = /^\+?[0-9 ()-]+$/;

export function validateKennismaking(values: KennismakingValues): KennismakingFieldErrors {
  const errors: KennismakingFieldErrors = {};
  if (values.name === "") errors.name = "required";
  else if (values.name.length > KENNISMAKING_LIMITS.name) errors.name = "tooLong";

  if (values.email === "") errors.email = "required";
  else if (values.email.length > KENNISMAKING_LIMITS.email) errors.email = "tooLong";
  else if (!EMAIL.test(values.email)) errors.email = "invalidEmail";

  if (values.phone === "") {
    if (values.contactVoorkeur !== "email") errors.phone = "phoneRequired";
  } else if (values.phone.length > KENNISMAKING_LIMITS.phone) errors.phone = "tooLong";
  else if (!PHONE.test(values.phone) || values.phone.replace(/\D/g, "").length < 9) errors.phone = "invalidPhone";

  if (values.message.length > KENNISMAKING_LIMITS.message) errors.message = "tooLong";
  return errors;
}

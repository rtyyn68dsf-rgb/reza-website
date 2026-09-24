import type { ContactFieldErrors, ContactFormValues } from "@/lib/contact-validation";

/**
 * Losstaand van `contact/actions.ts` omdat een bestand met de
 * `"use server"`-richtlijn uitsluitend async functies mag exporteren —
 * een gewone constante of type-export vanuit zo'n bestand komt op de
 * client als `undefined` binnen (Next.js Server Actions-beperking).
 */
export type ContactFormState = {
  status: "idle" | "success" | "error";
  errors: ContactFieldErrors;
  formError?: string;
  /** Alleen bij success: of de ontvangstbevestiging aan de bezoeker is verzonden. */
  confirmed?: boolean;
  values?: ContactFormValues;
};

export const initialContactFormState: ContactFormState = { status: "idle", errors: {} };

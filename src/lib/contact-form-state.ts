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
  values?: ContactFormValues;
  receiptId?: string;
};

export const initialContactFormState: ContactFormState = { status: "idle", errors: {} };

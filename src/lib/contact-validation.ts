/**
 * Server-side validatie voor het contactformulier (geen los pakket zoals
 * `zod` toegevoegd voor dit ene formulier — sectie 9: "geen grote
 * dependency-stack als die niet nodig is"). Foutcodes worden hier bepaald
 * en pas in de UI-laag naar taal-specifieke tekst vertaald via de
 * dictionary, zodat NL/EN nooit los van elkaar kunnen raken.
 */

export const INTEREST_KEYS = ["pt1op1", "pt1op2", "voeding", "mentaal", "herstel", "anders"] as const;
export type InterestKey = (typeof INTEREST_KEYS)[number];

export function isInterestKey(value: string): value is InterestKey {
  return (INTEREST_KEYS as readonly string[]).includes(value);
}

export type ContactFormValues = {
  name: string;
  email: string;
  phone: string;
  /** Masterdocument V2 §7/§21 (14-08-2026): "kort formulier" met leeftijd. */
  age: string;
  interest: string;
  message: string;
  consent: boolean;
};

export type ContactFieldError = "required" | "invalidEmail" | "tooShort" | "tooLong" | "invalidPhone" | "invalidAge";

export type ContactFieldErrors = Partial<Record<"name" | "email" | "phone" | "age" | "message" | "consent", ContactFieldError>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// Ruim genoeg voor NL/internationale nummers met spaties, haakjes, +.
const PHONE_PATTERN = /^[0-9+()\s-]{6,20}$/;
// Ruime, plausibele bandbreedte — geen harde doelgroepgrens (REZA werkt met
// wie langskomt), alleen bescherming tegen een overduidelijk foutieve invoer.
const MIN_AGE = 12;
const MAX_AGE = 110;

export function validateContactForm(values: ContactFormValues): ContactFieldErrors {
  const errors: ContactFieldErrors = {};

  if (values.name.length < 2) {
    errors.name = values.name.length === 0 ? "required" : "tooShort";
  } else if (values.name.length > 100) {
    errors.name = "tooLong";
  }

  if (values.email.length === 0) {
    errors.email = "required";
  } else if (values.email.length > 254 || !EMAIL_PATTERN.test(values.email)) {
    errors.email = "invalidEmail";
  }

  if (values.phone.length > 0 && !PHONE_PATTERN.test(values.phone)) {
    errors.phone = "invalidPhone";
  }

  if (values.age.length === 0) {
    errors.age = "required";
  } else {
    const parsedAge = Number(values.age);
    if (!Number.isInteger(parsedAge) || parsedAge < MIN_AGE || parsedAge > MAX_AGE) {
      errors.age = "invalidAge";
    }
  }

  if (values.message.length < 10) {
    errors.message = values.message.length === 0 ? "required" : "tooShort";
  } else if (values.message.length > 2000) {
    errors.message = "tooLong";
  }

  if (!values.consent) {
    errors.consent = "required";
  }

  return errors;
}

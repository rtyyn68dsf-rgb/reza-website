"use client";

import Link from "next/link";
import { useActionState, useEffect, useRef, type ReactNode } from "react";
import { useFormStatus } from "react-dom";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/nl";
import { submitContactForm } from "@/app/[locale]/contact/actions";
import { initialContactFormState, type ContactFormState } from "@/lib/contact-form-state";
import type { ContactFieldErrors } from "@/lib/contact-validation";
import { FORM_SUCCESS_EVENT } from "@/components/analytics/AnalyticsConsent";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

/*
 * Proefles- en contactformulier (redesign 14-10-2026, DESIGN.md "Formulier").
 *
 * - Eén kolom; drie inhoudelijk verplichte velden (naam, e-mail, doel) plus
 *   de bestaande privacybevestiging. Telefoon en 1-op-1/1-op-2 zijn optioneel.
 * - Velden 17px (iOS zoomt niet in), randen ≥3:1, labels altijd zichtbaar.
 * - Server action blijft de enige bron van waarheid voor validatie; ingevulde
 *   waarden komen terug in `state.values` en blijven staan bij een fout.
 * - Bij fouten: samenvatting bovenaan met links naar de velden, focus daarheen,
 *   `aria-invalid` en `aria-describedby` per veld.
 * - Conversie-event pas na een geslaagde verzending, zonder formulierinhoud.
 */
const fieldClass =
  "block w-full rounded-[var(--radius-control)] border border-rule-strong bg-background px-4 text-[1.0625rem] text-fg " +
  "placeholder:text-fg-subtle transition-colors duration-[160ms] focus-visible:border-gold focus-visible:outline-2 focus-visible:outline-offset-2 " +
  "aria-[invalid=true]:border-error";

type FieldName = keyof ContactFieldErrors;
const FIELD_ORDER: FieldName[] = ["name", "email", "phone", "message", "consent"];

function FieldError({ id, children }: { id: string; children?: ReactNode }) {
  if (!children) return null;
  return (
    <p id={id} className="mt-2 flex gap-2 text-small font-medium text-error">
      <span aria-hidden="true">!</span>
      {children}
    </p>
  );
}

function SubmitButton({ label, pendingLabel }: { label: string; pendingLabel: string }) {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" size="lg" disabled={pending} aria-disabled={pending} className="w-full sm:w-auto" data-cta="primary" data-cta-surface="form">
      {pending ? pendingLabel : label}
    </Button>
  );
}

export function ContactForm({
  locale,
  dictionary,
  defaultInterest,
  variant = "trial",
}: {
  locale: Locale;
  /** Alleen `contact.form`: dit is een Client Component, dus alles wat hier binnenkomt gaat mee in de HTML. */
  dictionary: { contact: Pick<Dictionary["contact"], "form"> };
  /** Voorselectie, bv. vanuit het Performance Profile (?voorkeur=one|two). */
  defaultInterest?: string;
  /** "trial" = aanvraag gratis proefles (standaard); "contact" = algemene vraag. */
  variant?: "contact" | "trial";
}) {
  const boundAction = submitContactForm.bind(null, locale) as (state: ContactFormState, formData: FormData) => Promise<ContactFormState>;
  const [state, formAction] = useActionState(boundAction, initialContactFormState);
  const { form } = dictionary.contact;
  const isTrial = variant === "trial";
  const summaryRef = useRef<HTMLDivElement>(null);
  const formErrorRef = useRef<HTMLParagraphElement>(null);
  const successRef = useRef<HTMLDivElement>(null);

  const labels = isTrial
    ? { interest: form.trial.interest, options: form.trial.interestOptions as Record<string, string>, message: form.trial.message, placeholder: form.trial.messagePlaceholder, submit: form.trial.submit, successTitle: form.trial.successTitle, successBody: form.trial.successBody }
    : { interest: form.interest, options: form.interestOptions as Record<string, string>, message: form.message, placeholder: form.messagePlaceholder, submit: form.submit, successTitle: form.successTitle, successBody: form.successBody };

  const errors = state.errors;
  const errorFields = FIELD_ORDER.filter((field) => errors[field]);
  const fieldLabel: Record<FieldName, string> = {
    name: form.name,
    email: form.email,
    phone: form.phone,
    message: labels.message,
    consent: form.consentShort,
  };

  // Focus naar de foutsamenvatting of de verzendfout; bij succes naar de bevestiging.
  useEffect(() => {
    if (state.status === "error") {
      if (Object.keys(state.errors).length > 0) summaryRef.current?.focus();
      else if (state.formError) formErrorRef.current?.focus();
    }
    if (state.status === "success") {
      successRef.current?.focus();
      window.dispatchEvent(new Event(FORM_SUCCESS_EVENT));
    }
  }, [state]);

  if (state.status === "success") {
    return (
      <div ref={successRef} tabIndex={-1} role="status" aria-live="polite" className="focus:outline-none">
        <p className="font-display text-h3 text-fg">{labels.successTitle}</p>
        <p className="label mt-6">{form.successNextLabel}</p>
        <p className="mt-2 measure text-fg-muted">{labels.successBody}</p>
        <p className="mt-4 text-small text-fg-subtle">{state.confirmed ? form.confirmationSent : form.confirmationFailed}</p>
      </div>
    );
  }

  const describedBy = (field: FieldName, extra?: string) =>
    [errors[field] ? `${field}-error` : null, extra].filter(Boolean).join(" ") || undefined;
  const errorText = (field: FieldName) => (errors[field] ? form.errors[errors[field]!] : undefined);
  const selectedInterest = state.values?.interest ?? defaultInterest ?? "";

  return (
    <form action={formAction} noValidate className="grid gap-7">
      {errorFields.length > 0 ? (
        <div ref={summaryRef} tabIndex={-1} aria-labelledby="form-error-summary" className="border-l-2 border-error pl-5 focus:outline-none">
          <p id="form-error-summary" className="font-semibold text-fg">{form.errorSummaryTitle}</p>
          <p className="mt-1 text-small text-fg-muted">{form.errorSummaryLead}</p>
          <ul className="mt-2 grid gap-1">
            {errorFields.map((field) => (
              <li key={field}>
                <a href={`#${field}`} className="link text-small">
                  {fieldLabel[field]}: {errorText(field)}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ) : null}

      {/* Honeypot: visueel verborgen (niet display:none), voor mensen onbereikbaar. */}
      <div className="absolute h-px w-px overflow-hidden" style={{ clip: "rect(0 0 0 0)" }} aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      {isTrial ? <input type="hidden" name="request" value="proefles" /> : null}

      <p className="text-small text-fg-subtle">{form.requiredNote}</p>

      <div>
        <label htmlFor="name" className="block font-semibold text-fg">
          {form.name}
        </label>
        <input id="name" name="name" type="text" required autoComplete="name" maxLength={100} defaultValue={state.values?.name}
          aria-invalid={errors.name ? true : undefined} aria-describedby={describedBy("name")} className={cn(fieldClass, "mt-2 h-[3.25rem]")} />
        <FieldError id="name-error">{errorText("name")}</FieldError>
      </div>

      <div>
        <label htmlFor="email" className="block font-semibold text-fg">
          {form.email}
        </label>
        <input id="email" name="email" type="email" inputMode="email" required autoComplete="email" maxLength={254} spellCheck={false}
          defaultValue={state.values?.email} aria-invalid={errors.email ? true : undefined} aria-describedby={describedBy("email")} className={cn(fieldClass, "mt-2 h-[3.25rem]")} />
        <FieldError id="email-error">{errorText("email")}</FieldError>
      </div>

      <div>
        <label htmlFor="phone" className="block font-semibold text-fg">
          {form.phone} <span className="font-normal text-fg-subtle">({form.optionalLabel})</span>
        </label>
        <input id="phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" maxLength={20} defaultValue={state.values?.phone}
          aria-invalid={errors.phone ? true : undefined} aria-describedby={describedBy("phone")} className={cn(fieldClass, "mt-2 h-[3.25rem]")} />
        <FieldError id="phone-error">{errorText("phone")}</FieldError>
      </div>

      {isTrial ? (
        <fieldset>
          <legend className="font-semibold text-fg">
            {labels.interest} <span className="font-normal text-fg-subtle">({form.optionalLabel})</span>
          </legend>
          <div className="mt-2 grid gap-2">
            {Object.entries(labels.options).map(([key, label]) => (
              <label key={key}
                className="flex min-h-[3.25rem] cursor-pointer items-center gap-3 rounded-[var(--radius-control)] border border-rule-strong px-4 text-[1.0625rem] text-fg transition-colors duration-[160ms] has-[:checked]:border-gold has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-gold">
                <input type="radio" name="interest" value={key} defaultChecked={selectedInterest === key} className="h-5 w-5 shrink-0 accent-[var(--gold)] focus-visible:outline-none" />
                {label}
              </label>
            ))}
          </div>
        </fieldset>
      ) : (
        <div>
          <label htmlFor="interest" className="block font-semibold text-fg">
            {labels.interest} <span className="font-normal text-fg-subtle">({form.optionalLabel})</span>
          </label>
          <select id="interest" name="interest" defaultValue={selectedInterest} className={cn(fieldClass, "mt-2 h-[3.25rem]")}>
            <option value="">{form.interestPlaceholder}</option>
            {Object.entries(labels.options).map(([key, label]) => (
              <option key={key} value={key}>
                {label}
              </option>
            ))}
          </select>
        </div>
      )}

      <div>
        <label htmlFor="message" className="block font-semibold text-fg">
          {labels.message}
        </label>
        <p id="message-hint" className="mt-1 text-small text-fg-subtle">
          {form.messageHint}
        </p>
        <textarea id="message" name="message" required minLength={10} maxLength={2000} rows={5} placeholder={labels.placeholder}
          defaultValue={state.values?.message} aria-invalid={errors.message ? true : undefined} aria-describedby={describedBy("message", "message-hint")}
          className={cn(fieldClass, "mt-2 py-3 leading-relaxed")} />
        <FieldError id="message-error">{errorText("message")}</FieldError>
      </div>

      <div>
        <label htmlFor="consent" className="flex cursor-pointer items-start gap-3 text-small text-fg-muted">
          <input id="consent" name="consent" type="checkbox" required defaultChecked={state.values?.consent}
            aria-invalid={errors.consent ? true : undefined} aria-describedby={describedBy("consent")}
            className="mt-0.5 h-5 w-5 shrink-0 accent-[var(--gold)]" />
          <span>{form.consent}</span>
        </label>
        <p className="mt-2 pl-8 text-small">
          <Link href={`/${locale}/privacy`} className="link">
            {form.privacyLinkLabel}
          </Link>
        </p>
        <FieldError id="consent-error">{errorText("consent")}</FieldError>
      </div>

      {state.formError ? (
        <p ref={formErrorRef} tabIndex={-1} role="alert" className="border-l-2 border-error pl-5 font-medium text-error focus:outline-none">
          {state.formError}
        </p>
      ) : null}

      <div>
        <SubmitButton label={labels.submit} pendingLabel={form.submitting} />
      </div>
    </form>
  );
}

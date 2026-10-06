"use client";

import { useActionState, type ReactNode } from "react";
import { useFormStatus } from "react-dom";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/nl";
import { submitContactForm } from "@/app/[locale]/contact/actions";
import { initialContactFormState, type ContactFormState } from "@/lib/contact-form-state";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

/*
 * Zelfde randbehandeling als Card/Button (--radius-control, zie
 * globals.css) en dezelfde interactive-motion/focus-ring als de rest van
 * het design system — velden ogen daardoor bij hetzelfde warme,
 * consistente afrondingsritme in plaats van scherpe losse hoeken.
 */
const fieldClass =
  "interactive-motion w-full rounded-[var(--radius-control)] border border-border bg-background px-4 py-3 text-[0.9375rem] " +
  "text-foreground placeholder:text-subtle-foreground focus-visible:border-gold-border focus-visible:outline-none " +
  "focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-surface";

function Field({
  label,
  htmlFor,
  optionalLabel,
  error,
  children,
}: {
  label: string;
  htmlFor: string;
  optionalLabel?: string;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className="text-[0.9375rem] font-medium text-foreground">
        {label}
        {optionalLabel ? <span className="text-subtle-foreground font-normal"> ({optionalLabel})</span> : null}
      </label>
      <div className="mt-2">{children}</div>
      {error ? (
        <p className="mt-1.5 text-[0.8125rem] text-error" role="alert">
          {error}
        </p>
      ) : null}
    </div>
  );
}

function SubmitButton({ label, pendingLabel }: { label: string; pendingLabel: string }) {
  // useFormStatus moet in een kind van <form> staan om de eigen
  // pending-status van dít formulier te lezen.
  const { pending } = useFormStatus();
  return (
    <Button type="submit" variant="primary" size="lg" disabled={pending} className="mt-1 w-full justify-center">
      {pending ? pendingLabel : label}
    </Button>
  );
}

export function ContactForm({
  locale,
  dictionary,
  defaultInterest,
  variant = "contact",
}: {
  locale: Locale;
  dictionary: Dictionary;
  /** Voorselectie, bv. vanuit het Performance Profile (?voorkeur=one|two). */
  defaultInterest?: string;
  /**
   * "trial" (6 oktober 2026): hetzelfde formulier als aanvraag voor een
   * gratis proefles. Zelfde server action, validatie en aflevering; alleen
   * labels, keuzes en knoptekst verschillen, en de aanvraag wordt in de
   * e-mail als proefles gemarkeerd.
   */
  variant?: "contact" | "trial";
}) {
  const boundAction = submitContactForm.bind(null, locale) as (
    state: ContactFormState,
    formData: FormData,
  ) => Promise<ContactFormState>;
  const [state, formAction] = useActionState(boundAction, initialContactFormState);
  const { form } = dictionary.contact;
  const isTrial = variant === "trial";
  const labels = isTrial
    ? {
        interest: form.trial.interest,
        interestPlaceholder: form.trial.interestPlaceholder,
        interestOptions: form.trial.interestOptions as Record<string, string>,
        message: form.trial.message,
        messagePlaceholder: form.trial.messagePlaceholder,
        submit: form.trial.submit,
        successTitle: form.trial.successTitle,
      }
    : {
        interest: form.interest,
        interestPlaceholder: form.interestPlaceholder,
        interestOptions: form.interestOptions as Record<string, string>,
        message: form.message,
        messagePlaceholder: form.messagePlaceholder,
        submit: form.submit,
        successTitle: form.successTitle,
      };

  if (state.status === "success") {
    return (
      <div role="status" aria-live="polite" className="py-2">
        <p className="text-lead !text-foreground">{labels.successTitle}</p>
        <p className="mt-2 text-muted-foreground">{form.successBody}</p>
        <p className="mt-2 text-sm text-muted-foreground">
          {state.confirmed ? form.confirmationSent : form.confirmationFailed}
        </p>
      </div>
    );
  }

  return (
    <form action={formAction} noValidate aria-describedby={state.formError ? "contact-form-error" : undefined} className="grid gap-5">
      {/*
       * Honeypot-veld: visueel verborgen voor mensen (niet display:none —
       * sommige eenvoudige bots negeren dat), maar wel aanwezig en
       * invulbaar in de DOM. Een ingevulde waarde betekent vrijwel zeker
       * een bot; de server action verwerkt dat geval stil (zie actions.ts).
       */}
      <div className="absolute h-px w-px overflow-hidden" style={{ clip: "rect(0 0 0 0)" }} aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>
      {isTrial ? <input type="hidden" name="request" value="proefles" /> : null}

      <Field label={form.name} htmlFor="name" error={state.errors.name && form.errors[state.errors.name]}>
        <input id="name" name="name" type="text" required autoComplete="name" maxLength={100} defaultValue={state.values?.name} className={fieldClass} />
      </Field>

      <Field label={form.email} htmlFor="email" error={state.errors.email && form.errors[state.errors.email]}>
        <input id="email" name="email" type="email" required autoComplete="email" maxLength={254} defaultValue={state.values?.email} className={fieldClass} />
      </Field>

      <Field
        label={form.phone}
        htmlFor="phone"
        optionalLabel={form.optionalLabel}
        error={state.errors.phone && form.errors[state.errors.phone]}
      >
        <input id="phone" name="phone" type="tel" autoComplete="tel" maxLength={20} defaultValue={state.values?.phone} className={fieldClass} />
      </Field>

      <Field label={labels.interest} htmlFor="interest" optionalLabel={form.optionalLabel}>
        <select id="interest" name="interest" defaultValue={state.values?.interest ?? defaultInterest ?? ""} className={cn(fieldClass, "appearance-none")}>
          <option value="">{labels.interestPlaceholder}</option>
          {Object.entries(labels.interestOptions).map(([key, label]) => (
            <option key={key} value={key}>
              {label}
            </option>
          ))}
        </select>
      </Field>

      <Field label={labels.message} htmlFor="message" error={state.errors.message && form.errors[state.errors.message]}>
        <textarea
          id="message"
          name="message"
          required
          minLength={10}
          maxLength={2000}
          rows={5}
          placeholder={labels.messagePlaceholder}
          defaultValue={state.values?.message}
          className={fieldClass}
        />
      </Field>

      <label htmlFor="consent" className="flex items-start gap-3 text-[0.8125rem] leading-relaxed text-muted-foreground">
        <input
          id="consent"
          name="consent"
          type="checkbox"
          required
          defaultChecked={state.values?.consent}
          className="mt-0.5 h-4 w-4 shrink-0 accent-gold"
          aria-describedby={state.errors.consent ? "consent-error" : undefined}
        />
        <span>{form.consent}</span>
      </label>
      {state.errors.consent ? (
        <p id="consent-error" className="-mt-3 text-[0.8125rem] text-error" role="alert">
          {form.errors[state.errors.consent]}
        </p>
      ) : null}

      {state.formError ? (
        <p id="contact-form-error" className="text-[0.8125rem] text-error" role="alert">
          {state.formError}
        </p>
      ) : null}

      <SubmitButton label={labels.submit} pendingLabel={form.submitting} />
    </form>
  );
}

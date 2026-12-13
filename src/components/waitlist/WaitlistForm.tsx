"use client";

import Link from "next/link";
import { useActionState, useEffect, useId, useRef } from "react";
import { useFormStatus } from "react-dom";
import type { Locale } from "@/i18n/config";
import type { WaitlistLabels } from "@/components/waitlist/waitlist-labels";
import { joinWaitlist } from "@/lib/waitlist-action";
import { initialWaitlistState, type WaitlistState, type WaitlistTopic } from "@/lib/waitlist";
import { WAITLIST_EVENT } from "@/components/analytics/AnalyticsConsent";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

/*
 * Wachtlijstformulier (11-11-2026). Eén component voor beide lijsten
 * ("app" en "2028"). Bewust kort: e-mail verplicht, voornaam optioneel, een
 * los toestemmingsvakje dat nooit vooraf is aangevinkt.
 *
 * Toegankelijkheid zoals het vorige formulier (DESIGN.md "Formulier"): labels
 * altijd zichtbaar, velden 17px (iOS zoomt niet in), `aria-invalid` en
 * `aria-describedby` per veld, focus naar de eerste fout of de bevestiging.
 * Dit is een Client Component: het krijgt alleen het woordenboekdeel dat het
 * nodig heeft, nooit het hele woordenboek.
 */
const fieldClass =
  "mt-1.5 block h-12 w-full rounded-[var(--radius-control)] border border-rule-strong bg-background px-4 text-[1.0625rem] text-fg " +
  "placeholder:text-fg-subtle transition-colors duration-[160ms] focus-visible:border-gold aria-[invalid=true]:border-error";


function Submit({ label, pendingLabel, emphasis }: { label: string; pendingLabel: string; emphasis: boolean }) {
  const { pending } = useFormStatus();
  return (
    <Button
      type="submit"
      variant={emphasis ? "primary" : "secondary"}
      disabled={pending}
      aria-disabled={pending}
      className="w-full sm:w-auto"
      data-cta={emphasis ? "primary" : "secondary"}
      data-cta-surface="waitlist"
    >
      {pending ? pendingLabel : label}
    </Button>
  );
}

function FieldError({ id, children }: { id: string; children?: string }) {
  if (!children) return null;
  return (
    <p id={id} className="mt-2 flex gap-2 text-small font-medium text-error">
      <span aria-hidden="true">!</span>
      {children}
    </p>
  );
}

export function WaitlistForm({
  locale,
  topic,
  labels,
  emphasis = false,
  className,
}: {
  locale: Locale;
  topic: WaitlistTopic;
  labels: WaitlistLabels;
  /** true: gouden knop (de primaire actie van die pagina); anders een neutrale knop. */
  emphasis?: boolean;
  className?: string;
}) {
  const action = joinWaitlist.bind(null, locale, topic) as (state: WaitlistState, formData: FormData) => Promise<WaitlistState>;
  const [state, formAction] = useActionState(action, initialWaitlistState);
  const id = useId();
  const ids = { firstName: `${id}-voornaam`, email: `${id}-email`, consent: `${id}-toestemming`, note: `${id}-uitleg`, formError: `${id}-fout` };
  const emailRef = useRef<HTMLInputElement>(null);
  const consentRef = useRef<HTMLInputElement>(null);
  const formErrorRef = useRef<HTMLParagraphElement>(null);
  const successRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (state.status === "success") {
      successRef.current?.focus();
      window.dispatchEvent(new CustomEvent(WAITLIST_EVENT, { detail: topic }));
    }
    if (state.status === "error") {
      if (state.errors.email) emailRef.current?.focus();
      else if (state.errors.consent) consentRef.current?.focus();
      else if (state.formError) formErrorRef.current?.focus();
    }
  }, [state, topic]);

  if (state.status === "success") {
    return (
      <div ref={successRef} tabIndex={-1} role="status" aria-live="polite" className={cn("border-l-2 border-gold pl-5 focus:outline-none", className)}>
        <p className="font-display text-h4 text-fg">{labels.successTitle}</p>
        <p className="mt-2 text-fg-muted">{labels.copy.successBody}</p>
        <p className="mt-3 text-small text-fg-subtle">{state.confirmed ? labels.confirmationSent : labels.confirmationFailed}</p>
      </div>
    );
  }

  const errors = state.status === "error" ? state.errors : {};
  const values = state.status === "error" ? state.values : { firstName: "", email: "" };
  const formError = state.status === "error" && state.formError ? labels.errors[state.formError] : undefined;
  const describedBy = (field: "firstName" | "email" | "consent", extra?: string) =>
    [errors[field] ? `${ids[field]}-fout` : null, extra].filter(Boolean).join(" ") || undefined;

  return (
    <form action={formAction} noValidate className={cn("grid gap-5", className)}>
      {/* Honeypot: visueel verborgen (niet display:none), voor mensen onbereikbaar. */}
      <div className="absolute h-px w-px overflow-hidden" style={{ clip: "rect(0 0 0 0)" }} aria-hidden="true">
        <label htmlFor={`${id}-website`}>Website</label>
        <input id={`${id}-website`} name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid gap-5 sm:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
        <div>
          <label htmlFor={ids.firstName} className="label">
            {labels.firstNameLabel} <span className="font-normal normal-case tracking-normal text-fg-subtle">({labels.optionalLabel})</span>
          </label>
          <input
            id={ids.firstName}
            name="firstName"
            type="text"
            autoComplete="given-name"
            defaultValue={values.firstName}
            maxLength={60}
            aria-invalid={errors.firstName ? true : undefined}
            aria-describedby={describedBy("firstName")}
            className={fieldClass}
          />
          <FieldError id={`${ids.firstName}-fout`}>{errors.firstName ? labels.errors[errors.firstName] : undefined}</FieldError>
        </div>
        <div>
          <label htmlFor={ids.email} className="label">
            {labels.emailLabel}
          </label>
          <input
            ref={emailRef}
            id={ids.email}
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            required
            placeholder={labels.emailPlaceholder}
            defaultValue={values.email}
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={describedBy("email")}
            className={fieldClass}
          />
          <FieldError id={`${ids.email}-fout`}>{errors.email ? labels.errors[errors.email] : undefined}</FieldError>
        </div>
      </div>

      <div>
        <div className="flex items-start gap-3">
          <input
            ref={consentRef}
            id={ids.consent}
            name="consent"
            type="checkbox"
            required
            aria-invalid={errors.consent ? true : undefined}
            aria-describedby={describedBy("consent", ids.note)}
            className="mt-0.5 h-6 w-6 shrink-0 cursor-pointer accent-[var(--gold)]"
          />
          <label htmlFor={ids.consent} className="cursor-pointer text-small text-fg">
            {labels.copy.consent}
          </label>
        </div>
        <FieldError id={`${ids.consent}-fout`}>{errors.consent ? labels.errors[errors.consent] : undefined}</FieldError>
      </div>

      {formError ? (
        <p ref={formErrorRef} id={ids.formError} tabIndex={-1} role="alert" className="border-l-2 border-error pl-4 text-small text-fg focus:outline-none">
          {formError}
        </p>
      ) : null}

      <div className="flex flex-col items-start gap-3">
        <Submit label={labels.copy.submit} pendingLabel={labels.submitting} emphasis={emphasis} />
        <p id={ids.note} className="text-meta text-fg-subtle">
          {labels.privacyNote}{" "}
          <Link href={`/${locale}/privacy`} className="link -my-3 inline-flex min-h-11 items-center">
            {labels.privacyLinkLabel}
          </Link>
        </p>
      </div>
    </form>
  );
}


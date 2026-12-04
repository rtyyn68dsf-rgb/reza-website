"use client";

import Link from "next/link";
import { useActionState, useEffect, useId, useRef } from "react";
import { useFormStatus } from "react-dom";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/nl";
import { requestKennismaking } from "@/lib/kennismaking-action";
import {
  CONTACT_VOORKEUREN,
  emptyKennismakingValues,
  INTERESSE_FORMULES,
  initialKennismakingState,
  KENNISMAKING_LIMITS,
  type KennismakingField,
  type KennismakingState,
} from "@/lib/kennismaking";
import { KENNISMAKING_EVENT } from "@/components/analytics/AnalyticsConsent";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

/*
 * Kennismakingsformulier personal training (28-11-2026). Verplicht zijn alleen
 * naam en e-mailadres; telefoon wordt verplicht zodra iemand kiest voor
 * bellen of WhatsApp. Toegankelijkheid zoals de wachtlijst (DESIGN.md §8):
 * labels altijd zichtbaar, velden 17px, `aria-invalid` en `aria-describedby`
 * per veld, focus naar de eerste fout of naar de bevestiging.
 * Client Component: krijgt alleen het woordenboekdeel dat het nodig heeft.
 */
export type KennismakingLabels = Dictionary["personalTraining"]["form"];

const fieldClass =
  "mt-1.5 block w-full rounded-[var(--radius-control)] border border-rule-strong bg-background px-4 text-[1.0625rem] text-fg " +
  "placeholder:text-fg-subtle transition-colors duration-[160ms] focus-visible:border-gold aria-[invalid=true]:border-error";

const FIELD_ORDER: KennismakingField[] = ["name", "email", "phone", "message"];

function Submit({ label, pendingLabel }: { label: string; pendingLabel: string }) {
  const { pending } = useFormStatus();
  return (
    <Button
      type="submit"
      variant="primary"
      disabled={pending}
      aria-disabled={pending}
      className="w-full sm:w-auto"
      data-cta="primary"
      data-cta-surface="kennismaking"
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

function Optional({ label }: { label: string }) {
  return <span className="font-normal text-fg-subtle">({label})</span>;
}

export function KennismakingForm({ locale, labels, className }: { locale: Locale; labels: KennismakingLabels; className?: string }) {
  const action = requestKennismaking.bind(null, locale) as (state: KennismakingState, formData: FormData) => Promise<KennismakingState>;
  const [state, formAction] = useActionState(action, initialKennismakingState);
  const id = useId();
  const ids = {
    name: `${id}-naam`,
    email: `${id}-email`,
    phone: `${id}-telefoon`,
    message: `${id}-bericht`,
    phoneHint: `${id}-telefoon-uitleg`,
    messageHint: `${id}-bericht-uitleg`,
    note: `${id}-privacy`,
  };
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);
  const formErrorRef = useRef<HTMLParagraphElement>(null);
  const successRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (state.status === "success") {
      successRef.current?.focus();
      window.dispatchEvent(new CustomEvent(KENNISMAKING_EVENT));
    }
    if (state.status === "error") {
      const first = FIELD_ORDER.find((field) => state.errors[field]);
      const target = { name: nameRef, email: emailRef, phone: phoneRef, message: messageRef };
      if (first) target[first].current?.focus();
      else if (state.formError) formErrorRef.current?.focus();
    }
  }, [state]);

  if (state.status === "success") {
    return (
      <div ref={successRef} tabIndex={-1} role="status" aria-live="polite" className={cn("border-l-2 border-gold pl-5 focus:outline-none", className)}>
        <p className="font-display text-h4 text-fg">{labels.successTitle}</p>
        <p className="mt-2 text-fg-muted">{labels.successBody}</p>
        <p className="mt-3 text-small text-fg-subtle">{state.confirmed ? labels.confirmationSent : labels.confirmationFailed}</p>
      </div>
    );
  }

  const errors = state.status === "error" ? state.errors : {};
  const values = state.status === "error" ? state.values : emptyKennismakingValues;
  const formError = state.status === "error" && state.formError ? labels.errors[state.formError] : undefined;
  const errorText = (field: KennismakingField) => (errors[field] ? labels.errors[errors[field]] : undefined);
  const describedBy = (field: KennismakingField, extra?: string) =>
    [errors[field] ? `${ids[field]}-fout` : null, extra].filter(Boolean).join(" ") || undefined;

  return (
    <form action={formAction} noValidate className={cn("grid gap-6", className)}>
      {/* Honeypot: visueel verborgen (niet display:none), voor mensen onbereikbaar. */}
      <div className="absolute h-px w-px overflow-hidden" style={{ clip: "rect(0 0 0 0)" }} aria-hidden="true">
        <label htmlFor={`${id}-website`}>Website</label>
        <input id={`${id}-website`} name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <div>
          <label htmlFor={ids.name} className="label">
            {labels.nameLabel}
          </label>
          <input
            ref={nameRef}
            id={ids.name}
            name="name"
            type="text"
            autoComplete="name"
            required
            maxLength={KENNISMAKING_LIMITS.name}
            defaultValue={values.name}
            aria-invalid={errors.name ? true : undefined}
            aria-describedby={describedBy("name")}
            className={cn(fieldClass, "h-[52px]")}
          />
          <FieldError id={`${ids.name}-fout`}>{errorText("name")}</FieldError>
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
            maxLength={KENNISMAKING_LIMITS.email}
            placeholder={labels.emailPlaceholder}
            defaultValue={values.email}
            aria-invalid={errors.email ? true : undefined}
            aria-describedby={describedBy("email")}
            className={cn(fieldClass, "h-[52px]")}
          />
          <FieldError id={`${ids.email}-fout`}>{errorText("email")}</FieldError>
        </div>
      </div>

      <fieldset>
        <legend className="label">{labels.contactLegend}</legend>
        <div className="mt-2 flex flex-wrap gap-3">
          {CONTACT_VOORKEUREN.map((option) => (
            <label
              key={option}
              className="flex min-h-12 cursor-pointer items-center gap-3 rounded-[var(--radius-control)] border border-rule-strong px-4 text-fg has-[:checked]:border-gold"
            >
              <input
                type="radio"
                name="contactVoorkeur"
                value={option}
                defaultChecked={values.contactVoorkeur === option}
                className="h-5 w-5 cursor-pointer accent-[var(--gold)]"
              />
              {labels.contactOptions[option]}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="max-w-sm">
        <label htmlFor={ids.phone} className="label">
          {labels.phoneLabel} <Optional label={labels.optionalLabel} />
        </label>
        <input
          ref={phoneRef}
          id={ids.phone}
          name="phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          maxLength={KENNISMAKING_LIMITS.phone}
          defaultValue={values.phone}
          aria-invalid={errors.phone ? true : undefined}
          aria-describedby={describedBy("phone", ids.phoneHint)}
          className={cn(fieldClass, "h-[52px]")}
        />
        <p id={ids.phoneHint} className="mt-2 text-meta text-fg-subtle">
          {labels.phoneHint}
        </p>
        <FieldError id={`${ids.phone}-fout`}>{errorText("phone")}</FieldError>
      </div>

      <fieldset>
        <legend className="label">
          {labels.formuleLegend} <Optional label={labels.optionalLabel} />
        </legend>
        <div className="mt-2 flex flex-wrap gap-3">
          {INTERESSE_FORMULES.map((option) => (
            <label
              key={option}
              className="flex min-h-12 cursor-pointer items-center gap-3 rounded-[var(--radius-control)] border border-rule-strong px-4 text-fg has-[:checked]:border-gold"
            >
              <input
                type="radio"
                name="formule"
                value={option}
                defaultChecked={values.formule === option}
                className="h-5 w-5 cursor-pointer accent-[var(--gold)]"
              />
              {labels.formuleOptions[option]}
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <label htmlFor={ids.message} className="label">
          {labels.messageLabel} <Optional label={labels.optionalLabel} />
        </label>
        <textarea
          ref={messageRef}
          id={ids.message}
          name="message"
          rows={5}
          maxLength={KENNISMAKING_LIMITS.message}
          defaultValue={values.message}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={describedBy("message", ids.messageHint)}
          className={cn(fieldClass, "py-3")}
        />
        <p id={ids.messageHint} className="mt-2 text-meta text-fg-subtle">
          {labels.messageHint}
        </p>
        <FieldError id={`${ids.message}-fout`}>{errorText("message")}</FieldError>
      </div>

      {formError ? (
        <p ref={formErrorRef} tabIndex={-1} role="alert" className="border-l-2 border-error pl-4 text-small text-fg focus:outline-none">
          {formError}
        </p>
      ) : null}

      <div className="flex flex-col items-start gap-3">
        <Submit label={labels.submit} pendingLabel={labels.submitting} />
        <p id={ids.note} className="text-meta text-fg-subtle">
          {labels.privacyNote}{" "}
          <Link href={`/${locale}/privacy`} className="link">
            {labels.privacyLinkLabel}
          </Link>
        </p>
      </div>
    </form>
  );
}

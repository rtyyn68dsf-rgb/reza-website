import type { Dictionary } from "@/i18n/dictionaries/nl";

/*
 * Vooruitblik op het inlogscherm van de REZA-app (4 september 2026).
 *
 * Bewust het inlogscherm en niet een trainings- of voedingsoverzicht. De
 * contentregel voor deze site is dat onbevestigde appfuncties niet als
 * beschikbaar getoond worden, en dat er geen gezondheidsclaims of cijfers
 * verzonnen worden. Een inlogscherm toont de deur en niets erachter: geen
 * verzonnen client, geen verzonnen trainingsdata, geen schermen die
 * suggereren dat een functie al af is.
 *
 * Statische weergave, geen formulier: geen `<input>`-elementen die de
 * indruk wekken dat er nu al ingelogd kan worden.
 */
export function AppLoginScreen({ t }: { t: Dictionary["appLaunch"] }) {
  const s = t.screen;
  return (
    <div className="flex h-full min-h-[520px] flex-col justify-between py-6 text-left">
      <div className="flex flex-col items-center gap-2 pt-8">
        <span className="text-lg font-semibold tracking-[0.02em] text-foreground">
          REZA
        </span>
        <span className="text-[0.625rem] uppercase tracking-[0.18em] text-subtle-foreground">
          {s.portal}
        </span>
      </div>

      <div className="space-y-3 px-1">
        <div className="space-y-1.5">
          <span className="block text-[0.625rem] uppercase tracking-[0.14em] text-subtle-foreground">
            {s.emailLabel}
          </span>
          <div className="flex h-10 items-center rounded-sm border border-border px-3">
            <span className="text-[0.8125rem] text-subtle-foreground">
              {s.emailPlaceholder}
            </span>
          </div>
        </div>

        <div className="space-y-1.5">
          <span className="block text-[0.625rem] uppercase tracking-[0.14em] text-subtle-foreground">
            {s.passwordLabel}
          </span>
          <div className="flex h-10 items-center justify-between rounded-sm border border-border px-3">
            <span className="text-[0.8125rem] tracking-[0.35em] text-subtle-foreground">
              &bull;&bull;&bull;&bull;&bull;&bull;&bull;&bull;
            </span>
            <span className="text-[0.625rem] text-subtle-foreground">
              {s.show}
            </span>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="flex h-11 items-center justify-center rounded-sm border border-gold-border bg-gold/10 text-[0.8125rem] font-medium text-gold"
        >
          {s.signIn}
        </div>

        <p className="pt-1 text-center text-[0.6875rem] text-subtle-foreground">
          {s.forgot}
        </p>
      </div>

      <div className="space-y-3 px-1 pb-2">
        <div className="rounded-sm border border-gold-hairline px-3 py-2.5 text-center">
          <span className="text-[0.6875rem] leading-snug text-muted-foreground">
            {s.available}
          </span>
        </div>
        <p className="text-center text-[0.625rem] uppercase tracking-[0.14em] text-subtle-foreground">
          {s.preview}
        </p>
      </div>
    </div>
  );
}

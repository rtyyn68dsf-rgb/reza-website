import type { Dictionary } from "@/i18n/dictionaries/nl";

/*
 * Vooruitblik op het inlogscherm van de REZA-app (4 september 2026).
 * Bewust het inlogscherm: dat toont de deur en niets erachter — geen
 * verzonnen client, geen trainingsdata, geen functie die nog niet af is.
 * Statische weergave zonder `<input>`-elementen; de hele vooruitblik is
 * voor schermlezers één afbeelding met een beschrijvend label (zie AppPreview).
 */
export function AppLoginScreen({ t }: { t: Dictionary["appLaunch"] }) {
  const s = t.screen;
  return (
    <div aria-hidden="true" className="flex h-full min-h-[29rem] flex-col justify-between py-6 text-left">
      <div className="flex flex-col items-center gap-1.5 pt-6">
        <span className="text-[1.0625rem] font-semibold tracking-[0.22em] text-fg">REZA</span>
        <span className="text-[0.75rem] text-fg-subtle">{s.portal}</span>
      </div>

      <div className="space-y-3">
        <div className="space-y-1.5">
          <span className="block text-[0.75rem] text-fg-subtle">{s.emailLabel}</span>
          <div className="flex h-10 items-center rounded-[var(--radius-control)] border border-rule-strong px-3">
            <span className="text-[0.8125rem] text-fg-subtle">{s.emailPlaceholder}</span>
          </div>
        </div>
        <div className="space-y-1.5">
          <span className="block text-[0.75rem] text-fg-subtle">{s.passwordLabel}</span>
          <div className="flex h-10 items-center justify-between rounded-[var(--radius-control)] border border-rule-strong px-3">
            <span className="text-[0.8125rem] tracking-[0.35em] text-fg-subtle">&bull;&bull;&bull;&bull;&bull;&bull;&bull;&bull;</span>
            <span className="text-[0.6875rem] text-fg-subtle">{s.show}</span>
          </div>
        </div>
        <div className="flex h-11 items-center justify-center rounded-[var(--radius-control)] border border-gold text-[0.8125rem] font-semibold text-gold">{s.signIn}</div>
        <p className="pt-1 text-center text-[0.75rem] text-fg-subtle">{s.forgot}</p>
      </div>

      <div className="space-y-2">
        <div className="rounded-[var(--radius-control)] border border-rule px-3 py-2.5 text-center text-[0.75rem] text-fg-muted">{s.available}</div>
        <p className="text-center text-[0.6875rem] text-fg-subtle">{s.preview}</p>
      </div>
    </div>
  );
}

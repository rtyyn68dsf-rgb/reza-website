import type { Locale } from "@/i18n/config";

/*
 * Illustratie van een prestatieprofiel. Kwaliteitsronde 23-09-2026: de
 * eerdere versie toonde "Live protocol", "Readiness 87/100" en
 * "Adaptatie +12%" zonder bron of gebruiker; dat oogt als echte meetdata
 * en botst met de regel "geen verzonnen telemetrie of gezondheidscijfers".
 * Het beeld blijft, nu uitdrukkelijk als voorbeeld en zonder getallen.
 */
const copy = {
  nl: {
    title: "Prestatieprofiel",
    tag: "Voorbeeld",
    aria: "Voorbeeld van een prestatieprofiel voor kracht, vermogen, herstel, mobiliteit en capaciteit",
    axes: ["Kracht", "Vermogen", "Herstel", "Mobiliteit", "Capaciteit"],
    caption: "Illustratie, geen meetgegevens. Uw eigen profiel ontstaat uit de metingen tijdens de begeleiding.",
  },
  en: {
    title: "Performance profile",
    tag: "Example",
    aria: "Example of a performance profile for strength, power, recovery, mobility and capacity",
    axes: ["Strength", "Power", "Recovery", "Mobility", "Capacity"],
    caption: "Illustration, not measured data. Your own profile is built from the measurements taken during coaching.",
  },
} as const;

export function PerformanceMatrix({ locale = "nl" }: { locale?: Locale }) {
  const t = copy[locale === "en" ? "en" : "nl"];
  return (
    <div className="clinical-panel relative min-h-[31rem] overflow-hidden p-4 shadow-[0_40px_100px_rgb(0_0_0_/_0.24)] sm:p-5">
      <div className="absolute left-[26%] top-[25%] h-56 w-56 rounded-full bg-sage/[0.08] blur-[55px]" aria-hidden="true" />
      <div className="mono-label relative z-10 flex items-center justify-between border-b border-border pb-4 text-subtle-foreground">
        <span>{t.title}</span>
        <span className="text-sage">{t.tag}</span>
      </div>

      <div className="relative z-10 mx-auto grid h-[22rem] max-w-[25rem] place-items-center" role="img" aria-label={t.aria}>
        <svg viewBox="0 0 360 320" className="w-[90%] overflow-visible" aria-hidden="true">
          <g fill="none" stroke="rgb(158 168 182 / 15%)" strokeWidth="1">
            <path d="M180 32 319 133 266 297 94 297 41 133Z" />
            <path d="M180 78 273 146 238 255 122 255 87 146Z" />
            <path d="M180 124 228 159 210 214 150 214 132 159Z" />
            <path d="M180 32V214M319 133 150 214M266 297 132 159M94 297 228 159M41 133 210 214" />
          </g>
          <path d="M180 59 284 143 244 269 114 259 73 143Z" fill="rgb(138 154 134 / 17%)" stroke="var(--sage)" strokeWidth="1.5" />
          <g fill="var(--gold)"><circle cx="180" cy="59" r="4"/><circle cx="284" cy="143" r="4"/><circle cx="244" cy="269" r="4"/><circle cx="114" cy="259" r="4"/><circle cx="73" cy="143" r="4"/></g>
        </svg>
        <span className="mono-label absolute left-[44%] top-[3%] text-subtle-foreground">{t.axes[0]}</span>
        <span className="mono-label absolute right-0 top-[34%] text-subtle-foreground">{t.axes[1]}</span>
        <span className="mono-label absolute bottom-[2%] right-[9%] text-subtle-foreground">{t.axes[2]}</span>
        <span className="mono-label absolute bottom-[2%] left-[2%] text-subtle-foreground">{t.axes[3]}</span>
        <span className="mono-label absolute left-0 top-[34%] text-subtle-foreground">{t.axes[4]}</span>
      </div>

      <p className="relative z-10 border-t border-border pt-4 text-[0.875rem] leading-relaxed text-muted-foreground">
        {t.caption}
      </p>
    </div>
  );
}

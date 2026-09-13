/*
 * REZA; gedeeld CTA-contract v1 (13 september 2026).
 *
 * Dit bestand bestaat in dezelfde vorm in REZA_Legal_Website
 * (src/lib/cta-contract.ts). De gebruikslogica is op beide sites
 * identiek; de propositie eronder blijft van het merk zelf. Health
 * leidt naar de kennismaking, Legal naar de Recht en AI Quickscan.
 *
 * De vier regels van het contract:
 *
 *   1. Eén primaire actie per scherm. Dat is altijd de intakeroute, altijd
 *      de gouden knop. Goud is nergens anders een vlakvulling; zodra een
 *      tweede gouden knop op dezelfde pagina staat, is er geen primaire
 *      actie meer.
 *   2. Eén rustige secundaire actie: een tekstlink, geen tweede knop.
 *      Oriëntatie zonder verplichting.
 *   3. Eén begrijpelijke vervolgstap, in gewone taal, direct bij de
 *      knoppen. De bezoeker weet vóór de klik wat er daarna gebeurt.
 *   4. Geen enkel extern kanaal (e-mail, WhatsApp, Instagram-DM) is de
 *      énige route. Er is altijd een route binnen de site zelf.
 *
 * Labels staan hier, niet los in de pagina's, zodat een wijziging aan de
 * belofte niet op vijf plaatsen half doorgevoerd raakt.
 *
 * Deze site is per-locale opgebouwd (`/nl`, `/en`) i.p.v. per-route zoals
 * Legal (`/quickscan` vs. `/en/quickscan`); het contract neemt daarom een
 * `Locale` en bouwt de bestemming met een prefix, in plaats van twee losse
 * complete contract-objecten.
 */

import type { Locale } from "@/i18n/config";

export type CtaAction = {
  /** Bestemming binnen de site; nooit een `mailto:`- of `https://`-kanaal. */
  href: string;
  /** Zichtbaar label. Werkwoord + wat het is; geen pijl, geen hoofdletterschreeuw. */
  label: string;
};

export type CtaContract = {
  /** De intakeroute. Altijd de gouden knop, altijd exact één per scherm. */
  primary: CtaAction;
  /** Oriëntatie. Altijd een tekstlink, nooit een tweede gouden knop. */
  secondary: CtaAction;
  /** Wat er ná de klik gebeurt, in één zin, zonder belofte over doorlooptijd. */
  followUp: string;
  /** Korte variant van `followUp` voor de mobiele balk. */
  followUpShort: string;
  /** Waar de bezoeker leest wat er met de ingevulde gegevens gebeurt. */
  privacyHref: string;
  /** Label van diezelfde privacylink. */
  privacyLabel: string;
};

/**
 * Analytics-gebeurtenissen. Identiek benoemd op Health en Legal, zodat
 * dezelfde stap in de keten op beide sites onder dezelfde naam
 * binnenkomt en de twee sites naast elkaar te lezen zijn.
 *
 * Bevatten nooit persoonsgegevens: alleen de naam van de stap.
 */
export const CTA_EVENTS = {
  /** Klik op de primaire (intake-)actie, waar die ook staat. */
  primaryClick: "cta_primary_click",
  /** Klik op de rustige secundaire actie. */
  secondaryClick: "cta_secondary_click",
  /** Het intakeformulier is verstuurd/klaargezet. */
  intakeSubmit: "intake_submit",
} as const;

const COPY: Record<Locale, Omit<CtaContract, "primary" | "secondary"> & {
  primaryLabel: string;
  secondaryLabel: string;
}> = {
  nl: {
    primaryLabel: "Plan een kennismaking",
    secondaryLabel: "Bekijk de werkwijze",
    followUp:
      "U vertelt kort wie u bent en waar u naartoe wilt. REZA neemt persoonlijk contact op om een moment af te stemmen.",
    followUpShort: "Persoonlijk contact, geen verkooppraatje.",
    privacyHref: "/privacy",
    privacyLabel: "privacyverklaring",
  },
  en: {
    primaryLabel: "Plan an introduction",
    secondaryLabel: "See how it works",
    followUp:
      "You share briefly who you are and what you want. REZA reaches out personally to schedule a time.",
    followUpShort: "Personal contact, no sales pitch.",
    privacyHref: "/privacy",
    privacyLabel: "privacy statement",
  },
};

/**
 * REZA Health & Performance: de kennismaking (`/contact`) is de
 * intakeroute. De Werkwijze-pagina is de rustige tweede route:
 * oriënterend, geen formulier.
 */
export function getCtaContract(locale: Locale): CtaContract {
  const copy = COPY[locale];
  const prefix = `/${locale}`;
  return {
    primary: { href: `${prefix}/contact`, label: copy.primaryLabel },
    secondary: { href: `${prefix}/werkwijze`, label: copy.secondaryLabel },
    followUp: copy.followUp,
    followUpShort: copy.followUpShort,
    privacyHref: `${prefix}${copy.privacyHref}`,
    privacyLabel: copy.privacyLabel,
  };
}

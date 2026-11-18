/*
 * Doorverwijzingen naar zelfstandige ondernemingen (koerswijziging
 * 11 november 2026, besluit Roberto Djaló).
 *
 * REZA Health & Performance geeft zelf geen 1-op-1- of 1-op-2-training meer.
 * Wie wil sporten, wordt doorverwezen:
 * - groepslessen buiten: Open Air Baarn en Open Air Amersfoort, waar Roberto
 *   zelf lesgeeft;
 * - persoonlijke begeleiding (1-op-1 en 1-op-2): REZA Fit.
 *
 * Eén bron voor naam en adres, zodat een gewijzigde URL op één plek wordt
 * aangepast. De adressen zijn aangeleverd door Roberto op 11-11-2026; vanuit
 * de ontwikkelomgeving konden ze niet worden opgevraagd (netwerkbeleid), dus
 * na de deployment één keer met de hand aanklikken.
 */
export type Partner = {
  name: string;
  /** Hoofdadres zonder tracking; zie `partnerUrl` voor de link op de site. */
  url: `https://${string}`;
};

export const partners = {
  openAirBaarn: { name: "Open Air Baarn", url: "https://openairbaarn.nl" },
  openAirAmersfoort: { name: "Open Air Amersfoort", url: "https://openairamersfoort.nl" },
  rezaFit: { name: "REZA Fit", url: "https://rezafit.nl" },
} as const satisfies Record<string, Partner>;

export type PartnerKey = keyof typeof partners;

/**
 * Link met UTM-parameters, zodat de ontvangende site kan zien hoeveel
 * bezoekers via REZA Health & Performance komen. Geen persoonsgegevens:
 * alleen bron, medium, campagne en de plek op de site (`content`).
 */
export function partnerUrl(key: PartnerKey, content: string): string {
  const url = new URL(key === "rezaFit" ? "/" : "/gratis-proefles/", partners[key].url);
  url.searchParams.set("utm_source", "rezahealthandperformance");
  url.searchParams.set("utm_medium", "referral");
  url.searchParams.set("utm_campaign", key === "rezaFit" ? "persoonlijke_begeleiding" : "groepslessen");
  url.searchParams.set("utm_content", content);
  return url.toString();
}

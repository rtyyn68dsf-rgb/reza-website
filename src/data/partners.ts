/*
 * Doorverwijzingen naar zelfstandige ondernemingen (koerswijziging
 * 11 november 2026, besluit Roberto Djaló).
 *
 * Groepslessen buiten: Open Air Baarn en Open Air Amersfoort, waar Roberto
 * zelf lesgeeft. REZA Fit vervalt (26-11-2026). Personal training: sinds
 * 28-11-2026 Yin Yang Health, de personal training van Roberto en David
 * (eigen onderneming). De pagina /personal-training blijft en verwijst door.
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
} as const satisfies Record<string, Partner>;

export type PartnerKey = keyof typeof partners;

/**
 * Link met UTM-parameters, zodat de ontvangende site kan zien hoeveel
 * bezoekers via REZA Health & Performance komen. Geen persoonsgegevens:
 * alleen bron, medium, campagne en de plek op de site (`content`).
 */
export function partnerUrl(key: PartnerKey, content: string): string {
  const url = new URL("/gratis-proefles/", partners[key].url);
  url.searchParams.set("utm_source", "rezahealthandperformance");
  url.searchParams.set("utm_medium", "referral");
  url.searchParams.set("utm_campaign", "groepslessen");
  url.searchParams.set("utm_content", content);
  return url.toString();
}

/**
 * Personal training: Yin Yang Health (besluit Roberto 28-11-2026). Bewust los van
 * `partners`: een andere bestemming en campagne dan de proeflessen van Open Air,
 * en naar buiten toe strikt gescheiden van Open Air.
 */
export const yinYangHealth = { name: "Yin Yang Health", url: "https://yinyanghealth.nl" } as const satisfies Partner;

/** Link naar het proeftraject van Yin Yang Health, met dezelfde soort UTM-parameters (geen persoonsgegevens). */
export function yinYangHealthUrl(content: string): string {
  const url = new URL("/gratis-proeftraject", yinYangHealth.url);
  url.searchParams.set("utm_source", "rezahealthandperformance");
  url.searchParams.set("utm_medium", "referral");
  url.searchParams.set("utm_campaign", "personal-training");
  url.searchParams.set("utm_content", content);
  return url.toString();
}

/*
 * Doorverwijzingen naar zelfstandige ondernemingen (koerswijziging
 * 11 november 2026, besluit Roberto Djaló).
 *
 * Groepslessen buiten: Open Air Baarn en Open Air Amersfoort, waar Roberto
 * zelf lesgeeft. REZA Fit vervalt (26-11-2026). 1-op-1 training loopt sinds
 * 18-12-2026 via Yin Yang Health: brugpagina /personal-training, adressen in
 * src/data/yin-yang-health.ts.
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
  return partnerPageUrl(key, "/gratis-proefles/", content);
}

/** Zelfde UTM als `partnerUrl`, maar naar een willekeurige pagina van de locatie. */
export function partnerPageUrl(key: PartnerKey, path: `/${string}`, content: string): string {
  const url = new URL(path, partners[key].url);
  url.searchParams.set("utm_source", "rezahealthandperformance");
  url.searchParams.set("utm_medium", "referral");
  url.searchParams.set("utm_campaign", "groepslessen");
  url.searchParams.set("utm_content", content);
  return url.toString();
}

/**
 * De lessen van Open Air Baarn, elk met een eigen pagina (aangeleverd door
 * Roberto op 18-12-2026). De volgorde is de volgorde op /groepslessen; de
 * teksten staan in de woordenboeken onder `groepslessen.lessons`.
 */
export const openAirLessen = [
  { key: "functionalStrength", path: "/outdoor-trainingen-in-baarn/functional-strength-in-baarn/" },
  { key: "krachttraining", path: "/outdoor-trainingen-in-baarn/krachttraining-in-baarn/" },
  { key: "hiit", path: "/outdoor-trainingen-in-baarn/h-i-i-t-in-baarn/" },
  { key: "urban", path: "/outdoor-trainingen-in-baarn/urban-challenges-in-baarn/" },
  { key: "bootcamp", path: "/outdoor-trainingen-in-baarn/bootcamp-women-only-in-baarn/" },
] as const;

export type OpenAirLes = (typeof openAirLessen)[number]["key"];

/** De informatiepagina van Open Air: het slot van het lessenoverzicht. */
export const OPEN_AIR_INFO_PATH = "/over-open-air/" as const;

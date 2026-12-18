/*
 * Performance Profile (24-09-2026; sinds 18-12-2026 op de Yin Yang-methode V7):
 * de online vragenlijst van zes minuten
 * op profiel.rezahealthandperformance.nl (apart Vercel-project, zelfde
 * merk). Eén bron voor naam, knoptekst, ondersteunende zin en de link met
 * per plaatsing een eigen `utm_content`.
 *
 * Alleen Nederlandstalig: er is (nog) geen Engelse versie van het
 * profiel, dus Engelse pagina's tonen deze route niet (geen
 * halfvertaalde flow). De persoonlijke kennismaking blijft overal de
 * primaire actie; het profiel is de rustige route voor wie twijfelt.
 * Links openen in hetzelfde tabblad (geen iframe, popup of modal).
 */

/** Definitief adres; werkt zodra de CNAME `profiel` bij de DNS-provider staat. */
export const PERFORMANCE_PROFILE_CUSTOM_DOMAIN = "https://profiel.rezahealthandperformance.nl/";

/**
 * Overgang (24-09-2026): zolang de DNS-record voor
 * profiel.rezahealthandperformance.nl nog ontbreekt, wijst
 * NEXT_PUBLIC_PERFORMANCE_PROFILE_URL in Vercel naar
 * https://reza-health-leadgenerator.vercel.app/. Na de DNS-wijziging die
 * variabele verwijderen en opnieuw deployen. De Instagram-biolink gebruikt
 * altijd het eigen domein.
 */
function resolveBaseUrl(): string {
  const override = process.env.NEXT_PUBLIC_PERFORMANCE_PROFILE_URL;
  return override && /^https:\/\/[a-z0-9.-]+\/$/.test(override) ? override : PERFORMANCE_PROFILE_CUSTOM_DOMAIN;
}

export const PERFORMANCE_PROFILE = {
  name: "Performance Profile",
  cta: "Maak mijn Performance Profile",
  support: "Ontdek in zes minuten waar uw route naar een sterker lichaam begint.",
  baseUrl: resolveBaseUrl(),
} as const;

export function performanceProfileUrl(
  content: string,
  source = "rezahealthandperformance",
  medium = "website",
  baseUrl: string = PERFORMANCE_PROFILE.baseUrl,
): string {
  const url = new URL(baseUrl);
  url.searchParams.set("utm_source", source);
  url.searchParams.set("utm_medium", medium);
  url.searchParams.set("utm_campaign", "performance_profile");
  url.searchParams.set("utm_content", content);
  return url.toString();
}

/** Voor later gebruik in de Instagram-bio (niet automatisch geplaatst). */
export const PERFORMANCE_PROFILE_INSTAGRAM_BIO_URL = performanceProfileUrl(
  "bio",
  "instagram",
  "organic",
  PERFORMANCE_PROFILE_CUSTOM_DOMAIN,
);

/*
 * Performance Profile (24-09-2026): de online vragenlijst van vier minuten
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

export const PERFORMANCE_PROFILE = {
  name: "Performance Profile",
  cta: "Maak mijn Performance Profile",
  support: "Ontdek in 4 minuten welke factor uw vooruitgang nu begrenst.",
  baseUrl: "https://profiel.rezahealthandperformance.nl/",
} as const;

export function performanceProfileUrl(content: string, source = "rezahealthandperformance", medium = "website"): string {
  const url = new URL(PERFORMANCE_PROFILE.baseUrl);
  url.searchParams.set("utm_source", source);
  url.searchParams.set("utm_medium", medium);
  url.searchParams.set("utm_campaign", "performance_profile");
  url.searchParams.set("utm_content", content);
  return url.toString();
}

/** Voor later gebruik in de Instagram-bio (niet automatisch geplaatst). */
export const PERFORMANCE_PROFILE_INSTAGRAM_BIO_URL = performanceProfileUrl("bio", "instagram", "organic");

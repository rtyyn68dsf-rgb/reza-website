/*
 * Waar Roberto verder werkt (18-12-2026, opdracht Roberto): REZA Legal en
 * REZA AI Solutions subtiel en logisch zichtbaar op REZA Health & Performance.
 * Sinds de Strength Tracker van de site is, ontbrak die brug. De verbinding is
 * de werkwijze (eerst de bron, dan het advies), geen gedeelde dienst.
 *
 * Eén bron voor naam en adres. Links krijgen UTM zonder persoonsgegevens, zodat
 * rezalegal.nl ziet welk verkeer via de Health-site komt.
 */
export const robertoElders = {
  legal: { name: "REZA Legal", url: "https://rezalegal.nl/" },
  solutions: { name: "REZA AI Solutions", url: "https://rezalegal.nl/ai-solutions" },
} as const;

export type RobertoElders = keyof typeof robertoElders;

export function robertoEldersUrl(key: RobertoElders, content: string): string {
  const url = new URL(robertoElders[key].url);
  url.searchParams.set("utm_source", "rezahealthandperformance");
  url.searchParams.set("utm_medium", "referral");
  url.searchParams.set("utm_campaign", "roberto_elders");
  url.searchParams.set("utm_content", content);
  return url.toString();
}

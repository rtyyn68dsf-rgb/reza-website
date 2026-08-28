import type { Locale } from "@/i18n/config";

/**
 * Zet een ISO 8601-datumstring om naar een leesbare datum in de taal van
 * de bezoeker ("28 augustus 2026" / "28 August 2026"). Voorkomt dat een
 * ruwe machinewaarde als "2026-08-28T00:00:00.000Z" op een publieke
 * pagina terechtkomt. Bij een ongeldige invoer valt de functie terug op
 * de originele string in plaats van "Invalid Date".
 */
export function formatLongDate(iso: string, locale: Locale): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return new Intl.DateTimeFormat(locale === "nl" ? "nl-NL" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

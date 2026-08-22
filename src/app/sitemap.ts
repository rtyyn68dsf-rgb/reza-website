import type { MetadataRoute } from "next";
import { locales } from "@/i18n/config";
import { studies } from "@/data/studies";

const BASE_URL = "https://rezahealthandperformance.nl";

/**
 * Datum van de laatste inhoudelijke wijziging aan de site (routes +
 * evidence library). Bewust géén `new Date()` bij elke build/deploy —
 * dat meldde bij elke deploy dat alle 334 URL's gewijzigd waren en
 * verzwakte daarmee het lastmod-signaal voor zoekmachines (technische
 * inventarisatie 20-08-2026, risico 9). Werk dit bij wanneer er
 * daadwerkelijk content wijzigt.
 */
const CONTENT_LAST_MODIFIED = new Date("2026-08-21");

// Route-lijst volgt de sitemap uit de REZA Notulen (10 augustus 2026, Fase 2).
const ROUTES = ["", "/over-reza", "/begeleiding", "/werkwijze", "/strength-log", "/onderzoeken", "/contact"];

// Eén route per studie in de evidence library (60), zie content-pack/07
// sectie F1 punt 8: elke studie krijgt een eigen URL onder /onderzoeken/.
const STUDY_ROUTES = studies.map((study) => `/onderzoeken/${study.slug}`);

export default function sitemap(): MetadataRoute.Sitemap {
  return locales.flatMap((locale) =>
    [...ROUTES, ...STUDY_ROUTES].map((route) => ({
      url: `${BASE_URL}/${locale}${route}`,
      lastModified: CONTENT_LAST_MODIFIED,
      alternates: {
        languages: Object.fromEntries(locales.map((l) => [l, `${BASE_URL}/${l}${route}`])),
      },
    })),
  );
}

import type { MetadataRoute } from "next";
import { locales } from "@/i18n/config";
import { studies } from "@/data/studies";

const BASE_URL = "https://rezahealthandperformance.nl";

/**
 * Fixed last-updated timestamp for the sitemap's static routes.
 * Only updated when static content (non-study pages) actually changes.
 * Study routes use their own per-study `lastUpdated` field.
 */
const LIBRARY_LAST_UPDATED = "2026-08-22";

// Route-lijst volgt de sitemap uit de REZA Notulen (10 augustus 2026, Fase 2).
const ROUTES = ["", "/over-reza", "/begeleiding", "/werkwijze", "/strength-log", "/onderzoeken", "/contact"];

// Eén route per studie in de evidence library (160), zie content-pack/07
// sectie F1 punt 8: elke studie krijgt een eigen URL onder /onderzoeken/.
const STUDY_ROUTES = studies.map((study) => ({
  route: `/onderzoeken/${study.slug}`,
  lastModified: study.lastUpdated || LIBRARY_LAST_UPDATED,
}));

export default function sitemap(): MetadataRoute.Sitemap {
  return locales.flatMap((locale) => {
    const staticRoutes = ROUTES.map((route) => ({
      url: `${BASE_URL}/${locale}${route}`,
      lastModified: LIBRARY_LAST_UPDATED,
      alternates: {
        languages: Object.fromEntries(locales.map((l) => [l, `${BASE_URL}/${l}${route}`])),
      },
    }));

    const studyRoutes = STUDY_ROUTES.map((study) => ({
      url: `${BASE_URL}/${locale}${study.route}`,
      lastModified: study.lastModified,
      alternates: {
        languages: Object.fromEntries(locales.map((l) => [l, `${BASE_URL}/${l}${study.route}`])),
      },
    }));

    return [...staticRoutes, ...studyRoutes];
  });
}

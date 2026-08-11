import type { MetadataRoute } from "next";
import { locales } from "@/i18n/config";

const BASE_URL = "https://rezahealthandperformance.nl";

// Route-lijst volgt de sitemap uit de REZA Notulen (10 augustus 2026, Fase 2).
const ROUTES = ["", "/over-reza", "/begeleiding", "/werkwijze", "/strength-log", "/onderzoeken", "/contact"];

export default function sitemap(): MetadataRoute.Sitemap {
  return locales.flatMap((locale) =>
    ROUTES.map((route) => ({
      url: `${BASE_URL}/${locale}${route}`,
      lastModified: new Date(),
      alternates: {
        languages: Object.fromEntries(locales.map((l) => [l, `${BASE_URL}/${l}${route}`])),
      },
    })),
  );
}

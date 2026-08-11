import type { MetadataRoute } from "next";

const BASE_URL = "https://rezahealthandperformance.nl";

// Route-lijst volgt de sitemap uit de REZA Notulen (10 augustus 2026, Fase 2).
const ROUTES = ["", "/over-reza", "/begeleiding", "/werkwijze", "/strength-log", "/onderzoeken", "/contact"];

export default function sitemap(): MetadataRoute.Sitemap {
  return ROUTES.map((route) => ({
    url: `${BASE_URL}${route}`,
    lastModified: new Date(),
  }));
}

import type { MetadataRoute } from "next";

const BASE_URL = "https://rezahealthandperformance.nl";

/**
 * `/api/` staat op disallow: die routes leveren geen indexeerbare pagina's
 * op (JARVIS-chat en de health-proxy) en horen niet in zoekresultaten.
 * `host` maakt de voorkeursvariant expliciet.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/"],
    },
    sitemap: `${BASE_URL}/sitemap.xml`,
    host: BASE_URL,
  };
}

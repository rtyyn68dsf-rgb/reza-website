import type { MetadataRoute } from "next";
import { locales } from "@/i18n/config";
import { studies } from "@/data/studies";
import { blogPosts } from "@/data/blog";

const BASE_URL = "https://rezahealthandperformance.nl";

/**
 * Datum van de laatste inhoudelijke wijziging aan de site (routes +
 * evidence library). Bewust géén `new Date()` bij elke build/deploy —
 * dat zou bij elke deploy melden dat alle 346 URL's gewijzigd waren en
 * verzwakte daarmee het lastmod-signaal voor zoekmachines (technische
 * inventarisatie 20-08-2026, risico 9). Werk dit bij wanneer er
 * daadwerkelijk content wijzigt.
 */
const CONTENT_LAST_MODIFIED = new Date("2026-08-21");

// Route-lijst volgt de sitemap uit de REZA Notulen (10 augustus 2026, Fase 2).
// Aangevuld 25-08-2026 met /maaltijdbriefing en /blog (productonderzoek
// klantenapp voeding/coaching/maaltijdfoto).
const ROUTES = [
  "",
  "/over-reza",
  "/begeleiding",
  "/werkwijze",
  "/strength-log",
  "/maaltijdbriefing",
  "/onderzoeken",
  "/blog",
  "/contact",
];

// Eén route per studie in de evidence library (164), zie content-pack/07
// sectie F1 punt 8: elke studie krijgt een eigen URL onder /onderzoeken/.
const STUDY_ROUTES = studies.map((study) => `/onderzoeken/${study.slug}`);

// Leeg zolang blogPosts leeg is (zie src/data/blog.ts) — geen verzonnen
// artikel-URL's in de sitemap.
const BLOG_ROUTES = blogPosts.map((post) => `/blog/${post.slug}`);

export default function sitemap(): MetadataRoute.Sitemap {
  return locales.flatMap((locale) =>
    [...ROUTES, ...STUDY_ROUTES, ...BLOG_ROUTES].map((route) => ({
      url: `${BASE_URL}/${locale}${route}`,
      lastModified: CONTENT_LAST_MODIFIED,
      alternates: {
        languages: Object.fromEntries(locales.map((l) => [l, `${BASE_URL}/${l}${route}`])),
      },
    })),
  );
}

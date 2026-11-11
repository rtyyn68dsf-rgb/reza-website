import type { MetadataRoute } from "next";
import { locales } from "@/i18n/config";
import { studies, LIBRARY_LAST_UPDATED } from "@/data/studies";
import { publishedBlogPosts } from "@/data/blog";

const BASE_URL = "https://rezahealthandperformance.nl";

/**
 * Route-lijst volgt de sitemap uit de REZA Notulen (10 augustus 2026, Fase 2).
 * Aangevuld 25-08-2026 met /maaltijdbriefing en /blog (productonderzoek
 * klantenapp voeding/coaching/maaltijdfoto).
 *
 * `priority` en `changeFrequency` zijn expliciet gezet: zonder die velden
 * behandelt een crawler elke URL als even belangrijk, terwijl de site 160+
 * studiepagina's heeft tegenover negen inhoudelijke pagina's. De homepage
 * en de conversiepagina's horen zwaarder te wegen dan een losse publicatie.
 *
 * `lastModified` stond eerder op `new Date()`. Dat betekende: bij elke
 * deploy claimt élke URL vandaag gewijzigd te zijn, ook als er niets aan
 * veranderde. Crawlers leren dat signaal negeren. Nu staan er vaste data
 * — de bibliotheekdatum voor studiepagina's, de laatste inhoudelijke
 * contentrevisie voor de vaste pagina's.
 */
type RouteConfig = {
  path: string;
  priority: number;
  changeFrequency: MetadataRoute.Sitemap[number]["changeFrequency"];
};

// Koerswijziging 11-11-2026: de kennis (bibliotheek en artikelen) weegt het
// zwaarst; begeleiding, werkwijze en maaltijdbriefing zijn vervallen en
// verwijzen door (zie next.config.ts).
const ROUTES: RouteConfig[] = [
  { path: "", priority: 1, changeFrequency: "weekly" },
  { path: "/onderzoeken", priority: 0.9, changeFrequency: "weekly" },
  { path: "/blog", priority: 0.9, changeFrequency: "weekly" },
  { path: "/groepslessen", priority: 0.7, changeFrequency: "monthly" },
  { path: "/strength-tracker", priority: 0.6, changeFrequency: "monthly" },
  { path: "/over-reza", priority: 0.6, changeFrequency: "yearly" },
  { path: "/contact", priority: 0.5, changeFrequency: "yearly" },
  { path: "/privacy", priority: 0.4, changeFrequency: "yearly" },
  { path: "/cookies", priority: 0.3, changeFrequency: "yearly" },
  { path: "/disclaimer", priority: 0.3, changeFrequency: "yearly" },
];

/**
 * Datum van de laatste inhoudelijke revisie van de vaste pagina's.
 * Handmatig bijwerken bij een contentwijziging — bewust geen build-datum,
 * zie de toelichting hierboven.
 */
const PAGES_LAST_MODIFIED = new Date("2026-11-11");
const LIBRARY_LAST_MODIFIED = new Date(LIBRARY_LAST_UPDATED);

function alternates(route: string) {
  return {
    languages: Object.fromEntries(locales.map((l) => [l, `${BASE_URL}/${l}${route}`])),
  };
}

// Alleen expliciet gepubliceerde artikelen. Drafts passeren deze poort niet.
const BLOG_ROUTES = publishedBlogPosts.map((post) => `/blog/${post.slug}`);

export default function sitemap(): MetadataRoute.Sitemap {
  return locales.flatMap((locale) => [
    // Vaste pagina's met expliciete priority/changeFrequency
    ...ROUTES.map((route) => ({
      url: `${BASE_URL}/${locale}${route.path}`,
      lastModified: PAGES_LAST_MODIFIED,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
      alternates: alternates(route.path),
    })),
    // Eén route per studie in de evidence library (167), zie content-pack/07
    // sectie F1 punt 8: elke studie krijgt een eigen URL onder /onderzoeken/.
    ...studies.map((study) => {
      const route = `/onderzoeken/${study.slug}`;
      return {
        url: `${BASE_URL}/${locale}${route}`,
        lastModified: LIBRARY_LAST_MODIFIED,
        changeFrequency: "yearly" as const,
        priority: 0.5,
        alternates: alternates(route),
      };
    }),
    // Blog routes (leeg zolang blogPosts leeg is)
    ...BLOG_ROUTES.map((route) => ({
      url: `${BASE_URL}/${locale}${route}`,
      lastModified: PAGES_LAST_MODIFIED,
      changeFrequency: "monthly" as const,
      priority: 0.7,
      alternates: alternates(route),
    })),
  ]);
}

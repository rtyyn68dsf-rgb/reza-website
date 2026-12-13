import type { MetadataRoute } from "next";
import { locales } from "@/i18n/config";
import { LIBRARY_LAST_UPDATED, studies } from "@/data/studies";
import { publishedBlogPosts } from "@/data/blog";
import { BASE_URL, buildHreflang } from "@/lib/seo";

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
  { path: "/dossiers/krachttraining-na-vijftig", priority: 0.8, changeFrequency: "monthly" },
  { path: "/groepslessen", priority: 0.7, changeFrequency: "monthly" },
  { path: "/personal-training", priority: 0.8, changeFrequency: "monthly" },
  { path: "/strength-tracker", priority: 0.6, changeFrequency: "monthly" },
  { path: "/over-reza", priority: 0.6, changeFrequency: "yearly" },
  { path: "/contact", priority: 0.5, changeFrequency: "yearly" },
  { path: "/privacy", priority: 0.4, changeFrequency: "yearly" },
  { path: "/cookies", priority: 0.3, changeFrequency: "yearly" },
  { path: "/disclaimer", priority: 0.3, changeFrequency: "yearly" },
];

/** hreflang per taal plus `x-default` (de Nederlandse pagina), gelijk aan de tags op de pagina zelf. */
function alternates(route: string) {
  return { languages: buildHreflang(route) };
}

/**
 * Wijzigingsdatum van de twee overzichten (13-12-2026): het blogoverzicht
 * verandert als er een blog bij komt, de bibliotheek bij elke ronde. De andere
 * vaste pagina's hebben geen vaste datum in de data en krijgen er dus geen.
 */
const nieuwsteBlog = publishedBlogPosts.map((post) => post.gepubliceerdOp).sort().at(-1);
const ROUTE_LAST_MODIFIED: Record<string, string | undefined> = {
  "/blog": nieuwsteBlog,
  "/onderzoeken": LIBRARY_LAST_UPDATED,
};

export default function sitemap(): MetadataRoute.Sitemap {
  return locales.flatMap((locale) => [
    // Vaste pagina's met expliciete priority/changeFrequency
    ...ROUTES.map((route) => ({
      url: `${BASE_URL}/${locale}${route.path}`,
      ...(ROUTE_LAST_MODIFIED[route.path] ? { lastModified: ROUTE_LAST_MODIFIED[route.path] } : {}),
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
        lastModified: study.lastUpdated,
        changeFrequency: "yearly" as const,
        priority: 0.5,
        alternates: alternates(route),
      };
    }),
    // Alleen artikelen die langs de publicatiepoort zijn gegaan.
    ...publishedBlogPosts.map((post) => ({
      url: `${BASE_URL}/${locale}/blog/${post.slug}`,
      lastModified: post.laatstBijgewerktOp || post.gepubliceerdOp,
      changeFrequency: "monthly" as const,
      priority: 0.7,
      alternates: alternates(`/blog/${post.slug}`),
    })),
  ]);
}

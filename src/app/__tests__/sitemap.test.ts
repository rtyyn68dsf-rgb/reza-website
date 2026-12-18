import { describe, expect, it } from "vitest";
import sitemap from "@/app/sitemap";
import robots from "@/app/robots";
import { LIBRARY_LAST_UPDATED, studies } from "@/data/studies";
import { publishedBlogPosts } from "@/data/blog";
import { locales } from "@/i18n/config";

const PAGE_ROUTES = 11; // 18-12-2026: strength-tracker eraf. Home, onderzoeken, blog, groepslessen, personal-training (26-11-2026), over-reza, contact, privacy, cookies, disclaimer (11-11-2026: begeleiding, werkwijze, maaltijdbriefing vervallen)

describe("sitemap", () => {
  const entries = sitemap();

  it("bevat elke pagina en elke publicatie in elke taal", () => {
    expect(entries).toHaveLength((PAGE_ROUTES + studies.length + publishedBlogPosts.length) * locales.length);
  });

  it("bevat geen Legal-, AI Solutions- of oude Flows-routes", () => {
    const paths = entries.map((entry) => new URL(entry.url).pathname);
    expect(paths.some((path) => path.includes("/ai-solutions"))).toBe(false);
    expect(paths.some((path) => path.endsWith("/flows"))).toBe(false);
  });

  it("bevat geen dubbele URL's", () => {
    const urls = entries.map((entry) => entry.url);
    expect(new Set(urls).size).toBe(urls.length);
  });

  it("geeft elke URL een absolute canonical met localeprefix", () => {
    for (const entry of entries) {
      expect(entry.url).toMatch(/^https:\/\/rezahealthandperformance\.nl\/(nl|en)(\/|$)/);
    }
  });

  it("geeft elke URL hreflang-alternatieven voor alle talen, plus x-default naar de Nederlandse pagina", () => {
    for (const entry of entries) {
      const languages = (entry.alternates?.languages ?? {}) as Record<string, string>;
      expect(Object.keys(languages).sort()).toEqual([...locales, "x-default"].sort());
      expect(languages["x-default"]).toBe(languages.nl);
    }
  });

  it("geeft het blogoverzicht en de bibliotheek hun eigen wijzigingsdatum (13-12-2026)", () => {
    const nieuwsteBlog = publishedBlogPosts.map((post) => post.gepubliceerdOp).sort().at(-1);
    expect(entries.find((entry) => entry.url.endsWith("/nl/blog"))?.lastModified).toBe(nieuwsteBlog);
    expect(entries.find((entry) => entry.url.endsWith("/nl/onderzoeken"))?.lastModified).toBe(LIBRARY_LAST_UPDATED);
  });

  it("zet een vaste lastModified in plaats van de builddatum", () => {
    // Regressie: stond eerder op `new Date()`, waardoor elke deploy claimde
    // dat álle 300+ URL's die dag gewijzigd waren.
    const today = new Date().toISOString().slice(0, 10);
    const allToday = entries.every(
      (entry) => entry.lastModified instanceof Date && entry.lastModified.toISOString().slice(0, 10) === today,
    );
    expect(allToday).toBe(false);
  });

  it("gebruikt de eigen revisiedatum per gepubliceerd artikel", () => {
    for (const post of publishedBlogPosts) {
      expect(entries.find(entry => entry.url.endsWith("/nl/blog/" + post.slug))?.lastModified).toBe(post.laatstBijgewerktOp || post.gepubliceerdOp);
    }
  });

  it("geeft de homepage de hoogste prioriteit", () => {
    const home = entries.find((entry) => entry.url === "https://rezahealthandperformance.nl/nl");
    expect(home?.priority).toBe(1);
    const study = entries.find((entry) => entry.url.includes("/nl/onderzoeken/"));
    expect(study?.priority).toBeLessThan(1);
  });
});

describe("robots", () => {
  it("sluit de API-routes uit en verwijst naar de sitemap", () => {
    const result = robots();
    const rules = Array.isArray(result.rules) ? result.rules[0] : result.rules;
    expect(rules?.disallow).toContain("/api/");
    expect(result.sitemap).toBe("https://rezahealthandperformance.nl/sitemap.xml");
  });
});

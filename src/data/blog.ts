/*
 * REZA Health & Performance — Blogstructuur. Nieuwe contentpijler naast
 * de evidence library (src/data/studies.ts) — zelfde discipline: geen
 * verzonnen artikelen live. Component- en datamodel staan klaar met
 * invulvelden voor SEO-title, meta-description, Open Graph-afbeelding,
 * auteur, categorie, datum (gepubliceerd + laatst bijgewerkt) en
 * tweetalige inhoud (`LocalizedText`, hergebruikt van studies.ts).
 */
import type { LocalizedText } from "@/data/studies";

export type BlogAuthor = {
  /** Persoonsnaam — taalonafhankelijk. */
  naam: string;
  rol: LocalizedText;
};

export type BlogPost = {
  slug: string;
  categorie: LocalizedText;
  titel: LocalizedText;
  samenvatting: LocalizedText;
  auteur: BlogAuthor;
  gepubliceerdOp: string; // ISO-datum
  laatstBijgewerktOp: string; // ISO-datum
  seoTitle: LocalizedText;
  seoDescription: LocalizedText;
  ogImage?: string; // pad naar een afbeelding in /public
  inhoud: LocalizedText[]; // alinea's, elk als {nl, en}-paar
  gerelateerdeSlugs: string[];
};

export const blogPosts: BlogPost[] = [];

export function getBlogPost(slug: string): BlogPost | undefined {
  return blogPosts.find((post) => post.slug === slug);
}

export function getBlogCategorieen(locale: "nl" | "en"): string[] {
  return Array.from(new Set(blogPosts.map((post) => post.categorie[locale])));
}

/*
 * Voorbeeld van de vorm van één record (niet actief, alleen ter
 * documentatie voor wie het eerste echte artikel toevoegt):
 *
 * {
 *   slug: "eiwitinname-na-je-vijftigste",
 *   categorie: { nl: "Voeding", en: "Nutrition" },
 *   titel: { nl: "Eiwitinname na je vijftigste", en: "Protein intake after fifty" },
 *   samenvatting: { nl: "…", en: "…" },
 *   auteur: { naam: "Roberto", rol: { nl: "Oprichter, REZA Health & Performance", en: "Founder, REZA Health & Performance" } },
 *   gepubliceerdOp: "2026-09-01",
 *   laatstBijgewerktOp: "2026-09-01",
 *   seoTitle: { nl: "…", en: "…" },
 *   seoDescription: { nl: "…", en: "…" },
 *   ogImage: "/blog/eiwitinname-vijftig-og.png",
 *   inhoud: [{ nl: "Eerste alinea…", en: "First paragraph…" }],
 *   gerelateerdeSlugs: [],
 * }
 */

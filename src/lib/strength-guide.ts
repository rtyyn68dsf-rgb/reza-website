import { publishedBlogPosts } from "@/data/blog";

export const strengthGuidePath = "/dossiers/krachttraining-na-vijftig";
export const strengthGuideTitle = { nl: "Krachttraining na je vijftigste", en: "Strength training after fifty" };
/** Vaste linkteksten naar het dossier (13-12-2026): een kale titel zei niet wat erachter zat. */
export const strengthGuideLabels = {
  nl: { kicker: "Dossier", link: `Dossier: ${strengthGuideTitle.nl}`, partOf: `Onderdeel van het dossier: ${strengthGuideTitle.nl}` },
  en: { kicker: "Guide", link: `Guide: ${strengthGuideTitle.en}`, partOf: `Part of the guide: ${strengthGuideTitle.en}` },
};
const slugs = ["minimale-effectieve-dosis-krachttraining", "trainen-tot-falen-of-niet", "creatine-krachttraining-na-vijftig"];
export const guideArticles = slugs.flatMap(slug => publishedBlogPosts.filter(post => post.slug === slug));
export const guideStudySlugs = new Set(guideArticles.flatMap(post => post.evidenceSlugs));

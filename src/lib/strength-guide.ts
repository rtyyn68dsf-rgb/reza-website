import { publishedBlogPosts } from "@/data/blog";

export const strengthGuidePath = "/dossiers/krachttraining-na-vijftig";
export const strengthGuideTitle = { nl: "Krachttraining na je vijftigste", en: "Strength training after fifty" };
const slugs = ["minimale-effectieve-dosis-krachttraining", "trainen-tot-falen-of-niet", "creatine-krachttraining-na-vijftig"];
export const guideArticles = slugs.flatMap(slug => publishedBlogPosts.filter(post => post.slug === slug));
export const guideStudySlugs = new Set(guideArticles.flatMap(post => post.evidenceSlugs));

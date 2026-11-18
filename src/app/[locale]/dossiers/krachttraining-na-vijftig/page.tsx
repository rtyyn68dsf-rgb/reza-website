import Link from "next/link";
import { Chapter } from "@/components/ui/Chapter";
import { getStudyBySlug } from "@/data/studies";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { buildPageMetadata } from "@/lib/seo";
import { guideArticles, strengthGuideTitle, strengthGuidePath } from "@/lib/strength-guide";

type Props = { params: Promise<{ locale: Locale }> };
const intro = {
  nl: "Hoe past krachttraining in een drukke week, hoe zwaar moet een set voelen en wat voegt creatine toe? Bekijk de uitleg en de studies achter elk antwoord. Het onderzoek naar een minimale trainingsdosis bespreekt vooral begeleide trainingen bij 60- en 65-plussers.",
  en: "How does strength training fit into a busy week, how hard should a set feel, and what does creatine add? Explore the articles and their evidence. The research on minimum training doses mainly studied supervised exercise in people aged 60 or 65 and over.",
};
export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  return buildPageMetadata({ locale, path: strengthGuidePath, title: strengthGuideTitle[locale], description: intro[locale], siteName: getDictionary(locale).meta.siteName });
}
export default async function Guide({ params }: Props) {
  const { locale } = await params;
  return <Chapter><div className="measure">
    <h1>{strengthGuideTitle[locale]}</h1>
    <p className="mt-5 text-lead">{intro[locale]}</p>
    {guideArticles.map(post => <section key={post.slug} className="mt-10">
      <h2><Link className="link" href={`/${locale}/blog/${post.slug}`}>{post.titel[locale]}</Link></h2>
      <p className="mt-3">{post.samenvatting[locale]}</p>
      <ul className="mt-4 space-y-2">{post.evidenceSlugs.map(slug => {
        const study = getStudyBySlug(slug);
        return study && <li key={slug}><Link className="link" href={`/${locale}/onderzoeken/${slug}`}>{study.plainTitle?.[locale] ?? study.topic[locale]} ({study.year})</Link></li>;
      })}</ul>
    </section>)}
    <p className="mt-12"><Link className="link" href={`/${locale}/groepslessen`}>{locale === "nl" ? "Bekijk de groepslessen in Baarn en Amersfoort" : "Explore group classes in Baarn and Amersfoort"}</Link></p>
  </div></Chapter>;
}

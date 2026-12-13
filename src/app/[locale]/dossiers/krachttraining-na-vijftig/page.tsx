import Link from "next/link";
import { Chapter } from "@/components/ui/Chapter";
import { CtaRow } from "@/components/ui/CtaRow";
import { PageIntro } from "@/components/ui/PageIntro";
import { Spread } from "@/components/ui/Spread";
import { getStudyBySlug } from "@/data/studies";
import type { Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { buildBreadcrumbJsonLd, buildCollectionPageJsonLd, buildPageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { guideArticles, strengthGuideLabels, strengthGuideTitle, strengthGuidePath } from "@/lib/strength-guide";

type Props = { params: Promise<{ locale: Locale }> };
const intro = {
  nl: "Hoe past krachttraining in een drukke week, hoe zwaar moet een set voelen en wat voegt creatine toe? Bekijk de uitleg en de studies achter elk antwoord. Het onderzoek naar een minimale trainingsdosis bespreekt vooral begeleide trainingen bij 60- en 65-plussers.",
  en: "How does strength training fit into a busy week, how hard should a set feel, and what does creatine add? Explore the articles and their evidence. The research on minimum training doses mainly studied supervised exercise in people aged 60 or 65 and over.",
};
/** Meta-beschrijving: alleen de eerste twee zinnen van de inleiding; op de pagina zelf staat ze volledig. */
const metaDescription = (locale: Locale) => intro[locale].split(/(?<=[.?!])\s+/).slice(0, 2).join(" ");
export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  return buildPageMetadata({ locale, path: strengthGuidePath, title: strengthGuideTitle[locale], description: metaDescription(locale), siteName: getDictionary(locale).meta.siteName });
}
/**
 * Dossier (13-12-2026, ronde 2): zelfde opbouw als de andere binnenpagina's.
 * Paginakop met label, titel en de inleiding als lead (de terugweg naar de
 * blogs blijft), de drie onderwerpen als rijen met hun studies, en een slot
 * met de vervolgstappen. Tekst en links zijn ongewijzigd.
 */
export default async function Guide({ params }: Props) {
  const { locale } = await params;
  const dictionary = getDictionary(locale);
  return (
    <>
      <JsonLd data={buildBreadcrumbJsonLd(locale, [
        { name: dictionary.nav.home, path: "" },
        { name: dictionary.nav.blog, path: "/blog" },
        { name: strengthGuideTitle[locale], path: strengthGuidePath },
      ])} />
      <JsonLd data={buildCollectionPageJsonLd({
        locale,
        path: strengthGuidePath,
        name: strengthGuideTitle[locale],
        description: metaDescription(locale),
        hasPart: guideArticles.map(post => ({ type: "Article", name: post.titel[locale], path: `/blog/${post.slug}` })),
      })} />
      <PageIntro label={strengthGuideLabels[locale].kicker} title={strengthGuideTitle[locale]} lead={intro[locale]}>
        <nav aria-label={dictionary.a11y.breadcrumb} className="mt-4 text-meta">
          <Link href={`/${locale}/blog`} className="inline-flex min-h-11 items-center gap-1.5 text-fg-muted underline decoration-rule-strong underline-offset-4">
            <span aria-hidden="true">←</span> {dictionary.blog.backToBlog}
          </Link>
        </nav>
      </PageIntro>

      <Chapter tight aria-label={strengthGuideTitle[locale]}>
        <Spread>
          <ol>
            {guideArticles.map((post, i) => (
              <li key={post.slug} className="grid gap-x-8 gap-y-2 border-b border-rule py-7 first:pt-0 sm:grid-cols-[3rem_minmax(0,1fr)]">
                <p className="numerals text-small text-gold sm:pt-2.5" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <section aria-labelledby={`dossier-${post.slug}`}>
                  <h2 id={`dossier-${post.slug}`} className="text-h3">
                    <Link
                      href={`/${locale}/blog/${post.slug}`}
                      className="inline-flex min-h-11 items-center underline decoration-rule-strong decoration-1 underline-offset-[0.25em] transition-[text-decoration-color] duration-200 [@media(hover:hover)_and_(pointer:fine)]:hover:decoration-gold"
                    >
                      {post.titel[locale]}
                    </Link>
                  </h2>
                  <p className="mt-2 measure text-fg-muted">{post.samenvatting[locale]}</p>
                  <ul className="mt-3 text-small">
                    {post.evidenceSlugs.map(slug => {
                      const study = getStudyBySlug(slug);
                      return study && (
                        <li key={slug}>
                          <Link className="link inline-flex min-h-11 items-center" href={`/${locale}/onderzoeken/${slug}`}>
                            {study.plainTitle?.[locale] ?? study.topic[locale]} ({study.year})
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </section>
              </li>
            ))}
          </ol>
        </Spread>
      </Chapter>

      <Chapter as="div" tone="sheet">
        <Spread>
          <div className="measure">
            <p>
              <Link className="link inline-flex min-h-11 items-center" href={`/${locale}/groepslessen`}>
                {locale === "nl" ? "Bekijk de groepslessen in Baarn en Amersfoort" : "Explore group classes in Baarn and Amersfoort"}
              </Link>
            </p>
            <CtaRow
              className="mt-4"
              surface="dossier_krachttraining"
              primary={{ href: `/${locale}/blog`, label: dictionary.home.articles.ctaLabel, variant: "outline" }}
              secondary={{ href: `/${locale}/onderzoeken`, label: dictionary.home.research.ctaLabel }}
            />
          </div>
        </Spread>
      </Chapter>
    </>
  );
}

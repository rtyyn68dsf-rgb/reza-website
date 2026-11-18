import { guideArticles, strengthGuideTitle, strengthGuidePath } from "@/lib/strength-guide";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPublishedBlogPost, publishedBlogPosts } from "@/data/blog";
import { getStudyBySlug } from "@/data/studies";
import { type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { buildAlternates, buildBlogArticleJsonLd, buildBreadcrumbJsonLd } from "@/lib/seo";
import { formatLongDate } from "@/lib/format-date";
import { Chapter } from "@/components/ui/Chapter";
import { CtaRow } from "@/components/ui/CtaRow";
import { Spread } from "@/components/ui/Spread";
import { PerformanceProfileCard } from "@/components/performance-profile/PerformanceProfileCta";
import { ArticleText } from "@/components/blog/ArticleText";

/*
 * Artikel (redesign 14-10-2026): lange-leesweergave. Kop met auteur, rol en
 * datums in de kantlijn; tekst op leesbreedte; daarna bronnen (bibliotheek en
 * aanvullend met DOI/PMID), beperkingen en de medische disclaimers —
 * ongewijzigd van inhoud. Alleen gepubliceerde artikelen krijgen een route.
 */
export function generateStaticParams() {
  return publishedBlogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale; slug: string }> }): Promise<Metadata> {
  const { locale, slug } = await params;
  const post = getPublishedBlogPost(slug);
  if (!post) return {};

  return {
    // seoTitle bevat het merk al; `absolute` voorkomt een dubbel merk via het layout-template.
    title: { absolute: post.seoTitle[locale] },
    description: post.seoDescription[locale],
    alternates: buildAlternates(locale, `/blog/${slug}`),
    openGraph: {
      title: post.seoTitle[locale],
      description: post.seoDescription[locale],
      type: "article",
      publishedTime: post.gepubliceerdOp,
      modifiedTime: post.laatstBijgewerktOp,
      authors: [post.auteur.naam],
      url: `/${locale}/blog/${slug}`,
      siteName: "REZA Health & Performance",
      locale: locale === "nl" ? "nl_NL" : "en_US",
      images: [post.ogImage ?? `/og/reza-og-${locale}.png`],
    },
    twitter: {
      card: "summary_large_image",
      title: post.seoTitle[locale],
      description: post.seoDescription[locale],
      images: [post.ogImage ?? `/og/reza-og-${locale}.png`],
    },
  };
}

export default async function BlogArtikel({ params }: { params: Promise<{ locale: Locale; slug: string }> }) {
  const { locale, slug } = await params;
  const post = getPublishedBlogPost(slug);
  if (!post) notFound();

  const dictionary = getDictionary(locale);
  const { blog } = dictionary;
  const gerelateerd = post.gerelateerdeSlugs.map((s) => getPublishedBlogPost(s)).filter((p): p is NonNullable<typeof p> => Boolean(p));
  const bronnen = post.evidenceSlugs.map((s) => getStudyBySlug(s)).filter((study): study is NonNullable<typeof study> => Boolean(study));
  const articleJsonLd = buildBlogArticleJsonLd({
    locale,
    slug,
    headline: post.titel[locale],
    description: post.seoDescription[locale],
    datePublished: post.gepubliceerdOp,
    dateModified: post.laatstBijgewerktOp,
    authorName: post.auteur.naam,
    authorRole: post.auteur.rol[locale],
    image: post.ogImage,
  });
  const breadcrumbJsonLd = buildBreadcrumbJsonLd(locale, [
    { name: blog.hero.eyebrow, path: "/blog" },
    { name: post.titel[locale], path: `/blog/${slug}` },
  ]);

  return (
    <>
      {[articleJsonLd, breadcrumbJsonLd].map((block) => (
        <script key={block["@type"]} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(block).replace(/</g, "\\u003c") }} />
      ))}

      <header className="pt-8 sm:pt-12 lg:pt-16">
        <div className="page-wrap">
          <nav aria-label={dictionary.a11y.breadcrumb} className="text-meta">
            <Link href={`/${locale}/blog`} className="inline-flex min-h-11 items-center gap-1.5 text-fg-muted underline decoration-rule-strong underline-offset-4">
              <span aria-hidden="true">←</span> {blog.backToBlog}
            </Link>
          </nav>
          <Spread
            className="mt-6"
            margin={
              <dl className="grid grid-cols-2 gap-4 text-small sm:grid-cols-3 lg:grid-cols-1 lg:pt-2">
                <div>
                  <dt className="label">{blog.categoryLabel}</dt>
                  <dd className="mt-1 text-fg">{post.categorie[locale]}</dd>
                </div>
                <div>
                  <dt className="label">{blog.authorLabel}</dt>
                  <dd className="mt-1 text-fg">
                    {post.auteur.naam}
                    <span className="block text-fg-subtle">{post.auteur.rol[locale]}</span>
                  </dd>
                </div>
                <div>
                  <dt className="label">{blog.publishedLabel}</dt>
                  <dd className="mt-1 text-fg">
                    <time dateTime={post.gepubliceerdOp}>{formatLongDate(post.gepubliceerdOp, locale)}</time>
                    {post.laatstBijgewerktOp !== post.gepubliceerdOp ? (
                      <span className="block text-fg-subtle">
                        {blog.updatedLabel} <time dateTime={post.laatstBijgewerktOp}>{formatLongDate(post.laatstBijgewerktOp, locale)}</time>
                      </span>
                    ) : null}
                  </dd>
                </div>
              </dl>
            }
          >
            <h1 className="max-w-[22ch]">{post.titel[locale]}</h1>
            <p className="mt-5 measure text-lead text-fg-muted">{post.samenvatting[locale]}</p>
          </Spread>
          <div className="mt-10 border-t border-rule" />
        </div>
      </header>

      <Chapter tight aria-label={post.titel[locale]}>
        <Spread>
          <ArticleText alineas={post.inhoud.map((alinea) => alinea[locale])} />

          <div className="mt-14 measure border-t border-rule pt-8">
            {bronnen.length > 0 ? (
              <>
                <h2 className="text-h3">{blog.sourcesTitle}</h2>
                <ul className="mt-4 grid gap-4">
                  {bronnen.map((study) => (
                    <li key={study.slug}>
                      <Link href={`/${locale}/onderzoeken/${study.slug}`} className="link">
                        {study.plainTitle ? study.plainTitle[locale] : study.topic[locale]}
                      </Link>
                      <span className="mt-0.5 block text-small text-fg-subtle">
                        {study.authors.split(",")[0]} {locale === "nl" ? "e.a." : "et al."} · {study.year} · {study.journal}
                      </span>
                    </li>
                  ))}
                </ul>
              </>
            ) : null}
            {post.aanvullendeBronnen && post.aanvullendeBronnen.length > 0 ? (
              <>
                <h2 className="mt-8 text-h4">{blog.extraSourcesTitle}</h2>
                <ul className="mt-3 grid gap-4">
                  {post.aanvullendeBronnen.map((bron) => (
                    <li key={bron.doi}>
                      <span className="text-fg">{bron.citaat}</span>
                      <span className="mt-0.5 block text-small text-fg-subtle">
                        DOI:{" "}
                        <a href={`https://doi.org/${bron.doi}`} className="link">
                          {bron.doi}
                        </a>{" "}
                        · PMID: {bron.pmid}
                      </span>
                    </li>
                  ))}
                </ul>
              </>
            ) : null}
            <h2 className="mt-10 text-h4">{blog.limitationsTitle}</h2>
            <p className="mt-3 text-fg-muted">{post.review.beperkingen[locale]}</p>
            <p className="mt-6 border-l-2 border-rule-strong pl-5 text-small text-fg-muted">
              {post.review.medischeDisclaimer[locale]} {blog.generalDisclaimer}
            </p>
          </div>
        </Spread>
      </Chapter>

      {guideArticles.some(article => article.slug === post.slug) && <Chapter tight><Link className="link" href={`/${locale}${strengthGuidePath}`}>{strengthGuideTitle[locale]}</Link></Chapter>}
      {gerelateerd.length > 0 ? (
        <Chapter tight ruled aria-labelledby="gerelateerd">
          <Spread margin={<h2 id="gerelateerd" className="label">{blog.relatedTitle}</h2>}>
            <ul className="border-t border-rule">
              {gerelateerd.map((p) => (
                <li key={p.slug} className="border-b border-rule">
                  <Link href={`/${locale}/blog/${p.slug}`} className="group block py-5">
                    <span className="text-meta font-semibold text-fg-subtle">{p.categorie[locale]}</span>
                    <span className="mt-1 block font-display text-h4 text-fg underline decoration-transparent underline-offset-4 group-hover:decoration-rule-strong">
                      {p.titel[locale]}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </Spread>
        </Chapter>
      ) : null}

      {locale === "nl" ? (
        <Chapter tight>
          <Spread>
            <PerformanceProfileCard placement="blog_article" href={post.profielCtaUrl} />
          </Spread>
        </Chapter>
      ) : null}

      {/* Vervolg na een artikel (11-11-2026): verder in de bibliotheek, of zelf gaan sporten. */}
      <Chapter tone="sheet" tight aria-label={dictionary.home.research.ctaLabel}>
        <CtaRow
          surface="blog_article"
          primary={{ href: `/${locale}/onderzoeken`, label: dictionary.home.research.ctaLabel }}
          secondary={{ href: `/${locale}/groepslessen`, label: dictionary.onderzoeken.detail.contextualSecondary }}
        />
      </Chapter>
    </>
  );
}

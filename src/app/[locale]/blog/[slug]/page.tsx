import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { getPublishedBlogPost, publishedBlogPosts } from "@/data/blog";
import { getStudyBySlug } from "@/data/studies";
import { type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import {
  buildAlternates,
  buildBlogArticleJsonLd,
  buildBreadcrumbJsonLd,
} from "@/lib/seo";
import { PerformanceProfileCard } from "@/components/performance-profile/PerformanceProfileCta";
import { ArticleText } from "@/components/blog/ArticleText";

/*
 * Artikeltemplate — werkt zodra src/data/blog.ts echte, tweetalige
 * records bevat (generateStaticParams is leeg zolang blogPosts leeg is,
 * dus elke /blog/:slug geeft nu terecht een 404, in beide talen).
 */
export function generateStaticParams() {
  return publishedBlogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale; slug: string }>;
}): Promise<Metadata> {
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

export default async function BlogArtikel({
  params,
}: {
  params: Promise<{ locale: Locale; slug: string }>;
}) {
  const { locale, slug } = await params;
  const post = getPublishedBlogPost(slug);
  if (!post) notFound();

  const dictionary = getDictionary(locale);
  const { blog } = dictionary;
  const gerelateerd = post.gerelateerdeSlugs
    .map((s) => getPublishedBlogPost(s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));
  const bronnen = post.evidenceSlugs
    .map((s) => getStudyBySlug(s))
    .filter((study): study is NonNullable<typeof study> => Boolean(study));
  const dateLocale = locale === "nl" ? "nl-NL" : "en-GB";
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
        <script
          key={block["@type"]}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(block).replace(/</g, "\\u003c"),
          }}
        />
      ))}
      <Section rhythm="tight">
        <Container width="article">
          <Eyebrow>{`${blog.hero.eyebrow} // ${post.categorie[locale]}`}</Eyebrow>
          <h1 className="mt-3">{post.titel[locale]}</h1>
          <p className="mt-4 text-[0.8125rem] text-subtle-foreground">
            {post.auteur.naam}, {post.auteur.rol[locale]} ·{" "}
            {new Date(post.gepubliceerdOp).toLocaleDateString(dateLocale, {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </p>
          {post.laatstBijgewerktOp !== post.gepubliceerdOp && (
            <p className="mt-1 text-[0.75rem] text-subtle-foreground">
              {blog.updatedLabel}{" "}
              {new Date(post.laatstBijgewerktOp).toLocaleDateString(dateLocale, {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </p>
          )}
        </Container>
      </Section>

      <Section rhythm="tight" className="!pt-0">
        <Container width="article">
          <ArticleText alineas={post.inhoud.map((alinea) => alinea[locale])} />
        </Container>
      </Section>

      <Section rhythm="tight" className="!pt-0">
        <Container width="article">
          <div className="border-t border-border pt-8">
            {bronnen.length > 0 && (
              <>
                <h2 className="!text-base">{blog.sourcesTitle}</h2>
                <ul className="mt-4 space-y-3">
                  {bronnen.map((study) => (
                    <li key={study.slug}>
                      <Link
                        href={`/${locale}/onderzoeken/${study.slug}`}
                        className="text-foreground underline underline-offset-4 transition-colors duration-150 hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                      >
                        {study.plainTitle ? study.plainTitle[locale] : study.topic[locale]}
                      </Link>
                      <span className="block text-[0.875rem] text-subtle-foreground">
                        {study.authors.split(",")[0]} e.a. · {study.year} · {study.journal}
                      </span>
                    </li>
                  ))}
                  {post.aanvullendeBronnen?.map((bron) => (
                    <li key={bron.doi}>
                      <span className="text-foreground">{bron.citaat}</span>
                      <span className="block text-[0.875rem] text-subtle-foreground">
                        DOI:{" "}
                        <a
                          href={`https://doi.org/${bron.doi}`}
                          className="underline underline-offset-4 transition-colors duration-150 hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                        >
                          {bron.doi}
                        </a>{" "}
                        · PMID: {bron.pmid}
                      </span>
                    </li>
                  ))}
                </ul>
              </>
            )}
            <h2 className="mt-8 !text-base">{blog.limitationsTitle}</h2>
            <p className="mt-3 text-muted-foreground">{post.review.beperkingen[locale]}</p>
            <p className="mt-6 text-[0.9375rem] leading-relaxed text-muted-foreground">
              {post.review.medischeDisclaimer[locale]} {blog.generalDisclaimer}
            </p>
          </div>
        </Container>
      </Section>

      {gerelateerd.length > 0 && (
        <Section rhythm="tight" className="!pt-0">
          <Container width="wide">
            <h2 className="!text-base">{blog.relatedTitle}</h2>
            <ul className="mt-6 grid gap-6 sm:grid-cols-3">
              {gerelateerd.map((p) => (
                <li key={p.slug}>
                  <Link href={`/${locale}/blog/${p.slug}`} className="group block h-full">
                    <Reveal>
                      <Card interactive className="h-full">
                        <span className="text-eyebrow">{p.categorie[locale]}</span>
                        <h3 className="mt-3 !text-lg !normal-case !tracking-normal text-foreground group-hover:text-gold">
                          {p.titel[locale]}
                        </h3>
                      </Card>
                    </Reveal>
                  </Link>
                </li>
              ))}
            </ul>
          </Container>
        </Section>
      )}

      {locale === "nl" ? (
        <Section rhythm="tight" className="!pt-0">
          <Container width="article">
            <PerformanceProfileCard placement="blog_article" href={post.profielCtaUrl} />
          </Container>
        </Section>
      ) : null}

      <Section rhythm="tight" className="!pt-0">
        <Container width="wide">
          <Button href={`/${locale}/blog`} variant="ghost">
            {blog.backToBlog}
          </Button>
        </Container>
      </Section>
    </>
  );
}

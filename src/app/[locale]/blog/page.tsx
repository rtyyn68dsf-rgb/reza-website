import { strengthGuideLabels, strengthGuidePath } from "@/lib/strength-guide";
import Link from "next/link";
import type { Metadata } from "next";
import { BlogList } from "@/components/blog/BlogList";
import { publishedBlogPosts } from "@/data/blog";
import { type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { buildBreadcrumbJsonLd, buildCollectionPageJsonLd, buildPageMetadata } from "@/lib/seo";
import { formatLongDate } from "@/lib/format-date";
import { fill } from "@/lib/library-stats";
import { JsonLd } from "@/components/seo/JsonLd";
import { Chapter } from "@/components/ui/Chapter";
import { PageIntro } from "@/components/ui/PageIntro";
import { EntryRoutes } from "@/components/home/EntryRoutes";
import { Spread } from "@/components/ui/Spread";

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }): Promise<Metadata> {
  const { locale } = await params;
  const d = getDictionary(locale);
  return buildPageMetadata({ locale, path: "/blog", title: d.blog.meta.title, description: d.blog.meta.description, siteName: d.meta.siteName });
}

/** Artikelen (redesign 14-10-2026): redactionele index, nieuwste eerst. */
export default async function Blog({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const dictionary = getDictionary(locale);
  const { blog } = dictionary;
  // Nieuwste eerst; de datum van de nieuwste blog staat zichtbaar onder de inleiding en in de gestructureerde data.
  const posts = [...publishedBlogPosts].sort((a, b) => b.gepubliceerdOp.localeCompare(a.gepubliceerdOp));
  const latest = posts[0]?.gepubliceerdOp;

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd(locale, [
          { name: dictionary.meta.siteName, path: "" },
          { name: dictionary.nav.blog, path: "/blog" },
        ])}
      />
      <JsonLd
        data={buildCollectionPageJsonLd({
          locale,
          path: "/blog",
          name: blog.meta.title,
          description: blog.meta.description,
          dateModified: latest,
          hasPart: posts.map((post) => ({ type: "Article", name: post.titel[locale], path: `/blog/${post.slug}` })),
        })}
      />
      <PageIntro
        label={blog.hero.eyebrow}
        title={blog.hero.title}
        lead={blog.hero.lead}
        facts={[{ label: dictionary.facts.articlesLabel, value: <span className="numerals">{publishedBlogPosts.length}</span> }]}
      >
        {latest ? (
          <p className="mt-4 text-meta text-fg-subtle">
            {fill(blog.latestPost, { date: formatLongDate(latest, locale) })}
          </p>
        ) : null}
        <EntryRoutes locale={locale} dictionary={dictionary} surface="blog_intro" omit="blogs" className="mt-8 max-w-[40rem]" />
      </PageIntro>
      <Chapter tight aria-label={blog.hero.title}>
        <Spread>
          <p className="mb-6"><Link className="link" href={`/${locale}${strengthGuidePath}`}>{strengthGuideLabels[locale].link}</Link></p>
          <BlogList posts={publishedBlogPosts} locale={locale} labels={blog} />
        </Spread>
      </Chapter>
    </>
  );
}

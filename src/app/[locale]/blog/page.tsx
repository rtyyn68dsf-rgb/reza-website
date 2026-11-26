import { strengthGuideTitle, strengthGuidePath } from "@/lib/strength-guide";
import Link from "next/link";
import type { Metadata } from "next";
import { BlogList } from "@/components/blog/BlogList";
import { publishedBlogPosts } from "@/data/blog";
import { type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { buildBreadcrumb, buildPageMetadata } from "@/lib/seo";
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

  return (
    <>
      <JsonLd
        data={buildBreadcrumb([
          { name: dictionary.meta.siteName, url: `https://rezahealthandperformance.nl/${locale}` },
          { name: dictionary.nav.blog },
        ])}
      />
      <PageIntro
        label={blog.hero.eyebrow}
        title={blog.hero.title}
        lead={blog.hero.lead}
        facts={[{ label: dictionary.facts.articlesLabel, value: <span className="numerals">{publishedBlogPosts.length}</span> }]}
      >
        <p className="mt-4 text-meta text-fg-subtle">{blog.lastUpdated}</p>
        <EntryRoutes locale={locale} dictionary={dictionary} surface="blog_intro" omit="blogs" className="mt-8 max-w-[40rem]" />
      </PageIntro>
      <Chapter tight aria-label={blog.hero.title}>
        <Spread>
          <p className="mb-6"><Link className="link" href={`/${locale}${strengthGuidePath}`}>{strengthGuideTitle[locale]}</Link></p>
          <BlogList posts={publishedBlogPosts} locale={locale} labels={blog} />
        </Spread>
      </Chapter>
    </>
  );
}

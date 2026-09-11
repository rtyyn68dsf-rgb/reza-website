import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Section } from "@/components/ui/Section";
import { BlogList } from "@/components/blog/BlogList";
import { publishedBlogPosts } from "@/data/blog";
import { type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { buildAlternates, buildSocialCard } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const d = getDictionary(locale);
  return {
    title: d.blog.meta.title,
    description: d.blog.meta.description,
    alternates: buildAlternates(locale, "/blog"),
    ...buildSocialCard({
      locale,
      path: "/blog",
      title: d.blog.meta.title,
      description: d.blog.meta.description,
      siteName: d.meta.siteName,
    }),
  };
}

export default async function Blog({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const dictionary = getDictionary(locale);
  const { blog } = dictionary;

  return (
    <>
      <Section rhythm="tight">
        <Container width="article">
          <Eyebrow>{blog.hero.eyebrow}</Eyebrow>
          <h1 className="mt-3">{blog.hero.title}</h1>
          <p className="text-lead mt-4">{blog.hero.lead}</p>
          <p className="mt-4 text-[0.8125rem] text-subtle-foreground">{blog.lastUpdated}</p>
        </Container>
      </Section>

      <Section rhythm="tight" className="!pt-0">
        <Container width="wide">
          <BlogList posts={publishedBlogPosts} locale={locale} labels={blog} />
        </Container>
      </Section>
    </>
  );
}

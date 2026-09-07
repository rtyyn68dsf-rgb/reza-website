import { describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));
import {
  blogPosts,
  draftBlogPosts,
  getPublishedBlogPost,
  publishedBlogPosts,
} from "@/data/blog";
import { studies } from "@/data/studies";
import sitemap from "@/app/sitemap";
import {
  generateMetadata,
  generateStaticParams,
} from "@/app/[locale]/blog/[slug]/page";

describe("medische blogpublicatiepoort", () => {
  it("houdt precies vier tweetalige concepten achter de poort", () => {
    expect(blogPosts).toHaveLength(4);
    expect(draftBlogPosts).toHaveLength(4);
    expect(publishedBlogPosts).toHaveLength(0);

    for (const post of draftBlogPosts) {
      expect(post.status).toBe("draft");
      expect(post.slug.trim()).not.toBe("");
      expect(post.categorie.nl.trim()).not.toBe("");
      expect(post.categorie.en.trim()).not.toBe("");
      expect(post.titel.nl.trim()).not.toBe("");
      expect(post.titel.en.trim()).not.toBe("");
      expect(post.samenvatting.nl.trim()).not.toBe("");
      expect(post.samenvatting.en.trim()).not.toBe("");
      expect(post.seoTitle.nl.trim()).not.toBe("");
      expect(post.seoTitle.en.trim()).not.toBe("");
      expect(post.seoDescription.nl.trim()).not.toBe("");
      expect(post.seoDescription.en.trim()).not.toBe("");
      expect(post.inhoud.length).toBeGreaterThan(0);
      for (const paragraph of post.inhoud) {
        expect(paragraph.nl.trim()).not.toBe("");
        expect(paragraph.en.trim()).not.toBe("");
      }
    }
  });

  it("gebruikt unieke slugs en uitsluitend bestaande evidence-slugs", () => {
    const slugs = blogPosts.map((post) => post.slug);
    expect(new Set(slugs).size).toBe(slugs.length);

    const evidenceSlugs = new Set(studies.map((study) => study.slug));
    for (const post of blogPosts) {
      expect(post.evidenceSlugs.length).toBeGreaterThan(0);
      for (const slug of post.evidenceSlugs) {
        expect(evidenceSlugs.has(slug), `${post.slug}: ${slug}`).toBe(true);
      }
    }
  });

  it("sluit drafts uit van lookup, static params en sitemap", () => {
    expect(generateStaticParams()).toEqual([]);
    const urls = sitemap().map((entry) => entry.url);

    for (const draft of draftBlogPosts) {
      expect(getPublishedBlogPost(draft.slug)).toBeUndefined();
      expect(urls.some((url) => url.endsWith(`/blog/${draft.slug}`))).toBe(false);
    }
  });

  it("maakt voor een draft geen canonical, Open Graph of andere metadata", async () => {
    const metadata = await generateMetadata({
      params: Promise.resolve({
        locale: "nl",
        slug: draftBlogPosts[0].slug,
      }),
    });

    expect(metadata).toEqual({});
  });
});

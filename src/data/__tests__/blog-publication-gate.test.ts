import { describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));
import {
  blogPosts,
  draftBlogPosts,
  getPublishedBlogPost,
  passesBlogPublicationGate,
  publishedBlogPosts,
  selectPublishedBlogPosts,
  type BlogPost,
  type BlogPostPublished,
} from "@/data/blog";
import { studies } from "@/data/studies";
import sitemap from "@/app/sitemap";
import {
  generateMetadata,
  generateStaticParams,
} from "@/app/[locale]/blog/[slug]/page";

describe("medische blogpublicatiepoort", () => {
  function volledigGereviewdTestrecord(): BlogPostPublished {
    const basis = draftBlogPosts[0];
    return {
      ...basis,
      slug: "synthetisch-volledig-gereviewd",
      status: "published",
      review: {
        status: "gereviewd",
        reviewerNaam: "Menselijke testreviewer",
        gereviewdOp: "2026-09-07",
        evidenceGeverifieerd: true,
        vertalingenGeverifieerd: true,
        beperkingen: {
          nl: "Synthetisch testrecord; geen echte publicatie.",
          en: "Synthetic test record; not a real publication.",
        },
        medischeDisclaimer: {
          nl: "Algemene informatie; geen medisch advies.",
          en: "General information; not medical advice.",
        },
      },
      gepubliceerdOp: "2026-09-08",
      laatstBijgewerktOp: "2026-09-08",
    };
  }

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

  it("laat een synthetisch volledig gereviewd record de formele poort passeren", () => {
    const record = volledigGereviewdTestrecord();

    expect(passesBlogPublicationGate(record)).toBe(true);
    expect(selectPublishedBlogPosts([record])).toEqual([record]);
  });

  it.each([
    ["reviewstatus", (post: BlogPostPublished) => ({ ...post, status: "review" })],
    ["formele reviewuitkomst", (post: BlogPostPublished) => ({ ...post, review: { ...post.review, status: undefined } })],
    ["reviewrecord", (post: BlogPostPublished) => ({ ...post, review: undefined })],
    ["reviewernaam", (post: BlogPostPublished) => ({ ...post, review: { ...post.review, reviewerNaam: "" } })],
    ["reviewdatum", (post: BlogPostPublished) => ({ ...post, review: { ...post.review, gereviewdOp: "07-09-2026" } })],
    ["evidencecontrole", (post: BlogPostPublished) => ({ ...post, review: { ...post.review, evidenceGeverifieerd: false } })],
    ["vertaalcontrole", (post: BlogPostPublished) => ({ ...post, review: { ...post.review, vertalingenGeverifieerd: false } })],
    ["beperkingsnotitie", (post: BlogPostPublished) => ({ ...post, review: { ...post.review, beperkingen: { nl: "", en: "" } } })],
    ["medische disclaimer", (post: BlogPostPublished) => ({ ...post, review: { ...post.review, medischeDisclaimer: { nl: "", en: "" } } })],
    ["bestaande evidence", (post: BlogPostPublished) => ({ ...post, evidenceSlugs: ["bestaat-niet"] })],
    ["Nederlandse en Engelse inhoud", (post: BlogPostPublished) => ({ ...post, inhoud: [{ nl: "Tekst", en: "" }] })],
    ["SEO-velden", (post: BlogPostPublished) => ({ ...post, seoDescription: { nl: "", en: "" } })],
    ["Open Graph-afbeelding", (post: BlogPostPublished) => ({ ...post, ogImage: "" })],
    ["auteurvelden", (post: BlogPostPublished) => ({ ...post, auteur: { ...post.auteur, naam: "" } })],
    ["publicatiedatum", (post: BlogPostPublished) => ({ ...post, gepubliceerdOp: "morgen" })],
    ["updatedatum", (post: BlogPostPublished) => ({ ...post, laatstBijgewerktOp: "2026-09-07" })],
  ])("weigert publicatie zonder geldige %s", (_veld, wijzig) => {
    const onvolledig = wijzig(volledigGereviewdTestrecord()) as BlogPost;

    expect(passesBlogPublicationGate(onvolledig)).toBe(false);
    expect(selectPublishedBlogPosts([onvolledig])).toEqual([]);
  });
});

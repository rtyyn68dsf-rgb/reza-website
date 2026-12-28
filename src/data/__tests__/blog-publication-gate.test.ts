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
import { extractLinks, isHeading, renderInline } from "@/components/blog/ArticleText";
import sitemap from "@/app/sitemap";
import {
  generateMetadata,
  generateStaticParams,
} from "@/app/[locale]/blog/[slug]/page";

describe("medische blogpublicatiepoort", () => {
  function volledigGereviewdTestrecord(): BlogPostPublished {
    const basis = blogPosts[0];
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

  it("publiceert precies zestien tweetalige, gereviewde artikelen; er staat één concept open", () => {
    // 01-11-2026: novembereditie (zwaar of licht tillen) van review naar published; merge van de PR is het akkoord.
    // 13-11-2026: tweede novemberartikel (spierverlies vanaf dertig en de feestdagen) gepubliceerd na lezing en akkoord van Roberto.
    // 14-12-2026: vier artikelen (volle agenda, trainingspauze, goede voornemens, trainingsschema van ChatGPT)
    // gepubliceerd op verzoek en met akkoord van Roberto.
    // 17-12-2026: jaaroverzicht "Wat er in 2026 veranderde in fitness" gepubliceerd op verzoek van Roberto.
    // 19-12-2026: avondtraining en beweegpauzes gepubliceerd na lezing en akkoord van Roberto; daarna ook
    // afvallen met of zonder medicatie, na zijn juridische akkoord.
    // 28-12-2026: concept voor de januari-editie (sprints of duurtraining) toegevoegd; nog niet gelezen door Roberto.
    expect(blogPosts).toHaveLength(17);
    expect(draftBlogPosts.map((post) => post.slug)).toEqual(["korte-sprints-of-doorfietsen"]);
    expect(blogPosts.filter((post) => post.status === "review")).toEqual([]);
    expect(publishedBlogPosts).toHaveLength(16);

    for (const post of publishedBlogPosts) {
      expect(post.status).toBe("published");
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

  it("sluit een niet-bestaand concept uit van lookup en metadata", async () => {
    expect(generateStaticParams()).toHaveLength(16);
    const urls = sitemap().map((entry) => entry.url);

    expect(getPublishedBlogPost("tijdelijk-concept")).toBeUndefined();
    expect(urls.some((url) => url.endsWith("/blog/tijdelijk-concept"))).toBe(false);
  });

  it("houdt het januari-concept achter de poort en vrij van gedachtestreepjes en dode bloglinks", async () => {
    const slug = "korte-sprints-of-doorfietsen";
    const concept = blogPosts.find((post) => post.slug === slug)!;
    expect(concept.status).toBe("draft");
    expect(getPublishedBlogPost(slug)).toBeUndefined();
    expect(generateStaticParams().some((params) => params.slug === slug)).toBe(false);
    expect(sitemap().some((entry) => entry.url.includes(slug))).toBe(false);
    for (const locale of ["nl", "en"] as const) {
      expect(await generateMetadata({ params: Promise.resolve({ locale, slug }) })).toEqual({});
      const tekst = concept.inhoud.map((alinea) => alinea[locale]).join("\n");
      expect(tekst).not.toMatch(/[–—]/);
      for (const [, doel] of tekst.matchAll(/\]\(\/(?:nl|en)\/blog\/([^)]+)\)/g)) {
        expect(getPublishedBlogPost(doel), doel).toBeDefined();
      }
      for (const [, doel] of tekst.matchAll(/\]\(\/(?:nl|en)\/onderzoeken\/([^)]+)\)/g)) {
        expect(studies.some((study) => study.slug === doel), doel).toBe(true);
      }
    }
  });

  it("maakt voor een niet-bestaand concept geen canonical, Open Graph of metadata", async () => {
    const metadata = await generateMetadata({
      params: Promise.resolve({
        locale: "nl",
        slug: "tijdelijk-concept",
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
    ["aanvullende bron met DOI en PMID", (post: BlogPostPublished) => ({ ...post, aanvullendeBronnen: [{ citaat: "Bron", doi: "", pmid: "" }] })],
    ["profiellink op het eigen domein", (post: BlogPostPublished) => ({ ...post, profielCtaUrl: "https://example.com/?utm_source=blog" })],
  ])("weigert publicatie zonder geldige %s", (_veld, wijzig) => {
    const onvolledig = wijzig(volledigGereviewdTestrecord()) as BlogPost;

    expect(passesBlogPublicationGate(onvolledig)).toBe(false);
    expect(selectPublishedBlogPosts([onvolledig])).toEqual([]);
  });
});

describe("oktoberblog 2026: minimale effectieve dosis krachttraining", () => {
  const SLUG = "minimale-effectieve-dosis-krachttraining";
  const CAMPAGNE =
    "https://profiel.rezahealthandperformance.nl/?utm_source=blog&utm_medium=organic&utm_campaign=oktober_2026_minimale_dosis";

  it("is gepubliceerd, gereviewd en gekoppeld aan bestaande evidence", () => {
    const post = getPublishedBlogPost(SLUG);
    expect(post).toBeDefined();
    expect(post?.gepubliceerdOp).toBe("2026-09-25");
    expect(post?.evidenceSlugs).toEqual([
      "trainingsvolume-fysiek-functioneren-ouderen",
      "dosis-respons-krachttraining-gezonde-oudere-volwassenen",
    ]);
    const dois = post?.evidenceSlugs.map((slug) => studies.find((s) => s.slug === slug)?.doi);
    expect(dois).toEqual(["10.1007/s40279-024-02123-z", "10.1007/s40279-015-0385-9"]);
    expect(post?.aanvullendeBronnen).toEqual([
      expect.objectContaining({ doi: "10.1016/j.exger.2017.09.012", pmid: "28962853" }),
    ]);
  });

  it("zet de SEO-titel absoluut, zodat het merk niet dubbel in de titel staat", async () => {
    for (const locale of ["nl", "en"] as const) {
      const metadata = await generateMetadata({ params: Promise.resolve({ locale, slug: SLUG }) });
      expect(metadata.title).toEqual({ absolute: getPublishedBlogPost(SLUG)?.seoTitle[locale] });
    }
  });

  it("staat in de sitemap in beide talen", () => {
    const urls = sitemap().map((entry) => entry.url);
    expect(urls.some((url) => url.endsWith(`/nl/blog/${SLUG}`))).toBe(true);
    expect(urls.some((url) => url.endsWith(`/en/blog/${SLUG}`))).toBe(true);
  });

  it("verwijst primair naar het Performance Profile met de oktobercampagne", () => {
    const post = getPublishedBlogPost(SLUG);
    expect(post?.profielCtaUrl).toBe(CAMPAGNE);
    const nl = post?.inhoud.map((alinea) => alinea.nl).join("\n") ?? "";
    const links = extractLinks(nl);
    expect(links.filter((link) => link.href.startsWith("https://profiel."))).toEqual([
      { label: "Performance Profile", href: CAMPAGNE },
    ]);
    // Het profiel is alleen Nederlandstalig; de Engelse tekst linkt er niet naar.
    const en = post?.inhoud.map((alinea) => alinea.en).join("\n") ?? "";
    expect(en).not.toContain("profiel.rezahealthandperformance.nl");
  });

  it("linkt intern alleen naar bestaande, gepubliceerde artikelen en pagina's", () => {
    const post = getPublishedBlogPost(SLUG);
    for (const locale of ["nl", "en"] as const) {
      const tekst = post?.inhoud.map((alinea) => alinea[locale]).join("\n") ?? "";
      const intern = extractLinks(tekst).filter((link) => link.href.startsWith("/"));
      expect(intern.length).toBeGreaterThanOrEqual(3);
      for (const { href } of intern) {
        expect(href.startsWith(`/${locale}/`), href).toBe(true);
        const blogMatch = href.match(/\/blog\/([^/]+)$/);
        if (blogMatch) expect(getPublishedBlogPost(blogMatch[1]), href).toBeDefined();
        else expect([`/${locale}/groepslessen`, `/${locale}/personal-training`]).toContain(href);
      }
    }
  });

  it("gebruikt tussenkoppen en geen gedachtestreepjes of verboden opvulwoorden", () => {
    const post = getPublishedBlogPost(SLUG);
    const nl = post?.inhoud.map((alinea) => alinea.nl) ?? [];
    expect(nl.filter(isHeading).length).toBeGreaterThanOrEqual(4);
    const tekst = nl.join("\n");
    expect(tekst).not.toMatch(/[—–]/);
    expect(tekst).not.toMatch(/\b(cruciaal|baanbrekend|naadloos|essentieel|transformatief|robuust|gamechanger|ongekend)\b/i);
    expect(tekst).not.toMatch(/\bje\b|\bjouw?\b/i); // u-vorm
  });
});

describe("maandeditie oktober 2026: creatine naast krachttraining na de vijftig", () => {
  const SLUG = "creatine-krachttraining-na-vijftig";
  const CAMPAGNE =
    "https://profiel.rezahealthandperformance.nl/?utm_source=blog&utm_medium=organic&utm_campaign=oktober_2026_creatine";

  it("is gepubliceerd, gereviewd en gekoppeld aan bestaande evidence", () => {
    const post = getPublishedBlogPost(SLUG);
    expect(post).toBeDefined();
    expect(post?.gepubliceerdOp).toBe("2026-10-02");
    const bronnen = post?.evidenceSlugs.map((slug) => {
      const study = studies.find((s) => s.slug === slug);
      return [study?.doi, study?.pmid];
    });
    expect(bronnen).toEqual([
      ["10.3389/fnut.2026.1919884", "42712402"],
      ["10.1080/15502783.2026.2668435", "42141930"],
      ["10.1519/JSC.0000000000004862", "39074168"],
      ["10.3390/nu15092116", "37432300"],
    ]);
  });

  it("zet de SEO-titel absoluut, zodat het merk niet dubbel in de titel staat", async () => {
    for (const locale of ["nl", "en"] as const) {
      const metadata = await generateMetadata({ params: Promise.resolve({ locale, slug: SLUG }) });
      expect(metadata.title).toEqual({ absolute: getPublishedBlogPost(SLUG)?.seoTitle[locale] });
    }
  });

  it("staat in de sitemap in beide talen", () => {
    const urls = sitemap().map((entry) => entry.url);
    expect(urls.some((url) => url.endsWith(`/nl/blog/${SLUG}`))).toBe(true);
    expect(urls.some((url) => url.endsWith(`/en/blog/${SLUG}`))).toBe(true);
  });

  it("verwijst primair naar het Performance Profile met de eigen campagne", () => {
    const post = getPublishedBlogPost(SLUG);
    expect(post?.profielCtaUrl).toBe(CAMPAGNE);
    const nl = post?.inhoud.map((alinea) => alinea.nl).join("\n") ?? "";
    expect(extractLinks(nl).filter((link) => link.href.startsWith("https://profiel."))).toEqual([
      { label: "Performance Profile", href: CAMPAGNE },
    ]);
    const en = post?.inhoud.map((alinea) => alinea.en).join("\n") ?? "";
    expect(en).not.toContain("profiel.rezahealthandperformance.nl");
  });

  it("linkt intern alleen naar bestaande artikelen, onderzoeken en pagina's", () => {
    const post = getPublishedBlogPost(SLUG);
    const evidence = new Set(studies.map((s) => s.slug));
    for (const locale of ["nl", "en"] as const) {
      const tekst = post?.inhoud.map((alinea) => alinea[locale]).join("\n") ?? "";
      const intern = extractLinks(tekst).filter((link) => link.href.startsWith("/"));
      expect(intern.length).toBeGreaterThanOrEqual(4);
      for (const { href } of intern) {
        expect(href.startsWith(`/${locale}/`), href).toBe(true);
        const blogMatch = href.match(/\/blog\/([^/]+)$/);
        const studieMatch = href.match(/\/onderzoeken\/([^/]+)$/);
        if (blogMatch) expect(getPublishedBlogPost(blogMatch[1]), href).toBeDefined();
        else if (studieMatch) expect(evidence.has(studieMatch[1]), href).toBe(true);
        else expect([`/${locale}/groepslessen`, `/${locale}/personal-training`]).toContain(href);
      }
    }
  });

  it("gebruikt tussenkoppen en geen gedachtestreepjes of verboden opvulwoorden", () => {
    const post = getPublishedBlogPost(SLUG);
    const nl = post?.inhoud.map((alinea) => alinea.nl) ?? [];
    expect(nl.filter(isHeading).length).toBeGreaterThanOrEqual(4);
    const tekst = nl.join("\n");
    expect(tekst).not.toMatch(/[—–]/);
    expect(tekst).not.toMatch(/\b(cruciaal|baanbrekend|naadloos|essentieel|transformatief|robuust|gamechanger|ongekend)\b/i);
    expect(tekst).not.toMatch(/\bje\b|\bjouw?\b/i); // u-vorm
    const en = post?.inhoud.map((alinea) => alinea.en).join("\n") ?? "";
    expect(en).not.toMatch(/[—–]/);
  });
});

describe("artikeltekst: tussenkoppen en inline links", () => {
  it("herkent alleen veilige interne en https-links", () => {
    expect(extractLinks("Zie [dit](/nl/blog/x) en [dat](https://example.org/)")).toEqual([
      { label: "dit", href: "/nl/blog/x" },
      { label: "dat", href: "https://example.org/" },
    ]);
    expect(extractLinks("[fout](javascript:alert(1)) en [ook](//evil.test)")).toEqual([]);
  });

  it("laat bestaande artikelen zonder opmaak ongewijzigd", () => {
    const opgemaakt = [
      "minimale-effectieve-dosis-krachttraining",
      "creatine-krachttraining-na-vijftig",
      "zwaar-of-licht-krachttraining-spiergroei",
      // 13-11-2026: de vier artikelen van 9 september zijn herschreven met koppen en interne links.
      "trainen-tot-falen-of-niet",
      "eiwitinname-hoeveelheid-timing",
      "slaaptekort-en-prestatie",
      "gewoontes-vormen-voor-consistentie",
      "spierverlies-begint-rond-dertig-feestdagen",
      // 14-12-2026: de vier nieuwe artikelen hebben koppen en interne links.
      "krachttraining-volle-agenda-ondernemers",
      "twee-weken-minder-trainen-wat-verliest-u",
      "goede-voornemens-die-januari-overleven",
      "trainingsschema-van-chatgpt-wat-onderzoek-zegt",
      // 17-12-2026: jaaroverzicht 2026 met koppen en links naar de bibliotheek.
      "wat-er-in-2026-veranderde-in-fitness",
      // 19-12-2026: de drie artikelen van die dag hebben koppen en interne links.
      "afvallen-met-of-zonder-medicatie-krachttraining",
      "s-avonds-trainen-en-slaap",
      "beweegpauzes-op-het-werk-hoofd-en-nek",
    ];
    for (const post of publishedBlogPosts.filter((p) => !opgemaakt.includes(p.slug))) {
      for (const alinea of post.inhoud) {
        expect(isHeading(alinea.nl)).toBe(false);
        expect(renderInline(alinea.nl)).toEqual([alinea.nl]);
      }
    }
  });
});

describe("maandeditie november 2026: zwaar of licht tillen", () => {
  const SLUG = "zwaar-of-licht-krachttraining-spiergroei";
  const CAMPAGNE =
    "https://profiel.rezahealthandperformance.nl/?utm_source=blog&utm_medium=organic&utm_campaign=november_2026_zwaar_of_licht";

  it("is gepubliceerd, gereviewd en gekoppeld aan bestaande evidence met DOI en PMID", () => {
    const post = getPublishedBlogPost(SLUG);
    expect(post).toBeDefined();
    expect(post?.gepubliceerdOp).toBe("2026-11-13");
    expect(post?.review.reviewerNaam).toBe("Roberto Djaló");
    const bronnen = post?.evidenceSlugs.map((slug) => {
      const study = studies.find((s) => s.slug === slug);
      return [study?.doi, study?.pmid];
    });
    expect(bronnen).toEqual([
      ["10.1519/JSC.0000000000002200", "28834797"],
      ["10.1139/apnm-2021-0515", "35015560"],
      ["10.3390/sports9020032", "33671664"],
      ["10.1519/JSC.0000000000005302", "42709703"],
      ["10.1016/j.jshs.2021.01.007", "33497853"],
    ]);
  });

  it("heeft een absolute SEO-titel en staat in de sitemap in beide talen", async () => {
    const urls = sitemap().map((entry) => entry.url);
    for (const locale of ["nl", "en"] as const) {
      const metadata = await generateMetadata({ params: Promise.resolve({ locale, slug: SLUG }) });
      expect(metadata.title).toEqual({ absolute: getPublishedBlogPost(SLUG)?.seoTitle[locale] });
      expect(urls.some((url) => url.endsWith(`/${locale}/blog/${SLUG}`))).toBe(true);
    }
  });

  it("verwijst alleen in het Nederlands naar het Performance Profile en linkt intern alleen naar bestaande artikelen, onderzoeken en pagina's", () => {
    const post = getPublishedBlogPost(SLUG);
    expect(post?.profielCtaUrl).toBe(CAMPAGNE);
    const nl = post?.inhoud.map((alinea) => alinea.nl).join("\n") ?? "";
    expect(extractLinks(nl).filter((link) => link.href.startsWith("https://profiel."))).toEqual([
      { label: "Performance Profile", href: CAMPAGNE },
    ]);
    const evidence = new Set(studies.map((s) => s.slug));
    for (const locale of ["nl", "en"] as const) {
      const tekst = post?.inhoud.map((alinea) => alinea[locale]).join("\n") ?? "";
      if (locale === "en") expect(tekst).not.toContain("profiel.rezahealthandperformance.nl");
      const intern = extractLinks(tekst).filter((link) => link.href.startsWith("/"));
      expect(intern.length).toBeGreaterThanOrEqual(4);
      for (const { href } of intern) {
        expect(href.startsWith(`/${locale}/`), href).toBe(true);
        const blogMatch = href.match(/\/blog\/([^/]+)$/);
        const studieMatch = href.match(/\/onderzoeken\/([^/]+)$/);
        if (blogMatch) expect(getPublishedBlogPost(blogMatch[1]), href).toBeDefined();
        else if (studieMatch) expect(evidence.has(studieMatch[1]), href).toBe(true);
        else expect([`/${locale}/groepslessen`, `/${locale}/personal-training`]).toContain(href);
      }
    }
  });

  it("gebruikt tussenkoppen en geen gedachtestreepjes, verboden opvulwoorden of bronclaims buiten het abstract", () => {
    const post = getPublishedBlogPost(SLUG);
    const nl = post?.inhoud.map((alinea) => alinea.nl) ?? [];
    expect(nl.filter(isHeading).length).toBeGreaterThanOrEqual(4);
    const tekst = nl.join("\n");
    expect(tekst).not.toMatch(/\b(cruciaal|baanbrekend|naadloos|essentieel|transformatief|robuust|gamechanger|ongekend)\b/i);
    expect(tekst).not.toMatch(/\bje\b|\bjouw?\b/i); // u-vorm
    const en = post?.inhoud.map((alinea) => alinea.en).join("\n") ?? "";
    expect(`${tekst}\n${en}`).not.toMatch(/[—–]/);
    // 01-11-2026: "8 tot 12 herhalingen" staat niet in het abstract van Schoenfeld 2021 (PMID 33671664).
    expect(`${tekst}\n${en}`).not.toMatch(/8 (tot|to) 12/);
  });
});

describe("artikelen van 19 december 2026", () => {
  const LIVE = [
    "afvallen-met-of-zonder-medicatie-krachttraining",
    "s-avonds-trainen-en-slaap",
    "beweegpauzes-op-het-werk-hoofd-en-nek",
  ];
  const posts = blogPosts.filter((post) => LIVE.includes(post.slug));

  it("staan live in beide talen", () => {
    expect(posts).toHaveLength(3);
    const urls = sitemap().map((entry) => entry.url);
    for (const slug of LIVE) {
      expect(getPublishedBlogPost(slug)?.gepubliceerdOp).toBe("2026-12-19");
      for (const locale of ["nl", "en"]) {
        expect(urls.some((url) => url.endsWith(`/${locale}/blog/${slug}`)), slug).toBe(true);
      }
    }
  });

  it("linken alleen naar gepubliceerde artikelen, bestaande onderzoeken en pagina's in de eigen taal", () => {
    const evidence = new Set(studies.map((s) => s.slug));
    for (const post of posts) {
      for (const slug of post.gerelateerdeSlugs) expect(getPublishedBlogPost(slug), slug).toBeDefined();
      for (const locale of ["nl", "en"] as const) {
        const tekst = post.inhoud.map((alinea) => alinea[locale]).join("\n");
        for (const { href } of extractLinks(tekst)) {
          if (href.startsWith("https://")) {
            expect(locale).toBe("nl");
            expect(href).toBe(post.profielCtaUrl);
            continue;
          }
          expect(href.startsWith(`/${locale}/`), href).toBe(true);
          const blog = href.match(/\/blog\/([^/]+)$/);
          const studie = href.match(/\/onderzoeken\/([^/]+)$/);
          if (blog) expect(getPublishedBlogPost(blog[1]), href).toBeDefined();
          else if (studie) expect(evidence.has(studie[1]), href).toBe(true);
          else expect([`/${locale}/groepslessen`, `/${locale}/personal-training`]).toContain(href);
        }
      }
    }
  });

  it("gebruiken de u-vorm en geen gedachtestreepjes", () => {
    for (const post of posts) {
      const nl = [post.titel.nl, post.samenvatting.nl, ...post.inhoud.map((a) => a.nl)].join("\n");
      const en = post.inhoud.map((a) => a.en).join("\n");
      expect(nl).not.toMatch(/\b(je|jou|jouw)\b/i);
      expect(`${nl}\n${en}`).not.toMatch(/[—–]/);
    }
  });
});

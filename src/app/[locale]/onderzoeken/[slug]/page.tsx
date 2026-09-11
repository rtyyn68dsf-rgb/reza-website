import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Section } from "@/components/ui/Section";
import { getAdjacentStudiesInPillar, getStudyBySlug, studies } from "@/data/studies";
import { type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import {
  buildAlternates,
  buildBreadcrumbJsonLd,
  buildScholarlyArticleJsonLd,
  buildSocialCard,
  truncateForMeta,
} from "@/lib/seo";

export function generateStaticParams() {
  return studies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const study = getStudyBySlug(slug);
  if (!study) return {};

  const d = getDictionary(locale);
  const title = `${study.topic[locale]} | ${d.onderzoeken.eyebrow}`;
  /*
   * Meta-beschrijvingen boven ~160 tekens worden door zoekmachines
   * afgekapt; de samenvattingen in de brondata zijn vaak langer. Netjes
   * inkorten op een woordgrens leest beter dan midden in een woord
   * afbreken zoals Google zelf doet.
   */
  const description = truncateForMeta(study.summary[locale]);
  return {
    title,
    description,
    alternates: buildAlternates(locale, `/onderzoeken/${slug}`),
    ...buildSocialCard({
      locale,
      path: `/onderzoeken/${slug}`,
      title: study.topic[locale],
      description,
      siteName: d.meta.siteName,
    }),
  };
}

/**
 * Individuele studie-detailpagina (content-pack/07, sectie F1, punt 8:
 * "elke studie krijgt dan een eigen URL"). Toont onderzoek (bibliografie),
 * methodologie (studyType), bevindingen (summary), beperkingen/
 * belangenverstrengeling indien aanwezig in de brondata, de praktische
 * conclusie voor REZA, en een link naar de originele PubMed-publicatie
 * inclusief DOI. Geen enkel veld hier is verzonnen: wat in
 * src/data/studies.ts ontbreekt (bv. `practice` bij nrs. 46/47) wordt
 * hier simpelweg overgeslagen in plaats van aangevuld.
 */
export default async function StudyDetail({
  params,
}: {
  params: Promise<{ locale: Locale; slug: string }>;
}) {
  const { locale, slug } = await params;
  const study = getStudyBySlug(slug);
  if (!study) notFound();

  const dictionary = getDictionary(locale);
  const { onderzoeken } = dictionary;
  const pillarLabel = onderzoeken.pillarLabels[study.pillar];
  const rating = onderzoeken.ratings.find((r) => r.grade === study.rating);
  const { previous, next } = getAdjacentStudiesInPillar(slug);

  const breadcrumbItems = [
    { name: onderzoeken.detail.breadcrumbHome, path: "" },
    { name: onderzoeken.eyebrow, path: "/onderzoeken" },
    { name: pillarLabel, path: `/onderzoeken?pillar=${study.pillar}` },
    { name: study.topic[locale], path: `/onderzoeken/${slug}` },
  ];

  return (
    <>
      {/* JSON-LD (Fase 3.5, technische inventarisatie 20-08-2026):
          ScholarlyArticle voor deze studiepagina + BreadcrumbList die de
          zichtbare broodkruimels hieronder spiegelt. */}
      <script
        type="application/ld+json"
         
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            buildScholarlyArticleJsonLd({
              locale,
              slug,
              headline: study.topic[locale],
              description: study.summary[locale],
              datePublished: String(study.year),
              citationUrl: study.url,
              citationName: `${study.authors} (${study.year}). ${study.journal}.`,
            }),
          ),
        }}
      />
      <script
        type="application/ld+json"
         
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildBreadcrumbJsonLd(locale, breadcrumbItems)) }}
      />

      <Section rhythm="tight">
        <Container width="article">
          {/* Broodkruimels (Fase 3.4): vervangen de geschrapte Table of
              Contents — acht korte secties op één schermhoogte hadden er
              geen aan; navigatie/context wel. */}
          <nav aria-label={dictionary.a11y.breadcrumb} className="text-[0.8125rem] text-subtle-foreground">
            <ol className="flex flex-wrap items-center gap-x-2">
              <li>
                <Link href={`/${locale}`} className="interactive-motion hover:text-gold hover:underline">
                  {onderzoeken.detail.breadcrumbHome}
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href={`/${locale}/onderzoeken`} className="interactive-motion hover:text-gold hover:underline">
                  {onderzoeken.eyebrow}
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-foreground">
                {study.topic[locale]}
              </li>
            </ol>
          </nav>

          <div className="mt-6 flex items-center gap-3">
            <Eyebrow className="!mb-0">{pillarLabel}</Eyebrow>
            <span
              className="text-eyebrow border-gold-border shrink-0 rounded-[2px] border px-2 py-1 !text-[0.6875rem]"
              title={rating?.label}
            >
              {study.rating}
            </span>
          </div>

          {/* break-words: sommige studietitels bevatten lange, ononderbroken
              woorden (bv. "postmenopausal") die anders bij 320px de
              h1 buiten de viewport duwen — WCAG 1.4.10 Reflow. */}
          <h1 className="mt-3 [overflow-wrap:anywhere]">{study.topic[locale]}</h1>
          <p className="mt-3 text-muted-foreground">
            {study.authors} · {study.year} · {study.journal}
          </p>
          {rating ? (
            <details className="mt-2 text-[0.8125rem] text-subtle-foreground">
              <summary className="interactive-motion cursor-pointer select-none hover:text-gold">
                {onderzoeken.ratingTitle} {study.rating}: {rating.label} — {onderzoeken.detail.ratingExplainerToggle}
              </summary>
              <p className="mt-2 max-w-prose text-muted-foreground">{rating.description}</p>
            </details>
          ) : null}

          {/* Kernconclusie-callout (11-09-2026): direct onder de titel, voor
              alle 164 studies, zodat de essentie zichtbaar is zonder te
              scrollen — ook voor de ~95 studies zonder eigen `practice`-veld
              (13-08-2026-uitbreiding). Toont `practice` wanneer aanwezig
              (REZA's eigen praktijkvertaling), anders de vetted `summary`
              (kernbevinding uit de brontekst) — nooit nieuwe tekst, dus geen
              verzonnen claim. Bij aanwezig `practice` staat die tekst
              hieronder én verderop in de aparte "Praktische conclusie
              voor REZA"-sectie; bewust behouden (TL;DR-boven, detail
              -onder), niet verwijderd. */}
          <Card className="mt-6">
            <p className="text-eyebrow text-subtle-foreground">{onderzoeken.detail.essence}</p>
            <p className="mt-2 text-foreground">{study.practice ? study.practice[locale] : study.summary[locale]}</p>
          </Card>
        </Container>
      </Section>

      <Section rhythm="tight" className="!pt-0">
        <Container width="article">
          <h2 className="!text-base">{onderzoeken.detail.methodology}</h2>
          <p className="mt-3 text-muted-foreground">{study.studyType[locale]}</p>

          {study.population ? (
            <>
              <h2 className="mt-8 !text-base">{onderzoeken.detail.population}</h2>
              <p className="mt-3 text-muted-foreground">{study.population[locale]}</p>
            </>
          ) : null}

          {study.intervention ? (
            <>
              <h2 className="mt-8 !text-base">{onderzoeken.detail.intervention}</h2>
              <p className="mt-3 text-muted-foreground">{study.intervention[locale]}</p>
            </>
          ) : null}

          <div className="hairline-fade mt-8" />

          <h2 className="mt-8 !text-base">{onderzoeken.detail.findings}</h2>
          <p className="mt-3 text-muted-foreground">{study.summary[locale]}</p>

          {study.outcomes ? (
            <>
              <h2 className="mt-8 !text-base">{onderzoeken.detail.outcomes}</h2>
              <p className="mt-3 text-muted-foreground">{study.outcomes[locale]}</p>
            </>
          ) : null}

          {study.limitation ? (
            <>
              <h2 className="mt-8 !text-base">{onderzoeken.detail.limitations}</h2>
              <p className="mt-3 text-muted-foreground">{study.limitation[locale]}</p>
            </>
          ) : null}

          {study.conflictOfInterest ? (
            <>
              <h2 className="mt-8 !text-base">{onderzoeken.detail.conflict}</h2>
              <p className="mt-3 text-muted-foreground">{study.conflictOfInterest[locale]}</p>
            </>
          ) : null}

          {study.practice ? (
            <>
              <div className="hairline-fade mt-8" />
              <h2 className="mt-8 !text-base">{onderzoeken.detail.practice}</h2>
              <p className="mt-3 text-muted-foreground">{study.practice[locale]}</p>
            </>
          ) : null}

          <div className="hairline-fade mt-8" />

          <h2 className="mt-8 !text-base">{onderzoeken.detail.source}</h2>
          <p className="mt-3 text-[0.9375rem] text-subtle-foreground">
            {onderzoeken.detail.doiLabel}: {study.doi}
            {study.pmid ? (
              <>
                {" "}
                · {onderzoeken.detail.pmidLabel}: {study.pmid}
              </>
            ) : null}
          </p>
          <a
            href={study.url}
            target="_blank"
            rel="noopener noreferrer"
            className="interactive-motion mt-3 inline-block text-[0.9375rem] font-medium text-gold hover:underline"
          >
            {study.pmid ? onderzoeken.detail.externalLink : onderzoeken.detail.externalLinkSource} →
          </a>
        </Container>
      </Section>

      {(previous ?? next) ? (
        <Section rhythm="tight" className="!pt-0">
          <Container width="article">
            <div className="hairline-fade mb-8" />
            {/* Vorige/volgende binnen dezelfde pijler (Fase 3.3) — één van
                beide kan ontbreken aan de rand van de pijler-lijst. */}
            <div className="flex flex-col gap-4 sm:flex-row sm:justify-between">
              {previous ? (
                <Link
                  href={`/${locale}/onderzoeken/${previous.slug}`}
                  className="interactive-motion group flex-1 text-left"
                >
                  <span className="text-eyebrow text-subtle-foreground">
                    ← {onderzoeken.detail.previousStudy}
                  </span>
                  <p className="mt-1 text-foreground group-hover:text-gold group-hover:underline">
                    {previous.topic[locale]}
                  </p>
                </Link>
              ) : (
                <div className="flex-1" />
              )}
              {next ? (
                <Link
                  href={`/${locale}/onderzoeken/${next.slug}`}
                  className="interactive-motion group flex-1 text-right"
                >
                  <span className="text-eyebrow text-subtle-foreground">{onderzoeken.detail.nextStudy} →</span>
                  <p className="mt-1 text-foreground group-hover:text-gold group-hover:underline">
                    {next.topic[locale]}
                  </p>
                </Link>
              ) : (
                <div className="flex-1" />
              )}
            </div>
          </Container>
        </Section>
      ) : null}

      <Section rhythm="tight" className="!pt-0">
        <Container width="article" className="flex flex-col justify-center gap-4 text-center sm:flex-row">
          <Button href={`/${locale}/onderzoeken`} variant="secondary" size="lg">
            {onderzoeken.detail.back}
          </Button>
          <Button href={`/${locale}/contact`} variant="primary" size="lg">
            {onderzoeken.ctaSecondary}
          </Button>
        </Container>
      </Section>
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Section } from "@/components/ui/Section";
import {
  getAdjacentStudiesInPillar,
  getStudyBySlug,
  isNieuwInLaatsteRonde,
  studies,
} from "@/data/studies";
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

        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            buildBreadcrumbJsonLd(locale, breadcrumbItems),
          ),
        }}
      />

      <Section rhythm="tight">
        <Container width="article">
          {/* Broodkruimels (Fase 3.4): vervangen de geschrapte Table of
              Contents — acht korte secties op één schermhoogte hadden er
              geen aan; navigatie/context wel. */}
          <nav
            aria-label={dictionary.a11y.breadcrumb}
            className="text-[0.8125rem] text-subtle-foreground"
          >
            <ol className="flex flex-wrap items-center gap-x-2">
              <li>
                <Link
                  href={`/${locale}`}
                  className="interactive-motion hover:text-gold hover:underline"
                >
                  {onderzoeken.detail.breadcrumbHome}
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link
                  href={`/${locale}/onderzoeken`}
                  className="interactive-motion hover:text-gold hover:underline"
                >
                  {onderzoeken.eyebrow}
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li aria-current="page" className="text-foreground">
                {study.topic[locale]}
              </li>
            </ol>
          </nav>

          {/*
           * Gelaagde opbouw (11 september 2026, opdracht Roberto). Laag 1:
           * pijler, bewijsniveau in woorden, de titel en de conclusie in
           * gewone taal. Laag 2: wat het onderzoek vond, voor wie het geldt,
           * de omvang en waar u op moet letten. Laag 3: methode, uitkomstmaten
           * en bron, ingeklapt.
           *
           * Hiermee vervalt de dubbeling van vóór vandaag: `practice` stond
           * zowel in de kernconclusie-callout als onderaan in "Praktische
           * conclusie voor REZA", terwijl "Bevindingen" (summary) de
           * uitkomst vaak niet noemde.
           *
           * De velden plainTitle/verdict/forWhom/scale/caveat worden per
           * studie uit het abstract ingevuld; zolang ze ontbreken valt de
           * pagina terug op topic/practice/summary/population/limitation.
           */}
          <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2">
            <Eyebrow className="!mb-0">{pillarLabel}</Eyebrow>
            {rating ? (
              <span className="text-[0.8125rem] text-muted-foreground">
                <span className="text-gold">{study.rating}</span> ·{" "}
                {rating.label}
              </span>
            ) : null}
            {/* Toegevoegd in de laatste actualiteitenronde; verspringt
                automatisch zodra de volgende ronde live gaat. */}
            {isNieuwInLaatsteRonde(study) ? (
              <span className="text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-gold">
                {locale === "nl" ? "Nieuw deze ronde" : "New this round"}
              </span>
            ) : null}
          </div>

          <h1 className="mt-4 [overflow-wrap:anywhere]">
            {study.plainTitle ? study.plainTitle[locale] : study.topic[locale]}
          </h1>

          {study.plainTitle ? (
            <p className="mt-3 text-[0.9375rem] italic text-subtle-foreground [overflow-wrap:anywhere]">
              {onderzoeken.detail.originalTitle}: {study.topic[locale]}
            </p>
          ) : null}

          {/* Laag 1 — de conclusie, in gewone taal. */}
          <div className="mt-8 border-l-2 border-gold pl-5">
            <p className="text-eyebrow">{onderzoeken.detail.plainMeaning}</p>
            <p className="mt-2 text-lg leading-relaxed text-foreground">
              {study.verdict
                ? study.verdict[locale]
                : study.practice
                  ? study.practice[locale]
                  : study.summary[locale]}
            </p>
          </div>

          <p className="mt-6 text-[0.9375rem] text-subtle-foreground">
            {study.authors} · {study.year} · {study.journal}
          </p>
          {rating ? (
            <details className="mt-3 text-[0.8125rem] text-subtle-foreground">
              <summary className="interactive-motion cursor-pointer select-none hover:text-gold">
                {onderzoeken.detail.ratingExplainerToggle}
              </summary>
              <p className="mt-2 max-w-prose text-muted-foreground">
                {rating.description}
              </p>
            </details>
          ) : null}
        </Container>
      </Section>

      <Section rhythm="tight" className="!pt-0">
        <Container width="article">
          {/* Laag 2 — context: wat er gevonden is, voor wie, hoe groot en wat het relativeert. */}
          <div className="index-row pt-6">
            <h2 className="!text-base">{onderzoeken.detail.findings}</h2>
            <p className="mt-3 text-muted-foreground">
              {study.summary[locale]}
            </p>
          </div>

          {study.forWhom || study.population ? (
            <div className="index-row pt-6 mt-6">
              <h2 className="!text-base">{onderzoeken.detail.forWhom}</h2>
              <p className="mt-3 text-muted-foreground">
                {study.forWhom
                  ? study.forWhom[locale]
                  : study.population![locale]}
              </p>
            </div>
          ) : null}

          {study.scale ? (
            <div className="index-row pt-6 mt-6">
              <h2 className="!text-base">{onderzoeken.detail.scale}</h2>
              <p className="mt-3 text-muted-foreground">
                {study.scale[locale]}
              </p>
            </div>
          ) : null}

          {study.caveat || study.limitation ? (
            <div className="index-row pt-6 mt-6">
              <h2 className="!text-base">{onderzoeken.detail.watchOut}</h2>
              <p className="mt-3 text-muted-foreground">
                {study.caveat
                  ? study.caveat[locale]
                  : study.limitation![locale]}
              </p>
            </div>
          ) : null}

          {/* `practice` staat alleen hier wanneer laag 1 al door `verdict` wordt gevuld;
              anders zou dezelfde zin twee keer op de pagina staan. */}
          {study.practice && study.verdict ? (
            <div className="index-row pt-6 mt-6">
              <h2 className="!text-base">{onderzoeken.detail.practice}</h2>
              <p className="mt-3 text-muted-foreground">
                {study.practice[locale]}
              </p>
            </div>
          ) : null}

          {/* Laag 3 — methode en bron, ingeklapt voor wie het wil nakijken. */}
          <details className="group mt-10">
            <summary className="interactive-motion cursor-pointer select-none text-[0.9375rem] text-muted-foreground hover:text-gold">
              {onderzoeken.detail.deepDive}
            </summary>
            <div className="mt-6 border-t border-divider pt-6">
              <h2 className="!text-base">{onderzoeken.detail.methodology}</h2>
              <p className="mt-3 text-muted-foreground">
                {study.studyType[locale]}
              </p>

              {study.population && study.forWhom ? (
                <>
                  <h2 className="mt-8 !text-base">
                    {onderzoeken.detail.population}
                  </h2>
                  <p className="mt-3 text-muted-foreground">
                    {study.population[locale]}
                  </p>
                </>
              ) : null}

              {study.intervention ? (
                <>
                  <h2 className="mt-8 !text-base">
                    {onderzoeken.detail.intervention}
                  </h2>
                  <p className="mt-3 text-muted-foreground">
                    {study.intervention[locale]}
                  </p>
                </>
              ) : null}

              {study.outcomes ? (
                <>
                  <h2 className="mt-8 !text-base">
                    {onderzoeken.detail.outcomes}
                  </h2>
                  <p className="mt-3 text-muted-foreground">
                    {study.outcomes[locale]}
                  </p>
                </>
              ) : null}

              {study.limitation && study.caveat ? (
                <>
                  <h2 className="mt-8 !text-base">
                    {onderzoeken.detail.limitations}
                  </h2>
                  <p className="mt-3 text-muted-foreground">
                    {study.limitation[locale]}
                  </p>
                </>
              ) : null}

              {study.conflictOfInterest ? (
                <>
                  <h2 className="mt-8 !text-base">
                    {onderzoeken.detail.conflict}
                  </h2>
                  <p className="mt-3 text-muted-foreground">
                    {study.conflictOfInterest[locale]}
                  </p>
                </>
              ) : null}
            </div>
          </details>

          <div className="hairline-fade mt-10" />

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
            {study.pmid
              ? onderzoeken.detail.externalLink
              : onderzoeken.detail.externalLinkSource}{" "}
            →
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
                  <span className="text-eyebrow text-subtle-foreground">
                    {onderzoeken.detail.nextStudy} →
                  </span>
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
        <Container width="article">
          <p className="border-t border-border pt-6 text-[0.9375rem] leading-relaxed text-muted-foreground">
            {onderzoeken.medicalDisclaimer}
          </p>
        </Container>
      </Section>

      <Section rhythm="tight" className="!pt-0">
        <Container
          width="article"
          className="flex flex-col justify-center gap-4 text-center sm:flex-row"
        >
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

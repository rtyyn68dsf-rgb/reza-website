import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Section } from "@/components/ui/Section";
import { getStudyBySlug, studies } from "@/data/studies";
import { type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { buildAlternates, buildScholarlyArticle, buildBreadcrumb } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";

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

  return {
    title: `${study.topic[locale]} | ${d.onderzoeken.eyebrow}`,
    description: study.summary[locale],
    alternates: buildAlternates(locale, `/onderzoeken/${slug}`),
    // ScholarlyArticle + BreadcrumbList schemas worden geïnjecteerd via
    // <JsonLd> componenten in de component tree — Next.js App Router
    // serialiseert generateMetadata.other als <meta> tags (niet <script>),
    // wat Google niet als structured data herkent.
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

  return (
    <>
      {/* Structured Data: ScholarlyArticle + BreadcrumbList (schema.org)
          Geinjecteerd via <JsonLd> component — Next.js serialiseert
          generateMetadata.other als <meta> tags (niet <script>), wat
          Google niet als structured data herkent. Zie src/lib/seo.ts. */}
      <JsonLd
        data={[
          buildScholarlyArticle(study, locale, undefined),
          // BreadcrumbList: Home → Onderzoeken → Studie
          buildBreadcrumb([
            { name: dictionary.nav.home, url: `https://rezahealthandperformance.nl/${locale}` },
            { name: dictionary.nav.onderzoeken, url: `https://rezahealthandperformance.nl/${locale}/onderzoeken` },
            { name: study.topic[locale] },
          ]),
        ]}
      />
      <Section rhythm="tight">
        <Container width="article">
          <Link
            href={`/${locale}/onderzoeken`}
            className="interactive-motion text-[0.8125rem] font-medium text-gold hover:underline"
          >
            ← {onderzoeken.detail.back}
          </Link>

          <div className="mt-6 flex items-center gap-3">
            <Eyebrow className="!mb-0">{pillarLabel}</Eyebrow>
            <span
              className="text-eyebrow border-gold-border shrink-0 rounded-[2px] border px-2 py-1 !text-[0.6875rem]"
              title={rating?.label}
            >
              {study.rating}
            </span>
          </div>

          <h1 className="mt-3">{study.topic[locale]}</h1>
          <p className="mt-3 text-muted-foreground">
            {study.authors} · {study.year} · {study.journal}
          </p>
          {rating ? (
            <p className="mt-2 text-[0.8125rem] text-subtle-foreground">
              {onderzoeken.ratingTitle} {study.rating}: {rating.label}
            </p>
          ) : null}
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

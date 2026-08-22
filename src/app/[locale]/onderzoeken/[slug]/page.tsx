import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Section } from "@/components/ui/Section";
import { getRelatedStudies, getStudyBySlug, getStudyNeighbours, studies } from "@/data/studies";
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
  const { index, previous, next } = getStudyNeighbours(study.slug);
  const related = getRelatedStudies(study).slice(0, 3);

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
          {/* Zichtbaar kruimelpad. De BreadcrumbList-structured-data stond
              er al, maar de bezoeker zag alleen een losse terugknop en wist
              daardoor niet waar in de site hij zich bevond. */}
          <nav aria-label={onderzoeken.detail.breadcrumbLabel}>
            <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.8125rem] text-subtle-foreground">
              <li>
                <Link href={`/${locale}`} className="interactive-motion hover:text-foreground">
                  {dictionary.nav.home}
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href={`/${locale}/onderzoeken`} className="interactive-motion hover:text-foreground">
                  {dictionary.nav.onderzoeken}
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="min-w-0 max-w-full truncate text-muted-foreground" aria-current="page">
                {study.topic[locale]}
              </li>
            </ol>
          </nav>

          <div className="mt-6 flex items-center gap-3">
            <span className="text-[0.8125rem] tabular-nums tracking-[0.04em] text-subtle-foreground">
              {String(index + 1).padStart(3, "0")}
            </span>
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

      {/* Verwant onderzoek — houdt een bezoeker die zich inleest binnen de
          bibliotheek in plaats van hem terug te sturen naar de index.
          `getRelatedStudies` valt terug op dezelfde pijler zolang het
          `relatedStudies`-veld in de brondata nog niet is gevuld. */}
      {related.length > 0 ? (
        <Section rhythm="tight" className="!pt-0">
          <Container width="article">
            <div className="hairline-fade" />
            <h2 className="mt-8 !text-base">{onderzoeken.detail.relatedTitle}</h2>
            <p className="mt-2 text-[0.9375rem] text-subtle-foreground">{onderzoeken.detail.relatedLead}</p>
            <ul className="mt-6">
              {related.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={`/${locale}/onderzoeken/${item.slug}`}
                    className="interactive-motion group flex items-baseline justify-between gap-6 border-b border-divider py-4 hover:border-gold-hairline"
                  >
                    <span className="min-w-0">
                      <span className="block text-[0.9375rem] text-foreground group-hover:text-gold">
                        {item.topic[locale]}
                      </span>
                      <span className="mt-1 block text-[0.8125rem] text-subtle-foreground">
                        {item.year} · {item.journal.split(/\s\d/)[0]}
                      </span>
                    </span>
                    <span className="text-eyebrow shrink-0 rounded-[var(--radius-control)] border border-gold-border px-2 py-1 !text-[0.6875rem]">
                      {item.rating}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </Container>
        </Section>
      ) : null}

      {/* Vorige/volgende publicatie in catalogusvolgorde. */}
      {previous || next ? (
        <Section rhythm="tight" className="!pt-0">
          <Container width="article">
            <nav
              aria-label={onderzoeken.detail.breadcrumbLabel}
              className="grid gap-px border-t border-divider sm:grid-cols-2"
            >
              {previous ? (
                <Link
                  href={`/${locale}/onderzoeken/${previous.slug}`}
                  rel="prev"
                  className="interactive-motion group py-6 pr-4 hover:text-gold sm:border-r sm:border-divider"
                >
                  <span className="text-eyebrow !text-[0.6875rem] text-subtle-foreground">
                    ← {onderzoeken.detail.previous}
                  </span>
                  <span className="mt-2 block text-[0.9375rem] text-muted-foreground group-hover:text-gold">
                    {previous.topic[locale]}
                  </span>
                </Link>
              ) : (
                <span className="hidden sm:block" />
              )}
              {next ? (
                <Link
                  href={`/${locale}/onderzoeken/${next.slug}`}
                  rel="next"
                  className="interactive-motion group border-t border-divider py-6 sm:border-t-0 sm:pl-8 sm:text-right"
                >
                  <span className="text-eyebrow !text-[0.6875rem] text-subtle-foreground">
                    {onderzoeken.detail.next} →
                  </span>
                  <span className="mt-2 block text-[0.9375rem] text-muted-foreground group-hover:text-gold">
                    {next.topic[locale]}
                  </span>
                </Link>
              ) : null}
            </nav>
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

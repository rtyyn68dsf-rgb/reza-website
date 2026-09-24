import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { ResearchLibrary } from "@/components/research/ResearchLibrary";
import { ResearchLibrarySkeleton } from "@/components/research/ResearchLibrarySkeleton";
import {
  studies,
  toStudySummaries,
  LIBRARY_LAST_UPDATED,
  isNieuwInLaatsteRonde,
} from "@/data/studies";
import { type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { buildAlternates, buildSocialCard, buildBreadcrumb } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const d = getDictionary(locale);
  const title = d.nav.onderzoeken;
  const description = d.onderzoeken.heroIntro[0];
  return {
    title,
    description,
    alternates: buildAlternates(locale, "/onderzoeken"),
    ...buildSocialCard({
      locale,
      path: "/onderzoeken",
      title,
      description,
      siteName: d.meta.siteName,
    }),
  };
}

/**
 * Onderzoeken / evidence library (sitemap-item 6). Content: content-pack/05
 * + content-pack/06 (audit 12-08-2026), uitgebreid op 13-08-2026 met 100
 * publicaties uit een aparte evidence-library-export (zie studies100.ts).
 * Data-driven: alle publicaties staan in src/data/studies.ts, hier alleen
 * gerenderd via <ResearchLibrary> (clientside zoeken, filteren, sorteren
 * en paginering — uitgebreid op 21-08-2026) en
 * <ResearchCard>, die elk doorlinkt naar een eigen detailpagina op
 * /onderzoeken/[slug]. Voorheen toonde deze pagina tien hardcoded studies
 * zonder filter of detailpagina (zie git-historie); dat was bewust
 * aangemerkt als vervolgwerk (content-pack/07, sectie F1, punt 4 en 8) en
 * is met de 12-08-wijziging voltooid.
 */
export default async function Onderzoeken({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  const dictionary = getDictionary(locale);
  // Wat er in de laatste actualiteitenronde bij kwam; het getal komt uit de
  // data, nooit uit de copy.
  const nieuwCount = studies.filter(isNieuwInLaatsteRonde).length;
  const rondeDatum = new Intl.DateTimeFormat(locale, {
    dateStyle: "long",
    timeZone: "UTC",
  }).format(new Date(LIBRARY_LAST_UPDATED));
  const { onderzoeken } = dictionary;

  // TASK-HEALTH-004: transformeer volledige Study[] → locale-specifieke
  // StudySummary[] server-side, zodat alleen de velden die ResearchCard
  // gebruikt (single-locale) naar de client gaan. Het volledige
  // Study-object blijft beschikbaar voor de detailpagina via getStudyBySlug.

  return (
    <>
      {/* Structured Data: BreadcrumbList (schema.org)
          Home → Onderzoeken */}
      <JsonLd
        data={buildBreadcrumb([
          {
            name: dictionary.nav.home,
            url: `https://rezahealthandperformance.nl/${locale}`,
          },
          { name: dictionary.nav.onderzoeken },
        ])}
      />
      <Section rhythm="tight">
        <Container width="article">
          <p className="text-sm text-muted-foreground">{onderzoeken.eyebrow}</p>
          <h1 className="mt-3">{onderzoeken.title}</h1>
          {onderzoeken.heroIntro.map((paragraph) => (
            <p key={paragraph} className="text-lead mt-4">
              {paragraph}
            </p>
          ))}
        </Container>
      </Section>

      <Section rhythm="tight" className="!pt-0">
        <Container width="article">
          <h2 className="!text-base">{onderzoeken.twoEntries.title}</h2>
          <div className="mt-6 divide-y divide-divider border-y border-divider sm:grid sm:grid-cols-2 sm:divide-x sm:divide-y-0">
            <div className="py-5 sm:pr-8">
              <p className="font-medium text-foreground">
                {onderzoeken.twoEntries.practical.label}
              </p>
              <p className="mt-2 text-muted-foreground">
                {onderzoeken.twoEntries.practical.description}
              </p>
            </div>
            <div className="py-5 sm:pl-8">
              <p className="font-medium text-foreground">
                {onderzoeken.twoEntries.deep.label}
              </p>
              <p className="mt-2 text-muted-foreground">
                {onderzoeken.twoEntries.deep.description}
              </p>
            </div>
          </div>

          <div className="hairline-fade mt-10" />

          <h2 className="mt-10 !text-base">{onderzoeken.method.title}</h2>
          {onderzoeken.method.body.map((paragraph) => (
            <p key={paragraph} className="mt-4 text-muted-foreground">
              {paragraph}
            </p>
          ))}

          <div className="hairline-fade mt-10" />

          <h2 className="mt-10 !text-base">{onderzoeken.ratingTitle}</h2>
          <dl className="mt-6 grid gap-5 sm:grid-cols-2">
            {onderzoeken.ratings.map((rating) => (
              <div key={rating.grade} className="flex gap-4">
                <dt className="shrink-0 font-display !text-3xl leading-none text-foreground">
                  {rating.grade}
                </dt>
                <dd>
                  <p className="font-medium text-foreground">{rating.label}</p>
                  <p className="mt-1 text-muted-foreground">
                    {rating.description}
                  </p>
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </Section>

      <Section rhythm="tight" className="!pt-0">
        <Container width="wide">
          <h2 className="mt-10 !text-base">{onderzoeken.library.title}</h2>
          {/* Het aantal komt uit de data, niet uit de copy — zie de
              toelichting bij `library.lead` in de dictionary. */}
          <p className="mt-4 max-w-2xl text-muted-foreground">
            {onderzoeken.library.lead.replace(
              "{count}",
              String(studies.length),
            )}
          </p>
          {/* LIBRARY_LAST_UPDATED is een ISO-tijdstempel; die stond hier
              onbewerkt op de pagina ("2026-08-21T00:00:00.000Z"). Per taal
              geformatteerd leest hij als een datum in plaats van als data. */}
          <p className="mt-2 text-sm text-subtle-foreground">
            {onderzoeken.library.lastUpdatedLabel}:{" "}
            {new Intl.DateTimeFormat(locale, {
              dateStyle: "long",
              timeZone: "UTC",
            }).format(new Date(LIBRARY_LAST_UPDATED))}
          </p>

          {/* Wat er in de laatste ronde bij kwam. Dit is de reden dat een
              bezoeker maandag terugkomt, dus het staat boven de lijst en
              niet eronder. De link zet het filter in de bibliotheek aan. */}
          {nieuwCount > 0 ? (
            <p className="mt-6 border-l-2 border-gold pl-4 text-[0.9375rem]">
              <span className="font-semibold uppercase tracking-[0.14em] text-gold">
                {locale === "nl" ? "Nieuw" : "New"}
              </span>
              <span className="ml-3 text-foreground">
                {locale === "nl"
                  ? `${nieuwCount} ${nieuwCount === 1 ? "publicatie" : "publicaties"} toegevoegd op ${rondeDatum}.`
                  : `${nieuwCount} ${nieuwCount === 1 ? "publication" : "publications"} added on ${rondeDatum}.`}
              </span>{" "}
              <Link
                href={`/${locale}/onderzoeken?nieuw=ja`}
                className="text-link"
              >
                {locale === "nl" ? "Bekijk wat er nieuw is" : "See what is new"}
              </Link>
            </p>
          ) : null}

          {/* <Suspense> is vereist omdat ResearchLibrary de filterstand uit
              de querystring leest (useSearchParams). Zonder deze grens
              weigert Next.js de pagina statisch te prerenderen. */}
          <div className="mt-8">
            <Suspense fallback={<ResearchLibrarySkeleton />}>
              <ResearchLibrary
                studies={toStudySummaries(studies, locale)}
                locale={locale}
                onderzoeken={onderzoeken}
              />
            </Suspense>
          </div>

          <p className="mt-8 max-w-2xl text-muted-foreground">
            {onderzoeken.closing}
          </p>
          <p className="mt-6 max-w-2xl border-t border-border pt-6 text-[0.9375rem] leading-relaxed text-muted-foreground">
            {onderzoeken.medicalDisclaimer}
          </p>
        </Container>
      </Section>

      <Section rhythm="tight" className="!pt-0">
        <Container
          width="article"
          className="flex flex-col justify-center gap-4 text-center sm:flex-row"
        >
          <Button href={`/${locale}/begeleiding`} variant="primary" size="lg">
            {onderzoeken.ctaPrimary}
          </Button>
          <Button href={`/${locale}/contact`} variant="secondary" size="lg">
            {onderzoeken.ctaSecondary}
          </Button>
        </Container>
      </Section>
    </>
  );
}

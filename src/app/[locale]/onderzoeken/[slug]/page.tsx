import { guideStudySlugs, strengthGuideLabels, strengthGuidePath } from "@/lib/strength-guide";
import { publishedBlogPosts } from "@/data/blog";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getAdjacentStudiesInPillar, getStudyBySlug, isNieuwInLaatsteRonde, studies, type Rating } from "@/data/studies";
import { type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { buildAlternates, buildBreadcrumbJsonLd, buildScholarlyArticleJsonLd, buildSocialCard, truncateForMeta } from "@/lib/seo";
import { Chapter } from "@/components/ui/Chapter";
import { CtaRow } from "@/components/ui/CtaRow";
import { PerformanceProfileCard } from "@/components/performance-profile/PerformanceProfileCta";
import { Spread } from "@/components/ui/Spread";
import { cn } from "@/lib/cn";

export function generateStaticParams() {
  return studies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale; slug: string }> }): Promise<Metadata> {
  const { locale, slug } = await params;
  const study = getStudyBySlug(slug);
  if (!study) return {};
  const d = getDictionary(locale);
  const heading = study.plainTitle?.[locale] ?? study.topic[locale];
  // Alleen de kop: het layout-sjabloon voegt het merk toe (was "kop | Onderzoeksbibliotheek | merk").
  const title = heading;
  // Meta-omschrijvingen boven ~160 tekens worden afgekapt; inkorten op een woordgrens.
  const description = truncateForMeta(study.summary[locale]);
  return {
    title,
    description,
    alternates: buildAlternates(locale, `/onderzoeken/${slug}`),
    ...buildSocialCard({ locale, path: `/onderzoeken/${slug}`, title: heading, description, siteName: d.meta.siteName }),
  };
}

const ratingTone: Record<Rating, string> = { A: "bg-evidence-a", B: "bg-evidence-b", C: "bg-evidence-c", D: "bg-evidence-d" };

/**
 * Studiepagina (redesign 14-10-2026): lange-leesweergave in drie lagen,
 * ongewijzigd van inhoud. Laag 1: de conclusie in gewone taal. Laag 2:
 * bevindingen, voor wie, omvang, waar u op moet letten, praktijk. Laag 3
 * (ingeklapt): methode, populatie, interventie, uitkomstmaten, beperkingen,
 * belangenverstrengeling. De bibliografie (auteurs, jaar, tijdschrift, DOI,
 * PMID, bronlink) staat vast in de kantlijn. Geen enkel veld is aangevuld:
 * wat in de data ontbreekt, wordt overgeslagen.
 */
export default async function StudyDetail({ params }: { params: Promise<{ locale: Locale; slug: string }> }) {
  const { locale, slug } = await params;
  const study = getStudyBySlug(slug);
  if (!study) notFound();

  const dictionary = getDictionary(locale);
  const t = dictionary.onderzoeken;
  const pillarLabel = t.pillarLabels[study.pillar];
  const rating = t.ratings.find((r) => r.grade === study.rating);
  const { previous, next } = getAdjacentStudiesInPillar(slug);
  const isNew = isNieuwInLaatsteRonde(study);
  // Omkering van `evidenceSlugs` in src/data/blog.ts: de gepubliceerde blogs die deze studie als bron gebruiken, nieuwste eerst.
  const besprokenIn = publishedBlogPosts
    .filter((post) => post.evidenceSlugs.includes(slug))
    .sort((a, b) => b.gepubliceerdOp.localeCompare(a.gepubliceerdOp));

  const breadcrumbItems = [
    { name: t.detail.breadcrumbHome, path: "" },
    { name: t.eyebrow, path: "/onderzoeken" },
    { name: pillarLabel, path: `/onderzoeken?pijler=${study.pillar}` },
    { name: study.topic[locale], path: `/onderzoeken/${slug}` },
  ];

  const context: Array<{ id: string; title: string; text: string }> = [
    { id: "bevindingen", title: t.detail.findings, text: study.summary[locale] },
    ...(study.forWhom || study.population ? [{ id: "voor-wie", title: t.detail.forWhom, text: study.forWhom ? study.forWhom[locale] : study.population![locale] }] : []),
    ...(study.scale ? [{ id: "omvang", title: t.detail.scale, text: study.scale[locale] }] : []),
    ...(study.caveat || study.limitation ? [{ id: "let-op", title: t.detail.watchOut, text: study.caveat ? study.caveat[locale] : study.limitation![locale] }] : []),
    // `practice` alleen hier wanneer laag 1 al door `verdict` wordt gevuld; anders zou dezelfde zin twee keer staan.
    ...(study.practice && study.verdict ? [{ id: "praktijk", title: t.detail.practice, text: study.practice[locale] }] : []),
  ];

  const method: Array<{ title: string; text: string }> = [
    { title: t.detail.methodology, text: study.studyType[locale] },
    ...(study.population && study.forWhom ? [{ title: t.detail.population, text: study.population[locale] }] : []),
    ...(study.intervention ? [{ title: t.detail.intervention, text: study.intervention[locale] }] : []),
    ...(study.outcomes ? [{ title: t.detail.outcomes, text: study.outcomes[locale] }] : []),
    ...(study.limitation && study.caveat ? [{ title: t.detail.limitations, text: study.limitation[locale] }] : []),
    ...(study.conflictOfInterest ? [{ title: t.detail.conflict, text: study.conflictOfInterest[locale] }] : []),
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(
            buildScholarlyArticleJsonLd({
              locale,
              slug,
              topic: study.topic[locale],
              plainTitle: study.plainTitle?.[locale],
              libraryName: t.eyebrow,
              description: study.summary[locale],
              dateModified: study.lastUpdated,
              citationUrl: study.url,
              citationName: `${study.authors} (${study.year}). ${study.journal}.`,
            }),
          ).replace(/</g, "\\u003c"),
        }}
      />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(buildBreadcrumbJsonLd(locale, breadcrumbItems)).replace(/</g, "\\u003c") }} />

      <header className="pt-8 sm:pt-12 lg:pt-16">
        <div className="page-wrap">
          <nav aria-label={dictionary.a11y.breadcrumb} className="text-meta text-fg-subtle">
            <ol className="flex flex-wrap items-center gap-x-2">
              <li>
                <Link href={`/${locale}`} className="inline-flex min-h-11 items-center underline decoration-rule-strong underline-offset-4">
                  {t.detail.breadcrumbHome}
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href={`/${locale}/onderzoeken`} className="inline-flex min-h-11 items-center underline decoration-rule-strong underline-offset-4">
                  {t.eyebrow}
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              {/* Laatste stap: de pijler (de titel staat direct eronder als H1; de JSON-LD noemt de volledige titel). */}
              <li>
                <Link href={`/${locale}/onderzoeken?pijler=${study.pillar}`} className="inline-flex min-h-11 items-center underline decoration-rule-strong underline-offset-4">
                  {pillarLabel}
                </Link>
              </li>
            </ol>
          </nav>

          <Spread
            className="mt-6"
            margin={
              <dl className="grid grid-cols-2 gap-4 text-small sm:grid-cols-3 lg:grid-cols-1 lg:pt-2">
                <div>
                  <dt className="label">{t.detail.pillarLabel}</dt>
                  <dd className="mt-1 text-fg">{pillarLabel}</dd>
                </div>
                {rating ? (
                  <div>
                    <dt className="label">{t.detail.ratingLabel}</dt>
                    <dd className="mt-1 flex items-start gap-2 text-fg">
                      <span aria-hidden="true" className={cn("mt-[0.5em] inline-block h-2.5 w-2.5 shrink-0", ratingTone[study.rating])} />
                      <span>
                        <span className="whitespace-nowrap font-semibold">{study.rating} ·</span> {rating.label}
                      </span>
                    </dd>
                  </div>
                ) : null}
                <div>
                  <dt className="label">{t.detail.yearLabel}</dt>
                  <dd className="numerals mt-1 text-fg">{study.year}</dd>
                </div>
                {isNew ? (
                  <div>
                    <dt className="label">{t.library.newLabel}</dt>
                    <dd className="mt-1 font-semibold text-gold">{t.detail.newThisRound}</dd>
                  </div>
                ) : null}
              </dl>
            }
          >
            <h1 className="max-w-[24ch] [overflow-wrap:anywhere]">{study.plainTitle ? study.plainTitle[locale] : study.topic[locale]}</h1>
            {study.plainTitle ? (
              <p className="mt-4 measure text-small text-fg-subtle [overflow-wrap:anywhere]">
                {t.detail.originalTitle}: {study.topic[locale]}
              </p>
            ) : null}
            <div className="mt-8 measure border-l-2 border-gold pl-5">
              <p className="label">{t.detail.plainMeaning}</p>
              <p className="mt-2 text-lead text-fg">{study.verdict ? study.verdict[locale] : study.practice ? study.practice[locale] : study.summary[locale]}</p>
            </div>
            {rating ? (
              <details className="mt-5 measure text-small">
                <summary className="inline-flex min-h-11 cursor-pointer items-center text-fg-muted underline decoration-rule-strong underline-offset-4">
                  {t.detail.ratingExplainerToggle}
                </summary>
                <p className="mt-1 text-fg-muted">
                  <span className="font-semibold text-fg">
                    {rating.grade} · {rating.label}.
                  </span>{" "}
                  {rating.description}
                </p>
              </details>
            ) : null}
          </Spread>
          <div className="mt-10 border-t border-rule" />
        </div>
      </header>

      <Chapter tight aria-label={t.detail.findings}>
        <Spread
          sticky
          margin={
            <aside aria-labelledby="bron-kop" className="text-small">
              <h2 id="bron-kop" className="label">
                {t.detail.source}
              </h2>
              <dl className="mt-3 grid gap-3">
                <div>
                  <dt className="sr-only">{t.detail.authorsLabel}</dt>
                  <dd className="text-fg">{study.authors}</dd>
                </div>
                <div>
                  <dt className="sr-only">{t.detail.journalLabel}</dt>
                  <dd className="text-fg-muted">
                    {study.journal} · <span className="numerals">{study.year}</span>
                  </dd>
                </div>
                <div>
                  <dt className="label">{t.detail.doiLabel}</dt>
                  <dd className="mt-0.5 text-fg-muted [overflow-wrap:anywhere]">{study.doi}</dd>
                </div>
                {study.pmid ? (
                  <div>
                    <dt className="label">{t.detail.pmidLabel}</dt>
                    <dd className="numerals mt-0.5 text-fg-muted">{study.pmid}</dd>
                  </div>
                ) : null}
              </dl>
              <a href={study.url} target="_blank" rel="noopener noreferrer" className="link mt-4 inline-flex min-h-11 items-center gap-1.5 font-semibold">
                {study.pmid ? t.detail.externalLink : t.detail.externalLinkSource}
                <span aria-hidden="true">↗</span>
                <span className="sr-only">({dictionary.a11y.externalLink})</span>
              </a>
            </aside>
          }
        >
          <div className="measure">
            {context.map((section, i) => (
              <section key={section.id} aria-labelledby={`${section.id}-kop`} className={i > 0 ? "mt-10" : undefined}>
                <h2 id={`${section.id}-kop`} className="text-h3">
                  {section.title}
                </h2>
                <p className="mt-3 text-fg-muted">{section.text}</p>
              </section>
            ))}

            <details className="group mt-12 border-y border-rule">
              <summary className="flex min-h-14 cursor-pointer items-center justify-between gap-4 font-semibold text-fg">
                {t.detail.deepDive}
                <svg aria-hidden="true" viewBox="0 0 12 12" className="h-3.5 w-3.5 shrink-0 transition-transform duration-[160ms] group-open:rotate-180">
                  <path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.3" />
                </svg>
              </summary>
              <div className="pb-6">
                {method.map((item, i) => (
                  <div key={item.title} className={i > 0 ? "mt-6" : undefined}>
                    <h2 className="text-h4">{item.title}</h2>
                    <p className="mt-2 text-fg-muted">{item.text}</p>
                  </div>
                ))}
              </div>
            </details>

            <p className="mt-10 border-l-2 border-rule-strong pl-5 text-small text-fg-muted">{t.medicalDisclaimer}</p>
          </div>
        </Spread>
      </Chapter>

      {besprokenIn.length > 0 || guideStudySlugs.has(slug) ? (
        <Chapter tight>
          {besprokenIn.length > 0 ? (
            <ul className="grid gap-2">
              {besprokenIn.map((post) => (
                <li key={post.slug}>
                  <span className="text-fg-muted">{t.detail.discussedIn}: </span>
                  <Link className="link" href={`/${locale}/blog/${post.slug}`}>
                    {post.titel[locale]}
                  </Link>
                </li>
              ))}
            </ul>
          ) : null}
          {guideStudySlugs.has(slug) ? (
            <p className={besprokenIn.length > 0 ? "mt-4" : undefined}>
              <Link className="link" href={`/${locale}${strengthGuidePath}`}>
                {strengthGuideLabels[locale].partOf}
              </Link>
            </p>
          ) : null}
        </Chapter>
      ) : null}
      {previous || next ? (
        <Chapter tight ruled aria-label={pillarLabel}>
          <nav aria-label={pillarLabel} className="grid gap-6 sm:grid-cols-2">
            {previous ? (
              <Link href={`/${locale}/onderzoeken/${previous.slug}`} className="group block">
                <span className="label">← {t.detail.previousStudy}</span>
                <span className="mt-1 block font-display text-h4 text-fg underline decoration-transparent underline-offset-4 group-hover:decoration-rule-strong">
                  {previous.plainTitle ? previous.plainTitle[locale] : previous.topic[locale]}
                </span>
              </Link>
            ) : (
              <span />
            )}
            {next ? (
              <Link href={`/${locale}/onderzoeken/${next.slug}`} className="group block sm:text-right">
                <span className="label">{t.detail.nextStudy} →</span>
                <span className="mt-1 block font-display text-h4 text-fg underline decoration-transparent underline-offset-4 group-hover:decoration-rule-strong">
                  {next.plainTitle ? next.plainTitle[locale] : next.topic[locale]}
                </span>
              </Link>
            ) : null}
          </nav>
        </Chapter>
      ) : null}

      {/* Slotblok (18-12-2026): de lezer komt vaak via LinkedIn of Instagram voor dit ene onderzoek. Alleen Nederlands: het profiel is Nederlandstalig. */}
      {locale === "nl" ? (
        <Chapter tight>
          <Spread>
            <PerformanceProfileCard
              placement={`onderzoek_${slug}`}
              title="Wat betekent dit voor u?"
              lead="Dit onderzoek zegt iets over groepen mensen. Wat het voor u betekent, hangt af van waar u nu staat."
            />
          </Spread>
        </Chapter>
      ) : null}

      {/* Bestaat er een blog over deze studie, dan gaat de eerste vervolgstap daarheen; anders naar het blogoverzicht. */}
      <Chapter tone="sheet" tight aria-label={besprokenIn.length > 0 ? dictionary.blog.readLabel : t.detail.contextualCta}>
        <CtaRow
          surface="onderzoek_detail"
          primary={
            besprokenIn.length > 0
              ? { href: `/${locale}/blog/${besprokenIn[0].slug}`, label: dictionary.blog.readLabel, variant: "outline" }
              : { href: `/${locale}/blog`, label: t.detail.contextualCta, variant: "outline" }
          }
          secondary={{ href: `/${locale}/groepslessen`, label: t.detail.contextualSecondary }}
        />
      </Chapter>
    </>
  );
}

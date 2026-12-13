import type { Metadata } from "next";
import Link from "next/link";
import { LIBRARY_LAST_UPDATED, studies, toStudySummaries, type Rating } from "@/data/studies";
import { type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { buildBreadcrumbJsonLd, buildCollectionPageJsonLd, buildPageMetadata } from "@/lib/seo";
import { strengthGuideLabels, strengthGuidePath } from "@/lib/strength-guide";
import { fill, getLibraryStats } from "@/lib/library-stats";
import { JsonLd } from "@/components/seo/JsonLd";
import { Chapter } from "@/components/ui/Chapter";
import { CtaRow } from "@/components/ui/CtaRow";
import { Folio, FolioRows } from "@/components/ui/Folio";
import { PageIntro } from "@/components/ui/PageIntro";
import { EntryRoutes } from "@/components/home/EntryRoutes";
import { Spread } from "@/components/ui/Spread";
import { EvidenceDistribution } from "@/components/system/EvidenceDistribution";
import { ResearchLibrary } from "@/components/research/ResearchLibrary";

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }): Promise<Metadata> {
  const { locale } = await params;
  const d = getDictionary(locale);
  return buildPageMetadata({
    locale,
    path: "/onderzoeken",
    title: d.onderzoeken.meta.title,
    // Het aantal komt uit de data; stond hardgecodeerd als 167.
    description: fill(d.onderzoeken.meta.description, { count: studies.length }),
    siteName: d.meta.siteName,
  });
}

/**
 * Onderzoeksbibliotheek (redesign 14-10-2026) — het onderscheidende
 * merkmiddel. Opbouw: belofte en live stand (folio met aantal, datum, nieuw,
 * verdeling A–D), dan de bibliotheek zelf (zoeken en filteren, eerste 25
 * rijen in de statische HTML), daarna hoe wij beoordelen en de ratingschaal,
 * en de medische disclaimer. Alle getallen komen uit src/data/studies.ts.
 */
export default async function Onderzoeken({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const dictionary = getDictionary(locale);
  const t = dictionary.onderzoeken;
  const stats = getLibraryStats(locale);
  const ratingLabels = Object.fromEntries(t.ratings.map((r) => [r.grade, r.label])) as Record<Rating, string>;

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd(locale, [
          { name: dictionary.nav.home, path: "" },
          { name: dictionary.nav.onderzoeken, path: "/onderzoeken" },
        ])}
      />
      <JsonLd
        data={buildCollectionPageJsonLd({
          locale,
          path: "/onderzoeken",
          name: dictionary.nav.onderzoeken,
          description: fill(t.meta.description, { count: studies.length }),
          dateModified: LIBRARY_LAST_UPDATED,
        })}
      />
      <PageIntro
        label={t.eyebrow}
        title={t.title}
        lead={t.heroIntro[0]}
        facts={[
          { label: dictionary.facts.publicationsLabel, value: <span className="numerals">{stats.total}</span> },
          { label: dictionary.facts.updatedLabel, value: stats.lastUpdated },
        ]}
      >
        <p className="mt-4 measure text-fg-muted">{t.heroIntro[1]}</p>
        <EntryRoutes locale={locale} dictionary={dictionary} surface="onderzoeken_intro" omit="library" className="mt-8 max-w-[40rem]" />
      </PageIntro>

      <Chapter tight aria-label={t.library.folioTitle}>
        <Spread>
          <Folio title={t.library.folioTitle} status="fact" statusLabel={t.library.folioStatus} labelledBy="bibliotheek-stand">
            <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)]">
              <FolioRows
                rows={[
                  ...(stats.newCount > 0
                    ? [
                        {
                          label: t.library.newLabel,
                          value: (
                            <>
                              <span className="block">{fill(t.library.newValue, { count: stats.newCount, date: stats.lastUpdated })}</span>
                              {/* Gewone link (volledige navigatie): de bibliotheek leest de filterstand bij het laden. Eigen regel, zodat de zin en de link niet aan elkaar lezen. */}
                              <a href={`/${locale}/onderzoeken?nieuw=ja#bibliotheek`} className="link inline-flex min-h-11 items-center">
                                {t.library.newLink}
                              </a>
                            </>
                          ),
                        },
                      ]
                    : []),
                ]}
              />
              <div className="grid content-start gap-6">
                <EvidenceDistribution data={stats.byRating} labels={ratingLabels} caption={t.library.distributionLabel} />
                <div>
                  <p className="label">{t.library.pillarsLabel}</p>
                  <ul className="mt-2 grid gap-x-6 gap-y-1 text-small min-[24rem]:grid-cols-2">
                    {stats.byPillar.map((p) => (
                      <li key={p.pillar} className="flex justify-between gap-3">
                        <span className="text-fg-muted">{t.pillarLabels[p.pillar]}</span>
                        <span className="numerals text-fg">{p.count}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </Folio>
        </Spread>
      </Chapter>

      <Chapter ruled aria-labelledby="bibliotheek">
        <Spread
          margin={
            <div>
              <p className="label">{t.twoEntries.title}</p>
              <div className="mt-3 grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
                {[t.twoEntries.practical, t.twoEntries.deep].map((entry) => (
                  <div key={entry.label} className="border-l border-rule-strong pl-4">
                    <p className="text-small font-semibold text-fg">{entry.label}</p>
                    <p className="mt-1 text-small text-fg-muted">{entry.description}</p>
                    {/* Wie vooral wil weten wat te doen, begint bij het dossier (13-12-2026). */}
                    {entry === t.twoEntries.practical ? (
                      <p className="mt-2 text-small">
                        <Link href={`/${locale}${strengthGuidePath}`} className="link">
                          {strengthGuideLabels[locale].link}
                        </Link>
                      </p>
                    ) : null}
                  </div>
                ))}
              </div>
            </div>
          }
        >
          <h2 id="bibliotheek">{t.library.title}</h2>
          <p className="mt-4 measure text-fg-muted">{t.library.lead.replace("{count}", String(stats.total))}</p>
          <div className="mt-8">
            <ResearchLibrary studies={toStudySummaries(studies, locale)} locale={locale} onderzoeken={t} />
          </div>
        </Spread>
      </Chapter>

      <Chapter tone="sheet" aria-labelledby="beoordeling">
        <Spread>
          <div className="measure">
            <h2 id="beoordeling">{t.method.title}</h2>
            {t.method.body.map((paragraph, i) => (
              <p key={paragraph} className={i === 0 ? "mt-5 text-lead text-fg" : "mt-5 text-fg-muted"}>
                {paragraph}
              </p>
            ))}
          </div>
          <h3 className="mt-14 text-h3">{t.ratingTitle}</h3>
          <dl className="mt-6 grid gap-x-10 border-t border-rule sm:grid-cols-2">
            {t.ratings.map((rating) => (
              <div key={rating.grade} className="flex gap-5 border-b border-rule py-5">
                <dt className="numerals w-8 shrink-0 font-display text-h2 leading-none text-fg">{rating.grade}</dt>
                <dd>
                  <p className="font-semibold text-fg">
                    {rating.label} <span className="numerals font-normal text-fg-subtle">· {stats.byRating.find((r) => r.grade === rating.grade)?.count ?? 0}</span>
                  </p>
                  <p className="mt-1 text-small text-fg-muted">{rating.description}</p>
                </dd>
              </div>
            ))}
          </dl>
        </Spread>
      </Chapter>

      <Chapter aria-label={t.ctaPrimary}>
        <Spread>
          <div className="measure">
            <p className="text-lead text-fg">{t.closing}</p>
            <p className="mt-6 border-l-2 border-rule-strong pl-5 text-small text-fg-muted">{t.medicalDisclaimer}</p>
            <CtaRow
              className="mt-8"
              surface="onderzoeken"
              primary={{ href: `/${locale}/blog`, label: t.ctaPrimary, variant: "outline" }}
              secondary={{ href: `/${locale}/groepslessen`, label: t.ctaSecondary }}
            />
          </div>
        </Spread>
      </Chapter>
    </>
  );
}

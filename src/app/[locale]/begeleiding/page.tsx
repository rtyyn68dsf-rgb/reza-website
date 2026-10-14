import type { Metadata } from "next";
import Link from "next/link";
import { type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { buildBreadcrumb, buildPageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { Chapter } from "@/components/ui/Chapter";
import { CtaRow } from "@/components/ui/CtaRow";
import { PageIntro } from "@/components/ui/PageIntro";
import { Spread } from "@/components/ui/Spread";
import { FormatPair } from "@/components/home/Format";
import { PillarSystem } from "@/components/system/PillarSystem";
import { noBreak } from "@/lib/no-break";
import { PerformanceProfileCard } from "@/components/performance-profile/PerformanceProfileCta";

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }): Promise<Metadata> {
  const { locale } = await params;
  const d = getDictionary(locale);
  return buildPageMetadata({ locale, path: "/begeleiding", title: d.begeleiding.meta.title, description: d.begeleiding.meta.description, siteName: d.meta.siteName });
}

const anchors = ["training", "voeding", "gedrag", "prestatie", "herstel"] as const;

/**
 * Begeleiding (redesign 14-10-2026): de vijf pijlers als samenhangend
 * systeem — eerst het schema (vijf lijnen, één plan), dan per pijler de tekst,
 * met in de kantlijn een vaste index en per pijler de bronnen. De
 * gezondheidsgrens staat als eigen, herkenbaar blok direct na de pijlers.
 */
export default async function Begeleiding({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const dictionary = getDictionary(locale);
  const t = dictionary.begeleiding;

  return (
    <>
      <JsonLd
        data={buildBreadcrumb([
          { name: dictionary.meta.siteName, url: `https://rezahealthandperformance.nl/${locale}` },
          { name: dictionary.nav.begeleiding },
        ])}
      />
      <PageIntro
        label={t.eyebrow}
        title={t.title}
        lead={t.lead}
        facts={[
          { label: dictionary.facts.formLabel, value: dictionary.facts.formValue },
          { label: dictionary.facts.firstStepLabel, value: dictionary.facts.firstStepValue },
          { label: dictionary.facts.locationLabel, value: dictionary.facts.locationValue },
        ]}
      >
        <PillarSystem
          className="mt-10"
          size="lg"
          label={t.servicesTitle}
          pillars={t.services.map((service) => service.title)}
          planLabel={dictionary.home.folio.planLabel}
        />
      </PageIntro>

      <Chapter aria-label={t.servicesTitle}>
        <Spread
          sticky
          margin={
            <nav aria-label={t.servicesTitle} className="hidden lg:block">
              <p className="label">{t.servicesTitle}</p>
              <ul className="mt-3 border-l border-rule">
                {t.services.map((service, i) => (
                  <li key={service.title}>
                    <a href={`#${anchors[i]}`} className="-ml-px flex min-h-11 items-center border-l border-transparent pl-4 text-small text-fg-muted transition-colors duration-[160ms] [@media(hover:hover)_and_(pointer:fine)]:hover:border-gold [@media(hover:hover)_and_(pointer:fine)]:hover:text-fg">
                      {service.title}
                    </a>
                  </li>
                ))}
                <li>
                  <a href="#grenzen" className="-ml-px flex min-h-11 items-center border-l border-transparent pl-4 text-small text-fg-muted transition-colors duration-[160ms] [@media(hover:hover)_and_(pointer:fine)]:hover:border-gold [@media(hover:hover)_and_(pointer:fine)]:hover:text-fg">
                    {t.boundaryTitle}
                  </a>
                </li>
              </ul>
            </nav>
          }
        >
          <div className="grid gap-16">
            {t.services.map((service, i) => (
              <section key={service.title} id={anchors[i]} aria-labelledby={`${anchors[i]}-kop`} className="rule-t pt-8 first:border-t-0 first:pt-0">
                <h2 id={`${anchors[i]}-kop`} className="text-h2">
                  {service.title}
                </h2>
                <div className="mt-5 grid gap-5 measure text-fg-muted">
                  {service.paragraphs.map((paragraph, j) => (
                    <p key={paragraph} className={j === 0 ? "text-lead text-fg" : undefined}>
                      {paragraph}
                    </p>
                  ))}
                </div>
                {"sources" in service && service.sources ? (
                  <div className="mt-6 measure border-l-2 border-rule-strong pl-5">
                    <p className="label">{t.sourcesLabel}</p>
                    <ul className="mt-2 grid gap-1">
                      {service.sources.map((bron) => (
                        <li key={bron.slug}>
                          <Link href={`/${locale}/onderzoeken/${bron.slug}`} className="link text-small">
                            {bron.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
              </section>
            ))}

            <section id="grenzen" aria-labelledby="grenzen-kop" className="rounded-[var(--radius-sheet)] bg-raised p-6 sm:p-8">
              <h2 id="grenzen-kop" className="text-h3">
                {t.boundaryTitle}
              </h2>
              <p className="mt-3 measure text-fg-muted">{t.healthBoundary}</p>
            </section>
          </div>
        </Spread>
      </Chapter>

      <Chapter ruled aria-labelledby="vorm-kop">
        <Spread>
          <h2 id="vorm-kop" className="max-w-[16ch]">
            {noBreak(t.vorm.title)}
          </h2>
          <p className="mt-5 measure text-fg-muted">{t.vorm.lead}</p>
          <FormatPair className="mt-10" items={t.vorm.items} />
        </Spread>
      </Chapter>

      {locale === "nl" ? (
        <Chapter tight>
          <Spread>
            <PerformanceProfileCard placement="begeleiding_page" />
          </Spread>
        </Chapter>
      ) : null}

      <Chapter tone="sheet" aria-label={t.cta}>
        <Spread>
          <div className="measure">
            <p className="text-lead text-fg">{t.closing}</p>
            <CtaRow
              className="mt-8"
              surface="begeleiding"
              primary={{ href: `/${locale}/contact`, label: t.cta }}
              secondary={{ href: `/${locale}/werkwijze`, label: t.ctaSecondary }}
              note={t.microcopy}
            />
          </div>
        </Spread>
      </Chapter>
    </>
  );
}

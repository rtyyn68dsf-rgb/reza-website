import type { Metadata } from "next";
import Link from "next/link";
import { type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { fill } from "@/lib/library-stats";
import { JsonLd } from "@/components/seo/JsonLd";
import { Chapter } from "@/components/ui/Chapter";
import { CtaRow } from "@/components/ui/CtaRow";
import { PageIntro } from "@/components/ui/PageIntro";
import { Spread } from "@/components/ui/Spread";
import { PerformanceProfileCard } from "@/components/performance-profile/PerformanceProfileCta";
import { MetYinYangLinks } from "@/components/yin-yang/MetYinYangLinks";
import {
  OEFENINGEN,
  ROL_LABEL,
  YIN_YANG,
  YIN_YANG_DOCUMENTEN,
  oefeningPad,
  oefeningenPerPatroon,
  oefenkaartPad,
  yinYangUrl,
} from "@/data/yin-yang-health";

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }): Promise<Metadata> {
  const { locale } = await params;
  const d = getDictionary(locale);
  return buildPageMetadata({
    locale,
    path: "/personal-training",
    title: d.personalTraining.meta.title,
    description: d.personalTraining.meta.description,
    siteName: d.meta.siteName,
  });
}

/**
 * 1-op-1 training (18-12-2026, go-to-market): de brug naar Yin Yang Health.
 * Elke verwijzing naar 1-op-1 training op deze site komt hier uit, en deze pagina
 * stuurt door naar yinyanghealth.nl. Zoals de onderzoeksbibliotheek naar de
 * publicatie linkt, linkt hier elk begrip, document en elke oefening naar de
 * vindplaats op yinyanghealth.nl (src/data/yin-yang-health.ts).
 */
export default async function PersonalTraining({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const dictionary = getDictionary(locale);
  const t = dictionary.personalTraining;
  const groepen = oefeningenPerPatroon();

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd(locale, [
          { name: dictionary.meta.siteName, path: "" },
          { name: dictionary.nav.personalTraining, path: "/personal-training" },
        ])}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: t.libraryTitle,
          numberOfItems: OEFENINGEN.length,
          itemListElement: OEFENINGEN.map((o, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: o.naam,
            url: `${YIN_YANG.url}${oefeningPad(o)}`,
          })),
        }}
      />
      <PageIntro
        label={t.eyebrow}
        title={t.title}
        lead={
          <MetYinYangLinks locale={locale} surface="personal_training_intro">
            {t.lead}
          </MetYinYangLinks>
        }
        facts={[
          { label: t.facts.formLabel, value: t.facts.formValue },
          { label: t.facts.focusLabel, value: t.facts.focusValue },
          { label: t.facts.basisLabel, value: t.facts.basisValue },
        ]}
      >
        <CtaRow
          className="mt-8"
          surface="personal_training_intro"
          primary={{ href: yinYangUrl("/", "personal_training_intro"), label: t.cta }}
          secondary={{ href: "#oefenbibliotheek", label: t.ctaSecondary }}
          note={t.microcopy}
        />
      </PageIntro>

      <Chapter aria-labelledby="werkwijze-kop">
        <Spread margin={<p className="label">{t.principlesTitle}</p>}>
          <h2 id="werkwijze-kop" className="sr-only">
            {t.principlesTitle}
          </h2>
          <div className="grid gap-x-10 gap-y-10 border-t border-rule pt-8 md:grid-cols-3">
            {t.principles.map((principle) => (
              <section key={principle.title}>
                <h3 className="text-h3">{principle.title}</h3>
                <p className="mt-3 text-fg-muted">
                  <MetYinYangLinks locale={locale} surface="personal_training_werkwijze">
                    {principle.body}
                  </MetYinYangLinks>
                </p>
              </section>
            ))}
          </div>
          <div className="mt-10 measure border-l-2 border-rule-strong pl-5">
            <p className="label">{t.whyTitle}</p>
            <p className="mt-2 text-fg-muted">{t.why}</p>
            <p className="label mt-5">{t.sourcesLabel}</p>
            <ul className="mt-2 grid gap-1">
              {t.sources.map((bron) => (
                <li key={bron.slug}>
                  <Link href={`/${locale}/onderzoeken/${bron.slug}`} className="link text-small">
                    {bron.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </Spread>
      </Chapter>

      <Chapter ruled aria-labelledby="documenten-kop">
        <Spread margin={<p className="label">{t.documentsTitle}</p>}>
          <h2 id="documenten-kop" className="text-h2">
            {t.documentsTitle}
          </h2>
          <p className="mt-4 measure text-fg-muted">{t.documentsLead}</p>
          <ul className="mt-8 grid border-t border-rule">
            {YIN_YANG_DOCUMENTEN.map((doc) => {
              const href = yinYangUrl(doc.bestand, `personal_training_document_${doc.id}`);
              return (
                <li key={doc.id} className="grid gap-2 border-b border-rule py-5 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-baseline sm:gap-6">
                  <div className="min-w-0">
                    <a href={href} className="link font-display text-h4">
                      {doc.titel}
                    </a>
                    <p className="mt-1 text-fg-muted">{doc.omschrijving[locale]}</p>
                  </div>
                  <p className="text-small text-fg-muted sm:text-right">
                    {fill(t.documentsMeta, { paginas: doc.paginas, versie: doc.versie })}
                    <br />
                    <a href={href} className="link" aria-label={`${t.documentsLink}: ${doc.titel}`}>
                      {t.documentsLink}
                    </a>
                  </p>
                </li>
              );
            })}
          </ul>
        </Spread>
      </Chapter>

      <Chapter ruled aria-labelledby="oefenbibliotheek">
        <Spread margin={<p className="label">{`${OEFENINGEN.length} · ${t.libraryTitle}`}</p>}>
          <h2 id="oefenbibliotheek" className="text-h2 scroll-mt-24">
            {t.libraryTitle}
          </h2>
          <p className="mt-4 measure text-fg-muted">{t.libraryLead}</p>
          <div className="mt-8 grid gap-10">
            {groepen.map(({ patroon, oefeningen }) => (
              <section key={patroon.id} aria-labelledby={`patroon-${patroon.id}`}>
                <h3 id={`patroon-${patroon.id}`} className="label">
                  {patroon[locale]}
                </h3>
                <ul className="mt-3 grid border-t border-rule">
                  {oefeningen.map((o) => (
                    <li key={o.code} id={o.code.toLowerCase()} className="grid gap-1 border-b border-rule py-4 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-baseline sm:gap-6">
                      <div className="min-w-0">
                        <a href={yinYangUrl(oefeningPad(o), "personal_training_oefening")} className="link font-semibold">
                          {o.naam}
                        </a>
                        <span className="text-small text-fg-muted"> · {ROL_LABEL[o.rol][locale]}</span>
                        <p className="mt-1 text-fg-muted" lang="nl">
                          {o.ondertitel}
                        </p>
                      </div>
                      <a
                        href={yinYangUrl(oefenkaartPad(o), "personal_training_oefenkaart")}
                        className="link text-small sm:text-right"
                        aria-label={`${t.libraryCard}: ${o.naam}`}
                      >
                        {t.libraryCard}
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
          <p className="mt-8">
            <a href={yinYangUrl("/oefeningen", "personal_training_oefenbibliotheek")} className="link font-semibold">
              {t.libraryAll}
            </a>
          </p>
        </Spread>
      </Chapter>

      <Chapter ruled aria-labelledby="voor-wie-kop">
        <Spread margin={<p className="label">{t.forWhomTitle}</p>}>
          <h2 id="voor-wie-kop" className="sr-only">
            {t.forWhomTitle}
          </h2>
          <ul className="grid max-w-[44rem] border-t border-rule">
            {t.forWhom.map((item) => (
              <li key={item} className="border-b border-rule py-5 font-display text-h4 text-fg">
                {item}
              </li>
            ))}
          </ul>
          <section aria-labelledby="grenzen-kop" className="mt-10 max-w-[44rem] plaat rounded-[var(--radius-sheet)] bg-raised p-6 sm:p-8">
            <h3 id="grenzen-kop" className="text-h4">
              {t.boundaryTitle}
            </h3>
            <p className="mt-3 text-fg-muted">{t.boundary}</p>
          </section>
        </Spread>
      </Chapter>

      {locale === "nl" ? (
        <Chapter tight>
          <Spread>
            <PerformanceProfileCard placement="personal_training" title="Weten waar u staat, vóór de eerste training?" />
          </Spread>
        </Chapter>
      ) : null}

      <Chapter tone="sheet" aria-label={t.cta}>
        <Spread>
          <div className="measure">
            <p className="text-lead text-fg">
              <MetYinYangLinks locale={locale} surface="personal_training_slot">
                {t.closing}
              </MetYinYangLinks>
            </p>
            <CtaRow
              className="mt-8"
              surface="personal_training"
              primary={{ href: yinYangUrl("/", "personal_training_slot"), label: t.cta }}
              secondary={{ href: `mailto:${YIN_YANG.email}?subject=${encodeURIComponent(t.eyebrow)}`, label: YIN_YANG.email }}
              note={<p className="text-small">{t.transparency}</p>}
            />
          </div>
        </Spread>
      </Chapter>
    </>
  );
}

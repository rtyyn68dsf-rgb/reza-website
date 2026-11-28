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
import { PerformanceProfileCard } from "@/components/performance-profile/PerformanceProfileCta";
import { yinYangHealth, yinYangHealthUrl } from "@/data/partners";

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
 * 1-op-1 training (26-11-2026). Terug op de site na de koerswijziging van
 * 11-11-2026; REZA Fit vervalt. Smal gehouden: spierversterking als kern,
 * de dosis bewaakt, alleen wat onderbouwd is. Bronnen uit de bibliotheek,
 * de gezondheidsgrens als eigen blok, en contact per e-mail (er is geen
 * formulier). Geen prijzen, locatie of trainersnamen tot die vaststaan.
 *
 * Sinds 28-11-2026 (besluit Roberto): de training zelf loopt via Yin Yang Health,
 * de personal training van Roberto en David. De knoppen verwijzen daarheen
 * (`yinYangHealthUrl`); de uitleg en de bronnen blijven hier.
 */
export default async function PersonalTraining({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const dictionary = getDictionary(locale);
  const t = dictionary.personalTraining;

  return (
    <>
      <JsonLd
        data={buildBreadcrumb([
          { name: dictionary.meta.siteName, url: `https://rezahealthandperformance.nl/${locale}` },
          { name: dictionary.nav.personalTraining },
        ])}
      />
      <PageIntro
        label={t.eyebrow}
        title={t.title}
        lead={t.lead}
        facts={[
          { label: t.facts.formLabel, value: t.facts.formValue },
          { label: t.facts.focusLabel, value: t.facts.focusValue },
          { label: t.facts.basisLabel, value: t.facts.basisValue },
        ]}
      >
        <CtaRow
          className="mt-8"
          surface="personal_training_intro"
          primary={{ href: yinYangHealthUrl("personal_training_intro"), label: t.cta }}
          secondary={{ href: `/${locale}/onderzoeken`, label: t.ctaSecondary }}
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
                <p className="mt-3 text-fg-muted">{principle.body}</p>
              </section>
            ))}
          </div>
          <div className="mt-8 measure border-l-2 border-rule-strong pl-5">
            <p className="label">{t.sourcesLabel}</p>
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
          <section aria-labelledby="grenzen-kop" className="mt-10 max-w-[44rem] rounded-[var(--radius-sheet)] bg-raised p-6 sm:p-8">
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
            <p className="text-lead text-fg">{t.closing}</p>
            <CtaRow
              className="mt-8"
              surface="personal_training"
              primary={{ href: yinYangHealthUrl("personal_training"), label: t.cta }}
              note={<p>{yinYangHealth.url.replace("https://", "")}</p>}
            />
          </div>
        </Spread>
      </Chapter>
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { Button } from "@/components/ui/Button";
import { Chapter } from "@/components/ui/Chapter";
import { CtaRow } from "@/components/ui/CtaRow";
import { PageIntro } from "@/components/ui/PageIntro";
import { MarginNote, Spread } from "@/components/ui/Spread";
import { OPEN_AIR_INFO_PATH, openAirLessen, partnerPageUrl, partners, partnerUrl, type PartnerKey } from "@/data/partners";
import { noBreak } from "@/lib/no-break";
import { strengthGuideLabels, strengthGuidePath } from "@/lib/strength-guide";

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }): Promise<Metadata> {
  const { locale } = await params;
  const d = getDictionary(locale);
  return buildPageMetadata({ locale, path: "/groepslessen", title: d.groepslessen.meta.title, description: d.groepslessen.meta.description, siteName: d.meta.siteName });
}

/**
 * Groepslessen (11-11-2026). De plek waar lezers sporters worden:
 * 1 Roberto's passie voor sport en de uitnodiging → 2 de twee Open Air-
 * locaties (gouden knoppen, de primaire actie van deze pagina) → 3 de
 * community → 4 waarom het werkt (buiten, sporten op zich met bron,
 * begeleiding) → 5 de eigen 1-op-1 training → 6 terug naar de
 * kennis voor wie nog niet zover is.
 *
 * 18-12-2026 (opdracht Roberto): onder de locaties een hoofdstuk met de vijf
 * lessen van Open Air Baarn, elk met een eigen link naar de lespagina, en als
 * slot de informatiepagina van Open Air. De proeflesknoppen blijven gelijk.
 *
 * Geen lestijden of prijzen: die staan op de websites van de locaties zelf
 * en zouden hier verouderen.
 */
export default async function Groepslessen({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const dictionary = getDictionary(locale);
  const t = dictionary.groepslessen;
  const external = <span className="sr-only"> ({dictionary.a11y.externalLink})</span>;
  const locations: Array<{ key: PartnerKey; place: string; linkLabel: string }> = [
    { key: "openAirBaarn", ...t.locations.baarn },
    { key: "openAirAmersfoort", ...t.locations.amersfoort },
  ];

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd(locale, [
          { name: dictionary.meta.siteName, path: "" },
          { name: dictionary.nav.groepslessen, path: "/groepslessen" },
        ])}
      />
      <PageIntro
        label={t.eyebrow}
        title={t.title}
        lead={t.lead}
        facts={[
          { label: dictionary.facts.formLabel, value: t.formValue },
          { label: dictionary.facts.locationsLabel, value: t.locationsValue },
        ]}
      />

      <Chapter aria-labelledby="locaties">
        <Spread>
          <h2 id="locaties" className="text-h2">
            {t.locations.title}
          </h2>
          <ul className="mt-8 grid gap-6 md:grid-cols-2">
            {locations.map((location) => (
              <li key={location.key} className="plaat min-w-0 rounded-[var(--radius-sheet)] bg-raised">
                <div className="maatlat text-fg-subtle" aria-hidden="true" />
                <div className="p-6 sm:p-8">
                  <p className="label">{location.place}</p>
                  <p className="mt-2 font-display text-h3 text-fg">{partners[location.key].name}</p>
                  <Button
                    href={partnerUrl(location.key, "groepslessen")}
                    className="mt-6 w-full max-w-full py-2 whitespace-normal! sm:w-auto"
                    data-cta="primary"
                    data-cta-surface={`groepslessen_${location.place.toLowerCase()}`}
                  >
                    {location.linkLabel}
                    {external}
                  </Button>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-small text-fg-subtle">{t.locations.note}</p>
        </Spread>
      </Chapter>

      <Chapter ruled aria-labelledby="lessen">
        <Spread>
          <div className="measure">
            <p className="label">{t.lessons.eyebrow}</p>
            <h2 id="lessen" className="mt-3 max-w-[20ch]">
              {noBreak(t.lessons.title)}
            </h2>
            <p className="mt-5 text-fg-muted">{t.lessons.lead}</p>
          </div>
          <ol className="mt-10 border-t border-rule">
            {openAirLessen.map((les) => {
              const item = t.lessons.items[les.key];
              return (
                <li key={les.key} className="grid gap-x-10 gap-y-4 border-b border-rule py-8 md:grid-cols-[15rem_minmax(0,1fr)]">
                  <div className="min-w-0">
                    <h3 className="font-display text-h3 text-fg">{item.name}</h3>
                    <p className="mt-2 text-small text-fg-subtle">{item.tag}</p>
                  </div>
                  <div className="measure min-w-0">
                    <p className="text-fg">
                      <span className="sr-only">{t.lessons.forLabel}: </span>
                      {item.forWhom}
                    </p>
                    <p className="mt-3 text-fg-muted">{item.body}</p>
                    <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-1 text-small text-fg-subtle" aria-label={item.name}>
                      {item.facts.map((fact) => (
                        <li key={fact}>{fact}</li>
                      ))}
                    </ul>
                    <p className="mt-5">
                      <a
                        href={partnerPageUrl("openAirBaarn", les.path, `groepslessen_les_${les.key}`)}
                        className="link inline-flex min-h-11 items-center"
                        data-cta="secondary"
                        data-cta-surface={`groepslessen_les_${les.key}`}
                      >
                        {t.lessons.linkLabel.replace("{name}", item.name)}
                        {external}
                      </a>
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
          <div className="measure mt-10">
            <h3 className="font-display text-h4 text-fg">{t.lessons.infoTitle}</h3>
            <p className="mt-3 text-fg-muted">{t.lessons.infoBody}</p>
            <Button
              href={partnerPageUrl("openAirBaarn", OPEN_AIR_INFO_PATH, "groepslessen_over_open_air")}
              variant="outline"
              className="mt-6"
              data-cta="secondary"
              data-cta-surface="groepslessen_over_open_air"
            >
              {t.lessons.infoLink}
              {external}
            </Button>
          </div>
        </Spread>
      </Chapter>

      <Chapter tone="sheet" aria-labelledby="community">
        <Spread>
          <div className="measure">
            <p className="label">{t.community.eyebrow}</p>
            <h2 id="community" className="mt-3 max-w-[18ch]">
              {t.community.title}
            </h2>
            {t.community.body.map((paragraph, i) => (
              <p key={paragraph} className={i === 0 ? "mt-5 text-lead text-fg" : "mt-5 text-fg-muted"}>
                {paragraph}
              </p>
            ))}
          </div>
        </Spread>
      </Chapter>

      <Chapter aria-labelledby="waarom">
        <Spread
          sticky
          margin={
            <MarginNote label={t.benefits.sourcesLabel}>
              <ul className="grid gap-2">
                {t.benefits.sources.map((source) => (
                  <li key={source.slug}>
                    <Link href={`/${locale}/onderzoeken/${source.slug}`} className="link">
                      {source.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </MarginNote>
          }
        >
          <h2 id="waarom" className="text-h2">
            {t.benefits.title}
          </h2>
          <dl className="mt-8 border-t border-rule">
            {t.benefits.items.map((item) => (
              <div key={item.title} className="grid gap-x-8 gap-y-2 border-b border-rule py-6 sm:grid-cols-[12rem_minmax(0,1fr)]">
                <dt className="font-display text-h4 text-fg">{item.title}</dt>
                <dd className="measure text-fg-muted">{item.body}</dd>
              </div>
            ))}
          </dl>
        </Spread>
      </Chapter>

      <Chapter ruled aria-labelledby="persoonlijk">
        <Spread>
          <div className="measure">
            <p className="label">{t.personal.eyebrow}</p>
            <h2 id="persoonlijk" className="mt-3 max-w-[18ch]">
              {noBreak(t.personal.title)}
            </h2>
            <p className="mt-5 text-fg-muted">{t.personal.body}</p>
            <Button href={`/${locale}/personal-training`} variant="outline" className="mt-7" data-cta="secondary" data-cta-surface="groepslessen_personal_training">
              {t.personal.linkLabel}
            </Button>
            <p className="mt-8 border-t border-rule pt-5 text-small text-fg-subtle">{t.transparency}</p>
          </div>
        </Spread>
      </Chapter>

      <Chapter tone="sheet" aria-label={t.ctaPrimary}>
        <Spread>
          <div className="measure">
            <p className="text-lead text-fg">{t.closing}</p>
            <p className="mt-3">
              <Link href={`/${locale}${strengthGuidePath}`} className="link inline-flex min-h-11 items-center">
                {strengthGuideLabels[locale].link}
              </Link>
            </p>
            <CtaRow
              className="mt-6"
              surface="groepslessen"
              primary={{ href: `/${locale}/blog`, label: t.ctaPrimary, variant: "outline" }}
              secondary={{ href: `/${locale}/onderzoeken`, label: t.ctaSecondary }}
            />
          </div>
        </Spread>
      </Chapter>
    </>
  );
}

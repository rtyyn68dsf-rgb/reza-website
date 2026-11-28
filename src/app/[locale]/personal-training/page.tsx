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
import { Tarieven } from "@/components/personal-training/Tarieven";
import { KennismakingForm } from "@/components/personal-training/KennismakingForm";
import { basisPrijsPerPersoon, formatDag, formatEuro, PROEFTRAJECT, zondagVanDezeWeek } from "@/data/aanbod";
import { Folio, FolioRows } from "@/components/ui/Folio";

/** Elk uur opnieuw opgebouwd, zodat "de plekken van deze week" altijd de lopende week noemt. */
export const revalidate = 3600;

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
 * Personal training. 26-11-2026 terug op de site; 28-11-2026 aanbod,
 * tarieven en kennismakingsformulier (voorstel David en Roberto).
 * Volgorde: wat het is → wat er altijd bij zit → wat het kost → hoe de
 * training werkt → voor wie en de grens → kennismaken. Alle bedragen komen
 * uit src/data/aanbod.ts. De gouden knop is de kennismaking; het formulier
 * staat onderaan de pagina (#kennismaking).
 */
export default async function PersonalTraining({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const dictionary = getDictionary(locale);
  const t = dictionary.personalTraining;
  const lang = locale === "en" ? "en" : "nl";
  const prijs = formatEuro(basisPrijsPerPersoon("1-op-1"), lang);
  const duo = formatEuro(basisPrijsPerPersoon("1-op-2"), lang);
  const vul = (tekst: string) =>
    tekst
      .replace("{weken}", String(PROEFTRAJECT.weken))
      .replace("{aantal}", String(PROEFTRAJECT.plekkenPerWeek))
      .replace("{datum}", formatDag(zondagVanDezeWeek(new Date()), lang));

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
          { label: t.facts.rhythmLabel, value: t.facts.rhythmValue },
          { label: t.facts.priceLabel, value: t.facts.priceValue.replace("{prijs}", prijs) },
        ]}
      >
        <CtaRow
          className="mt-8"
          surface="personal_training_intro"
          primary={{ href: "#kennismaking", label: t.cta }}
          secondary={{ href: "#tarieven", label: t.ctaSecondary }}
          note={t.microcopy}
        />
      </PageIntro>

      <Chapter tight aria-label={t.trial.title}>
        <Spread>
          <Folio title={t.trial.title} status="fact" statusLabel={t.trial.statusLabel} className="max-w-[44rem]" footer={<p>{vul(t.trial.why)}</p>}>
            <FolioRows
              rows={[
                { label: t.trial.rows.durationLabel, value: vul(t.trial.rows.durationValue) },
                { label: t.trial.rows.includedLabel, value: t.trial.rows.includedValue },
                { label: t.trial.rows.costLabel, value: t.trial.rows.costValue },
                { label: t.trial.rows.spotsLabel, value: vul(t.trial.rows.spotsValue) },
              ]}
            />
          </Folio>
        </Spread>
      </Chapter>

      <Chapter aria-labelledby="inbegrepen-kop">
        <Spread margin={<p className="label">{t.included.title}</p>}>
          <h2 id="inbegrepen-kop" className="sr-only">
            {t.included.title}
          </h2>
          <p className="measure text-lead text-fg">{t.included.lead}</p>
          <ul className="mt-8 grid gap-x-10 gap-y-8 border-t border-rule pt-8 md:grid-cols-2">
            {t.included.items.map((item) => (
              <li key={item.title}>
                <h3 className="text-h4">{item.title}</h3>
                <p className="mt-2 text-fg-muted">{item.body}</p>
              </li>
            ))}
          </ul>
        </Spread>
      </Chapter>

      <Chapter ruled id="tarieven" aria-labelledby="tarieven-kop">
        <Spread margin={<p className="label">{t.pricing.title}</p>}>
          <h2 id="tarieven-kop" className="sr-only">
            {t.pricing.title}
          </h2>
          <p className="measure text-lead text-fg">{t.pricing.lead.replace("{prijs}", prijs).replace("{duo}", duo)}</p>
          <div className="mt-8">
            <Tarieven locale={lang} labels={t.pricing} />
          </div>
          <p className="mt-6 text-small text-fg-subtle">{t.pricing.vatNote}</p>
        </Spread>
      </Chapter>

      <Chapter ruled aria-labelledby="werkwijze-kop">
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

      <Chapter tone="sheet" id="kennismaking" aria-labelledby="kennismaking-kop">
        <Spread margin={<p className="label">{t.form.eyebrow}</p>}>
          <div className="max-w-[44rem]">
            <h2 id="kennismaking-kop">{t.form.title}</h2>
            <p className="mt-4 text-lead text-fg-muted">{t.form.lead}</p>
            <KennismakingForm locale={locale} labels={t.form} className="mt-10" />
          </div>
        </Spread>
      </Chapter>
    </>
  );
}

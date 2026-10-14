import type { Metadata } from "next";
import { type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { buildBreadcrumb, buildPageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { Chapter } from "@/components/ui/Chapter";
import { CtaRow } from "@/components/ui/CtaRow";
import { PageIntro } from "@/components/ui/PageIntro";
import { Spread } from "@/components/ui/Spread";
import { StatusTag } from "@/components/ui/StatusTag";
import { MealBriefingDemo } from "@/components/maaltijdbriefing/MealBriefingDemo";

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }): Promise<Metadata> {
  const { locale } = await params;
  const d = getDictionary(locale);
  return buildPageMetadata({ locale, path: "/maaltijdbriefing", title: d.maaltijdbriefing.meta.title, description: d.maaltijdbriefing.meta.description, siteName: d.meta.siteName });
}

/*
 * Maaltijdbriefing (productonderzoek 25-08-2026; redesign 14-10-2026).
 * Publieke uitleg met een niet-functionele, als voorbeeld gemarkeerde demo. Het
 * weekpatroon, de coachfeedback en de koppeling met training en herstel zijn
 * voorbehouden aan klanten. Geen kcal, geen diagnose, geen medisch oordeel.
 */
export default async function Maaltijdbriefing({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const dictionary = getDictionary(locale);
  const t = dictionary.maaltijdbriefing;

  return (
    <>
      <JsonLd
        data={buildBreadcrumb([
          { name: dictionary.meta.siteName, url: `https://rezahealthandperformance.nl/${locale}` },
          { name: dictionary.nav.maaltijdbriefing },
        ])}
      />
      <PageIntro label={t.hero.eyebrow} title={t.hero.title} lead={t.hero.lead}>
        <StatusTag status="example" className="mt-6">
          {t.status}
        </StatusTag>
      </PageIntro>

      <Chapter aria-labelledby="hoe-het-werkt">
        <Spread>
          <h2 id="hoe-het-werkt">{t.uitleg.title}</h2>
          <ol className="mt-8 grid gap-8 lg:grid-cols-3">
            {t.uitleg.body.map((paragraph, i) => (
              <li key={paragraph} className="border-t border-rule-strong pt-4">
                <p className="numerals text-small text-fg-subtle">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-1 text-h4">{t.uitleg.stepTitles[i]}</h3>
                <p className="mt-2 text-fg-muted">{paragraph}</p>
              </li>
            ))}
          </ol>
        </Spread>
      </Chapter>

      <Chapter ruled aria-labelledby="demo">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-20">
          <div>
            <h2 id="demo" className="max-w-[16ch]">
              {t.demo.title}
            </h2>
            <p className="mt-5 measure text-fg-muted">{t.demo.lead}</p>
            <div className="mt-10">
              <h3 className="text-h3">{t.grenzen.title}</h3>
              <ul className="mt-4 grid gap-3">
                {t.grenzen.points.map((point) => (
                  <li key={point} className="flex gap-3 text-fg-muted">
                    <span aria-hidden="true" className="mt-[0.7em] h-px w-3 shrink-0 bg-rule-strong" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div>
            <MealBriefingDemo demo={t.demo} />
            <div className="mt-6 border-l-2 border-rule-strong pl-5">
              <p className="font-semibold text-fg">{t.klantenOnly.title}</p>
              <p className="mt-1 text-small text-fg-muted">{t.klantenOnly.body}</p>
            </div>
          </div>
        </div>
      </Chapter>

      <Chapter tone="sheet" aria-labelledby="mb-cta">
        <Spread>
          <div className="measure">
            <h2 id="mb-cta">{t.cta.title}</h2>
            <p className="mt-4 text-fg-muted">{t.cta.lead}</p>
            <CtaRow
              className="mt-8"
              surface="maaltijdbriefing"
              primary={{ href: `/${locale}/contact`, label: t.cta.ctaPrimary }}
              secondary={{ href: `/${locale}/werkwijze`, label: t.cta.ctaSecondary }}
            />
          </div>
        </Spread>
      </Chapter>
    </>
  );
}

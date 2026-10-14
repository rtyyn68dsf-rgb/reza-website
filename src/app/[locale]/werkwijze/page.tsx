import type { Metadata } from "next";
import { type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { buildBreadcrumb, buildPageMetadata } from "@/lib/seo";
import { fill } from "@/lib/library-stats";
import { JsonLd } from "@/components/seo/JsonLd";
import { Chapter } from "@/components/ui/Chapter";
import { CtaRow } from "@/components/ui/CtaRow";
import { PageIntro } from "@/components/ui/PageIntro";
import { Spread } from "@/components/ui/Spread";
import { LoopMark } from "@/components/system/LoopMark";
import { MethodSteps } from "@/components/system/MethodSteps";
import { PerformanceProfileCard } from "@/components/performance-profile/PerformanceProfileCta";

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }): Promise<Metadata> {
  const { locale } = await params;
  const d = getDictionary(locale);
  return buildPageMetadata({ locale, path: "/werkwijze", title: d.werkwijze.meta.title, description: d.werkwijze.meta.description, siteName: d.meta.siteName });
}

const stepIds = ["intake", "analyse", "plan", "begeleiding", "meten", "bijsturen"];

/**
 * Werkwijze (redesign 14-10-2026): eerst het overzicht — vier stappen op de
 * maatlat, twee in de lus — en daarna per stap de volledige tekst met in de
 * kantlijn waar in de volgorde u staat. Daarna "Van onderzoek naar uw
 * dinsdagavond" en wat u bij de eerste afspraak kunt verwachten.
 */
export default async function Werkwijze({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const dictionary = getDictionary(locale);
  const t = dictionary.werkwijze;
  const science = dictionary.home.science;

  return (
    <>
      <JsonLd
        data={buildBreadcrumb([
          { name: dictionary.meta.siteName, url: `https://rezahealthandperformance.nl/${locale}` },
          { name: dictionary.nav.werkwijze },
        ])}
      />
      <PageIntro
        label={t.eyebrow}
        title={t.title}
        lead={t.lead}
        facts={[
          { label: dictionary.facts.stepsLabel, value: dictionary.facts.stepsValue },
          { label: dictionary.facts.firstStepLabel, value: dictionary.facts.firstStepValue },
          { label: dictionary.facts.formLabel, value: dictionary.facts.formValue },
        ]}
      >
        <MethodSteps
          className="mt-10"
          headingLevel="p"
          steps={t.steps.map((step, i) => ({ title: step.title, href: `#${stepIds[i]}` }))}
          onceLabel={t.onceLabel}
          loopLabel={t.loopLabel}
        />
      </PageIntro>

      <Chapter aria-label={t.stepsTitle}>
        <ol className="grid gap-16">
          {t.steps.map((step, i) => {
            const inLoop = i >= 4;
            return (
              <li key={step.title} id={stepIds[i]} className="scroll-mt-24">
                <Spread
                  margin={
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 lg:block">
                      <p className="numerals font-display text-h3 text-fg">{String(i + 1).padStart(2, "0")}</p>
                      <p className="label lg:mt-2">{fill(t.stepLabel, { n: i + 1 })}</p>
                      <p className={inLoop ? "flex items-center gap-1.5 text-meta text-gold lg:mt-1" : "text-meta text-fg-subtle lg:mt-1"}>
                        {inLoop ? <LoopMark className="h-3.5 w-3.5" /> : null}
                        {inLoop ? t.loopLabel : t.onceLabel}
                      </p>
                    </div>
                  }
                >
                  <div className="measure rule-t pt-6 lg:border-t-0 lg:pt-0">
                    <h2 className="text-h2">{step.title}</h2>
                    {step.paragraphs.map((paragraph, j) => (
                      <p key={paragraph} className={j === 0 ? "mt-5 text-lead text-fg" : "mt-5 text-fg-muted"}>
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </Spread>
              </li>
            );
          })}
        </ol>
      </Chapter>

      <Chapter tone="sheet" aria-labelledby="dinsdagavond">
        <Spread margin={<p className="label">{science.eyebrow}</p>}>
          <h2 id="dinsdagavond" className="max-w-[18ch]">
            {science.title}
          </h2>
          <p className="mt-5 measure text-fg-muted">{science.lead}</p>
          <ol className="mt-10 grid gap-8 sm:grid-cols-2 xl:grid-cols-4">
            {science.steps.map((step, i) => (
              <li key={step.label} className="border-t border-rule-strong pt-4">
                <p className="numerals text-small text-fg-subtle">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-1 text-h4">{step.label}</h3>
                <p className="mt-2 text-small text-fg-muted">{step.description}</p>
              </li>
            ))}
          </ol>
        </Spread>
      </Chapter>

      <Chapter aria-labelledby="verwachten">
        <Spread>
          <div className="measure">
            <h2 id="verwachten">{t.expect.title}</h2>
            {t.expect.body.map((paragraph) => (
              <p key={paragraph} className="mt-5 text-fg-muted">
                {paragraph}
              </p>
            ))}
            <CtaRow
              className="mt-8"
              surface="werkwijze"
              primary={{ href: `/${locale}/contact`, label: t.ctaPrimary }}
              secondary={{ href: `/${locale}/onderzoeken`, label: t.ctaSecondary }}
            />
          </div>
        </Spread>
      </Chapter>

      {locale === "nl" ? (
        <Chapter tight>
          <Spread>
            <PerformanceProfileCard placement="werkwijze_page" title="Weten waar u nu staat?" />
          </Spread>
        </Chapter>
      ) : null}
    </>
  );
}

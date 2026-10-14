import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/nl";
import { CtaRow } from "@/components/ui/CtaRow";
import { PerformanceFolio } from "@/components/home/PerformanceFolio";

/**
 * Hero (redesign 14-10-2026). Binnen vijf seconden: wat (persoonlijke
 * begeleiding in kracht, voeding en herstel), hoe (alleen 1-op-1 of 1-op-2),
 * waar (Amersfoort) en de eerste stap (gratis proefles). Op 390×667 staat de
 * knop volledig in beeld; het Performance Folio volgt op mobiel daaronder en
 * staat op desktop ernaast.
 */
export function Hero({ locale, dictionary }: { locale: Locale; dictionary: Dictionary }) {
  const { hero } = dictionary.home;
  return (
    <section className="pb-[var(--chapter-y)] pt-6 sm:pt-12 lg:pt-20">
      <div className="page-wrap grid gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-start lg:gap-16 xl:gap-24">
        <div>
          <p className="text-small font-semibold text-fg-muted">{hero.kicker}</p>
          <h1 className="text-display-xl mt-3 max-w-[15ch] sm:mt-5">{hero.title}</h1>
          <p className="mt-4 max-w-[38rem] text-lead text-fg-muted sm:mt-6">{hero.lead}</p>
          <CtaRow
            className="mt-6 sm:mt-8"
            surface="hero"
            primary={{ href: `/${locale}/contact`, label: hero.ctaPrimary }}
            secondary={{ href: `/${locale}/werkwijze`, label: hero.ctaSecondary }}
            note={
              <>
                <p>{hero.facts}</p>
                <p className="mt-1 text-fg-subtle">{hero.human}</p>
              </>
            }
          />
        </div>
        <div className="lg:pt-3">
          <PerformanceFolio locale={locale} dictionary={dictionary} />
        </div>
      </div>
    </section>
  );
}

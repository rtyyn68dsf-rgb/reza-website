import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/nl";
import { CtaRow } from "@/components/ui/CtaRow";
import { HomeFolio } from "@/components/home/HomeFolio";
import { NieuwOnderzoekMelding } from "@/components/home/NieuwOnderzoekMelding";

/**
 * Hero (11-11-2026). Binnen vijf seconden: wat dit is (onderbouwde kennis
 * over kracht, gezondheid en prestatie), dat het openbaar is en elke week
 * groeit, en waar u begint: de blogs (goud) of de onderzoeksbibliotheek
 * (zilver, 12-11-2026: even zwaar, niet meer als tekstlink eronder). Het folio "Stand van REZA" staat op mobiel eronder, op desktop ernaast.
 */
export function Hero({ locale, dictionary }: { locale: Locale; dictionary: Dictionary }) {
  const { hero } = dictionary.home;
  return (
    <section className="pb-[var(--chapter-y)] pt-6 sm:pt-12 lg:pt-20">
      <div className="page-wrap grid gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-start lg:gap-16 xl:gap-24">
        <div>
          <NieuwOnderzoekMelding locale={locale} dictionary={dictionary} className="rise mb-6 sm:mb-8" />
          <p className="rise text-small font-semibold text-fg-muted">{hero.kicker}</p>
          <h1 className="rise text-display-xl mt-3 max-w-[15ch] [--rise-step:1] sm:mt-5">{hero.title}</h1>
          <p className="rise mt-4 max-w-[38rem] text-lead text-fg-muted [--rise-step:2] sm:mt-6">{hero.lead}</p>
          <CtaRow
            className="rise mt-6 [--rise-step:3] sm:mt-8"
            surface="hero"
            primary={{ href: `/${locale}/blog`, label: hero.ctaPrimary }}
            secondary={{ href: `/${locale}/onderzoeken`, label: hero.ctaSecondary, variant: "silver" }}
            note={
              <>
                <p>{hero.facts}</p>
                <p className="mt-1 text-fg-subtle">{hero.human}</p>
              </>
            }
          />
        </div>
        <div className="rise [--rise-step:4] lg:pt-3">
          <HomeFolio locale={locale} dictionary={dictionary} />
        </div>
      </div>
    </section>
  );
}

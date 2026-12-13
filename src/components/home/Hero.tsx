import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/nl";
import { EntryRoutes } from "@/components/home/EntryRoutes";
import { HomeFolio } from "@/components/home/HomeFolio";
import { NieuwOnderzoekMelding } from "@/components/home/NieuwOnderzoekMelding";
import { Filamenten } from "@/components/diepte/Diepteveld";
import { HeroLicht } from "@/components/diepte/HeroLicht";
import { renderWithLinks } from "@/components/blog/ArticleText";
import { FOUNDER_NAME } from "@/lib/seo";

/**
 * Hero (11-11-2026). Binnen vijf seconden: wat dit is (onderbouwde kennis
 * over kracht, gezondheid en prestatie), dat het openbaar is en elke week
 * groeit, en waar u begint: de blogs, de onderzoeksbibliotheek of het
 * Performance Profile: drie gelijkwaardige ingangen (26-11-2026), geen harde knoppen. Het folio "Stand van REZA" staat op mobiel eronder, op desktop ernaast.
 */
export function Hero({ locale, dictionary }: { locale: Locale; dictionary: Dictionary }) {
  const { hero } = dictionary.home;
  return (
    <section className="hero-diepte pb-[var(--chapter-y)] pt-6 sm:pt-12 lg:pt-20">
      <Filamenten />
      <HeroLicht />
      <div className="page-wrap grid gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-start lg:gap-16 xl:gap-24">
        <div>
          <NieuwOnderzoekMelding locale={locale} dictionary={dictionary} className="rise mb-6 sm:mb-8" />
          <p className="rise text-small font-semibold text-fg-muted">{hero.kicker}</p>
          <h1 className="rise text-display-xl mt-3 max-w-[15ch] [--rise-step:1] sm:mt-5">{hero.title}</h1>
          <p className="rise mt-4 max-w-[38rem] text-lead text-fg-muted [--rise-step:2] sm:mt-6">{hero.lead}</p>
          <EntryRoutes locale={locale} dictionary={dictionary} surface="hero" className="rise mt-8 [--rise-step:3] sm:mt-10" />
          <div className="rise mt-6 text-small text-fg-subtle [--rise-step:3]">
            <p>{hero.facts}</p>
            <p className="mt-1">{renderWithLinks(hero.human, [{ phrase: FOUNDER_NAME, href: `/${locale}/over-reza` }])}</p>
          </div>
        </div>
        <div className="rise [--rise-step:4] lg:pt-3">
          <HomeFolio locale={locale} dictionary={dictionary} />
        </div>
      </div>
    </section>
  );
}

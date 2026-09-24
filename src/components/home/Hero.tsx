import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/nl";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PerformanceMatrix } from "@/components/home/PerformanceMatrix";

/*
 * Hero — Concept 1: The Private Atelier (14-08-2026-pivot, richtlijn
 * sectie 3). Volle-hoogte editorial frame (min-h-[90vh]) i.p.v. de
 * eerdere ~py-32-hero, asymmetrische kolomverdeling en een getrackt
 * merklabel boven de titel. Dat label toont `hero.eyebrow` (de merknaam
 * uit de dictionary) — rustige merkcopy, geen technische systeemtaal.
 *
 * De richtlijn vraagt "analoge, korrelige fotografie" in het
 * beeldkader; dit project heeft geen fotografie-asset, alleen het
 * geanimeerde merkmerk (HeroLogo). I.p.v. nep-fotografie te verzinnen
 * krijgt dat merkmerk hier het voorgeschreven beeldkader (4px-rand,
 * hairline-omlijsting) — een echte fotoshoot is vervolgwerk.
 */
export function Hero({ locale, dictionary }: { locale: Locale; dictionary: Dictionary }) {
  const { hero } = dictionary.home;

  return (
    <section className="relative flex min-h-[90vh] items-center overflow-hidden">
      <Container
        width="wide"
        className="grid w-full gap-16 py-20 lg:grid-cols-[1.4fr_0.9fr] lg:items-center lg:gap-12 lg:py-28"
      >
        <div>
          <Eyebrow>{hero.eyebrow}</Eyebrow>
          <h1 className="mt-6 max-w-[13ch] text-display">
            {hero.title}
            <br />
            <span className="text-accent text-sage">{hero.titleAccent}</span>
          </h1>
          <p className="text-lead mt-6 max-w-xl">{hero.lead}</p>
          {/*
            * Statuscapsules (REZA Digital Upgrade, 5 september 2026): de
            * vijf pijlers die verderop op de pagina staan (dictionary.home.
            * pillars) — feitelijke inhoud, geen verzonnen telemetrie/
            * gezondheidscijfer. Vlakke capsules (.status-chip-flat),
            * bewust geen pil-vorm of glow (richtlijn sectie 5).
            */}
          <ul
            className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-muted-foreground"
            aria-label={dictionary.home.pillars.eyebrow}
          >
            {dictionary.home.pillars.items.map((item, index) => (
              <li key={item.title} className="flex items-center gap-x-5">
                {index > 0 ? <span aria-hidden="true" className="h-3 w-px bg-border" /> : null}
                {item.title}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <Button href={`/${locale}/contact`} variant="primary" size="lg">
              {hero.ctaPrimary}
            </Button>
            <Button href={`/${locale}/werkwijze`} variant="ghost" size="lg" className="sm:ml-2 sm:self-center">
              {hero.ctaSecondary}
            </Button>
          </div>
        </div>

        <div className="mx-auto w-full max-w-[31rem] lg:max-w-none">
          <PerformanceMatrix locale={locale} />
        </div>
      </Container>
    </section>
  );
}

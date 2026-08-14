import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/nl";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { HeroLogo } from "@/components/ui/AnimatedLogo";

/*
 * Hero — Concept 1: The Private Atelier (14-08-2026-pivot, richtlijn
 * sectie 3). Volle-hoogte editorial frame (min-h-[90vh]) i.p.v. de
 * eerdere ~py-32-hero, asymmetrische kolomverdeling. `hero.eyebrow` bevat
 * al de merknaam (dictionary); het getrackte "[ SYSTEM // … ]"-label
 * erboven is verwijderd (klantreview 14-08-2026, punt P1-10) — die
 * tech-/terminal-esthetiek botste met de bedachtzame, klinische toon van
 * de rest van het merk. Zie ook DESIGN.md, sectie Typography.
 *
 * De richtlijn vraagt "analoge, korrelige fotografie" in het
 * beeldkader; dit project heeft geen fotografie-asset, alleen het
 * geanimeerde merkmerk (HeroLogo). I.p.v. nep-fotografie te verzinnen
 * krijgt dat merkmerk hier het voorgeschreven beeldkader (4px-rand,
 * hairline-omlijsting) — een echte fotoshoot is vervolgwerk (klantreview
 * 14-08-2026, punt P0-3).
 */
export function Hero({ locale, dictionary }: { locale: Locale; dictionary: Dictionary }) {
  const { hero } = dictionary.home;

  return (
    <section className="gold-glow relative flex min-h-[90vh] items-center overflow-hidden">
      <Container
        width="wide"
        className="grid w-full gap-16 py-24 lg:grid-cols-[1.3fr_0.7fr] lg:items-center lg:gap-12 lg:py-32"
      >
        <div>
          <Eyebrow>{dictionary.meta.siteName}</Eyebrow>
          <h1 className="mt-6">
            {hero.title}
            <br />
            <span className="text-accent text-gold">{hero.titleAccent}</span>
          </h1>
          <p className="text-lead mt-6 max-w-xl">{hero.lead}</p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <Button href={`/${locale}/contact`} variant="primary" size="lg">
              {hero.ctaPrimary}
            </Button>
            <Button href={`/${locale}/werkwijze`} variant="ghost" size="lg" className="sm:ml-2 sm:self-center">
              {hero.ctaSecondary}
            </Button>
          </div>
        </div>

        <div className="mx-auto w-full max-w-[20rem] overflow-hidden rounded-[var(--radius-surface)] border border-border lg:max-w-none">
          <HeroLogo />
        </div>
      </Container>
    </section>
  );
}

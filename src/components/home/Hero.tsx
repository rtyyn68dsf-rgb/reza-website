import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/nl";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { HeroLogo } from "@/components/ui/AnimatedLogo";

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
    <section className="gold-glow relative flex min-h-[90vh] items-center overflow-hidden">
      <Container
        width="wide"
        className="grid w-full gap-16 py-24 lg:grid-cols-[1.3fr_0.7fr] lg:items-center lg:gap-12 lg:py-32"
      >
        <div>
          <Eyebrow>{hero.eyebrow}</Eyebrow>
          <h1 className="mt-6">
            {hero.title}
            <br />
            <span className="text-accent text-gold">{hero.titleAccent}</span>
          </h1>
          <p className="text-lead mt-6 max-w-xl">{hero.lead}</p>
          {/*
            * Statuscapsules (REZA Digital Upgrade, 5 september 2026): de
            * vijf pijlers die verderop op de pagina staan (dictionary.home.
            * pillars) — feitelijke inhoud, geen verzonnen telemetrie/
            * gezondheidscijfer. Vlakke capsules (.status-chip-flat),
            * bewust geen pil-vorm of glow (richtlijn sectie 5).
            */}
          <ul className="mt-6 flex flex-wrap gap-2" aria-label={dictionary.home.pillars.eyebrow}>
            {dictionary.home.pillars.items.map((item) => (
              <li key={item.title} className="status-chip-flat">
                <span className="status-chip-flat-dot" aria-hidden="true" />
                {item.title}
              </li>
            ))}
          </ul>
          <div className="mt-8 flex w-full flex-col gap-4 sm:w-auto sm:flex-row">
            <Button href={`/${locale}/contact`} variant="primary" size="lg" className="w-full sm:w-auto">
              {hero.ctaPrimary}
            </Button>
            <Button href={`/${locale}/werkwijze`} variant="ghost" size="lg" className="w-full sm:w-auto sm:ml-2 sm:self-center">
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

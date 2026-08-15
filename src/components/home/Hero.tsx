import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/nl";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PortraitFrame } from "@/components/ui/PortraitFrame";

/*
 * Hero — Concept 1: The Private Atelier (14-08-2026-pivot, richtlijn
 * sectie 3). Volle-hoogte editorial frame (min-h-[90vh]) i.p.v. de
 * eerdere ~py-32-hero, asymmetrische kolomverdeling en een getrackt
 * "[ SYSTEM // … ]"-label boven de titel. `hero.eyebrow` bevat al de
 * merknaam (dictionary), dus alleen het label-formaat is hier een
 * bewuste stylistische toevoeging — geen nieuwe marketingtekst verzonnen.
 *
 * 15-08-2026: het beeldkader toonde tot nu toe het geanimeerde merkmerk
 * (HeroLogo) omdat er geen fotografie-asset bestond. Het merkmerk blijft
 * op elke pagina zichtbaar via NavLogo in de header, dus deze plek kan nu
 * het eerste van de drie voorgeschreven fotomomenten dragen (Foto 1:
 * Roberto zelf trainend) als art-directed placeholder i.p.v. het merkmerk
 * — een echte fotoshoot is vervolgwerk, zie DESIGN.md "Photography
 * Placeholder System".
 */
export function Hero({ locale, dictionary }: { locale: Locale; dictionary: Dictionary }) {
  const { hero } = dictionary.home;
  const { photography } = dictionary;

  return (
    <section className="gold-glow relative flex min-h-[90vh] items-center overflow-hidden">
      <Container
        width="wide"
        className="grid w-full gap-16 py-24 lg:grid-cols-[1.3fr_0.7fr] lg:items-center lg:gap-12 lg:py-32"
      >
        <div>
          <Eyebrow>[ SYSTEM // {dictionary.meta.siteName.toUpperCase()} ]</Eyebrow>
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

        <div className="mx-auto w-full max-w-[20rem] lg:max-w-none">
          <PortraitFrame
            index={1}
            prefix={photography.eyebrowPrefix}
            shortLabel={photography.foto1.shortLabel}
            caption={photography.foto1.caption}
          />
        </div>
      </Container>
    </section>
  );
}

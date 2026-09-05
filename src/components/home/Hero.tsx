import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/nl";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { HeroLogo } from "@/components/ui/AnimatedLogo";

/*
 * Hero — Concept 1: The Private Atelier. Het merkmerk staat niet in een
 * ingekaderde box maar als omgevingselement in de compositie: geen
 * zichtbare rand, geen achtergrondvlak — het logo vervaagt aan de randen
 * in de sectie-achtergrond. Op mobiel staat de tekst bovenaan en het logo
 * eronder, half de hoogte van het kolom-beeldkader. Op desktop asymmetrisch
 * naast elkaar, logo rechts in de achtergrond geïntegreerd.
 */
export function Hero({ locale, dictionary }: { locale: Locale; dictionary: Dictionary }) {
  const { hero } = dictionary.home;

  return (
    <section className="gold-glow relative flex min-h-[90vh] items-center overflow-hidden">
      {/*
       * Achtergrond-logo: groot, zacht vervaagd, geen interactie. De
       * mask-image laat het logo aan de rechter- en onderkant vervagen in
       * de achtergrond. Enkel decoratief (aria-hidden).
       */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-end"
        style={{
          maskImage:
            "radial-gradient(ellipse 65% 70% at 85% 50%, black 20%, transparent 72%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 65% 70% at 85% 50%, black 20%, transparent 72%)",
        }}
      >
        <HeroLogo
          className="w-[55vw] max-w-[560px] opacity-[0.18] lg:opacity-[0.22]"
        />
      </div>

      <Container
        width="wide"
        className="relative z-10 w-full py-24 lg:py-36"
      >
        <div className="max-w-[34rem]">
          <Eyebrow>{hero.eyebrow}</Eyebrow>
          <h1 className="mt-6">
            {hero.title}
            <br />
            <span className="text-accent text-gold">{hero.titleAccent}</span>
          </h1>
          <p className="text-lead mt-6 max-w-xl">{hero.lead}</p>
          <div className="mt-10 flex flex-wrap gap-4 sm:flex-row">
            <Button href={`/${locale}/contact`} variant="primary" size="lg">
              {hero.ctaPrimary}
            </Button>
            <Button href={`/${locale}/werkwijze`} variant="ghost" size="lg" className="self-center">
              {hero.ctaSecondary}
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}

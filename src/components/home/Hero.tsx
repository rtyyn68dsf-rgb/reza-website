import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/nl";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { HeroLogo } from "@/components/ui/AnimatedLogo";

export function Hero({ locale, dictionary }: { locale: Locale; dictionary: Dictionary }) {
  const { hero } = dictionary.home;

  return (
    <section className="gold-glow relative overflow-hidden">
      <Container width="wide" className="grid gap-12 py-20 sm:py-28 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:py-32">
        <div>
          <Eyebrow>{hero.eyebrow}</Eyebrow>
          <h1 className="mt-4">
            {hero.title}
            <br />
            <span className="text-accent text-gold">{hero.titleAccent}</span>
          </h1>
          <p className="text-lead mt-6 max-w-xl">{hero.lead}</p>
          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <Button href={`/${locale}/contact`} variant="primary" size="lg">
              {hero.ctaPrimary}
            </Button>
            <Button href={`/${locale}/werkwijze`} variant="secondary" size="lg">
              {hero.ctaSecondary}
            </Button>
          </div>
        </div>

        <div className="mx-auto w-full max-w-[22rem] lg:max-w-none">
          <HeroLogo />
        </div>
      </Container>
    </section>
  );
}

import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/nl";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export function FinalCta({ locale, dictionary }: { locale: Locale; dictionary: Dictionary }) {
  const { cta } = dictionary.home;

  return (
    <section className="section-y bg-surface/40">
      <Container width="article" className="text-center">
        <h2>{cta.title}</h2>
        <p className="text-lead mx-auto mt-4 max-w-lg">{cta.lead}</p>
        <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
          <Button href={`/${locale}/contact`} variant="primary" size="lg">
            {cta.ctaPrimary}
          </Button>
          <Button href={`/${locale}/onderzoeken`} variant="secondary" size="lg">
            {cta.ctaSecondary}
          </Button>
        </div>
      </Container>
    </section>
  );
}

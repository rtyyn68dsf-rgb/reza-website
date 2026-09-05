import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/nl";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

/*
 * Afsluitende kennismaken-sectie. Primaire actie prominent, secundaire
 * actie als ghost-link zodat de CTA rustig oogt en niet concurreert
 * met de primaire knop. Ruimhartige verticale witruimte voor rust.
 */
export function FinalCta({ locale, dictionary }: { locale: Locale; dictionary: Dictionary }) {
  const { cta } = dictionary.home;

  return (
    <section className="section-y">
      <Container width="article" className="text-center">
        <div className="hairline-fade" />
        <div className="pt-16">
          <h2>{cta.title}</h2>
          <p className="text-lead mx-auto mt-6 max-w-lg">{cta.lead}</p>
          <div className="mt-10 flex flex-col items-center justify-center gap-5 sm:flex-row">
            <Button href={`/${locale}/contact`} variant="primary" size="lg">
              {cta.ctaPrimary}
            </Button>
            <Button href={`/${locale}/onderzoeken`} variant="ghost" size="lg">
              {cta.ctaSecondary}
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}

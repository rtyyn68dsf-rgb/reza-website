import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Section } from "@/components/ui/Section";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/nl";

/**
 * Tijdelijke pagina-placeholder voor de zes overige sitemap-pagina's
 * (Fase 5 volgt nog — de homepage is het vlaggenschip, Fase 4). Bevat
 * bewust geen merktekst, aanbod of claims.
 */
export function PageStub({
  titel,
  label,
  locale,
  dictionary,
}: {
  titel: string;
  label: string;
  locale: Locale;
  dictionary: Dictionary;
}) {
  return (
    <Container width="article" className="flex min-h-[70vh] flex-1 flex-col justify-center">
      <Section rhythm="tight" className="!pb-0">
        <Eyebrow>{label}</Eyebrow>
        <h1 className="mt-3">{titel}</h1>
        <p className="text-lead mt-4 max-w-xl">
          {dictionary.stub.inDevelopment} {dictionary.stub.backNote}
        </p>
        <div className="hairline-fade mt-8" />
        <div className="mt-6">
          <Button href={`/${locale}`} variant="ghost">
            {dictionary.stub.backHome}
          </Button>
        </div>
      </Section>
    </Container>
  );
}

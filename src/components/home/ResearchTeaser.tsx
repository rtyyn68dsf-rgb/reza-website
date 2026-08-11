import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/nl";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";

export function ResearchTeaser({ locale, dictionary }: { locale: Locale; dictionary: Dictionary }) {
  const { research } = dictionary.home;

  return (
    <section className="section-y">
      <Container width="article" className="text-center">
        <Eyebrow>{research.eyebrow}</Eyebrow>
        <h2 className="mt-3">{research.title}</h2>
        <p className="text-lead mx-auto mt-4 max-w-xl">{research.lead}</p>
        <Button href={`/${locale}/onderzoeken`} variant="secondary" size="lg" className="mt-8">
          {research.ctaLabel}
        </Button>
      </Container>
    </section>
  );
}

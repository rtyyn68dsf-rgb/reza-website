import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { buildPageMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const d = getDictionary(locale);
  return buildPageMetadata(locale, "/werkwijze", {
    title: d.nav.werkwijze,
    description: d.werkwijze.lead,
    siteName: d.meta.siteName,
  });
}

/**
 * Werkwijze (sitemap-item 4). Hergebruikt bewust dezelfde zes stappen
 * als de homepage-teaser (dictionary.home.method.steps) i.p.v. de
 * identieke tekst te dupliceren — de Notion-brontekst voor deze pagina
 * bevat woordelijk dezelfde zes stappen als de eerder goedgekeurde
 * homepage-sectie.
 */
export default async function Werkwijze({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const dictionary = getDictionary(locale);
  const { werkwijze } = dictionary;
  const { steps } = dictionary.home.method;

  return (
    <>
      <Section rhythm="tight">
        <Container width="article">
          <Eyebrow>{werkwijze.eyebrow}</Eyebrow>
          <h1 className="mt-3">{werkwijze.title}</h1>
          <p className="text-lead mt-4">{werkwijze.lead}</p>
        </Container>
      </Section>

      <Section rhythm="tight" className="!pt-0">
        <Container width="wide">
          {/*
           * sr-only: zonder deze h2 sprong de documentstructuur van h1
           * direct naar h3 (elke stap), een WCAG 2.4.6-riskante
           * heading-level-skip. Geen visuele wijziging.
           */}
          <h2 className="sr-only">{werkwijze.stepsTitle}</h2>
          <ol className="grid list-none gap-x-8 gap-y-10 pl-0 sm:grid-cols-2 lg:grid-cols-3">
            {steps.map((step, i) => (
              <Reveal key={step.title} delayMs={i * 50}>
                <li className="hairline pt-6">
                  <span className="text-gold text-eyebrow !text-[0.7rem]">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-2 !text-lg !normal-case !tracking-normal">{step.title}</h3>
                  <p className="mt-2 text-muted-foreground">{step.description}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </Container>
      </Section>

      <Section rhythm="tight" className="!pt-0">
        <Container width="article" className="flex flex-col justify-center gap-4 text-center sm:flex-row">
          <Button href={`/${locale}/contact`} variant="primary" size="lg">
            {werkwijze.ctaPrimary}
          </Button>
          <Button href={`/${locale}/onderzoeken`} variant="secondary" size="lg">
            {werkwijze.ctaSecondary}
          </Button>
        </Container>
      </Section>
    </>
  );
}

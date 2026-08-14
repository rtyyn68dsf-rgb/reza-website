import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { buildAlternates } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const d = getDictionary(locale);
  return {
    title: d.nav.werkwijze,
    description: d.werkwijze.lead,
    alternates: buildAlternates(locale, "/werkwijze"),
  };
}

/**
 * Werkwijze (sitemap-item 4). Gebruikte voorheen bewust dezelfde zes
 * stappen als de homepage-teaser (`home.method.steps`) — de audit merkte
 * dat aan als duplicaat/dunne content (nulmeting §10, content-pack/04).
 * Deze pagina heeft nu een eigen, volledige tekst per stap
 * (`werkwijze.steps`, twee alinea's per stap) en een extra sectie "Wat u
 * kunt verwachten".
 */
export default async function Werkwijze({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const dictionary = getDictionary(locale);
  const { werkwijze } = dictionary;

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
        <Container width="article">
          {/*
           * sr-only: zonder deze h2 sprong de documentstructuur van h1
           * direct naar h3 (elke stap), een WCAG 2.4.6-riskante
           * heading-level-skip. Geen visuele wijziging.
           */}
          <h2 className="sr-only">{werkwijze.stepsTitle}</h2>
          <ol className="grid list-none gap-y-10 pl-0">
            {werkwijze.steps.map((step, i) => (
              <Reveal key={step.title} delayMs={i * 40}>
                <li className="hairline pt-6">
                  <span className="text-gold text-eyebrow !text-[0.7rem]">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-2 !text-xl !normal-case !tracking-normal">{step.title}</h3>
                  {step.paragraphs.map((paragraph) => (
                    <p key={paragraph} className="mt-3 text-muted-foreground">
                      {paragraph}
                    </p>
                  ))}
                </li>
              </Reveal>
            ))}
          </ol>
        </Container>
      </Section>

      <Section rhythm="tight" className="!pt-0">
        <Container width="article">
          <h2 className="!text-2xl">{werkwijze.expect.title}</h2>
          {werkwijze.expect.body.map((paragraph) => (
            <p key={paragraph} className="mt-4 text-muted-foreground">
              {paragraph}
            </p>
          ))}
        </Container>
      </Section>

      {/* Masterdocument V2 §9 "Wanneer is iemand klaar bij REZA?" (klantreview 14-08-2026). */}
      <Section rhythm="tight" className="!pt-0">
        <Container width="article">
          <h2 className="!text-2xl">{werkwijze.whenReady.title}</h2>
          {werkwijze.whenReady.body.map((paragraph) => (
            <p key={paragraph} className="mt-4 text-muted-foreground">
              {paragraph}
            </p>
          ))}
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

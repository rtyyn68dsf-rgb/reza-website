import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { PortraitFrame } from "@/components/ui/PortraitFrame";
import { PullQuote } from "@/components/ui/PullQuote";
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
    title: d.nav.overReza,
    description: d.overReza.heroIntro,
    alternates: buildAlternates(locale, "/over-reza"),
  };
}

/**
 * Over REZA (sitemap-item 2). Content: content-pack/03 (audit
 * 12-08-2026). Vervangt de vorige, circa 120 woorden tellende pagina —
 * de dunste van de site — door de achtergrond van Roberto, wat dat
 * betekent voor de begeleiding, de naam en de vijf waarden.
 *
 * 15-08-2026: deze pagina had nog geen enkel beeld — opvallend voor de
 * meest persoonlijke pagina van de site. Foto 2 ("Hallo, ik ben Roberto")
 * staat er nu direct onder de intro als art-directed placeholder, zie
 * DESIGN.md "Photography Placeholder System".
 */
export default async function OverReza({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const dictionary = getDictionary(locale);
  const { overReza, photography } = dictionary;

  return (
    <>
      <Section rhythm="tight">
        <Container width="article">
          <Eyebrow>{overReza.eyebrow}</Eyebrow>
          <h1 className="mt-3">{overReza.title}</h1>
          <p className="text-lead mt-4">{overReza.heroIntro}</p>
        </Container>
      </Section>

      <Section rhythm="tight" className="!pt-0">
        <Container width="article">
          <PortraitFrame
            index={2}
            prefix={photography.eyebrowPrefix}
            shortLabel={photography.foto2.shortLabel}
            caption={photography.foto2.caption}
            aspect="wide"
            className="mx-auto max-w-lg"
          />
        </Container>
      </Section>

      <Section rhythm="tight" className="!pt-0">
        <Container width="article">
          <h2 className="!text-2xl">{overReza.achtergrond.title}</h2>
          {overReza.achtergrond.body.map((paragraph) => (
            <p key={paragraph} className="mt-4 text-muted-foreground">
              {paragraph}
            </p>
          ))}
        </Container>
      </Section>

      <Section rhythm="tight" className="!pt-0">
        <Container width="article">
          <h2 className="!text-2xl">{overReza.watDatBetekent.title}</h2>
          {overReza.watDatBetekent.body.map((paragraph) => (
            <p key={paragraph} className="mt-4 text-muted-foreground">
              {paragraph}
            </p>
          ))}
        </Container>
      </Section>

      <Section rhythm="tight" className="!pt-0">
        <Container width="article">
          <PullQuote>{overReza.pullQuote}</PullQuote>
        </Container>
      </Section>

      <Section rhythm="tight" className="!pt-0">
        <Container width="article">
          <h2 className="!text-2xl">{overReza.naam.title}</h2>
          <p className="mt-4 text-muted-foreground">{overReza.naam.body}</p>
        </Container>
      </Section>

      <Section rhythm="tight" className="!pt-0">
        <Container width="wide">
          <h3 className="!text-base">{overReza.values.title}</h3>
          <ul className="mt-8 grid list-none gap-6 pl-0 sm:grid-cols-2 lg:grid-cols-5">
            {overReza.values.items.map((value, i) => (
              <Reveal key={value.title} delayMs={i * 50}>
                <Card>
                  <h4>{value.title}</h4>
                  <p className="mt-2 text-muted-foreground">{value.description}</p>
                </Card>
              </Reveal>
            ))}
          </ul>
        </Container>
      </Section>

      <Section rhythm="tight" className="!pt-0">
        <Container width="article" className="text-center">
          <p className="text-lead">{overReza.slot.body}</p>
          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <Button href={`/${locale}/werkwijze`} variant="primary" size="lg">
              {overReza.slot.ctaPrimary}
            </Button>
            <Button href={`/${locale}/contact`} variant="secondary" size="lg">
              {overReza.slot.ctaSecondary}
            </Button>
          </div>
        </Container>
      </Section>
    </>
  );
}

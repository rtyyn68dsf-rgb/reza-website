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
    title: d.nav.begeleiding,
    description: d.begeleiding.lead,
    alternates: buildAlternates(locale, "/begeleiding"),
  };
}

/**
 * Begeleiding & Diensten (sitemap-item 3). Content: content-pack/04
 * (audit 12-08-2026). De vijf blokken zijn nu de vijf inhoudelijke
 * pijlers (Training & beweging, Voeding, Mentale coaching, Prestatie,
 * Herstel) met uitgewerkte, meeralinea-tekst; 1-op-1/1-op-2 staan apart
 * in de sectie "vorm" — voorheen telde de lead-tekst ze nog mee als
 * pijler, wat botste met de "vier pijlers" op de homepage (nulmeting §10).
 * Eén kolom in plaats van een tweekoloms kaartgrid: de tekst is nu te
 * lang per blok voor een grid zonder oneven kolomhoogtes.
 *
 * 15-08-2026: Foto 3 (Roberto die een cliënt actief begeleidt) staat
 * hier als art-directed placeholder direct onder de intro — deze pagina
 * beschrijft precies die dienst, dus dat is de scène die hier hoort. Zie
 * DESIGN.md "Photography Placeholder System".
 */
export default async function Begeleiding({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const dictionary = getDictionary(locale);
  const { begeleiding, photography } = dictionary;

  return (
    <>
      <Section rhythm="tight">
        <Container width="article">
          <Eyebrow>{begeleiding.eyebrow}</Eyebrow>
          <h1 className="mt-3">{begeleiding.title}</h1>
          <p className="text-lead mt-4">{begeleiding.lead}</p>
        </Container>
      </Section>

      <Section rhythm="tight" className="!pt-0">
        <Container width="article">
          <PortraitFrame
            index={3}
            prefix={photography.eyebrowPrefix}
            shortLabel={photography.foto3.shortLabel}
            caption={photography.foto3.caption}
            aspect="wide"
            className="mx-auto max-w-lg"
          />
        </Container>
      </Section>

      <Section rhythm="tight" className="!pt-0">
        <Container width="article">
          {/*
           * sr-only: zonder deze h2 sprong de documentstructuur van h1
           * direct naar h3 (elke dienst), een WCAG 2.4.6-riskante
           * heading-level-skip. Geen visuele wijziging.
           */}
          <h2 className="sr-only">{begeleiding.servicesTitle}</h2>
          <div className="grid gap-14">
            {begeleiding.services.map((service, i) => (
              <Reveal key={service.title} delayMs={i * 40}>
                <div className="hairline pt-8">
                  <h3 className="!text-xl !normal-case !tracking-normal">{service.title}</h3>
                  {service.paragraphs.map((paragraph) => (
                    <p key={paragraph} className="mt-4 text-muted-foreground">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <Section rhythm="tight" className="!pt-0">
        <Container width="article">
          <PullQuote>{begeleiding.pullQuote}</PullQuote>
        </Container>
      </Section>

      <Section rhythm="tight" className="!pt-0">
        <Container width="article">
          <h2 className="!text-2xl">{begeleiding.vorm.title}</h2>
          <p className="mt-4 text-muted-foreground">{begeleiding.vorm.lead}</p>
          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {begeleiding.vorm.items.map((item, i) => (
              <Reveal key={item.title} delayMs={i * 50}>
                <Card className="h-full">
                  <h3 className="!text-lg !normal-case !tracking-normal">{item.title}</h3>
                  <p className="mt-2 text-muted-foreground">{item.description}</p>
                </Card>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <Section rhythm="tight" className="!pt-0">
        <Container width="article" className="text-center">
          <p className="text-lead">{begeleiding.closing}</p>
          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <Button href={`/${locale}/contact`} variant="primary" size="lg">
              {begeleiding.cta}
            </Button>
            <Button href={`/${locale}/werkwijze`} variant="secondary" size="lg">
              {begeleiding.ctaSecondary}
            </Button>
          </div>
          <p className="mt-4 text-[0.9375rem] text-subtle-foreground">{begeleiding.microcopy}</p>
        </Container>
      </Section>
    </>
  );
}

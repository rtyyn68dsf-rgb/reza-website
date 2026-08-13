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
  return buildPageMetadata(locale, "/begeleiding", {
    title: d.nav.begeleiding,
    description: d.begeleiding.lead,
    siteName: d.meta.siteName,
  });
}

/**
 * Begeleiding & Diensten (sitemap-item 3, één pagina met vijf secties —
 * Notulen 10 augustus 2026 bevestigd). Content: Notion "✍️ REZA —
 * Websiteteksten aanmaken (Concepten, 11 augustus 2026)". De bron noemt
 * bewust geen tarieven (nog niet vastgesteld door Roberto) — vervangen
 * door de eigen, al goedgekeurde afsluitzin i.p.v. een placeholder op de
 * live site te tonen.
 */
export default async function Begeleiding({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const dictionary = getDictionary(locale);
  const { begeleiding } = dictionary;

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
        <Container width="wide">
          {/*
           * sr-only: zonder deze h2 sprong de documentstructuur van h1
           * direct naar h3 (elke dienst), een WCAG 2.4.6-riskante
           * heading-level-skip. Geen visuele wijziging.
           */}
          <h2 className="sr-only">{begeleiding.servicesTitle}</h2>
          <div className="grid gap-10 sm:grid-cols-2">
            {begeleiding.services.map((service, i) => (
              <Reveal key={service.title} delayMs={i * 50}>
                <div className="hairline pt-6">
                  <h3 className="!text-lg !normal-case !tracking-normal">{service.title}</h3>
                  <p className="mt-3 text-muted-foreground">{service.description}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <Section rhythm="tight" className="!pt-0">
        <Container width="article" className="text-center">
          <p className="text-lead">{begeleiding.closing}</p>
          <Button href={`/${locale}/contact`} variant="primary" size="lg" className="mt-8">
            {begeleiding.cta}
          </Button>
        </Container>
      </Section>
    </>
  );
}

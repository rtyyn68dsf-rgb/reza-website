import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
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
  return buildPageMetadata(locale, "/over-reza", {
    title: d.nav.overReza,
    description: d.overReza.nameSection.body,
    siteName: d.meta.siteName,
  });
}

/**
 * Over REZA (sitemap-item 2). Content: Notion "✍️ REZA — Websiteteksten
 * aanmaken (Concepten, 11 augustus 2026)". Die bron bevat een tweede
 * sectie ("Perfectie in begeleiding, als persoonlijke overtuiging") die
 * bewust als open placeholder staat — Roberto's eigen achtergrondverhaal
 * is nog niet vastgelegd. Bewust hier weggelaten i.p.v. verzonnen; volgt
 * zodra dat er is (zie Notulen).
 */
export default async function OverReza({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const dictionary = getDictionary(locale);
  const { overReza } = dictionary;

  return (
    <>
      <Section rhythm="tight">
        <Container width="article">
          <Eyebrow>{overReza.eyebrow}</Eyebrow>
          <h1 className="mt-3">{overReza.title}</h1>
          <h2 className="mt-8 !text-2xl">{overReza.nameSection.title}</h2>
          <p className="text-lead mt-4">{overReza.nameSection.body}</p>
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
          <Button href={`/${locale}/contact`} variant="primary" size="lg">
            {overReza.cta}
          </Button>
        </Container>
      </Section>
    </>
  );
}

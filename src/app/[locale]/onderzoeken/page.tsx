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
  return buildPageMetadata(locale, "/onderzoeken", {
    title: d.nav.onderzoeken,
    description: d.onderzoeken.intro.body,
    siteName: d.meta.siteName,
  });
}

/**
 * Onderzoeken (sitemap-item 6, sectie 5 van de Website-update). Content
 * en de vier voorbeeldstudies komen uitsluitend uit de REZA Science-Based
 * Kennisbibliotheek, via Notion "✍️ REZA — Websiteteksten aanmaken
 * (Concepten, 11 augustus 2026)" — geen zelfstandige wetenschappelijke
 * claims toegevoegd. Die bron markeert de selectie van vier (uit 29
 * onderwerpen in de volledige bibliotheek) expliciet als eerste versie,
 * ter beoordeling door Roberto — niet als definitieve eindselectie.
 */
export default async function Onderzoeken({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const dictionary = getDictionary(locale);
  const { onderzoeken } = dictionary;

  return (
    <>
      <Section rhythm="tight">
        <Container width="article">
          <Eyebrow>{onderzoeken.eyebrow}</Eyebrow>
          <h1 className="mt-3">{onderzoeken.title}</h1>
          <h2 className="mt-8 !text-2xl">{onderzoeken.intro.title}</h2>
          <p className="text-lead mt-4">{onderzoeken.intro.body}</p>
        </Container>
      </Section>

      <Section rhythm="tight" className="!pt-0">
        <Container width="article">
          <h3 className="!text-base">{onderzoeken.method.title}</h3>
          <p className="mt-4 text-muted-foreground">{onderzoeken.method.body}</p>

          <div className="hairline-fade mt-10" />

          <h3 className="mt-10 !text-base">{onderzoeken.ratingTitle}</h3>
          <dl className="mt-6 grid gap-5 sm:grid-cols-2">
            {onderzoeken.ratings.map((rating) => (
              <div key={rating.grade} className="flex gap-4">
                <dt className="text-gold font-display shrink-0 !text-3xl leading-none">{rating.grade}</dt>
                <dd>
                  <p className="font-medium text-foreground">{rating.label}</p>
                  {rating.description ? <p className="mt-1 text-muted-foreground">{rating.description}</p> : null}
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </Section>

      <Section rhythm="tight" className="!pt-0">
        <Container width="wide">
          <h3 className="!text-base">{onderzoeken.studiesTitle}</h3>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {onderzoeken.studies.map((study, i) => (
              <Reveal key={study.topic} delayMs={i * 50}>
                <Card className="h-full">
                  <div className="flex items-start justify-between gap-4">
                    <h4>{study.topic}</h4>
                    <span className="text-eyebrow border-gold-border shrink-0 rounded-[2px] border px-2 py-1 !text-[0.6875rem]">
                      {study.rating}
                    </span>
                  </div>
                  <p className="mt-3 text-muted-foreground">{study.body}</p>
                </Card>
              </Reveal>
            ))}
          </div>
          <p className="mt-8 max-w-2xl text-muted-foreground">{onderzoeken.closing}</p>
        </Container>
      </Section>

      <Section rhythm="tight" className="!pt-0">
        <Container width="article" className="flex flex-col justify-center gap-4 text-center sm:flex-row">
          <Button href={`/${locale}/contact`} variant="primary" size="lg">
            {onderzoeken.ctaPrimary}
          </Button>
          <Button href={`/${locale}/werkwijze`} variant="secondary" size="lg">
            {onderzoeken.ctaSecondary}
          </Button>
        </Container>
      </Section>
    </>
  );
}

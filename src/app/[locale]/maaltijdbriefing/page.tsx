import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { MealBriefingDemo } from "@/components/maaltijdbriefing/MealBriefingDemo";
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
    title: d.maaltijdbriefing.meta.title,
    description: d.maaltijdbriefing.meta.description,
    alternates: buildAlternates(locale, "/maaltijdbriefing"),
  };
}

/*
 * REZA Health & Performance — Maaltijdbriefing (productonderzoek
 * 25-08-2026, "Idee 1 — kern, 30 dagen"). Publieke landingspagina: legt
 * uit hoe de functie werkt, toont een niet-functionele demo met
 * watermerk, en maakt expliciet dat het weekpatroon, coachfeedback en
 * persoonlijke begeleiding voorbehouden zijn aan actieve klanten. De
 * echte upload-/analyseflow draait in de app (reza-health-app), niet op
 * deze marketingsite — zie de bouwbrief in het productonderzoek voor
 * `/voeding` als appfunctionaliteit.
 */
export default async function Maaltijdbriefing({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  const dictionary = getDictionary(locale);
  const { maaltijdbriefing } = dictionary;

  return (
    <>
      <Section rhythm="tight">
        <Container width="article">
          <Eyebrow>{maaltijdbriefing.hero.eyebrow}</Eyebrow>
          <h1 className="mt-3">{maaltijdbriefing.hero.title}</h1>
          <p className="text-lead mt-4">{maaltijdbriefing.hero.lead}</p>
        </Container>
      </Section>

      <Section rhythm="tight" className="!pt-0">
        <Container width="article">
          <h2 className="!text-base">{maaltijdbriefing.uitleg.title}</h2>
          {maaltijdbriefing.uitleg.body.map((paragraph) => (
            <p key={paragraph} className="mt-4 max-w-prose text-muted-foreground">
              {paragraph}
            </p>
          ))}
        </Container>
      </Section>

      <Section rhythm="tight" className="!pt-0">
        <Container width="article">
          <h2 className="!text-base">{maaltijdbriefing.grenzen.title}</h2>
          <ul className="mt-4 space-y-3 text-muted-foreground">
            {maaltijdbriefing.grenzen.points.map((point) => (
              <li key={point}>— {point}</li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section rhythm="tight" className="!pt-0">
        <Container width="wide">
          <h2 className="!text-base">{maaltijdbriefing.demo.title}</h2>
          <p className="mt-4 max-w-2xl text-muted-foreground">{maaltijdbriefing.demo.lead}</p>
          <div className="mt-8 max-w-2xl">
            <Reveal>
              <MealBriefingDemo demo={maaltijdbriefing.demo} />
            </Reveal>
          </div>
        </Container>
      </Section>

      <Section rhythm="tight" className="!pt-0">
        <Container width="article">
          <Card>
            <p className="text-eyebrow">{maaltijdbriefing.klantenOnly.title}</p>
            <p className="mt-3 text-muted-foreground">{maaltijdbriefing.klantenOnly.body}</p>
          </Card>
        </Container>
      </Section>

      <Section rhythm="tight" className="!pt-0">
        <Container width="article" className="text-center">
          <h2>{maaltijdbriefing.cta.title}</h2>
          <p className="mt-4 text-muted-foreground">{maaltijdbriefing.cta.lead}</p>
          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <Button href={`/${locale}/contact`} variant="primary" size="lg">
              {maaltijdbriefing.cta.ctaPrimary}
            </Button>
            <Button href={`/${locale}/werkwijze`} variant="secondary" size="lg">
              {maaltijdbriefing.cta.ctaSecondary}
            </Button>
          </div>
        </Container>
      </Section>
    </>
  );
}

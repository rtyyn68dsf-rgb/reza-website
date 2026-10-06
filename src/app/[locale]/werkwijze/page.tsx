import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { buildAlternates, buildSocialCard, buildBreadcrumb } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { PerformanceProfileCard } from "@/components/performance-profile/PerformanceProfileCta";
import { Science } from "@/components/home/Science";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const d = getDictionary(locale);
  const title = d.nav.werkwijze;
  const description = d.werkwijze.lead;
  return {
    title,
    description,
    alternates: buildAlternates(locale, "/werkwijze"),
    ...buildSocialCard({ locale, path: "/werkwijze", title, description, siteName: d.meta.siteName }),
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
      {/* Structured Data: BreadcrumbList (schema.org) — Home → Werkwijze */}
      <JsonLd
        data={buildBreadcrumb([
          { name: dictionary.meta.siteName, url: `https://rezahealthandperformance.nl/${locale}` },
          { name: dictionary.nav.werkwijze },
        ])}
      />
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
              <Reveal as="li" key={step.title} delayMs={i * 40} className="hairline pt-6">
                <span className="text-gold text-eyebrow !text-[0.7rem]">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-2 !text-xl !normal-case !tracking-normal">{step.title}</h3>
                {step.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="mt-3 max-w-prose text-muted-foreground">
                    {paragraph}
                  </p>
                ))}
              </Reveal>
            ))}
          </ol>
        </Container>
      </Section>

      {/*
       * "Van onderzoek naar uw dinsdagavond" stond tot 6 oktober 2026 op de
       * homepage; sindsdien hier, bij de uitleg van de werkwijze.
       */}
      <Science dictionary={dictionary} />

      <Section rhythm="tight" className="!pt-0">
        <Container width="article">
          <h2 className="!text-2xl">{werkwijze.expect.title}</h2>
          {werkwijze.expect.body.map((paragraph) => (
            <p key={paragraph} className="mt-4 max-w-prose text-muted-foreground">
              {paragraph}
            </p>
          ))}
        </Container>
      </Section>

      {locale === "nl" ? (
        <Section rhythm="tight" className="!pt-0">
          <Container width="article">
            <PerformanceProfileCard placement="werkwijze_page" title="Weten waar u nu staat?" />
          </Container>
        </Section>
      ) : null}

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

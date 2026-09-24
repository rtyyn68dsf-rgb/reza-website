import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { buildAlternates, buildSocialCard, buildBreadcrumb } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { PerformanceProfileCard } from "@/components/performance-profile/PerformanceProfileCta";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const d = getDictionary(locale);
  const title = d.nav.begeleiding;
  const description = d.begeleiding.lead;
  return {
    title,
    description,
    alternates: buildAlternates(locale, "/begeleiding"),
    ...buildSocialCard({ locale, path: "/begeleiding", title, description, siteName: d.meta.siteName }),
  };
}

/**
 * Begeleiding & Diensten (sitemap-item 3). Content: content-pack/04
 * (audit 12-08-2026). De vijf blokken zijn nu de vijf inhoudelijke
 * pijlers (Training & beweging, Voeding, Gedrag en gewoontes, Prestatie,
 * Herstel) met uitgewerkte, meeralinea-tekst; 1-op-1/1-op-2 staan apart
 * in de sectie "vorm" — voorheen telde de lead-tekst ze nog mee als
 * pijler, wat botste met de "vier pijlers" op de homepage (nulmeting §10).
 * Eén kolom in plaats van een tweekoloms kaartgrid: de tekst is nu te
 * lang per blok voor een grid zonder oneven kolomhoogtes.
 */
export default async function Begeleiding({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const dictionary = getDictionary(locale);
  const { begeleiding } = dictionary;

  return (
    <>
      {/* Structured Data: BreadcrumbList (schema.org) — Home → Begeleiding & Diensten */}
      <JsonLd
        data={buildBreadcrumb([
          { name: dictionary.meta.siteName, url: `https://rezahealthandperformance.nl/${locale}` },
          { name: dictionary.nav.begeleiding },
        ])}
      />
      <Section rhythm="tight">
        <Container width="article">
          <Eyebrow>{begeleiding.eyebrow}</Eyebrow>
          <h1 className="mt-3">{begeleiding.title}</h1>
          <p className="text-lead mt-4">{begeleiding.lead}</p>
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
                    <p key={paragraph} className="mt-4 max-w-prose text-muted-foreground">
                      {paragraph}
                    </p>
                  ))}
                  {"sources" in service && service.sources ? (
                    <p className="mt-4 max-w-prose text-[0.9375rem] text-subtle-foreground">
                      {locale === "nl" ? "Bron: " : "Source: "}
                      {service.sources.map((bron, index) => (
                        <span key={bron.slug}>
                          {index > 0 ? "; " : null}
                          <a
                            href={`/${locale}/onderzoeken/${bron.slug}`}
                            className="underline underline-offset-4 transition-colors duration-150 hover:text-gold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                          >
                            {bron.label}
                          </a>
                        </span>
                      ))}
                    </p>
                  ) : null}
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      <Section rhythm="tight" className="!pt-0">
        <Container width="article">
          {/*
           * Prompt 2, Opdracht 5 — vaste, zichtbare gezondheidsgrens direct
           * na de vijf pijlers (dus ook zichtbaar bij Voeding en Gedrag en
           * gewoontes, zonder de tekst per pijler te herhalen).
           */}
          <p className="hairline max-w-prose pt-8 text-sm text-subtle-foreground">{begeleiding.healthBoundary}</p>
        </Container>
      </Section>

      <Section rhythm="tight" className="!pt-0">
        <Container width="article">
          <h2 className="!text-2xl">{begeleiding.vorm.title}</h2>
          <p className="mt-4 text-muted-foreground">{begeleiding.vorm.lead}</p>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 sm:gap-8">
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

      {locale === "nl" ? (
        <Section rhythm="tight" className="!pt-0">
          <Container width="article">
            <PerformanceProfileCard placement="begeleiding_page" />
          </Container>
        </Section>
      ) : null}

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

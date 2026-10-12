import type { Metadata } from "next";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { ContactForm } from "@/components/contact/ContactForm";
import { type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { buildAlternates, buildSocialCard, buildBreadcrumb } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const d = getDictionary(locale);
  const title = d.nav.contact;
  const description = d.contact.hero.lead;
  return {
    title,
    description,
    alternates: buildAlternates(locale, "/contact"),
    ...buildSocialCard({ locale, path: "/contact", title, description, siteName: d.meta.siteName }),
  };
}

/**
 * Contact / kennismaking (sitemap-item 7, Notulen 10 augustus 2026).
 * Eerste van de zes overige sitemap-pagina's die van PageStub naar
 * echte inhoud gaat (Fase 5), en tegelijk het contactformulier zelf
 * (Fase 7: server-side validatie + koppeling aan een apart
 * REZA-e-mailaccount — zie ContactForm + app/[locale]/contact/actions.ts
 * + lib/mailer.ts voor de volledige flow en de bewuste "wacht op
 * Zoho"-tussenstand).
 */
export default async function Contact({
  params,
  searchParams,
}: {
  params: Promise<{ locale: Locale }>;
  searchParams: Promise<{ bron?: string | string[]; voorkeur?: string | string[] }>;
}) {
  const { locale } = await params;
  const query = await searchParams;
  // Bezoekers die vanuit de uitslag van het Performance Profile komen (24-09-2026).
  const vanProfiel = locale === "nl" && query.bron === "performance-profile";
  const voorkeur = query.voorkeur === "one" ? "pt1op1" : query.voorkeur === "two" ? "pt1op2" : undefined;
  const dictionary = getDictionary(locale);
  const { contact } = dictionary;

  return (
    <Section>
      {/* Structured Data: BreadcrumbList (schema.org) — Home → Contact */}
      <JsonLd
        data={buildBreadcrumb([
          { name: dictionary.meta.siteName, url: `https://rezahealthandperformance.nl/${locale}` },
          { name: dictionary.nav.contact },
        ])}
      />
      <Container width="wide" className="grid gap-12 lg:grid-cols-[1.05fr_1fr] lg:items-start">
        <div>
          <Eyebrow>{contact.hero.eyebrow}</Eyebrow>
          <h1 className="mt-3 max-w-xl">{contact.hero.title}</h1>
          <p className="text-lead mt-4 max-w-lg">{contact.hero.lead}</p>
          {vanProfiel ? (
            <p className="mt-6 max-w-lg border-l border-gold/40 pl-4 text-muted-foreground">
              Dank u voor het invullen van uw Performance Profile. Laat hieronder weten wanneer het u
              uitkomt; wij nemen persoonlijk contact met u op om uw gratis proefles in te plannen. Uw uitslag hoeft u
              niet over te typen.
            </p>
          ) : null}

          <div className="hairline-fade mt-10" />

          <Reveal className="mt-10">
            {/*
             * h2, niet h3: dit is de enige subkop op de pagina (h1 →
             * h2), dus h3 zou hier een WCAG 2.4.6-riskante
             * heading-level-skip zijn. Visuele grootte blijft gelijk
             * via de className.
             */}
            <h2 className="!text-base">{contact.reassurance.title}</h2>
            <ul className="mt-5 grid gap-5">
              {contact.reassurance.points.map((point) => (
                <li key={point.title}>
                  <p className="font-medium text-foreground">{point.title}</p>
                  <p className="mt-1 text-muted-foreground">{point.description}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal delayMs={60}>
          <Card className="relative overflow-hidden">
            <ContactForm
              locale={locale}
              dictionary={dictionary}
              variant="trial"
              defaultInterest={vanProfiel ? voorkeur : undefined}
            />
          </Card>
        </Reveal>
      </Container>
    </Section>
  );
}

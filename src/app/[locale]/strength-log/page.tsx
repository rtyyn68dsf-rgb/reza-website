import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Section } from "@/components/ui/Section";
import { type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { buildAlternates, buildSocialCard, buildBreadcrumb } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { AppLaunchSection } from "@/components/app-launch/AppLaunch";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const d = getDictionary(locale);
  const title = d.nav.strengthLog;
  const description = d.strengthLog.lead;
  return {
    title,
    description,
    alternates: buildAlternates(locale, "/strength-log"),
    ...buildSocialCard({ locale, path: "/strength-log", title, description, siteName: d.meta.siteName }),
  };
}

/**
 * REZA Strength Log (sitemap-item 5) — verwijzing naar de app, geen
 * ingebouwde appfunctionaliteit op de website. Content: content-pack/05
 * (audit 12-08-2026), die de vorige circa 75 woorden tellende pagina
 * vervangt door uitleg over waarom registratie de begeleiding scherper
 * maakt. Status en functieoverzicht van de app ontbreken nog bewust: die
 * claim kan pas op de pagina zodra Roberto aangeeft wat de app werkelijk
 * doet (content-pack/07, sectie E1).
 */
export default async function StrengthLog({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const dictionary = getDictionary(locale);
  const { strengthLog } = dictionary;

  return (
    <Container width="article" className="flex flex-1 flex-col">
      {/* Structured Data: BreadcrumbList (schema.org) — Home → REZA Strength Log */}
      <JsonLd
        data={buildBreadcrumb([
          { name: dictionary.meta.siteName, url: `https://rezahealthandperformance.nl/${locale}` },
          { name: dictionary.nav.strengthLog },
        ])}
      />
      <Section rhythm="tight">
        <Eyebrow>{strengthLog.eyebrow}</Eyebrow>
        <h1 className="mt-3">{strengthLog.title}</h1>
        <p className="text-lead mt-4">{strengthLog.lead}</p>
      </Section>

      <Section rhythm="tight" className="!pt-0">
        {strengthLog.sections.map((section) => (
          <div key={section.title} className="hairline pt-6">
            <h2 className="!text-lg !normal-case !tracking-normal">{section.title}</h2>
            {section.body.map((paragraph) => (
              <p key={paragraph} className="mt-3 max-w-prose text-muted-foreground">
                {paragraph}
              </p>
            ))}
          </div>
        ))}
      </Section>

      {/*
        * Aankondiging van de app (4 september 2026, verzoek van Roberto:
        * "dit wil ik ook voor REZA Health, daar onder het kopje Strength
        * Tracker"). Staat hier onder de uitleg over Strength Log, met de
        * iPhone-vooruitblik op het inlogscherm.
        */}
      <AppLaunchSection t={dictionary.appLaunch} locale={locale} />

      <Section rhythm="tight" className="!pb-0 !pt-0">
        <p className="text-lead">{strengthLog.closing}</p>
        <div className="hairline-fade mt-8" />
        <div className="mt-8 flex flex-col gap-4 sm:flex-row">
          <Button href={`/${locale}/contact`} variant="primary" size="lg">
            {strengthLog.ctaPrimary}
          </Button>
          <Button href={`/${locale}/werkwijze`} variant="secondary" size="lg">
            {strengthLog.ctaSecondary}
          </Button>
        </div>
      </Section>
    </Container>
  );
}

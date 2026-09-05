import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { buildAlternates, buildSocialCard, buildBreadcrumb } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { LaunchBanner } from "@/components/strength-log/LaunchBanner";
import { InteractiveAppShowcase } from "@/components/strength-log/InteractiveAppShowcase";
import { FeatureDeepDive } from "@/components/strength-log/FeatureDeepDive";
import { ScientificRationale } from "@/components/strength-log/ScientificRationale";
import { PilotRegistrationCta } from "@/components/strength-log/PilotRegistrationCta";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const d = getDictionary(locale);
  const title = "Applicatie & Strength Log — REZA Health & Performance";
  const description =
    "De REZA Begeleidingsapp: trainingen registreren, dagelijkse beweging, maaltijdbriefings met fotofunctie en 1-op-1 coachbegeleiding. Geplande lancering: 1 januari 2027.";
  return {
    title,
    description,
    alternates: buildAlternates(locale, "/strength-log"),
    ...buildSocialCard({ locale, path: "/strength-log", title, description, siteName: d.meta.siteName }),
  };
}

/**
 * REZA Strength Log & Begeleidingsapp Showcase (2 september 2026).
 *
 * Beoogde lancering: 1 januari 2027.
 * Presenteert een samenhangende ervaring rond:
 *   1. Trainingen registreren en voortgang bekijken (PRs, sets, RPE, 1RM).
 *   2. Wandelingen en bewegingsgegevens bijhouden (Browser active logging vs native background sync roadmap).
 *   3. Voeding bespreken met een coach.
 *   4. Voedingsfoto met indicatieve schatting van calorieën en macronutriënten.
 *   5. Porties en herkenningsfouten zelf corrigeren.
 *   6. Coach die met passende toestemming kan meekijken en bijsturen.
 *
 * Strikte discipline:
 *   - Duidelijk onderscheid tussen bestaande bètafunctionaliteit en geplande concepten ("Vooruitblik").
 *   - Geen verzonnen reviews, geen niet-functionele App Store knoppen.
 */
export default async function StrengthLog({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const dictionary = getDictionary(locale);

  return (
    <Container width="wide" className="flex flex-1 flex-col py-6 sm:py-12 space-y-10 sm:space-y-16">
      {/* Structured Data: BreadcrumbList (schema.org) */}
      <JsonLd
        data={buildBreadcrumb([
          { name: dictionary.meta.siteName, url: `https://rezahealthandperformance.nl/${locale}` },
          { name: "REZA Begeleidingsapp & Strength Log" },
        ])}
      />

      {/* Top Launch Status Banner */}
      <Reveal>
        <LaunchBanner />
      </Reveal>

      {/* Hero Header */}
      <Section rhythm="tight" className="!pt-0 text-center max-w-3xl mx-auto space-y-3 sm:space-y-4">
        <Reveal>
          <Eyebrow>REZA Begeleidingsapp & Strength Log</Eyebrow>
          <h1 className="mt-3 text-2xl sm:text-4xl lg:text-5xl font-normal tracking-tight text-foreground leading-[1.15] break-words">
            Uw training, beweging en voeding in één rustig ritme.
          </h1>
          <p className="text-lead mt-4 text-sm sm:text-base text-muted-foreground leading-relaxed">
            Geen massamarkt-calorieapp en geen overbodige notificaties. De REZA-applicatie is ontworpen als
            het digitale verlengstuk van 1-op-1 en 1-op-2 coaching — gebouwd op feitelijke trainingsdata,
            eerlijke onzekerheidsmarges en direct contact met uw coach.
          </p>
        </Reveal>
      </Section>

      {/* Interactive Apple-style Phone Showcase */}
      <Section rhythm="tight" className="!pt-0">
        <Reveal>
          <InteractiveAppShowcase />
        </Reveal>
      </Section>

      <div className="hairline-fade" />

      {/* Six Core Pillars Feature Deep Dive */}
      <Section rhythm="tight" className="!pt-0">
        <Reveal>
          <FeatureDeepDive />
        </Reveal>
      </Section>

      <div className="hairline-fade" />

      {/* Scientific Rationale & Medical Boundaries */}
      <Section rhythm="tight" className="!pt-0">
        <Reveal>
          <ScientificRationale />
        </Reveal>
      </Section>

      {/* Conversion & Pilot CTA */}
      <Section rhythm="tight" className="!pb-0 !pt-0">
        <Reveal>
          <PilotRegistrationCta locale={locale} />
        </Reveal>
      </Section>
    </Container>
  );
}

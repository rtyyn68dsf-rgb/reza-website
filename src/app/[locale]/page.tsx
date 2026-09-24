import type { Metadata } from "next";
import { type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { buildAlternates, buildSocialCard, buildBreadcrumb } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { Hero } from "@/components/home/Hero";
import { ForWho } from "@/components/home/ForWho";
import { Pillars } from "@/components/home/Pillars";
import { Science } from "@/components/home/Science";
import { ResearchTeaser } from "@/components/home/ResearchTeaser";
import { Vorm } from "@/components/home/Vorm";
import { Method } from "@/components/home/Method";
import { AchterReza } from "@/components/home/AchterReza";
import { FinalCta } from "@/components/home/FinalCta";
import { AppLaunchBand } from "@/components/app-launch/AppLaunch";
import { Container } from "@/components/ui/Container";
import { PerformanceProfileCard } from "@/components/performance-profile/PerformanceProfileCta";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const d = getDictionary(locale);
  const title = d.home.meta.title;
  const description = d.home.meta.description;
  return {
    title,
    description,
    alternates: buildAlternates(locale, ""),
    ...buildSocialCard({ locale, path: "", title, description, siteName: d.meta.siteName }),
    // BreadcrumbList (Home) via <JsonLd> component — zie onder in de component tree
  };
}

/**
 * Homepage. Sectievolgorde per content-pack/03: Hero → Voor wie → Vijf
 * pijlers → Begeleidingsvorm (1-op-1/1-op-2) → Wetenschap →
 * Evidence-library-teaser → Werkwijze (korte versie) → Achter REZA → CTA.
 */
export default async function Home({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const dictionary = getDictionary(locale);

  return (
    <>
      {/* Structured Data: BreadcrumbList (schema.org) — Home (zijzelf) */}
      <JsonLd
        data={buildBreadcrumb([{ name: dictionary.meta.siteName }])}
      />
      <Hero locale={locale} dictionary={dictionary} />
      {/*
        * Aankondiging van de app-lancering (1 januari 2027) direct onder de
        * hero, zodat de datum in het eerste scherm zichtbaar is; het hele
        * hoofdstuk staat op /strength-log (4 september 2026).
        */}
      <AppLaunchBand t={dictionary.appLaunch} locale={locale} />
      <ForWho dictionary={dictionary} />
      {locale === "nl" ? (
        <section className="pb-8 sm:pb-12">
          <Container width="wide">
            <PerformanceProfileCard placement="for_whom_card" />
          </Container>
        </section>
      ) : null}
      <Pillars locale={locale} dictionary={dictionary} />
      <Vorm dictionary={dictionary} />
      <Science dictionary={dictionary} />
      <ResearchTeaser locale={locale} dictionary={dictionary} />
      <Method locale={locale} dictionary={dictionary} />
      <AchterReza locale={locale} dictionary={dictionary} />
      <FinalCta locale={locale} dictionary={dictionary} />
    </>
  );
}

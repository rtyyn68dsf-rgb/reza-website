import type { Metadata } from "next";
import { type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { buildPageMetadata } from "@/lib/seo";
import { Hero } from "@/components/home/Hero";
import { ForWho } from "@/components/home/ForWho";
import { Pillars } from "@/components/home/Pillars";
import { Onboarding } from "@/components/home/Onboarding";
import { Approach } from "@/components/home/Approach";
import { Science } from "@/components/home/Science";
import { ResearchTeaser } from "@/components/home/ResearchTeaser";
import { Transformations } from "@/components/home/Transformations";
import { Method } from "@/components/home/Method";
import { Family } from "@/components/home/Family";
import { FinalCta } from "@/components/home/FinalCta";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const d = getDictionary(locale);
  return buildPageMetadata(locale, "", {
    title: d.meta.homeTitle,
    description: d.meta.homeDescription,
    siteName: d.meta.siteName,
  });
}

/**
 * Homepage — het vlaggenschip van Fase 4. Bouwvolgorde uit sectie 6 van
 * de Website-update: Hero → Voor wie → Vier pijlers (methodiek) → In drie
 * stappen (onboarding/boeking) → Persoonlijke aanpak → Science-based →
 * Onderzoeks-highlights → Transformaties & resultaten (verschijnt pas
 * zodra er echte, toegestemde resultaten zijn — zie Transformations.tsx)
 * → Werkwijze → Menselijke component (familiethema) → CTA.
 */
export default async function Home({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const dictionary = getDictionary(locale);

  return (
    <>
      <Hero locale={locale} dictionary={dictionary} />
      <ForWho dictionary={dictionary} />
      <Pillars dictionary={dictionary} />
      <Onboarding dictionary={dictionary} locale={locale} />
      <Approach dictionary={dictionary} />
      <Science dictionary={dictionary} />
      <ResearchTeaser locale={locale} dictionary={dictionary} />
      <Transformations dictionary={dictionary} />
      <Method dictionary={dictionary} />
      <Family dictionary={dictionary} />
      <FinalCta locale={locale} dictionary={dictionary} />
    </>
  );
}

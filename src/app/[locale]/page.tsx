import type { Metadata } from "next";
import { type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { buildAlternates, buildSocialCard, buildBreadcrumb } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { Hero } from "@/components/home/Hero";
import { ForWho } from "@/components/home/ForWho";
import { Vorm } from "@/components/home/Vorm";
import { Trial } from "@/components/home/Trial";
import { Kennis } from "@/components/home/Kennis";
import { AchterReza } from "@/components/home/AchterReza";
import { TrialForm } from "@/components/home/TrialForm";
import { AppLaunchBand } from "@/components/app-launch/AppLaunch";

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
 * Homepage, herindeling 6 oktober 2026 (opdracht Roberto): de pagina
 * stuurt op één actie, de gratis proefles. Volgorde: Hero → Voor wie →
 * 1-op-1 / 1-op-2 → Zo verloopt de proefles → Kennisbank → Roberto (kort)
 * → proefles-formulier (#proefles).
 *
 * Wat hier is weggehaald, staat op de subpagina's: de vijf pijlers op
 * /begeleiding, de zes stappen en "Van onderzoek naar uw dinsdagavond" op
 * /werkwijze, de evidence library op /onderzoeken, het volledige verhaal en
 * de vijf waarden op /over-reza.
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
      <ForWho dictionary={dictionary} />
      <Vorm dictionary={dictionary} />
      <Trial dictionary={dictionary} />
      <Kennis locale={locale} dictionary={dictionary} />
      {/* App-lancering (1 januari 2027): smalle balk, hoofdstuk op /strength-log. */}
      <AppLaunchBand t={dictionary.appLaunch} locale={locale} />
      <AchterReza locale={locale} dictionary={dictionary} compact />
      <TrialForm locale={locale} dictionary={dictionary} />
    </>
  );
}

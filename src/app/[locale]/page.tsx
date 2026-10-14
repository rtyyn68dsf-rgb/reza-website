import type { Metadata } from "next";
import { type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { buildAlternates, buildSocialCard, buildBreadcrumb } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { Hero } from "@/components/home/Hero";
import { Recognition } from "@/components/home/Recognition";
import { Coach } from "@/components/home/Coach";
import { FormatChapter, HowItWorks } from "@/components/home/HowItWorks";
import { Evidence } from "@/components/home/Evidence";
import { Further } from "@/components/home/Further";
import { TrialChapter } from "@/components/home/TrialChapter";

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
    // De homepagetitel bevat het merk al; `absolute` voorkomt "… | REZA | REZA Health & Performance".
    title: { absolute: title },
    description,
    alternates: buildAlternates(locale, ""),
    ...buildSocialCard({ locale, path: "", title, description, siteName: d.meta.siteName }),
  };
}

/**
 * Homepage (redesign 14 oktober 2026): acht hoofdstukken, één primaire actie.
 *
 * 1 Hero met het Performance Folio → 2 Herkenning → 3 Wie u begeleidt →
 * 4 Alleen 1-op-1 en 1-op-2 → 5 Vijf pijlers en de werkwijze → 6 Het bewijs
 * (live bibliotheekstand) → 7 Verder in uw eigen tempo (profiel, artikelen,
 * tools) → 8 De proefles.
 *
 * Alle primaire knoppen gaan naar /{locale}/contact; daar staat het enige
 * formulier. Verdieping staat op de binnenpagina's; zie
 * CONTENT_MIGRATION_LEDGER.md voor waar elk onderdeel van de vorige versie
 * terechtkwam.
 */
export default async function Home({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const dictionary = getDictionary(locale);

  return (
    <>
      <JsonLd data={buildBreadcrumb([{ name: dictionary.meta.siteName }])} />
      <Hero locale={locale} dictionary={dictionary} />
      <Recognition dictionary={dictionary} />
      <Coach locale={locale} dictionary={dictionary} />
      <FormatChapter dictionary={dictionary} />
      <HowItWorks locale={locale} dictionary={dictionary} />
      <Evidence locale={locale} dictionary={dictionary} />
      <Further locale={locale} dictionary={dictionary} />
      <TrialChapter locale={locale} dictionary={dictionary} />
    </>
  );
}

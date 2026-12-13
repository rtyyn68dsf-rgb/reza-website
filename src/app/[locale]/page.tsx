import type { Metadata } from "next";
import { type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { buildAlternates, buildSocialCard, buildWebSiteJsonLd, stripBrandSuffix } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { Hero } from "@/components/home/Hero";
import { LatestArticles } from "@/components/home/LatestArticles";
import { Evidence } from "@/components/home/Evidence";
import { Groups } from "@/components/home/Groups";
import { Ahead } from "@/components/home/Ahead";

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
    // De deelkaart krijgt de titel zonder " | REZA": het merk staat al in og:site_name.
    ...buildSocialCard({ locale, path: "", title: stripBrandSuffix(title, d.meta.siteName), description, siteName: d.meta.siteName }),
  };
}

/**
 * Homepage (koerswijziging 11 november 2026): informeren, inspireren,
 * doorverwijzen. Geen dienst meer om te verkopen.
 *
 * 1 Hero met "Stand van REZA" → 2 Nieuwste artikelen (de funnel vanaf
 * Instagram) → 3 De onderzoeksbibliotheek (live stand) → 4 Wat eraan komt:
 * Strength Tracker (zomer 2027) en in het verschiet (2028) → 5 Samen sporten:
 * groepslessen en 1-op-1 training. De Performance Profile staat sinds
 * 26-11-2026 als derde ingang in de hero (EntryRoutes), niet meer onderaan.
 *
 * De gouden knop gaat naar de artikelen. Waar de vorige versie (1-op-1,
 * proefles) terechtkwam: CONTENT_MIGRATION_LEDGER.md.
 */
export default async function Home({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const dictionary = getDictionary(locale);

  return (
    <>
      <JsonLd data={buildWebSiteJsonLd(locale)} />
      <Hero locale={locale} dictionary={dictionary} />
      <LatestArticles locale={locale} dictionary={dictionary} />
      <Evidence locale={locale} dictionary={dictionary} />
      <Ahead locale={locale} dictionary={dictionary} />
      <Groups locale={locale} dictionary={dictionary} />
    </>
  );
}

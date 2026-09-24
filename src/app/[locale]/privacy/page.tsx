import type { Metadata } from "next";
import { type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { buildAlternates, buildSocialCard, buildBreadcrumb } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { JuridischDocument } from "@/components/legal/JuridischDocument";
import { privacy } from "@/data/juridisch/privacy";

const LABELS = {
  nl: { inhoud: "Inhoud", versie: "Versie", bijgewerkt: "laatst bijgewerkt op" },
  en: { inhoud: "Contents", versie: "Version", bijgewerkt: "last updated on" },
} as const;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const d = getDictionary(locale);
  const doc = privacy[locale === "en" ? "en" : "nl"];
  const title = doc.titel;
  const description = doc.inleiding[0];
  return {
    title,
    description,
    alternates: buildAlternates(locale, "/privacy"),
    ...buildSocialCard({ locale, path: "/privacy", title, description, siteName: d.meta.siteName }),
  };
}

/** Privacyverklaring 2.0 (24-09-2026); inhoud in src/data/juridisch/privacy.ts. */
export default async function Privacy({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const dictionary = getDictionary(locale);
  const taal = locale === "en" ? "en" : "nl";
  const doc = privacy[taal];
  return (
    <>
      <JsonLd
        data={buildBreadcrumb([
          { name: dictionary.meta.siteName, url: `https://rezahealthandperformance.nl/${locale}` },
          { name: doc.titel },
        ])}
      />
      <JuridischDocument doc={doc} labels={LABELS[taal]} />
    </>
  );
}

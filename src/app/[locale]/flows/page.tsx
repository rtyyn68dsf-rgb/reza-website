import type { Metadata } from "next";
import { type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { buildAlternates } from "@/lib/seo";
import { FlowsPortal } from "@/components/flows/FlowsPortal";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildBreadcrumb } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const title = "REZA AI Solutions — ClientFlow & ServiceFlow Demo";
  const description =
    "Interactieve testomgeving voor ClientFlow (intake, toestemming & kennismaking) en ServiceFlow (serviceaanvragen & conceptwerkbonnen).";
  return {
    title,
    description,
    alternates: buildAlternates(locale, "/flows"),
  };
}

export default async function FlowsPage({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}) {
  const { locale } = await params;
  const dictionary = getDictionary(locale);

  return (
    <>
      <JsonLd
        data={buildBreadcrumb([
          { name: dictionary.meta.siteName, url: `https://rezahealthandperformance.nl/${locale}` },
          { name: "Solutions Flows", url: `https://rezahealthandperformance.nl/${locale}/flows` },
        ])}
      />
      <FlowsPortal locale={locale} />
    </>
  );
}

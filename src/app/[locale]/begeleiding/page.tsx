import type { Metadata } from "next";
import { PageStub } from "@/components/PageStub";
import { type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const d = getDictionary(locale);
  return { title: d.nav.begeleiding, description: d.home.pillars.lead };
}

export default async function Begeleiding({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const dictionary = getDictionary(locale);
  return (
    <PageStub
      label={dictionary.nav.begeleiding}
      titel={dictionary.nav.begeleiding}
      locale={locale}
      dictionary={dictionary}
    />
  );
}

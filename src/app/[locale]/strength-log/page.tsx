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
  return { title: d.nav.strengthLog };
}

export default async function StrengthLog({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const dictionary = getDictionary(locale);
  return (
    <PageStub
      label={dictionary.nav.strengthLog}
      titel={dictionary.nav.strengthLog}
      locale={locale}
      dictionary={dictionary}
    />
  );
}

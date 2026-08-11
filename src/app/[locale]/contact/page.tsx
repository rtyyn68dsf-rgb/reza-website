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
  return { title: d.nav.contact, description: d.home.cta.lead };
}

export default async function Contact({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const dictionary = getDictionary(locale);
  return (
    <PageStub label={dictionary.nav.contact} titel={dictionary.nav.contact} locale={locale} dictionary={dictionary} />
  );
}

import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { buildAlternates, buildSocialCard, buildBreadcrumb } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { MinimalAppIntro } from "@/components/strength-log/MinimalAppIntro";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const d = getDictionary(locale);
  const title = "Applicatie — REZA Health & Performance";
  const description =
    "Coming soon · 1 januari 2027. De REZA Begeleidingsapp brengt uw kracht, dagelijkse beweging en herstelscore samen in één rustige ervaring.";
  return {
    title,
    description,
    alternates: buildAlternates(locale, "/app"),
    ...buildSocialCard({ locale, path: "/app", title, description, siteName: d.meta.siteName }),
  };
}

export default async function AppIntroPage({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const dictionary = getDictionary(locale);

  return (
    <Container width="wide" className="flex flex-1 flex-col">
      <JsonLd
        data={buildBreadcrumb([
          { name: dictionary.meta.siteName, url: `https://rezahealthandperformance.nl/${locale}` },
          { name: "REZA Begeleidingsapp" },
        ])}
      />
      <Reveal>
        <MinimalAppIntro locale={locale} />
      </Reveal>
    </Container>
  );
}

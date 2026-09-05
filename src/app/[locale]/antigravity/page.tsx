import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { buildAlternates, buildSocialCard, buildBreadcrumb } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const d = getDictionary(locale);
  const title =
    locale === "nl"
      ? "Antigravity · Coming soon · REZA Health & Performance"
      : "Antigravity · Coming soon · REZA Health & Performance";
  const description =
    locale === "nl"
      ? "Antigravity is een nieuw onderdeel van REZA Health & Performance. Beschikbaar vanaf 1 januari 2027."
      : "Antigravity is a new part of REZA Health & Performance. Available from 1 January 2027.";
  return {
    title,
    description,
    alternates: buildAlternates(locale, "/antigravity"),
    robots: { index: false, follow: true },
    ...buildSocialCard({ locale, path: "/antigravity", title, description, siteName: d.meta.siteName }),
  };
}

/**
 * Antigravity — Coming soon. Beschikbaar vanaf 1 januari 2027.
 * Deze pagina is een tijdelijke aankondiging; verdere inhoud volgt
 * zodra het onderdeel gelanceerd wordt.
 */
export default async function Antigravity({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const dictionary = getDictionary(locale);

  const isNl = locale === "nl";

  return (
    <Container width="article" className="flex flex-1 flex-col">
      <JsonLd
        data={buildBreadcrumb([
          { name: dictionary.meta.siteName, url: `https://rezahealthandperformance.nl/${locale}` },
          { name: "Antigravity" },
        ])}
      />
      <Section rhythm="tight">
        <Eyebrow>{isNl ? "Coming soon" : "Coming soon"}</Eyebrow>
        <h1 className="mt-3">Antigravity</h1>
        <p className="text-lead mt-4 max-w-prose">
          {isNl
            ? "Antigravity is een nieuw onderdeel van REZA Health & Performance. Wij werken aan dit onderdeel en openen het op 1 januari 2027."
            : "Antigravity is a new part of REZA Health & Performance. We are working on it and will open on 1 January 2027."}
        </p>

        <div className="hairline mt-10 pt-8">
          <p className="text-[0.9375rem] text-muted-foreground">
            {isNl
              ? "In de tussentijd kunt u terecht bij REZA Health & Performance voor persoonlijke begeleiding in kracht, gezondheid en herstel."
              : "In the meantime, REZA Health & Performance is available for personal coaching in strength, health and recovery."}
          </p>
        </div>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row">
          <Button href={`/${locale}/contact`} variant="primary" size="lg">
            {isNl ? "Plan een kennismaking" : "Book an introduction"}
          </Button>
          <Button href={`/${locale}`} variant="ghost" size="lg">
            {isNl ? "Terug naar de homepage" : "Back to homepage"}
          </Button>
        </div>
      </Section>

      <Section rhythm="tight" className="!pt-0">
        <p className="text-[0.8125rem] text-subtle-foreground">
          {isNl
            ? "Openingsdatum: 1 januari 2027."
            : "Opening date: 1 January 2027."}
        </p>
      </Section>
    </Container>
  );
}

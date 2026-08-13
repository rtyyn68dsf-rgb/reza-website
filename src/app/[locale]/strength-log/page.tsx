import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Section } from "@/components/ui/Section";
import { type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { buildPageMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const d = getDictionary(locale);
  return buildPageMetadata(locale, "/strength-log", {
    title: d.nav.strengthLog,
    description: d.strengthLog.lead,
    siteName: d.meta.siteName,
  });
}

/**
 * REZA Strength Log (sitemap-item 5) — verwijzing naar de app, geen
 * ingebouwde appfunctionaliteit op de website (bevestigd, Notulen 10
 * augustus 2026). Content: Notion "✍️ REZA — Websiteteksten aanmaken
 * (Concepten, 11 augustus 2026)". Die bron laat de status van de app
 * (live, besloten test, of nog in ontwikkeling) bewust open — niet
 * verzonnen, dus hier ook niet als claim op de pagina gezet.
 */
export default async function StrengthLog({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const dictionary = getDictionary(locale);
  const { strengthLog } = dictionary;

  return (
    <Container width="article" className="flex min-h-[70vh] flex-1 flex-col justify-center">
      <Section rhythm="tight" className="!pb-0">
        <Eyebrow>{strengthLog.eyebrow}</Eyebrow>
        <h1 className="mt-3">{strengthLog.title}</h1>
        <p className="text-lead mt-4">{strengthLog.lead}</p>
        <p className="mt-4 text-muted-foreground">{strengthLog.body}</p>
        <div className="hairline-fade mt-8" />
        <div className="mt-8">
          <Button href={`/${locale}/contact`} variant="primary" size="lg">
            {strengthLog.cta}
          </Button>
        </div>
      </Section>
    </Container>
  );
}

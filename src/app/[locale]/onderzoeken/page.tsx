import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { buildAlternates } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const d = getDictionary(locale);
  return {
    title: d.nav.onderzoeken,
    description: d.onderzoeken.intro.body,
    alternates: buildAlternates(locale, "/onderzoeken"),
  };
}

/**
 * Onderzoeken (sitemap-item 6, sectie 5 van de Website-update). De
 * openingstekst en de eerste vier studies komen uitsluitend uit de REZA
 * Science-Based Kennisbibliotheek, via Notion "✍️ REZA — Websiteteksten
 * aanmaken (Concepten, 11 augustus 2026)".
 *
 * Uitbreiding (13 augustus 2026, klantverzoek: lijst moet 30-50 items
 * tellen): de Notion-bibliotheek zelf telt op dat moment 29 onderwerpen,
 * dus de resterende studies zijn niet uit die bron te putten. In plaats
 * van onderwerpen te verzinnen is elke toegevoegde studie zelfstandig
 * opgezocht in de peer-reviewed literatuur (PubMed) en het exacte PMID
 * geverifieerd voordat hij hier terechtkwam — zie `source.url` per item.
 * Geen enkele claim is verzonnen; twijfelachtige of onbevestigde PMID's
 * zijn bewust weggelaten in plaats van geraden. `rating` volgt dezelfde
 * REZA Evidence Rating-schaal (zie `onderzoeken.ratings`) en is per
 * studie op basis van studieopzet/bewijskracht toegekend, niet gekopieerd
 * uit de bron.
 */
export default async function Onderzoeken({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const dictionary = getDictionary(locale);
  const { onderzoeken } = dictionary;

  return (
    <>
      <Section rhythm="tight">
        <Container width="article">
          <Eyebrow>{onderzoeken.eyebrow}</Eyebrow>
          <h1 className="mt-3">{onderzoeken.title}</h1>
          <h2 className="mt-8 !text-2xl">{onderzoeken.intro.title}</h2>
          <p className="text-lead mt-4">{onderzoeken.intro.body}</p>
        </Container>
      </Section>

      <Section rhythm="tight" className="!pt-0">
        <Container width="article">
          <h3 className="!text-base">{onderzoeken.method.title}</h3>
          <p className="mt-4 text-muted-foreground">{onderzoeken.method.body}</p>

          <div className="hairline-fade mt-10" />

          <h3 className="mt-10 !text-base">{onderzoeken.ratingTitle}</h3>
          <dl className="mt-6 grid gap-5 sm:grid-cols-2">
            {onderzoeken.ratings.map((rating) => (
              <div key={rating.grade} className="flex gap-4">
                <dt className="text-gold font-display shrink-0 !text-3xl leading-none">{rating.grade}</dt>
                <dd>
                  <p className="font-medium text-foreground">{rating.label}</p>
                  {rating.description ? <p className="mt-1 text-muted-foreground">{rating.description}</p> : null}
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </Section>

      <Section rhythm="tight" className="!pt-0">
        <Container width="wide">
          <h3 className="!text-base">{onderzoeken.studiesTitle}</h3>
          <div className="mt-8 grid gap-6 sm:grid-cols-2">
            {onderzoeken.studies.map((study, i) => (
              <Reveal key={study.topic} delayMs={i * 50}>
                <a
                  href={study.source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="focus-visible:ring-gold focus-visible:ring-offset-background block h-full rounded-[var(--radius-surface)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
                  aria-label={`${study.topic}. ${onderzoeken.studyLinkLabel}: ${study.source.label} (opent in nieuw tabblad)`}
                >
                  <Card interactive className="h-full">
                    <div className="flex items-start justify-between gap-4">
                      <h4>{study.topic}</h4>
                      <span className="text-eyebrow border-gold-border shrink-0 rounded-[2px] border px-2 py-1 !text-[0.6875rem]">
                        {study.rating}
                      </span>
                    </div>
                    <p className="mt-3 font-medium text-foreground">{study.conclusion}</p>
                    <p className="mt-2 text-muted-foreground">{study.body}</p>
                    <p className="text-gold mt-5 flex items-center gap-1.5 text-sm font-medium">
                      {onderzoeken.studyLinkLabel}
                      <svg
                        aria-hidden="true"
                        viewBox="0 0 16 16"
                        className="h-3 w-3 shrink-0"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M6.5 3.5H12.5V9.5" />
                        <path d="M12.5 3.5L3.5 12.5" />
                      </svg>
                    </p>
                  </Card>
                </a>
              </Reveal>
            ))}
          </div>
          <p className="mt-8 max-w-2xl text-muted-foreground">{onderzoeken.closing}</p>
        </Container>
      </Section>

      <Section rhythm="tight" className="!pt-0">
        <Container width="article" className="flex flex-col justify-center gap-4 text-center sm:flex-row">
          <Button href={`/${locale}/contact`} variant="primary" size="lg">
            {onderzoeken.ctaPrimary}
          </Button>
          <Button href={`/${locale}/werkwijze`} variant="secondary" size="lg">
            {onderzoeken.ctaSecondary}
          </Button>
        </Container>
      </Section>
    </>
  );
}

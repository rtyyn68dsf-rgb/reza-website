import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Section } from "@/components/ui/Section";
import { ResearchLibrary } from "@/components/research/ResearchLibrary";
import { studies } from "@/data/studies";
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
    description: d.onderzoeken.heroIntro[0],
    alternates: buildAlternates(locale, "/onderzoeken"),
  };
}

/**
 * Onderzoeken / evidence library (sitemap-item 6). Content: content-pack/05
 * + content-pack/06 (audit 12-08-2026), uitgebreid op 13-08-2026 met 100
 * publicaties uit een aparte evidence-library-export (zie studies100.ts),
 * op 15-08-2026 teruggebracht tot 153 na verwijdering van 7 dubbele
 * publicaties (zie studies.ts en UPDATE-LOG.md voor de bevinding).
 * Data-driven: alle studies staan in src/data/studies.ts, hier alleen
 * gerenderd via <ResearchLibrary> (clientside pijlerfilter) en
 * <ResearchCard>, die elk doorlinkt naar een eigen detailpagina op
 * /onderzoeken/[slug]. Voorheen toonde deze pagina tien hardcoded studies
 * zonder filter of detailpagina (zie git-historie); dat was bewust
 * aangemerkt als vervolgwerk (content-pack/07, sectie F1, punt 4 en 8) en
 * is met de 12-08-wijziging voltooid.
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
          {onderzoeken.heroIntro.map((paragraph) => (
            <p key={paragraph} className="text-lead mt-4">
              {paragraph}
            </p>
          ))}
        </Container>
      </Section>

      <Section rhythm="tight" className="!pt-0">
        <Container width="article">
          <h2 className="!text-base">{onderzoeken.method.title}</h2>
          {onderzoeken.method.body.map((paragraph) => (
            <p key={paragraph} className="mt-4 text-muted-foreground">
              {paragraph}
            </p>
          ))}

          <div className="hairline-fade mt-10" />

          <h2 className="mt-10 !text-base">{onderzoeken.ratingTitle}</h2>
          <dl className="mt-6 grid gap-5 sm:grid-cols-2">
            {onderzoeken.ratings.map((rating) => (
              <div key={rating.grade} className="flex gap-4">
                <dt className="text-gold font-display shrink-0 !text-3xl leading-none">{rating.grade}</dt>
                <dd>
                  <p className="font-medium text-foreground">{rating.label}</p>
                  <p className="mt-1 text-muted-foreground">{rating.description}</p>
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </Section>

      <Section rhythm="tight" className="!pt-0">
        <Container width="wide">
          <h2 className="!text-base">{onderzoeken.library.title}</h2>
          <p className="mt-4 max-w-2xl text-muted-foreground">{onderzoeken.library.lead}</p>

          <div className="mt-8">
            <ResearchLibrary studies={studies} locale={locale} onderzoeken={onderzoeken} />
          </div>

          <p className="mt-8 max-w-2xl text-muted-foreground">{onderzoeken.closing}</p>
        </Container>
      </Section>

      <Section rhythm="tight" className="!pt-0">
        <Container width="article" className="flex flex-col justify-center gap-4 text-center sm:flex-row">
          <Button href={`/${locale}/begeleiding`} variant="primary" size="lg">
            {onderzoeken.ctaPrimary}
          </Button>
          <Button href={`/${locale}/contact`} variant="secondary" size="lg">
            {onderzoeken.ctaSecondary}
          </Button>
        </Container>
      </Section>
    </>
  );
}

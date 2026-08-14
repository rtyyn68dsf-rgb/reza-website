import type { Metadata } from "next";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { ContactForm } from "@/components/contact/ContactForm";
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
    title: d.contact.meta.title,
    description: d.contact.meta.description,
    alternates: buildAlternates(locale, "/contact"),
  };
}

/**
 * Contact / kennismaking (sitemap-item 7, Notulen 10 augustus 2026).
 * Eerste van de zes overige sitemap-pagina's die van PageStub naar
 * echte inhoud gaat (Fase 5), en tegelijk het contactformulier zelf
 * (Fase 7: server-side validatie + koppeling aan een apart
 * REZA-e-mailaccount — zie ContactForm + app/[locale]/contact/actions.ts
 * + lib/mailer.ts voor de volledige flow en de bewuste "wacht op
 * Zoho"-tussenstand).
 */
export default async function Contact({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const dictionary = getDictionary(locale);
  const { contact } = dictionary;

  return (
    <>
      <Section>
        <Container width="wide" className="grid gap-12 lg:grid-cols-[1.05fr_1fr] lg:items-start">
          <div>
            <Eyebrow>{contact.hero.eyebrow}</Eyebrow>
            <h1 className="mt-3 max-w-xl">{contact.hero.title}</h1>
            <p className="text-lead mt-4 max-w-lg">{contact.hero.lead}</p>

            {/*
             * Locatie direct op de contactpagina (klantreview 14-08-2026,
             * punt P0-1) — niet alleen in de footer.
             */}
            <div className="mt-8">
              <h2 className="!text-base">{contact.locationTitle}</h2>
              <p className="mt-2 max-w-lg text-muted-foreground">{contact.locationBody}</p>
            </div>

            <div className="hairline-fade mt-10" />

            <Reveal className="mt-10">
              {/*
               * h2, niet h3: op deze pagina staat inmiddels ook de
               * "Waar"-kop hierboven als h2, dus dit blijft consistent
               * (h1 → h2 → h2), geen WCAG 2.4.6-riskante heading-skip.
               */}
              <h2 className="!text-base">{contact.reassurance.title}</h2>
              <ul className="mt-5 grid gap-5">
                {contact.reassurance.points.map((point) => (
                  <li key={point.title}>
                    <p className="font-medium text-foreground">{point.title}</p>
                    <p className="mt-1 text-muted-foreground">{point.description}</p>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <Reveal delayMs={60}>
            <Card className="relative overflow-hidden">
              <ContactForm locale={locale} dictionary={dictionary} />
            </Card>
          </Reveal>
        </Container>
      </Section>

      {/*
       * Concrete klantreis (Masterdocument V2 §7 "Intake & klantreis",
       * klantreview 14-08-2026 punt P0 "Klantreis en afspraakflow
       * bouwen"). Eigen sectie, volle breedte: dit is een genummerde
       * route, geen geruststelling — vandaar apart van `reassurance`
       * hierboven.
       */}
      <Section rhythm="tight" className="!pt-0">
        <Container width="wide">
          <h2 className="!text-2xl">{contact.journey.title}</h2>
          <ol className="mt-8 grid list-none gap-x-8 gap-y-6 pl-0 sm:grid-cols-2 lg:grid-cols-3">
            {contact.journey.steps.map((step, i) => (
              <Reveal key={step.title} delayMs={i * 40}>
                <li className="hairline pt-5">
                  <span className="text-gold text-eyebrow !text-[0.7rem]">{String(i + 1).padStart(2, "0")}</span>
                  <p className="mt-2 font-medium text-foreground">{step.title}</p>
                  <p className="mt-1 text-muted-foreground">{step.description}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </Container>
      </Section>
    </>
  );
}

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
    title: d.nav.contact,
    description: d.contact.hero.lead,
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
    <Section>
      <Container width="wide" className="grid gap-12 lg:grid-cols-[1.05fr_1fr] lg:items-start">
        <div>
          <Eyebrow>{contact.hero.eyebrow}</Eyebrow>
          <h1 className="mt-3 max-w-xl">{contact.hero.title}</h1>
          <p className="text-lead mt-4 max-w-lg">{contact.hero.lead}</p>

          <div className="hairline-fade mt-10" />

          <Reveal className="mt-10">
            {/*
             * h2, niet h3: dit is de enige subkop op de pagina (h1 →
             * h2), dus h3 zou hier een WCAG 2.4.6-riskante
             * heading-level-skip zijn. Visuele grootte blijft gelijk
             * via de className.
             */}
            <h2 className="!text-base">{contact.reassurance.title}</h2>
            {/*
             * Genummerd patroon (01/02/03), zelfde als Method/Werkwijze/
             * Science i.p.v. de eerdere losse bullet-lijst — merk-
             * consistentie tussen pagina's (visuele-upgrade-ronde 2,
             * 15-08-2026). Geen visuele wijziging aan de tekst zelf.
             */}
            <ol className="mt-5 grid list-none gap-5 pl-0">
              {contact.reassurance.points.map((point, i) => (
                <li key={point.title} className="flex gap-4">
                  <span className="text-gold text-eyebrow shrink-0 !text-[0.7rem]">{String(i + 1).padStart(2, "0")}</span>
                  <span>
                    <p className="font-medium text-foreground">{point.title}</p>
                    <p className="mt-1 text-muted-foreground">{point.description}</p>
                  </span>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>

        <Reveal delayMs={60}>
          <Card className="relative overflow-hidden">
            <ContactForm locale={locale} dictionary={dictionary} />
          </Card>
        </Reveal>
      </Container>
    </Section>
  );
}

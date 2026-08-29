import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { buildAlternates, buildSocialCard, buildBreadcrumb } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { company, companyAddressLine } from "@/data/company";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: Locale }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const d = getDictionary(locale);
  const title = d.nav.privacy;
  const description = d.privacy.lead;
  return {
    title,
    description,
    alternates: buildAlternates(locale, "/privacy"),
    ...buildSocialCard({ locale, path: "/privacy", title, description, siteName: d.meta.siteName }),
  };
}

/**
 * Privacyverklaring (aangemaakt 29-08-2026). De route /[locale]/privacy was
 * een lege map en STATUS.md beweerde 'Gereed' — dat is rechtgezet met echte
 * inhoud die de code volgt (fail-closed contactformulier, geen tracking).
 * De ondernemingsidentiteit komt uit de centrale config src/data/company.ts
 * (KvK 42121379, Databankenweg 26, Amersfoort — bewust geen postcode).
 */
export default async function Privacy({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const dictionary = getDictionary(locale);
  const { privacy } = dictionary;

  const controller = `${privacy.verantwoordelijkePrefix} ${company.name}, ${companyAddressLine}, ${privacy.verantwoordelijkeKvkPrefix} ${company.kvk}.`;

  const sections = [
    { title: privacy.verantwoordelijkeTitle, body: controller },
    { title: privacy.formTitle, body: privacy.formBody },
    { title: privacy.noTrackingTitle, body: privacy.noTrackingBody },
    { title: privacy.hostingTitle, body: privacy.hostingBody },
    { title: privacy.rechtenTitle, body: privacy.rechtenBody },
  ];

  return (
    <>
      <JsonLd
        data={buildBreadcrumb([
          { name: dictionary.meta.siteName, url: `https://rezahealthandperformance.nl/${locale}` },
          { name: dictionary.nav.privacy },
        ])}
      />
      <Section rhythm="tight">
        <Container width="article">
          <Eyebrow>{privacy.eyebrow}</Eyebrow>
          <h1 className="mt-3">{privacy.title}</h1>
          <p className="text-lead mt-4">{privacy.lead}</p>
        </Container>
      </Section>

      <Section rhythm="tight" className="!pt-0">
        <Container width="article">
          <h2 className="sr-only">{privacy.sectionsTitle}</h2>
          <ul className="space-y-8">
            {sections.map((section, i) => (
              <Reveal key={section.title} delayMs={i * 40}>
                <li className="hairline pt-6 first:border-t-0 first:pt-0">
                  <h3 className="!text-xl !normal-case !tracking-normal">{section.title}</h3>
                  <p className="mt-3 text-muted-foreground">{section.body}</p>
                </li>
              </Reveal>
            ))}
          </ul>
          <p className="mt-10 text-xs text-subtle-foreground">{privacy.updatedLabel}</p>
        </Container>
      </Section>
    </>
  );
}
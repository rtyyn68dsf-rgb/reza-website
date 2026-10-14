import type { Metadata } from "next";
import { type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { buildBreadcrumb, buildPageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { ContactForm } from "@/components/contact/ContactForm";
import { Folio, FolioRows } from "@/components/ui/Folio";

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }): Promise<Metadata> {
  const { locale } = await params;
  const d = getDictionary(locale);
  return buildPageMetadata({ locale, path: "/contact", title: d.contact.meta.title, description: d.contact.meta.description, siteName: d.meta.siteName });
}

/**
 * Contact — de canonieke bestemming van elke "Plan uw gratis proefles"-knop
 * (redesign 14-10-2026). Het formulier staat vooraan; ernaast (desktop) of
 * eronder (mobiel) wat u kunt verwachten en de vaste feiten van de proefles.
 * Duidelijk dat het een aanvraag is: Roberto stemt het moment persoonlijk af.
 *
 * `?bron=performance-profile` (alleen NL) toont een korte bedankregel;
 * `?voorkeur=one|two` kiest alvast 1-op-1 of 1-op-2.
 */
export default async function Contact({
  params,
  searchParams,
}: {
  params: Promise<{ locale: Locale }>;
  searchParams: Promise<{ bron?: string | string[]; voorkeur?: string | string[] }>;
}) {
  const { locale } = await params;
  const query = await searchParams;
  const vanProfiel = locale === "nl" && query.bron === "performance-profile";
  const voorkeur = query.voorkeur === "one" ? "pt1op1" : query.voorkeur === "two" ? "pt1op2" : undefined;
  const dictionary = getDictionary(locale);
  const { contact } = dictionary;
  const { trial } = dictionary.home;

  return (
    <>
      <JsonLd
        data={buildBreadcrumb([
          { name: dictionary.meta.siteName, url: `https://rezahealthandperformance.nl/${locale}` },
          { name: dictionary.nav.contact },
        ])}
      />
      <div className="page-wrap pb-[var(--chapter-y)] pt-10 sm:pt-14 lg:pt-16">
        <header className="max-w-[44rem]">
          <p className="label">{contact.hero.eyebrow}</p>
          <h1 className="mt-3">{contact.hero.title}</h1>
          <p className="mt-5 text-lead text-fg-muted">{contact.hero.lead}</p>
          <p className="mt-3 text-small text-fg-subtle">{contact.hero.requestNote}</p>
          {vanProfiel ? <p className="mt-6 border-l-2 border-gold pl-5 text-fg">{contact.profileNotice}</p> : null}
        </header>

        <div className="mt-10 grid gap-12 lg:mt-14 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:gap-16">
          <section aria-label={contact.hero.title} className="rounded-[var(--radius-sheet)] bg-sheet p-5 sm:p-8 lg:p-10">
            <ContactForm locale={locale} dictionary={{ contact: { form: contact.form } }} variant="trial" defaultInterest={vanProfiel ? voorkeur : undefined} />
          </section>

          <aside aria-labelledby="verwachting" className="grid content-start gap-10 lg:sticky lg:top-24 lg:self-start">
            <div>
              <h2 id="verwachting" className="text-h3">
                {contact.reassurance.title}
              </h2>
              <ul className="mt-4 border-t border-rule">
                {contact.reassurance.points.map((point) => (
                  <li key={point.title} className="border-b border-rule py-4">
                    <p className="font-semibold text-fg">{point.title}</p>
                    <p className="mt-1 text-small text-fg-muted">{point.description}</p>
                  </li>
                ))}
              </ul>
            </div>
            <Folio title={contact.factsTitle} status="fact" statusLabel={trial.factsStatus} labelledBy="proefles-kort">
              <FolioRows rows={trial.facts.map((fact) => ({ label: fact.label, value: fact.value }))} />
            </Folio>
            <p className="text-small text-fg-muted">
              {contact.emailLabel}{" "}
              <a href={`mailto:${contact.email}`} className="link inline-flex min-h-11 items-center [overflow-wrap:anywhere]">
                {contact.email}
              </a>
            </p>
          </aside>
        </div>
      </div>
    </>
  );
}

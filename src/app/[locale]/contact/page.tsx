import type { Metadata } from "next";
import { type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { buildBreadcrumb, buildPageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/seo/JsonLd";
import { Button } from "@/components/ui/Button";
import { partnerUrl } from "@/data/partners";
import { noBreak } from "@/lib/no-break";

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }): Promise<Metadata> {
  const { locale } = await params;
  const d = getDictionary(locale);
  return buildPageMetadata({ locale, path: "/contact", title: d.contact.meta.title, description: d.contact.meta.description, siteName: d.meta.siteName });
}

/**
 * Contact (11-11-2026): geen formulier meer. Algemene vragen per e-mail;
 * wie wil sporten onder begeleiding, kiest tussen de groepslessen (Open Air)
 * en persoonlijke begeleiding bij REZA Fit.
 *
 * `?bron=performance-profile` (alleen NL) blijft werken: de uitslag van het
 * Performance Profile linkt hierheen. De bezoeker krijgt een bedankregel en
 * dezelfde twee routes, zodat de uitslag een vervolg heeft.
 */
export default async function Contact({
  params,
  searchParams,
}: {
  params: Promise<{ locale: Locale }>;
  searchParams: Promise<{ bron?: string | string[] }>;
}) {
  const { locale } = await params;
  const query = await searchParams;
  const vanProfiel = locale === "nl" && query.bron === "performance-profile";
  const dictionary = getDictionary(locale);
  const { contact } = dictionary;
  const { routes } = contact;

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
          {vanProfiel ? <p className="mt-6 border-l-2 border-gold pl-5 text-fg">{contact.profileNotice}</p> : null}
          <p className="mt-5 text-lead text-fg-muted">{contact.hero.lead}</p>
          <dl className="mt-8 border-t border-rule pt-5">
            <dt className="label">{contact.emailLabel}</dt>
            <dd className="mt-1">
              <a href={`mailto:${contact.email}`} className="link inline-flex min-h-11 items-center text-h4 [overflow-wrap:anywhere]">
                {contact.email}
              </a>
            </dd>
          </dl>
        </header>

        <section aria-labelledby="sporten" className="mt-14 border-t border-rule pt-10 lg:mt-20">
          <h2 id="sporten" className="text-h3">
            {routes.title}
          </h2>
          <p className="mt-3 max-w-[44rem] text-fg-muted">{contact.hero.note}</p>
          <ul className="mt-8 grid gap-6 md:grid-cols-2">
            <li className="rounded-[var(--radius-sheet)] bg-sheet p-6 sm:p-8">
              <p className="font-display text-h4 text-fg">{routes.groups.title}</p>
              <p className="mt-2 text-small text-fg-muted">{routes.groups.description}</p>
              <Button href={`/${locale}/groepslessen`} variant="secondary" className="mt-6">
                {routes.groups.linkLabel}
              </Button>
            </li>
            <li className="rounded-[var(--radius-sheet)] bg-sheet p-6 sm:p-8">
              <p className="font-display text-h4 text-fg">{noBreak(routes.personal.title)}</p>
              <p className="mt-2 text-small text-fg-muted">{routes.personal.description}</p>
              <Button
                href={partnerUrl("rezaFit", vanProfiel ? "contact_profiel" : "contact")}
                variant="secondary"
                className="mt-6"
                data-cta="secondary"
                data-cta-surface="contact"
              >
                {routes.personal.linkLabel}
                <span className="sr-only"> ({dictionary.a11y.externalLink})</span>
              </Button>
            </li>
          </ul>
        </section>
      </div>
    </>
  );
}

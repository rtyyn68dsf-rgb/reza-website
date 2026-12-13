import type { Metadata } from "next";
import { type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { buildBreadcrumbJsonLd, buildContactPageJsonLd, buildPageMetadata, stripBrandSuffix } from "@/lib/seo";
import { company, companyAddressLine } from "@/data/company";
import { renderWithLinks } from "@/components/blog/ArticleText";
import { JsonLd } from "@/components/seo/JsonLd";
import { Button } from "@/components/ui/Button";
import { noBreak } from "@/lib/no-break";

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }): Promise<Metadata> {
  const { locale } = await params;
  const d = getDictionary(locale);
  return buildPageMetadata({ locale, path: "/contact", title: d.contact.meta.title, description: d.contact.meta.description, siteName: d.meta.siteName });
}

/** Woordgroepen in de inleiding die naar hun pagina linken (13-12-2026); de zin zelf staat in het woordenboek. */
const leadLinks = {
  nl: [
    { phrase: "een blog", path: "/blog" },
    { phrase: "de bibliotheek", path: "/onderzoeken" },
    { phrase: "de Strength Tracker", path: "/strength-tracker#wachtlijst" },
  ],
  en: [
    { phrase: "a blog post", path: "/blog" },
    { phrase: "the library", path: "/onderzoeken" },
    { phrase: "the Strength Tracker", path: "/strength-tracker#wachtlijst" },
  ],
};

/**
 * Contact (11-11-2026): geen formulier meer. Algemene vragen per e-mail;
 * wie wil sporten onder begeleiding, kiest tussen de groepslessen (Open Air)
 * en de eigen 1-op-1 training (sinds 26-11-2026; REZA Fit vervalt).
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
        data={buildBreadcrumbJsonLd(locale, [
          { name: dictionary.meta.siteName, path: "" },
          { name: dictionary.nav.contact, path: "/contact" },
        ])}
      />
      <JsonLd
        data={buildContactPageJsonLd({
          locale,
          name: stripBrandSuffix(contact.meta.title, dictionary.meta.siteName),
          description: contact.meta.description,
        })}
      />
      <div className="page-wrap pb-[var(--chapter-y)] pt-10 sm:pt-14 lg:pt-16">
        <header className="max-w-[44rem]">
          <p className="label">{contact.hero.eyebrow}</p>
          <h1 className="mt-3">{contact.hero.title}</h1>
          {vanProfiel ? <p className="mt-6 border-l-2 border-gold pl-5 text-fg">{contact.profileNotice}</p> : null}
          <p className="mt-5 text-lead text-fg-muted">
            {renderWithLinks(
              contact.hero.lead,
              leadLinks[locale].map((link) => ({ phrase: link.phrase, href: `/${locale}${link.path}` })),
            )}
          </p>
          <dl className="mt-8 border-t border-rule pt-5">
            <dt className="label">{contact.emailLabel}</dt>
            <dd className="mt-1">
              <a href={`mailto:${contact.email}`} className="link inline-flex min-h-11 items-center text-h4 [overflow-wrap:anywhere]">
                {contact.email}
              </a>
            </dd>
            <dt className="label mt-4">{dictionary.footer.locationLabel}</dt>
            <dd className="mt-1 text-fg">
              {companyAddressLine}
              <span className="mt-1 block text-small text-fg-muted">
                {dictionary.footer.kvkLabel} <span className="numerals">{company.kvk}</span>
              </span>
            </dd>
          </dl>
        </header>

        <section aria-labelledby="sporten" className="mt-14 border-t border-rule pt-10 lg:mt-20">
          <h2 id="sporten" className="text-h3">
            {routes.title}
          </h2>
          <p className="mt-3 max-w-[44rem] text-fg-muted">{contact.hero.note}</p>
          <ul className="mt-8 grid gap-6 md:grid-cols-2">
            <li className="plaat rounded-[var(--radius-sheet)] bg-sheet p-6 sm:p-8">
              <p className="font-display text-h4 text-fg">{routes.groups.title}</p>
              <p className="mt-2 text-small text-fg-muted">{routes.groups.description}</p>
              <Button href={`/${locale}/groepslessen`} variant="secondary" className="mt-6">
                {routes.groups.linkLabel}
              </Button>
            </li>
            <li className="plaat rounded-[var(--radius-sheet)] bg-sheet p-6 sm:p-8">
              <p className="font-display text-h4 text-fg">{noBreak(routes.personal.title)}</p>
              <p className="mt-2 text-small text-fg-muted">{routes.personal.description}</p>
              <Button
                href={`/${locale}/personal-training`}
                variant="outline"
                className="mt-6"
                data-cta="secondary"
                data-cta-surface={vanProfiel ? "contact_profiel" : "contact"}
              >
                {routes.personal.linkLabel}
              </Button>
            </li>
          </ul>
        </section>
      </div>
    </>
  );
}

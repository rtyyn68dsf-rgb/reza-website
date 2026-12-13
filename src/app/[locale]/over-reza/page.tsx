import type { Metadata } from "next";
import { type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/get-dictionary";
import { buildAboutPageJsonLd, buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { renderWithLinks } from "@/components/blog/ArticleText";
import { JsonLd } from "@/components/seo/JsonLd";
import { Chapter } from "@/components/ui/Chapter";
import { CtaRow } from "@/components/ui/CtaRow";
import { PageIntro } from "@/components/ui/PageIntro";
import { MarginNote, Spread } from "@/components/ui/Spread";

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }): Promise<Metadata> {
  const { locale } = await params;
  const d = getDictionary(locale);
  return buildPageMetadata({ locale, path: "/over-reza", title: d.overReza.meta.title, description: d.overReza.meta.description, siteName: d.meta.siteName });
}

/**
 * Woordgroepen in "Waar REZA nu aan werkt" die naar hun pagina linken
 * (13-12-2026). De alinea's zelf staan in het woordenboek en blijven woord voor
 * woord gelijk. De 1-op-1 training is bewust niet gelinkt (wacht op een besluit).
 */
const nuLinks = {
  nl: [
    { phrase: "De onderzoeksbibliotheek", path: "/onderzoeken" },
    { phrase: "een nieuwe blog", path: "/blog" },
    { phrase: "REZA Strength Tracker", path: "/strength-tracker" },
    { phrase: "groepslessen van Open Air Baarn en Open Air Amersfoort", path: "/groepslessen" },
  ],
  en: [
    { phrase: "The research library", path: "/onderzoeken" },
    { phrase: "a new blog post", path: "/blog" },
    { phrase: "REZA Strength Tracker", path: "/strength-tracker" },
    { phrase: "group classes at Open Air Baarn and Open Air Amersfoort", path: "/groepslessen" },
  ],
};

/**
 * Over REZA (11-11-2026): het menselijke verhaal als hoofdtekst, daarna waar
 * REZA nu aan werkt (kennis, de Strength Tracker, het verschiet, de
 * doorverwijzing voor training). In de kantlijn wat vaststaat. Geen portret
 * zolang er geen echte foto is; de pagina is typografisch compleet.
 */
export default async function OverReza({ params }: { params: Promise<{ locale: Locale }> }) {
  const { locale } = await params;
  const dictionary = getDictionary(locale);
  const t = dictionary.overReza;

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd(locale, [
          { name: dictionary.meta.siteName, path: "" },
          { name: dictionary.nav.overReza, path: "/over-reza" },
        ])}
      />
      {/* De oprichter als Person: zijn rol is het eerste kantlijnfeit ("Oprichter"). */}
      <JsonLd data={buildAboutPageJsonLd({ locale, name: t.meta.title, description: t.meta.description, jobTitle: t.margin[0].label })} />
      <PageIntro label={t.eyebrow} title={t.title} lead={t.heroIntro} />

      <Chapter aria-labelledby="achtergrond">
        <Spread
          sticky
          margin={
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
              {t.margin.map((item) => (
                <MarginNote key={item.label} label={item.label}>
                  <span className="text-fg">{item.value}</span>
                </MarginNote>
              ))}
            </div>
          }
        >
          <div className="measure">
            <h2 id="achtergrond" className="text-h2">
              {t.achtergrond.title}
            </h2>
            {t.achtergrond.body.map((paragraph) => (
              <p key={paragraph} className="mt-5 text-fg-muted">
                {paragraph}
              </p>
            ))}

            <h2 className="mt-14 text-h2">{t.nu.title}</h2>
            {t.nu.body.map((paragraph) => (
              <p key={paragraph} className="mt-5 text-fg-muted">
                {renderWithLinks(
                  paragraph,
                  nuLinks[locale].map((link) => ({ phrase: link.phrase, href: `/${locale}${link.path}` })),
                )}
              </p>
            ))}

            <h2 className="mt-14 text-h2">{t.naam.title}</h2>
            <p className="mt-5 text-fg-muted">{t.naam.body}</p>
          </div>
        </Spread>
      </Chapter>

      <Chapter ruled aria-labelledby="waarden">
        <Spread>
          <h2 id="waarden" className="max-w-[18ch]">
            {t.values.title}
          </h2>
          {/* Revisieronde 2: rijen in plaats van vijf identieke kolommen. */}
          <dl className="mt-8 border-t border-rule">
            {t.values.items.map((value) => (
              <div key={value.title} className="grid gap-x-8 gap-y-1 border-b border-rule py-4 sm:grid-cols-[12rem_minmax(0,1fr)]">
                <dt className="font-display text-h4 text-fg">{value.title}</dt>
                <dd className="text-fg-muted">{value.description}</dd>
              </div>
            ))}
          </dl>
        </Spread>
      </Chapter>

      <Chapter tone="sheet" aria-label={t.slot.ctaPrimary}>
        <Spread>
          <div className="measure">
            <p className="text-lead text-fg">{t.slot.body}</p>
            <CtaRow
              className="mt-8"
              surface="over_reza"
              primary={{ href: `/${locale}/blog`, label: t.slot.ctaPrimary, variant: "outline" }}
              secondary={{ href: `/${locale}/onderzoeken`, label: t.slot.ctaSecondary }}
            />
          </div>
        </Spread>
      </Chapter>
    </>
  );
}

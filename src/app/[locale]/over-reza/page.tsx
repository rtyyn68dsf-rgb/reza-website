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
import Link from "next/link";
import { robertoEldersUrl } from "@/data/roberto-elders";

export async function generateMetadata({ params }: { params: Promise<{ locale: Locale }> }): Promise<Metadata> {
  const { locale } = await params;
  const d = getDictionary(locale);
  return buildPageMetadata({ locale, path: "/over-reza", title: d.overReza.meta.title, description: d.overReza.meta.description, siteName: d.meta.siteName });
}

/**
 * Woordgroepen in "Waar REZA nu aan werkt" die naar hun pagina linken
 * (13-12-2026). De alinea's zelf staan in het woordenboek en blijven woord voor
 * woord gelijk. De 1-op-1 training linkt sinds 18-12-2026 naar de brugpagina van Yin Yang Health.
 */
const nuLinks: Record<Locale, Array<{ phrase: string; path?: string; href?: string }>> = {
  nl: [
    { phrase: "De onderzoeksbibliotheek", path: "/onderzoeken" },
    { phrase: "een nieuwe blog", path: "/blog" },
    { phrase: "Yin Yang Health", path: "/personal-training" },
    { phrase: "groepslessen van Open Air Baarn en Open Air Amersfoort", path: "/groepslessen" },
    { phrase: "REZA Legal", href: robertoEldersUrl("legal", "over_reza_tekst") },
    { phrase: "REZA AI Solutions", href: robertoEldersUrl("solutions", "over_reza_tekst") },
  ],
  en: [
    { phrase: "The research library", path: "/onderzoeken" },
    { phrase: "a new blog post", path: "/blog" },
    { phrase: "Yin Yang Health", path: "/personal-training" },
    { phrase: "group classes at Open Air Baarn and Open Air Amersfoort", path: "/groepslessen" },
    { phrase: "REZA Legal", href: robertoEldersUrl("legal", "over_reza_tekst") },
    { phrase: "REZA AI Solutions", href: robertoEldersUrl("solutions", "over_reza_tekst") },
  ],
};

/**
 * Over REZA (11-11-2026): het menselijke verhaal als hoofdtekst, daarna waar
 * REZA nu aan werkt (kennis en de doorverwijzing voor training). In de kantlijn wat vaststaat. Geen portret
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
                  nuLinks[locale].map((link) => ({ phrase: link.phrase, href: link.href ?? `/${locale}${link.path}` })),
                )}
              </p>
            ))}

            <h2 className="mt-14 text-h2">{t.naam.title}</h2>
            <p className="mt-5 text-fg-muted">{t.naam.body}</p>
          </div>
        </Spread>
      </Chapter>

      {/* 18-12-2026: alle plekken waar u Roberto vindt; ook de bestemming van de bio-link op Instagram en LinkedIn (#waar-u-roberto-vindt). */}
      <Chapter ruled aria-labelledby="waar-u-roberto-vindt">
        <Spread>
          <div className="measure">
            <h2 id="waar-u-roberto-vindt" className="max-w-[18ch]">
              {t.waar.title}
            </h2>
            <p className="mt-5 text-fg-muted">{t.waar.lead}</p>
          </div>
          <ul className="mt-8 border-t border-rule">
            {t.waar.items.map((item) => {
              const extern = item.key === "legal" || item.key === "solutions";
              const href =
                item.key === "legal" || item.key === "solutions"
                  ? robertoEldersUrl(item.key, "over_reza_waar")
                  : item.key === "kennis"
                    ? `/${locale}/onderzoeken`
                    : item.key === "personal"
                      ? `/${locale}/personal-training`
                      : `/${locale}/groepslessen`;
              return (
                <li key={item.key} className="grid gap-x-8 gap-y-2 border-b border-rule py-6 sm:grid-cols-[12rem_minmax(0,1fr)]">
                  <h3 className="font-display text-h4 text-fg">{item.title}</h3>
                  <div className="measure">
                    <p className="text-fg-muted">{item.body}</p>
                    {extern ? (
                      <a href={href} className="link mt-2 inline-flex min-h-11 items-center" data-cta="secondary" data-cta-surface={`over_reza_waar_${item.key}`}>
                        {item.linkLabel}
                        <span className="sr-only"> ({dictionary.a11y.externalLink})</span>
                      </a>
                    ) : (
                      <Link href={href} className="link mt-2 inline-flex min-h-11 items-center" data-cta="secondary" data-cta-surface={`over_reza_waar_${item.key}`}>
                        {item.linkLabel}
                      </Link>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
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

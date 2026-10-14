import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/nl";
import { CtaRow } from "@/components/ui/CtaRow";
import { Chapter } from "@/components/ui/Chapter";

/**
 * Hoofdstuk 3 — wie u begeleidt. Menselijk vertrouwen vroeg op de pagina,
 * zonder fictief bewijs: naam, rol, wat vaststaat, en de belofte die het werk
 * draagt. Er is (nog) geen portret; dit hoofdstuk is typografisch compleet en
 * krijgt een foto zodra er een echte is (docs/fotoshoot-brief.md).
 */
export function Coach({ locale, dictionary }: { locale: Locale; dictionary: Dictionary }) {
  const t = dictionary.home.achterReza;
  return (
    <Chapter tone="sheet" aria-labelledby="wie-begeleidt">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-20">
        <div>
          <p className="label">{t.eyebrow}</p>
          <h2 id="wie-begeleidt" className="mt-3 max-w-[16ch]">
            {t.title}
          </h2>
          <blockquote className="mt-8 border-l-2 border-gold pl-5">
            <p className="font-display text-h3 text-fg">{t.quote}</p>
          </blockquote>
        </div>
        <div>
          {t.body.map((paragraph) => (
            <p key={paragraph} className="measure text-lead text-fg-muted">
              {paragraph}
            </p>
          ))}
          <div className="mt-8 rule-t pt-5">
            <p className="font-display text-h4 text-fg">{t.name}</p>
            <p className="text-small text-fg-subtle">{t.role}</p>
            <dl className="mt-5 grid gap-3">
              {t.facts.map((fact) => (
                <div key={fact.label} className="grid gap-x-4 sm:grid-cols-[8.5rem_minmax(0,1fr)]">
                  <dt className="label">{fact.label}</dt>
                  <dd className="text-fg">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <CtaRow
            className="mt-8"
            surface="coach"
            primary={{ href: `/${locale}/contact`, label: dictionary.nav.cta }}
            secondary={{ href: `/${locale}/over-reza`, label: t.linkLabel }}
          />
        </div>
      </div>
    </Chapter>
  );
}

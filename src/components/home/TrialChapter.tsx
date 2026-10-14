import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/nl";
import { Chapter } from "@/components/ui/Chapter";
import { CtaRow } from "@/components/ui/CtaRow";

/**
 * Laatste hoofdstuk — één rustige proeflesflow: wat het kost (niets), hoe het
 * verloopt (drie stappen), de vaste feiten, en één knop naar /contact. De
 * eerlijkheidszin ("als REZA niet past, zeggen we dat") staat bij de knop.
 */
export function TrialChapter({ locale, dictionary }: { locale: Locale; dictionary: Dictionary }) {
  const { trial, cta } = dictionary.home;
  return (
    <Chapter tone="sheet" aria-labelledby="proefles">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-20">
        <div>
          <h2 id="proefles" className="max-w-[16ch]">
            {trial.title}
          </h2>
          <p className="mt-5 measure text-lead text-fg-muted">{cta.lead}</p>
          <ol className="mt-10 grid gap-6 sm:grid-cols-3">
            {trial.steps.map((step, i) => (
              <li key={step.title} className="rule-t pt-4">
                <p className="numerals text-small text-fg-subtle">{String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-1 text-h4">{step.title}</h3>
                <p className="mt-2 text-small text-fg-muted">{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
        <div className="self-end">
          {/* Compact (label boven waarde, 2×2): dezelfde vier feiten staan als folio op /contact. */}
          <dl aria-label={dictionary.contact.factsTitle} className="grid grid-cols-2 gap-x-6 gap-y-5 border-t border-rule pt-5">
            {trial.facts.map((fact) => (
              <div key={fact.label}>
                <dt className="label">{fact.label}</dt>
                <dd className="mt-1 text-small text-fg">{fact.value}</dd>
              </div>
            ))}
          </dl>
          <CtaRow
            className="mt-8"
            surface="trial_chapter"
            primary={{ href: `/${locale}/contact`, label: trial.ctaLabel }}
            note={trial.honesty}
          />
        </div>
      </div>
    </Chapter>
  );
}

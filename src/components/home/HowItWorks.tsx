import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/nl";
import { Button } from "@/components/ui/Button";
import { Chapter } from "@/components/ui/Chapter";
import { FormatPair } from "@/components/home/Format";
import { noBreak } from "@/lib/no-break";

/**
 * Hoofdstuk 4 — de vorm (1:1 en 1:2) — en hoofdstuk 5 — hoe het werkt.
 *
 * Revisieronde 1 (14-10-2026): de pijlers en de zes stappen stonden op mobiel
 * drie keer op de pagina (folio, schema, stappenlijst). Het Performance Folio
 * in de hero toont de structuur; dit hoofdstuk geeft de uitleg in woorden en
 * verwijst door. Het schema verschijnt alleen op brede schermen, waar het folio
 * al buiten beeld is.
 */
export function FormatChapter({ dictionary }: { dictionary: Dictionary }) {
  const { vorm } = dictionary.home;
  return (
    <Chapter aria-labelledby="vorm">
      <div className="grid gap-8 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
        <div>
          <h2 id="vorm" className="max-w-[16ch]">
            {noBreak(vorm.title)}
          </h2>
          <p className="mt-5 measure text-fg-muted">{vorm.lead}</p>
        </div>
        <FormatPair items={vorm.items} />
      </div>
    </Chapter>
  );
}

export function HowItWorks({ locale, dictionary }: { locale: Locale; dictionary: Dictionary }) {
  const { pillars, method } = dictionary.home;
  return (
    <Chapter ruled aria-labelledby="pijlers">
      <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-20">
        <div>
          <h2 id="pijlers" className="max-w-[16ch]">
            {dictionary.begeleiding.title}
          </h2>
          <p className="mt-5 measure text-fg-muted">{pillars.lead}</p>
          <Button href={`/${locale}/begeleiding`} variant="text" arrow className="mt-4">
            {pillars.linkLabel}
          </Button>

          <div className="mt-10 border-t border-rule pt-8">
            <h2 id="werkwijze-kort" className="max-w-[16ch] text-h3">
              {method.title}
            </h2>
            <p className="mt-3 measure text-fg-muted">{method.lead}</p>
            <Button href={`/${locale}/werkwijze`} variant="text" arrow className="mt-4">
              {method.ctaLabel}
            </Button>
          </div>
        </div>
        {/* Revisieronde 2: geen pijlerschema meer hier (stond al in het folio); wel de betekenis per pijler. */}
        {/* Op telefoons staan de pijlernamen al in het Performance Folio; de uitleg per pijler vanaf tabletbreedte. */}
        <div className="hidden self-center sm:block">
          <dl className="grid gap-x-8 gap-y-5 border-t border-rule pt-6 sm:grid-cols-2">
            {pillars.items.map((item) => (
              <div key={item.title}>
                <dt className="font-display text-h4 text-fg">{item.title}</dt>
                <dd className="mt-1 text-small text-fg-muted">{item.description}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Chapter>
  );
}

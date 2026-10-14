import type { Dictionary } from "@/i18n/dictionaries/nl";
import { Folio } from "@/components/ui/Folio";

type MealBriefingDemoProps = {
  demo: Dictionary["maaltijdbriefing"]["demo"];
};

/**
 * Publieke, niet-functionele demo van de Maaltijdbriefing (productonderzoek
 * 25-08-2026). Bewust géén echte foto: er is geen toestemming en geen echte
 * klant, en een geënsceneerde "echte" foto zou zelf al een claim zijn.
 * Redesign 14-10-2026: als folio met statusregel "voorbeeld", een getekende
 * bordschets en het verplichte watermerk; per onderdeel de onzekerheid in tekst.
 */
export function MealBriefingDemo({ demo }: MealBriefingDemoProps) {
  return (
    <Folio title={demo.title} status="example" statusLabel={demo.watermark} labelledBy="briefing-demo">
      <div className="relative">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden">
          <span className="-rotate-12 whitespace-nowrap text-[1.375rem] font-semibold uppercase tracking-[0.18em] text-fg-subtle/25 sm:text-[1.75rem]">
            {demo.watermark}
          </span>
        </div>
        <div className="relative grid gap-6 border-t border-rule pt-5 sm:grid-cols-[8.5rem_minmax(0,1fr)] sm:items-center">
          {/* Bordschets — illustratief, geen foto. */}
          <div aria-hidden="true" className="mx-auto flex h-32 w-32 items-center justify-center rounded-full border border-rule-strong sm:mx-0">
            <div className="h-20 w-20 rounded-full border border-dashed border-rule-strong" />
          </div>
          <div>
            <p className="label">{demo.componentsLabel}</p>
            <ul className="mt-2 border-t border-rule">
              {demo.components.map((component) => (
                <li key={component.label} className="flex flex-wrap items-baseline justify-between gap-2 border-b border-rule py-2.5 text-small">
                  <span className="text-fg">{component.label}</span>
                  <span className="text-fg-subtle">{component.confidence}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <p className="mt-5 text-small text-fg-muted">{demo.disclaimer}</p>
    </Folio>
  );
}

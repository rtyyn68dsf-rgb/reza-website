import { Card } from "@/components/ui/Card";
import type { Dictionary } from "@/i18n/dictionaries/nl";

type MealBriefingDemoProps = {
  demo: Dictionary["maaltijdbriefing"]["demo"];
};

/**
 * Publieke, niet-functionele demo van de Maaltijdbriefing (productonderzoek
 * 25-08-2026, functie 9 "Publieke demofoto": "vaste voorbeeldmaaltijd of
 * eigen foto met extra zware disclaimer, output beperkt tot componenten +
 * onzekerheid"). Bewust géén echte foto — er is geen toestemming en geen
 * echte klant om een maaltijdfoto van te tonen, en een gestaged "echte"
 * foto zou zelf al een claim zijn die niet klopt. In plaats daarvan een
 * illustratieve, met CSS getekende bordschets met component-badges, plus
 * het verplichte watermerk diagonaal over de hele kaart.
 */
export function MealBriefingDemo({ demo }: MealBriefingDemoProps) {
  return (
    <Card className="relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 flex items-center justify-center"
      >
        <span className="rotate-[-18deg] whitespace-nowrap text-[1.5rem] font-semibold uppercase tracking-[0.2em] text-gold/20 sm:text-[2rem]">
          {demo.watermark}
        </span>
      </div>

      <div className="relative grid gap-8 sm:grid-cols-[10rem_1fr] sm:items-center">
        {/* Bordschets — illustratief, geen echte foto. */}
        <div className="mx-auto flex h-32 w-32 items-center justify-center rounded-full border border-gold-hairline sm:mx-0">
          <div className="h-20 w-20 rounded-full border border-dashed border-border" />
        </div>

        <div>
          <p className="text-eyebrow">{demo.componentsLabel}</p>
          <ul className="mt-3 space-y-2">
            {demo.components.map((component) => (
              <li
                key={component.label}
                className="flex flex-wrap items-center justify-between gap-2 border-b border-divider pb-2 text-[0.9375rem]"
              >
                <span className="text-foreground">{component.label}</span>
                <span className="text-[0.75rem] uppercase tracking-[0.08em] text-subtle-foreground">
                  {component.confidence}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <p className="relative mt-6 text-[0.8125rem] text-subtle-foreground">{demo.disclaimer}</p>
    </Card>
  );
}

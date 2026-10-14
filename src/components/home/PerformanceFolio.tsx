import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/nl";
import { Folio } from "@/components/ui/Folio";
import { PillarSystem } from "@/components/system/PillarSystem";
import { LoopMark } from "@/components/system/LoopMark";
import { fill, getLibraryStats } from "@/lib/library-stats";

/**
 * Het Performance Folio — de signatuur van de site. Eén vel waarop de opbouw
 * van elk traject staat: vijf pijlers die in één plan samenkomen, de zes
 * stappen waarvan de laatste twee blijven doorlopen, en de actuele stand van
 * de onderzoeksbibliotheek. Alles is echte structuur of live data; er staat
 * geen persoon, geen meetwaarde en geen voorbeeldcijfer op.
 */
export function PerformanceFolio({ locale, dictionary }: { locale: Locale; dictionary: Dictionary }) {
  const t = dictionary.home.folio;
  const steps = dictionary.home.method.steps;
  const stats = getLibraryStats(locale);

  return (
    <Folio
      title={t.title}
      status="fact"
      statusLabel={t.status}
      footer={<p className="text-meta">{t.footer}</p>}
      labelledBy="performance-folio"
    >
      <div className="border-t border-rule pt-4">
        <p className="label">{t.pillarsLabel}</p>
        <PillarSystem
          className="mt-2"
          label={t.pillarsLabel}
          pillars={dictionary.home.pillars.items.map((item) => item.title)}
          planLabel={t.planLabel}
        />
      </div>

      <div className="mt-5 border-t border-rule pt-4">
        <p className="label">{t.stepsLabel}</p>
        <ol className="mt-2 grid gap-y-1.5 text-small" aria-label={t.stepsLabel}>
          <li className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span className="flex flex-wrap gap-x-3 text-fg">
              {steps.slice(0, 4).map((step, i) => (
                <span key={step.title} className="whitespace-nowrap">
                  <span className="numerals text-fg-subtle">{i + 1}</span> {step.title}
                </span>
              ))}
            </span>
            <span className="text-meta text-fg-subtle">· {t.onceLabel}</span>
          </li>
          <li className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="flex items-center gap-2 text-fg">
              <LoopMark className="h-4 w-4 text-gold" />
              {steps.slice(4).map((step, i) => (
                <span key={step.title} className="whitespace-nowrap">
                  <span className="numerals text-fg-subtle">{i + 5}</span> {step.title}
                </span>
              ))}
            </span>
            <span className="text-meta text-fg-subtle">· {t.loopLabel}</span>
          </li>
        </ol>
      </div>

      <div className="mt-5 grid gap-x-4 gap-y-1 border-t border-rule pt-4 min-[22.5rem]:grid-cols-[minmax(0,7.5rem)_minmax(0,1fr)]">
        <p className="label">{t.libraryLabel}</p>
        <p className="numerals text-fg">{fill(t.libraryValue, { count: stats.total, date: stats.lastUpdated.replace(/ /g, "\u00a0") })}</p>
      </div>
    </Folio>
  );
}

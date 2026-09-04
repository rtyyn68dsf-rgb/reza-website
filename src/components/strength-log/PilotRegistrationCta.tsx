import { Button } from "@/components/ui/Button";
import { CalendarIcon, ShieldCheckIcon } from "./Icons";

export function PilotRegistrationCta({ locale }: { locale: string }) {
  return (
    <div className="relative overflow-hidden rounded-[var(--radius-surface)] border border-border bg-gradient-to-b from-surface via-surface/90 to-background p-8 sm:p-12 text-center">
      <div className="mx-auto max-w-2xl space-y-4">
        <div className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-gold">
          <CalendarIcon className="h-3.5 w-3.5" />
          Geplande lancering: 1 januari 2027
        </div>

        <h2 className="!text-2xl sm:!text-3xl font-normal text-foreground">
          Bespreek deelname aan het pilot-traject
        </h2>

        <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
          Wilt u uw kracht, beweging en voedingspatroon onderbouwd verbeteren met 1-op-1 begeleiding en toegang
          tot de REZA-applicatie? Plan een vrijblijvende kennismaking met Roberto Djaló.
        </p>

        <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button href={`/${locale}/contact`} variant="primary" size="lg">
            Plan een kennismaking
          </Button>
          <Button href={`/${locale}/werkwijze`} variant="secondary" size="lg">
            Bekijk de werkwijze
          </Button>
        </div>

        <div className="pt-4 flex items-center justify-center gap-2 text-xs text-subtle-foreground">
          <ShieldCheckIcon className="h-3.5 w-3.5 text-gold" />
          <span>Geen automatische verkoop • Persoonlijke intake op afspraak</span>
        </div>
      </div>
    </div>
  );
}

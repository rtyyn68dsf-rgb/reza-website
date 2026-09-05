import { Card } from "@/components/ui/Card";
import { InfoIcon } from "./Icons";

export function ScientificRationale() {
  return (
    <div className="space-y-6 text-left">
      <div>
        <span className="text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-gold">
          Onderbouwing & Filosofie
        </span>
        <h2 className="mt-2 !text-xl sm:!text-2xl font-normal text-foreground">
          Waarom REZA geen standaard calorieteller bouwt
        </h2>
        <p className="mt-2 text-sm sm:text-base text-muted-foreground max-w-3xl">
          Wetenschappelijk onderzoek laat zien dat dagelijkse gramregistratie bij meer dan 72% van de gebruikers binnen
          één week leidt tot uitval (Helander et al., 2014). Daarom focust de REZA-app op weekpatronen, eerlijke context en
          menselijke coachbegeleiding.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <Card className="space-y-2">
          <span className="text-xs font-semibold text-gold font-mono uppercase">Helander et al. (2014)</span>
          <h3 className="!text-sm font-semibold text-foreground">72% stopt na week één</h3>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Klassieke calorie-apps leggen een te zware administratieve last op. REZA gebruikt snelle maaltijdbriefings
            en contextstempels van 2 seconden om consistentie te waarborgen.
          </p>
        </Card>

        <Card className="space-y-2">
          <span className="text-xs font-semibold text-gold font-mono uppercase">Gemming et al. (2015)</span>
          <h3 className="!text-sm font-semibold text-foreground">Eerlijke onzekerheidsmarges</h3>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Foto-analyse verbetert maaltijdherkenning maar kent intrinsieke portiefouten. Onze UI toont altijd
            de onzekerheidsmarge (±15%) in plaats van valse laboratoriumprecisie.
          </p>
        </Card>

        <Card className="space-y-2">
          <span className="text-xs font-semibold text-gold font-mono uppercase">Burke et al. (2011)</span>
          <h3 className="!text-sm font-semibold text-foreground">Patronen boven perfectie</h3>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Zelfmonitoring werkt wanneer het gekoppeld is aan actieve bijsturing. Uw coach gebruikt de weektrends
            om uw trainings- en rustritme aan te passen aan uw werkelijke leven.
          </p>
        </Card>
      </div>

      <div className="rounded-[var(--radius-control)] border border-border bg-surface/50 p-4 flex items-start gap-3 text-xs text-muted-foreground leading-relaxed">
        <InfoIcon className="h-4 w-4 text-gold shrink-0 mt-0.5" />
        <p>
          <strong className="text-foreground">Medische afbakening:</strong> De REZA Begeleidingsapp is een hulpmiddel voor lifestyle- en prestatiecoaching.
          De app stelt geen medische diagnoses en vervangt geen behandeling door een arts of klinisch diëtist.
        </p>
      </div>
    </div>
  );
}

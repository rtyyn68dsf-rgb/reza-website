import { MessageSquareIcon, ShieldCheckIcon } from "../Icons";

export function CoachFeedbackScreen() {
  return (
    <div className="space-y-3.5 text-left">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-border/60 pb-2.5">
        <div>
          <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-gold">
            1-op-1 Coachingskanaal
          </span>
          <h3 className="text-sm font-semibold text-foreground">Coachoverleg: Roberto Djaló</h3>
        </div>
        <span className="rounded-[var(--radius-control)] bg-emerald-500/10 px-2 py-0.5 text-[10px] font-medium text-emerald-400 border border-emerald-500/20">
          Actief
        </span>
      </div>

      {/* Consent Status Card */}
      <div className="rounded-[var(--radius-surface)] border border-border/80 bg-surface/60 p-2.5 flex items-center justify-between text-[11px]">
        <div className="flex items-center gap-2">
          <ShieldCheckIcon className="h-4 w-4 text-gold shrink-0" />
          <div>
            <span className="font-medium text-foreground block">Inzage Toegestaan</span>
            <span className="text-[9px] text-muted-foreground">Coach ziet training & gedeelde maaltijden</span>
          </div>
        </div>
        <span className="text-[10px] text-gold font-mono">AVG Art. 9 ✓</span>
      </div>

      {/* Coach Shared Feedback Message */}
      <div className="rounded-[var(--radius-surface)] border border-gold/30 bg-gradient-to-b from-surface to-surface/90 p-3 space-y-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-6 w-6 rounded-full bg-gold/20 border border-gold/40 flex items-center justify-center text-[10px] font-semibold text-gold">
              RD
            </div>
            <div>
              <span className="text-xs font-semibold text-foreground block">Roberto (Coach)</span>
              <span className="text-[9px] text-muted-foreground">Vandaag om 08:30</span>
            </div>
          </div>
          <span className="text-[10px] text-gold font-medium">Gedeelde notitie</span>
        </div>

        <p className="text-[11px] text-muted-foreground leading-relaxed">
          &ldquo;Sterke squat-sessie gisteren, Alex. Die 3 × 5 @ 110 kg met stabiele RPE 8.5 toont duidelijke krachtwinst.
          De lunch met ~42g eiwit sluit perfect aan op je herstelvenster. Voor vrijdag verlagen we de intensiteit iets om fris het weekend in te gaan.&rdquo;
        </p>

        <div className="pt-1.5 border-t border-border/50 flex items-center justify-between text-[10px]">
          <span className="text-muted-foreground">Volgende check-in: <strong>Vrijdag 10:00</strong></span>
          <span className="text-gold font-medium">1 actiepunt</span>
        </div>
      </div>

      {/* Privacy Separation Assurance */}
      <div className="rounded-[var(--radius-control)] border border-border bg-background/80 p-2 text-[10px] text-subtle-foreground leading-tight">
        <strong className="text-muted-foreground">Strikte privacy:</strong> Interne coachnotities blijven strikt gescheiden; dit scherm toont uitsluitend met u gedeelde sturing.
      </div>
    </div>
  );
}

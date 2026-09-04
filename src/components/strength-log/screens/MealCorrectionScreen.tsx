import { EditPencilIcon, ShieldCheckIcon } from "../Icons";

export function MealCorrectionScreen() {
  return (
    <div className="space-y-3 text-left">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-border/60 pb-2">
        <div>
          <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-gold">
            Zelfcorrectie • Concept
          </span>
          <h3 className="text-sm font-semibold text-foreground">Porties & Details Aanpassen</h3>
        </div>
        <span className="rounded-[var(--radius-control)] bg-amber-500/10 px-2 py-0.5 text-[10px] font-medium text-amber-300 border border-amber-500/20">
          Vooruitblik
        </span>
      </div>

      <p className="text-[11px] text-muted-foreground">
        Corrigeer eventuele herkenningsfouten of pas het gewicht aan voordat uw coach meekijkt.
      </p>

      {/* Editable Component 1 */}
      <div className="rounded-[var(--radius-surface)] border border-gold/40 bg-surface p-2.5 space-y-1.5">
        <div className="flex items-center justify-between text-[11px]">
          <span className="font-semibold text-foreground flex items-center gap-1">
            <EditPencilIcon className="h-3 w-3 text-gold" />
            Zalmfilet (portie gecorrigeerd)
          </span>
          <span className="text-[10px] font-mono text-gold">+10g eiwit</span>
        </div>
        <div className="flex items-center justify-between bg-background/60 p-1.5 rounded border border-border text-[11px]">
          <span className="text-muted-foreground line-through">160 gram</span>
          <span className="font-semibold text-foreground">200 gram (gewogen)</span>
          <span className="text-xs text-emerald-400">✓ Aangepast</span>
        </div>
      </div>

      {/* Editable Component 2 */}
      <div className="rounded-[var(--radius-surface)] border border-border bg-surface p-2.5 space-y-1.5">
        <div className="flex items-center justify-between text-[11px]">
          <span className="font-semibold text-foreground">Dressings & Toevoegingen</span>
          <span className="text-[10px] text-muted-foreground">Optioneel</span>
        </div>
        <div className="flex items-center justify-between bg-background/60 p-1.5 rounded border border-border text-[11px]">
          <span className="text-foreground">Extra vierge olijfolie</span>
          <span className="font-semibold text-foreground">10 ml</span>
          <span className="text-xs text-emerald-400">✓ Bevestigd</span>
        </div>
      </div>

      {/* Context Tags */}
      <div className="space-y-1">
        <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground block">
          Contextstempel (2 sec)
        </span>
        <div className="flex flex-wrap gap-1.5">
          <span className="px-2 py-1 rounded bg-gold/15 text-gold border border-gold/30 text-[10px] font-medium">
            ✓ Thuisbereid
          </span>
          <span className="px-2 py-1 rounded bg-surface text-muted-foreground border border-border text-[10px]">
            Werk / Kantoor
          </span>
          <span className="px-2 py-1 rounded bg-surface text-muted-foreground border border-border text-[10px]">
            Horeca / Sociaal
          </span>
        </div>
      </div>

      {/* Save Action Banner */}
      <div className="rounded-[var(--radius-control)] bg-emerald-500/10 border border-emerald-500/20 p-2 text-center">
        <span className="text-[10px] font-medium text-emerald-400 flex items-center justify-center gap-1">
          <ShieldCheckIcon className="h-3 w-3" />
          Briefing opgeslagen & gedeeld met coach
        </span>
      </div>
    </div>
  );
}

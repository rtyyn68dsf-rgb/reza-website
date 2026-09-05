import { DumbbellIcon, TrophyIcon } from "../Icons";

export function TrainingScreen() {
  return (
    <div className="space-y-3.5 text-left">
      {/* Session Header */}
      <div className="flex items-center justify-between border-b border-border/60 pb-2.5">
        <div>
          <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-gold">
            Vrijdag • Blok 3 / Week 4
          </span>
          <h3 className="text-sm font-semibold text-foreground">Sessie: Kracht A (Onderlichaam)</h3>
        </div>
        <span className="rounded-[var(--radius-control)] bg-emerald-500/10 px-2 py-0.5 text-[10px] font-medium text-emerald-400 border border-emerald-500/20">
          In uitvoering
        </span>
      </div>

      {/* Exercise 1: Barbell Back Squat */}
      <div className="rounded-[var(--radius-surface)] border border-border bg-surface/80 p-3 space-y-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-6 w-6 items-center justify-center rounded bg-gold/10 text-gold text-xs">
              1
            </div>
            <h4 className="text-xs font-semibold text-foreground">Barbell Back Squat</h4>
          </div>
          <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-gold bg-gold/10 px-1.5 py-0.5 rounded">
            <TrophyIcon className="h-3 w-3" />
            Nieuw PR
          </span>
        </div>

        {/* Set Table */}
        <div className="space-y-1 text-[11px] tabular-nums">
          <div className="grid grid-cols-4 text-muted-foreground text-[10px] px-1 font-medium">
            <span>SET</span>
            <span className="text-center">KG</span>
            <span className="text-center">REPS</span>
            <span className="text-right">RPE</span>
          </div>
          <div className="grid grid-cols-4 items-center bg-background/50 px-2 py-1 rounded border border-border/40">
            <span className="text-muted-foreground font-mono">1</span>
            <span className="text-center font-semibold text-foreground">100.0</span>
            <span className="text-center text-foreground">5</span>
            <span className="text-right text-muted-foreground">7.5</span>
          </div>
          <div className="grid grid-cols-4 items-center bg-background/50 px-2 py-1 rounded border border-border/40">
            <span className="text-muted-foreground font-mono">2</span>
            <span className="text-center font-semibold text-foreground">105.0</span>
            <span className="text-center text-foreground">5</span>
            <span className="text-right text-muted-foreground">8.0</span>
          </div>
          <div className="grid grid-cols-4 items-center bg-gold/10 px-2 py-1 rounded border border-gold/30 text-gold font-medium">
            <span className="font-mono">3 ★</span>
            <span className="text-center font-semibold text-foreground">110.0</span>
            <span className="text-center text-foreground">5</span>
            <span className="text-right text-gold">8.5</span>
          </div>
        </div>

        <div className="pt-1 flex items-center justify-between text-[10px] text-muted-foreground border-t border-border/40">
          <span>Geschatte 1RM: <strong className="text-foreground">128 kg</strong> (+4.5%)</span>
          <span className="text-emerald-400">Voltooid</span>
        </div>
      </div>

      {/* Exercise 2: Romanian Deadlift */}
      <div className="rounded-[var(--radius-surface)] border border-border/60 bg-surface/50 p-3 space-y-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-6 w-6 items-center justify-center rounded bg-border/40 text-muted-foreground text-xs">
              2
            </div>
            <h4 className="text-xs font-semibold text-foreground">Romanian Deadlift</h4>
          </div>
          <span className="text-[10px] text-muted-foreground">3 × 8 @ 85.0 kg</span>
        </div>
        <div className="grid grid-cols-4 text-center text-[11px] tabular-nums bg-background/30 p-1.5 rounded border border-border/30">
          <span className="text-muted-foreground">Doel: 85kg</span>
          <span className="text-muted-foreground">Reps: 8</span>
          <span className="text-muted-foreground">RPE: 7.5</span>
          <span className="text-emerald-400 font-medium">Klaar</span>
        </div>
      </div>

      {/* Summary progress bar */}
      <div className="rounded-[var(--radius-control)] border border-border bg-background/60 p-2.5 flex items-center justify-between text-[11px]">
        <div className="flex items-center gap-2">
          <DumbbellIcon className="h-3.5 w-3.5 text-gold" />
          <span className="text-muted-foreground">Sessievolume totaal:</span>
        </div>
        <span className="font-semibold text-foreground tabular-nums">4.725 kg</span>
      </div>
    </div>
  );
}

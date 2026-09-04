import { InfoIcon, SparklesIcon, UtensilsIcon } from "../Icons";

export function MealBriefingScreen() {
  return (
    <div className="space-y-3 text-left">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-border/60 pb-2">
        <div>
          <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-gold">
            Maaltijdbriefing • Concept
          </span>
          <h3 className="text-sm font-semibold text-foreground">Lunch: Zalmbowl met Quinoa</h3>
        </div>
        <span className="rounded-[var(--radius-control)] bg-amber-500/10 px-2 py-0.5 text-[10px] font-medium text-amber-300 border border-amber-500/20">
          Vooruitblik
        </span>
      </div>

      {/* Food Photo Representation */}
      <div className="relative overflow-hidden rounded-[var(--radius-surface)] border border-border bg-gradient-to-br from-[#1b1e24] to-[#111317] p-3 text-center">
        <div className="h-20 w-full rounded border border-white/10 bg-[#16181d] flex flex-col items-center justify-center gap-1">
          <UtensilsIcon className="h-5 w-5 text-gold/80" />
          <span className="text-[10px] text-muted-foreground font-mono">Fictieve maaltijdfoto: Lunch_02Sept.jpg</span>
          <span className="text-[9px] text-gold/90 font-medium">4 componenten herkend</span>
        </div>
      </div>

      {/* Indicative Macro Estimation Banner */}
      <div className="rounded-[var(--radius-surface)] border border-gold/30 bg-gold/5 p-2.5 space-y-1.5">
        <div className="flex items-center justify-between text-[11px]">
          <span className="font-semibold text-foreground">Indicatieve Schatting</span>
          <span className="rounded bg-gold/20 px-1.5 py-0.2 text-[9px] font-semibold uppercase text-gold">
            ±15% Bandbreedte
          </span>
        </div>
        <div className="grid grid-cols-3 text-center gap-1 pt-1 border-t border-gold/20">
          <div>
            <span className="text-[9px] text-muted-foreground block">ENERGIE</span>
            <span className="text-xs font-semibold text-foreground tabular-nums">~580–650 kcal</span>
          </div>
          <div>
            <span className="text-[9px] text-muted-foreground block">EIWIT</span>
            <span className="text-xs font-semibold text-gold tabular-nums">~42 g</span>
          </div>
          <div>
            <span className="text-[9px] text-muted-foreground block">KOOLHYDRATEN</span>
            <span className="text-xs font-semibold text-foreground tabular-nums">~48 g</span>
          </div>
        </div>
      </div>

      {/* Uncertainty Disclaimer */}
      <div className="rounded-[var(--radius-control)] border border-border bg-background/80 p-2 flex items-start gap-1.5 text-[10px] text-muted-foreground leading-snug">
        <InfoIcon className="h-3 w-3 text-gold shrink-0 mt-0.5" />
        <p>
          <strong>Geen dieetadvies of medische meting:</strong> Deze analyse dient uitsluitend ter vergroting van het voedingsbewustzijn en als vertrekpunt voor uw coach.
        </p>
      </div>

      {/* Recognized Components with Confidence */}
      <div className="space-y-1.5 text-[11px]">
        <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground block">
          Herkende componenten
        </span>
        <div className="flex items-center justify-between p-1.5 rounded bg-surface border border-border/50">
          <span>Gegrilde zalmfilet (~160g)</span>
          <span className="text-[9px] text-emerald-400 font-medium">Zekerheid: Hoog</span>
        </div>
        <div className="flex items-center justify-between p-1.5 rounded bg-surface border border-border/50">
          <span>Quinoa & groentemix (~180g)</span>
          <span className="text-[9px] text-amber-300 font-medium">Zekerheid: Gemiddeld</span>
        </div>
        <div className="flex items-center justify-between p-1.5 rounded bg-surface border border-border/50">
          <span>Olijfoliedressing (~10ml)</span>
          <span className="text-[9px] text-amber-300 font-medium">Zekerheid: Gemiddeld</span>
        </div>
      </div>
    </div>
  );
}

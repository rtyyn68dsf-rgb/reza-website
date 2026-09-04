import { FootprintsIcon, InfoIcon } from "../Icons";

export function WalkingScreen() {
  return (
    <div className="space-y-3.5 text-left">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-border/60 pb-2.5">
        <div>
          <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-gold">
            Dagelijkse Beweging
          </span>
          <h3 className="text-sm font-semibold text-foreground">Wandelsessie: Ochtendronde</h3>
        </div>
        <span className="rounded-[var(--radius-control)] bg-gold/10 px-2 py-0.5 text-[10px] font-medium text-gold border border-gold/20">
          Geregistreerd
        </span>
      </div>

      {/* Primary Metrics Grid */}
      <div className="grid grid-cols-2 gap-2">
        <div className="rounded-[var(--radius-surface)] border border-border bg-surface/80 p-3">
          <span className="text-[10px] uppercase tracking-wider text-muted-foreground">Duur</span>
          <div className="mt-1 text-lg font-semibold tabular-nums text-foreground">42:18 <span className="text-xs font-normal text-muted-foreground">min</span></div>
          <span className="text-[10px] text-emerald-400">Constante hartslagzone</span>
        </div>

        <div className="rounded-[var(--radius-surface)] border border-border bg-surface/80 p-3">
          <span className="text-[10px] uppercase tracking-wider text-muted-foreground">Afstand</span>
          <div className="mt-1 text-lg font-semibold tabular-nums text-foreground">3.64 <span className="text-xs font-normal text-muted-foreground">km</span></div>
          <span className="text-[10px] text-muted-foreground">Sloterplas oostzijde</span>
        </div>

        <div className="rounded-[var(--radius-surface)] border border-border bg-surface/80 p-3">
          <span className="text-[10px] uppercase tracking-wider text-muted-foreground">Geschatte Stappen</span>
          <div className="mt-1 text-lg font-semibold tabular-nums text-foreground">4.820</div>
          <span className="text-[10px] text-gold">Actieve sessie</span>
        </div>

        <div className="rounded-[var(--radius-surface)] border border-border bg-surface/80 p-3">
          <span className="text-[10px] uppercase tracking-wider text-muted-foreground">Gem. Cadans</span>
          <div className="mt-1 text-lg font-semibold tabular-nums text-foreground">114 <span className="text-xs font-normal text-muted-foreground">st/min</span></div>
          <span className="text-[10px] text-muted-foreground">11:37 min/km tempo</span>
        </div>
      </div>

      {/* Verified Technical Information Box */}
      <div className="rounded-[var(--radius-surface)] border border-border/80 bg-surface/40 p-2.5 space-y-1 text-[10px] text-muted-foreground leading-relaxed">
        <div className="flex items-center gap-1.5 font-medium text-foreground">
          <InfoIcon className="h-3 w-3 text-gold shrink-0" />
          <span>Geverifieerde registratiemethode</span>
        </div>
        <p>
          Deze sessie is vastgelegd via actieve schermregistratie. De browser ondersteunt geen onbeperkte achtergrondmeting.
          Continue achtergrondtracking en synchronisatie met Apple Health / Google Health Connect worden gerealiseerd in de native app (lancering 1 januari 2027).
        </p>
      </div>

      {/* Week overview bar */}
      <div className="rounded-[var(--radius-control)] border border-border bg-background/60 p-2.5 flex items-center justify-between text-[11px]">
        <div className="flex items-center gap-2">
          <FootprintsIcon className="h-3.5 w-3.5 text-gold" />
          <span className="text-muted-foreground">Weekdoel beweging (4/5):</span>
        </div>
        <span className="font-semibold text-emerald-400 tabular-nums">80% behaald</span>
      </div>
    </div>
  );
}

import { CalendarIcon, ShieldCheckIcon, SparklesIcon } from "./Icons";

export function LaunchBanner() {
  return (
    <div className="relative overflow-hidden rounded-[var(--radius-surface)] border border-gold/30 bg-surface p-4 sm:p-5 text-foreground">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3.5">
          <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gold/10 text-gold border border-gold/20">
            <SparklesIcon className="h-4 w-4" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-gold">
                Coming Soon
              </span>
              <span className="text-subtle-foreground text-xs">•</span>
              <span className="inline-flex items-center gap-1 text-xs font-medium text-foreground">
                <CalendarIcon className="h-3.5 w-3.5 text-gold" />
                Beoogde lancering: 1 januari 2027
              </span>
            </div>
            <p className="mt-1 text-xs sm:text-sm text-muted-foreground leading-relaxed">
              De REZA Begeleidingsapp bevindt zich per 2 september 2026 in een actieve bèta-pilot voor 1-op-1 cliënten.
              De brede lancering van zowel het webportaal als de native mobiele app is vastgesteld op 1 januari 2027.
            </p>
          </div>
        </div>

        <div className="shrink-0 flex items-center gap-2 self-start sm:self-center">
          <span className="inline-flex items-center gap-1.5 rounded-[var(--radius-control)] border border-border bg-background/60 px-3 py-1.5 text-[0.6875rem] font-medium tracking-wide text-muted-foreground">
            <ShieldCheckIcon className="h-3.5 w-3.5 text-gold" />
            Besloten pilotfase
          </span>
        </div>
      </div>
    </div>
  );
}

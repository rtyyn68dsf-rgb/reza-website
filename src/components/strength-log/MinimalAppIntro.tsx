import { CalendarIcon, ShieldCheckIcon, SparklesIcon, DumbbellIcon } from "./Icons";
import { Button } from "@/components/ui/Button";

export function MinimalAppIntro({ locale }: { locale: string }) {
  return (
    <div className="py-6 sm:py-14 lg:py-20 space-y-8 sm:space-y-16 max-w-4xl mx-auto text-center px-4 sm:px-6">
      {/* 1. Header & Launch Status with Apple-style whitespace */}
      <div className="space-y-4 sm:space-y-6 max-w-2xl mx-auto">
        {/* Prominent Label */}
        <div className="inline-flex items-center gap-2 rounded-full border border-gold/30 bg-gold/10 px-3.5 py-1.5 text-[11px] sm:text-xs font-semibold uppercase tracking-[0.14em] text-gold">
          <SparklesIcon className="h-3.5 w-3.5 shrink-0" />
          <span>Coming soon · 1 januari 2027</span>
        </div>

        {/* Headline */}
        <h1 className="text-xl sm:text-3xl md:text-4xl lg:text-5xl font-normal tracking-tight text-foreground leading-[1.2] max-w-xl mx-auto">
          Uw training, beweging en herstel in één rustig ritme.
        </h1>

        {/* Lead */}
        <p className="text-xs sm:text-base lg:text-lg text-muted-foreground leading-relaxed font-light max-w-lg mx-auto">
          De REZA Begeleidingsapp brengt uw krachtopbouw, dagelijkse beweging en voedingsbewustzijn samen
          in een minimalistische ervaring — ontworpen als verlengstuk van 1-op-1 coaching.
        </p>
      </div>

      {/* 2. Minimalist Recessed iPhone Mockup (Max 320px) */}
      <div className="flex justify-center my-6 sm:my-10">
        <div className="relative w-full max-w-[320px] rounded-[44px] p-2.5 bg-gradient-to-b from-[#22252a] via-[#14161a] to-[#0b0c0e] shadow-[inset_0_2px_6px_rgba(255,255,255,0.1),inset_0_-2px_6px_rgba(0,0,0,0.8),0_20px_40px_-10px_rgba(0,0,0,0.8)] border border-white/5">
          {/* Recessed Bezel & Screen */}
          <div className="relative overflow-hidden rounded-[36px] bg-[#0B0C0E] border border-black min-h-[560px] flex flex-col justify-between p-4 text-left shadow-[inset_0_4px_12px_rgba(0,0,0,0.9)]">
            
            {/* Status Bar */}
            <div className="pt-1 pb-3 flex items-center justify-between text-[10px] font-semibold text-muted-foreground select-none">
              <span>09:41</span>
              {/* Dynamic Island */}
              <div className="h-4 w-20 rounded-full bg-black border border-white/5 flex items-center justify-end px-2">
                <div className="h-1.5 w-1.5 rounded-full bg-gold/80" />
              </div>
              <div className="flex items-center gap-1">
                <span>5G</span>
                <div className="w-3.5 h-2 rounded-[2px] border border-muted-foreground/60 p-[1px]">
                  <div className="h-full w-2.5 bg-foreground rounded-[1px]" />
                </div>
              </div>
            </div>

            {/* Screen Body with Fictional Herstelscore Data */}
            <div className="space-y-3.5 flex-1 pt-1">
              {/* Screen Top Title */}
              <div className="flex items-center justify-between border-b border-border/40 pb-2">
                <div>
                  <span className="text-[9px] font-mono uppercase tracking-wider text-gold">REZA HEALTH · CLIENT VIEW</span>
                  <div className="text-xs font-semibold text-foreground">Alex de Vries</div>
                </div>
                <span className="text-[9px] font-mono text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded">
                  Live Sync
                </span>
              </div>

              {/* Fictional Metric: HERSTELSCORE WIDGET */}
              <div className="rounded-[var(--radius-surface)] border border-gold/30 bg-surface/90 p-3 text-center space-y-2">
                <span className="text-[9px] font-semibold uppercase tracking-[0.14em] text-muted-foreground block">
                  Dagelijkse Herstelscore
                </span>
                
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-4xl font-normal text-gold tabular-nums tracking-tight">88</span>
                  <span className="text-xs text-muted-foreground">/ 100</span>
                </div>

                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] font-medium text-emerald-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  Optimaal herstelvermogen
                </span>

                <div className="grid grid-cols-3 gap-1 pt-2 border-t border-border/40 text-[10px] tabular-nums">
                  <div>
                    <span className="text-[8px] text-muted-foreground block">RUSTHART</span>
                    <strong className="text-foreground">52 bpm</strong>
                  </div>
                  <div>
                    <span className="text-[8px] text-muted-foreground block">SLAAP</span>
                    <strong className="text-foreground">8.2 uur</strong>
                  </div>
                  <div>
                    <span className="text-[8px] text-muted-foreground block">HRV</span>
                    <strong className="text-gold">68 ms</strong>
                  </div>
                </div>
              </div>

              {/* Day Program Card */}
              <div className="rounded-[var(--radius-surface)] border border-border bg-surface/60 p-2.5 space-y-1.5 text-[11px]">
                <div className="flex items-center justify-between text-[10px]">
                  <span className="font-semibold text-foreground flex items-center gap-1.5">
                    <DumbbellIcon className="h-3.5 w-3.5 text-gold" />
                    Vandaag: Kracht A
                  </span>
                  <span className="text-emerald-400 font-mono text-[9px]">100% last gereed</span>
                </div>
                <p className="text-[10px] text-muted-foreground leading-snug">
                  Squat 3 × 5 @ 110 kg • RDL 3 × 8 @ 85 kg
                </p>
              </div>

              {/* Coach Insight */}
              <div className="rounded-[var(--radius-control)] border border-gold/20 bg-gold/5 p-2 space-y-1 text-[10px]">
                <div className="flex items-center justify-between text-gold font-medium">
                  <span>Coachinzicht (Roberto)</span>
                  <span className="font-mono text-[9px]">08:30</span>
                </div>
                <p className="text-muted-foreground leading-relaxed text-[10px]">
                  &ldquo;Herstelwaarde is optimaal na 8u slaap. Volume vandaag volledig benutten.&rdquo;
                </p>
              </div>
            </div>

            {/* Home Indicator */}
            <div className="pt-2 flex justify-center select-none">
              <div className="h-1 w-24 rounded-full bg-white/20" />
            </div>
          </div>
        </div>
      </div>

      {/* 3. Minimal Apple-style Footer Links */}
      <div className="pt-2 sm:pt-4 space-y-4 max-w-lg mx-auto">
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
          <Button href={`/${locale}/contact`} variant="primary" size="lg">
            Plan een kennismaking
          </Button>
          <Button href={`/${locale}/strength-log`} variant="secondary" size="lg">
            Bekijk volledige functies →
          </Button>
        </div>

        <div className="flex items-center justify-center gap-2 text-xs text-subtle-foreground pt-2">
          <ShieldCheckIcon className="h-3.5 w-3.5 text-gold" />
          <span>Besloten bètafase actief voor cliënten • Lancering 1 januari 2027</span>
        </div>
      </div>
    </div>
  );
}

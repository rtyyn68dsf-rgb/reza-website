import type { ReactNode } from "react";

export function PhoneMockup({
  children,
  badge,
  badgeType = "beta",
}: {
  children: ReactNode;
  badge?: string;
  badgeType?: "beta" | "concept";
}) {
  return (
    <div className="relative mx-auto w-full max-w-[340px] sm:max-w-[370px]">
      {/* Dynamic Status Tag above or overlay */}
      {badge && (
        <div className="mb-3 flex justify-center">
          <span
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[0.6875rem] font-semibold uppercase tracking-[0.12em] border ${
              badgeType === "beta"
                ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30"
                : "bg-amber-500/10 text-amber-300 border-amber-500/30"
            }`}
          >
            <span className={`h-1.5 w-1.5 rounded-full ${badgeType === "beta" ? "bg-emerald-400" : "bg-amber-400"}`} />
            {badge}
          </span>
        </div>
      )}

      {/* Titanium Apple-style Chassis */}
      <div className="relative rounded-[48px] p-[10px] bg-gradient-to-b from-[#2a2c30] via-[#1c1e22] to-[#121417] shadow-[0_25px_60px_-15px_rgba(0,0,0,0.8),0_0_0_1px_rgba(255,255,255,0.1)]">
        {/* Outer Metal Rim Highlight */}
        <div className="absolute inset-0 rounded-[48px] border border-white/10 pointer-events-none" />

        {/* Screen Bezel */}
        <div className="relative overflow-hidden rounded-[38px] bg-[#0B0C0E] border border-black min-h-[640px] flex flex-col justify-between text-foreground">
          {/* Status Bar */}
          <div className="pt-3 px-6 pb-2 flex items-center justify-between text-[11px] font-semibold text-muted-foreground select-none">
            <span>09:41</span>
            {/* Dynamic Island */}
            <div className="h-5 w-24 rounded-full bg-black flex items-center justify-end px-2 gap-1.5 border border-white/5 shadow-inner">
              <div className="h-2 w-2 rounded-full bg-gold/70" />
            </div>
            <div className="flex items-center gap-1.5">
              <span>5G</span>
              <div className="w-4 h-2 rounded-[2px] border border-muted-foreground/60 p-[1px] flex items-center">
                <div className="h-full w-3/4 bg-foreground rounded-[1px]" />
              </div>
            </div>
          </div>

          {/* Screen Content */}
          <div className="flex-1 px-4 py-2 overflow-y-auto max-h-[580px] scrollbar-thin">
            {children}
          </div>

          {/* Home Indicator */}
          <div className="py-2 flex justify-center select-none">
            <div className="h-1 w-32 rounded-full bg-white/20" />
          </div>
        </div>
      </div>
    </div>
  );
}

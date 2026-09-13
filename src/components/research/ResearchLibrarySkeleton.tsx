import React from "react";

export function ResearchLibrarySkeleton({
  loadingLabel = "Onderzoeken worden geladen...",
}: {
  loadingLabel?: string;
}) {
  return (
    <div
      role="status"
      aria-busy="true"
      aria-label={loadingLabel}
      className="animate-pulse space-y-6"
    >
      {/* Zoekbalk skeleton */}
      <div className="relative">
        <div className="h-12 w-full rounded-[var(--radius-control)] border border-border bg-surface/60" />
        <div className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 rounded-full bg-border" />
      </div>

      {/* Pijler tabs skeleton */}
      <div className="flex flex-wrap gap-x-6 gap-y-3 pt-1">
        {[80, 140, 90, 130, 100, 85].map((w, i) => (
          <div key={i} className="flex items-center gap-2 py-1">
            <div className="h-1.5 w-1.5 rounded-full bg-border" />
            <div
              className="h-3.5 rounded bg-border"
              style={{ width: `${w}px` }}
            />
          </div>
        ))}
      </div>

      {/* Filter op aanwezigheid van de leeslaag */}
      <div className="h-4 w-56 rounded bg-border" />

      {/* Select velden skeleton */}
      <div className="flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-end sm:gap-8 pt-1">
        <div className="flex flex-col gap-2 sm:min-w-[15rem]">
          <div className="h-3 w-16 rounded bg-border" />
          <div className="h-10 w-full rounded-[var(--radius-control)] border border-border bg-surface/60" />
        </div>
        <div className="flex flex-col gap-2 sm:min-w-[15rem]">
          <div className="h-3 w-20 rounded bg-border" />
          <div className="h-10 w-full rounded-[var(--radius-control)] border border-border bg-surface/60" />
        </div>
      </div>

      {/* Teller skeleton */}
      <div className="h-4 w-32 rounded bg-border/80" />

      {/* Index table header skeleton */}
      <div className="hidden border-b border-divider pb-3 sm:grid sm:grid-cols-[4.5rem_1fr_14rem] sm:gap-x-8">
        <div className="h-3 w-12 rounded bg-border" />
        <div className="h-3 w-28 rounded bg-border" />
        <div className="ml-auto h-3 w-24 rounded bg-border" />
      </div>

      {/* Index rows skeleton */}
      <div className="divide-y divide-divider border-t border-divider sm:border-t-0">
        {[1, 2, 3, 4, 5].map((idx) => (
          <div
            key={idx}
            className="grid grid-cols-[3.5rem_1fr] gap-x-4 gap-y-2 py-6 sm:grid-cols-[4.5rem_1fr_14rem] sm:gap-x-8"
          >
            <div className="space-y-1.5">
              <div className="h-3 w-8 rounded bg-border" />
              <div className="h-2.5 w-10 rounded bg-border/60" />
            </div>
            <div className="space-y-2.5">
              <div className="h-2.5 w-24 rounded bg-border/60" />
              <div className="h-4 w-3/4 rounded bg-foreground/15" />
              <div className="h-3 w-full max-w-lg rounded bg-border/60" />
            </div>
            <div className="hidden flex-col items-end gap-2 text-right sm:flex">
              <div className="h-3 w-28 rounded bg-border/70" />
              <div className="h-2.5 w-20 rounded bg-border/50" />
              <div className="h-3 w-32 rounded bg-border/60" />
            </div>
          </div>
        ))}
      </div>

      <span className="sr-only">{loadingLabel}</span>
    </div>
  );
}

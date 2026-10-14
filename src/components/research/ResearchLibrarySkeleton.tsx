/**
 * Laadtoestand van de onderzoeksbibliotheek (gebruikt door
 * `onderzoeken/loading.tsx` tijdens het navigeren). Rustig, zonder
 * pulserende animatie, met dezelfde maten als de echte lijst zodat er niets
 * verspringt. Schermlezers horen het label via `role="status"`.
 */
export function ResearchLibrarySkeleton({ loadingLabel = "Onderzoeken worden geladen..." }: { loadingLabel?: string }) {
  return (
    <div role="status" aria-busy="true" aria-label={loadingLabel} className="page-wrap py-16">
      <div className="h-[3.25rem] w-full rounded-[var(--radius-control)] border border-rule-strong" />
      <div className="mt-6 flex flex-wrap gap-4 border-b border-rule pb-3">
        {[60, 140, 70, 150, 90, 70].map((w, i) => (
          <div key={i} className="h-4 rounded-[2px] bg-raised" style={{ width: `${w}px` }} />
        ))}
      </div>
      <ul className="mt-8 border-t border-rule">
        {[1, 2, 3, 4, 5].map((row) => (
          <li key={row} className="grid grid-cols-[3.25rem_minmax(0,1fr)] gap-x-4 border-b border-rule py-6 md:grid-cols-[4.5rem_minmax(0,1fr)_14rem] md:gap-x-8">
            <div className="h-4 w-10 rounded-[2px] bg-raised" />
            <div className="space-y-3">
              <div className="h-3 w-24 rounded-[2px] bg-raised" />
              <div className="h-5 w-3/4 rounded-[2px] bg-raised" />
              <div className="h-3 w-full max-w-lg rounded-[2px] bg-raised" />
            </div>
            <div className="hidden space-y-2 md:block">
              <div className="ml-auto h-3 w-28 rounded-[2px] bg-raised" />
              <div className="ml-auto h-3 w-20 rounded-[2px] bg-raised" />
            </div>
          </li>
        ))}
      </ul>
      <span className="sr-only">{loadingLabel}</span>
    </div>
  );
}

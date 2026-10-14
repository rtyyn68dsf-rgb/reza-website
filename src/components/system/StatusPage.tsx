import type { ReactNode } from "react";

/**
 * Gedeelde opbouw voor 404 en foutpagina's: label, kop, uitleg en een
 * duidelijke weg terug. Rustig, zonder illustratie of animatie.
 */
export function StatusPage({ label, title, lead, actions }: { label: string; title: string; lead: string; actions: ReactNode }) {
  return (
    <div className="page-wrap flex min-h-[60vh] flex-1 flex-col justify-center py-20">
      <div className="max-w-[40rem]">
        <p className="label">{label}</p>
        <h1 className="mt-3">{title}</h1>
        <p className="mt-5 text-lead text-fg-muted">{lead}</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">{actions}</div>
      </div>
      <div className="maatlat mt-16 text-rule-strong" aria-hidden="true" />
    </div>
  );
}

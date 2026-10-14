import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * Paginakop voor binnenpagina's: in de kantlijn wat dit is (één label en
 * eventueel vaste feiten), in de hoofdkolom de H1 en de lead. Sluit af met de
 * maatlat als ondergrens — het enige decoratieve element, en het verwijst naar
 * meten.
 */
export function PageIntro({
  label,
  title,
  lead,
  children,
  aside,
  className,
}: {
  label: string;
  title: string;
  lead?: ReactNode;
  children?: ReactNode;
  /** Vaste feiten in de kantlijn (desktop) of onder de lead (mobiel). */
  aside?: ReactNode;
  className?: string;
}) {
  return (
    <header className={cn("pt-10 sm:pt-16 lg:pt-20", className)}>
      <div className="page-wrap">
        <div className="spread">
          <div className="min-w-0 lg:pt-3">
            <p className="label">{label}</p>
          </div>
          <div className="min-w-0">
            <h1 className="max-w-[20ch]">{title}</h1>
            {lead ? <div className="mt-5 measure text-lead text-fg-muted">{lead}</div> : null}
            {children}
          </div>
        </div>
        {aside ? <div className="spread mt-8"><div className="hidden lg:block" />{aside}</div> : null}
        <div className="maatlat mt-10 text-rule-strong sm:mt-14" aria-hidden="true" />
      </div>
    </header>
  );
}

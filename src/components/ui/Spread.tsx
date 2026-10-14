import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * De folio-spread: links de kantlijn (wat vaststaat: label, feiten, bronnen,
 * status), rechts de hoofdtekst. Vanaf 1024px naast elkaar; daaronder staat de
 * kantlijn als korte regel boven de tekst. De kantlijn is inhoud, geen versiering:
 * laat hem leeg (`margin` weglaten) als er niets vaststaat om te noemen.
 */
export function Spread({
  margin,
  children,
  className,
  marginClassName,
  sticky = false,
  divider = true,
}: {
  margin?: ReactNode;
  children: ReactNode;
  className?: string;
  marginClassName?: string;
  /** Kantlijn blijft in beeld tijdens het lezen (alleen ≥1024px). */
  sticky?: boolean;
  /** Haarlijn tussen kantlijn en tekst op mobiel (standaard aan). */
  divider?: boolean;
}) {
  return (
    <div className={cn("spread", className)}>
      {margin ? (
        <div className={cn("min-w-0", divider && "mb-4 border-b border-rule pb-6 lg:mb-0 lg:border-b-0 lg:pb-0", sticky && "lg:sticky lg:top-24 lg:self-start", marginClassName)}>{margin}</div>
      ) : (
        <div className="hidden lg:block" />
      )}
      <div className="min-w-0">{children}</div>
    </div>
  );
}

/** Eén kantlijnnotitie: label + waarde. */
export function MarginNote({ label, children, className }: { label: string; children: ReactNode; className?: string }) {
  return (
    <div className={cn("text-small", className)}>
      <p className="label">{label}</p>
      <div className="mt-1 text-fg-muted">{children}</div>
    </div>
  );
}

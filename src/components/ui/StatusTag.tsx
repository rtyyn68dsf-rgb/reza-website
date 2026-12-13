import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * Statusregel: maakt zichtbaar wat voor soort informatie er staat.
 * - "fact": vaststaand of live uit de data (gevuld vierkantje)
 * - "example": illustratie of demo, geen echte gegevens (open vierkantje)
 * - "pending": in ontwikkeling of aangekondigd (half gevuld)
 * De betekenis staat altijd in de tekst; de vorm is een extra signaal, nooit het enige.
 */
export type Status = "fact" | "example" | "pending";

export function StatusTag({ status, children, className }: { status: Status; children: ReactNode; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2 text-meta font-semibold text-fg-subtle", className)}>
      <span
        aria-hidden="true"
        className={cn(
          "relative inline-block h-2 w-2 shrink-0 border",
          status === "fact" ? "live-stip border-gold bg-gold" : status === "pending" ? "overflow-hidden border-gold" : "border-fg-subtle",
        )}
      >
        {status === "pending" ? <span className="absolute inset-y-0 left-0 w-1/2 bg-gold" /> : null}
      </span>
      {children}
    </span>
  );
}

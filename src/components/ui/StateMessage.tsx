import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/**
 * Eén patroon voor lege, fout- en laadtoestanden. Rustig, tekst-eerst, met
 * een duidelijke vervolgstap. Fouten krijgen `role="alert"`, laden en leeg
 * `role="status"` zodat schermlezers de wijziging horen.
 */
export function StateMessage({
  kind,
  title,
  children,
  action,
  className,
}: {
  kind: "empty" | "error" | "loading";
  title: string;
  children?: ReactNode;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div
      role={kind === "error" ? "alert" : "status"}
      aria-busy={kind === "loading" ? true : undefined}
      className={cn(
        "border-l-2 py-1 pl-5",
        kind === "error" ? "border-error" : "border-rule-strong",
        className,
      )}
    >
      <p className={cn("font-display text-h4", kind === "error" ? "text-error" : "text-fg")}>{title}</p>
      {children ? <div className="mt-2 max-w-[60ch] text-fg-muted">{children}</div> : null}
      {action ? <div className="mt-5">{action}</div> : null}
    </div>
  );
}

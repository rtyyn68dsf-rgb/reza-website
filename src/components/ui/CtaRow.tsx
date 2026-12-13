import type { ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

/**
 * Vaste opbouw van een vervolgstap: één primaire actie (sinds 11-11-2026
 * meestal de blogs; die is sinds 13-12-2026 omlijnd, omdat de kopbalk al een
 * gouden knop naar de blogs heeft), hooguit één tweede route, en een korte notitie met wat
 * er werkelijk gebeurt. De tweede route is standaard een tekstlink; met
 * `variant: "outline"` wordt het een volwaardige omlijnde knop (12-11-2026:
 * de onderzoeksbibliotheek in de hero, even zwaar als de blogs).
 */
export function CtaRow({
  primary,
  secondary,
  note,
  className,
  surface,
}: {
  /** `variant: "outline"` voor een vervolgstap naar de blogs: de kopbalk heeft al de gouden knop (13-12-2026). */
  primary: { href: string; label: string; variant?: "primary" | "outline" };
  secondary?: { href: string; label: string; variant?: "text" | "outline" };
  note?: ReactNode;
  className?: string;
  /** Meetpunt voor analytics (`data-cta-surface`); bevat nooit persoonsgegevens. */
  surface?: string;
}) {
  return (
    <div className={cn("flex flex-col items-start gap-3", className)}>
      <div className={cn("flex w-full flex-col gap-y-2 sm:w-auto sm:flex-row sm:items-center", secondary?.variant === "outline" ? "gap-x-3 gap-y-3" : "gap-x-6")}>
        <Button href={primary.href} variant={primary.variant ?? "primary"} size="lg" className="w-full sm:w-auto" data-cta="primary" data-cta-surface={surface}>
          {primary.label}
        </Button>
        {secondary?.variant === "outline" ? (
          <Button href={secondary.href} variant="outline" size="lg" className="w-full sm:w-auto" data-cta="secondary" data-cta-surface={surface}>
            {secondary.label}
          </Button>
        ) : secondary ? (
          <Button href={secondary.href} variant="text" arrow>
            {secondary.label}
          </Button>
        ) : null}
      </div>
      {note ? <div className="text-base text-fg-muted">{note}</div> : null}
    </div>
  );
}

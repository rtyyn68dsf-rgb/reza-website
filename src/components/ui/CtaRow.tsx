import type { ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

/**
 * Vaste opbouw van een vervolgstap: één primaire actie (altijd de gratis
 * proefles, altijd naar `/{locale}/contact`), hooguit één tweede route als
 * tekstlink, en een korte notitie met wat er werkelijk gebeurt.
 */
export function CtaRow({
  primary,
  secondary,
  note,
  className,
  surface,
}: {
  primary: { href: string; label: string };
  secondary?: { href: string; label: string };
  note?: ReactNode;
  className?: string;
  /** Meetpunt voor analytics (`data-cta-surface`); bevat nooit persoonsgegevens. */
  surface?: string;
}) {
  return (
    <div className={cn("flex flex-col items-start gap-3", className)}>
      <div className="flex w-full flex-col gap-x-6 gap-y-2 sm:w-auto sm:flex-row sm:items-center">
        <Button href={primary.href} size="lg" className="w-full sm:w-auto" data-cta="primary" data-cta-surface={surface}>
          {primary.label}
        </Button>
        {secondary ? (
          <Button href={secondary.href} variant="text" arrow>
            {secondary.label}
          </Button>
        ) : null}
      </div>
      {note ? <div className="text-base text-fg-muted">{note}</div> : null}
    </div>
  );
}

import Link from "next/link";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/cn";
import type { CtaContract } from "@/lib/cta-contract";

/*
 * REZA; de CTA-eenheid uit het gedeelde contract v1 (13 september 2026).
 * Bestaat in dezelfde vorm op Legal (`src/components/patterns/CtaPair.tsx`
 * daar, `src/components/ui/CtaPair.tsx` hier — zelfde conventie als de
 * rest van elke site's `ui/`-map).
 *
 * Eén gouden primaire knop, één rustige tekstlink, één zin die zegt wat
 * er daarna gebeurt. Doordat elke oproep tot actie deze component
 * gebruikt in plaats van zelf een knoppenpaar te bouwen, kan een pagina
 * niet meer per ongeluk twee gouden knoppen naast elkaar zetten of de
 * vervolgstap weglaten.
 *
 * `data-cta` is de meethaak voor als AnalyticsConsent ooit gekoppeld
 * wordt aan deze knoppen — nu nog ongebruikt (zie het CTA-auditrapport
 * voor de reden), maar wel alvast consistent aanwezig, net als op Legal.
 */
export function CtaPair({
  contract,
  align = "start",
  showFollowUp = true,
  className,
}: {
  contract: CtaContract;
  align?: "start" | "center";
  showFollowUp?: boolean;
  className?: string;
}) {
  const centered = align === "center";

  return (
    <div className={cn(centered && "flex flex-col items-center", className)}>
      <div
        className={cn(
          "flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6",
          centered ? "items-center sm:justify-center" : "items-start",
        )}
      >
        <Button href={contract.primary.href} variant="primary" size="lg" data-cta="primary">
          {contract.primary.label}
        </Button>
        <Link href={contract.secondary.href} className="text-link" data-cta="secondary">
          {contract.secondary.label}
        </Link>
      </div>
      {showFollowUp ? (
        <p className={cn("mt-5 max-w-xl text-sm text-muted-foreground", centered && "text-center")}>
          {contract.followUp}
        </p>
      ) : null}
    </div>
  );
}

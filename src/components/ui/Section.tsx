import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

type SectionProps = HTMLAttributes<HTMLElement> & {
  /** "default" = normaal sectieritme, "tight" = kleinere afstand (bv. opeenvolgende gerelateerde secties). */
  rhythm?: "default" | "tight";
};

/**
 * Verticaal ritme tussen pagina-secties, vastgelegd als één token
 * (--space-section-y in globals.css) i.p.v. los herhaalde py-*-waarden
 * per pagina. Rendert een <section>, geen eigen breedte — combineer met
 * <Container> voor de horizontale marge.
 */
export function Section({ rhythm = "default", className, ...props }: SectionProps) {
  return (
    <section
      className={cn(rhythm === "tight" ? "section-y-tight" : "section-y", className)}
      {...props}
    />
  );
}

import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

/*
 * Signature editorial device (visuele-upgrade-ronde 2, 15-08-2026,
 * richting 9/10 — "haarscherpe typografische hiërarchie"). Playfair
 * Display, nooit cursief (zelfde regel als h1/h2), enige accent is de
 * gouden hairline-regel links — geen quote-marks-glyph, geen
 * achtergrondvulling, geen shadow/glow. Gebruikt uitsluitend zinnen die
 * al letterlijk in de dictionary staan (verbatim hergebruik van
 * goedgekeurde copy), nooit nieuw geformuleerde marketingtaal.
 */
export function PullQuote({ className, children, ...props }: HTMLAttributes<HTMLElement>) {
  return (
    <figure className={cn("border-l border-gold-hairline pl-6 sm:pl-8", className)} {...props}>
      <blockquote className="font-display text-3xl leading-[1.25] font-normal not-italic text-foreground">
        {children}
      </blockquote>
    </figure>
  );
}

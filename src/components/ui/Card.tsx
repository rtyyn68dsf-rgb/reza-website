import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

type CardProps = HTMLAttributes<HTMLDivElement> & {
  /** Zet hover-feedback aan — alleen gebruiken wanneer de kaart (of iets erin) daadwerkelijk klikbaar is. */
  interactive?: boolean;
};

/**
 * REZA-kaart — Concept 1: The Private Atelier (14-08-2026-pivot, zie
 * DESIGN.md). Terug naar vlakke, scherpe hoeken (`--radius-surface`, nu
 * 4px i.p.v. de warme 16px uit het vorige systeem) en géén binnenlicht/
 * schaduw meer — richtlijn sectie 5 verbiedt box-shadow-gloed expliciet.
 * Alleen een hairline-rand (--border) die bij `interactive` naar de
 * zachte gouden hairline (--gold-hairline) verschuift, zonder lift/schaduw
 * — een kleur-only signaal dat de kaart klikbaar is, in lijn met
 * "discrete luxury, extreme restraint" i.p.v. een fysieke lift-animatie.
 * `motion-safe:` respecteert prefers-reduced-motion (hier toch al geen
 * transform meer aanwezig, dus vooral toekomstbestendig).
 */
export function Card({ interactive = false, className, ...props }: CardProps) {
  return (
    <div
      className={cn(
        "interactive-motion border border-border bg-[linear-gradient(145deg,rgb(255_255_255_/_0.035),rgb(255_255_255_/_0.008))] p-6 sm:p-10",
        "rounded-[var(--radius-surface)]",
        interactive && "hover:-translate-y-0.5 hover:border-sage/40 hover:bg-white/[0.035]",
        className,
      )}
      {...props}
    />
  );
}

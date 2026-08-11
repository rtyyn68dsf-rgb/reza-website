import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

type CardProps = HTMLAttributes<HTMLDivElement> & {
  /** Zet hover-feedback aan — alleen gebruiken wanneer de kaart (of iets erin) daadwerkelijk klikbaar is. */
  interactive?: boolean;
};

/**
 * REZA-kaart. Sectie 7 van de REZA Website-briefing waarschuwde tegen
 * "overal afgeronde kaarten" — dit is dus nog steeds geen shadcn-achtige
 * `rounded-xl`-bubbel — maar de scherpe 2px-hoeken van de eerste versie
 * bleken in de praktijk juist het probleem: directe klantfeedback
 * (11 aug 2026) noemde precies deze "strakke vierkante blokken" te
 * blokkerig/koud. `--radius-surface` (zie globals.css) is het
 * compromis: net genoeg afronding om warm en editoriaal te ogen, geen
 * generieke rounded-2xl-kaart. Het dunne binnenlicht bovenaan geeft de
 * kaart hetzelfde "eigen materiaal"-gevoel als de knoppen, i.p.v. een
 * plat gekleurd vlak.
 *
 * Hover-lift is opt-in via `interactive`: animatie krijgt hier alleen een
 * plek omdat hij een functie heeft (state-feedback dat de kaart klikbaar
 * is) — niet omdat het "mooi lijkt" (emil-design-eng skill, "Should this
 * animate at all?"). `motion-safe:` respecteert prefers-reduced-motion.
 */
export function Card({ interactive = false, className, ...props }: CardProps) {
  return (
    <div
      className={cn(
        "interactive-motion border border-border bg-surface p-6 sm:p-8",
        "rounded-[var(--radius-surface)] shadow-[inset_0_1px_0_rgba(255,255,255,0.035)]",
        interactive &&
          "motion-safe:hover:-translate-y-0.5 hover:border-gold-border " +
            "hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.05),0_16px_40px_-20px_rgba(212,175,55,0.45)]",
        className,
      )}
      {...props}
    />
  );
}

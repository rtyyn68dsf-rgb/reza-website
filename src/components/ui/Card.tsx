import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

type CardProps = HTMLAttributes<HTMLDivElement> & {
  /** Zet hover-feedback aan — alleen gebruiken wanneer de kaart (of iets erin) daadwerkelijk klikbaar is. */
  interactive?: boolean;
};

/**
 * REZA-kaart. Bewust minimale afronding: sectie 7 van de REZA
 * Website-briefing noemt "overal afgeronde kaarten" expliciet als iets
 * wat de website NIET mag worden, dus dit is geen shadcn-achtige
 * `rounded-xl`-kaart maar een scherpe, editoriale vorm.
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
        "rounded-[2px]",
        interactive &&
          "motion-safe:hover:-translate-y-0.5 hover:border-gold-border " +
            "hover:shadow-[0_16px_40px_-20px_rgba(212,175,55,0.45)]",
        className,
      )}
      {...props}
    />
  );
}

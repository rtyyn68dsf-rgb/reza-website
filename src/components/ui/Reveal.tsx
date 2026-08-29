"use client";

import { useEffect, useRef, useState, type HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

type RevealProps = HTMLAttributes<HTMLElement> & {
  /** Vertraging in ms vóórdat de sectie zichtbaar wordt na intrede in viewport — voor een stagger-effect tussen opeenvolgende <Reveal>-elementen. Houd dit tussen 30-80ms per item (Tip #002). */
  delayMs?: number;
  /**
   * Welk element er gerenderd wordt. Standaard een `div`, maar binnen een
   * `<ul>`/`<ol>` moet dit `li` zijn: een `div` tussen de lijst en het
   * lijstitem is ongeldige HTML en levert twee serious WCAG-fouten op
   * (`list` en `listitem`, gevonden met axe-core op 21-08-2026). Voorheen
   * wikkelde `<Reveal>` op de homepage, Werkwijze en Over REZA een `<li>`
   * in een `<div>`; schermlezers kondigden die lijsten daardoor niet als
   * lijst aan.
   */
  as?: "div" | "li";
};

/**
 * Toont content met een subtiele fade/translateY-intrede zodra hij de
 * viewport binnenkomt (IntersectionObserver, één keer — "once", geen
 * herhaalde animatie bij terug-scrollen). Dit is bewust gereserveerd
 * voor sectie-niveau content op de homepage/overige pagina's (Fase 4-5),
 * niet voor UI-elementen die gebruikers tientallen keren per dag zien
 * (emil-design-eng skill, "Should this animate at all?").
 *
 * Reageert op prefers-reduced-motion via de CSS in globals.css (.reveal
 * laat dan translateY vallen, houdt alleen de fade).
 */
export function Reveal({ delayMs = 0, as: Component = "div", className, style, children, ...props }: RevealProps) {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2, rootMargin: "-10% 0px" },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <Component
      ref={ref as React.RefObject<HTMLDivElement & HTMLLIElement>}
      className={cn("reveal", visible && "reveal-visible", className)}
      style={{ transitionDelay: visible ? `${delayMs}ms` : "0ms", ...style }}
      {...props}
    >
      {children}
    </Component>
  );
}

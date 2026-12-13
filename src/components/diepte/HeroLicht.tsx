"use client";

import { useEffect, useRef } from "react";

/**
 * Goudlicht onder de aanwijzer in het eerste scherm. Alleen met een muis of trackpad; op een
 * telefoon staat het licht vast (zie `diepte.css` §3). Zonder JavaScript is er gewoon geen
 * meebewegend licht: de inhoud hangt er niet van af.
 */
export function HeroLicht() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const licht = ref.current;
    const gastheer = licht?.parentElement;
    if (!licht || !gastheer) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    let frame = 0;
    const volg = (event: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const vlak = licht.getBoundingClientRect();
        licht.style.setProperty("--mx", `${event.clientX - vlak.left}px`);
        licht.style.setProperty("--my", `${event.clientY - vlak.top}px`);
      });
    };
    gastheer.addEventListener("pointermove", volg, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      gastheer.removeEventListener("pointermove", volg);
    };
  }, []);

  return <div ref={ref} className="hero-licht" aria-hidden="true" />;
}

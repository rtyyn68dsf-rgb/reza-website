"use client";

import { useEffect, useRef } from "react";

/**
 * Een getal dat één keer oploopt bij het openen van het scherm (maatlat §2.4). Het echte
 * getal staat in de HTML en komt uit de data; zonder JavaScript of bij "beweging beperken"
 * staat het er direct. Gebruik alleen in het eerste scherm: er is bewust geen waarnemer die
 * op scrollen wacht.
 */
export function TelOp({ value, duration = 1100 }: { value: number; duration?: number }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || value < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const start = performance.now();
    let frame = 0;
    const tik = (nu: number) => {
      const t = Math.min(1, (nu - start) / duration);
      const zacht = 1 - Math.pow(1 - t, 3);
      el.textContent = String(Math.round(value * zacht));
      if (t < 1) frame = requestAnimationFrame(tik);
    };
    frame = requestAnimationFrame(tik);
    return () => {
      cancelAnimationFrame(frame);
      el.textContent = String(value);
    };
  }, [value, duration]);

  return <span ref={ref}>{value}</span>;
}

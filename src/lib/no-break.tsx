import type { ReactNode } from "react";

const TERMS = /(\d-op-\d|één-op-één|one-on-one|one-on-two)/gi;

/**
 * Houdt vaste begrippen als "1-op-1" en "1-op-2" bij elkaar: een kop die
 * afbreekt als "1-op- / 1" leest als een fout. Laat de tekens zelf ongemoeid
 * (geen niet-afbrekende koppeltekens in de copy, dus zoeken en voorlezen
 * werken zoals verwacht).
 */
export function noBreak(text: string): ReactNode[] {
  return text.split(TERMS).map((part, i) =>
    i % 2 === 1 ? (
      <span key={i} className="whitespace-nowrap">
        {part}
      </span>
    ) : (
      part
    ),
  );
}

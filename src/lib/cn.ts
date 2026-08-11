/**
 * Kleine class-name-joiner. Bewust geen `clsx`/`tailwind-merge`-dependency
 * toegevoegd voor dit ene doel (sectie 9: "geen grote dependency-stack als
 * die niet nodig is") — de website-componenten hebben geen conflicterende
 * Tailwind-classes die merge-logica nodig hebben, alleen voorwaardelijke
 * toevoegingen.
 */
export function cn(...values: Array<string | false | null | undefined>): string {
  return values.filter(Boolean).join(" ");
}

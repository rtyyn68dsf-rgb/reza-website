import { cn } from "@/lib/cn";

type PortraitFrameProps = {
  /** 1, 2 of 3 — welk van de drie voorgeschreven fotomomenten dit is. */
  index: 1 | 2 | 3;
  /** "[ FOTOGRAFIE ]" / "[ PHOTOGRAPHY ]" — uit dictionary.photography.eyebrowPrefix. */
  prefix: string;
  /** Korte scène-naam, bv. "Kracht & performance". */
  shortLabel: string;
  /** Exacte art-direction-instructie voor de fotoshoot. */
  caption: string;
  /** "portrait" (3:4, staand) of "wide" (4:3, liggend) — kies naar de plek in de layout. */
  aspect?: "portrait" | "wide";
  className?: string;
};

/**
 * Art-directed fotoplaceholder — geen fotoshoot-materiaal van Roberto
 * beschikbaar, en geen fotorealistische AI-portretten van een echte,
 * naam-gekoppelde persoon verzinnen (zie sessie 15-08-2026). In plaats
 * daarvan een premium leeg beeldkader dat exact aangeeft welke foto hier
 * hoort, zodat een fotograaf/Roberto dit later 1-op-1 kan vervangen door
 * een <Image>. Zie DESIGN.md, "Photography Placeholder System".
 *
 * Volgt de bestaande beeldkader-taal van Hero.tsx (radius-surface,
 * hairline-rand) en het bracket-labelpatroon van de hero-eyebrow
 * ("[ SYSTEM // … ]") — geen nieuwe visuele taal, alleen hergebruik.
 * Hoekmarkeringen en labeltekst zijn de enige gouden accenten (spaarzaam,
 * richtlijn "één accent per view"); de rand van het kader zelf blijft
 * neutrale hairline, net als elk ander beeld-/kaartkader in dit systeem.
 */
export function PortraitFrame({ index, prefix, shortLabel, caption, aspect = "portrait", className }: PortraitFrameProps) {
  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-[var(--radius-surface)] border border-border bg-surface",
        aspect === "portrait" ? "aspect-[3/4]" : "aspect-[4/3]",
        className,
      )}
    >
      <CornerBracket className="left-4 top-4" />
      <CornerBracket className="right-4 top-4 rotate-90" />
      <CornerBracket className="bottom-4 right-4 rotate-180" />
      <CornerBracket className="bottom-4 left-4 -rotate-90" />

      <div className="absolute inset-x-0 bottom-0 border-t border-divider bg-background/85 px-4 py-3 sm:px-5 sm:py-4">
        <p className="text-eyebrow !text-[0.6875rem]">
          [ {prefix} {index}/3 — {shortLabel} ]
        </p>
        <p className="mt-1.5 text-[0.8125rem] leading-relaxed text-subtle-foreground">{caption}</p>
      </div>
    </div>
  );
}

/** Eén hoek van de viewfinder-markering — vier stuks per kader, alleen kleur-accent, geen vulling/schaduw. */
function CornerBracket({ className }: { className?: string }) {
  return <span aria-hidden="true" className={cn("absolute h-5 w-5 border-l border-t border-gold-hairline", className)} />;
}

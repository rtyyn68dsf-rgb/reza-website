import { cn } from "@/lib/cn";

/**
 * "Vijf pijlers, één plan" als schema: vijf lijnen die samenkomen in één plan.
 * Pure HTML/CSS (geen afbeelding), dus schaalbaar, vertaalbaar en leesbaar
 * voor schermlezers als gewone lijst. Codeert inhoud: de pijlers worden samen
 * bekeken, ook als u voor één ervan binnenkomt.
 */
export function PillarSystem({
  pillars,
  planLabel,
  label,
  size = "sm",
  className,
}: {
  pillars: string[];
  planLabel: string;
  label: string;
  size?: "sm" | "lg";
  className?: string;
}) {
  const rowHeight = size === "lg" ? "2.75rem" : "2rem";
  return (
    <div className={cn("grid items-stretch", className)} style={{ gridTemplateColumns: "max-content 2.25rem minmax(0, 1fr)" }}>
      <ul aria-label={label} className="col-start-1 row-start-1 grid" style={{ gridAutoRows: rowHeight }}>
        {pillars.map((pillar) => (
          <li key={pillar} className={cn("flex items-center text-fg", size === "lg" ? "text-[1.0625rem]" : "text-small")}>
            {pillar}
          </li>
        ))}
      </ul>
      {/* Verbindingslijnen: per pijler een horizontaal stuk, plus de verticale verzamellijn. */}
      <div aria-hidden="true" className="relative col-start-2 row-start-1 grid" style={{ gridAutoRows: rowHeight }}>
        {pillars.map((pillar) => (
          <span key={pillar} className="self-center ml-3 h-px bg-rule-strong" />
        ))}
        <span className="absolute right-0 w-px bg-rule-strong" style={{ top: `calc(${rowHeight} / 2)`, bottom: `calc(${rowHeight} / 2)` }} />
      </div>
      <div className="col-start-3 row-start-1 flex items-center">
        <span aria-hidden="true" className="h-px w-5 bg-gold" />
        <span className={cn("ml-2 font-display text-gold", size === "lg" ? "text-h3" : "text-[1.1875rem]")}>{planLabel}</span>
      </div>
    </div>
  );
}

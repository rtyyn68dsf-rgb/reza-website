import type { ReactNode } from "react";
import type { Rating } from "@/data/studies";
import { cn } from "@/lib/cn";

/**
 * Verdeling van de bibliotheek naar bewijskracht (A–D), uit de data.
 * Eén horizontale balk met segmenten in afnemende sterkte van goud naar
 * neutraal, gescheiden door een naad in de achtergrondkleur; elk segment heeft
 * daaronder letter, label en aantal in tekst, zodat de betekenis nooit alleen
 * in kleur zit.
 */
const tone: Record<Rating, string> = {
  A: "bg-evidence-a",
  B: "bg-evidence-b",
  C: "bg-evidence-c",
  D: "bg-evidence-d",
};

export function EvidenceDistribution({
  data,
  labels,
  caption,
  className,
}: {
  data: Array<{ grade: Rating; count: number }>;
  labels: Record<Rating, string>;
  /** Tekst, of een link naar de uitleg van de schaal. */
  caption: ReactNode;
  className?: string;
}) {
  const total = data.reduce((sum, d) => sum + d.count, 0) || 1;
  return (
    <figure className={cn("w-full", className)}>
      <figcaption className="label">{caption}</figcaption>
      <div aria-hidden="true" className="draw-in-view mt-3 flex h-3 w-full gap-[2px] overflow-hidden">
        {data.map((d) =>
          d.count > 0 ? <span key={d.grade} className={cn("staaf h-full", tone[d.grade])} style={{ flexGrow: d.count, flexBasis: 0, minWidth: 3 }} /> : null,
        )}
      </div>
      <dl className="mt-3 grid grid-cols-1 gap-y-1.5">
        {data.map((d) => (
          <div key={d.grade} className="flex items-baseline justify-between gap-3 text-small">
            <dt className="flex min-w-0 items-baseline gap-2 text-fg-muted">
              <span aria-hidden="true" className={cn("inline-block h-2 w-2 shrink-0 self-center", tone[d.grade])} />
              <span className="font-semibold text-fg">{d.grade}</span>
              <span>{labels[d.grade]}</span>
            </dt>
            <dd className="numerals shrink-0 text-fg">
              {d.count}
              <span className="sr-only"> ({Math.round((d.count / total) * 100)}%)</span>
            </dd>
          </div>
        ))}
      </dl>
    </figure>
  );
}

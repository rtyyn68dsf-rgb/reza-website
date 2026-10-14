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
  caption: string;
  className?: string;
}) {
  const total = data.reduce((sum, d) => sum + d.count, 0) || 1;
  return (
    <figure className={cn("w-full", className)}>
      <figcaption className="label">{caption}</figcaption>
      <div aria-hidden="true" className="mt-3 flex h-3 w-full gap-[2px] overflow-hidden">
        {data.map((d) =>
          d.count > 0 ? <span key={d.grade} className={cn("h-full", tone[d.grade])} style={{ flexGrow: d.count, flexBasis: 0, minWidth: 3 }} /> : null,
        )}
      </div>
      <dl className="mt-3 grid grid-cols-2 gap-x-6 gap-y-2 sm:grid-cols-4">
        {data.map((d) => (
          <div key={d.grade} className="flex items-baseline gap-2 text-small">
            <dt className="flex items-baseline gap-2 text-fg-muted">
              <span aria-hidden="true" className={cn("inline-block h-2 w-2 translate-y-[-1px]", tone[d.grade])} />
              <span className="font-semibold text-fg">{d.grade}</span>
              <span>{labels[d.grade]}</span>
            </dt>
            <dd className="numerals ml-auto text-fg sm:ml-0">
              {d.count}
              <span className="sr-only"> ({Math.round((d.count / total) * 100)}%)</span>
            </dd>
          </div>
        ))}
      </dl>
    </figure>
  );
}

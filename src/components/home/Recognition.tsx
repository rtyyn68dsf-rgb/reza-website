import type { Dictionary } from "@/i18n/dictionaries/nl";
import { Chapter } from "@/components/ui/Chapter";

/**
 * Hoofdstuk 2 — herkenning. Eén redactioneel blok: links de kop en de lead,
 * rechts drie korte notities met een haarlijn erboven. Geen kaarten.
 */
export function Recognition({ dictionary }: { dictionary: Dictionary }) {
  const { forWho } = dictionary.home;
  return (
    <Chapter ruled aria-labelledby="herkenning">
      <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-20">
        <div>
          <p className="label">{forWho.eyebrow}</p>
          <h2 id="herkenning" className="mt-3 max-w-[18ch]">
            {forWho.title}
          </h2>
          <p className="mt-5 measure text-fg-muted">{forWho.lead}</p>
        </div>
        <ul className="grid gap-8 self-end">
          {forWho.points.map((point) => (
            <li key={point.title} className="rule-t pt-5">
              <h3 className="text-h4">{point.title}</h3>
              <p className="mt-2 text-fg-muted">{point.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </Chapter>
  );
}

import { cn } from "@/lib/cn";

type FormatItem = { ratio: string; title: string; description: string };

/**
 * 1-op-1 en 1-op-2 met de verhouding als feitelijk beeldanker ("1:1", "1:2").
 * Twee kolommen naast elkaar, gescheiden door een haarlijn; geen kaarten.
 * Hergebruikt op de homepage en op /begeleiding.
 */
export function FormatPair({ items, className }: { items: FormatItem[]; className?: string }) {
  return (
    <ul className={cn("grid border-t border-rule sm:grid-cols-2", className)}>
      {items.map((item, i) => (
        <li key={item.title} className={cn("pt-6 pb-2 sm:pt-8", i > 0 && "mt-6 border-t border-rule sm:mt-0 sm:border-t-0 sm:border-l sm:pl-10")}>
          <p aria-hidden="true" className="numerals font-display text-numeral text-fg">
            {item.ratio}
          </p>
          <h3 className="mt-4 text-h3">{item.title}</h3>
          <p className="mt-2 max-w-[34ch] text-fg-muted">{item.description}</p>
        </li>
      ))}
    </ul>
  );
}

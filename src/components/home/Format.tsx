import { cn } from "@/lib/cn";

type FormatItem = { ratio: string; title: string; description: string };

/**
 * 1-op-1 en 1-op-2 met de verhouding als feitelijk beeldanker ("1:1", "1:2").
 * Altijd twee kolommen naast elkaar (ook op mobiel), gescheiden door een
 * haarlijn; geen kaarten. Hergebruikt op de homepage en op /begeleiding.
 */
export function FormatPair({ items, className }: { items: FormatItem[]; className?: string }) {
  return (
    <ul className={cn("grid grid-cols-2 border-t border-rule", className)}>
      {items.map((item, i) => (
        <li key={item.title} className={cn("pb-2 pt-5 sm:pt-8", i > 0 ? "border-l border-rule pl-4 sm:pl-10" : "pr-4 sm:pr-10")}>
          <p aria-hidden="true" className="numerals font-display text-h1 text-fg">
            {item.ratio}
          </p>
          <h3 className="mt-3 text-h4 sm:mt-4 sm:text-h3">{item.title}</h3>
          <p className="mt-2 max-w-[34ch] text-small text-fg-muted sm:text-body">{item.description}</p>
        </li>
      ))}
    </ul>
  );
}

import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

type ChapterProps = HTMLAttributes<HTMLElement> & {
  /** "canvas" = obsidiaan (standaard), "sheet" = één stap lichter, voor het hoofdstuk dat moet opvallen. */
  tone?: "canvas" | "sheet";
  /** Eén haarlijn boven het hoofdstuk, i.p.v. een kader eromheen. */
  ruled?: boolean;
  /** Krapper verticaal ritme, voor een hoofdstuk dat direct op het vorige aansluit. */
  tight?: boolean;
  as?: "section" | "div";
};

/**
 * Eén hoofdstuk van een pagina: vast verticaal ritme (`--chapter-y`) en een
 * paginabrede kolom. Inhoud is altijd direct zichtbaar — er bestaat geen
 * scroll-reveal meer in dit systeem.
 */
export function Chapter({ tone = "canvas", ruled = false, tight = false, as: Tag = "section", className, children, ...props }: ChapterProps) {
  return (
    <Tag
      className={cn(
        tight ? "py-[calc(var(--chapter-y)*0.6)]" : ruled ? "pb-[var(--chapter-y)]" : "chapter",
        tone === "sheet" && "bg-sheet",
        className,
      )}
      {...props}
    >
      <div className={cn("page-wrap", ruled && "rule-t pt-[calc(var(--chapter-y)*0.85)]")}>{children}</div>
    </Tag>
  );
}

"use client";

import { useMemo, useState } from "react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/nl";
import { pillarOrder, type Pillar, type Study } from "@/data/studies";
import { ResearchCard } from "@/components/research/ResearchCard";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";

type ResearchLibraryProps = {
  studies: Study[];
  locale: Locale;
  onderzoeken: Dictionary["onderzoeken"];
};

type FilterValue = Pillar | "alles";

/**
 * Clientside pijlerfilter voor de evidence library (content-pack/07,
 * sectie F3: "filters op de onderzoekspagina vragen om clientside
 * state" — de enige plek in deze contentrevisie die tot een functionele
 * wijziging leidt). Filtert de al server-side gerenderde 160 studies,
 * geen extra databron nodig.
 */
export function ResearchLibrary({ studies, locale, onderzoeken }: ResearchLibraryProps) {
  const [filter, setFilter] = useState<FilterValue>("alles");

  const filtered = useMemo(
    () => (filter === "alles" ? studies : studies.filter((s) => s.pillar === filter)),
    [studies, filter],
  );

  const countLabel = `${filtered.length} ${filtered.length === 1 ? onderzoeken.countSuffixSingular : onderzoeken.countSuffixPlural}`;

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="group" aria-label={onderzoeken.library.title}>
        <FilterButton active={filter === "alles"} onClick={() => setFilter("alles")}>
          {onderzoeken.filterAllLabel}
        </FilterButton>
        {pillarOrder.map((pillar) => (
          <FilterButton key={pillar} active={filter === pillar} onClick={() => setFilter(pillar)}>
            {onderzoeken.pillarLabels[pillar]}
          </FilterButton>
        ))}
      </div>

      <p className="mt-4 text-[0.8125rem] text-subtle-foreground" aria-live="polite">
        {countLabel}
      </p>

      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        {filtered.map((study, i) => (
          <Reveal key={study.slug} delayMs={(i % 6) * 50}>
            <ResearchCard
              study={study}
              locale={locale}
              pillarLabel={onderzoeken.pillarLabels[study.pillar]}
              labels={onderzoeken.studyLabels}
            />
          </Reveal>
        ))}
      </div>
    </div>
  );
}

function FilterButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "interactive-motion rounded-[var(--radius-control)] border px-4 py-2 text-[0.8125rem] font-medium",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        active
          ? "border-gold-border bg-gold/10 text-gold"
          : "border-border bg-surface/60 text-muted-foreground hover:border-gold-border hover:text-gold",
      )}
    >
      {children}
    </button>
  );
}

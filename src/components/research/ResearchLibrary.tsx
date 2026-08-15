"use client";

import { useMemo, useState } from "react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/nl";
import { pillarOrder, type Pillar, type Rating, type Study } from "@/data/studies";
import { ResearchCard } from "@/components/research/ResearchCard";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";

type ResearchLibraryProps = {
  studies: Study[];
  locale: Locale;
  onderzoeken: Dictionary["onderzoeken"];
};

type FilterValue = Pillar | "alles";
type LevelFilterValue = Rating | "alles";

const ratingOrder: Rating[] = ["A", "B", "C", "D"];

/**
 * Clientside pijlerfilter voor de evidence library (content-pack/07,
 * sectie F3: "filters op de onderzoekspagina vragen om clientside
 * state" — de enige plek in deze contentrevisie die tot een functionele
 * wijziging leidt). Filtert de al server-side gerenderde 160 studies,
 * geen extra databron nodig.
 *
 * 14-08-2026-pivot (richtlijn sectie 4, zie DESIGN.md): grid van kaarten
 * vervangen door een doorlopende bibliografische index-lijst met een
 * kolomkop en 1px-scheidingslijnen; filtertabs zijn nu tekst-only links
 * met een gouden bolletje als actieve indicator i.p.v. omkaderde knoppen.
 * `catalogIndex` houdt de rijnummering vast aan de ongefilterde
 * volgorde — een studie behoudt haar nummer ongeacht welk filter actief
 * is, zoals in een echte bibliografie.
 */
export function ResearchLibrary({ studies, locale, onderzoeken }: ResearchLibraryProps) {
  const [filter, setFilter] = useState<FilterValue>("alles");
  const [levelFilter, setLevelFilter] = useState<LevelFilterValue>("alles");

  const catalogIndex = useMemo(() => {
    const map = new Map<string, number>();
    studies.forEach((s, i) => map.set(s.slug, i + 1));
    return map;
  }, [studies]);

  /** Graad -> volledige omschrijving (bv. "A" -> "Hoog vertrouwen"), voor de EvidenceBadge op elke rij. */
  const ratingLabels = useMemo(() => {
    const map = new Map<Rating, string>();
    onderzoeken.ratings.forEach((r) => map.set(r.grade as Rating, r.label));
    return map;
  }, [onderzoeken.ratings]);

  const filtered = useMemo(
    () =>
      studies
        .filter((s) => filter === "alles" || s.pillar === filter)
        .filter((s) => levelFilter === "alles" || s.rating === levelFilter),
    [studies, filter, levelFilter],
  );

  const countLabel = `${filtered.length} ${filtered.length === 1 ? onderzoeken.countSuffixSingular : onderzoeken.countSuffixPlural}`;

  return (
    <div>
      <div className="flex flex-wrap gap-x-6 gap-y-3" role="group" aria-label={onderzoeken.library.title}>
        <FilterTab active={filter === "alles"} onClick={() => setFilter("alles")}>
          {onderzoeken.filterAllLabel}
        </FilterTab>
        {pillarOrder.map((pillar) => (
          <FilterTab key={pillar} active={filter === pillar} onClick={() => setFilter(pillar)}>
            {onderzoeken.pillarLabels[pillar]}
          </FilterTab>
        ))}
      </div>

      {/*
       * Tweede, evidence-niveau-filter (Science Space-verfijning,
       * 15-08-2026) — bewust een aparte, kleinere rij onder de
       * pijlerfilter (eigen eyebrow-label "Niveau") i.p.v. samen te
       * voegen tot één groep: het zijn twee onafhankelijke, AND-
       * gecombineerde assen (onderwerp × bewijskracht), en dat moet ook
       * visueel gescheiden blijven voor scanbaarheid.
       */}
      <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3" role="group" aria-label={onderzoeken.filterLevelLabel}>
        <span className="text-eyebrow !text-[0.6875rem] text-subtle-foreground">{onderzoeken.filterLevelLabel}</span>
        <FilterTab active={levelFilter === "alles"} onClick={() => setLevelFilter("alles")}>
          {onderzoeken.filterAllLabel}
        </FilterTab>
        {ratingOrder.map((rating) => (
          <FilterTab key={rating} active={levelFilter === rating} onClick={() => setLevelFilter(rating)}>
            {rating}
          </FilterTab>
        ))}
      </div>

      <p className="mt-4 text-[0.8125rem] text-subtle-foreground" aria-live="polite">
        {countLabel}
      </p>

      {/* Kolomkop van de index — alleen op desktop, mobiel toont elke rij haar eigen labels. */}
      <div className="mt-8 hidden border-b border-divider pb-3 text-eyebrow !text-[0.6875rem] text-subtle-foreground sm:grid sm:grid-cols-[4.5rem_1fr_14rem] sm:gap-x-8">
        <span>{onderzoeken.library.columnId}</span>
        <span>{onderzoeken.library.columnTitle}</span>
        <span className="text-right">{onderzoeken.library.columnJournal}</span>
      </div>

      <div className="sm:mt-0">
        {filtered.map((study, i) => (
          <Reveal key={study.slug} delayMs={(i % 8) * 40}>
            <ResearchCard
              study={study}
              locale={locale}
              pillarLabel={onderzoeken.pillarLabels[study.pillar]}
              labels={onderzoeken.studyLabels}
              ratingLabel={ratingLabels.get(study.rating) ?? study.rating}
              index={catalogIndex.get(study.slug) ?? i + 1}
            />
          </Reveal>
        ))}
      </div>
    </div>
  );
}

/**
 * Minimalistische tekst-only filtertab met een gouden bolletje als actieve
 * indicator (richtlijn sectie 4: "active indicator dot") i.p.v. de
 * eerdere omkaderde pil-knop.
 */
function FilterTab({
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
        "interactive-motion flex items-center gap-2 border-0 bg-transparent px-0 py-1 text-[0.8125rem] font-medium uppercase tracking-[0.06em]",
        "focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        active ? "text-gold" : "text-muted-foreground hover:text-foreground",
      )}
    >
      <span
        aria-hidden="true"
        className={cn("h-1 w-1 rounded-full bg-gold transition-opacity duration-150", active ? "opacity-100" : "opacity-0")}
      />
      {children}
    </button>
  );
}

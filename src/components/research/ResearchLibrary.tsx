"use client";

import { useCallback, useEffect, useId, useMemo, useRef, useState } from "react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/nl";
import { pillarOrder, ratingOrder, type Pillar, type Rating } from "@/data/study-taxonomy";
import type { StudySummary } from "@/data/studies";
import { ResearchCard } from "@/components/research/ResearchCard";
import { Button } from "@/components/ui/Button";
import { StateMessage } from "@/components/ui/StateMessage";
import { PAGE_SIZE, libraryPagePath } from "@/lib/library-pages";
import { cn } from "@/lib/cn";

type ResearchLibraryProps = {
  studies: StudySummary[];
  page?: number;
  locale: Locale;
  onderzoeken: Dictionary["onderzoeken"];
};

type PillarFilter = Pillar | "alles";
type RatingFilter = Rating | "alles";
type SortValue = "newest" | "oldest" | "evidence" | "alpha";

/**
 * Zoeken en filteren in de onderzoeksbibliotheek.
 *
 * Redesign 14-10-2026: de lijst staat nu in de statische HTML. Voorheen las
 * dit component de filterstand met `useSearchParams` binnen een `<Suspense>`;
 * Next.js rendert zo'n boom op een vooraf gegenereerde pagina volledig aan de
 * clientkant, waardoor de pagina zonder JavaScript (en voor elke crawler die
 * geen JS draait) alleen een skelet toonde. Nu rendert de server de eerste 25
 * publicaties in de standaardvolgorde en leest de browser na het laden de
 * querystring uit (`?q=&pijler=&niveau=&leeslaag=&nieuw=&sortering=`).
 *
 * Behouden: vrij zoeken (diakriet-ongevoelig), pijlerfilter, bewijskracht,
 * leeslaag, "nieuw deze ronde", sortering, actieve filters met één klik weg,
 * deelbare URL, sneltoets "/" en Escape.
 */
export function ResearchLibrary({ studies, locale, onderzoeken, page = 1 }: ResearchLibraryProps) {
  const controls = onderzoeken.controls;
  const searchInputId = useId();
  const searchInputRef = useRef<HTMLInputElement>(null);

  const [query, setQuery] = useState("");
  const [pillar, setPillar] = useState<PillarFilter>("alles");
  const [rating, setRating] = useState<RatingFilter>("alles");
  const [readableOnly, setReadableOnly] = useState(false);
  const [nieuwOnly, setNieuwOnly] = useState(false);
  const [sort, setSort] = useState<SortValue>("newest");
  const [visible, setVisible] = useState(PAGE_SIZE);
  const [hydratedFromUrl, setHydratedFromUrl] = useState(false);

  // Beginstand uit de adresbalk, één keer na het laden.
  useEffect(() => {
    const initial = readParams(new URLSearchParams(window.location.search));
    /* eslint-disable react-hooks/set-state-in-effect -- eenmalige synchronisatie met de URL na hydratatie */
    setQuery(initial.query);
    setPillar(initial.pillar);
    setRating(initial.rating);
    setReadableOnly(initial.readableOnly);
    setNieuwOnly(initial.nieuwOnly);
    setSort(initial.sort);
    setHydratedFromUrl(true);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);

  // Terug naar de eerste pagina zodra de selectie wijzigt.
  const selectionKey = `${query} ${pillar} ${rating} ${readableOnly} ${nieuwOnly} ${sort}`;
  const [prevSelectionKey, setPrevSelectionKey] = useState(selectionKey);
  if (selectionKey !== prevSelectionKey) {
    setPrevSelectionKey(selectionKey);
    setVisible(PAGE_SIZE);
  }

  // Sneltoets "/" springt naar het zoekveld.
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      const tag = document.activeElement?.tagName;
      if (event.key === "/" && tag !== "INPUT" && tag !== "TEXTAREA" && tag !== "SELECT") {
        event.preventDefault();
        searchInputRef.current?.focus();
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Actieve stand terugschrijven naar de URL (deelbaar), zonder navigatie.
  useEffect(() => {
    if (!hydratedFromUrl) return;
    const params = new URLSearchParams(window.location.search);
    const set = (key: string, value: string, fallback: string) => {
      if (value === fallback) params.delete(key);
      else params.set(key, value);
    };
    set("q", query.trim(), "");
    set("pijler", pillar, "alles");
    set("niveau", rating, "alles");
    set("leeslaag", readableOnly ? "ja" : "", "");
    set("nieuw", nieuwOnly ? "ja" : "", "");
    set("sortering", sort, "newest");
    const search = params.toString();
    const next = `${window.location.pathname}${search ? `?${search}` : ""}`;
    if (next !== `${window.location.pathname}${window.location.search}`) {
      window.history.replaceState(null, "", next);
    }
  }, [hydratedFromUrl, query, pillar, rating, readableOnly, nieuwOnly, sort]);

  const searchIndex = useMemo(() => {
    const map = new Map<string, string>();
    for (const s of studies) {
      map.set(s.slug, normalize([s.plainTitle, s.topic, s.verdict, s.summary, s.firstAuthor, s.journal, String(s.year)].filter(Boolean).join(" ")));
    }
    return map;
  }, [studies]);

  const pillarCounts = useMemo(() => {
    const counts = new Map<Pillar, number>();
    for (const s of studies) counts.set(s.pillar, (counts.get(s.pillar) ?? 0) + 1);
    return counts;
  }, [studies]);

  const filtered = useMemo(() => {
    const terms = normalize(query).split(/\s+/).filter(Boolean);
    const result = studies.filter((s) => {
      if (pillar !== "alles" && s.pillar !== pillar) return false;
      if (rating !== "alles" && s.rating !== rating) return false;
      if (readableOnly && !s.verdict) return false;
      if (nieuwOnly && !s.isNieuw) return false;
      if (terms.length === 0) return true;
      const haystack = searchIndex.get(s.slug) ?? "";
      return terms.every((t) => haystack.includes(t));
    });
    const collator = new Intl.Collator(locale);
    const titleOf = (s: StudySummary) => s.plainTitle || s.topic;
    return result.sort((a, b) => {
      switch (sort) {
        case "oldest":
          return a.year - b.year || collator.compare(titleOf(a), titleOf(b));
        case "evidence":
          return ratingOrder.indexOf(a.rating) - ratingOrder.indexOf(b.rating) || b.year - a.year;
        case "alpha":
          return collator.compare(titleOf(a), titleOf(b));
        case "newest":
        default:
          return b.year - a.year || collator.compare(titleOf(a), titleOf(b));
      }
    });
  }, [studies, searchIndex, query, pillar, rating, readableOnly, nieuwOnly, sort, locale]);

  const nieuwCount = useMemo(() => studies.filter((s) => s.isNieuw).length, [studies]);
  const hasFilters = query.trim() !== "" || pillar !== "alles" || rating !== "alles" || readableOnly || nieuwOnly || sort !== "newest";

  const offset = hasFilters ? 0 : (page - 1) * PAGE_SIZE;
  const shown = filtered.slice(offset, offset + (hasFilters ? visible : PAGE_SIZE));

  const reset = useCallback(() => {
    setQuery("");
    setPillar("alles");
    setRating("alles");
    setReadableOnly(false);
    setNieuwOnly(false);
    setSort("newest");
  }, []);

  const countLabel = `${filtered.length} ${filtered.length === 1 ? onderzoeken.countSuffixSingular : onderzoeken.countSuffixPlural}`;
  const showingLabel = controls.showingCount.replace("{shown}", String(shown.length)).replace("{total}", String(filtered.length));
  const sortOptions = [
    { value: "newest", label: controls.sortNewest },
    { value: "oldest", label: controls.sortOldest },
    { value: "evidence", label: controls.sortEvidence },
    { value: "alpha", label: controls.sortAlpha },
  ];
  const ratingLabelOf = (grade: Rating) => onderzoeken.ratings.find((r) => r.grade === grade)?.label ?? grade;

  return (
    <div>
      {/* Zoeken */}
      <label htmlFor={searchInputId} className="block font-semibold text-fg">
        {controls.searchLabel}
      </label>
      <div className="relative mt-2">
        <input
          ref={searchInputRef}
          id={searchInputId}
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Escape") setQuery("");
          }}
          placeholder={controls.searchPlaceholder}
          autoComplete="off"
          enterKeyHint="search"
          className="block h-[3.25rem] w-full rounded-[var(--radius-control)] border border-rule-strong bg-background pl-12 pr-12 text-[1.0625rem] text-fg placeholder:text-fg-subtle transition-colors duration-[160ms] focus-visible:border-gold [&::-webkit-search-cancel-button]:appearance-none"
        />
        <SearchGlyph />
        {query ? (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              searchInputRef.current?.focus();
            }}
            aria-label={controls.searchClear}
            className="absolute right-1 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center text-fg-muted [@media(hover:hover)_and_(pointer:fine)]:hover:text-fg"
          >
            <span aria-hidden="true" className="text-xl leading-none">×</span>
          </button>
        ) : (
          <kbd aria-hidden="true" title={controls.shortcutHint} className="pointer-events-none absolute right-4 top-1/2 hidden -translate-y-1/2 border border-rule px-1.5 font-sans text-meta text-fg-subtle sm:block">
            /
          </kbd>
        )}
      </div>

      {/* Pijlers */}
      <div className="mt-6" role="group" aria-label={controls.pillarLabel}>
        <p className="label" aria-hidden="true">{controls.pillarLabel}</p>
        <div className="mt-1 flex flex-wrap gap-x-1 border-b border-rule">
          <FilterTab active={pillar === "alles"} onClick={() => setPillar("alles")}>
            {onderzoeken.filterAllLabel} <span className="numerals text-fg-subtle">{studies.length}</span>
          </FilterTab>
          {pillarOrder.map((p) => (
            <FilterTab key={p} active={pillar === p} onClick={() => setPillar(p)}>
              {onderzoeken.pillarLabels[p]} <span className="numerals text-fg-subtle">{pillarCounts.get(p) ?? 0}</span>
            </FilterTab>
          ))}
        </div>
      </div>

      {/* Leeslaag, nieuw, bewijskracht, sortering */}
      <div className="mt-6 grid gap-5 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
        <div className="flex flex-wrap gap-x-6 gap-y-2">
          <Toggle active={readableOnly} onClick={() => setReadableOnly((value) => !value)}>
            {controls.readableOnly}
          </Toggle>
          {nieuwCount > 0 ? (
            <Toggle active={nieuwOnly} onClick={() => setNieuwOnly((value) => !value)}>
              {controls.newOnly.replace("{count}", String(nieuwCount))}
            </Toggle>
          ) : null}
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:flex lg:gap-5">
          <SelectField
            label={controls.ratingLabel}
            value={rating}
            onChange={(value) => setRating(value as RatingFilter)}
            options={[{ value: "alles", label: controls.ratingAll }, ...ratingOrder.map((grade) => ({ value: grade, label: `${grade} · ${ratingLabelOf(grade)}` }))]}
          />
          <SelectField label={controls.sortLabel} value={sort} onChange={(value) => setSort(value as SortValue)} options={sortOptions} />
        </div>
      </div>

      {/* Actieve filters */}
      {hasFilters ? (
        <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-rule pt-4" aria-label={controls.activeFiltersLabel}>
          <span className="mr-1 text-meta text-fg-subtle">{controls.activeFiltersLabel}:</span>
          {query.trim() ? <FilterChip label={`"${query.trim()}"`} onRemove={() => setQuery("")} removeLabel={`${controls.clearFilter}: ${query.trim()}`} /> : null}
          {pillar !== "alles" ? (
            <FilterChip label={onderzoeken.pillarLabels[pillar]} onRemove={() => setPillar("alles")} removeLabel={`${controls.clearFilter}: ${onderzoeken.pillarLabels[pillar]}`} />
          ) : null}
          {rating !== "alles" ? (
            <FilterChip label={`${controls.ratingLabel} ${rating}`} onRemove={() => setRating("alles")} removeLabel={`${controls.clearFilter}: ${controls.ratingLabel} ${rating}`} />
          ) : null}
          {readableOnly ? (
            <FilterChip label={controls.readableChip} onRemove={() => setReadableOnly(false)} removeLabel={`${controls.clearFilter}: ${controls.readableChip.toLowerCase()}`} />
          ) : null}
          {nieuwOnly ? (
            <FilterChip label={controls.newChip} onRemove={() => setNieuwOnly(false)} removeLabel={`${controls.clearFilter}: ${controls.newChip.toLowerCase()}`} />
          ) : null}
          {sort !== "newest" ? (
            <FilterChip label={sortOptions.find((s) => s.value === sort)?.label ?? sort} onRemove={() => setSort("newest")} removeLabel={`${controls.clearFilter}: ${sort}`} />
          ) : null}
          <button type="button" onClick={reset} className="ml-auto inline-flex min-h-11 items-center text-small font-semibold text-fg underline decoration-rule-strong underline-offset-4">
            {controls.clearAll}
          </button>
        </div>
      ) : null}

      {/* Telling (live region) */}
      <p className="mt-6 text-small text-fg-subtle" role="status" aria-live="polite">
        <span className="font-semibold text-fg">{countLabel}</span>
        {filtered.length > shown.length ? <span> · {showingLabel}</span> : null}
      </p>

      {filtered.length === 0 ? (
        <StateMessage
          kind="empty"
          className="mt-8"
          title={controls.emptyTitle}
          action={
            <Button type="button" variant="secondary" onClick={reset}>
              {controls.reset}
            </Button>
          }
        >
          <p>{controls.emptyBody}</p>
          {query ? (
            <p className="mt-1 text-small text-fg-subtle">
              {controls.queryLabel}: &quot;{query}&quot;
            </p>
          ) : null}
        </StateMessage>
      ) : (
        <>
          <div className="mt-4 hidden border-b border-rule pb-3 text-meta font-semibold text-fg-subtle md:grid md:grid-cols-[4.5rem_minmax(0,1fr)_14rem] md:gap-x-8">
            <span>{onderzoeken.library.columnId}</span>
            <span>{onderzoeken.library.columnTitle}</span>
            <span className="text-right">{onderzoeken.library.columnJournal}</span>
          </div>
          <ul className="border-t border-rule md:border-t-0">
            {shown.map((study) => (
              <li key={study.slug}>
                <ResearchCard
                  study={study}
                  locale={locale}
                  pillarLabel={onderzoeken.pillarLabels[study.pillar]}
                  labels={onderzoeken.studyLabels}
                  newLabel={controls.newBadge}
                  ratingLabel={ratingLabelOf(study.rating)}
                />
              </li>
            ))}
          </ul>
          {!hasFilters && filtered.length > PAGE_SIZE ? (
            <nav className="mt-8 flex flex-wrap gap-4" aria-label={locale === "nl" ? "Bibliotheekpagina’s" : "Library pages"}>
              {Array.from({ length: Math.ceil(filtered.length / PAGE_SIZE) }, (_, i) => (
                <a key={i} className="link inline-flex min-h-11 min-w-11 items-center justify-center p-2" aria-current={page === i + 1 ? "page" : undefined} href={`/${locale}${libraryPagePath(i + 1)}#bibliotheek`}>{i + 1}</a>
              ))}
            </nav>
          ) : null}
          {hasFilters && filtered.length > shown.length ? (
            <div className="mt-10 flex flex-col items-start gap-3 sm:items-center">
              <Button type="button" variant="secondary" onClick={() => setVisible((v) => v + PAGE_SIZE)}>
                {controls.showMore}
              </Button>
              <p className="text-small text-fg-subtle">{showingLabel}</p>
            </div>
          ) : null}
        </>
      )}
    </div>
  );
}

/** Leest en valideert de bibliotheekstand uit de querystring. */
function readParams(params: URLSearchParams) {
  const p = params.get("pijler");
  const r = params.get("niveau");
  const s = params.get("sortering");
  return {
    query: params.get("q") ?? "",
    pillar: (p && (pillarOrder as readonly string[]).includes(p) ? p : "alles") as PillarFilter,
    rating: (r && (ratingOrder as readonly string[]).includes(r) ? r : "alles") as RatingFilter,
    sort: (s === "oldest" || s === "evidence" || s === "alpha" ? s : "newest") as SortValue,
    readableOnly: params.get("leeslaag") === "ja",
    nieuwOnly: params.get("nieuw") === "ja",
  };
}

/** Diakriet-ongevoelige, hoofdletterloze normalisatie voor de zoekindex. */
function normalize(value: string): string {
  return value.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();
}

/** Pijlertab: actieve staat via onderstreping, gewicht en `aria-pressed` — nooit alleen kleur. */
function FilterTab({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "-mb-px inline-flex min-h-11 items-center gap-1.5 border-b-2 px-2 text-small transition-colors duration-[160ms]",
        active ? "border-gold font-semibold text-fg" : "border-transparent text-fg-muted [@media(hover:hover)_and_(pointer:fine)]:hover:text-fg",
      )}
    >
      {children}
    </button>
  );
}

/** Aan/uit-filter met een vinkvak, zodat de staat ook zonder kleur leesbaar is. */
function Toggle({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button type="button" onClick={onClick} aria-pressed={active} className="inline-flex min-h-11 items-center gap-2.5 text-small text-fg">
      <span aria-hidden="true" className={cn("flex h-5 w-5 items-center justify-center rounded-[2px] border", active ? "border-gold bg-gold text-background" : "border-rule-strong")}>
        {active ? (
          <svg viewBox="0 0 12 12" className="h-3 w-3" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M2.5 6.2 5 8.5l4.5-5" />
          </svg>
        ) : null}
      </span>
      {children}
    </button>
  );
}

function FilterChip({ label, onRemove, removeLabel }: { label: string; onRemove: () => void; removeLabel: string }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-[var(--radius-control)] border border-rule-strong pl-3 text-small text-fg">
      <span>{label}</span>
      <button type="button" onClick={onRemove} aria-label={removeLabel} className="flex h-9 w-9 items-center justify-center text-fg-muted [@media(hover:hover)_and_(pointer:fine)]:hover:text-fg">
        <span aria-hidden="true" className="text-lg leading-none">×</span>
      </button>
    </span>
  );
}

function SelectField({ label, value, onChange, options }: { label: string; value: string; onChange: (value: string) => void; options: Array<{ value: string; label: string }> }) {
  const id = useId();
  return (
    <div className="flex min-w-0 flex-col gap-1.5 lg:min-w-[14rem]">
      <label htmlFor={id} className="label">
        {label}
      </label>
      <div className="relative">
        <select
          id={id}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className="block h-12 w-full cursor-pointer appearance-none rounded-[var(--radius-control)] border border-rule-strong bg-background pl-4 pr-10 text-base text-fg transition-colors duration-[160ms] focus-visible:border-gold"
        >
          {options.map((option) => (
            <option key={option.value} value={option.value} className="bg-background text-fg">
              {option.label}
            </option>
          ))}
        </select>
        <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-fg-subtle">
          <path d="M6 8.5l4 4 4-4" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    </div>
  );
}

function SearchGlyph() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.4" className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-fg-subtle">
      <circle cx="8.5" cy="8.5" r="5.5" />
      <path d="M12.8 12.8 17 17" strokeLinecap="round" />
    </svg>
  );
}

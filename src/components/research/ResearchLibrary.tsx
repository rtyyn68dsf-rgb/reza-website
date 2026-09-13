"use client";

import { useSearchParams } from "next/navigation";
import {
  useCallback,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from "react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/nl";
import {
  pillarOrder,
  ratingOrder,
  type Pillar,
  type Rating,
  type StudySummary,
} from "@/data/studies";
import { ResearchCard } from "@/components/research/ResearchCard";
import { Reveal } from "@/components/ui/Reveal";
import { cn } from "@/lib/cn";

type ResearchLibraryProps = {
  studies: StudySummary[];
  locale: Locale;
  onderzoeken: Dictionary["onderzoeken"];
};

type PillarFilter = Pillar | "alles";
type RatingFilter = Rating | "alles";
type SortValue = "newest" | "oldest" | "evidence" | "alpha";

/** Hoeveel rijen er in één keer worden getoond. */
const PAGE_SIZE = 25;

/**
 * Clientside besturing voor de evidence library.
 *
 * 14-08-2026-pivot (richtlijn sectie 4, zie DESIGN.md): de lijst is een
 * doorlopende bibliografische index met een kolomkop en 1px-scheidings-
 * lijnen; filtertabs zijn tekst-only links met een gouden bolletje als
 * actieve indicator.
 *
 * 21-08-2026: uitgebreid van "alleen een pijlerfilter" naar een echte
 * naslagbesturing. Met 152 publicaties was de index niet doorzoekbaar —
 * een bezoeker die "creatine" of "slaap" zocht moest de hele lijst
 * doorscrollen, en de browser rende alle 152 rijen tegelijk. Daarom nu:
 *
 * 1. vrij zoeken (onderwerp, samenvatting, auteur, tijdschrift, jaartal),
 *    diakriet-ongevoelig zodat "kracht" ook "kráchttraining" vindt;
 * 2. filter op bewijskracht (A–D), naast de bestaande pijlerfilter;
 * 3. sorteren op jaar, bewijskracht of onderwerp;
 * 4. paginering per 25 rijen — dat scheelt bij het eerste beeld ruim
 *    honderd DOM-knopen en evenveel Reveal-observers;
 * 5. de actieve staat wordt in de URL-querystring geschreven, zodat een
 *    gefilterde bibliotheek deelbaar en terug-navigeerbaar is;
 * 6. actieve filter-chips met 1-klik verwijdering, chevron-indicatoren op selects,
 *    en toetsenbord-sneltoetsen (/ om te zoeken, Escape om te wissen).
 */
export function ResearchLibrary({
  studies,
  locale,
  onderzoeken,
}: ResearchLibraryProps) {
  const controls = onderzoeken.controls;
  const searchInputId = useId();
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Beginstand uit de querystring. `useSearchParams` is tijdens het
  // prerenderen leeg en levert op de client de echte waarden; daarom staat
  // dit component in page.tsx binnen een <Suspense>-grens. Zo is een
  // gefilterde bibliotheek deelbaar zonder hydration mismatch.
  const searchParams = useSearchParams();
  const initial = useMemo(() => readParams(searchParams), [searchParams]);

  const [query, setQuery] = useState(initial.query);
  const [pillar, setPillar] = useState<PillarFilter>(initial.pillar);
  const [rating, setRating] = useState<RatingFilter>(initial.rating);
  const [readableOnly, setReadableOnly] = useState(initial.readableOnly);
  const [nieuwOnly, setNieuwOnly] = useState(initial.nieuwOnly);
  const [sort, setSort] = useState<SortValue>(initial.sort);
  const [visible, setVisible] = useState(PAGE_SIZE);

  // Terug naar de eerste pagina zodra de selectie wijzigt — anders zou een
  // bezoeker die had doorgeklikt ineens midden in een nieuwe lijst staan.
  const selectionKey = `${query} ${pillar} ${rating} ${readableOnly} ${nieuwOnly} ${sort}`;
  const [prevSelectionKey, setPrevSelectionKey] = useState(selectionKey);
  if (selectionKey !== prevSelectionKey) {
    setPrevSelectionKey(selectionKey);
    setVisible(PAGE_SIZE);
  }

  // Toetsenbord-sneltoets: druk op "/" om direct naar het zoekveld te springen
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (
        event.key === "/" &&
        document.activeElement?.tagName !== "INPUT" &&
        document.activeElement?.tagName !== "TEXTAREA" &&
        document.activeElement?.tagName !== "SELECT"
      ) {
        event.preventDefault();
        searchInputRef.current?.focus();
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // De actieve staat terugschrijven naar de URL. `history.replaceState`
  // i.p.v. router.replace: dit hoeft geen navigatie of re-render te
  // veroorzaken, alleen de adresbalk deelbaar te houden.
  useEffect(() => {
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
  }, [query, pillar, rating, readableOnly, nieuwOnly, sort]);

  // --- Filteren en sorteren ---------------------------------------------
  const catalogIndex = useMemo(() => {
    const map = new Map<string, number>();
    studies.forEach((s, i) => map.set(s.slug, i + 1));
    return map;
  }, [studies]);

  /** Voorbereide, genormaliseerde zoekindex — één keer per lijst. */
  const searchIndex = useMemo(() => {
    const map = new Map<string, string>();
    for (const s of studies) {
      map.set(
        s.slug,
        normalize(
          [
            s.plainTitle,
            s.topic,
            s.verdict,
            s.summary,
            s.firstAuthor,
            s.journal,
            String(s.year),
          ]
            .filter(Boolean)
            .join(" "),
        ),
      );
    }
    return map;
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
    return result.sort((a, b) => {
      switch (sort) {
        case "oldest":
          return (
            a.year - b.year ||
            collator.compare(a.plainTitle || a.topic, b.plainTitle || b.topic)
          );
        case "evidence":
          return (
            ratingOrder.indexOf(a.rating) - ratingOrder.indexOf(b.rating) ||
            b.year - a.year
          );
        case "alpha":
          return collator.compare(
            a.plainTitle || a.topic,
            b.plainTitle || b.topic,
          );
        case "newest":
        default:
          return (
            b.year - a.year ||
            collator.compare(a.plainTitle || a.topic, b.plainTitle || b.topic)
          );
      }
    });
  }, [
    studies,
    searchIndex,
    query,
    pillar,
    rating,
    readableOnly,
    nieuwOnly,
    sort,
    locale,
  ]);

  const nieuwCount = useMemo(
    () => studies.filter((s) => s.isNieuw).length,
    [studies],
  );

  const shown = filtered.slice(0, visible);
  const hasFilters =
    query.trim() !== "" ||
    pillar !== "alles" ||
    rating !== "alles" ||
    readableOnly ||
    nieuwOnly ||
    sort !== "newest";

  const reset = useCallback(() => {
    setQuery("");
    setPillar("alles");
    setRating("alles");
    setReadableOnly(false);
    setNieuwOnly(false);
    setSort("newest");
  }, []);

  const countLabel = `${filtered.length} ${
    filtered.length === 1
      ? onderzoeken.countSuffixSingular
      : onderzoeken.countSuffixPlural
  }`;
  const showingLabel = controls.showingCount
    .replace("{shown}", String(shown.length))
    .replace("{total}", String(filtered.length));

  const sortOptions = [
    { value: "newest", label: controls.sortNewest },
    { value: "oldest", label: controls.sortOldest },
    { value: "evidence", label: controls.sortEvidence },
    { value: "alpha", label: controls.sortAlpha },
  ];

  return (
    <div>
      {/* --- Zoekveld ----------------------------------------------------- */}
      <div className="relative">
        <label htmlFor={searchInputId} className="sr-only">
          {controls.searchLabel}
        </label>
        <input
          ref={searchInputRef}
          id={searchInputId}
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Escape") {
              setQuery("");
            }
          }}
          placeholder={controls.searchPlaceholder}
          autoComplete="off"
          className={cn(
            "interactive-motion w-full rounded-[var(--radius-control)] border border-border-strong bg-background",
            "py-3 pl-11 pr-11 text-[0.9375rem] text-foreground placeholder:text-subtle-foreground",
            "focus-visible:border-gold-border focus-visible:outline-none focus-visible:ring-2",
            "focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-background",
            "[&::-webkit-search-cancel-button]:appearance-none",
          )}
        />
        <SearchGlyph />
        {query ? (
          <button
            type="button"
            onClick={() => setQuery("")}
            aria-label={controls.searchClear}
            className="interactive-motion absolute right-1 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-[var(--radius-control)] text-subtle-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            <span aria-hidden="true" className="text-[1.125rem] leading-none">
              ×
            </span>
          </button>
        ) : (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 rounded border border-divider bg-surface px-1.5 py-0.5 text-[0.6875rem] text-subtle-foreground"
            title="Druk op / om te zoeken"
          >
            /
          </span>
        )}
      </div>

      {/* --- Pijlerfilter -------------------------------------------------- */}
      <div
        className="mt-7 flex flex-wrap gap-x-6 gap-y-3"
        role="group"
        aria-label={controls.pillarLabel}
      >
        <FilterTab
          active={pillar === "alles"}
          onClick={() => setPillar("alles")}
        >
          {onderzoeken.filterAllLabel}
        </FilterTab>
        {pillarOrder.map((p) => (
          <FilterTab key={p} active={pillar === p} onClick={() => setPillar(p)}>
            {onderzoeken.pillarLabels[p]}
          </FilterTab>
        ))}
      </div>

      <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3">
        <FilterTab
          active={readableOnly}
          onClick={() => setReadableOnly((value) => !value)}
        >
          {locale === "nl"
            ? "Alleen met leesbare samenvatting"
            : "Only with a plain-language summary"}
        </FilterTab>
        {nieuwCount > 0 ? (
          <FilterTab
            active={nieuwOnly}
            onClick={() => setNieuwOnly((value) => !value)}
          >
            {locale === "nl"
              ? `Nieuw deze ronde (${nieuwCount})`
              : `New this round (${nieuwCount})`}
          </FilterTab>
        ) : null}
      </div>

      {/* --- Bewijskracht + sortering -------------------------------------- */}
      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-end sm:gap-8">
        <SelectField
          label={controls.ratingLabel}
          value={rating}
          onChange={(value) => setRating(value as RatingFilter)}
          options={[
            { value: "alles", label: controls.ratingAll },
            ...ratingOrder.map((grade) => ({
              value: grade,
              label: `${grade} — ${onderzoeken.ratings.find((r) => r.grade === grade)?.label ?? grade}`,
            })),
          ]}
        />
        <SelectField
          label={controls.sortLabel}
          value={sort}
          onChange={(value) => setSort(value as SortValue)}
          options={sortOptions}
        />
        {hasFilters ? (
          <button
            type="button"
            onClick={reset}
            className="interactive-motion self-start text-[0.8125rem] font-medium text-muted-foreground underline-offset-4 hover:text-foreground hover:underline focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:self-end sm:pb-3"
          >
            {controls.reset}
          </button>
        ) : null}
      </div>

      {/* --- Actieve Filter Badges / Chips -------------------------------- */}
      {hasFilters ? (
        <div
          className="mt-5 flex flex-wrap items-center gap-2 pt-2 border-t border-divider/60"
          aria-label={controls.activeFiltersLabel}
        >
          <span className="mr-1 text-[0.75rem] font-medium text-subtle-foreground">
            {controls.activeFiltersLabel}:
          </span>

          {query.trim() ? (
            <FilterChip
              label={`"${query.trim()}"`}
              onRemove={() => setQuery("")}
              removeLabel={`${controls.clearFilter}: ${query.trim()}`}
            />
          ) : null}

          {pillar !== "alles" ? (
            <FilterChip
              label={onderzoeken.pillarLabels[pillar]}
              onRemove={() => setPillar("alles")}
              removeLabel={`${controls.clearFilter}: ${onderzoeken.pillarLabels[pillar]}`}
            />
          ) : null}

          {rating !== "alles" ? (
            <FilterChip
              label={`${controls.ratingLabel} ${rating}`}
              onRemove={() => setRating("alles")}
              removeLabel={`${controls.clearFilter}: ${controls.ratingLabel} ${rating}`}
            />
          ) : null}

          {readableOnly ? (
            <FilterChip
              label={
                locale === "nl"
                  ? "Leesbare samenvatting"
                  : "Plain-language summary"
              }
              onRemove={() => setReadableOnly(false)}
              removeLabel={`${controls.clearFilter}: ${
                locale === "nl"
                  ? "leesbare samenvatting"
                  : "plain-language summary"
              }`}
            />
          ) : null}

          {nieuwOnly ? (
            <FilterChip
              label={locale === "nl" ? "Nieuw deze ronde" : "New this round"}
              onRemove={() => setNieuwOnly(false)}
              removeLabel={`${controls.clearFilter}: ${
                locale === "nl" ? "nieuw deze ronde" : "new this round"
              }`}
            />
          ) : null}

          {sort !== "newest" ? (
            <FilterChip
              label={sortOptions.find((s) => s.value === sort)?.label ?? sort}
              onRemove={() => setSort("newest")}
              removeLabel={`${controls.clearFilter}: ${sort}`}
            />
          ) : null}

          <button
            type="button"
            onClick={reset}
            className="interactive-motion ml-auto text-[0.75rem] font-medium text-subtle-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold"
          >
            {controls.clearAll}
          </button>
        </div>
      ) : null}

      {/* Live Region voor Schermlezers en Status */}
      <div
        className="mt-6 flex items-baseline justify-between gap-4"
        role="status"
        aria-live="polite"
      >
        <p className="text-[0.8125rem] text-subtle-foreground">
          <span className="font-medium text-foreground">{countLabel}</span>
          {filtered.length > shown.length ? (
            <span className="text-subtle-foreground"> · {showingLabel}</span>
          ) : null}
        </p>
      </div>

      {/* --- Index --------------------------------------------------------- */}
      {filtered.length === 0 ? (
        <div className="mt-8 rounded-lg border border-border bg-surface/50 p-8 text-center sm:p-12">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full border border-divider text-muted-foreground">
            <SearchGlyph className="static h-5 w-5 translate-y-0 text-muted-foreground" />
          </div>
          <p className="text-lg font-medium text-foreground">
            {controls.emptyTitle}
          </p>
          <p className="mt-2 max-w-md mx-auto text-[0.9375rem] text-muted-foreground">
            {controls.emptyBody}
            {query ? (
              <span className="mt-1 block text-xs text-subtle-foreground">
                {locale === "en" ? "Search query" : "Zoekopdracht"}: &quot;
                {query}&quot;
              </span>
            ) : null}
          </p>
          <button
            type="button"
            onClick={reset}
            className="interactive-motion mt-6 inline-flex items-center justify-center rounded-[var(--radius-control)] border border-border-strong px-5 py-2.5 text-[0.8125rem] font-medium text-foreground hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            {controls.reset}
          </button>
        </div>
      ) : (
        <>
          {/* Kolomkop van de index — alleen op desktop, mobiel toont elke rij haar eigen labels. */}
          <div className="mt-8 hidden border-b border-divider pb-3 text-[0.75rem] text-subtle-foreground sm:grid sm:grid-cols-[4.5rem_1fr_14rem] sm:gap-x-8">
            <span>{onderzoeken.library.columnId}</span>
            <span>{onderzoeken.library.columnTitle}</span>
            <span className="text-right">
              {onderzoeken.library.columnJournal}
            </span>
          </div>

          <div className="sm:mt-0 divide-y divide-divider/40">
            {shown.map((study, i) => (
              <Reveal key={study.slug} delayMs={(i % 8) * 30}>
                <ResearchCard
                  study={study}
                  locale={locale}
                  pillarLabel={onderzoeken.pillarLabels[study.pillar]}
                  labels={onderzoeken.studyLabels}
                  ratingLabel={
                    onderzoeken.ratings.find(
                      (rating) => rating.grade === study.rating,
                    )?.label ?? study.rating
                  }
                  index={catalogIndex.get(study.slug) ?? i + 1}
                />
              </Reveal>
            ))}
          </div>

          {filtered.length > shown.length ? (
            <div className="mt-10 flex flex-col items-center gap-3">
              <button
                type="button"
                onClick={() => setVisible((v) => v + PAGE_SIZE)}
                className="interactive-motion rounded-[var(--radius-control)] border border-border-strong px-6 py-3 text-[0.8125rem] font-medium text-foreground hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                {controls.showMore}
              </button>
              <p className="text-[0.8125rem] text-subtle-foreground">
                {showingLabel}
              </p>
            </div>
          ) : null}
        </>
      )}
    </div>
  );
}

/** Leest en valideert de bibliotheekstand uit de querystring. */
function readParams(params: URLSearchParams | ReadonlyURLSearchParamsLike): {
  query: string;
  pillar: PillarFilter;
  rating: RatingFilter;
  sort: SortValue;
  readableOnly: boolean;
  nieuwOnly: boolean;
} {
  const p = params.get("pijler");
  const r = params.get("niveau");
  const s = params.get("sortering");
  return {
    query: params.get("q") ?? "",
    pillar:
      p && (pillarOrder as readonly string[]).includes(p)
        ? (p as Pillar)
        : "alles",
    rating:
      r && (ratingOrder as readonly string[]).includes(r)
        ? (r as Rating)
        : "alles",
    sort: s === "oldest" || s === "evidence" || s === "alpha" ? s : "newest",
    readableOnly: params.get("leeslaag") === "ja",
    nieuwOnly: params.get("nieuw") === "ja",
  };
}

/** Minimale vorm die `readParams` nodig heeft — dekt zowel `URLSearchParams` als het read-only object van Next.js. */
type ReadonlyURLSearchParamsLike = { get(name: string): string | null };

/**
 * Diakriet-ongevoelige, hoofdletterloze normalisatie voor de zoekindex.
 * NFD + het combining-diacritics-blok weghalen zorgt dat "prestatie" ook
 * "préstatie" vindt en andersom.
 */
function normalize(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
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
        "interactive-motion flex items-center gap-2 border-0 bg-transparent px-0 py-1 text-[0.8125rem] font-medium",
        "focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-background",
        active ? "text-gold" : "text-muted-foreground hover:text-foreground",
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "h-1 w-1 rounded-full bg-gold transition-opacity duration-150",
          active ? "opacity-100" : "opacity-0",
        )}
      />
      {children}
    </button>
  );
}

/**
 * Filter chip badge met 1-klik verwijdering.
 */
function FilterChip({
  label,
  onRemove,
  removeLabel,
}: {
  label: string;
  onRemove: () => void;
  removeLabel: string;
}) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-[var(--radius-control)] border border-border-strong px-2.5 py-1 text-[0.75rem] font-medium text-foreground">
      <span>{label}</span>
      <button
        type="button"
        onClick={onRemove}
        aria-label={removeLabel}
        className="interactive-motion -mr-0.5 flex h-4 w-4 items-center justify-center rounded-full text-subtle-foreground hover:bg-surface hover:text-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold"
      >
        <span aria-hidden="true" className="text-[0.875rem] leading-none">
          ×
        </span>
      </button>
    </span>
  );
}

/**
 * Select met zichtbaar label en gouden chevron-indicator.
 */
function SelectField({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: Array<{ value: string; label: string }>;
}) {
  const id = useId();
  return (
    <div className="flex min-w-0 flex-col gap-2 sm:min-w-[15rem]">
      <label htmlFor={id} className="text-[0.75rem] text-subtle-foreground">
        {label}
      </label>
      <div className="relative">
        <select
          id={id}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          className={cn(
            "interactive-motion w-full appearance-none rounded-[var(--radius-control)] border border-border-strong bg-background",
            "pl-4 pr-10 py-2.5 text-[0.9375rem] text-foreground cursor-pointer",
            "focus-visible:border-gold-border focus-visible:outline-none focus-visible:ring-2",
            "focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-background",
          )}
        >
          {options.map((option) => (
            <option
              key={option.value}
              value={option.value}
              className="bg-background text-foreground"
            >
              {option.label}
            </option>
          ))}
        </select>
        <ChevronGlyph />
      </div>
    </div>
  );
}

/** Loep-icoon in het zoekveld. Decoratief — vandaar aria-hidden. */
function SearchGlyph({ className }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      className={cn(
        "pointer-events-none absolute left-4 top-1/2 h-[1.05rem] w-[1.05rem] -translate-y-1/2 text-subtle-foreground",
        className,
      )}
    >
      <circle cx="8.5" cy="8.5" r="5.5" />
      <path d="M12.8 12.8 17 17" strokeLinecap="round" />
    </svg>
  );
}

/** Chevron dropdown-icoon voor select velden. */
function ChevronGlyph() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-subtle-foreground"
    >
      <path d="M6 8.5l4 4 4-4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

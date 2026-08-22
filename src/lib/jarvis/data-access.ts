import "server-only";

import { type Locale } from "@/i18n/config";
import {
  type LocalizedText,
  type Pillar,
  type Rating,
  type Study,
  type StudySummary,
  LIBRARY_LAST_UPDATED,
  getStudyBySlug,
  getStudiesByPillar,
  pillarOrder,
  ratingOrder,
  studies,
  toStudySummary,
  toStudySummaries,
} from "@/data/studies";

export {
  LIBRARY_LAST_UPDATED,
  pillarOrder,
  ratingOrder,
  type Locale,
  type LocalizedText,
  type Pillar,
  type Rating,
  type Study,
  type StudySummary,
  toStudySummary,
  toStudySummaries,
};

/**
 * Data Access Layer (L1) voor de JARVIS-integratie.
 *
 * Principe: Geen database, geen externe calls — alleen pure TS imports
 * van de statische evidence library (160 studies). Alle functies zijn
 * server-side (`server-only`) en SSG-compatibel.
 *
 * Zie TASK-HEALTH-006 — architectuurdefinitie.
 */

/** Type-veilige accessor: haalt de juiste locale-string op uit een LocalizedText. */
function localize(lt: LocalizedText | undefined, locale: Locale): string {
  if (!lt) return "";
  return lt[locale as keyof LocalizedText] ?? lt.nl ?? "";
}

/** Totaal aantal studies (60 primaire + 100 aanvullend). */
export const studyCount = studies.length;

/**
 * Alle studies als één platte array.
 * Wrapper om `studies` export voor expliciete L1-interface.
 */
export function getAllStudies(): Study[] {
  return studies;
}

/**
 * Alias voor getStudyBySlug uit de data-layer.
 * Retourneert `undefined` als de slug niet bestaat.
 */
export function getStudy(slug: string): Study | undefined {
  return getStudyBySlug(slug);
}

/**
 * Alle studies gefilterd op pilar.
 * Wrapper om getStudiesByPillar.
 */
export function getStudiesForPillar(pillar: Pillar): Study[] {
  return getStudiesByPillar(pillar);
}

/**
 * Zoekt studies op basis van een vrije tekst-query.
 *
 * Match-strategie (in volgorde van gewicht):
 * 1. Exacte match in `slug` (hoogste prioriteit)
 * 2. Match in `topic` (lokale tekst)
 * 3. Match in `summary` (lokale tekst)
 * 4. Match in `practice` (lokale tekst, optioneel)
 * 5. Match in `authors` of `journal`
 *
 * @param query     Zoekterm (wordt case-insensitive gematched)
 * @param locale    Taal voor tekstuele velden (default: "nl")
 * @param pillar    Optionele pilar-filter
 * @param minRating Minimale kwaliteitsrating (A = hoogst)
 * @returns         Gefilterde studies, maximaal 25 resultaten
 */
export function searchStudies(
  query: string,
  locale: Locale = "nl",
  pillar?: Pillar,
  minRating?: Rating,
): Study[] {
  const lower = query.toLowerCase().trim();
  if (!lower) return [];

  const ratingRank: Record<Rating, number> = { A: 0, B: 1, C: 2, D: 3 };

  const results = studies
    .filter((s) => {
      if (pillar && s.pillar !== pillar) return false;
      if (minRating && ratingRank[s.rating] > ratingRank[minRating]) return false;

      const slugMatch = s.slug.toLowerCase().includes(lower);
      const topicMatch = localize(s.topic, locale).toLowerCase().includes(lower);
      const summaryMatch = localize(s.summary, locale).toLowerCase().includes(lower);
      const practiceMatch = localize(s.practice, locale).toLowerCase().includes(lower);
      const authorsMatch = s.authors?.toLowerCase().includes(lower) ?? false;
      const journalMatch = s.journal?.toLowerCase().includes(lower) ?? false;

      return !!(slugMatch || topicMatch || summaryMatch || practiceMatch || authorsMatch || journalMatch);
    })
    .sort((a, b) => {
      // Exacte slug-match eerst
      const aExact = a.slug.toLowerCase() === lower ? 0 : 1;
      const bExact = b.slug.toLowerCase() === lower ? 0 : 1;
      if (aExact !== bExact) return aExact - bExact;

      // Topic-match hoger gewicht dan summary
      const aTopic = localize(a.topic, locale).toLowerCase().includes(lower) ? 0 : 1;
      const bTopic = localize(b.topic, locale).toLowerCase().includes(lower) ? 0 : 1;
      if (aTopic !== bTopic) return aTopic - bTopic;

      // Hogere rating (A > B) eerst
      if (a.rating !== b.rating) {
        return ratingRank[a.rating] - ratingRank[b.rating];
      }

      // Nieuwere studies eerst
      return b.year - a.year;
    });

  return results.slice(0, 25);
}

/**
 * Converteert een Study naar een locale-specifieke StudySummary
 * (lichte versie voor list-views). Wrapper om toStudySummary.
 */
export function toSummary(study: Study, locale: Locale): StudySummary {
  return toStudySummary(study, locale);
}

/**
 * Retourneert een flat, locale-specifieke context-object voor een studie,
 * klaar voor injectie in een LLM-prompt. Alle tekstvelden zijn in één taal.
 */
export function getStudyContext(study: Study, locale: Locale): StudyContext {
  return {
    slug: study.slug,
    url: study.url,
    doi: study.doi,
    pmid: study.pmid ?? null,
    pillar: study.pillar,
    rating: study.rating,
    year: study.year,
    authors: study.authors,
    journal: study.journal,
    studyType: localize(study.studyType, locale),
    topic: localize(study.topic, locale),
    summary: localize(study.summary, locale),
    practice: localize(study.practice, locale) || null,
    limitation: localize(study.limitation, locale) || null,
    conflictOfInterest: localize(study.conflictOfInterest, locale) || null,
    population: localize(study.population, locale) || null,
    intervention: localize(study.intervention, locale) || null,
    outcomes: localize(study.outcomes, locale) || null,
    lastUpdated: study.lastUpdated ?? null,
    relatedSlugs: study.relatedStudies ?? [],
  };
}

/** Flat context-object voor LLM-injectie (zie getStudyContext). */
export interface StudyContext {
  slug: string;
  url: string;
  doi: string;
  pmid: string | null;
  pillar: Pillar;
  rating: Rating;
  year: number;
  authors: string;
  journal: string;
  studyType: string;
  topic: string;
  summary: string;
  practice: string | null;
  limitation: string | null;
  conflictOfInterest: string | null;
  population: string | null;
  intervention: string | null;
  outcomes: string | null;
  lastUpdated: string | null;
  relatedSlugs: string[];
}

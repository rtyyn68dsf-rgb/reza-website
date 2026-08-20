import "server-only";

import type { Locale } from "@/i18n/config";
import type { Pillar, Rating, Study } from "@/data/studies";
import { searchStudies, getStudyContext, type StudyContext } from "./data-access";

/**
 * Intelligence Layer (L2) voor de JARVIS-integratie.
 *
 * Principe: Zelfstandige matching + ranking + summarization.
 * Geen LLM-aanroepen — dat is L3 (orchestrator). Deze laag bereid de
 * data voor en rankt studies op basis van objectieve signalen.
 *
 * Zie TASK-HEALTH-006 — architectuurdefinitie.
 */

/** Ranking-score per studie: hoger = relevanter. */
export interface RankedStudy {
  study: Study;
  context: StudyContext;
  score: number;
  /** Waarom deze studie hier geraald is (voor prompt-citations). */
  matchReasons: string[];
}

/** Coaching-context voor JARVIS (optioneel: coach-aware scoring). */
export interface CoachContext {
  locale: Locale;
  pillars?: Pillar[];
  /** Inlogde coach-ID — null in publieke MVP-fase, populated bij login. */
  coachId?: string | null;
}

/** Opties voor search + ranking. */
export interface IntelligenceOptions {
  locale: Locale;
  pillar?: Pillar;
  minRating?: Rating;
  maxResults?: number;
  /** Coach-context voor toekomstige personalisatie (bv. coach-prestaties). */
  coachId?: string | null;
}

const DEFAULT_MAX = 5;

/**
 * Match + rank studies voor een query.
 *
 * Matching: L1.searchStudies (keyword op topic/summary/authors/etc.)
 * Ranking-signaal:
 *   1. Keyword-relevantie (keyword-overeenkomsten in topic vs summary)
 *   2. Rating (A > B > C > D)
 *   3. Jaar (recenter = relevanter)
 *   4. PICO-velden aanwezig (population/intervention/outcomes = dieper)
 *
 * @param query   Natuurlijke taalvraag (bijv. "krachttraining en ultiede herstel")
 * @param opts    Locale, optionele pilar + minRating filter
 * @returns       Geclassificeerde studies met scoring + motivering
 */
export function matchAndRank(
  query: string,
  opts: IntelligenceOptions,
): RankedStudy[] {
  const max = opts.maxResults ?? DEFAULT_MAX;
  const hits = searchStudies(query, opts.locale, opts.pillar, opts.minRating);

  const lowerQuery = query.toLowerCase();

  const rated: RankedStudy[] = hits.map((study) => {
    const reasons: string[] = [];
    const context = getStudyContext(study, opts.locale);
    let score = 0;

    // 1. Keyword overlap (topic en summary)
    const topicText = context.topic.toLowerCase();
    const summaryText = context.summary.toLowerCase();
    const practiceText = (context.practice ?? "").toLowerCase();

    const topicMatches = topicText.includes(lowerQuery) ? 1 : 0;
    const summaryMatches = summaryText.includes(lowerQuery) ? 1 : 0;
    const practiceMatches = practiceText.includes(lowerQuery) ? 1 : 0;

    if (topicMatches) reasons.push("topic-match");
    if (summaryMatches) reasons.push("summary-match");
    if (practiceMatches) reasons.push("practice-match");

    score += topicMatches * 30;
    score += summaryMatches * 10;
    score += practiceMatches * 20;

    // 2. Authoren / journal match (= bibliografische relevantie)
    if (context.authors.toLowerCase().includes(lowerQuery)) {
      score += 10;
      reasons.push("author-match");
    }
    if (context.journal.toLowerCase().includes(lowerQuery)) {
      score += 5;
      reasons.push("journal-match");
    }

    // 3. Rating-signal (A=10, B=5, C=1, D=0)
    const ratingScore = { A: 10, B: 5, C: 1, D: 0 };
    score += ratingScore[context.rating];
    reasons.push(`rating-${context.rating}`);

    // 4. Recency-signal (max 5 punten voor studies na 2020)
    const recencyBoost = Math.max(0, (context.year - 2015) / 10);
    score += Math.min(recencyBoost, 5);

    // 5. PICO diepte (population/intervention/outcomes aanwezig)
    if (context.population) {
      score += 5;
      reasons.push("has-population");
    }
    if (context.intervention) {
      score += 5;
      reasons.push("has-intervention");
    }
    if (context.outcomes) {
      score += 5;
      reasons.push("has-outcomes");
    }

    return { study, context, score, matchReasons: reasons };
  });

  return rated
    .sort((a, b) => b.score - a.score)
    .slice(0, max);
}

/**
 * Genereert een praktijkgeregelde en-alinea-samenvatting van een studie.
 *
 * Focus: wat betekent dit voor een client/coder? Gebruikt `practice` veld
 * als beschikbaar; valt anders terug op `summary`.
 *
 * @param study    De volledige Study (voor fallback naar summary)
 * @param context  Vooraf berekende locale-context (uit getStudyContext)
 * @returns        Eén alinea (max ~300 woorden) in de juiste taal
 */
export function summarizePractice(
  study: Study,
  context: StudyContext,
): string {
  // Primaire bron: practice field
  if (context.practice && context.practice.length > 20) {
    return context.practice;
  }

  // Fallback: summary (kan lang zijn → truncate)
  const text = context.summary;
  if (!text) return context.topic;

  // Als summary kort genoeg is, gebruik direct
  if (text.length < 300) return text;

  // Andern: eerste 2-3 zinnen (split op zinnetken)
  const sentences = text.split(/[.!?]+\s+/).filter((s) => s.trim().length > 0);
  return sentences.slice(0, 2).join(". ") + ".";
}

/**
 * Formatteert een ranked-study-resultaat als een citaat-string
 * klaar voor injectie in een LLM-prompt.
 *
 * @example
 * ```
 * [Studie ID: acsm-position-stand-krachttraining]
 * Titel: ACSM Position Stand: Krachttraining
 * Rating: A | Jaar: 2009 | Auteurs: American College of Sports Medicine
 * Practijk: [samenvatting...
 * URL: https://pubmed.ncbi.nlm.nih.gov/...
 * Match-redenen: topic-match, rating-A, has-population
 * ```
 *
 * @param ranked   Een geclasseerde studie
 * @returns        Formatteerde string voor prompt-context
 */
export function studyToCitation(ranked: RankedStudy): string {
  const { context, matchReasons } = ranked;
  const practice = summarizePractice(ranked.study, context);

  return [
    `[Studie ID: ${context.slug}]`,
    `Titel: ${context.topic}`,
    `Rating: ${context.rating} | Jaar: ${context.year} | Auteurs: ${context.authors}`,
    `Praktijk: ${practice}`,
    `Bron: ${context.url} (DOI: ${context.doi})`,
    `Match-redenen: ${matchReasons.join(", ")}`,
  ].join("\n");
}

/**
 * Build een context-blok met N formatteerde citations,
 * geschikt voor injectie in een LLM-prompt.
 */
export function buildCitationsContext(ranked: RankedStudy[]): string {
  if (ranked.length === 0) return "Geen relevante studies gevonden.";

  return ranked.map((r, i) => `[${i + 1}] ${studyToCitation(r)}`).join("\n\n");
}

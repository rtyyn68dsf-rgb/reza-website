import "server-only";

import type { Locale } from "@/i18n/config";
import type { Pillar, Rating } from "@/data/studies";
import type { TrainingContext, HealthDataSummary } from "./health-bridge";

/**
 * Personalization Engine (L2-extensie) voor de JARVIS-integratie.
 *
 * Principe: Combineert L2 intelligence (evidence-library matches)
 * met Fase 3 health-data context (TrainingContext) om JARVIS
 * antwoorden te personaliseren voor een specifieke coach.
 *
 * In de MVP: context is null → personalization is een identity (geen effect).
 * Zodra REZA_HEALTH_API_* is geconfigureerd + coach ingelogd →
 * de engine injecteert coach-specifieke context in de prompt.
 *
 * Security: Geen health data naar client zonder coach context.
 * Personalization is STRICT tied to coachId (L2 auth-bridge).
 *
 * Zie TASK-HEALTH-006 Fase 4 — architectuurdefinitie.
 */

/** Een gepersonaliseerde studie-aanbeveling met coach-context. */
export interface PersonalizedRecommendation {
  /** De studie slug (link naar /[locale]/onderzoeken/[slug]). */
  slug: string;
  /** Topic van de studie. */
  topic: string;
  /** Rating (A/B/C/D). */
  rating: Rating;
  /** Waarom deze studie relevant is voor deze coach (dynamisch). */
  relevanceReason: string;
  /** Confidence-score (0-1) voor de personalisatie. */
  confidence: number;
}

/** Context voor de personalization engine. */
export interface PersonalizationContext {
  /** Coach-ID (null = publiek / MVP). */
  coachId: string | null;
  /** Trainingscontext (null = geen health data beschikbaar). */
  trainingContext: TrainingContext | null;
  /** Health-summary (null = geen coach / geen API). */
  healthSummary: HealthDataSummary | null;
  /** Taal. */
  locale: Locale;
}

/** Type voor de pillars die personalization ondersteunt. */
type PersonalizationPillar = "training" | "voeding" | "herstel";

/**
 * Genereert een personalization reason voor een studie op basis van
 * de coach's training-context. In de MVP (geen context) retourneert
 * deze een default reason.
 *
 * @param topic   Het study topic
 * @param pillar  Het study pilar
 * @param ctx     Personalization context (kan null zijn in MVP)
 */
export function buildRelevanceReason(
  topic: string,
  pillar: Pillar,
  ctx: PersonalizationContext,
): string {
  if (!ctx.trainingContext || !ctx.coachId) {
    // MVP — publiek: reason is evidence-based zonder coach-context
    return `Relevant voor ${pillar} thema's binnen de REZA evidence library.`;
  }

  const { dominantPillars, avgRecoveryDays, avgExperienceYears } = ctx.trainingContext;

  // Coach-specific relevance scoring:
  const reasons: string[] = [];

  // Type-narrowing: dominantPillars zijn PersonalizationPillar[],
  // pillar is de bredere Pillar type — check op string-overeenkomst
  if (dominantPillars.includes(pillar as PersonalizationPillar)) {
    reasons.push(`Past binnen uw coach-${pillar} specialisatie`);
  }

  if (avgRecoveryDays > 3 && topic.toLowerCase().includes("herstel")) {
    reasons.push(`Aangepast aan uw clients' ${avgRecoveryDays}-dag herstelpatroon`);
  }

  if (avgExperienceYears < 1 && topic.toLowerCase().includes("begin")) {
    reasons.push(`Geschikt voor beginners (<1 jaar ervaring)`);
  }

  if (reasons.length === 0) {
    return `Relevant voor ${pillar} based op uw evidence library.`;
  }

  return reasons.join("; ") + `.`;
}

/**
 * Filtert + rankt studies voor personalization.
 * In de MVP (null context): equivalent aan matchAndRank zonder coaching overrides.
 *
 * @param rankedStudies  De al gematchte studies (uit L2 matchAndRank)
 * @param ctx            Personalization context
 * @param maxResults     Max aantal recommendations
 */
export function personalizeResults(
  rankedStudies: Array<{
    study: { slug: string; topic: string; rating: Rating; doi: string; year: number };
    context: { slug: string; topic: string; rating: Rating; pillar: Pillar };
    score: number;
  }>,
  ctx: PersonalizationContext,
  maxResults: number = 3,
): PersonalizedRecommendation[] {
  return rankedStudies.slice(0, maxResults).map((r) => ({
    slug: r.context.slug,
    topic: r.context.topic,
    rating: r.context.rating,
    relevanceReason: buildRelevanceReason(r.context.topic, r.context.pillar, ctx),
    confidence: calculateConfidence(r.score, ctx),
  }));
}

/**
 * Bereken een confidence-score (0-1) voor een personalisatie-aanbeveling.
 * Hoger = meer relevant voor deze coach.
 */
function calculateConfidence(baseScore: number, ctx: PersonalizationContext): number {
  if (!ctx.trainingContext || !ctx.coachId) {
    // MVP — confidence is derived from base scoring (0.7-1.0 band)
    return Math.min(1.0, Math.max(0.7, baseScore / 10));
  }

  // Fase 4: boost confidence based on training-context alignment
  const { dominantPillars } = ctx.trainingContext;
  const clientCount = ctx.healthSummary?.clientCount ?? 0;
  const base = Math.min(1.0, Math.max(0.7, baseScore / 10));
  const coverageBoost = Math.min(0.3, clientCount / 50); // meer clients = me confidence
  return Math.min(1.0, base + coverageBoost * 0.3);
}

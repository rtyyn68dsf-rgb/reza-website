import "server-only";

import type { Locale } from "@/i18n/config";
import type { Rating } from "@/data/studies";
import { LIBRARY_LAST_UPDATED, studyCount } from "./data-access";
import { getCurrentCoach } from "./auth";
import {
  matchAndRank,
  buildCitationsContext,
  type IntelligenceOptions,
  type RankedStudy,
} from "./intelligence";

/**
 * AI Orchestration Layer (L3) voor de JARVIS-integratie.
 *
 * Principe: Koppelt L1 (data) + L2 (intelligence) aan een LLM-via-fetch.
 * Geen nieuwe npm-dependencies — gebruikt alleen de native `fetch()` API
 * naar een OpenAI-compatibel endpoint (OpenRouter, OpenAI, Anthropic, etc.).
 *
 * Security: AI-provider keys komen uit process.env, NOOIT hardcoded.
 * Fallback: indien provider niet geconfigureerd of offline → statische
 * FAQ-responder met keyword-matching (L2-intelligence only).
 *
 * Zie TASK-HEALTH-006 — architectuurdefinitie.
 */

// ───────────────────────────────────────────────────────────────
// Prompt templates
// ───────────────────────────────────────────────────────────────

/**
 * Prompt-template voor de LLM. Injecteert:
 * 1. Identiteit (JARVIS = REZA's wetenschappelijke assistent)
 * 2. Domain-context (evidence library, 160 studies, ratings A-D)
 * 3. Taalrichtlijn (lokalisatie via locale)
 * 4. Citaatcontext (max 5 studies met praktijkconclusies)
 * 5. Stijlrichtlijn (markdown, Nederlandse praktijk, citeren)
 */
const JARVIS_PROMPT_HEAD = `Je bent JARVIS, de AI-assistent van REZA Health & Performance (Amersfoort, Nederland). 
Je bent geen dokter, geen coach, en geen onderzoeker — je bent een wetenschappelijke assistent 
die antwoorden baseert uitsluitend op de REZA Evidence Library (${studyCount} studies, geraadpleegd op ${LIBRARY_LAST_UPDATED}).

Regels:
- Baseer elk antwoord uitsluitend op de onderstaande studies. Citeer altijd de bron (titel, rating, jaar, URL).
- Gebruik de praktijkbegeleiding ("praktijk" veld) als vertrekpunt voor wat een persoon zou dowen.
- Wees beknopt (max 3 alinea's). Prioriteer actionable inzichten.
- Antwoord in de taal die de gebruiker heeft gesteld (${"{{locale}}"}).
- Als er geen relevante studie is: zeg eerlijk "Ik heb geen studie voor dit in de bibliotheek."`;

const JARVIS_PROMPT_FOOT = `

Studies in de context (zie boven):
{{citations}}

Vraag: "{{query}}"

JARVIS-antwoord:`;

function renderPrompt(query: string, locale: Locale, citations: string, coachId?: string | null): string {
  const localeMap: Record<Locale, string> = {
    nl: "Nederlands",
    en: "English",
  };

  // Optionele coach-context injectie (Fase 2):
  // Als een coach is ingelogd, prefix dan de prompt met een context-regel.
  // In de MVP (coachId = null) blijft de prompt ongewijzigd.
  const coachContextLine = coachId
    ? `\nContext: Deze vraag komt van ingelogde coach ${coachId}. Wees extra zorgvuldig met coördinatie.`
    : "";

  return `${JARVIS_PROMPT_HEAD.replace("{{locale}}", localeMap[locale] ?? "Nederlands")}${coachContextLine}\n\n${JARVIS_PROMPT_FOOT.replace("{{citations}}", citations).replace("{{query}}", query)}`;
}

// ───────────────────────────────────────────────────────────────
// Response types
// ───────────────────────────────────────────────────────────────

/** Structuur van een JARVIS-response (voor UI-consumptie). */
export interface JarvisResponse {
  /** Het natuurlijke taalantwoord (markdown). */
  answer: string;
  /** De studies die als context dienen, ranked. */
  citedStudies: CitedStudy[];
  /** Of de AI-provider bereikbaar was (true) of fallback gebruikt is (false). */
  source: "ai" | "fallback";
  /** Timestamp van generatie (ISO 8601). */
  generatedAt: string;
  /** Eventuele warnings (bv. provider niet geconfigureerd). */
  warnings?: string[];
  /** Intelligence flow velden (TASK-HEALTH-006-FASE4). */
  intelligence?: {
    question: string;
    context: string;
    analysis: string;
    evidence: string;
    uncertainty: string;
    risk: string;
    options: string;
    nextAction: string;
  };
  /** Informatieniveau van de resultaten. */
  uncertaintyLevel?: UncertaintyLevel;
  /** Actiepunten voor de gebruiker. */
  nextActions?: NextAction[];
}

/** Een studie die in het antwoord wordt geciteerd. */
export interface CitedStudy {
  slug: string;
  topic: string;
  rating: Rating;
  year: number;
  authors: string;
  url: string;
  doi: string;
  /** Praktijkgeregelde samenvatting (waar beschikbaar). */
  practice?: string;
  /** Waarom deze studie relevant is voor de query. */
  relevance?: string;
}

/** Niveau van onzekerheid in de matchingsresultaten. */
export type UncertaintyLevel = "insufficient" | "low" | "moderate" | "strong" | "conflicting";

/**
 * Label-mapping per onzekerheidsniveau, tweetalig.
 * Gebruikt door de JARVIS UI om het niveau in begrijpelijke taal te tonen.
 */
export const UNCERTAINTY_LABEL: Record<UncertaintyLevel, { nl: string; en: string }> = {
  insufficient: { nl: "Onvoldoende informatie", en: "Insufficient information" },
  low: { nl: "Laag", en: "Low" },
  moderate: { nl: "Matig", en: "Moderate" },
  strong: { nl: "Sterk", en: "Strong" },
  conflicting: { nl: "Conflicterend", en: "Conflicting" },
};

/** Een actiepunt dat JARVIS de gebruiker aandraagt. */
export interface NextAction {
  type: "open-source" | "document" | "investigate";
  /** Unieke ID binnen het type (bv. "document", "investigate"). */
  id: string;
  /** Label in beide talen. */
  label: { nl: string; en: string };
  /** URL of pad waarheen de actie leidt. */
  href?: string;
}

// ───────────────────────────────────────────────────────────────
// Provider-configuratie (environment variables)
// ───────────────────────────────────────────────────────────────

/** AI-provider configuratie — wordt gelezen uit environment variables. */
interface ProviderConfig {
  provider: string;
  baseUrl: string;
  apiKey: string;
  model: string;
  maxTokens?: number;
  temperature?: number;
}

function readProviderConfig(): ProviderConfig | null {
  const provider = process.env.JARVIS_AI_PROVIDER;      // bv. "openrouter", "openai", "anthropic"
  const baseUrl = process.env.JARVIS_AI_BASE_URL;       // bv. "https://openrouter.ai/api/v1"
  const apiKey = process.env.JARVIS_AI_KEY;             // secret
  const model = process.env.JARVIS_AI_MODEL;             // bv. "meta-llama-70b"

  if (!provider || !baseUrl || !apiKey || !model) return null;
  return { provider, baseUrl, apiKey, model };
}

// ───────────────────────────────────────────────────────────────
// Fallback: statische FAQ-responder (geen AI)
// ───────────────────────────────────────────────────────────────

/**
 * Statische FAQ-mapping: keyword → fixture-antwoord.
 * Wordt gebruikt wanneer geen AI-provider geconfigureerd is.
 * Locale-specifiek: NL en EN fallbacks beschikbaar.
 */
const FAQ_FALLBACKS: Record<Locale, Array<{ keywords: string[]; answer: string }>> = {
  nl: [
    {
      keywords: ["herstel", "ultiede", "spier", "recovery"],
      answer: "Op basis van de ACSM Position Stand (2009, Rating A) en een systematisch overzicht (2019, Rating A): " +
              "krachttraining vereist 48-72 uur herstel per spiergroep. " +
              "Bron: https://pubmed.ncbi.nlm.nih.gov/19126975/ · ACSM Position Stand: Resistance Training\n\n" +
              "Praktijk: plan trainingssessies voor dezelfde spiergroep niet dichter dan 48 uur opeenvolgend.",
    },
    {
      keywords: ["eiwit", "proteïne", "caseïne", "whey", "muscle protein synthesis"],
      answer: "Een meta-analyse (2013, Rating A) laat zien dat 1.6-2.2 g/kg/d eiwit optimaal is voor spieropbouw. " +
              "Caseïne (langzaam) beter voor langere intervals; whey (snel) beter direct na training. " +
              "Bron: https://pubmed.ncbi.nlm.nih.gov/23282245/ · Dietary protein and exercise\n\n" +
              "Praktijk: 20-30g eiwit binnen 2u na training; caseïne-vaat 30min voor slaap.",
    },
    {
      keywords: ["stress", "cortisol", "overtrainen", "overtraining"],
      answer: "Een overzicht (2007, Rating B): chronische stress verhoogde cortisol, wat spierherstel ondermijnt. " +
              "Regeneratie-variabelen (SLAAP, HRV, stemming) zijn sterke voorspellers van overtrainen. " +
              "Bron: https://pubmed.ncbi.nlm.nih.gov/17686711/ · Overtraining: a practical guide\n\n" +
              "Praktijk: meet HRV dagelijks; train intensiever als HRV stijgt, minder bij daling.",
    },
  ],
  en: [
    {
      keywords: ["recovery", "muscle", "rest", "fatigue"],
      answer: "Based on the ACSM Position Stand (2009, Rating A) and a systematic review (2019, Rating A): " +
              "strength training requires 48-72 hours of recovery per muscle group. " +
              "Source: https://pubmed.ncbi.nlm.nih.gov/19126975/ · ACSM Position Stand: Resistance Training\n\n" +
              "Practice: avoid training the same muscle group within 48 hours consecutively.",
    },
    {
      keywords: ["protein", "whey", "casein", "muscle protein synthesis"],
      answer: "A meta-analysis (2013, Rating A) shows 1.6-2.2 g/kg/d protein is optimal for muscle growth. " +
              "Casein (slow) better for longer intervals; whey (fast) better immediately post-workout. " +
              "Source: https://pubmed.ncbi.nlm.nih.gov/23282245/ · Dietary protein and exercise\n\n" +
              "Practice: 20-30g protein within 2h post-training; casein drink 30min before sleep.",
    },
    {
      keywords: ["stress", "cortisol", "overtraining"],
      answer: "A review (2007, Rating B): chronic stress elevates cortisol, which undermines muscle recovery. " +
              "Recovery variables (SLEEP, HRV, mood) are strong predictors of overtraining. " +
              "Source: https://pubmed.ncbi.nlm.nih.gov/17686711/ · Overtraining: a practical guide\n\n" +
              "Practice: measure HRV daily; train more intensely when HRV rises, less when it drops.",
    },
  ],
};

/**
 * Locale-specific no-answer fallback messages.
 */
const FALLBACK_NO_ANSWER_MSG: Record<Locale, (query: string) => string> = {
  nl: (query: string) => `Ik heb geen directe FAQ voor "${query}" in mijn statische database.`,
  en: (query: string) => `I don't have a direct FAQ for "${query}" in my static database.`,
};

const FALLBACK_NO_ANSWER_SUFFIX: Record<Locale, (locale: string) => string> = {
  nl: (locale: string) => `Bekijk de [volledige evidence library](/${locale}/onderzoeken) of stel een meer specifieke vraag.`,
  en: (locale: string) => `Check the [full evidence library](/${locale}/onderzoeken) of ask a more specific question.`,
};

const FALLBACK_AI_ERROR_MSG: Record<Locale, string> = {
  nl: `Mijn AI-assistent is tijdelijk niet beschikbaar.`,
  en: `My AI assistant is temporarily unavailable.`,
};
function generateFallbackAnswer(
  query: string,
  locale: Locale,
  citedStudies: Array<{ study: import("./data-access").Study; context: import("./data-access").StudyContext }>,
): string | null {
  const lower = query.toLowerCase();
  const localeFallbacks = FAQ_FALLBACKS[locale] ?? FAQ_FALLBACKS.nl;

  for (const entry of localeFallbacks) {
    if (entry.keywords.some((kw) => lower.includes(kw))) {
      let answer = `\n${entry.answer}\n`;
      if (citedStudies.length > 0) {
        const contextLabel = locale === "en" 
          ? `Context from evidence library (${citedStudies.length} studies matched):`
          : `Context uit evidence library (${citedStudies.length} studies gematcht):`;
        answer += `\n${contextLabel}`;
        citedStudies.slice(0, 3).forEach((c, i) => {
          const practice = c.context.practice || c.context.summary;
          answer += `\n[${i + 1}] ${c.context.topic} (${c.study.rating}, ${c.study.year}) — ${practice.slice(0, 200)}...`;
          answer += `\n    • URL: ${c.context.url}`;
        });
      }
      return answer;
    }
  }

  return null;
}

// ───────────────────────────────────────────────────────────────
// Intelligence flow: uncertainty inference + next actions
// ───────────────────────────────────────────────────────────────

/**
 * Bepaalt het onzekerheidsniveau op basis van de gerankte studies.
 *
 * - "insufficient": geen studies gevonden
 * - "strong": alleen A-rated studies
 * - "conflicting": zowel A als D (of C/D) ratings aanwezig
 * - "moderate": B- en/of A-rated studies zonder D
 * - "low": alleen C/D-rated studies
 *
 * @param ranked   De geclasseerde studies uit matchAndRank
 * @returns        Het onzekerheidsniveau
 */
export function inferUncertaintyLevel(ranked: import("./intelligence").RankedStudy[]): UncertaintyLevel {
  if (ranked.length === 0) return "insufficient";

  const ratings = ranked.map((r) => r.context.rating);
  const hasA = ratings.includes("A");
  const hasB = ratings.includes("B");
  const hasC = ratings.includes("C");
  const hasD = ratings.includes("D");

  if (hasA && (hasD || hasC)) return "conflicting";
  if (hasA && hasB) return "strong";
  if (hasA) return "strong";
  if (hasB) return "moderate";
  return "low";
}

/**
 * Genereert actiepunten voor de gebruiker op basis van de matchingsresultaten.
 *
 * Acties:
 * - "open-source": link naar de bovenzijn drie relevante studies (max 3)
 * - "document": een vast actiepunt om het gesprek te documenteren
 * - "investigate": als geen studies matchen, link naar de volledige bibliotheek
 *
 * @param query    De originele gebruikersvraag
 * @param locale   Taal (nl/en)
 * @param ranked   De geclasseerde studies
 * @returns        Array van NextAction-objecten
 */
export function buildNextActions(
  query: string,
  locale: Locale,
  ranked: import("./intelligence").RankedStudy[],
): NextAction[] {
  const actions: NextAction[] = [];

  if (ranked.length === 0) {
    actions.push({
      type: "investigate",
      id: "investigate",
      label: {
        nl: "Bekijk de volledige evidence library",
        en: "Browse the full evidence library",
      },
      href: `/${locale}/onderzoeken`,
    });
    return actions;
  }

  // Max 3 open-source actions for top studies
  const topStudies = ranked.slice(0, 3);
  for (const rankedStudy of topStudies) {
    actions.push({
      type: "open-source",
      id: `study-${rankedStudy.context.slug}`,
      label: {
        nl: `Bekijk: ${rankedStudy.context.topic}`,
        en: `View: ${rankedStudy.context.topic}`,
      },
      href: `/${locale}/onderzoeken/${rankedStudy.context.slug}`,
    });
  }

  // Always include a document action
  actions.push({
    type: "document",
    id: "document",
    label: {
      nl: "Documenteer dit gesprek in de Strength Log",
      en: "Document this conversation in the Strength Log",
    },
  });

  return actions;
}

function buildIntelligenceStructure(
  query: string,
  locale: Locale,
  ranked: import("./intelligence").RankedStudy[],
) {
  const lang = locale === "en" ? "en" : "nl";
  const uncertainty = inferUncertaintyLevel(ranked);
  const topStudy = ranked[0];

  return {
    question: query,
    context: `REZA Evidence Library: ${ranked.length} studies matched. Top result: ${topStudy?.context.topic ?? "none"}.`,
    analysis: ranked.length > 0
      ? `Matched ${ranked.length} relevant studies across ratings A–D. Top study: ${topStudy?.context.rating} (${topStudy?.context.year}).`
      : "No studies matched the query.",
    evidence: ranked.slice(0, 3).map((r) => r.context.url).join(", ") || "Geen studies gevonden voor deze vraag.",
    uncertainty: UNCERTAINTY_LABEL[uncertainty][lang],
    risk: ranked.length > 0
      ? `Resultaten zijn gebaseerd op wetenschappelijke literatuur; individuele respons kan variëren.`
      : `Geen ondersteunende literatuur gevonden voor deze vraag.`,
    options: ranked.length > 0
      ? `Bekijk ${ranked.length} studie(s) of formuleer een specifiekere vraag.`
      : `Probeer een andere formulering of bekijk de volledige bibliotheek.`,
    nextAction: (ranked.length > 0 && topStudy)
      ? `Bekijk studie: ${topStudy.context.topic}`
      : `Verken de volledige evidence library`,
  };
}

// ───────────────────────────────────────────────────────────────
// Haupt entry-point
// ───────────────────────────────────────────────────────────────

/**
 * Genereert een JARVIS-antwoord op een natuurlijke-taalvraag,
 * gebaseerd op de REZA Evidence Library (160 studies).
 *
 * Flow:
 * 1. L2.matchAndRank() → relevante studies + scoring
 * 2. buildCitationsContext() → formatteerde citaat-strings
 * 3. renderPrompt() → volledige LLM-prompt
 * 4. fetch() naar AI-provider → streaming response (of fallback)
 * 5. Return: {answer, citedStudies, source, generatedAt}
 *
 * @param query      De gebruikersvraag in natuurlijke taal
 * @param locale     Taal van het antwoord (nl/en)
 * @param opts       Optionele filters (pilar, minRating, maxResults)
 * @returns          Gestroomdlined JARVIS-response
 */
export async function generateJarvisResponse(
  query: string,
  locale: Locale,
  opts?: IntelligenceOptions,
): Promise<JarvisResponse> {
  // Fase 2: resolve coach context (null in MVP, populated bij login)
  const coach = await getCurrentCoach();

  const intelligenceOpts: IntelligenceOptions = {
    locale,
    pillar: opts?.pillar,
    minRating: opts?.minRating,
    maxResults: opts?.maxResults ?? 5,
    coachId: coach?.coachId ?? null,
  };

  const warnings: string[] = [];

  // 1. Match + rank
  const ranked: RankedStudy[] = matchAndRank(query, intelligenceOpts);

  // 2. Build citations context (max 10 studies om token-cap te respecteren)
  const citations = buildCitationsContext(ranked.slice(0, 10));

  // 3. Build cited-studies metadata (voor UI links)
  const citedStudies: CitedStudy[] = ranked.map((r) => ({
    slug: r.context.slug,
    topic: r.context.topic,
    rating: r.context.rating,
    year: r.context.year,
    authors: r.context.authors,
    url: r.context.url,
    doi: r.context.doi,
    practice: r.context.practice ?? undefined,
    relevance: r.matchReasons.join(", "),
  }));

  // 4. Probeer AI-provider (L3 orchestration)
  const config = readProviderConfig();
  if (!config) {
    warnings.push(
      "JARVIS_AI_KEY niet geconfigureerd — fallback naar statische FAQ-responder. " +
      "Stel JARVIS_AI_PROVIDER, JARVIS_AI_BASE_URL, JARVIS_AI_KEY en JARVIS_AI_MODEL in voor AI-modus.",
    );
    const fallbackAnswer = generateFallbackAnswer(
      query,
      locale,
      ranked.map((r) => ({ study: r.study, context: r.context })),
    );

    return {
      answer:
        fallbackAnswer ??
        `${FALLBACK_NO_ANSWER_MSG[locale](query)} ` +
        `Van de ${ranked.length} gestandaardeerde studies komen hier niet direct een antwoord voor. ` +
        `${FALLBACK_NO_ANSWER_SUFFIX[locale](locale)}`,
      citedStudies,
      source: "fallback" as const,
      generatedAt: new Date().toISOString(),
      warnings,
      intelligence: buildIntelligenceStructure(query, locale, ranked),
      uncertaintyLevel: inferUncertaintyLevel(ranked),
      nextActions: buildNextActions(query, locale, ranked),
    };
  }

  // 5. AI-provider call (native fetch, geen extra dependency)
  const prompt = renderPrompt(query, locale, citations, coach?.coachId);

  try {
    const response = await fetch(`${config.baseUrl}/chat/completions`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${config.apiKey}`,
      },
      body: JSON.stringify({
        model: config.model,
        messages: [{ role: "user", content: prompt }],
        max_tokens: Number(process.env.JARVIS_AI_MAX_TOKENS) || 1000,
        temperature: Number(process.env.JARVIS_AI_TEMPERATURE) || 0.3,
      }),
    });

    if (!response.ok) {
      throw new Error(`AI provider returned ${response.status}: ${response.statusText}`);
    }

    const data = await response.json();
    const answer = data.choices?.[0]?.message?.content ?? "";

    return {
      answer,
      citedStudies,
      source: "ai",
      generatedAt: new Date().toISOString(),
      warnings,
      intelligence: buildIntelligenceStructure(query, locale, ranked),
      uncertaintyLevel: inferUncertaintyLevel(ranked),
      nextActions: buildNextActions(query, locale, ranked),
    };
  } catch (err) {
    warnings.push(`AI-provider fout: ${err instanceof Error ? err.message : String(err)} — val terug naar FAQ.`);

    const fallbackAnswer = generateFallbackAnswer(
      query,
      locale,
      ranked.map((r) => ({ study: r.study, context: r.context })),
    );

    return {
      answer:
        fallbackAnswer ??
        `${FALLBACK_AI_ERROR_MSG[locale]} ` +
        `Ik vond ${ranked.length} relevante studies — bekijk ze rechtstreeks via de ` +
        `[evidence library](/${locale}/onderzoeken).`,
      citedStudies,
      source: "fallback" as const,
      generatedAt: new Date().toISOString(),
      warnings,
      intelligence: buildIntelligenceStructure(query, locale, ranked),
      uncertaintyLevel: inferUncertaintyLevel(ranked),
      nextActions: buildNextActions(query, locale, ranked),
    };
  }
}

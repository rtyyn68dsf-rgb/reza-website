import "server-only";

import type { Locale } from "@/i18n/config";

/**
 * FAQ- en prompt-configuratie voor de JARVIS UI-laag (L4).
 *
 * Deze presets verschijnen als klikbare quick-reply-buttons
 * in de ChatWidget. Elke entry koppelt een gebruikersvriendelijke
 * vraag aan een interne query-string die L3 (orchestrator) verwerkt.
 *
 * Zie TASK-HEALTH-006 — architectuurdefinitie.
 */

export interface FaqEntry {
  /** Unieke ID (voor React key + analytics). */
  id: string;
  /** Vraag zoals getoond aan de gebruiker (lokalaliseerd). */
  label: { nl: string; en: string };
  /** Interne query die naar de orchestrator wordt gestuurd. */
  query: string;
  /** Optionele pilar-filter. */
  pillar?: "training" | "voeding" | "mentaal" | "prestatie" | "herstel";
  /** Optionele min-rating filter. */
  minRating?: "A" | "B" | "C" | "D";
  /**
   * Of deze FAQ health-data vereist (Fase 3+).
   * Als true: de ChatWidget laat de knop disabled zien totdat een
   * coach is ingelogd + health API geconfigureerd is.
   */
  requiresAuth?: boolean;
}

/**
 * Seed-FAQs — gebaseerd op de meestgebruikelijke evidence-library thema's
 * in de 160 studies. Kan eenvoudig worden verrijkt zonder code-wijziging
 * in de core layers.
 */
export const jarvisFaqs: FaqEntry[] = [
  {
    id: "recovery",
    label: {
      nl: "Krachttraining en ultiede herstel?",
      en: "Strength training and recovery time?",
    },
    query: "krachttraining herstel ultiede spiergroep",
    pillar: "training",
    minRating: "A",
  },
  {
    id: "protein",
    label: {
      nl: "Hoeveel eiwit voor spieropbouw?",
      en: "How much protein for muscle growth?",
    },
    query: "eiwit consumptie spieropbouw",
    pillar: "voeding",
    minRating: "A",
  },
  {
    id: "stress",
    label: {
      nl: "Stress en prestatie — wetenschap?",
      en: "Stress and performance — evidence?",
    },
    query: "stress cortisol prestatie",
    pillar: "mentaal",
    minRating: "B",
  },
  {
    id: "sleep",
    label: {
      nl: "Slaap en atletische prestatie?",
      en: "Sleep and athletic performance?",
    },
    query: "slaap herstel atletische prestatie",
    pillar: "herstel",
    minRating: "B",
  },
  {
    id: "hydration",
    label: {
      nl: "Hydratie en krachttraining?",
      en: "Hydration and strength training?",
    },
    query: "hydratie krachttraining",
    pillar: "training",
    minRating: "B",
  },
  // Fase 3 — health-data aware queries (disabled totdat coach ingelogd is)
  {
    id: "personalized-recovery",
    label: {
      nl: "Mijn hersteltraining aanpassen...",
      en: "Personalize my recovery training...",
    },
    query: "persoonlijke hersteladvies op basis van mijn data",
    pillar: "herstel",
    minRating: "A",
    requiresAuth: true,
  },
];

/**
 * Locale-specifieke FAQ-label lookup.
 */
export function getFaqLabel(entry: FaqEntry, locale: Locale): string {
  return entry.label[locale] ?? entry.label.nl;
}

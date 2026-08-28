/**
 * JARVIS Integration — barrel export
 *
 * Laagstructuur:
 * • L1: Data Access Layer (data-access.ts) — statische evidence library imports
 * • L2: Intelligence Layer (intelligence.ts) — matching, ranking, summarization
 * • L2-ext: Auth Bridge (auth.ts) — provider-agnostic coach context
 * • L2-ext: Health Bridge (health-bridge.ts) — coach-scoped REZA Health API proxy (Fase 3)
 * • L3: AI Orchestration Layer (orchestrator.ts) — prompt-engine + provider fetch
 * • L4: UI Interaction Layer (Client-side component, API routes)
 *
 * Zie TASK-HEALTH-006 — architectuurdefinitie.
 */

export * from "./data-access";
export * from "./intelligence";
export * from "./auth";
export * from "./health-bridge";
export * from "./personalization";
export * from "./orchestrator";
export * from "./faq";

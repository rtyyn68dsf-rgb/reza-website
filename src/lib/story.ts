/**
 * Intelligence Foundation Sprint 1, Fase 3 — Storytelling Foundation.
 *
 * Doel: REZA Health Website voorbereiden op betere menselijke positionering
 * (zie JARVIS_EXPERIENCE_ROADMAP.md / JARVIS_KNOWLEDGE_RADAR_DESIGN.md voor
 * de bredere visie). Dit bestand levert alleen de datastructuur — geen
 * nieuwe pagina's, geen componenten, geen content zelf.
 *
 * Ontwerpregel, overgenomen uit nl.ts/en.ts (zie het "eerlijk data"-
 * commentaar bovenaan die bestanden): een HumanStory mag nooit een feit
 * verzinnen. Wat nog niet aangeleverd is, hoort in `pendingFacts` — een
 * expliciete, zichtbare "nog niet bekend"-vlag — in plaats van een
 * placeholder-zin die eruitziet als een echte claim.
 *
 * Geen testimonials-type hier: REZA's contentbeleid staat geen verzonnen
 * testimonials toe (zie nl.ts), en een generiek "Testimonial"-datamodel
 * zou precies uitnodigen tot het later per ongeluk invullen met
 * niet-geverifieerde quotes. Als REZA ooit echte, toestemming-gegeven
 * klantcitaten wil tonen, verdient dat een eigen, expliciet
 * verificatie-fundament (vergelijkbaar met provenance in Jarvis_UI's
 * jarvis_provenance.py) — niet dit bestand.
 */

import { validateLocaleContent, type LocaleContentIssue, type LocaleText } from "./locale-content";

/** Eén stap in een verhalende opbouw. Volgorde in `HumanStory.beats` bepaalt
 * de leesvolgorde — geen los `order`-veld nodig. */
export type StoryBeatKind = "hook" | "context" | "approach" | "outcome";

export interface StoryBeat {
  kind: StoryBeatKind;
  text: LocaleText;
}

/**
 * Eén verhalend content-item over een echt mens (bijv. de oprichter) —
 * geen personage, geen samengestelde "typische klant". `subject` is de
 * naam van de persoon over wie het verhaal gaat; niet per se de auteur.
 */
export interface HumanStory {
  /** Slug, bv. "roberto-founder-story" — stabiel, wordt niet vertaald. */
  id: string;
  subject: string;
  beats: StoryBeat[];
  /** Feiten die dit verhaal zou willen noemen maar nog niet bevestigd zijn
   * door de persoon in kwestie (bv. "jaren ondernemerschap", "opleiding").
   * Blijft leeg zodra alles bevestigd is — een niet-lege lijst is een
   * signaal, geen fout. */
  pendingFacts: string[];
}

export type StoryValidationIssue =
  | { code: "emptyId" }
  | { code: "emptySubject" }
  | { code: "noBeats" }
  | { code: "beatLocaleIssue"; beatIndex: number; kind: StoryBeatKind; issue: LocaleContentIssue };

/**
 * Pure validatie, spiegelt validateContactForm()'s stijl (foutcodes, geen
 * kant-en-klare tekst — vertaling blijft aan de UI-laag). Raist nooit.
 */
export function validateHumanStory(story: HumanStory): StoryValidationIssue[] {
  const issues: StoryValidationIssue[] = [];

  if (!story.id.trim()) issues.push({ code: "emptyId" });
  if (!story.subject.trim()) issues.push({ code: "emptySubject" });
  if (story.beats.length === 0) issues.push({ code: "noBeats" });

  story.beats.forEach((beat, beatIndex) => {
    for (const issue of validateLocaleContent(beat.text)) {
      issues.push({ code: "beatLocaleIssue", beatIndex, kind: beat.kind, issue });
    }
  });

  return issues;
}

/** True als het verhaal klaar is om te publiceren: geen validatie-issues
 * én geen openstaande feiten meer. Bewust twee losse checks (validatie vs.
 * "compleet genoeg om te tonen") i.p.v. één — een verhaal met een
 * `pendingFacts`-item is geen bug, maar moet wel bewust tegengehouden
 * worden totdat het bevestigd is. */
export function isPublishReady(story: HumanStory): boolean {
  return validateHumanStory(story).length === 0 && story.pendingFacts.length === 0;
}

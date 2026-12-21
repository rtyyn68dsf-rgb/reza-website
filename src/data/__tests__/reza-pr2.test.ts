import { describe, it, expect } from "vitest";
import { studies, studyCountByPillar, pillarOrder } from "@/data/studies";
import { studiesRezaPr2 } from "@/data/studies-reza-pr2";

/**
 * Release-QA: REZA Health PR #2-integratie (28-08-2026).
 *
 * Deze tests bewaken de harde releasecriteria:
 * 1. De 12 uit PR #2 toegevoegde studies zijn werkelijk uniek (geen PMID/slug/detail-
 *    pagina die al in de bestaande 152 studies zat).
 * 2. Elke nieuwe studie heeft geldige, verplichte velden en een werkende bron-URL.
 * 3. NL/EN zijn per studie synchroon (topic/summary beide talen aanwezig).
 * 4. De bestaande dataset blijft volledig behouden (60 + 92 = 152, plus 12 uit
 *    PR #2 en 3 uit de actualiteitenronde van 14-09-2026 = 167).
 */
describe("REZA PR #2 studietoevoeging", () => {
  it("should keep the full existing library (60 + 92) and only add 12 unique studies", () => {
    // studies100 bevat de 13-08-uitbreiding (92 na TASK-HEALTH-007-deduplicatie).
    const existing = studies.filter(
      (s) => !studiesRezaPr2.some((n) => n.slug === s.slug),
    );
    // 152 bestaande + 3 uit de actualiteitenronde = 155 buiten PR #2; totaal 167.
    // 23-09-2026: twee records uit studies100 ingetrokken (onverifieerbaar record en een dubbele opname van Grgic 2022); zie docs/actualiteit/2026-09-23-health-evidence.md.
    // 28-09-2026: + 1 uit de ronde van 28-09-2026 = 156 buiten PR #2; totaal 168.
    // 05-10-2026: + 1 uit de ronde van 05-10-2026 = 157 buiten PR #2; totaal 169.
    // 14-10-2026: + 1 uit de ronde van 14-10-2026 = 158 buiten PR #2; totaal 170.
    // 19-10-2026: + 1 uit de ronde van 19-10-2026 = 159 buiten PR #2; totaal 171.
    // 26-10-2026: + 1 uit de ronde van 26-10-2026 = 160 buiten PR #2; totaal 172.
    // 15-11-2026: + 1 uit de ronde van 15-11-2026 = 161 buiten PR #2; totaal 173.
    // 02-12-2026: + 1 uit de ronde van 02-12-2026 = 162 buiten PR #2; totaal 174.
    // 14-12-2026: + 4 uit de ronde van 14-12-2026 = 166 buiten PR #2; totaal 178.
    // 17-12-2026: + 8 uit de ronde van 17-12-2026 = 174 buiten PR #2; totaal 186.
    // 21-12-2026: + 3 uit de ronde van 21-12-2026 = 177 buiten PR #2; totaal 189.
    expect(existing.length).toBe(177); // incl. 27 uit actualiteitenrondes
    expect(studies).toHaveLength(189);
    expect(studiesRezaPr2).toHaveLength(12);
  });

  it("should add exactly 12 studies from PR #2 as genuinely new", () => {
    expect(studiesRezaPr2).toHaveLength(12);
    const pmids = studiesRezaPr2
      .map((s) => s.pmid)
      .filter((p): p is string => p !== undefined);
    // Alle 12 hebben een PMID en die moet uniek zijn binnen de hele bibliotheek.
    const allPmids = studies
      .map((s) => s.pmid)
      .filter((p): p is string => p !== undefined);
    for (const p of pmids) {
      expect(allPmids.filter((x) => x === p).length).toBe(1);
    }
  });

  it("should have unique slugs across the entire library", () => {
    const slugs = studies.map((s) => s.slug);
    const duplicates = slugs.filter((s, i) => slugs.indexOf(s) !== i);
    expect(duplicates).toEqual([]);
  });

  it("should have unique PMIDs across the entire library (where present)", () => {
    const pmids = studies
      .map((s) => s.pmid)
      .filter((p): p is string => p !== undefined);
    const duplicates = pmids.filter((p, i) => pmids.indexOf(p) !== i);
    expect(duplicates).toEqual([]);
  });

  it("should have unique DOIs across the entire library", () => {
    const dois = studies.map((s) => s.doi);
    const duplicates = dois.filter((d, i) => dois.indexOf(d) !== i);
    expect(duplicates).toEqual([]);
  });

  it("every new study should have required fields and a valid source URL", () => {
    for (const s of studiesRezaPr2) {
      expect(s.slug).toBeTruthy();
      expect(s.topic.nl).toBeTruthy();
      expect(s.topic.en).toBeTruthy();
      expect(s.summary.nl).toBeTruthy();
      expect(s.summary.en).toBeTruthy();
      expect(s.authors).toBeTruthy();
      expect(typeof s.year).toBe("number");
      expect(s.journal).toBeTruthy();
      // DOI must be valid
      expect(s.doi).toMatch(/^10\.\d{4,}[\/.].+/);
      // URL must resolve to a PubMed record (all 12 have a PMID)
      expect(s.pmid).toBeTruthy();
      expect(s.url).toMatch(/^https:\/\/pubmed\.ncbi\.nlm\.nih\.gov\/\d+\/$/);
      expect(s.url).toContain(s.pmid);
    }
  });

  it("every new study should have a valid rating and valid pillar", () => {
    for (const s of studiesRezaPr2) {
      expect(["A", "B", "C", "D"]).toContain(s.rating);
      expect(pillarOrder).toContain(s.pillar);
    }
  });

  it("NL/EN should be bilingual for topic and summary of every new study", () => {
    for (const s of studiesRezaPr2) {
      expect(s.topic.nl.trim().length).toBeGreaterThan(0);
      expect(s.topic.en.trim().length).toBeGreaterThan(0);
      expect(s.summary.nl.trim().length).toBeGreaterThan(0);
      expect(s.summary.en.trim().length).toBeGreaterThan(0);
    }
  });

  it("the new studies should be reflected in the per-pillar counts", () => {
    const total = Object.values(studyCountByPillar).reduce((a, b) => a + b, 0);
    expect(total).toBe(189);
  });

  it("the new studies should resolve via getStudyBySlug-style lookup", () => {
    for (const s of studiesRezaPr2) {
      expect(studies.some((x) => x.slug === s.slug)).toBe(true);
    }
  });

  it("no new study should duplicate a topic already covered by an identical source", () => {
    // Dit is de kern van de overlap-analyse: de 12 toegevoegde PMIDs mogen
    // niet in de bestaande 152-studies preexisteren. Controle op handicap van
    // bron-IDs (PMID) is afgedekt door de uniciteitstest hierboven; hier
    // verifiëren we dat geen enkele nieuwe study een PMID gebruikt dat al bij
    // een andere study in de bibliotheek stond.
    const existingPmids = new Set(
      studies
        .filter((s) => !studiesRezaPr2.some((n) => n.slug === s.slug))
        .map((s) => s.pmid)
        .filter((p): p is string => p !== undefined),
    );
    const newPmids = studiesRezaPr2
      .map((s) => s.pmid)
      .filter((p): p is string => p !== undefined);
    for (const p of newPmids) {
      expect(existingPmids.has(p)).toBe(false);
    }
  });
});

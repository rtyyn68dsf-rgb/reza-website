import { describe, it, expect } from "vitest";
import { studies, toStudySummaries } from "@/data/studies";
import { studies100 } from "@/data/studies100";
import sitemap from "@/app/sitemap";
import { nl } from "@/i18n/dictionaries/nl";
import { en } from "@/i18n/dictionaries/en";

/**
 * TASK-HEALTH-007 — Evidence Library Integrity Tests
 *
 * Deze tests zijn de automatische beveiliging voor toekomstige uitbreidingen.
 * Ze garanderen dat de brondata consistent blijft: unieke DOIs, unieke slugs,
 * geen dubbele PMIDs, en valide DOI-indeling.
 *
 * Nulmeting: TASK-HEALTH-002 (audit rapport)
 * Reparatie: TASK-HEALTH-007 (deze tests + datacorrecties)
 */
describe("Evidence Library Integrity", () => {
  describe("Studies array (composed: studies60 + studies100)", () => {
    it("should have the expected count after deduplication", () => {
      // studies60 (60) + studies100 (92 after 8 duplicate/removal) + 12 uit
      // PR #2 (studies-reza-pr2, 28-08-2026) = 167; actualiteitenronde 14-09-2026 = 167
      // 23-09-2026: twee records uit studies100 ingetrokken (onverifieerbaar record en een dubbele opname van Grgic 2022); zie docs/actualiteit/2026-09-23-health-evidence.md.
      // + 2 uit de inhaalronde van 23-09-2026 = 167
      // + 1 uit de ronde van 28-09-2026 = 168
      // + 1 uit de ronde van 05-10-2026 = 169
      // + 1 uit de ronde van 14-10-2026 = 170
      // + 1 uit de ronde van 19-10-2026 = 171
      // + 1 uit de ronde van 26-10-2026 = 172
      // + 1 uit de ronde van 15-11-2026 = 173
      // + 1 uit de ronde van 02-12-2026 = 174
      // + 4 uit de ronde van 14-12-2026 = 178
      // + 8 uit de ronde van 17-12-2026 = 186
      // + 3 uit de ronde van 21-12-2026 = 189
      expect(studies).toHaveLength(189);
    });

    it("should have no duplicate slugs", () => {
      const slugs = studies.map((s) => s.slug);
      const duplicates = slugs.filter((s, i) => slugs.indexOf(s) !== i);
      expect(duplicates).toEqual([]);
    });

    it("should have no duplicate DOIs", () => {
      const dois = studies.map((s) => s.doi);
      const duplicates = dois.filter((d, i) => dois.indexOf(d) !== i);
      expect(duplicates).toEqual([]);
    });

    it("should have no duplicate PMIDs (where present)", () => {
      const pmids = studies
        .map((s) => s.pmid)
        .filter((p): p is string => p !== undefined);
      const duplicates = pmids.filter((p, i) => pmids.indexOf(p) !== i);
      expect(duplicates).toEqual([]);
    });

    it("should have all DOIs matching valid format", () => {
      // DOI format: 10.xxxx/... — must start with "10." and contain no stray parentheses
      const invalidDois = studies.filter((s) => {
        const doi = s.doi;
        const validDoiPattern = /^10\.\d{4,}[\/.].+/;
        return !validDoiPattern.test(doi);
      });
      expect(invalidDois).toEqual([]);
    });

    it("should have no malformed DOIs with extra characters", () => {
      // Catches copy-paste errors like "10.1016/S2468-2667(21)00302-9)00302-9)"
      const malformed = studies.filter((s) => {
        const doi = s.doi;
        // Count parentheses — DOI format should not have stray trailing parens
        const openCount = (doi.match(/\(/g) || []).length;
        const closeCount = (doi.match(/\)/g) || []).length;
        if (openCount !== closeCount) return true;
        // Check for obvious copy-paste duplication patterns
        if (/\)[\)\]\/]+$/.test(doi)) return true;
        return false;
      });
      expect(malformed).toEqual([]);
    });
  });

  describe("studies100 array", () => {
    it("should have 90 entries after duplicate removals and withdrawals", () => {
      expect(studies100).toHaveLength(90);
    });

    it("should have no duplicate DOIs", () => {
      const dois = studies100.map((s) => s.doi);
      const duplicates = dois.filter((d, i) => dois.indexOf(d) !== i);
      expect(duplicates).toEqual([]);
    });

    it("should have no duplicate slugs", () => {
      const slugs = studies100.map((s) => s.slug);
      const duplicates = slugs.filter((s, i) => slugs.indexOf(s) !== i);
      expect(duplicates).toEqual([]);
    });

    it("should have no duplicate PMIDs", () => {
      const pmids = studies100
        .map((s) => s.pmid)
        .filter((p): p is string => p !== undefined);
      const duplicates = pmids.filter((p, i) => pmids.indexOf(p) !== i);
      expect(duplicates).toEqual([]);
    });

    it("should have all DOIs matching valid format", () => {
      const invalidDois = studies100.filter((s) => {
        const doi = s.doi;
        const validDoiPattern = /^10\.\d{4,}[\/.].+/;
        return !validDoiPattern.test(doi);
      });
      expect(invalidDois).toEqual([]);
    });
  });

  describe("Cross-file consistency", () => {
    it("no DOI should appear in both studies.ts and studies100.ts", () => {
      const dois60 = new Set(studies.slice(0, 60).map((s) => s.doi));
      const dois100 = new Set(studies100.map((s) => s.doi));
      const intersection = [...dois60].filter((d) => dois100.has(d));
      expect(intersection).toEqual([]);
    });

    it("no slug should appear in both files", () => {
      const slugs60 = new Set(studies.slice(0, 60).map((s) => s.slug));
      const slugs100 = new Set(studies100.map((s) => s.slug));
      const intersection = [...slugs60].filter((s) => slugs100.has(s));
      expect(intersection).toEqual([]);
    });

    it("no PMID should appear in both files", () => {
      const pmids60 = new Set(
        studies
          .slice(0, 60)
          .map((s) => s.pmid)
          .filter((p): p is string => p !== undefined),
      );
      const pmids100 = new Set(
        studies100
          .map((s) => s.pmid)
          .filter((p): p is string => p !== undefined),
      );
      const intersection = [...pmids60].filter((p) => pmids100.has(p));
      expect(intersection).toEqual([]);
    });
  });

  describe("Detailroutes + sitemap-integratie", () => {
    it("elke study heeft in beide talen een niet-leeg veld voor studyType, topic en summary", () => {
      const missing = studies.filter(
        (s) =>
          !s.studyType?.nl?.trim() ||
          !s.studyType?.en?.trim() ||
          !s.topic?.nl?.trim() ||
          !s.topic?.en?.trim() ||
          !s.summary?.nl?.trim() ||
          !s.summary?.en?.trim(),
      );
      expect(missing.map((s) => s.slug)).toEqual([]);
    });

    it("de sitemap verwijst naar precies 189 unieke studie-detailroutes per taal", () => {
      const urls = sitemap().map((entry) => entry.url);
      expect(new Set(urls).size).toBe(urls.length);
      const nlStudy = urls.filter((u) =>
        u.startsWith("https://rezahealthandperformance.nl/nl/onderzoeken/"),
      );
      const enStudy = urls.filter((u) =>
        u.startsWith("https://rezahealthandperformance.nl/en/onderzoeken/"),
      );
      expect(nlStudy).toHaveLength(189);
      expect(enStudy).toHaveLength(189);

      const slugs = studies.map((s) => s.slug).sort();
      const nlSlugs = nlStudy.map((u) => u.split("/onderzoeken/")[1]).sort();
      const enSlugs = enStudy.map((u) => u.split("/onderzoeken/")[1]).sort();
      expect(nlSlugs).toEqual(slugs);
      expect(enSlugs).toEqual(slugs);
    });
  });

  describe("Fixed records (TASK-HEALTH-007)", () => {
    // Gecorrigeerd 23-09-2026: PMID 29439952 verwijst naar een artikel in Blood
    // (Ebert J, 2018, paraoxonase-2); Morton et al. 2018 (BJSM) is PMID 28698222,
    // geverifieerd via PubMed E-utilities (DOI 10.1136/bjsports-2017-097608).
    it("bjsports-2017-097608 should have PMID 28698222 (Morton et al. 2018)", () => {
      const entry = studies.find(
        (s) => s.doi === "10.1136/bjsports-2017-097608",
      );
      expect(entry).toBeDefined();
      expect(entry?.pmid).toBe("28698222");
      expect(entry?.url).toBe("https://pubmed.ncbi.nlm.nih.gov/28698222/");
    });

    it("dagelijkse-stappen-totale-sterfte-2022 should have clean DOI", () => {
      const entry = studies100.find(
        (s) => s.slug === "dagelijkse-stappen-totale-sterfte-2022",
      );
      expect(entry).toBeDefined();
      expect(entry?.doi).toBe("10.1016/S2468-2667(21)00302-9");
    });

    it("trainingsfrequentie-hypertrofie-2016 should NOT exist in studies100 (duplicate removed)", () => {
      const entry = studies100.find(
        (s) => s.slug === "trainingsfrequentie-hypertrofie-2016",
      );
      expect(entry).toBeUndefined();
    });

    it("dosis-respons-wekelijks-volume-hypertrofie-2016 should NOT exist in studies100 (PMID conflict removed)", () => {
      const entry = studies100.find(
        (s) => s.slug === "dosis-respons-wekelijks-volume-hypertrofie-2016",
      );
      expect(entry).toBeUndefined();
    });

    it("volume-gematchte-belasting-hypertrofie-kracht should NOT exist in studies100 (PMID conflict removed)", () => {
      const entry = studies100.find(
        (s) => s.slug === "volume-gematchte-belasting-hypertrofie-kracht",
      );
      expect(entry).toBeUndefined();
    });
  });

  /**
   * Conclusie-eerst weergave + bronverwijzing (integratie van PR #2 bovenop
   * de data-driven bibliotheek). De ResearchCard toont per rij de
   * kernbevinding (`summary`) en linkt door naar een detailpagina met een
   * externe bronlink; de bibliotheek-lead toont het werkelijke aantal
   * publicaties uit de data. Deze tests borgen dat die aannames blijven
   * kloppen bij toekomstige uitbreidingen.
   */
  describe("Conclusie-eerst weergave + bronverwijzing", () => {
    it("elke studie heeft een niet-lege bevinding (summary) in beide talen", () => {
      const missing = studies.filter(
        (s) => !s.summary?.nl?.trim() || !s.summary?.en?.trim(),
      );
      expect(missing.map((s) => s.slug)).toEqual([]);
    });

    it("toStudySummaries levert voor elke studie een bruikbare conclusie-tekst per taal", () => {
      for (const locale of ["nl", "en"] as const) {
        const empty = toStudySummaries(studies, locale).filter(
          (s) => !s.summary?.trim() || !s.topic?.trim(),
        );
        expect(empty.map((s) => s.slug)).toEqual([]);
      }
    });

    it("elke studie heeft een https-bronlink", () => {
      const bad = studies.filter((s) => !/^https:\/\//.test(s.url));
      expect(bad.map((s) => s.slug)).toEqual([]);
    });

    it("waar een PMID aanwezig is, verwijst de bronlink naar diezelfde PubMed-record", () => {
      const mismatched = studies.filter(
        (s) => s.pmid && !s.url.includes(`/${s.pmid}`),
      );
      expect(mismatched.map((s) => [s.slug, s.pmid, s.url])).toEqual([]);
    });

    it("de bibliotheek-lead gebruikt de {count}-placeholder i.p.v. een hardgecodeerd aantal (NL + EN)", () => {
      expect(nl.onderzoeken.library.lead).toContain("{count}");
      expect(en.onderzoeken.library.lead).toContain("{count}");
      expect(nl.onderzoeken.library.lead).not.toMatch(/honderd/i);
    });
  });
});

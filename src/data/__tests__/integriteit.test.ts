import { describe, it, expect } from 'vitest';
import { studies } from '@/data/studies';
import { studies100 } from '@/data/studies100';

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
describe('Evidence Library Integrity', () => {
  describe('Studies array (composed: studies60 + studies100)', () => {
    it('should have the expected count after deduplication', () => {
      // studies60 (60) + studies100 (92 after 8 duplicate/removal) = 152
      expect(studies).toHaveLength(152);
    });

    it('should have no duplicate slugs', () => {
      const slugs = studies.map((s) => s.slug);
      const duplicates = slugs.filter((s, i) => slugs.indexOf(s) !== i);
      expect(duplicates).toEqual([]);
    });

    it('should have no duplicate DOIs', () => {
      const dois = studies.map((s) => s.doi);
      const duplicates = dois.filter((d, i) => dois.indexOf(d) !== i);
      expect(duplicates).toEqual([]);
    });

    it('should have no duplicate PMIDs (where present)', () => {
      const pmids = studies
        .map((s) => s.pmid)
        .filter((p): p is string => p !== undefined);
      const duplicates = pmids.filter((p, i) => pmids.indexOf(p) !== i);
      expect(duplicates).toEqual([]);
    });

    it('should have all DOIs matching valid format', () => {
      // DOI format: 10.xxxx/... — must start with "10." and contain no stray parentheses
      const invalidDois = studies.filter((s) => {
        const doi = s.doi;
        const validDoiPattern = /^10\.\d{4,}[\/.].+/;
        return !validDoiPattern.test(doi);
      });
      expect(invalidDois).toEqual([]);
    });

    it('should have no malformed DOIs with extra characters', () => {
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

  describe('studies100 array', () => {
    it('should have 92 entries after duplicate removals', () => {
      expect(studies100).toHaveLength(92);
    });

    it('should have no duplicate DOIs', () => {
      const dois = studies100.map((s) => s.doi);
      const duplicates = dois.filter((d, i) => dois.indexOf(d) !== i);
      expect(duplicates).toEqual([]);
    });

    it('should have no duplicate slugs', () => {
      const slugs = studies100.map((s) => s.slug);
      const duplicates = slugs.filter((s, i) => slugs.indexOf(s) !== i);
      expect(duplicates).toEqual([]);
    });

    it('should have no duplicate PMIDs', () => {
      const pmids = studies100
        .map((s) => s.pmid)
        .filter((p): p is string => p !== undefined);
      const duplicates = pmids.filter((p, i) => pmids.indexOf(p) !== i);
      expect(duplicates).toEqual([]);
    });

    it('should have all DOIs matching valid format', () => {
      const invalidDois = studies100.filter((s) => {
        const doi = s.doi;
        const validDoiPattern = /^10\.\d{4,}[\/.].+/;
        return !validDoiPattern.test(doi);
      });
      expect(invalidDois).toEqual([]);
    });
  });

  describe('Cross-file consistency', () => {
    it('no DOI should appear in both studies.ts and studies100.ts', () => {
      const dois60 = new Set(studies.slice(0, 60).map((s) => s.doi));
      const dois100 = new Set(studies100.map((s) => s.doi));
      const intersection = [...dois60].filter((d) => dois100.has(d));
      expect(intersection).toEqual([]);
    });

    it('no slug should appear in both files', () => {
      const slugs60 = new Set(studies.slice(0, 60).map((s) => s.slug));
      const slugs100 = new Set(studies100.map((s) => s.slug));
      const intersection = [...slugs60].filter((s) => slugs100.has(s));
      expect(intersection).toEqual([]);
    });

    it('no PMID should appear in both files', () => {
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

  describe('Fixed records (TASK-HEALTH-007)', () => {
    it('bjsports-2017-097608 should have PMID 29439952 (not 28698222)', () => {
      const entry = studies.find((s) => s.doi === '10.1136/bjsports-2017-097608');
      expect(entry).toBeDefined();
      expect(entry?.pmid).toBe('29439952');
      expect(entry?.url).toBe('https://pubmed.ncbi.nlm.nih.gov/29439952/');
    });

    it('dagelijkse-stappen-totale-sterfte-2022 should have clean DOI', () => {
      const entry = studies100.find((s) => s.slug === 'dagelijkse-stappen-totale-sterfte-2022');
      expect(entry).toBeDefined();
      expect(entry?.doi).toBe('10.1016/S2468-2667(21)00302-9');
    });

    it('trainingsfrequentie-hypertrofie-2016 should NOT exist in studies100 (duplicate removed)', () => {
      const entry = studies100.find((s) => s.slug === 'trainingsfrequentie-hypertrofie-2016');
      expect(entry).toBeUndefined();
    });

    it('dosis-respons-wekelijks-volume-hypertrofie-2016 should NOT exist in studies100 (PMID conflict removed)', () => {
      const entry = studies100.find((s) => s.slug === 'dosis-respons-wekelijks-volume-hypertrofie-2016');
      expect(entry).toBeUndefined();
    });

    it('volume-gematchte-belasting-hypertrofie-kracht should NOT exist in studies100 (PMID conflict removed)', () => {
      const entry = studies100.find((s) => s.slug === 'volume-gematchte-belasting-hypertrofie-kracht');
      expect(entry).toBeUndefined();
    });
  });
});

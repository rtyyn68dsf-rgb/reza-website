import { describe, expect, it } from "vitest";
import {
  getAdjacentStudiesInPillar,
  getStudiesByPillar,
  pillarOrder,
  ratingOrder,
  studies,
  toStudySummaries,
} from "@/data/studies";

/**
 * Beveiligt de navigatie- en filterlogica van de evidence library:
 * vorige/volgende binnen de pijler, en de volgordes waarop de bibliotheek
 * filtert en sorteert. Zonder deze tests kan een latere datawijziging (een
 * studie hernoemen, een pijler corrigeren) de detailpagina's stil laten
 * doodlopen of een filter leeg laten vallen.
 */
describe("navigatie tussen studiepagina's", () => {
  it("geeft binnen elke pijler een sluitende keten van vorige/volgende", () => {
    for (const pillar of pillarOrder) {
      const inPillar = getStudiesByPillar(pillar);
      if (inPillar.length === 0) continue;

      const first = getAdjacentStudiesInPillar(inPillar[0].slug);
      expect(first.previous).toBeNull();

      const last = getAdjacentStudiesInPillar(inPillar[inPillar.length - 1].slug);
      expect(last.next).toBeNull();

      if (inPillar.length > 2) {
        const middle = Math.floor(inPillar.length / 2);
        const neighbours = getAdjacentStudiesInPillar(inPillar[middle].slug);
        expect(neighbours.previous?.slug).toBe(inPillar[middle - 1].slug);
        expect(neighbours.next?.slug).toBe(inPillar[middle + 1].slug);
      }
    }
  });

  it("houdt buren binnen dezelfde pijler en verwijst nooit naar zichzelf", () => {
    for (const study of studies) {
      const { previous, next } = getAdjacentStudiesInPillar(study.slug);
      for (const neighbour of [previous, next]) {
        if (!neighbour) continue;
        expect(neighbour.pillar).toBe(study.pillar);
        expect(neighbour.slug).not.toBe(study.slug);
      }
    }
  });

  it("meldt een onbekende slug zonder te crashen", () => {
    expect(getAdjacentStudiesInPillar("deze-slug-bestaat-niet")).toEqual({
      previous: null,
      next: null,
    });
  });
});

describe("filter- en sorteerdata", () => {
  it("dekt met ratingOrder elke bewijskracht die in de data voorkomt", () => {
    for (const rating of new Set(studies.map((s) => s.rating))) {
      expect(ratingOrder).toContain(rating);
    }
  });

  it("dekt met pillarOrder elke pijler die in de data voorkomt", () => {
    for (const pillar of new Set(studies.map((s) => s.pillar))) {
      expect(pillarOrder).toContain(pillar);
    }
  });

  it("levert per taal een samenvatting met alle velden die de index toont", () => {
    for (const locale of ["nl", "en"] as const) {
      const summaries = toStudySummaries(studies, locale);
      expect(summaries).toHaveLength(studies.length);
      for (const summary of summaries) {
        expect(summary.topic.length).toBeGreaterThan(0);
        expect(summary.summary.length).toBeGreaterThan(0);
        expect(summary.firstAuthor.length).toBeGreaterThan(0);
        expect(summary.journal.length).toBeGreaterThan(0);
        expect(Number.isInteger(summary.year)).toBe(true);
      }
    }
  });
});

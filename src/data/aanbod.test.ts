import { describe, expect, it } from "vitest";
import { bedrag, basisPrijsPerPersoon, formatEuro, FORMULES, FREQUENTIES, lessen, PRIJS_PER_LES_CENT, vorm, VORMEN, voordeel } from "@/data/aanbod";

describe("aanbod: tarieven", () => {
  it("houdt de afgesproken bedragen aan: €80 per les, blokken met €20, €50 en €100 korting, kaarten €750 en €1450", () => {
    expect(PRIJS_PER_LES_CENT).toBe(8000);
    expect(bedrag(vorm("vier"), "1-op-1", 1)).toBe(30000);
    expect(bedrag(vorm("acht"), "1-op-1", 1)).toBe(59000);
    expect(bedrag(vorm("twaalf"), "1-op-1", 1)).toBe(86000);
    expect(bedrag(vorm("tien"), "1-op-1", 1)).toBe(75000);
    expect(bedrag(vorm("twintig"), "1-op-1", 1)).toBe(145000);
  });

  it("deelt bij 1-op-2 elke prijs precies door twee per persoon", () => {
    expect(basisPrijsPerPersoon("1-op-2")).toBe(4000);
    for (const v of VORMEN) {
      for (const f of FREQUENTIES) expect(bedrag(v, "1-op-2", f) * 2).toBe(bedrag(v, "1-op-1", f));
    }
  });

  it("verdubbelt bij twee trainingen per week lessen en korting van een blok, en laat een kaart gelijk", () => {
    expect(bedrag(vorm("acht"), "1-op-1", 2)).toBe(2 * 59000);
    expect(voordeel(vorm("twaalf"), "1-op-1", 2)).toBe(20000);
    expect(bedrag(vorm("tien"), "1-op-1", 2)).toBe(bedrag(vorm("tien"), "1-op-1", 1));
  });

  it("is per les nooit duurder dan losse lessen, en een langer blok is per les voordeliger", () => {
    for (const v of VORMEN) for (const formule of FORMULES) for (const f of FREQUENTIES) expect(voordeel(v, formule, f)).toBeGreaterThan(0);
    const perLes = (id: "vier" | "acht" | "twaalf") => bedrag(vorm(id), "1-op-1", 1) / lessen(vorm(id), 1);
    expect(perLes("acht")).toBeLessThan(perLes("vier"));
    expect(perLes("twaalf")).toBeLessThan(perLes("acht"));
  });

  it("schrijft bedragen in de taal van de pagina", () => {
    expect(formatEuro(8000, "nl").replace(/\s/g, " ")).toBe("€ 80");
    expect(formatEuro(7250, "nl").replace(/\s/g, " ")).toBe("€ 72,50");
    expect(formatEuro(7250, "en")).toBe("€72.50");
  });
});

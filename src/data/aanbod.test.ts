import { describe, expect, it } from "vitest";
import {
  bedragPerBetaling,
  formatEuro,
  FORMULES,
  FREQUENTIES,
  PRIJS_PER_LES_CENT,
  prijsPerLesPerPersoon,
  vorm,
  VORMEN,
  voordeelPerBetaling,
} from "@/data/aanbod";

describe("aanbod: tarieven", () => {
  it("houdt de afgesproken bedragen aan (€80 per les, €300 per 4 weken, €750 en €1450)", () => {
    expect(PRIJS_PER_LES_CENT).toBe(8000);
    expect(bedragPerBetaling(vorm("vierwekelijks"), "1-op-1", 1)).toBe(30000);
    expect(bedragPerBetaling(vorm("tien"), "1-op-1", 1)).toBe(75000);
    expect(bedragPerBetaling(vorm("twintig"), "1-op-1", 1)).toBe(145000);
  });

  it("deelt bij 1-op-2 elke prijs precies door twee per persoon", () => {
    expect(prijsPerLesPerPersoon(PRIJS_PER_LES_CENT, "1-op-2")).toBe(4000);
    for (const v of VORMEN) {
      for (const f of FREQUENTIES) {
        expect(bedragPerBetaling(v, "1-op-2", f) * 2).toBe(bedragPerBetaling(v, "1-op-1", f));
      }
    }
  });

  it("verdubbelt een abonnement bij twee trainingen per week, en laat een rittenkaart gelijk", () => {
    expect(bedragPerBetaling(vorm("vierwekelijks"), "1-op-1", 2)).toBe(60000);
    expect(bedragPerBetaling(vorm("tien"), "1-op-1", 2)).toBe(bedragPerBetaling(vorm("tien"), "1-op-1", 1));
  });

  it("is per les nooit duurder dan een losse les, en het halfjaar is het voordeligst", () => {
    for (const v of VORMEN) {
      expect(v.perLesCent).toBeLessThan(PRIJS_PER_LES_CENT);
      for (const formule of FORMULES) for (const f of FREQUENTIES) expect(voordeelPerBetaling(v, formule, f)).toBeGreaterThan(0);
    }
    const goedkoopste = Math.min(...VORMEN.map((v) => v.perLesCent));
    expect(vorm("halfjaar").perLesCent).toBe(goedkoopste);
  });

  it("schrijft bedragen in de taal van de pagina", () => {
    expect(formatEuro(8000, "nl").replace(/\s/g, " ")).toBe("€ 80");
    expect(formatEuro(7250, "nl").replace(/\s/g, " ")).toBe("€ 72,50");
    expect(formatEuro(7250, "en")).toBe("€72.50");
  });
});

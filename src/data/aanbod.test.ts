import { describe, expect, it } from "vitest";
import { bedrag, basisPrijsPerPersoon, besparingProcent, formatDag, formatEuro, FORMULES, FREQUENTIES, lessen, PRIJS_PER_LES_CENT, PROEFTRAJECT, vorm, VORMEN, voordeel, zondagVanDezeWeek } from "@/data/aanbod";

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

describe("aanbod: besparing en proeftraject", () => {
  it("rondt besparingspercentages naar beneden af", () => {
    expect(besparingProcent(vorm("vier"), 1)).toBe(6);
    expect(besparingProcent(vorm("acht"), 1)).toBe(7);
    expect(besparingProcent(vorm("twaalf"), 1)).toBe(10);
    expect(besparingProcent(vorm("twaalf"), 2)).toBe(10);
    expect(besparingProcent(vorm("twintig"), 1)).toBe(9);
  });

  it("vindt de zondag van de lopende week in Nederlandse tijd", () => {
    expect(formatDag(zondagVanDezeWeek(new Date("2026-11-30T09:00:00Z")), "nl")).toBe("zondag 6 december");
    expect(formatDag(zondagVanDezeWeek(new Date("2026-12-06T22:30:00Z")), "nl")).toBe("zondag 6 december");
    expect(formatDag(zondagVanDezeWeek(new Date("2026-12-06T23:30:00Z")), "nl")).toBe("zondag 13 december");
    expect(formatDag(zondagVanDezeWeek(new Date("2026-12-06T12:00:00Z")), "en")).toBe("Sunday 6 December");
    expect(PROEFTRAJECT.plekkenPerWeek).toBe(20);
  });
});

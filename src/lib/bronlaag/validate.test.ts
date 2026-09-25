// @vitest-environment node
import { describe, expect, it } from "vitest";

import { checkLocalized, checkText, legalReferencesNotInSource, numbersNotInSource } from "./validate";

const ABSTRACT =
  "We included 67 studies with 2058 participants (mean age 25 years, 79% men). Each additional set added 0.37% growth; the difference was 3.9%.";

describe("numbersNotInSource", () => {
  it("accepteert getallen die in de bron staan, ook met komma of duizendtalpunt", () => {
    expect(numbersNotInSource("67 onderzoeken, 2.058 deelnemers, 79% mannen, 0,37% per set", ABSTRACT)).toEqual([]);
  });

  it("vangt een verzonnen deelnemersaantal", () => {
    expect(numbersNotInSource("67 onderzoeken met 3000 deelnemers", ABSTRACT)).toEqual(["3000"]);
  });

  it("vangt een afgerond of verschoven percentage", () => {
    expect(numbersNotInSource("ongeveer 4% verschil", ABSTRACT)).toEqual(["4"]);
  });
});

describe("checkText", () => {
  const rules = { maxLength: 80, source: ABSTRACT };

  it("laat een correcte, korte tekst door", () => {
    expect(checkText("Meer sets gaven meer spiergroei: 0,37% per extra set.", rules)).toEqual({ ok: true });
  });

  it.each([
    ["", "leeg"],
    ["a".repeat(81), "te lang"],
    ["Meer sets — meer groei", "gedachtestreepje"],
    ["Krachttraining voorkomt blessures", "claimtaal"],
    ["This protects your joints", "claimtaal"],
  ])("weigert %j (%s)", (value, reason) => {
    const result = checkText(value, rules);
    expect(result.ok).toBe(false);
    expect(result.ok ? "" : result.reason).toContain(reason);
  });
});

describe("checkLocalized", () => {
  const rules = { maxLength: 80, source: ABSTRACT };

  it("vraagt dat beide talen slagen", () => {
    expect(checkLocalized({ nl: "67 onderzoeken", en: "67 studies" }, rules)).toEqual({ ok: true });
    const result = checkLocalized({ nl: "67 onderzoeken", en: "68 studies" }, rules);
    expect(result.ok).toBe(false);
  });

  it("weigert een half ingevuld veld", () => {
    expect(checkLocalized({ nl: "67 onderzoeken" }, rules).ok).toBe(false);
    expect(checkLocalized(undefined, rules).ok).toBe(false);
  });
});

describe("legalReferencesNotInSource", () => {
  const UITSPRAAK = "4.3 Het hof overweegt als volgt. Op grond van artikel 15 AVG heeft betrokkene recht op inzage. 4.4 Daarom";

  it("accepteert verwijzingen die in de uitspraak staan", () => {
    expect(legalReferencesNotInSource("Het hof oordeelt (r.o. 4.3) dat artikel 15 AVG ...", UITSPRAAK)).toEqual([]);
  });

  it("vangt een verzonnen rechtsoverweging of artikel", () => {
    expect(legalReferencesNotInSource("Zie r.o. 5.1 en artikel 17 AVG.", UITSPRAAK)).toEqual(["r.o. 5.1", "artikel 17"]);
  });
});

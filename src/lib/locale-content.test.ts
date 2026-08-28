import { describe, it, expect } from "vitest";
import { hasAllLocales, validateLocaleContent } from "./locale-content";

describe("validateLocaleContent", () => {
  it("geeft geen issues voor content die voor elke taal een niet-lege waarde heeft", () => {
    expect(validateLocaleContent({ nl: "Hallo", en: "Hello" })).toEqual([]);
  });

  it("meldt missingLocale voor een taal die volledig ontbreekt", () => {
    const issues = validateLocaleContent({ nl: "Hallo" });
    expect(issues).toContainEqual({ code: "missingLocale", locale: "en" });
  });

  it("meldt emptyLocale voor een taal met een lege string", () => {
    const issues = validateLocaleContent({ nl: "Hallo", en: "" });
    expect(issues).toContainEqual({ code: "emptyLocale", locale: "en" });
  });

  it("gebruikt de meegegeven isEmpty-functie voor niet-string content", () => {
    const content = { nl: [] as string[], en: ["a"] };
    const issues = validateLocaleContent(content, (value) => value.length === 0);
    expect(issues).toEqual([{ code: "emptyLocale", locale: "nl" }]);
  });

  it("meldt zowel missingLocale als emptyLocale tegelijk als beide voorkomen", () => {
    const issues = validateLocaleContent({ nl: "" });
    expect(issues).toHaveLength(2);
    expect(issues).toContainEqual({ code: "emptyLocale", locale: "nl" });
    expect(issues).toContainEqual({ code: "missingLocale", locale: "en" });
  });
});

describe("hasAllLocales", () => {
  it("is true voor volledige content", () => {
    expect(hasAllLocales({ nl: "Hallo", en: "Hello" })).toBe(true);
  });

  it("is false zodra één taal ontbreekt of leeg is", () => {
    expect(hasAllLocales({ nl: "Hallo" })).toBe(false);
    expect(hasAllLocales({ nl: "Hallo", en: "" })).toBe(false);
  });
});

import { describe, it, expect } from "vitest";
import { isPublishReady, validateHumanStory, type HumanStory } from "./story";

function validStory(overrides: Partial<HumanStory> = {}): HumanStory {
  return {
    id: "roberto-founder-story",
    subject: "Roberto",
    beats: [
      { kind: "hook", text: { nl: "Waarom REZA bestaat.", en: "Why REZA exists." } },
      { kind: "outcome", text: { nl: "Wat het oplevert.", en: "What it delivers." } },
    ],
    pendingFacts: [],
    ...overrides,
  };
}

describe("validateHumanStory", () => {
  it("geeft geen issues voor een volledig, geldig verhaal", () => {
    expect(validateHumanStory(validStory())).toEqual([]);
  });

  it("meldt emptyId voor een lege of alleen-whitespace id", () => {
    expect(validateHumanStory(validStory({ id: "" }))).toContainEqual({ code: "emptyId" });
    expect(validateHumanStory(validStory({ id: "   " }))).toContainEqual({ code: "emptyId" });
  });

  it("meldt emptySubject voor een lege subject", () => {
    expect(validateHumanStory(validStory({ subject: "" }))).toContainEqual({ code: "emptySubject" });
  });

  it("meldt noBeats voor een verhaal zonder enige beat", () => {
    expect(validateHumanStory(validStory({ beats: [] }))).toContainEqual({ code: "noBeats" });
  });

  it("meldt beatLocaleIssue met de juiste beatIndex en kind voor een ontbrekende vertaling", () => {
    const story = validStory({
      beats: [{ kind: "context", text: { nl: "Alleen Nederlands" } as HumanStory["beats"][number]["text"] }],
    });
    const issues = validateHumanStory(story);
    expect(issues).toContainEqual({
      code: "beatLocaleIssue",
      beatIndex: 0,
      kind: "context",
      issue: { code: "missingLocale", locale: "en" },
    });
  });

  it("verzamelt issues over meerdere beats heen, elk met de eigen index", () => {
    const story = validStory({
      beats: [
        { kind: "hook", text: { nl: "", en: "Hook" } },
        { kind: "approach", text: { nl: "Aanpak", en: "" } },
      ],
    });
    const issues = validateHumanStory(story);
    expect(issues).toContainEqual({ code: "beatLocaleIssue", beatIndex: 0, kind: "hook", issue: { code: "emptyLocale", locale: "nl" } });
    expect(issues).toContainEqual({ code: "beatLocaleIssue", beatIndex: 1, kind: "approach", issue: { code: "emptyLocale", locale: "en" } });
  });
});

describe("isPublishReady", () => {
  it("is true voor een geldig verhaal zonder openstaande feiten", () => {
    expect(isPublishReady(validStory())).toBe(true);
  });

  it("is false zodra er nog pendingFacts openstaan, ook als het verhaal zelf geldig is", () => {
    expect(isPublishReady(validStory({ pendingFacts: ["jaren ondernemerschap"] }))).toBe(false);
  });

  it("is false als het verhaal validatie-issues heeft, ook zonder pendingFacts", () => {
    expect(isPublishReady(validStory({ id: "" }))).toBe(false);
  });
});

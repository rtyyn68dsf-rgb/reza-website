import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { describeAiAssistUsage, NullEvidenceAssistProvider } from "../evidence-assist";

describe("NullEvidenceAssistProvider", () => {
  it("levert nooit een gezaghebbende evidenceClass — alleen een lege, expliciet niet-bindende suggestie", async () => {
    const provider = new NullEvidenceAssistProvider();
    const suggestion = await provider.suggest({
      sourceName: "Test Journal",
      sourceUrl: "https://example.org",
      sourcePublicationDate: "2026-01-01",
      topic: "test",
    });
    expect(suggestion.suggestedEvidenceClass).toBeUndefined();
    expect(suggestion.providerName).toBe("null");
  });
});

describe("describeAiAssistUsage", () => {
  it("bevat provider én model in de audit-reason-tekst", () => {
    const text = describeAiAssistUsage({ providerName: "anthropic", modelName: "claude-x" });
    expect(text).toContain("anthropic/claude-x");
  });

  it("valt terug op alleen de providernaam zonder modelName", () => {
    const text = describeAiAssistUsage({ providerName: "anthropic" });
    expect(text).toContain("anthropic");
  });
});

describe("architectuurgrens — AI-laag blijft gescheiden van persistence (besluit 15-08-2026, punt 1)", () => {
  it("evidence-assist.ts importeert nooit uit src/lib/db of src/lib/actuality/adapters", () => {
    const path = fileURLToPath(new URL("../evidence-assist.ts", import.meta.url));
    const source = readFileSync(path, "utf-8");
    const importLines = source.split("\n").filter((line) => line.trim().startsWith("import"));
    for (const line of importLines) {
      expect(line).not.toMatch(/\/db\//);
      expect(line).not.toMatch(/\/adapters\//);
    }
  });
});

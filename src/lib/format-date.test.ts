import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, it, expect } from "vitest";
import { formatLongDate } from "./format-date";

describe("formatLongDate", () => {
  it("zet een ISO-datum om naar een leesbare NL-datum zonder machine-artefacten", () => {
    const out = formatLongDate("2026-08-28T00:00:00.000Z", "nl");
    expect(out).toBe("28 augustus 2026");
    expect(out).not.toMatch(/[TZ]|:00|\d{4}-\d{2}-\d{2}/);
  });

  it("zet een ISO-datum om naar een leesbare EN-datum", () => {
    expect(formatLongDate("2026-08-28T00:00:00.000Z", "en")).toBe("28 August 2026");
  });

  it("gebruikt UTC zodat de dag niet verschuift door de tijdzone van de server", () => {
    expect(formatLongDate("2026-01-01T00:00:00.000Z", "nl")).toBe("1 januari 2026");
  });

  it("valt terug op de invoer bij een ongeldige datum in plaats van 'Invalid Date'", () => {
    expect(formatLongDate("niet-een-datum", "nl")).toBe("niet-een-datum");
  });
});

/**
 * Regressiebescherming voor WCAG 1.4.10 (Reflow): studietitels kunnen
 * lange, ononderbroken woorden bevatten (bv. "postmenopausal"). Zonder
 * een word-wrap-utility duwt de <h1> op de detailpagina de layout bij
 * 320px buiten de viewport (horizontaal scrollen). Browser-QA op
 * 2026-08-28 bevestigde de fix; deze test voorkomt een stille regressie.
 */
describe("onderzoeken detailpagina — titel-wrapping", () => {
  it("de <h1> houdt een overflow-wrap-utility voor lange titels", () => {
    const source = readFileSync(
      join(process.cwd(), "src/app/[locale]/onderzoeken/[slug]/page.tsx"),
      "utf8",
    );
    // De titel staat sinds de gelaagde opbouw (11-09-2026) op een eigen
    // regel onder de <h1>; de test controleert daarom de <h1>-regel zelf.
    const h1Line = source.split("\n").find((l) => l.includes("<h1"));
    expect(h1Line, "kon de <h1> niet vinden").toBeDefined();
    expect(h1Line).toMatch(/overflow-wrap:anywhere|break-words|hyphens-auto/);
    expect(source).toContain("study.topic[locale]");
  });
});

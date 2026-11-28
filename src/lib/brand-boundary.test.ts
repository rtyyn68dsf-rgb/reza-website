import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

function sourceFiles(directory: string): string[] {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) return sourceFiles(path);
    return /\.(ts|tsx)$/.test(entry.name) && !entry.name.includes(".test.") ? [path] : [];
  });
}

/*
 * Koerswijziging 11-11-2026 (besluit Roberto Djaló): REZA Health & Performance
 * noemt voortaan bewust REZA AI Solutions (mede-ontwikkelaar van de Strength
 * Tracker) en verwijst naar Open Air Baarn en Open Air Amersfoort. REZA Fit
 * vervalt op 26-11-2026: de samenwerking gaat niet door.
 * Die namen zijn daarom uit de verboden lijst gehaald. De externe leadmerken
 * blijven buiten de site, en de adressen van de doorverwijzingen staan op één
 * plek (src/data/partners.ts).
 */
describe("publieke merkgrens", () => {
  const files = sourceFiles(join(process.cwd(), "src"));

  it("houdt externe leadmerken buiten REZA Health", () => {
    const publicSource = files.map((path) => readFileSync(path, "utf8")).join("\n");
    expect(publicSource).not.toMatch(/ClientFlow|ServiceFlow/i);
  });

  it("houdt de lanceerdatum van 2028 geheim: alleen het jaar mag publiek (besluit 11-11-2026)", () => {
    const publicSource = files.map((path) => readFileSync(path, "utf8")).join("\n");
    expect(publicSource).not.toMatch(/1\s+(januari|january)\s+2028|(januari|january)\s+1,?\s+2028|2028-01-01/i);
  });

  it("noemt REZA Fit nergens meer op de site (26-11-2026)", () => {
    const publicSource = files
      .filter((path) => !/\.test\.tsx?$/.test(path))
      .map((path) => readFileSync(path, "utf8").replace(/\/\*[\s\S]*?\*\/|\/\/.*$/gm, ""))
      .join("\n");
    expect(publicSource).not.toMatch(/REZA\s?Fit|rezafit\.nl/i);
  });

  it("zet de adressen van de doorverwijzingen alleen in src/data/partners.ts", () => {
    const elders = files.filter(
      (path) => !path.endsWith(join("data", "partners.ts")) && /openair(baarn|amersfoort)\.nl|rezafit\.nl|yinyanghealth\.(nl|com)/i.test(readFileSync(path, "utf8")),
    );
    expect(elders).toEqual([]);
  });
});

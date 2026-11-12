import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

/**
 * Regressietest bij de redesign van 14-10-2026: inhoud is standaard zichtbaar,
 * ook zonder JavaScript. Vervangt de oude Reveal-test; het Reveal-component
 * (inhoud op opacity:0 tot een IntersectionObserver vuurde) bestaat niet meer.
 */
function sourceFiles(directory: string): string[] {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) return entry.name === "__tests__" ? [] : sourceFiles(path);
    return /\.(ts|tsx)$/.test(entry.name) && !entry.name.includes(".test.") ? [path] : [];
  });
}

const root = join(process.cwd(), "src");
const sources = sourceFiles(root).map((path) => ({ path, text: readFileSync(path, "utf8") }));
const css = readFileSync(join(root, "app", "globals.css"), "utf8");

describe("inhoud zonder JavaScript", () => {
  it("gebruikt nergens meer scroll-reveals", () => {
    const offenders = sources.filter(({ text }) => /<Reveal\b|from "@\/components\/ui\/Reveal"|className=\{?["'`][^"'`]*\breveal\b/.test(text));
    expect(offenders.map(({ path }) => path)).toEqual([]);
    expect(css).not.toMatch(/@utility reveal\b/);
  });

  it("rendert de onderzoeksbibliotheek in de statische HTML (geen useSearchParams-bailout)", () => {
    const library = sources.find(({ path }) => path.endsWith(join("research", "ResearchLibrary.tsx")));
    expect(library?.text).not.toMatch(/\buseSearchParams\(|import[^;]*useSearchParams/);
    const page = sources.find(({ path }) => path.endsWith(join("onderzoeken", "page.tsx")));
    expect(page?.text).not.toMatch(/<Suspense/);
  });

  it("beweegt alleen via CSS, met de gewone opmaak als eindtoestand (DESIGN.md §5)", () => {
    // Geen keyframe mag eindigen in een verborgen toestand: alleen `from` zet opacity op 0.
    const hiddenEnd = css.match(/(?:\bto|100%)\s*\{[^}]*opacity:\s*0\b/g) ?? [];
    expect(hiddenEnd).toEqual([]);
    // Scroll-tijdlijnen staan altijd achter @supports en prefers-reduced-motion.
    const timelines = css.split("animation-timeline: view()").length - 1;
    const guarded = css.split("@supports (animation-timeline: view())").length - 1;
    expect(timelines).toBe(guarded * 2); // per blok: één in de @supports-voorwaarde, één als declaratie
    expect(css).toMatch(/prefers-reduced-motion: reduce[\s\S]*animation-duration: 0\.01ms !important/);
    // Geen IntersectionObserver om inhoud te tonen.
    const observers = sources.filter(({ text }) => /IntersectionObserver/.test(text));
    expect(observers.map(({ path }) => path)).toEqual([]);
  });

  it("bevat geen glows, schaduwen of filmkorrel in het ontwerpsysteem", () => {
    expect(css).not.toMatch(/box-shadow|backdrop-filter|feTurbulence|radial-gradient/);
    const shadowClasses = sources.filter(({ text }) => /\bshadow-\[|\bshadow-(sm|md|lg|xl|2xl)\b|\bblur-\[/.test(text));
    expect(shadowClasses.map(({ path }) => path)).toEqual([]);
  });
});

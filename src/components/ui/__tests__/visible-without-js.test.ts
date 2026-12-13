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
// De dieptelaag (herziening 13-12-2026): de enige plek waar verloop, schaduw, gloed en glas mogen.
const diepte = readFileSync(join(root, "app", "diepte.css"), "utf8");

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

  it("bevat geen glows, schaduwen of filmkorrel buiten de dieptelaag", () => {
    expect(css).not.toMatch(/box-shadow|backdrop-filter|feTurbulence|radial-gradient/);
    const shadowClasses = sources.filter(({ text }) => /\bshadow-\[|\bshadow-(sm|md|lg|xl|2xl)\b|\bblur-\[/.test(text));
    expect(shadowClasses.map(({ path }) => path)).toEqual([]);
  });

  it("houdt de dieptelaag binnen haar regels (DESIGN.md, herziening 13-12-2026)", () => {
    const zonderPatroon = diepte.replace(/url\("data:[^"]*"\)/g, "");
    // Geen nieuwe kleuren: geen hex, alleen tokens; rgb() uitsluitend voor zwart (schaduw en vignet).
    expect(zonderPatroon.match(/#[0-9a-fA-F]{3,8}\b/g) ?? []).toEqual([]);
    const rgb = zonderPatroon.match(/rgba?\([^)]*\)/g) ?? [];
    expect(rgb.filter((value) => !/^rgb\(0 0 0 \//.test(value))).toEqual([]);
    expect(zonderPatroon).not.toMatch(/\bhsl\(|\boklch\(|\blab\(/);
    // In keyframes bewegen alleen transform en opacity.
    const keyframes = diepte.match(/@keyframes[^{]*\{(?:[^{}]*\{[^{}]*\})*\s*\}/g) ?? [];
    expect(keyframes.length).toBeGreaterThan(0);
    const properties = keyframes.flatMap((block) => [...block.matchAll(/([a-z-]+)\s*:/g)].map((match) => match[1]));
    expect(properties.filter((property) => property !== "transform" && property !== "opacity")).toEqual([]);
    // De scroll-tijdlijn staat achter @supports en prefers-reduced-motion.
    expect(diepte.split("animation-timeline: scroll(").length - 1).toBe(2); // één in de @supports-voorwaarde, één als declaratie
    expect(diepte).toMatch(/@supports \(animation-timeline: scroll\(\)\)\s*\{\s*@media \(prefers-reduced-motion: no-preference\)/);
    // Uitwegen: stil bij verminderde beweging, weg bij afdrukken. Geen filmkorrel.
    expect(diepte).toMatch(/@media \(prefers-reduced-motion: reduce\)/);
    expect(diepte).toMatch(/@media print/);
    expect(diepte).not.toMatch(/feTurbulence/);
    // Het gekantelde patroon wordt afgesneden; anders wordt de pagina breder dan het scherm (mobiel menu).
    expect(diepte).toMatch(/\.diepteveld-raster \{[^}]*overflow: hidden/);
    // De laag bepaalt nooit of inhoud zichtbaar is: de twee clientcomponenten gebruiken geen observer.
    const laag = sources.filter(({ path }) => path.includes(join("components", "diepte")));
    expect(laag.length).toBeGreaterThan(0);
    expect(laag.filter(({ text }) => /IntersectionObserver|display:\s*"none"|visibility/.test(text)).map(({ path }) => path)).toEqual([]);
  });
});

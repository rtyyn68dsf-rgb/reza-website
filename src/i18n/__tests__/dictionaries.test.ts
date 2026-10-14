import { describe, expect, it } from "vitest";
import { nl } from "@/i18n/dictionaries/nl";
import { en } from "@/i18n/dictionaries/en";
import { locales } from "@/i18n/config";
import { errorCopy } from "@/i18n/error-copy";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

/**
 * De `Dictionary`-type dwingt af dat `en` dezelfde vorm heeft als `nl`,
 * maar niet dat er geen lege of nog-Nederlandse waarden in staan, en niet
 * dat arrays even lang zijn (een ontbrekende pijler of stap valt dan pas
 * in de browser op). Deze test controleert dat wél.
 */
function paths(value: unknown, prefix = ""): string[] {
  if (Array.isArray(value)) {
    return value.flatMap((item, i) => paths(item, `${prefix}[${i}]`));
  }
  if (value && typeof value === "object") {
    return Object.entries(value as Record<string, unknown>).flatMap(([key, child]) =>
      paths(child, prefix ? `${prefix}.${key}` : key),
    );
  }
  return [prefix];
}

describe("dictionaries", () => {
  it("hebben exact dezelfde sleutels en arraylengtes", () => {
    expect(paths(en)).toEqual(paths(nl));
  });

  it("bevatten nergens een lege tekst", () => {
    for (const [name, dictionary] of [
      ["nl", nl],
      ["en", en],
    ] as const) {
      const empty = collect(dictionary).filter(([, text]) => text.trim() === "");
      expect(empty.map(([path]) => `${name}.${path}`)).toEqual([]);
    }
  });

  it("laat de tokens in de bibliotheekteksten in beide talen staan", () => {
    // Deze tokens worden bij het renderen vervangen; verdwijnen ze uit de
    // copy, dan toont de pagina stil een verkeerd of ontbrekend getal.
    expect(nl.onderzoeken.library.lead).toContain("{count}");
    expect(en.onderzoeken.library.lead).toContain("{count}");
    for (const dictionary of [nl, en]) {
      expect(dictionary.onderzoeken.controls.showingCount).toContain("{shown}");
      expect(dictionary.onderzoeken.controls.showingCount).toContain("{total}");
    }
  });

  it("dekt elke ondersteunde taal", () => {
    // `get-dictionary` zelf is server-only en kan niet in een test-omgeving
    // worden geïmporteerd; hier controleren we de bron waar die uit put.
    const available: Record<string, unknown> = { nl, en };
    for (const locale of locales) {
      expect(available[locale]).toBeDefined();
    }
  });
});

/**
 * Redesign 14-10-2026: het hele woordenboek zat via de foutgrenzen (Client
 * Components) in de JavaScript van elke pagina, en via de header in de HTML.
 * De foutschermen lezen nu `errorCopy`; deze tests houden dat zo.
 */
describe("woordenboek buiten de clientbundel", () => {
  it("foutschermen gebruiken dezelfde teksten als de woordenboeken", () => {
    expect(nl.errorPage).toEqual(errorCopy.nl);
    expect(en.errorPage).toEqual(errorCopy.en);
    expect(nl.meta.siteName).toBe(errorCopy.siteName);
    expect(en.meta.siteName).toBe(errorCopy.siteName);
  });

  it("geen Client Component importeert een woordenboek als waarde", () => {
    const files = (dir: string): string[] =>
      readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
        const path = join(dir, entry.name);
        if (entry.isDirectory()) return entry.name === "__tests__" ? [] : files(path);
        return /\.(ts|tsx)$/.test(entry.name) && !entry.name.includes(".test.") ? [path] : [];
      });
    const valueImport = /^import\s+(?!type\b)[^;]*from\s+["'](@\/i18n\/dictionaries\/(nl|en)|@\/i18n\/get-dictionary)["']/m;
    const offenders = files(join(process.cwd(), "src"))
      .map((path) => ({ path, text: readFileSync(path, "utf8") }))
      .filter(({ text }) => /^["']use client["']/.test(text.trimStart()) && valueImport.test(text))
      .map(({ path }) => path);
    expect(offenders).toEqual([]);
  });
});

/** Alle bladtekstwaarden met hun pad, voor gerichte foutmeldingen. */
function collect(value: unknown, prefix = ""): Array<[string, string]> {
  if (typeof value === "string") return [[prefix, value]];
  if (Array.isArray(value)) {
    return value.flatMap((item, i) => collect(item, `${prefix}[${i}]`));
  }
  if (value && typeof value === "object") {
    return Object.entries(value as Record<string, unknown>).flatMap(([key, child]) =>
      collect(child, prefix ? `${prefix}.${key}` : key),
    );
  }
  return [];
}

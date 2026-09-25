/**
 * Bronlaag-validatie (25-09-2026). Controleert tekst die een taalmodel
 * uit een primaire bron heeft afgeleid, vóór die in een PR belandt.
 *
 * Uitgangspunt van REZA: leeg is goed, verzonnen is een breuk. Een veld
 * dat één controle niet haalt, wordt daarom weggelaten en in het
 * PR-rapport genoemd; het wordt nooit "gerepareerd".
 *
 * Dit bestand is identiek in de REZA Legal- en de REZA Health-repo.
 */

export type Localized = { nl: string; en: string };
export type FieldCheck = { ok: true } | { ok: false; reason: string };

/** Alle getallen in een tekst, als ruwe tokens ("2.058", "0,37", "80"). */
export function extractNumbers(text: string): string[] {
  return text.match(/\d+(?:[.,]\d+)*/g) ?? [];
}

/**
 * Vormen waaronder een getal in een bron kan staan. "2.058" en "2,058"
 * kunnen duizendtallen of decimalen zijn; daarom tellen zowel de
 * decimale lezing als alleen-de-cijfers mee.
 */
function numberForms(token: string): string[] {
  const digits = token.replace(/[.,]/g, "");
  const dotDecimal = token.replace(/,/g, ".");
  const forms = new Set([token, digits, dotDecimal]);
  // "0.370" en "0.37" zijn hetzelfde getal.
  if (/^\d+\.\d+$/.test(dotDecimal)) forms.add(String(Number(dotDecimal)));
  return [...forms];
}

/**
 * Staat elk getal uit `output` ook in `source`? Dat is de belangrijkste
 * rem op verzonnen deelnemersaantallen, percentages en effectgroottes.
 * Geeft de getallen terug die niet in de bron voorkomen.
 */
export function numbersNotInSource(output: string, source: string): string[] {
  const known = new Set(extractNumbers(source).flatMap(numberForms));
  return extractNumbers(output).filter((token) => !numberForms(token).some((form) => known.has(form)));
}

/** Schrijfregels uit DESIGN.md / de opdracht: geen gedachtestreepjes. */
const DASH = /\s[–—]\s|—/;

/** Gezondheids- en resultaatclaims die de bibliotheek nooit maakt. */
const CLAIMS =
  /\b(voorkomt (blessures|letsel|ziekte|klachten)|beschermt|geneest|garandeert|gegarandeerd|bewezen effectief|prevents (injur|disease)|protects|cures|guarantees|proven to)/i;

export type TextRules = {
  maxLength: number;
  /** Tekst waaruit elk getal moet komen. */
  source: string;
  /** Extra verboden patronen, bv. merknamen. */
  forbidden?: RegExp[];
};

export function checkText(value: unknown, rules: TextRules): FieldCheck {
  if (typeof value !== "string" || value.trim().length === 0) return { ok: false, reason: "leeg" };
  const text = value.trim();
  if (text.length > rules.maxLength) return { ok: false, reason: `te lang (${text.length} > ${rules.maxLength})` };
  if (DASH.test(text)) return { ok: false, reason: "gedachtestreepje" };
  if (CLAIMS.test(text)) return { ok: false, reason: "claimtaal" };
  for (const pattern of rules.forbidden ?? []) {
    if (pattern.test(text)) return { ok: false, reason: `verboden patroon ${pattern}` };
  }
  const missing = numbersNotInSource(text, rules.source);
  if (missing.length > 0) return { ok: false, reason: `getal(len) niet in de bron: ${missing.join(", ")}` };
  return { ok: true };
}

/**
 * Een tweetalig veld is alleen bruikbaar als beide talen slagen; anders
 * valt het hele veld weg (geen half vertaald veld op de site).
 */
export function checkLocalized(value: unknown, rules: TextRules): FieldCheck {
  if (typeof value !== "object" || value === null) return { ok: false, reason: "ontbreekt" };
  const { nl, en } = value as Partial<Localized>;
  const nlCheck = checkText(nl, rules);
  if (!nlCheck.ok) return { ok: false, reason: `nl: ${nlCheck.reason}` };
  // Engels mag iets langer uitvallen dan Nederlands.
  const enCheck = checkText(en, { ...rules, maxLength: Math.round(rules.maxLength * 1.15) });
  if (!enCheck.ok) return { ok: false, reason: `en: ${enCheck.reason}` };
  return { ok: true };
}

/**
 * Juridische verwijzingen ("r.o. 4.3", "rov. 5", "artikel 15 AVG") moeten
 * letterlijk in de uitspraak terug te vinden zijn.
 */
export function legalReferencesNotInSource(output: string, source: string): string[] {
  const missing: string[] = [];
  const normalizedSource = source.replace(/\s+/g, " ");
  for (const match of output.matchAll(/\b(?:r\.o\.|rov\.|rechtsoverweging)\s*(\d+(?:\.\d+)*)/gi)) {
    const nr = match[1];
    const asHeading = new RegExp(`(^|[\\s(])${nr.replace(/\./g, "\\.")}(?=[\\s.)])`);
    if (!asHeading.test(normalizedSource)) missing.push(match[0]);
  }
  for (const match of output.matchAll(/\b(?:artikel|art\.)\s*(\d+[a-z]?)/gi)) {
    const nr = match[1];
    if (!new RegExp(`\\b(?:artikel|art\\.)\\s*${nr}\\b`, "i").test(normalizedSource)) missing.push(match[0]);
  }
  return missing;
}

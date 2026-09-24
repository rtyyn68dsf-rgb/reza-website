/*
 * Structuur voor de juridische documenten (privacy, cookies, disclaimer).
 * Tekst mag inline links bevatten in de vorm [label](https://… of /pad).
 */
export type JuridischBlok =
  | { p: string }
  | { ul: string[] }
  | { tabel: { kop: string[]; rijen: string[][] }; bijschrift?: string }
  | { let: string };

export type JuridischeSectie = { id: string; titel: string; blokken: JuridischBlok[] };

export type JuridischDocumentData = {
  eyebrow: string;
  titel: string;
  inleiding: string[];
  versie: string;
  bijgewerkt: string;
  secties: JuridischeSectie[];
};

export type Tweetalig = { nl: JuridischDocumentData; en: JuridischDocumentData };

import { existsSync } from "node:fs";
import { join } from "node:path";
import type { Locale } from "@/i18n/config";

/**
 * Het deelbeeld van een blog (13-12-2026). Vier artikelen verwezen naar
 * `/blog/*-og.png`, bestanden die niet in `public/` staan: een gedeelde link
 * toonde dan een kapot beeld. Bestaat het bestand niet, dan valt de pagina
 * terug op het algemene deelbeeld in de taal van de pagina. Verwijst een
 * artikel al naar het algemene deelbeeld, dan krijgt de Engelse pagina de
 * Engelse variant in plaats van de Nederlandse.
 *
 * Alleen op de server te gebruiken (leest `public/` tijdens het bouwen).
 */
const GENERAL_PREFIX = "/og/reza-og-";

export function generalOgImage(locale: Locale): string {
  return `${GENERAL_PREFIX}${locale}.png`;
}

export function resolveOgImage(ogImage: string | undefined, locale: Locale): string {
  const image = ogImage?.trim();
  if (!image || image.startsWith(GENERAL_PREFIX)) return generalOgImage(locale);
  if (!image.startsWith("/") || image.includes("..")) return generalOgImage(locale);
  return existsSync(join(process.cwd(), "public", image)) ? image : generalOgImage(locale);
}

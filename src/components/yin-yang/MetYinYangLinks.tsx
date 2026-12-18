import type { ReactNode } from "react";
import { type Locale } from "@/i18n/config";
import { YIN_YANG_TEKSTLINKS, yinYangUrl, type TekstLink } from "@/data/yin-yang-health";

const LETTER = /[\p{L}\p{N}]/u;

/** Staat de zin op deze plek als los woord (geen letter of cijfer ervoor of erna)? */
function losWoord(tekst: string, plek: number, lengte: number): boolean {
  const voor = plek > 0 ? tekst[plek - 1] : "";
  const na = tekst[plek + lengte] ?? "";
  return !LETTER.test(voor) && !LETTER.test(na);
}

function zoek(tekst: string, zin: string): number {
  const laag = tekst.toLowerCase();
  const doel = zin.toLowerCase();
  let plek = laag.indexOf(doel);
  while (plek >= 0) {
    if (losWoord(tekst, plek, zin.length)) return plek;
    plek = laag.indexOf(doel, plek + 1);
  }
  return -1;
}

/**
 * Toont een tekst en maakt van elk begrip uit YIN_YANG_TEKSTLINKS dat erin staat een link
 * naar de vindplaats op yinyanghealth.nl (alleen de eerste keer, alleen als los woord).
 * Zo werkt deze pagina zoals de onderzoeksbibliotheek: wat er staat, kunt u nalezen.
 */
export function MetYinYangLinks({
  children,
  locale,
  surface,
  links = YIN_YANG_TEKSTLINKS[locale],
}: {
  children: string;
  locale: Locale;
  /** Plek op de pagina, gaat mee als utm_content. */
  surface: string;
  links?: readonly TekstLink[];
}) {
  const treffers = links
    .map((l) => ({ ...l, plek: zoek(children, l.zin) }))
    .filter((l) => l.plek >= 0)
    .sort((a, b) => a.plek - b.plek || b.zin.length - a.zin.length);
  if (treffers.length === 0) return children;

  const delen: ReactNode[] = [];
  let tot = 0;
  for (const t of treffers) {
    if (t.plek < tot) continue;
    const einde = t.plek + t.zin.length;
    delen.push(children.slice(tot, t.plek));
    delen.push(
      <a key={t.plek} href={yinYangUrl(t.pad, surface)} className="link" data-cta-surface={surface}>
        {children.slice(t.plek, einde)}
      </a>,
    );
    tot = einde;
  }
  delen.push(children.slice(tot));
  return <>{delen}</>;
}

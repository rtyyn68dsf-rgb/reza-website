import "server-only";

/**
 * Best-effort rate limiting voor het contactformulier, in-memory per
 * serverfunctie-instantie. Bewust gedocumenteerde beperking i.p.v. een
 * stilzwijgende schijnoplossing (Foutenpreventie-regel: "nooit een
 * snelle workaround als structurele oplossing"): op Vercel's serverless
 * platform kan elke cold start een nieuwe, lege instantie geven, en bij
 * meerdere gelijktijdige instanties telt elke instantie apart. Dit is
 * dus geen garantie tegen doelgerichte abuse, wel een reële drempel
 * tegen eenvoudige spam-bots en per-ongeluk-dubbel-versturen. Een
 * sluitende oplossing vraagt een gedeelde store (bv. Vercel KV/Upstash)
 * — dat is een nieuwe externe service en dus een bewuste vervolgstap,
 * niet stilzwijgend meegenomen in deze wijziging.
 */
const WINDOW_MS = 10 * 60 * 1000;
const MAX_ATTEMPTS_PER_WINDOW = 3;

const attemptsByKey = new Map<string, number[]>();

/** true wanneer `key` (bv. IP-adres) de afgelopen 10 minuten de limiet al heeft bereikt. */
export function isRateLimited(key: string): boolean {
  const now = Date.now();
  const recent = (attemptsByKey.get(key) ?? []).filter((timestamp) => now - timestamp < WINDOW_MS);

  if (recent.length >= MAX_ATTEMPTS_PER_WINDOW) {
    attemptsByKey.set(key, recent);
    return true;
  }

  recent.push(now);
  attemptsByKey.set(key, recent);
  return false;
}

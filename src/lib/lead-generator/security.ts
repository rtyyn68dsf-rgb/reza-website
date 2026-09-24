import "server-only";

import { createHash, timingSafeEqual } from "node:crypto";

/*
 * Toegangscontrole en drempels voor de interne leadgenerator-webhook.
 * Geen enkele functie hier logt of retourneert de ontvangen waarden.
 */

const MIN_SECRET_LENGTH = 32;

function digest(value: string): Buffer {
  return createHash("sha256").update(value, "utf8").digest();
}

/**
 * Vergelijkt `Authorization: Bearer <geheim>` in constante tijd (beide
 * kanten eerst gehasht, zodat ook de lengte niet lekt). Ontbreekt het
 * geheim op de server of is het te kort, dan wordt alles geweigerd.
 */
export function isAuthorized(header: string | null, secret: string | undefined): boolean {
  if (!secret || secret.length < MIN_SECRET_LENGTH) return false;
  if (!header) return false;
  const match = /^Bearer ([^\s]+)$/.exec(header.trim());
  if (!match) return false;
  return timingSafeEqual(digest(match[1]), digest(secret));
}

/**
 * Leest de body met een harde bovengrens, ook als Content-Length ontbreekt
 * of liegt. Geeft `null` terug zodra de grens wordt overschreden.
 */
export async function readBodyWithLimit(request: Request, maxBytes: number): Promise<string | null> {
  const declared = Number(request.headers.get("content-length") ?? "0");
  if (Number.isFinite(declared) && declared > maxBytes) return null;
  if (!request.body) return "";
  const reader = request.body.getReader();
  const chunks: Uint8Array[] = [];
  let total = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    total += value.byteLength;
    if (total > maxBytes) {
      await reader.cancel().catch(() => undefined);
      return null;
    }
    chunks.push(value);
  }
  const merged = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    merged.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return new TextDecoder("utf-8", { fatal: false }).decode(merged);
}

/**
 * Best-effort schuivend venster per sleutel, in-memory per
 * serverinstantie (zelfde bewuste beperking als het contactformulier:
 * geen gedeelde store, dus geen garantie tegen gericht misbruik).
 */
export class SlidingWindowLimiter {
  private readonly hits = new Map<string, number[]>();

  constructor(
    private readonly max: number,
    private readonly windowMs: number,
  ) {}

  /** true als `key` de limiet al heeft bereikt (zonder een poging te tellen). */
  isLimited(key: string, now = Date.now()): boolean {
    const recent = (this.hits.get(key) ?? []).filter((t) => now - t < this.windowMs);
    this.hits.set(key, recent);
    if (recent.length === 0) this.hits.delete(key);
    return recent.length >= this.max;
  }

  hit(key: string, now = Date.now()): void {
    const recent = (this.hits.get(key) ?? []).filter((t) => now - t < this.windowMs);
    recent.push(now);
    this.hits.set(key, recent);
    if (this.hits.size > 5_000) {
      const oldest = this.hits.keys().next().value;
      if (oldest !== undefined) this.hits.delete(oldest);
    }
  }

  reset(): void {
    this.hits.clear();
  }
}

/** Sleutel voor per-adres drempels zonder het adres zelf te bewaren. */
export function hashKey(value: string): string {
  return createHash("sha256").update(value).digest("hex").slice(0, 24);
}

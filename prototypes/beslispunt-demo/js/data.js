// Gegevensbron. Nu: vaste, synthetische fixtures. Later: dezelfde vorm via /api/desk (BFF).
const cache = new Map();
export async function load(name) {
  if (!cache.has(name)) {
    const res = await fetch(`fixtures/${name}.json`, { headers: { accept: "application/json" } });
    if (!res.ok) throw new Error(`fixture ${name}: ${res.status}`);
    cache.set(name, await res.json());
  }
  return structuredClone(cache.get(name));
}
export const PACKS = [["health", "Gym"], ["service", "Installatie"], ["commerce", "Webshop"], ["warehouse", "Magazijn"]];

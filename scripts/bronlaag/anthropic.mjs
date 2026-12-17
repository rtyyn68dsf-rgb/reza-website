/**
 * Minimale Claude API-client voor de bronlaag (geen SDK-afhankelijkheid).
 *
 * - Kleine aantallen (≤ BATCH_THRESHOLD) gaan direct via /v1/messages.
 * - Grotere aantallen gaan via de Message Batches API (50% goedkoper).
 * - Uitvoer is altijd gestructureerd via JSON outputs (output_config.format),
 *   zodat het antwoord gegarandeerd aan het schema voldoet. Opus 5.5 kent
 *   geen geforceerde tool_choice meer.
 *
 * Identiek in de REZA Legal- en de REZA Health-repo.
 */

const API = "https://api.anthropic.com/v1";
const VERSION = "2023-06-01";
const BATCH_THRESHOLD = 10;

function headers() {
  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) throw new Error("ANTHROPIC_API_KEY ontbreekt");
  const base = { "x-api-key": key, "anthropic-version": VERSION, "content-type": "application/json" };
  // Sleutels die niet aan één workspace vastzitten, vragen de workspace-ID per verzoek.
  const workspace = process.env.ANTHROPIC_WORKSPACE_ID;
  return workspace ? { ...base, "anthropic-workspace-id": workspace } : base;
}

// Zonder limiet kan een hangende verbinding een run eindeloos laten wachten.
// 10 minuten is ruim voor één niet-gestreamd antwoord; aan te passen via env.
const TIMEOUT_MS = Number(process.env.ANTHROPIC_TIMEOUT_MS || 600_000);

async function call(path, init = {}, attempt = 1) {
  let response;
  try {
    response = await fetch(`${API}${path}`, {
      ...init,
      headers: { ...headers(), ...(init.headers ?? {}) },
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
  } catch (error) {
    const timedOut = error?.name === "TimeoutError" || error?.name === "AbortError";
    if (!timedOut) throw error;
    if (attempt < 3) return call(path, init, attempt + 1);
    throw new Error(`Claude API ${path} reageerde niet binnen ${TIMEOUT_MS / 1000} s (${attempt} pogingen)`);
  }
  if ((response.status === 429 || response.status >= 500) && attempt < 5) {
    const wait = Math.min(60_000, 2 ** attempt * 1000);
    await new Promise((resolve) => setTimeout(resolve, wait));
    return call(path, init, attempt + 1);
  }
  if (!response.ok) {
    // Nooit de request-body loggen: die bevat de brontekst, niet het geheim,
    // maar houdt de logs kort en voorspelbaar.
    throw new Error(`Claude API ${path} gaf ${response.status}: ${(await response.text()).slice(0, 300)}`);
  }
  return response;
}

/**
 * @typedef {{ id: string, system: string, user: string, tool: { name: string, description: string, input_schema: object } }} Job
 * @typedef {{ id: string, input: object | null, error?: string, usage?: { input_tokens: number, output_tokens: number } }} JobResult
 */

/**
 * Maakt een JSON-schema geschikt voor structured outputs: elk object
 * `additionalProperties: false`, geen niet-ondersteunde array-limieten.
 */
function strictSchema(node) {
  if (Array.isArray(node)) return node.map(strictSchema);
  if (node === null || typeof node !== "object") return node;
  const out = {};
  for (const [key, value] of Object.entries(node)) {
    if (key === "maxItems" || key === "maxLength" || key === "minLength") continue;
    out[key] = strictSchema(value);
  }
  if (out.type === "object") out.additionalProperties = false;
  return out;
}

function params(job, model, maxTokens) {
  return {
    model,
    max_tokens: maxTokens,
    system: [
      { type: "text", text: `${job.system}\n\nOpdracht voor de uitvoer: ${job.tool.description}` },
    ],
    messages: [{ role: "user", content: job.user }],
    output_config: { format: { type: "json_schema", schema: strictSchema(job.tool.input_schema) } },
  };
}

function toolInput(message) {
  if (message.stop_reason && message.stop_reason !== "end_turn") return null;
  const text = (message.content ?? [])
    .filter((part) => part.type === "text")
    .map((part) => part.text)
    .join("");
  if (!text) return null;
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}

async function runDirect(jobs, model, maxTokens) {
  /** @type {JobResult[]} */
  const results = [];
  for (const job of jobs) {
    try {
      const response = await call("/messages", { method: "POST", body: JSON.stringify(params(job, model, maxTokens)) });
      const message = await response.json();
      const input = toolInput(message);
      results.push({ id: job.id, input, usage: message.usage, error: input ? undefined : `geen bruikbare JSON (stop_reason ${message.stop_reason})` });
    } catch (error) {
      results.push({ id: job.id, input: null, error: String(error.message ?? error) });
    }
  }
  return results;
}

async function runBatch(jobs, model, maxTokens, log) {
  const created = await (
    await call("/messages/batches", {
      method: "POST",
      // custom_id mag maximaal 64 tekens zijn; slugs zijn soms langer.
      body: JSON.stringify({ requests: jobs.map((job, i) => ({ custom_id: `job-${i}`, params: params(job, model, maxTokens) })) }),
    })
  ).json();
  log(`Batch ${created.id} aangemaakt met ${jobs.length} verzoeken.`);

  let batch = created;
  const started = Date.now();
  while (batch.processing_status !== "ended") {
    if (Date.now() - started > 5 * 60 * 60 * 1000) throw new Error(`Batch ${created.id} niet binnen 5 uur klaar`);
    await new Promise((resolve) => setTimeout(resolve, 30_000));
    batch = await (await call(`/messages/batches/${created.id}`)).json();
    log(`Batch ${created.id}: ${batch.processing_status} ${JSON.stringify(batch.request_counts)}`);
  }

  const text = await (await call(`/messages/batches/${created.id}/results`)).text();
  /** @type {JobResult[]} */
  const results = [];
  for (const line of text.split("\n").filter(Boolean)) {
    const row = JSON.parse(line);
    const id = jobs[Number(String(row.custom_id).replace("job-", ""))]?.id ?? row.custom_id;
    if (row.result?.type === "succeeded") {
      const message = row.result.message;
      const input = toolInput(message);
      results.push({ id, input, usage: message.usage, error: input ? undefined : `geen bruikbare JSON (stop_reason ${message.stop_reason})` });
    } else {
      results.push({ id, input: null, error: row.result?.type ?? "onbekend" });
    }
  }
  return results;
}

/**
 * @param {Job[]} jobs
 * @param {{ model: string, maxTokens?: number, log?: (line: string) => void }} options
 * @returns {Promise<JobResult[]>}
 */
export async function runJobs(jobs, { model, maxTokens = 2000, log = console.log }) {
  if (jobs.length === 0) return [];
  return jobs.length > BATCH_THRESHOLD ? runBatch(jobs, model, maxTokens, log) : runDirect(jobs, model, maxTokens);
}

/**
 * Bovengrens van de kosten in USD: alle invoertokens (ook cache-hits en
 * -writes) tegen het volle invoertarief. De echte rekening valt lager uit.
 */
export function estimateUsd(results, price) {
  const tokens = results.reduce(
    (sum, r) => ({
      in:
        sum.in +
        (r.usage?.input_tokens ?? 0) +
        (r.usage?.cache_read_input_tokens ?? 0) +
        (r.usage?.cache_creation_input_tokens ?? 0),
      out: sum.out + (r.usage?.output_tokens ?? 0),
    }),
    { in: 0, out: 0 },
  );
  return { ...tokens, usd: (tokens.in * price.input + tokens.out * price.output) / 1_000_000 };
}

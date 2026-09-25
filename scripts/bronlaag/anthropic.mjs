/**
 * Minimale Claude API-client voor de bronlaag (geen SDK-afhankelijkheid).
 *
 * - Kleine aantallen (≤ BATCH_THRESHOLD) gaan direct via /v1/messages.
 * - Grotere aantallen gaan via de Message Batches API (50% goedkoper).
 * - Uitvoer is altijd gestructureerd via één verplichte tool, zodat er
 *   nooit vrije tekst geparsed hoeft te worden.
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

async function call(path, init = {}, attempt = 1) {
  const response = await fetch(`${API}${path}`, { ...init, headers: { ...headers(), ...(init.headers ?? {}) } });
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

function params(job, model, maxTokens) {
  return {
    model,
    max_tokens: maxTokens,
    system: [{ type: "text", text: job.system, cache_control: { type: "ephemeral" } }],
    messages: [{ role: "user", content: job.user }],
    tools: [job.tool],
    tool_choice: { type: "tool", name: job.tool.name },
  };
}

function toolInput(message) {
  const block = (message.content ?? []).find((part) => part.type === "tool_use");
  return block ? block.input : null;
}

async function runDirect(jobs, model, maxTokens) {
  /** @type {JobResult[]} */
  const results = [];
  for (const job of jobs) {
    try {
      const response = await call("/messages", { method: "POST", body: JSON.stringify(params(job, model, maxTokens)) });
      const message = await response.json();
      results.push({ id: job.id, input: toolInput(message), usage: message.usage });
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
      body: JSON.stringify({ requests: jobs.map((job) => ({ custom_id: job.id, params: params(job, model, maxTokens) })) }),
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
    if (row.result?.type === "succeeded") {
      results.push({ id: row.custom_id, input: toolInput(row.result.message), usage: row.result.message.usage });
    } else {
      results.push({ id: row.custom_id, input: null, error: row.result?.type ?? "onbekend" });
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

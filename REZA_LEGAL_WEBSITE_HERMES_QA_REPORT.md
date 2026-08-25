# REZA Legal Website — Hermes QA & Verbeteringsanalyse

*Onafhankelijke kwaliteitscontrole · 22 augustus 2026*

---

## 1. Productkwaliteit

### Bevinding 1.1 — Contactformulier: Zoho SMTP nog niet geconfigureerd (productie-blokkade)
- **Locatie**: `src/lib/mailer.ts`, `.env.example`, `src/app/[locale]/contact/actions.ts`
- **Impact**: Hoog
- **Analyse**: Het contactformulier valideert, rate-limt en logt alle aanvragen correct via `console.warn` in Vercel-functielogs. MAEVERZIEKEN: bij productielevering ontvangt de bezoeker een " succes"-melding (`status: "success"`) terwijl geen e-mail verzonden wordt. Dit is een **stille falen** — geen fout zichtbaar voor de gebruiker, geen e-mail bij de ontvanger. De `MailerNotConfiguredError` wordt stilgelogd maar niet als fout getoond. Een bezoeker denkt dat zijn bericht verzonden is terwijtniet één aankomt.
- **Aanbevolen oplossing**: Voeg een duidelijke productie-check toe: wanneer `isMailerConfigured()` `false` is in Vercel productie (`process.env.VERCEL_ENV === 'production'`), geef dan een expliciete foutmelding aan de gebruiker zoals "E-mailverzending is tijdelijk niet beschikbaar. Neem contact op via info@openairbaarn.nl" — niet een succesmelding. Deze check moet als **blokkerende runtime-warning** zichtbaar zijn bij elke deployment zonder Zoho-config.
- **Agent**: Claude (implementatie), Roberto (Zoho credentials invullen in Vercel)

### Bevinding 1.2 — In-memory rate-limiter onbruikbaar bij multi-region Vercel (security/consistency)
- **Locatie**: `src/lib/rate-limit.ts` (contactformulier), `src/app/api/jarvis/route.ts` (dubbele in-memory limiter)
- **Impact**: Midden
- **Analise**: Twee **dubbele implementaties** van dezelfde in-memory rate-limiter patroon bestaan naast elkaar — één in `rate-limit.ts` (gebruikt door contactformulier) en één inline in `route.ts` (gebruikt door JARVIS API). Beide zijn per-Vercel-instance en resetten na elke cold start. Bij multi-region deploys kun je hetzelfde IP 5x per minuut per region laten passeren (ipv. 5x wereldwijd). Daarnaast: de JARVIS-limiter is 10 req/min, de contact-limiter 3 per 10 min — **onconsistente thresholds** zonder duidelijke rationale.
- **Aanbevolen oplossing**: Consolideer beide limiters naar één gedeelde util (bijv. een `src/lib/jarvis/rate-limit.ts` die de contact-limiter importeert), en migreer naar Vercel KV of Upstash Redis voor distributed state. Tot die tijd: deze twee limiters als bewuste MVP-beperking documenteren met een runtime-warning in logs bij elke productie-deploy.
- **Agent**: Claude

### Bevinding 1.3 — ChatWidget crash bij niet-200 JARVIS API responses
- **Locatie**: `src/components/jarvis/ChatWidget.tsx` regel 122–125
- **Impact**: Laag
- **Analyse**: `sendMessage()` parst `res.json()` bij **alle** responses, ook bij 429 (rate-limit) en 500 (interne fout) die een JSON body `{error: "..."}` hebben. Dit werkt, maar: bij een 500 zonder JSON body (bv. een Vercel edge-timeoutering die HTML 502 teruggeeft) gooit `res.json()` een SyntaxError die als `"Fout: [object Response]"` wordt weergegeven — onhandig voor de gebruiker en onderdrukt de echte oorzaak.
- **Aanbevolen oplossing**: Voeg een content-type-check toe vóór `.json()`, en een expliciete fallback string voor niet-JSON responses: `if (!contentType?.includes("application/json")) throw new Error("Server reageerde niet (probeer later opnieuw)");`
- **Agent**: Claude

### Bevinding 1.4 — `idCounter` in ChatWidget is module-level (hydration risk, SSR-unsafe)
- **Locatie**: `src/components/jarvis/ChatWidget.tsx` regel 45
- **Impact**: Laag
- **Analise**: `let idCounter = 0;` is een module-level mutable variable. In een Next.js 16 SSG/SSR-context kan dit leiden dat ID's niet uniek zijn tussen server-render en client-hydration, en bij concurrent gebruik binnen één tab zijn IDs theoretisch botsingvrij maar niet deterministisch. Hergebruik van ChatWidget in serverless contexts is onwaarschijnlijk, maar het patroon is een latente bug.
- **Aanbevolen oplossing**: Gebruik `crypto.randomUUID()` of `useId()` (React 19 beschikbaar) i.p.v. een counter.
- **Agent**: Claude

---

## 2. AI-productkwaliteit (JARVIS)

### Bevinding 2.1 — Regex-based markdown renderer ondersteunt geen lijsten (content-integriteit)
- **Locatie**: `src/components/jarvis/ChatWidget.tsx`, functie `markdownToHtml()` regel 268–281
- **Impact**: Hoog
- **Analise**: De LLM-prompt (in `orchestrator.ts`) genereert markdown met opsommingen (lijsten met `-` of `*`). De regex-renderer ondersteunt **geen lijsten, geen geneste blokhquotes, geen tabellen**. Resultaat: JARVIS antwoorden met genummerde of opsommingen komen overals als ongeformatte tekst over één continue paragraaf binnen, wat het antwoord sterk onleesbaar maakt — zeker bij wetenschappelijke citaten met meerdere studien. Dit is de grootste UX-leak in de AI-component vandaag.
- **Aanbevolen oplossing**: Vervang regex-renderer door `mark` (0.5kg, zero-runtime) of `remark` + `rehype-highlight` (zwaardper, maar overkill). Minimale fix: voeg `^- (.*$)` en `^\* (.*$)` regex-to-replace toe om `<ul><li>` te renderen. Dit is een **prioriteit 1** voor AI-productkwaliteit.
- **Agent**: Claude

### Bevinding 2.2 — JARVIS AI-modus: geen timeout, geen retry, geen circuit-breaker
- **Locatie**: `src/lib/jarvis/orchestrator.ts` regel 276–324
- **Impact**: Midden
- **Analise**: De `fetch()` naar de AI-provider heeft geen `AbortSignal`/timeout. Een hangende provider (bv. OOM-model op OpenRouter) zorgt dat de Vercel-functie hangt tot de 15s hard-timeout — de gebruiker ziet "denkt na…" tot de browser zelf afvegt. Er is een catch-block met fallback, maar **alleen bij een afgehandste exception** — een hangende fetch trigger de timeout niet via `.catch()`.
- **Aanbevolen oplossing**: Voeg `AbortSignal.timeout(8000)` toe (Node 18+ / Vercel runtime ondersteunt dit) en explicit `signal` in de fetch-opties. Bij timeout: log `warnings.push("LLM timeout after 8s — fallback activated")` en val terug op FAQ. Dit maakt de fallback **deterministisch** en niet afhankelijk van Vercel's hard-timeout.
- **Agent**: Claude

### Bevinding 2.3 — JARVIS prompt heeft geen system-message / geen model-instructie
- **Locatie**: `src/lib/jarvis/orchestrator.ts` regel 276–288
- **Analise**: De payload stuurt één enkele `messages: [{role: "user", content: prompt}]` — er is **geen `role: "system"`-entry**. De volledige persona (`"Je bent JARVIS, de AI-assistent van REZA..."`) zit in de user-content. Moderne OpenAI-compatibele providers (OpenRouter, Anthropic) optimaliseren of garanderen prompt-consistentie vaak via de system-rol. Sommige providers (bv. OpenRouter bij bepaalde modellen) kunnen de system-rol strippen of anders interpreteren. Dit is een subtiel maar realistisch risico.
- **Aanbevolen oplossing**: Splijt in `messages: [{role: "system", content: JARVIS_IDENTITY}, {role: "user", content: userPrompt}]`. De identity-string (zonder citations) als system, de evidence-library-context + vraag als user.
- **Agent**: Claude

### Bevinding 2.4 — JARVIS FAQ fallback heeft geen NL/EN-locale (hardcoded Nederlands)
- **Locatie**: `src/lib/jarvis/orchestrator.ts`, `FAQ_FALLBACKS` array regel 138–160
- **Impact**: Midden
- **Analise**: De `FAQ_FALLBACKS` zijn volledig in het Nederlands (strings beginnen met `"Op basis van..."`). Bij een EN-gebruiker valt de fallback dus terug op Nederlandse tekst. De `generateFallbackAnswer()`-functie kreeg zelfs geen `locale` parameter. Dit is inconsistent met de rest van de i18n-architectuur.
- **Aanbevolen oplossing**: Lokaliseer de FAQ-strings via de i18n-dictionary (`d.jarvis.faq...`) of maak `FAQ_FALLBACKS` een functie die locale accepteert.
- **Agent**: Claude

### Bevinding 2.5 — JARVIS ChatWidget: "Jarvis denkt na…" — inconsistente branding (lowercase)
- **Locatie**: `src/components/jarvis/ChatWidget.tsx` regel 217
- **Impact**: Laag
- **Analise**: De loading-indicator zegt `"🤖 Jarvis denkt na..."` (kleine letter) terwijl de widget-header en alle andere UI-strings `'JARVIS'` (hoofdletters) gebruiken. Een micro-consistentie-probleem dat een professionele indruk ondermijnt.
- **Aanbevolen oplossing**: `"🤖 JARVIS denkt na..."`.
- **Agent**: Claude

---

## 3. Security & Productiegeschiktheid

### Bevinding 3.1 — Mock-coach injection in `proxy.ts` is NODE_ENV-gevoelig (security-risk)
- **Locatie**: `src/proxy.ts`, `injectMockDevCoach()` (hernoemd van `injectMockCoach`)
- **Impact**: Midden
- **Analise**: Mock-coach headers (`x-coach-id: dev-coach-001`) worden geinjecteerd wanneer `process.env.NODE_ENV === "development"`. Deze guard is **niet robuust**: een gemiste `NODE_ENV`-override (bv. een Vercel-preview-deployment die per ongeluk `"development"` krijgt) activeert de mock in een quasigeproduceerde omgeving. De techo-scan merkte dit al als punt 3 aan; het is onopgelost. Een malicious actor die `NODE_ENV` kan injecten (zoals via misconfiguratie) krijgt direct coach-toegang tot de health-API-bridge.
- **Aanbevolen oplossing**: Gebruik `process.env.VERCEL_ENV !== "production"` in plaats van `NODE_ENV` check, en voeg expliciet `ENABLE_DEV_COACH_INJECTION=true` als extra opt-in flag. De mock moet nooit geactiveerd zijn in een Vercel-production of -preview-omgeving zonder expliciete opt-in.
- **Agent**: Claude

### Bevinding 3.2 — AI-provider API-key zichtbaar in process-env dumps (info-disclosure)
- **Locatie**: `src/lib/jarvis/orchestrator.ts` regel 113, `config.apiKey: ***`
- **Impact**: Midden
- **Analise**: In `readProviderConfig()` en `readHealthApiConfig()` wordt de apiKey correct gelezen uit `process.env.JARVIS_AI_KEY`. Echter: de `console.error` in `health-bridge.ts` regel 168 logt `err instanceof Error ? err.message : String(err)`. Als de AI-provider een fetch-error geeft die de URL of key echo't (bv. een proxy-fout die headers logt), kan dit leaken. Meer kritisch: er is **geen secrets-redactie** in logging. De orchestrator logt op geen enkele manier, maar de structuur is kwetsbaar.
- **Aanbevolen oplossing**: Voeg een centrale `sanitizeError()` helper toe die `process.env`-strings en known-secret-patterns uit error-messages stript. Logprovider-errors zonder de `err` object zelf (gebruik `err instanceof Error ? err.message.replace(/sk-[a-zA-Z0-9]+/g, '[REDACTED]') : String(err)`).
- **Agent**: Claude

### Bevinding 3.3 — Geen CSP-header (XSS-vectors via dangerouslySetInnerHTML)
- **Locatie**: `src/components/jarvis/ChatWidget.tsx` regel 206, `dangerouslySetInnerHTML`, `next.config.ts`
- **Impact**: Midden
- **Analise**: De `markdownToHtml()` output wordt via `dangerouslySetInnerHTML` gerenderd zonder enige sanitization. Algoritmisch kan een LLM een `<script>`-tag of `javascript:`-URL in zijn antwoord injecteren (bij prompt-injection of prompt-lek). De site heeft bewust geen CSP (geconstateerd in tech-scan: "Geen CSP (bewust — geen externe scripts)"). Dit is een bewuste keuze, maar de combo van `dangerouslySetInnerHTML` + geen CSP + AI-gegenereerde content is een **echte XSS-surface**.
- **Aanbevelen oplossing**: Voeg `DOMPurify` (of `sanitize-html`, beide <5kg) toe als client-side sanitization vóór rendering. De HTML moet gewassen zijn **voor** het `dangerouslySetInnerHTML`. Alternatief: render markdown via een library die altijd plain React-nodes produceert (bv. `react-markdown` zonder `remark-gfm`). Prioriteit 2.
- **Agent**: Claude

### Bevinding 3.4 — Sitemap gebruikt `new Date()` per build (cache-invalidatie probleem)
- **Locatie**: `src/app/sitemap.ts` regel 17
- **Impact**: Midden
- **Analise**: Iedere build zet `lastModified: new Date()` voor **alle** URLs, ook studies die niet zijn veranderd. Dit forceert CDN-cache-invalidate voor de volledige sitemap (en daarmee potentiële re-indexing van 304 statische pagina's) bij elke onveranderde deployment. Google ziet nu "alles is nieuw" terwijl niets gewijzigd is in de content.
- **Aanbevolen oplossing**: Gebruik `LIBRARY_LAST_UPDATED` (of de studie-`lastUpdated` field per individuele studie) als `lastModified` in plaats van `new Date()`. Alleen nieuwe/changed studies triggeren een update.
- **Agent**: Claude

### Bevinding 3.5 — Verlaten feature-branches `feature/evidence-library-*` niet gemergd (branch-divergentie)
- **Locatie**: Git-branches, `origin/feature/evidence-library-160`, `origin/feature/evidence-library-metadata`, `origin/feature/evidence-library-integrity-repair`
- **Impact**: Midden
- **Analise**: Er zijn **4 commits** op `main` achter de huidige checkout (`feature/evidence-library-integrity-repair` HEAD), en er bestaan **3 feature-branches** met latere commits (TASK-HEALTH-007-reparaties). De tech-scan noterde "4 unmerged feature-commits + 6 uncommitted working changes" — deze staan op een feature-branch, **niet op `main`**. Claude werkt op een van deze branches. Als deze niet gemergd worden, loopt `main` achter op de actuele JARVIS-implementatie (authenticatie, health-proxy, personalization-engine). De Vercel-deployment bouwt van `main` — dus de gecommitte JARVIS-Fase 4 code is **niet live**.
- **Aanbevolen oplossing**: Merge `feature/evidence-library-integrity-repair` en `origin/claude/reza-legal-website-bouw-x1ea5z` (parallelle Claude-branch) naar `main` na review. Zorg dat `main` de HEAD is van productie-deployments.
- **Agent**: Roberto (merge-decisie), Claude (conflict-resolution)

---

## 4. Premium kwaliteitsniveau

### Bevinding 4.1 — JARVIS: geen studie-gebruik-context in chat-response (trust-gap)
- **Locatie**: `src/lib/jarvis/orchestrator.ts`
- **Impact**: Hoog
- **Analise**: De JARVIS-response retourneert `citedStudies` (metadata: slug, title, rating, year, URL). De UI (`ChatWidget.tsx`) **toont deze metadata niet** — het antwoord is een blob markdown zonder klikbare links naar de bronnen. Een gebruiker ziet een citaat ("ACSM Position Stand 2009") maar kan er niet op klikken. Voor een wetenschappelijke assistent op een medische/prestatiessite is **doorzichtbaarheid van bron** cruciaal — zonder klikbare links mist de gebruiker het vertrouwen dat het antwoord gegrond is in controleerbare bronnen. Dit is het grootste tekort aan "professionaliteit".
- **Aanbevolen oplossing**: Pas de `answer`-string aan om markdown-links (`[Titel](/${locale}/onderzoeken/${slug})`) in te injecteren via `citedStudies`, of render `citedStudies` als een aparte "Bronnen" section onderaan het antwoord met klikbare titels → detailpagina.
- **Agent**: Claude

### Bevinding 4.2 — JARVIS: geen conversation-history / session-state (herhaalde context-loss)
- **Locatie**: `src/lib/jarvis/orchestrator.ts`, `src/app/api/jarvis/route.ts`
- **Impact**: Hoog
- **Analise**: Elke chat-uitwisseling is **state-loos**. De LLM krijgt per request alleen: (1) de nieuwe query, (2) de evidence-library citations (top-10 ranked studies). Er is **geen session-ID**, **geen conversation-history** in de prompt. Een gebruiker die vraagt "En wat als ik stress heb?" na een eerdere vraag over herstel krijgt een antwoord dat de context van de vorige vraag mist. Dit maakt het gesprek fragmenterend — typerend van "generiek AI-achtig" gedrag.
- **Aanbevolen oplossing**: Voeg een optionele `sessionId` toe aan de request-body. Client-side: hash de browser-session (localStorage + fallback naar een random UUID) en stuig mee. Server-side: cache de laatste N berichten per session in Vercel KV (of memory bij MVP) en injecteer als `conversation_history` in de prompt voor follow-up-context. Minimaal: echo de vorige vraag in de prompt.
- **Agent**: Claude

### Bevinding 4.3 — JARVIS: geen distinctieve stemstijl (generiek AI-achtig)
- **Locatie**: `src/lib/jarvis/orchestrator.ts`, `JARVIS_PROMPT_HEAD`
- **Impact**: Midden
- **Analise**: De prompt sagt "Baseer elk antwoord uitsluitend op de onderstaande studies. Citeer altijd de bron" en "Wees beknopt (max 3 alinea's)." Maar er is **geen distinctieve ton/voice** — geen woordkeuze-restricties, geen tonaliteit-toekenning die aansluit bij het premium/quiet-luxury merk van REZA. Het resultaat klinkt naar een "wetenschappelijke chatbot", niet naar een "assistent van een premium begeleidingsmerk in Baarn". Er is geen verwijzing naar de 5 pijlers, de wetenschappelijke filtermethode, of de REZA-mentaliteit.
- **Aanbevogen oplossing**: Voeg een `voice_guidelines`-sectie toe aan `JARVIS_PROMPT_HEAD`: "SCHRIJF stijl: kort, autoritatief, geen vage adviezen. Gebruik de REZA-evidence-rating (A/B/C/D) expliciet. Vermijd 'Het is aan te raden', 'Mensen zeggen dat' — wees specifiek. Begin antwoorden vaak met een feit, niet een algemeenheid. Citeer altijd via de rating van de studie." Bind de taal aan het REZA-content-patroon: kalme autoriteit, geen hype.
- **Agent**: Claude (prompt-engineering), Roberto (voice-beschrijving)

### Bevinding 4.4 — Onklikbare "verwant" studies op detailpagina (engagement-lek)
- **Locatie**: `src/app/[locale]/onderzoeken/[slug]/page.tsx`
- **Impact**: Midden
- **Analise**: De "Verwant onderzoek" section (`relatedStudies`) toonde hier bovenaan de technische scan **0/160 studies** (alle `relatedStudies`-velden zijn `undefined` in de data). De fallback (`getRelatedStudies`) matcht op pilar — dus elke studie in pilar X linkt naar de **eerste 3 andere studies in diezelfde pilar**. Dit is geen semantisch knelpunt, maar een merkbang-gebruik-lek: een bezoeker die een studie leest, krijgt geen intelligente cross-referencing.
- **Aanbevolen oplossing**: Vul `relatedStudies` manueel in voor de top-10 meest bekepte studies (handmatig, 1 op 1 gematched op inhoudelijke overlap). Dit is een content-taak, kleine data-uitbreiding met grote UX-impact. Priority 3.
- **Agent**: Roberto (content-mapping)

### Bevinding 4.5 — Geen analytics / conversie-tracking (blinde start)
- **Locatie**: Volledige site
- **Impact**: Midden
- **Analise**: De site heeft **geen analytics** (geen GA4, Plausible, Vercel Analytics). Er is geen manier om te meten welke studies bekeken worden, of welke search-queries in de evidence-library leiden tot een contact-formulier-invullen. Zonder tracking is de "wetenschappelijke onderbouwing" van REZA een eenrichtingsstraat: er is geen feedback-loop van wat bezoekers echt zoeken. Dit is een premie-niveau product dat blind start.
- **Aanbevolen oplossing**: Voeg **Vercel Analytics** (`@vercel/analytics`) toe — 0 runtime overhead, privacy-friendly (geen cookies), meet pageviews + events. Definieer 3 kern-metrics: (1) % bezoekers die de JARVIS-chat openen, (2) % chat-sessies met een follow-up-naar-contact, (3) top-10 meest-gezochte studies via JARVIS. Dit maakt de AI-component meetbaar en iterabel.
- **Agent**: Claude (implementatie), Roberto (privacy-beslissing)

---

## Samenvatting prioriteiten

| Prioriteit | Bevinding | Actie |
|---|---|---|
| **P0** | 1.1 Zoho niet geconfigureerd → stille succes-melding | Runtime-warning in productie + expliciete foutmelding aan gebruiker |
| **P0** | 3.5 Feature-branches niet op `main` → JARVIS niet live | Merge naar `main` |
| **P1** | 2.1 Geen lijsten in markdown-renderer | Voeg list-support toe of vervang voor `mark` |
| **P1** | 4.1 Geen klikbare bronnen in JARVIS-antwoorden | Render `citedStudies` als links |
| **P1** | 3.3 Geen CSP + `dangerouslySetInnerHTML` + AI | Voeg DOMPurify toe |
| **P2** | 2.2 Geen timeout/circuit-breaker op AI-fetch | `AbortSignal.timeout(8000)` + deterministic fallback |
| **P2** | 1.2 Dubbele rate-limiters, in-memory | Consolideer + migreer naar Vercel KV |
| **P2** | 2.4 FAQ fallback hardcoded NL | Lokaliseer FAQ-strings |
| **P2** | 4.2 Geen conversation-history | Voeg `sessionId` + KV-cache toe |
| **P2** | 3.1 Mock-coach NODE_ENV-gevoelig | Switch naar `VERCEL_ENV`-check |
| **P2** | 3.4 Sitemap `new Date()` reset | Gebruik `LIBRARY_LAST_UPDATED` |
| **P3** | 2.3 Geen system-promprol | Split prompt in system + user message |
| **P3** | 4.3 Geen distinctieve stemstijl | Voice-guidelines toevoegen aan prompt |
| **P3** | 4.4 Onklikbare verwant-studies | Handmatig `relatedStudies` vullen |
| **P3** | 4.5 Geen analytics | Voeg Vercel Analytics toe + definieer kernmetrics |

---

*Gegenereerd door: Hermes Agent — JARVIS Orchestratie Systeem, Technical QA Agent*

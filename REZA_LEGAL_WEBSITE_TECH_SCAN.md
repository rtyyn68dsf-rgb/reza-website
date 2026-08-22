# REZA Legal Website — Technische Nulmeting

> Verholpen: 22 augustus 2026 · JARVIS Orchestratie Systeem

## 1. Repository locatie

- **GitHub**: `github.com/rtyyn68dsf-rgb/reza-website`
- **Lokale checkout**: `~/Downloads/reza-website/` (working copy)
- **`.vercel/project.json`**: projectId `prj_IvwXBJMPcbrnsjMpcPsTYywEmBpx`, orgId `team_WmK841PyMc4CW8zFdMHurXXq`
- **Domein**: `rezahealthandperformance.nl` (Pro-tier Vercel)
- **Branch**: `main` (4 unmerged feature-commits + 6 uncommitted working changes)

## 2. Gebruikte technologie

| Layer | Technologie | Versie |
|---|---|---|
| Framework | Next.js (App Router) | **16.3.0** |
| Runtime | Node.js | (impliciet via Next 16) |
| Taal | TypeScript | 5.x (strict) |
| Styling | Tailwind CSS | v4 (via `@tailwindcss/postcss`) |
| Fonts | `next/font/google` | Playfair Display + Plus Jakarta Sans |
| Test | Vitest + Testing Library | v4.1.11 / jsdom |
| Lint | ESLint | v9 (flat config, next core-web-vitals) |
| AI-orchestratie | Native `fetch()` | OpenAI-compatibel endpoint (provider in `.env`) |

**Dependencies** (productie): `next`, `react@19.2.8`, `react-dom@19.2.8`, `nodemailer@^9`, `server-only@^0.0.1`.

## 3. Huidige structuur

```
reza-website/
├── src/
│   ├── app/[locale]/                      # i18n routing (NL + EN)
│   │   ├── (page routes)                  # 7 pagina's × 2 talen = SSG
│   │   ├── contact/                       # server-side gevalideerd (actions.ts)
│   │   ├── onderzoeken/[slug]/            # evidence-library detail-routes
│   │   └── strength-log/                  # marketing-pagina (geen AI)
│   ├── app/api/jarvis/                    # API-routes
│   │   ├── route.ts                       # POST /api/jarvis (chat)
│   │   └── health-data/route.ts           # GET /api/jarvis/health-data
│   ├── components/                        # React-componenten
│   │   ├── home/, research/, layout/, ui/, seo/, jarvis/
│   ├── data/                              # Evidence library (160 studies)
│   │   ├── studies.ts (60) + studies100.ts (100)
│   │   └── __tests__/integriteit.test.ts
│   ├── lib/
│   │   ├── jarvis/                        # JARVIS 4-laag architectuur
│   │   │   ├── data-access.ts     (L1) — static imports
│   │   │   ├── intelligence.ts    (L2) — keyword matching + ranking
│   │   │   ├── orchestrator.ts    (L3) — LLM prompt + fetch
│   │   │   └── auth.ts             (L2-ext) — coach header stub
│   │   ├── health-bridge.ts               # REZA Health API proxy (Fase 3)
│   │   ├── personalization.ts             # Fase 4 engine
│   │   ├── mailer.ts                      # nodemailer (Zoho wachtend)
│   │   └── rate-limit.ts                  # in-memory IP rate-limiter
│   ├── i18n/                              # dictionaries (nl.ts / en.ts)
│   └── proxy.ts                           # Next.js 16 locale-redirect
├── .vercel/                               # Vercel project-linking
├── public/brand/                          # logo assets (3 varianten)
├── content-pack/                          # bronnencontent
├── docs/                                  # TECHNISCH-PLAN-SEO, DESIGN.md
└── scripts/                               # audit tooling
```

**Build resultaat** (`next build`, 22 aug 2026): ✅ 332 routes gepresterd — 328 SSG-pagina's + 4 dynamic API-routes (`ƒ`). Geen build-errors.

## 4. Belangrijkste componenten

| Component | Locatie | Functie |
|---|---|---|
| **JARVIS ChatWidget** | `src/components/jarvis/ChatWidget.tsx` | Floating chat-UI (client), markdown-render zonder deps |
| **JARVIS Orchestrator** | `src/lib/jarvis/orchestrator.ts` | Prompt-engine + OpenAI-compatibele fetch (fallback FAQ) |
| **Evidence Library** | `src/data/studies.ts` + `studies100.ts` | 160 static studies met NL/EN lokalisatie |
| **Contactflow** | `src/lib/contact-validation.ts` + `mailer.ts` | Server-side validatie + Zoho SMTP (uitgeschakeld) |
| **SEO/structured data** | `src/components/seo/JsonLd.tsx` + `lib/seo.ts` | Organization-schema, sitemap, robots |
| **Rate limiter** | `src/lib/rate-limit.ts` | In-memory per-IP, zowel contact als JARVIS |

**Teststatus**: `vitest run` → **4 test-bestanden, 44 tests — allemaal groen** ✅

## 5. Vercel / Deployment situatie

- **Verbonden** via `.vercel/project.json` (gekoppeld aan GitHub `rtyyn68dsf-rgb/reza-website`).
- **Production branch**: `main` — deployment via Vercel git-integration automatisch bij push naar `main`.
- **Environment variables**: beheerd via Vercel dashboard (Project Settings → Environment Variables). `.env.example` documenteert alle variabelen; `.env.local` is git-ignored en bevat alleen `VERCEL_OIDC_TOKEN` (lokale dev).
- **Security headers**: `next.config.ts` injecteert `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`. HSTS wordt door Vercel zelf gezet. Geen CSP (bewust — geen externe scripts).
- **Cache strategie**: JARVIS health-data response is `Cache-Control: private, no-store` (coach-specifiek). Overige routes zijn SSG.
- **Geen custom `.vercel.json`**: geen build-overrides, geen redirects, geen edge-config.

## 6. Maximaal 5 technische verbeterpunten

1. **Contactformulier afsluiten (kritisch)**
   Zoho Mail Lite is nog niet geïnstalleerd. `.env.example` en `README.md` documenteren dit als tijdelijke tussenstand, maar productie-deployment kan dit niet detecteren. **Actie**: Zoho credentials via Vercel Environment Variables instellen of een tijdelijke notificatie toe voegen zodat mislukte e-mailverzending zichtbaar is in logs.

2. **In-memory rate-limiter → persistent store**
   `src/lib/rate-limit.ts` en de in-memory IP-map in `route.ts` zijn per-instance en herstellen zich na herstart. Bij multi-region Vercel deploys (warm- en cold-instances) is rate-limiting inconsistent. **Actie**: Overwegen naar Upstash Redis of een gedeelden Vercel KV store voor distributed rate-limiting.

3. **Mock-coach headers in `proxy.ts` zijn een productie-risico**
   `proxy.ts` injecteert hardgecodeerde `x-coach-id: dev-coach-001` headers in development-mode via `process.env.NODE_ENV === "development"`. Hoewel dit in prod niet actief is, is deze patroon kwetsbaar als NODE_ENV ooit wrong is geoverride. **Actie**: Expliciete `VERCEL_ENV`-check of environment-guarded flag (`ENABLE_MOCK_COACH`) gebruiken; headers strikter isoleren van request-pipeline.

4. **Markdown-render in ChatWidget is beperkt**
   `markdownToHtml()` in `ChatWidget.tsx` is een regex-based ultra-minimal renderer (h1–h3, bold, italic, code, links). Geen lijsten, geen tabellen, geen geneste formatting. JARVIS LLM-output krijgt steeds complexere markdown. **Actie**: Een lichte dependency zoals `markdown-react-renderer` (MDR) of `remark` integreren voor robuustere rendering, of de regex uitbreiden.

5. **Studie-array groeit hardgecoded in TS-bestanden**
   `studies.ts` (60) + `studies100.ts` (100) = 160 studies als TypeScript-objecten in git. Elke update vereist een code-change + rebuild van alle 328 SSG-pagina's. **Actie**: Overwegen om studies in een CMS (Notion/Cursor) of JSON-datastore te externaliseren met incremental static regeneration (ISR) voor de onderzoeken-routes, zodat content-updates geen volledige rebuild triggeren.

---

*Gegenereerd door: Hermes Agent · JARVIS Orchestratie Systeem — Technical Review Agent*

# REZA Health Actuality Infrastructure — architectuurdocument

**Status:** ontwerp compleet; fase 2 (kernlogica) gestart op 15-08-2026
— zie §13a. Nog geen koppeling aan de publieke site (persistence/auth
ontbreken nog, zie §10/§15). **Datum:** 15 augustus 2026.
**Aanleiding:** `REZA_Health_Website_Actuality_Infrastructure.pdf`
(actualiteitsinfrastructuur, publicatiepoort, Claude Code-uitvoeringsprompt).
**Beslissing 15-08-2026:** persistence-keuze (database/hosting) is
bewust nog niet gemaakt — zie §10. Dit document ontwerpt het datamodel,
de statusmachine, de auditlog, de review-/verouderingslaag, de
joblaag, KPI's en het Notion-sync-contract, zodat de daadwerkelijke
implementatie een apart, vervolgtraject kan zijn.

---

## 1. Repository-audit — vertrekpunt

De opdracht eist expliciet dat er niets buiten de feitelijke codebase
wordt verzonnen. Feitelijke staat van `reza-website` op 15-08-2026:

| Aspect | Huidige staat |
|---|---|
| Framework | Next.js 16.3 (App Router, Turbopack), TypeScript, Tailwind v4 |
| Content | Statisch, in-repo: `src/i18n/dictionaries/{nl,en}.ts`, `src/data/studies.ts` + `studies100.ts` (160 publicaties, hardcoded TS-array) |
| Database | **Geen.** Geen Prisma/Drizzle/Supabase/Postgres/SQLite, geen ORM, geen connectiestring in `.env.example`. |
| API-routes | **Geen.** Alleen één server action (`src/app/[locale]/contact/actions.ts`) voor het contactformulier (Zoho SMTP via `src/lib/mailer.ts`). |
| Auth/rollen | **Geen.** Geen sessies, geen gebruikersmodel, geen rollen/rechten. |
| Deployment | Vercel (statisch/SSG voor het overgrote deel — build genereert 339 statische routes, waaronder één per studie-slug via `generateStaticParams`). |
| Bestaande "evidence rating" | `Study.rating: "A"\|"B"\|"C"\|"D"` in `src/data/studies.ts` — één enkel veld, geen subcriteria, geen brondatum-gebaseerde NIEUW-logica, geen reviewcyclus, geen auditlog. Puur presentatie, geen governance. |
| Bestaande publicatie-poort | **Geen.** Elke wijziging aan `studies.ts` is direct live zodra die gecommit en gedeployed wordt — er is geen FOUND/UNDER_REVIEW/PUBLISHED-onderscheid, geen menselijke approval-stap los van code review. |

**Conclusie repository-audit:** de gevraagde infrastructuur bestaat
voor 0%. Dit is geen uitbreiding van een bestaand systeem maar een
greenfield-bouw, met als enige herbruikbare bouwsteen de huidige
presentatielaag (`ResearchCard`, `ResearchLibrary`, `EvidenceBadge` —
zie de visuele-upgrade van dezelfde datum) en het bestaande
A/B/C/D-ratingconcept, dat hieronder wordt uitgebreid, niet vervangen.

---

## 2. Doel en niet-onderhandelbare principes (uit de opdracht)

- Actualiteit is een gecontroleerd proces: signaleren → verifiëren →
  beoordelen → analyseren → beslissen → publiceren → monitoren →
  hercontroleren.
- Dagelijkse signalering ≠ dagelijkse automatische publicatie.
- Bronkwaliteit, menselijke goedkeuring, praktische relevantie en
  traceerbaarheid zijn **gelijktijdige** voorwaarden — geen enkele mag
  de andere vervangen.
- NIEUW-label volgt uitsluitend de **oorspronkelijke publicatiedatum
  van de bron**, niet de datum van invoer/publicatie op de site, en
  vervalt automatisch na 6 kalendermaanden.
- Elke mutatie die inhoud, score, status of publicatie beïnvloedt
  krijgt een auditregel.
- De kwaliteitsdrempel mag nooit verlaagd worden om volume te halen.
- Scope is uitsluitend Health. Geen Legal-content, -taxonomieën,
  -jurisprudentie of -koppelingen — dit document bevat daar niets van.

---

## 3. Datamodel — Health Update Record

TypeScript-vormgegeven ontwerp (nog niet gekoppeld aan een concrete
ORM/database — zie §10). Uitgebreid t.o.v. de PDF-lijst met expliciete
typering, omdat de huidige codebase overal strikt getypeerd is
(`src/data/studies.ts` als precedent).

```ts
type HealthRecordId = string; // ULID/UUID — nog te kiezen, zie §10

type EvidenceGrade = "A" | "B" | "C" | "D";

type RecordStatus =
  | "FOUND"
  | "VERIFICATION_REQUIRED"
  | "UNDER_REVIEW"
  | "APPROVED"
  | "PUBLISH_QUEUED"
  | "PUBLISHED"
  | "MONITORING"
  | "RECHECK_REQUIRED"
  | "REJECTED"
  | "CORRECTED"
  | "SUPERSEDED";

interface HealthUpdateRecord {
  id: HealthRecordId;
  domain: "health"; // vast — bewaakt de Legal/Health-scheiding op recordniveau
  title: string;
  type: string; // bv. "study" | "position-stand" | "guideline" | "product-update" — vocabulaire in §3.1
  topic: string; // vrije tekst + koppeling aan bestaande vijf pijlers (Pillar uit studies.ts) waar toepasselijk

  // Bron
  sourceName: string;
  sourceUrl: string;
  sourcePublicationDate: string; // ISO-datum — enige basis voor NIEUW-berekening
  discoveredAt: string; // ISO-timestamp — wanneer REZA het signaal registreerde
  sourceVerificationStatus: "unverified" | "verified" | "disputed";

  // Beoordeling
  evidenceClass: EvidenceGrade;
  evidenceScore: number; // onderliggende numerieke score vóór afronding naar grade — zie §4
  relevanceScore: number; // 0-100, praktische relevantie voor REZA's doelgroep — apart van evidence-kwaliteit

  // Inhoud
  summary: string;
  practicalMeaning: string;
  targetAudience: string;
  practicalConsequence: string;
  rezaAnalysis: string;
  limitations: string;

  // Workflow
  status: RecordStatus;
  reviewerId: string | null;
  reviewedAt: string | null;
  publishedAt: string | null;
  lastCheckedAt: string | null;
  nextReviewAt: string | null;
  newUntil: string | null; // = sourcePublicationDate + 6 kalendermaanden, berekend bij eerste PUBLISHED-transitie

  // Historie
  correctionHistory: CorrectionEntry[];
  version: number;
  supersedesId: HealthRecordId | null;
  createdAt: string;
  updatedAt: string;
}

interface CorrectionEntry {
  atVersion: number;
  correctedAt: string;
  correctedBy: string;
  reason: string;
  diffSummary: string; // menselijk leesbare samenvatting van wat wijzigde
}
```

### 3.1 Verhouding tot `src/data/studies.ts`

De bestaande `Study`-interface (slug, pillar, rating, authors, year,
journal, doi, pmid, url, studyType, topic, summary, practice,
limitation, conflictOfInterest, population, intervention, outcomes)
beschrijft **de gepubliceerde, publieke weergave** van een studie. Die
mapt op een deelverzameling van `HealthUpdateRecord` in status
`PUBLISHED`/`MONITORING`: `Study` ≈ de publieke projectie van een
`HealthUpdateRecord`, niet een vervanging ervan. Voorgestelde relatie:

- `HealthUpdateRecord.id` → nieuw, intern, nooit publiek getoond.
- `Study.slug` → blijft de publieke, SEO-vriendelijke identifier,
  wordt een afgeleid/geconfigureerd veld op het record, niet de
  primary key.
- `Study.rating` (huidige simpele A/B/C/D) → wordt
  `HealthUpdateRecord.evidenceClass`, nu onderbouwd door de subcriteria
  uit §4 in plaats van een los toegekende letter.
- De huidige 160 records in `studies.ts`/`studies100.ts` migreren bij
  implementatie naar `HealthUpdateRecord`s die direct in status
  `PUBLISHED` starten (met `reviewedAt`/`publishedAt` = datum van de
  content-pack-audit, `reviewerId` = "content-pack-audit-12-08-2026",
  expliciet gemarkeerd als retroactieve migratie-entry in de auditlog —
  niet stilzwijgend alsof ze door de nieuwe workflow zijn gegaan).

---

## 4. Health Evidence Standard (A/B/C/D + subcriteria)

De huidige site toont al vier graden met omschrijving
(`onderzoeken.ratings` in de dictionaries: A = hoog vertrouwen … D =
niet bruikbaar als basis). Dat blijft de **publieke** taal. Nieuw is de
onderliggende, vastgelegde onderbouwing per record:

| Subcriterium | Vraag | Weegt mee in |
|---|---|---|
| Onderzoeksdesign | RCT / systematische review / observationeel / positiestandpunt / dieronderzoek? | evidenceScore, uitsluiting (dieronderzoek zonder duidelijke humane vertaling → max C) |
| Peer review | Peer-reviewed, preprint, of niet-peer-reviewed? | evidenceScore |
| Populatie | Sluit de onderzochte populatie aan bij REZA's doelgroep (leeftijd, trainingsstatus)? | relevanceScore |
| Steekproefomvang | N, en spreiding/power waar bekend | evidenceScore |
| Methodologische kwaliteit | Controlegroep, randomisatie, blindering, risk-of-bias-beoordeling | evidenceScore |
| Effectgrootte | Statistisch significant én praktisch relevant, of alleen significant? | evidenceScore + practicalConsequence |
| Beperkingen | Expliciet vastgelegd, nooit weggelaten (record blokkeert niet op "geen beperkingen ingevuld" — wel op een leeg veld waar de brontekst er wél één noemt) | limitations (verplicht veld) |
| Reproduceerbaarheid | Herhaald door onafhankelijke groepen? | evidenceScore |
| Consensus | Staat het los, of wordt het bevestigd door een position stand/meerdere reviews? | evidenceScore |
| Actualiteit | Recenter onderzoek dat dit tegenspreekt bekend? | koppelt aan `supersedesId`/`nextReviewAt` |
| Doelgroep-relevantie | Vertaalt de bevinding zich naar REZA's 1-op-1/1-op-2-praktijk? | relevanceScore |
| Praktische toepasbaarheid | Kan dit concreet in een programma landen? | practicalConsequence (verplicht bij A/B) |

**Opslag:** elk subcriterium krijgt een eigen veld
(`evidenceSubcriteria: Record<SubcriterionKey, SubcriterionAssessment>`
met `{ value, note }` per criterium) plus het eindresultaat
(`evidenceClass`, `evidenceScore`). De classificatie zelf wordt dus
nooit los van de onderbouwing opgeslagen — een record met
`evidenceClass: "A"` maar een leeg `evidenceSubcriteria`-object is
ongeldig (validatieregel, niet alleen een UI-suggestie).

**Financieringsbelang:** onderzoek gefinancierd door een partij met
belang bij de uitkomst wordt alleen opgenomen mét vermelding
(`conflictOfInterest`-veld, al aanwezig in `Study`) — dit blijft
ongewijzigd staand beleid, nu ook een verplicht-in-te-vullen-of-
expliciet-"geen"-veld op recordniveau i.p.v. optioneel.

---

## 5. State machine

```
FOUND ──────────► VERIFICATION_REQUIRED ──────────► UNDER_REVIEW
                                                          │
                                            ┌─────────────┼─────────────┐
                                            ▼             ▼             ▼
                                        APPROVED       REJECTED    (terug naar
                                            │                       VERIFICATION_
                                            ▼                       REQUIRED bij
                                     PUBLISH_QUEUED                 onvoldoende bron)
                                            │
                                            ▼
                                       PUBLISHED ──────────► MONITORING
                                                                  │
                                                        nextReviewAt <= now
                                                                  ▼
                                                          RECHECK_REQUIRED
                                                                  │
                                                    ┌─────────────┼─────────────┐
                                                    ▼             ▼             ▼
                                              UNDER_REVIEW   CORRECTED     SUPERSEDED
                                              (opnieuw)      (zelfde       (nieuw record,
                                                              record,      oude blijft
                                                              nieuwe       zichtbaar in
                                                              version)     auditgeschiedenis,
                                                                           niet als actueel)
```

### 5.1 Transitietabel (rol + verplichte velden)

| Van → Naar | Trigger | Vereiste rol | Verplichte velden vóór transitie |
|---|---|---|---|
| — → FOUND | Automatische job (signalering) of handmatige invoer | systeem/reviewer | sourceName, sourceUrl, sourcePublicationDate, discoveredAt |
| FOUND → VERIFICATION_REQUIRED | Automatisch bij aanmaak, of handmatig | systeem | — |
| VERIFICATION_REQUIRED → UNDER_REVIEW | Bron geverifieerd (sourceVerificationStatus = verified) | reviewer | sourceVerificationStatus = "verified" |
| UNDER_REVIEW → APPROVED | Evidence-beoordeling compleet | reviewer (Roberto of gedelegeerd) | evidenceClass, evidenceSubcriteria (volledig), summary, limitations |
| UNDER_REVIEW → REJECTED | Onvoldoende kwaliteit/relevantie | reviewer | reden verplicht (opgeslagen in auditlog, niet op het record zelf) |
| APPROVED → PUBLISH_QUEUED | Klaar voor publicatie, wacht op geplande release | reviewer | — |
| PUBLISH_QUEUED → PUBLISHED | **Expliciete menselijke approval-actie** | reviewer met publicatierecht | reviewerId, reviewedAt worden vastgezet; publishedAt + newUntil berekend |
| PUBLISHED → MONITORING | Automatisch, direct na publicatie | systeem | nextReviewAt berekend (zie §6) |
| MONITORING → RECHECK_REQUIRED | nextReviewAt ≤ now | systeem (scheduled job) | — |
| RECHECK_REQUIRED → UNDER_REVIEW | Reviewer pakt hercontrole op | reviewer | — |
| RECHECK_REQUIRED → CORRECTED | Kleine correctie, zelfde kernbevinding | reviewer | correctionHistory-entry, version + 1 |
| RECHECK_REQUIRED → SUPERSEDED | Vervangen door nieuw record | reviewer | supersedesId op het **nieuwe** record wijst terug; oude record krijgt status SUPERSEDED, blijft in auditlog, verdwijnt uit publieke weergave |

**Hard contract:** geen enkele transitie naar `PUBLISHED` is bereikbaar
zonder een `UNDER_REVIEW → APPROVED`-stap die door een reviewer-rol is
uitgevoerd. Automatische jobs kunnen record-aanmaak (FOUND) en
statusdetectie (RECHECK_REQUIRED) doen, nooit een APPROVED- of
PUBLISHED-transitie.

---

## 6. Append-only auditlog

Één centrale, nooit-gemuteerde tabel/log, niet per record:

```ts
interface AuditEvent {
  id: string;
  recordId: HealthRecordId;
  eventType:
    | "created" | "source_changed" | "score_changed" | "status_changed"
    | "review_decision" | "published" | "unpublished" | "corrected"
    | "superseded" | "review_date_changed";
  actor: string; // reviewerId of "system:<job-name>"
  occurredAt: string;
  oldValue: unknown | null;
  newValue: unknown | null;
  reason: string | null;
}
```

Regels: nooit UPDATE/DELETE op deze log, alleen INSERT. Elke
statusovergang uit §5 genereert exact één `status_changed`-event met
`oldValue`/`newValue` = de twee statussen en (bij REJECTED/CORRECTED/
SUPERSEDED) een verplichte `reason`. Publieke pagina's lezen hier nooit
rechtstreeks uit — dit is de bron voor interne KPI's/dashboards en
voor een eventuele publieke "laatst gecontroleerd op"-datum, niet voor
interne notities (die blijven privé, conform kernprincipe "toon nooit
interne notities, ruwe signalen of niet-gepubliceerde records").

---

## 7. Publieke transparantiecomponenten

Hergebruikt de bestaande, op dezelfde dag vernieuwde presentatielaag
in plaats van een parallel systeem te bouwen:

- **`EvidenceBadge`** (`src/components/research/EvidenceBadge.tsx`,
  zie DESIGN.md) toont al `evidenceClass` met graad-afhankelijke toon —
  koppelt direct op `HealthUpdateRecord.evidenceClass`.
- **NIEUW-label:** nieuw te bouwen, kleine variant in dezelfde
  bracket-eyebrow-taal (`[ NIEUW ]`), zichtbaar wanneer
  `now < newUntil`. Puur berekend uit `sourcePublicationDate`, nooit
  een los "isNew"-vlaggetje dat handmatig gezet kan worden — dat zou
  het "NIEUW volgt uitsluitend de brondatum"-principe kunnen breken.
- **"Laatst gecontroleerd"/correctiestatus:** nieuw veld op
  `ResearchCard`/de detailpagina, gevuld uit `lastCheckedAt` en (indien
  `status === "CORRECTED"`) een zichtbare, gedateerde correctie-
  notitie — nooit de oude inhoud stilzwijgend overschrijven.
- **Changelog per record:** publieke, sterk samengevatte versie van
  `correctionHistory` (niet de volledige interne auditlog) op de
  detailpagina, onder een inklapbare sectie — bestaande
  `onderzoeken.detail`-dictionarystructuur is hiervoor uit te breiden.

Alleen `status === "PUBLISHED" || status === "MONITORING" ||
status === "CORRECTED"` records worden ooit aan een publieke query
blootgesteld; dit is een query-laag-regel, niet een UI-filter (een UI
die per ongeluk een niet-gepubliceerd record rendert is de exacte
fout die de statusmachine moet voorkomen).

---

## 8. Review- en verouderingslaag

- `newUntil = sourcePublicationDate + 6 kalendermaanden` — berekend
  éénmalig bij de PUBLISH_QUEUED → PUBLISHED-transitie, nooit
  herberekend (voorkomt dat een latere correctie het NIEUW-label
  "ververst").
- `nextReviewAt` — bij eerste publicatie gezet op een vast interval
  (bouwfase: 14 dagen voor evidence-review, zie §9); reviewer kan dit
  handmatig vervroegen (bv. bij een signaal dat tegenspraak bevat),
  nooit automatisch verlengen zonder reviewer-actie.
- **Filters (voor het nog te bouwen beheer-dashboard, buiten scope van
  de publieke site):** achterstallige reviews (`nextReviewAt < now`),
  naderende reviews (`nextReviewAt` binnen 7 dagen), recente
  publicaties (`publishedAt` binnen 30 dagen), beperkte evidentie
  (`evidenceClass in ["C","D"]`). Elke filter is een read-only query op
  de brondatabase, geen aparte gecachete lijst die uit sync kan raken.

---

## 9. Jobs en scheduling

**Bouwfase (nu — 31 oktober 2026):** science/evidence-review elke 14
dagen, product/innovation-audit elke 14 dagen. **Vanaf 1 november
2026:** dagelijkse signalering plus periodieke evidence-review.

Ontwerpregels voor de joblaag (concrete implementatie/toolkeuze nog
open, zie §10):
- **Idempotent:** een job die twee keer op dezelfde bron draait maakt
  geen dubbel `FOUND`-record — dedupliceert op `sourceUrl` +
  `sourcePublicationDate` (of DOI/PMID waar van toepassing, zelfde
  velden als al aanwezig in `Study`).
- **Nooit publicerend:** een job kan maximaal tot en met
  `VERIFICATION_REQUIRED` brengen. Elke transitie voorbij dat punt is
  reviewer-only (zie §5.1 hard contract).
- **Logs, retries, failure alerts:** elke jobrun genereert een eigen
  auditregel (`actor: "system:<job-name>"`), met expliciete
  succes/faal-status. Een gefaalde job faalt zichtbaar (alert), nooit
  stilzwijgend — een gemiste signalering is een governance-risico, geen
  cosmetisch issue.
- Bestaande precedent in de repo: er is nu geen scheduler/queue
  aanwezig (geen cron-config, geen queue-library in `package.json`).
  De job-laag is dus net als de rest van dit document nieuw te bouwen
  of aan een externe scheduler (bv. Vercel Cron) te koppelen — een
  keuze die samen met §10 (persistence) wordt gemaakt, niet los
  daarvan: de job-laag heeft een database nodig om idempotent te zijn.

---

## 10. Persistence — bewust nog open

**Expliciete beslissing (gebruikersantwoord 15-08-2026): geen
infrastructuurkeuze vanavond, alleen dit ontwerp.** De repository heeft
op dit moment geen database. Drie realistische routes voor een
vervolgtraject, zonder voorkeur uit te spreken:

1. **Serverless Postgres** (bv. Vercel Postgres/Neon) — past het beste
   bij de bestaande Vercel-deployment, sterke fit voor de relationele
   structuur van record + auditlog + subcriteria.
2. **Losstaande backend-service** — als de review-/beheerworkflow
   (rollen, dashboards) fors groeit, kan een apart beheer-backend
   (buiten de huidige, puur publieke Next.js-site) schoner zijn dan
   alles in dezelfde repository/deployment te persen.
3. **Notion als voorlopige bron van waarheid** — sneller te starten
   (Roberto werkt al met Notion-achtige processen elders), maar botst
   met kernprincipe "de applicatiedatabase is bron van waarheid tenzij
   de architectuur aantoonbaar anders vereist" uit de opdracht zelf,
   dus alleen verdedigbaar als bewuste, tijdelijke tussenstap richting
   optie 1 of 2 — niet als eindbeeld.

Elke optie is verenigbaar met het datamodel/state machine/auditlog-
ontwerp hierboven zonder herontwerp; de keuze verandert de
implementatielaag, niet dit document.

---

## 11. KPI's en Actuality Score

Interne beheermaatstaven (geen marketingclaim, formule + beperkingen
altijd zichtbaar naast het cijfer in het beheerdashboard):

| KPI | Definitie |
|---|---|
| Time-to-detection | `discoveredAt - sourcePublicationDate` |
| Time-to-verification | `(VERIFICATION_REQUIRED → UNDER_REVIEW timestamp) - discoveredAt` |
| Time-to-publication | `publishedAt - discoveredAt` |
| Aandeel primaire bronnen | % records met `type` in {systematic-review, meta-analysis, position-stand, RCT} t.o.v. totaal PUBLISHED |
| Tijdige hercontrole | % records waarbij `RECHECK_REQUIRED → volgende actie` binnen X dagen gebeurde |
| Verlopen content | # records met `nextReviewAt < now` en status nog MONITORING (nog niet opgepakt) |
| Correcties | # CORRECTED-transities per kwartaal, uitgesplitst naar reden |
| Evidenceverdeling | % A/B/C/D over alle PUBLISHED records |
| Onderwerpdekking | Records per pijler (training/voeding/mentaal/prestatie/herstel) t.o.v. gewenste balans |

**Actuality Score (voorstel):** gewogen samenstelling van
time-to-publication (lager = beter), tijdige-hercontrole-percentage en
aandeel primaire bronnen, elk genormaliseerd 0–100 en gemiddeld.
**Expliciete beperking, altijd mee te tonen:** de score meet
procesdiscipline (snelheid, brontype, hercontrole-tijdigheid), niet de
inhoudelijke juistheid van individuele beoordelingen — een hoge score
zegt niets over of een specifieke A-classificatie terecht is. Dat blijft
mensenwerk.

---

## 12. Notion-sync-contract

- **Richting:** applicatiedatabase → Notion Update Log is leidend
  (§10, optie 1/2); bij optie 3 tijdelijk omgekeerd, expliciet zo
  gelabeld.
- **Idempotent:** sync draait op een stabiele externe key
  (`HealthUpdateRecord.id`), nooit op titel/tekstmatch — herhaalde
  syncs muteren geen dubbele Notion-pagina's.
- **Gelogd:** elke sync-run genereert een auditregel
  (`actor: "system:notion-sync"`), met aantal gesynchroniseerde/
  overgeslagen/gefaalde records.
- **Fouttolerant:** een gefaalde sync van één record blokkeert de rest
  van de batch niet; het gefaalde record wordt gemarkeerd voor retry,
  niet stilzwijgend overgeslagen.
- **Niet-publicerend:** de sync zelf triggert nooit een
  statustransitie — Notion is een spiegel/werkoppervlak voor reviewers,
  geen alternatieve publicatiepoort. Een record dat in Notion op "klaar"
  gezet wordt, publiceert niets vanzelf; de PUBLISH_QUEUED → PUBLISHED-
  transitie blijft uitsluitend een actie in de applicatie zelf (of een
  door de applicatie gevalideerde webhook terug vanuit Notion — nooit
  Notion die rechtstreeks op de database schrijft).

---

## 13. Gefaseerde implementatie (vervolgtraject)

Uit de opdracht, hier gekoppeld aan concrete modules in deze repo:

1. **Repository-audit** — ✅ afgerond in dit document (§1).
2. **Datamodel, migraties, statusmachine, auditlog** — nieuwe module
   (bv. `src/lib/actuality/` of een aparte service, afhankelijk van
   §10), inclusief het migreren van de 160 bestaande studies naar
   `PUBLISHED`-records (§3.1) als eerste, expliciet gelabelde
   auditregel.
3. **Beheerworkflow, reviewjobs, API/UI** — nieuw, afgeschermd
   beheer-oppervlak (rol-gebonden), buiten de publieke `[locale]`-routes.
4. **Publieke transparantiecomponenten** — uitbreiding van bestaande
   `ResearchCard`/`ResearchLibrary`/`EvidenceBadge` (§7), geen
   vervanging.
5. **KPI's, Notion-sync, tests, monitoring, gefaseerde release** —
   laatste fase, inclusief het daadwerkelijk inregelen van de 14-daagse
   (bouwfase) en vanaf-1-november-2026 dagelijkse cadans uit §9.

Elke fase levert, conform de opdracht: gewijzigde bestanden,
datamigraties, API-contracten, testdekking, open risico's en
handmatige vervolgstappen — niet in dit ontwerpdocument, maar bij de
daadwerkelijke uitvoering van elke fase.

### 13a. Fase 2, deelstap 1 — kernlogica (15-08-2026, gedaan)

Op expliciet verzoek ("meteen doorstarten") is het framework-agnostische
deel van fase 2 al gebouwd, vóórdat de persistence-/authbeslissing valt
— dat kon, omdat statusmachine, auditlog en review-berekeningen pure
logica zijn die niet van een specifieke database of inlogsysteem
afhangen:

- `src/lib/actuality/types.ts` — `HealthUpdateRecord`, `RecordStatus`,
  `EvidenceSubcriteria`, `AuditEvent` (§3-4, §6).
- `src/lib/actuality/state-machine.ts` — volledige transitietabel uit
  §5.1, inclusief rol-check, verplichte-reden-check en
  verplichte-velden-validatie vóór `APPROVED`. Getest: geen enkele
  transitie naar `PUBLISHED` is mogelijk met `actorRole: "system"`.
- `src/lib/actuality/audit-log.ts` — `InMemoryAuditLog`: append-only
  (geen update/delete-methoden, events zijn `Object.freeze`'d).
- `src/lib/actuality/review-schedule.ts` — `calculateNewUntil` (6
  kalendermaanden vanaf `sourcePublicationDate`), `calculateNextReviewAt`
  (bouwfase 14 dagen / vanaf 1-11-2026 dagelijks), `isRecheckRequired`.
- `src/lib/actuality/repository.ts` — `Repository<T>`-interface +
  `InMemoryRecordRepository` (referentie-implementatie, geen
  productie-opslag) + `isPubliclyVisible()` (§7-queryregel).
- 30 vitest-tests (`src/lib/actuality/__tests__/`), allemaal groen;
  `npm test` toegevoegd aan `package.json`.
- **Bewust niet gedaan:** koppeling aan een route/pagina/API. Zie
  `src/lib/actuality/README.md` voor de twee blokkerende
  randvoorwaarden (persistence-keuze §10, rolmodel/auth §15) — die
  koppelen zonder die twee zou het "geen PUBLISHED zonder menselijke
  approval"-contract in naam laten bestaan zonder het echt te
  handhaven.

---

## 14. Acceptatiecriteria (contract, letterlijk uit de opdracht)

- Een niet-goedgekeurd record kan technisch niet publiek verschijnen.
- NIEUW is uitsluitend gekoppeld aan brondatum en vervalt na zes
  maanden.
- Elke publicatie en correctie heeft een audittrail.
- Hercontrole en achterstallige review zijn filterbaar.
- Publicaties tonen metadata en brontraceerbaarheid.
- Legal-data en Legal-logica zijn afwezig.

Dit document introduceert nergens Legal-velden, -taxonomieën of
-koppelingen — conform scope.

---

## 15. Open risico's

- **Rolmodel ontbreekt volledig** in de huidige codebase (geen auth).
  Voordat er ook maar één UNDER_REVIEW → APPROVED-transitie kan
  bestaan, moet er een manier zijn om "reviewer" te authenticeren — dit
  is een randvoorwaarde voor fase 2/3, niet alleen een detail.
- **Migratie van 160 bestaande studies** is een eenmalige, handmatige
  beslissing (welke `reviewerId`/`reviewedAt` met terugwerkende kracht
  toekennen) — geen technisch risico, wel een beleidsbeslissing die bij
  Roberto ligt.
- **Job-scheduling-infrastructuur** bestaat nog niet in dit project
  (geen cron/queue-dependency in `package.json`) — vereist een keuze
  die samenhangt met §10, niet los daarvan te maken.
- **Notion-toegang** (API-key, workspace-structuur) is nog niet
  bekend/geconfigureerd in deze repo — nodig vóór §12 uitvoerbaar is.

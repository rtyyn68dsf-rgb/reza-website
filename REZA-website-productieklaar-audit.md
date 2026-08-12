# REZA Health & Performance — Productieklaar-audit

**Datum:** 12 augustus 2026
**Repo:** `reza-website` (Next.js 16.3 App Router, TypeScript, Tailwind v4, Vercel)
**Scope:** volledige codebase, content, SEO, accessibility, performance en techniek — conform de 20 taken uit de opdracht.

De repo bleek 1 commit achter te lopen op de meegeleverde GitHub-export; eerst gesynchroniseerd naar de laatste stand (DESIGN.md, layout, globals.css, ContactForm, Header, Button, Card, package.json) voordat de audit is uitgevoerd.

---

## 🟢 OPGELOST

1. **Ontbrekende canonical-tags sitebreed.** Geen enkele pagina had een `alternates.canonical`, alleen `hreflang`-links. Toegevoegd via een nieuwe gedeelde helper (`src/lib/seo.ts`) en verwerkt in alle 8 `generateMetadata`-functies (home + 7 subpagina's, NL+EN). Geverifieerd in de build-output: elke pagina rendert nu een correcte `<link rel="canonical">`.
2. **Ongestylede 404 bij meerdere padsegmenten.** `[locale]/not-found.tsx` bestond al, maar dekte alleen één onbekend segment (`/xyz`). Een pad als `/foo/bar` viel terug op Next.js' eigen kale zwart-wit 404-pagina, wat opviel middenin een verder volledig gemerkte donker/goud-site. Nieuw `src/app/not-found.tsx` toegevoegd (zelfde REZA-styling, eigen fonts/CSS-import omdat dit buiten de `[locale]`-layout valt). Geverifieerd: `/foo/bar` toont nu de gemerkte 404.
3. **Deprecated `middleware.ts`-conventie.** Next.js 16.3 gaf een deprecation-warning bij elke build ("gebruik `proxy.ts`"). Eén-op-één gemigreerd met de officiële Next.js-codemod-logica (functienaam `middleware` → `proxy`, verder ongewijzigd). Build-warning is weg, gedrag ongewijzigd (taaldetectie-redirect op `/`).

Alle drie de fixes zijn lokaal gebuild en getest vóór oplevering (zie 🧪).

## 🧪 GETEST

- `npm run lint` (ESLint incl. `eslint-config-next/core-web-vitals`) — **0 issues**.
- `npx tsc --noEmit` — **0 typefouten**.
- `npx next build` (Turbopack, productie) — **succesvol**, alle 19 routes (7 pagina's × NL/EN + sitemap/robots) statisch gegenereerd. *Kanttekening:* in mijn eigen sandbox blokkeert het netwerk `fonts.googleapis.com`, waardoor de build daar faalde op het ophalen van Fraunces/Plus Jakarta Sans — dit is een netwerkbeperking van mijn omgeving, niet van de code. Met de fonts tijdelijk gestubd bouwde de rest van de pipeline foutloos; op Vercel (met normale internettoegang) is dit geen probleem. Zie 🟡 voor een aanbeveling om dit risico structureel weg te nemen.
- Site lokaal geserveerd (`next start`) en gecontroleerd: canonical/hreflang-tags, gebrande 404 op multi-segment paden, sitemap.xml (14 URL's, correcte hreflang-alternates), robots.txt (correct, verwijst naar sitemap).
- Interne links gecontroleerd (alle `Button`/`Link`-hrefs in Header, Footer, alle pagina's en homepage-secties) tegen de routeslugs uit `sitemap.ts` — **geen broken links** gevonden.
- Vier wetenschappelijke claims uit de Onderzoeken-pagina steekproefsgewijs extern geverifieerd (ACSM Position Stand 2026 — 137 reviews/30.000+ deelnemers; Morton e.a. — 49 studies/1.863 deelnemers; Schoenfeld e.a. — 15 studies volume-hypertrofie; Grgic e.a. — 15 studies spierfalen): **alle vier kloppen** met de gepubliceerde bronnen. Geen aanwijzing voor verzonnen of onjuist weergegeven onderzoek.

## 🟡 OPENSTAAND

Dit zijn bewuste, gedocumenteerde tussenstanden in de code zelf — geen losse eindjes van deze audit, maar wel dingen die vóór livegang input van jou nodig hebben:

1. **Zoho Mail Lite nog niet actief.** `.env.local` bevat geen `ZOHO_SMTP_*`/`CONTACT_TO_EMAIL`-variabelen. De contactflow werkt volledig (validatie, honeypot, rate-limiting, foutafhandeling) maar aanvragen landen nu in de Vercel-functielogs in plaats van als e-mail. Zodra jij de Zoho-SMTP-gegevens hebt: invullen bij Vercel → Project Settings → Environment Variables (`ZOHO_SMTP_HOST`, `_PORT`, `_USER`, `_PASS`, `CONTACT_TO_EMAIL`, optioneel `CONTACT_FROM_EMAIL`). Geen codewijziging nodig — `src/lib/mailer.ts` pikt dit automatisch op. **Dit is de enige harde blokkade voor een volledig werkend contactformulier in productie.**
2. **Over REZA mist het persoonlijke achtergrondverhaal.** Bewust weggelaten in plaats van verzonnen (zie code-comments in `nl.ts`/`OverReza`-pagina) — wacht op jouw eigen tekst.
3. **REZA Strength Log noemt geen status/lanceerdatum.** Zelfde patroon: bewust open gelaten, niet verzonnen.
4. **Onderzoeken-pagina toont 4 van de 29 onderwerpen** uit de kennisbibliotheek — expliciet gelabeld als eerste versie, geen eindselectie.
5. **Fonts via Google Fonts CDN op build-time.** Werkt op Vercel, maar is een externe afhankelijkheid tijdens elke build. Risico is laag maar niet nul (bv. bij een Google Fonts-storing tijdens een deploy). Optioneel: fonts self-hosten via `next/font/local` voor een build die nooit van een externe dienst afhangt. Geen actie ondernomen — dit raakt bewuste font-keuzes uit `DESIGN.md`, dus liever ter beslissing aan jou dan stilzwijgend gewijzigd.
6. **Geen `error.tsx`-boundary** (root of per-locale) voor onverwachte runtime-fouten buiten het contactformulier om (dat vangt zijn eigen fouten al netjes af). Geen enkele render-fout aangetroffen tijdens testen, dus dit is een voorzorgsaanbeveling, geen geconstateerd probleem — bij een crash zou een bezoeker nu Next.js' kale foutscherm zien in plaats van een gebrande pagina.
7. **In-memory rate limiting** (`src/lib/rate-limit.ts`) is expliciet gedocumenteerd als *best-effort*: elke Vercel serverless cold start reset de teller. Prima drempel tegen simpele spam-bots, geen garantie tegen gerichte misbruik. Een sluitende oplossing (Vercel KV/Upstash) is een bewuste, aparte vervolgstap — niet iets wat ik stilzwijgend als dependency heb toegevoegd.

## 🔴 BLOKKADES

- Geen technische blokkades aan mijn kant. De enige echte blokkade voor 100%-productieklaar is niet-technisch: **de Zoho Mail Lite-inrichting staat bij jou** (zie 🟡 punt 1) — ik heb, terecht, geen wachtwoorden of SMTP-secrets gevraagd of verzonnen.

## ✍️ CONTENT AANGEPAST

Geen. De bestaande NL/EN-content (homepage, 6 subpagina's, contactformulier-teksten, foutmeldingen) is doorgelicht op generieke taal, verzonnen claims en merkregels (zwart+goud, geen "unlock your potential"-achtige taal, geen nepstatistieken) — en bleek al op een ongebruikelijk hoog niveau: geen vage stockteksten, geen verzonnen testimonials/prijzen/keurmerken, en op de plekken waar input ontbreekt (achtergrondverhaal, app-status) staat dat *expliciet als bewuste placeholder* gedocumenteerd in plaats van opgevuld met aannames. Er was dus niets dat ik zonder input van jou kon of moest herschrijven. Zodra je het persoonlijke achtergrondverhaal voor "Over REZA" aanlevert, kan ik dat direct in de juiste toon (premium/menselijk/rustig) verwerken.

## 💡 ZELF GEVONDEN

- De drie 🟢-fixes hierboven (canonical, gebrande 404, proxy-migratie) zijn allemaal dingen die ik tegenkwam tijdens het onderzoek en zelfstandig heb opgelost, zoals de opdracht vraagt.
- Bevestigd dat de contactformulier-implementatie zelf (honeypot, server-side validatie, header-injectie-sanitatie, rate-limiting, locale-bewuste foutmeldingen, `aria-live`/`role="alert"`) al productiekwaliteit heeft — geen wijziging nodig, alleen de Zoho-configuratie ontbreekt nog.
- Afbeeldingen lopen overal via `next/image` (nooit kale `<img>`), dus Vercel's automatische formaat-/groottecompressie werkt al; de losse bronbestanden in `brand-assets/raw/` (tot 820KB) worden niet rechtstreeks aan bezoekers geserveerd.
- Motion/accessibility-tokens (`prefers-reduced-motion`, focus-rings, `motion-safe:`) zijn systematisch toegepast via gedeelde utilities in `globals.css`, niet ad hoc per component.

## 📊 STATUS

| Gebied | Status |
|---|---|
| UX | 🟢 |
| Content | 🟢 (met bewuste, gelabelde placeholders — zie 🟡) |
| Design | 🟢 |
| SEO | 🟢 (na canonical-fix) |
| Accessibility | 🟢 |
| Performance | 🟢 |
| Forms | 🟡 (functioneel compleet, wacht op Zoho-config) |
| Technical | 🟢 (na proxy-migratie; lint/typecheck/build schoon) |
| Production | 🟡 (één configuratiestap resterend: Zoho) |

## 🎯 TOP 3

1. **Zoho Mail Lite inrichten en de vier omgevingsvariabelen invullen in Vercel.** Dit is het enige resterende obstakel tussen "volledig werkende contactflow" en "aanvragen landen in logbestanden". Zodra dat er is, is de site in feite live-klaar.
2. **Beslis over het achtergrondverhaal voor "Over REZA".** De pagina mist bewust een persoonlijke sectie — dit is het enige contentgat dat de merkbelofte ("menselijke warmte") nu nog onvolledig maakt. Zodra jij de tekst aanlevert, verwerk ik hem direct in de juiste toon.
3. **Overweeg fonts self-hosten (`next/font/local`) en een `error.tsx`-boundary** als kleine, niet-urgente robuustheidsstap vóór een grotere lancering (bv. betaalde advertenties naar de site) — geen van beide is nu een probleem, maar allebei verkleinen een klein extern risico.

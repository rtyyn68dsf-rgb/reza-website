# Blokkades vóór klant 1 (compact)

Eindoordeel: NO-GO. Stand 2026-10-08.

| Prio | Nr | Blokkade | Actie | Test na fix |
|---|---|---|---|---|
| P0 | B1 | Alarmketen: Discord uit/ongeldig; alleen SMTP; huidige handlerversie nooit getest | Nieuw Discord-token + node weer aan met echte voorwaarde; of kies SMTP als enig kanaal en leg dat vast; hertest | 1 gecontroleerde fout -> mail/Discord ontvangen en gelogd |
| P0 | B2 | errorWorkflow, timeout en opslagregels ontbreken op ClientFlow, CommerceFlow, SchedulerFlow (timeout/opslag ook Telegram) | Instellingen zetten zoals legacy-versie (errorWorkflow fQK0..., 120s, succes niet bewaren) | Settings-screenshot + bewuste fout per flow |
| P0 | B3 | Geen voorstel-hash/revisie aan approval gekoppeld (F11) | Backend: hash in approval; weigeren bij wijziging; bewijs in test | Wijzig voorstel na approval -> uitvoering geblokkeerd |
| P0 | B4 | Geen gezaghebbende approvalstatus (F6) en geen duurzame notificatiestatus (F7) | Status-GET/409 + notification_status in backend; retry/escalatie | Dubbele beslissing; cockpit uit -> status failed -> herstel zonder dubbele approval |
| P0 | B5 | Vaste tenant, actor-UUID, reviewer-UUID (Telegram), interne hosts (F9) | Configuratie via env met start-guard; Telegram laat reviewer-identiteit via Lead Desk lopen | Ontbrekende config -> stop vóór side effect |
| P0 | B6 | Monitoring ziet form_-synthetische leads niet; geen alarm bij restdata | Regel aanpassen (alleen @synthetic.invalid of marker); cleanup breder | Plaats testlead -> daily check alarmeert |
| P0 | B7 | Klantpad vanaf leadpagina, auth 401/403, 24u-SLA en dubbele invoer niet bewezen | Test met browser/Mac: Health en Legal formulieren (synthetisch) + 4 ongeldige-sleutel calls | Zie testmatrix T16, T30, T31, T37, T38 |
| P1 | B8 | Wekelijkse ketentest stuurt elke maandag een Telegram-goedkeuring aan de eigenaar | Test zonder cockpit-stap of automatisch afwijzen; of vooraf aankondigen | Weekly run zonder bericht |
| P1 | B9 | Legacy rezaClientLiv020 en demo sBHBjqOiSJfmv0EC nog MCP-zichtbaar | availableInMCP uit voor legacy; na akkoord archiveren | MCP-lijst toont alleen productiekandidaten |
| P1 | B10 | Synthetische data in ClientFlow-backend (eigen volume) niet door Lead Desk-cleanup gedekt | Cleanup-endpoint of marker-opruiming in de backends | Backend-telling na test |
| P1 | B11 | CommerceFlow vult capturedAt met verwerkingstijd; GET controleert approvalId/case niet | Echte toestemmingstijd uit formulier meesturen; GET-match toevoegen | Test T10/T24 herhalen |
| P2 | B12 | Sticky notes noemen WhatsApp dat niet bestaat; versienaam v3.2 claimt instellingen die niet live staan | Documentatie corrigeren | Review |

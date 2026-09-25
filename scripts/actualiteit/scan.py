#!/usr/bin/env python3
"""REZA actualiteitsscan voor één bank. Alleen standaardbibliotheek.

Deterministisch: haalt signalen op bij primaire bronnen en ontdubbelt ze tegen
wat al in deze repository staat. Beoordeelt niets inhoudelijk, publiceert niets
en wijzigt geen bestanden buiten --out. De inhoudelijke beoordeling doet de
workflow daarna (Claude), met verplichte menselijke review vóór merge.

  --bank legal   rechtspraak.nl Open Data, EUR-Lex (wijzigingshandelingen
                 AI-verordening, AVG, Data Act, DSA), Staatsblad (SRU) en
                 controledata ouder dan 90 dagen.
  --bank health  PubMed (systematische reviews, meta-analyses, richtlijnen)
                 binnen de vijf pijlers.

Stateless: het venster komt van buitenaf (--van/--tot; de workflow neemt de
datum van de laatste geslaagde run). Zonder --van: de afgelopen 7 dagen.
Maximaal 35 dagen terug, zodat een lange stilte niet ontspoort.

Ontdubbelen gebeurt tegen origin/main en open bot/actualiteit-*-branches,
in src/ én docs/actualiteit/: wat eerder is gelezen en afgewezen, komt
niet elke week terug.

Uitvoer in --out: rapport.md, run.json en één JSON per bron. Bij GITHUB_OUTPUT
ook `uitkomst` (NOTHING_NEW, CANDIDATES, PARTIAL, FAILED) en `signalen`.

Gebruik: python3 scripts/actualiteit/scan.py --bank legal --out .scan-actualiteit [--van JJJJ-MM-DD] [--tot JJJJ-MM-DD]
"""
import argparse, datetime as dt, json, os, re, subprocess, sys, time, traceback, urllib.parse, urllib.request
import xml.etree.ElementTree as ET

UA = {'User-Agent': 'REZA-actualiteit/3.0 (weekly scan; info@rezalegal.nl)'}
STALE_DAYS = 90
MAX_DAGEN = 35
EU_TERUGKIJK_DAGEN = 14  # EUR-Lex neemt handelingen soms dagen na de documentdatum op


def get(url, data=None, timeout=60, tries=4):
    err = None
    for i in range(tries):
        try:
            req = urllib.request.Request(url, data=data, headers=UA)
            with urllib.request.urlopen(req, timeout=timeout) as r:
                return r.read()
        except Exception as e:  # netwerk is onbetrouwbaar; opnieuw proberen
            err = e
            time.sleep(3 * (i + 1))
    raise err


# ------------------------------------------------------------------ repository
def git(*args):
    return subprocess.run(['git', *args], capture_output=True, text=True, timeout=180)


def refs():
    out = ['origin/main'] if git('rev-parse', '--verify', '-q', 'origin/main').returncode == 0 else ['HEAD']
    for pattern in ('origin/bot/actualiteit-*', 'origin/opus/*actualiteit*'):
        r = git('branch', '-r', '--list', pattern)
        out += [x.strip() for x in r.stdout.splitlines() if x.strip()]
    return out


def repo_grep(regex, refs_, paths):
    found = set()
    for ref in refs_:
        r = git('grep', '-h', '-o', '-E', regex, ref, '--', *paths)
        for line in r.stdout.splitlines():
            found.add(line[len(ref) + 1:] if line.startswith(ref + ':') else line)
    return found


def stale_dates(path, field_regex):
    if not os.path.exists(path):
        return {'fout': f'{path} bestaat niet'}
    text = open(path, encoding='utf-8').read()
    today = dt.date.today()
    out, n = [], 0
    for m in re.finditer(field_regex, text):
        n += 1
        try:
            d = dt.date.fromisoformat(m.group('d'))
        except ValueError:
            continue
        if (today - d).days > STALE_DAYS:
            out.append({'id': m.group('id'), 'datum': m.group('d'), 'dagen': (today - d).days})
    return {'bestand': path, 'ouder_dan_dagen': STALE_DAYS, 'gecontroleerd': n, 'items': out}


# ------------------------------------------------------------------ Legal
RS_TERMS = r'\b(AVG|persoonsgegevens|privacy|Wet politiegegevens|Wpg|algoritm\w*|profilering|kunstmatige intelligentie|artificiële intelligentie|AI|AI-verordening|geautomatiseerd\w*|datalek\w*|Autoriteit Persoonsgegevens|auteursrecht\w*|databank\w*|software|website|webshop|computervredebreuk|cookies?|camerabeelden|inzageverzoek|UAVG|Wet open overheid|chatbot|ChatGPT|deepfake|gezichtsherkenning|biometrisch\w*)\b'


def scan_rechtspraak(van, tot):
    ns = {'a': 'http://www.w3.org/2005/Atom'}
    entries, start = [], 0
    while True:
        url = (f'https://data.rechtspraak.nl/uitspraken/zoeken?modified={van}T00:00:00'
               f'&modified={tot}T23:59:59&max=1000&from={start}&return=DOC')
        batch = ET.fromstring(get(url)).findall('a:entry', ns)
        for e in batch:
            entries.append({'ecli': e.findtext('a:id', '', ns), 'title': e.findtext('a:title', '', ns),
                            'summary': e.findtext('a:summary', '', ns), 'updated': e.findtext('a:updated', '', ns)})
        if len(batch) < 1000:
            break
        start += 1000
    hits = []
    for x in entries:
        t = (x['title'] or '') + ' ' + (x['summary'] or '')
        m = sorted({y.group(0).lower() for y in re.finditer(RS_TERMS, t, re.I)})
        if m:
            x['terms'] = m
            x['url'] = 'https://uitspraken.rechtspraak.nl/details?id=' + x['ecli']
            x['volledige_tekst'] = 'https://data.rechtspraak.nl/uitspraken/content?id=' + x['ecli']
            hits.append(x)
    return {'totaal_records': len(entries), 'treffers': hits}


EU_ACTS = {'32024R1689': 'AI-verordening', '32016R0679': 'AVG', '32023R2854': 'Data Act', '32022R2065': 'Digital Services Act'}


def scan_eurlex(van):
    grens = (dt.date.fromisoformat(van) - dt.timedelta(days=EU_TERUGKIJK_DAGEN)).isoformat()
    found = []
    for celex, naam in EU_ACTS.items():
        q = ('PREFIX cdm: <http://publications.europa.eu/ontology/cdm#> SELECT DISTINCT ?celex ?date WHERE { '
             '?w cdm:resource_legal_amends_resource_legal ?t . ?t cdm:resource_legal_id_celex "%s"^^<http://www.w3.org/2001/XMLSchema#string> . '
             '?w cdm:resource_legal_id_celex ?celex . OPTIONAL { ?w cdm:work_date_document ?date } }' % celex)
        body = urllib.parse.urlencode({'query': q, 'format': 'application/sparql-results+json'}).encode()
        res = json.loads(get('https://publications.europa.eu/webapi/rdf/sparql', data=body))
        for b in res['results']['bindings']:
            c = b['celex']['value']
            d = b.get('date', {}).get('value', '')[:10]
            found.append({'wijzigt': naam, 'wijzigt_celex': celex, 'celex': c, 'datum': d,
                          'recent': bool(d) and d >= grens,
                          'url': f'https://eur-lex.europa.eu/legal-content/NL/TXT/?uri=CELEX:{c}'})
    return {'wijzigingshandelingen': found, 'recent_vanaf': grens}


STB_TERMS = ['persoonsgegevens', 'kunstmatige intelligentie', 'AI-verordening', 'algoritme',
             'Autoriteit Persoonsgegevens', 'gegevensbescherming']


def scan_staatsblad(van, tot):
    out, seen = [], set()
    for term in STB_TERMS:
        q = (f'c.product-area==officielepublicaties AND w.publicatienaam==Staatsblad AND dt.modified>={van} '
             f'AND dt.modified<={tot} AND cql.textAndIndexes="{term}"')
        x = get('https://repository.overheid.nl/sru?' + urllib.parse.urlencode({'query': q, 'maximumRecords': 50}))
        pairs = re.findall(r'<dcterms:identifier>([^<]+)</dcterms:identifier><dcterms:title>([^<]+)</dcterms:title>',
                           x.decode('utf-8', 'replace'))
        for ident, title in pairs:
            if ident in seen:
                continue
            seen.add(ident)
            out.append({'id': ident, 'titel': title, 'trefwoord': term,
                        'url': f'https://zoek.officielebekendmakingen.nl/{ident}.html'})
    return {'treffers': out}


# ------------------------------------------------------------------ Health
PM_DESIGN = ('(systematic review[pt] OR meta-analysis[pt] OR practice guideline[pt] OR guideline[pt] OR '
             'consensus development conference[pt] OR "position stand"[tiab] OR "position statement"[tiab] OR "umbrella review"[tiab])')
PM_PILLARS = {
    'training': '("resistance training"[tiab] OR "strength training"[tiab] OR "resistance exercise"[tiab] OR hypertrophy[tiab] OR "muscle strength"[tiab] OR sarcopenia[tiab] OR "training volume"[tiab] OR "power training"[tiab])',
    'voeding': '(protein[tiab] OR creatine[tiab] OR "dietary supplement*"[tiab] OR "energy restriction"[tiab] OR "vitamin D"[tiab] OR "omega-3"[tiab] OR "intermittent fasting"[tiab]) AND (muscle[tiab] OR exercise[tiab] OR "older adults"[tiab] OR "body composition"[tiab])',
    'herstel': '(sleep[tiab] OR recovery[tiab] OR "heart rate variability"[tiab]) AND (exercise[tiab] OR training[tiab] OR "physical activity"[tiab] OR athlete*[tiab])',
    'mentaal': '(depress*[tiab] OR anxiety[tiab] OR cognition[tiab] OR "mental health"[tiab] OR adherence[tiab] OR "behaviour change"[tiab] OR "behavior change"[tiab]) AND ("resistance training"[tiab] OR "physical activity"[tiab] OR exercise[tiab])',
    'prestatie': '("physical function"[tiab] OR falls[tiab] OR "gait speed"[tiab] OR "VO2max"[tiab] OR "cardiorespiratory fitness"[tiab] OR "all-cause mortality"[tiab] OR "blood pressure"[tiab] OR "bone mineral density"[tiab]) AND (exercise[tiab] OR training[tiab] OR "physical activity"[tiab])',
}
EUTILS = 'https://eutils.ncbi.nlm.nih.gov/entrez/eutils/'


def scan_pubmed(van, tot):
    v, t = van.replace('-', '/'), tot.replace('-', '/')
    pil = {}
    for p, q in PM_PILLARS.items():
        term = f'({q}) AND {PM_DESIGN}'
        u = (EUTILS + 'esearch.fcgi?db=pubmed&tool=reza-actualiteit&retmax=500&datetype=edat&mindate='
             + v + '&maxdate=' + t + '&term=' + urllib.parse.quote(term))
        pil[p] = re.findall(r'<Id>(\d+)</Id>', get(u).decode())
        time.sleep(0.4)
    ids = sorted({i for l in pil.values() for i in l})
    recs = {}
    for k in range(0, len(ids), 150):
        x = get(EUTILS + 'efetch.fcgi?db=pubmed&tool=reza-actualiteit&retmode=xml&id=' + ','.join(ids[k:k + 150]))
        time.sleep(0.5)
        for a in ET.fromstring(x).findall('.//PubmedArticle'):
            pm = a.findtext('.//PMID')
            title_el = a.find('.//ArticleTitle')
            recs[pm] = {
                'pmid': pm, 'title': ''.join(title_el.itertext()) if title_el is not None else '',
                'journal': a.findtext('.//Journal/Title'), 'year': a.findtext('.//JournalIssue/PubDate/Year'),
                'first_author': a.findtext('.//AuthorList/Author/LastName') or '',
                'doi': next((e.text for e in a.findall('.//ArticleIdList/ArticleId') if e.get('IdType') == 'doi'), None),
                'pubtypes': [e.text for e in a.findall('.//PublicationTypeList/PublicationType')],
                'abstract': '\n'.join(''.join(e.itertext()) for e in a.findall('.//Abstract/AbstractText')),
                'pijlers': [p for p, l in pil.items() if pm in l], 'url': f'https://pubmed.ncbi.nlm.nih.gov/{pm}/'}
    return {'per_pijler': {p: len(l) for p, l in pil.items()}, 'records': list(recs.values())}


# ------------------------------------------------------------------ hoofdprogramma
def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('--bank', choices=['legal', 'health'], required=True)
    ap.add_argument('--out', required=True)
    ap.add_argument('--van')
    ap.add_argument('--tot')
    a = ap.parse_args()

    today = dt.date.today()
    gisteren = today - dt.timedelta(days=1)
    tot = dt.date.fromisoformat(a.tot) if a.tot else gisteren
    van = dt.date.fromisoformat(a.van) if a.van else tot - dt.timedelta(days=6)
    van = max(van, tot - dt.timedelta(days=MAX_DAGEN - 1))
    if van > tot:
        van = tot
    vs, ts = van.isoformat(), tot.isoformat()

    os.makedirs(a.out, exist_ok=True)
    run = {'bank': a.bank, 'start': dt.datetime.now(dt.timezone.utc).isoformat(timespec='seconds'),
           'venster': {'van': vs, 'tot': ts}, 'bronnen': {}, 'fouten': []}

    def step(name, fn):
        t0 = time.time()
        try:
            res = fn()
            run['bronnen'][name] = {'status': 'OK', 'seconden': round(time.time() - t0, 1)}
            return res
        except Exception as e:
            run['bronnen'][name] = {'status': 'FAILED', 'fout': f'{type(e).__name__}: {e}'[:300],
                                    'seconden': round(time.time() - t0, 1)}
            run['fouten'].append(name + ': ' + traceback.format_exc()[-800:])
            return None

    def dump(name, obj):
        if obj is not None:
            json.dump(obj, open(os.path.join(a.out, name + '.json'), 'w'), ensure_ascii=False, indent=1)

    git('fetch', '-q', 'origin', '+refs/heads/*:refs/remotes/origin/*')
    known_refs = refs()
    L = []
    signalen = 0
    bron_namen = []

    if a.bank == 'legal':
        bron_namen = ['rechtspraak', 'eurlex', 'staatsblad']
        rs = step('rechtspraak', lambda: scan_rechtspraak(vs, ts))
        eu = step('eurlex', lambda: scan_eurlex(vs))
        stb = step('staatsblad', lambda: scan_staatsblad(vs, ts))
        known = step('bestaande_content', lambda: {
            'refs': known_refs,
            'eclis': sorted(repo_grep(r'ECLI:NL:[A-Z]+:[0-9]{4}:[0-9A-Z]+', known_refs, ['src', 'docs/actualiteit'])),
            'celex': sorted(repo_grep(r'3[0-9]{4}[A-Z][0-9]{4}', known_refs, ['src', 'docs/actualiteit'])),
            'stb': sorted(repo_grep(r'stb-[0-9]{4}-[0-9]+', known_refs, ['src', 'docs/actualiteit'])),
        })
        stale = step('verouderd', lambda: {
            'wetgevingsupdates': stale_dates('src/data/wetgevingsupdates.ts', r'slug: "(?P<id>[^"]+)"[\s\S]*?gecontroleerdOp: "(?P<d>\d{4}-\d{2}-\d{2})"'),
            'jurisprudentie': stale_dates('src/lib/jurisprudentie.ts', r'slug: "(?P<id>[^"]+)"[\s\S]*?gecontroleerdOp: "(?P<d>\d{4}-\d{2}-\d{2})"'),
        })
        eclis = set((known or {}).get('eclis', []))
        celex = set((known or {}).get('celex', []))
        stbs = set((known or {}).get('stb', []))
        if rs:
            for h in rs['treffers']:
                h['al_bekend'] = h['ecli'] in eclis
        if eu:
            for e in eu['wijzigingshandelingen']:
                e['al_bekend'] = e['celex'] in celex
        if stb:
            for s in stb['treffers']:
                s['al_bekend'] = s['id'] in stbs
        for n, o in (('rechtspraak', rs), ('eurlex', eu), ('staatsblad', stb), ('bestaande_content', known), ('verouderd', stale)):
            dump(n, o)
        rs_new = [h for h in (rs or {}).get('treffers', []) if not h['al_bekend']]
        eu_new = [e for e in (eu or {}).get('wijzigingshandelingen', []) if e['recent'] and not e['al_bekend']]
        stb_new = [s for s in (stb or {}).get('treffers', []) if not s['al_bekend']]
        stale_items = sum(len(v.get('items', [])) for v in (stale or {}).values())
        signalen = len(rs_new) + len(eu_new) + len(stb_new) + stale_items
        run['tellingen'] = {'rechtspraak_totaal': (rs or {}).get('totaal_records'),
                            'rechtspraak_treffers': len((rs or {}).get('treffers', [])), 'rechtspraak_nieuw': len(rs_new),
                            'eurlex_nieuw': len(eu_new), 'staatsblad_nieuw': len(stb_new), 'verouderd': stale_items}

        L += ['## Rechtspraak (open data rechtspraak.nl)', '']
        if rs is None:
            L.append('Scan mislukt; zie fouten.')
        else:
            L.append(f"{rs['totaal_records']} gepubliceerde/gewijzigde uitspraken; {len(rs['treffers'])} met REZA-termen; "
                     f"**{len(rs_new)} nog niet in de bank of in een eerder rapport**.")
            L.append('De trefwoordfilter is breed (o.a. "website", "software"); de meeste treffers zijn na lezing niet relevant.')
            for h in rs_new[:80]:
                L.append(f"- [{h['ecli']}]({h['url']}) — {h['title'][len(h['ecli']) + 2:][:90]} · termen: {', '.join(h['terms'])}")
        L += ['', '## EU-wetgeving (wijzigingshandelingen EUR-Lex)', '']
        if eu is None:
            L.append('Scan mislukt; zie fouten.')
        elif not eu_new:
            L.append(f"Geen nieuwe wijzigingshandelingen van AI-verordening, AVG, Data Act of DSA (documentdatum vanaf {eu['recent_vanaf']}).")
        else:
            L += [f"- **{e['celex']}** ({e['datum']}) wijzigt {e['wijzigt']}: {e['url']}" for e in eu_new]
        L += ['', '## Staatsblad (officielebekendmakingen.nl)', '']
        if stb is None:
            L.append('Scan mislukt; zie fouten.')
        elif not stb_new:
            L.append('Geen nieuwe Staatsblad-publicaties met de trefwoorden in dit venster.')
        else:
            L += [f"- [{s['id']}]({s['url']}) — {s['titel'][:140]} (trefwoord: {s['trefwoord']})" for s in stb_new]
        L += ['', f'## Verouderde controledata (> {STALE_DAYS} dagen)', '']
        if stale is None:
            L.append('Controle mislukt; zie fouten.')
        else:
            for k, v in stale.items():
                if 'fout' in v:
                    L.append(f"- {k}: kon niet worden gelezen ({v['fout']})")
                else:
                    extra = (': ' + ', '.join(f"{i['id']} ({i['datum']})" for i in v['items'][:40])) if v['items'] else ''
                    L.append(f"- {k}: {len(v['items'])} van {v['gecontroleerd']} records ouder dan {STALE_DAYS} dagen{extra}")
        L += ['', 'De kennisbank staat in REZA-Legal-App en valt (nog) buiten deze scan.']
    else:
        bron_namen = ['pubmed']
        pm = step('pubmed', lambda: scan_pubmed(vs, ts))
        known = step('bestaande_content', lambda: {
            'refs': known_refs,
            'pmids': sorted({re.sub(r'\D', '', p) for p in repo_grep(r'pmid: "[0-9]+"|PMID:? ?[0-9]{6,9}', known_refs, ['src/data', 'docs/actualiteit'])}),
            'dois': sorted({d.lower().rstrip('.,);') for d in repo_grep(r'10\.[0-9]{4,9}/[^" )]+', known_refs, ['src/data', 'docs/actualiteit'])}),
        })
        pmids = set((known or {}).get('pmids', []))
        dois = set((known or {}).get('dois', []))
        if pm:
            for r in pm['records']:
                r['al_bekend'] = r['pmid'] in pmids or ((r['doi'] or '').lower() in dois)
        dump('pubmed', pm)
        dump('bestaande_content', known)
        pm_new = [r for r in (pm or {}).get('records', []) if not r['al_bekend']]
        signalen = len(pm_new)
        run['tellingen'] = {'pubmed_records': len((pm or {}).get('records', [])), 'pubmed_nieuw': len(pm_new)}
        L += ['## PubMed', '']
        if pm is None:
            L.append('Scan mislukt; zie fouten.')
        else:
            L.append(f"{len(pm['records'])} records (per pijler: {pm['per_pijler']}); **{len(pm_new)} nog niet in de bibliotheek "
                     'of in een eerder rapport**. Niets wordt toegevoegd om de bibliotheek groter te maken.')
            for r in pm_new[:120]:
                L.append(f"- [PMID {r['pmid']}]({r['url']}) {r['first_author']} {r['year']} — {r['title'][:110]} ({', '.join(r['pijlers'])})")

    status = [run['bronnen'][n]['status'] for n in bron_namen if n in run['bronnen']]
    if status and all(s == 'FAILED' for s in status):
        uitkomst = 'FAILED'
    elif any(v['status'] == 'FAILED' for v in run['bronnen'].values()):
        uitkomst = 'PARTIAL'
    elif signalen == 0:
        uitkomst = 'NOTHING_NEW'
    else:
        uitkomst = 'CANDIDATES'
    run.update({'einde': dt.datetime.now(dt.timezone.utc).isoformat(timespec='seconds'), 'uitkomst': uitkomst, 'signalen': signalen})
    json.dump(run, open(os.path.join(a.out, 'run.json'), 'w'), ensure_ascii=False, indent=1)

    naam = 'REZA Legal' if a.bank == 'legal' else 'REZA Health & Performance'
    kop = [f'# Actualiteitsscan {naam} — {today.isoformat()}', '',
           f'**Uitkomst:** {uitkomst} · **signalen:** {signalen}  ', f'**Scanvenster:** {vs} t/m {ts}', '',
           '> Automatische scan. Er is niets gepubliceerd. Elke inhoudelijke wijziging gaat via een concept-PR met verplichte review vóór merge.', '',
           '| Bron | Status | Details |', '| --- | --- | --- |']
    kop += [f"| {k} | {v['status']} | {v.get('fout', str(v.get('seconden')) + ' s')} |" for k, v in run['bronnen'].items()]
    L = kop + [''] + L
    if run['fouten']:
        L += ['', '## Fouten', '', '```'] + [f[-600:] for f in run['fouten']] + ['```']
    open(os.path.join(a.out, 'rapport.md'), 'w').write('\n'.join(L) + '\n')

    gh_out = os.environ.get('GITHUB_OUTPUT')
    if gh_out:
        with open(gh_out, 'a') as f:
            f.write(f'uitkomst={uitkomst}\nsignalen={signalen}\nvan={vs}\ntot={ts}\n')
    print(json.dumps({'uitkomst': uitkomst, 'signalen': signalen, 'venster': run['venster'], 'tellingen': run.get('tellingen')}, ensure_ascii=False))


if __name__ == '__main__':
    sys.exit(main())

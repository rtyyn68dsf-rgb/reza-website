import urllib.request, re, json

def fetch(url):
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (Audit)"})
    with urllib.request.urlopen(req, timeout=10) as resp:
        return resp.read().decode("utf-8")

base = "http://127.0.0.1:4567"

pages = {
    "study_nl": "/nl/onderzoeken/acsm-position-stand-krachttraining",
    "study_en": "/en/onderzoeken/acsm-position-stand-krachttraining",
    "onderzoeken_index": "/nl/onderzoeken",
    "home": "/nl",
}

for name, path in pages.items():
    try:
        html = fetch(f"{base}{path}")
        print(f"\n{'='*60}")
        print(f"PAGE: {name} ({path})")
        print(f"{'='*60}")

        # Extract ld+json
        pattern = r'<script[^>]*type="application/ld\+json"[^>]*>(.*?)</script>'
        matches = re.findall(pattern, html, re.DOTALL)
        print(f"ld+json blocks: {len(matches)}")

        for i, block in enumerate(matches):
            content = block.strip()
            try:
                data = json.loads(content)
                if isinstance(data, list):
                    print(f"  Block {i+1}: Array of {len(data)} schemas")
                    for j, item in enumerate(data):
                        st = item.get('@type', 'unknown')
                        print(f"    [{j}] @{st}")
                        if st == "ScholarlyArticle":
                            print(f"      headline: {item.get('headline','')[:70]}")
                            print(f"      authors: {len(item.get('author',[]))}")
                            print(f"      datePublished: {item.get('datePublished')}")
                            print(f"      inLanguage: {item.get('inLanguage')}")
                            print(f"      articleSection: {item.get('articleSection')}")
                            print(f"      identifier: {len(item.get('identifier',[]))}")
                            print(f"      url: {item.get('url','')[:70]}")
                        elif st == "BreadcrumbList":
                            for bi in item.get('itemListElement', []):
                                print(f"      pos {bi['position']}: {bi['name']} -> {bi.get('item', '(none)')}")
                        elif st == "Organization":
                            print(f"      name: {item.get('name')}")
                            print(f"      url: {item.get('url')}")
                            print(f"      logo: {item.get('logo')}")
                else:
                    st = data.get('@type', 'unknown')
                    print(f"  Block {i+1}: @{st}")
                    if st == "Organization":
                        print(f"    name: {data.get('name')}")
                        print(f"    url: {data.get('url')}")
                        print(f"    logo: {data.get('logo')}")
                    elif st == "BreadcrumbList":
                        for bi in data.get('itemListElement', []):
                            print(f"    pos {bi['position']}: {bi['name']} -> {bi.get('item', '(none)')}")
            except json.JSONDecodeError as e:
                print(f"  JSON ERROR: {e}")
                print(f"  Raw (first 200): {content[:200]}")

        # Check canonical
        canon = re.findall(r'<link rel="canonical" href="([^"]+)"', html)
        print(f"  Canonical: {canon[0] if canon else 'MISSING'}")

        # Check hreflang
        hl = re.findall(r'<link rel="alternate" hreflang="([^"]+)" href="([^"]+)"', html)
        print(f"  Hreflang: {hl}")

    except Exception as e:
        print(f"ERROR fetching {path}: {e}")

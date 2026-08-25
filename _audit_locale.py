import html, re, json, urllib.request

base = "http://127.0.0.1:4567"

def fetch(path):
    req = urllib.request.Request(f"{base}{path}", headers={"User-Agent": "Mozilla/5.0 (Audit)"})
    with urllib.request.urlopen(req, timeout=15) as resp:
        return resp.read().decode("utf-8")

for path in ["/nl", "/en"]:
    html_text = fetch(path)
    pattern = r'<script[^>]*type="application/ld\+json"[^>]*>(.*?)</script>'
    matches = re.findall(pattern, html_text, re.DOTALL)

    lang = "NL" if "nl" in path else "EN"
    print(f"\n{'='*50}")
    print(f"LANG: {lang} ({path})")

    for i, raw in enumerate(matches):
        decoded = html.unescape(raw.strip())
        try:
            data = json.loads(decoded)
            if data.get("@type") == "BreadcrumbList":
                items = data.get("itemListElement", [])
                print(f"  Breadcrumb block {i+1}:")
                for bi in items:
                    print(f"    [{bi['position']}] {bi['name']} -> {bi.get('item', '(geen)')}")
            elif data.get("@type") == "Organization":
                print(f"  Organization block {i+1}: {data.get('name')}")
        except:
            pass

    # Check canonical
    canon = re.findall(r'<link rel="canonical" href="([^"]+)"', html_text)
    print(f"  Canonical: {canon[0] if canon else 'MISSING'}")

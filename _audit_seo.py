import re, json, sys

filepath = sys.argv[1]
with open(filepath, "r", encoding="utf-8") as f:
    html = f.read()

# Extract all ld+json blocks
pattern = r'<script[^>]*type="application/ld\+json"[^>]*>(.*?)</script>'
matches = re.findall(pattern, html, re.DOTALL)

print(f"File: {filepath}")
print(f"ld+json blocks found: {len(matches)}")

for i, block in enumerate(matches):
    content = block.strip()
    try:
        data = json.loads(content)
        print(f"\n--- Block {i+1} ---")
        if isinstance(data, list):
            print(f"Type: JSON Array, length: {len(data)}")
            for j, item in enumerate(data):
                schema_type = item.get("@type", "unknown")
                print(f"  [{j}] @{schema_type}: keys = {list(item.keys())[:10]}")
                # Print key details
                if schema_type == "ScholarlyArticle":
                    print(f"      headline: {item.get('headline', 'MISSING')[:80]}")
                    print(f"      datePublished: {item.get('datePublished', 'MISSING')}")
                    print(f"      author count: {len(item.get('author', []))}")
                    print(f"      identifier count: {len(item.get('identifier', []))}")
                    print(f"      inLanguage: {item.get('inLanguage', 'MISSING')}")
                    print(f"      articleSection: {item.get('articleSection', 'MISSING')}")
                elif schema_type == "BreadcrumbList":
                    items = item.get("itemListElement", [])
                    for bi in items:
                        print(f"      breadcrumb pos {bi.get('position')}: {bi.get('name', 'MISSING')} (url={bi.get('item', 'N/A')[:60]})")
                elif schema_type == "Organization":
                    print(f"      name: {item.get('name', 'MISSING')}")
                    print(f"      url: {item.get('url', 'MISSING')}")
                    print(f"      logo: {item.get('logo', 'MISSING')}")
        else:
            schema_type = data.get("@type", "unknown")
            print(f"Type: JSON Object @{schema_type}: keys = {list(data.keys())[:10]}")
    except json.JSONDecodeError as e:
        print(f"  JSON PARSE ERROR: {e}")
        print(f"  Raw (first 300 chars): {content[:300]}")

# Check canonical
canon = re.findall(r'<link rel="canonical" href="([^"]+)"', html)
print(f"\nCanonical tags: {len(canon)}")
for c in canon:
    print(f"  {c}")

# Check hreflang
hreflang = re.findall(r'<link rel="alternate" hrefLang="([^"]+)" href="([^"]+)"', html)
print(f"\nHreflang tags: {len(hreflang)}")
for hl, hurl in hreflang:
    print(f"  {hl} -> {hurl}")

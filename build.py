from pathlib import Path
import base64
import hashlib
import json
import re
import subprocess
import sys
from xml.etree import ElementTree
from zeitarchiv import protocol_basis
from pruefbogen import verify_register

root = Path(__file__).parent


def read(name):
    return (root / name).read_text(encoding="utf-8")


def verify_materia():
    manifest = json.loads(read("materia/manifest.json"))
    for file, expected in manifest["sha256"].items():
        contents = (root / "materia" / file).read_bytes()
        if hashlib.sha256(contents).hexdigest() != expected:
            sys.exit(f"Materia · {file} weicht vom Manifest ab")


def verify_matrix():
    rows = re.findall(r"^\| ([A-Z]\d\d) \| (.*)$", read("docs/Quellenmatrix.md"), re.M)
    if not rows or len({key for key, _ in rows}) != len(rows):
        sys.exit("Quellenmatrix fehlt oder enthält doppelte Regel-IDs")
    tests = set(re.findall(r"check\('(T-[A-Z]+)'", read("test-quellen.js")))
    covered = set()
    for key, row in rows:
        refs = set(re.findall(r"\bT-[A-Z]+\b", row))
        if not refs or not refs <= tests:
            sys.exit(f"Quellenmatrix · {key} hat fehlende oder unbekannte Testverweise")
        covered.update(refs)
    if tests != covered:
        sys.exit(f"Quellenmatrix · Tests ohne Zuordnung {sorted(tests - covered)}")
    print(f"Quellenmatrix · {len(rows)} Regel-IDs und {len(tests)} Testgruppen verknüpft", flush=True)


def environment_example():
    """Nur die verifizierte Beispielportion gelangt in den Atlas."""
    source = """
const data=require('./materia/agribalyse.json'), mapping=require('./materia/zuordnung-fr.json');
const domains=require('./materia/manifest.json').domains;
const foods=[...mapping.links,...mapping.withoutModel].map(row=>({id:row.food,code:row.bls,n:row.identity,unit:row.unit||'g'}));
const fr=require('./materia/agribalyse.js')(data,mapping,foods);
const grams=150, id=38205;
if (fr.get(id).agb!=='20047_1'||fr.get(id).bls!=='G561100'||fr.current!==domains.environment.active)
  throw new Error('Tomatenbeispiel oder Bezug hat sich geändert');
const {older,newer}=fr.compare(id,grams,'carbon');
process.stdout.write(JSON.stringify({
  versions:Object.fromEntries(Object.entries(domains).map(([k,v])=>[k,v.version])),
  grams, total:newer.total, previous:older.total, farming:newer.shares[0]
}));
"""
    return subprocess.check_output(["node", "-e", source], cwd=root, encoding="utf-8")


verify_materia()
template = read("vorlage.html")
html = re.sub(r"@@([a-z0-9._/-]+)@@", lambda m: read(m[1]), template)
# Identität der tatsächlich eingebetteten Dateien, unabhängig vom Stand des Vergleichskatalogs.
materia = json.loads(read("materia/manifest.json"))
html = html.replace("%%umweltprobe%%", environment_example())
basis = protocol_basis(materia)
archive = json.loads(read("zeitarchiv.json"))
# Falls nur der Vergleichskatalog wechselt, bleiben die persönlichen Berechnungen kompatibel.
for version, record in archive["hashed"].items():
    previous = {**record["basis"], "catalog": basis["catalog"]}
    # 0.38.0 liest nur die Eingaben neu ein. Die alte Projektion wird nicht als aktuelle ausgegeben.
    reviewed = (previous == {**basis, "rules": "2026-12-23-prototyp-r6",
                "ruleFile": "dffe7221535227acebc9560a2cbeac02b00ba4c8e6aa042233854c5f8c259ccf",
                "projection": "40baa095df9d46d8f1b5f2735a586373221fad72ba78886f8c18083358685965"}
                and basis["rules"] == "2026-12-28-prototyp-r7"
                and basis["ruleFile"] == "5934c2c43c36fd42a9a6642cd2b198a0502c53493b0b588459d7dbbd5688bdaa"
                and basis["projection"] == "1b77f08f4c2b0a2f1fa4b29216798e0cba310ec21bfc6aeb4d8cb781edd796e9")
    if previous != basis and not reviewed:
        sys.exit(f"Geänderte Berechnung · Übernahme aus {version} prüfen")
if any(row["foods"] != basis["data"] for row in archive["history"]):
    sys.exit("BLS-Wechsel · Zeitvergleich und Zuordnungen vor der Veröffentlichung prüfen")
html = html.replace("%%zeitarchiv%%", json.dumps(archive)).replace("%%zeitstand%%", json.dumps(basis))
# Bilder bleiben auch in der Offline-Datei verfügbar. Kein Abruf bei Foodie.
for asset, mime in [("atlas.svg", "svg+xml"), ("engert.svg", "svg+xml"), ("materia.webp", "webp"), ("materia.svg", "svg+xml"), ("foodie.svg", "svg+xml"), ("mako.svg", "svg+xml")]:
    raw = (root / "marken" / asset).read_bytes()
    if asset.endswith(".svg"):
        if ElementTree.fromstring(raw).tag != "{http://www.w3.org/2000/svg}svg":
            sys.exit(f"Ungültiges SVG für {asset}")
    elif raw[:4] != b"RIFF" or raw[8:12] != b"WEBP":
        sys.exit(f"Ungültiges WebP für {asset}")
    data = base64.b64encode(raw).decode("ascii")
    html = html.replace("%%" + asset + "%%", f"data:image/{mime};base64,{data}")
script = html.split("<script>", 1)[1].split("</script>", 1)[0]
# Der Teil vor den DOM-Ereignissen läuft auch unter Node.js.
core = script.split("document.addEventListener(", 1)[0]

if "--test" in sys.argv:
    verify_matrix()
    verify_register()
    subprocess.run(["node", str(root / "materia/test.cjs")], check=True)
    subprocess.run(["node", "--check"], input=script, encoding="utf-8", check=True)
    tests = "\n".join([core, read("tests.js"), read("test-praeparate.js"), read("test-quellen.js"), "})();"])
    subprocess.run(["node"], input=tests, encoding="utf-8", check=True)

(root / "index.html").write_text(html, encoding="utf-8")
if "--quellen" in sys.argv:
    export = core + read("quellenliste.js") + "\n})();"
    result = subprocess.run(["node"], input=export, encoding="utf-8", stdout=subprocess.PIPE, check=True)
    (root / "docs").mkdir(exist_ok=True)
    (root / "docs/quellen.json").write_text(result.stdout + "\n", encoding="utf-8")


SITE = "https://naehrstoffatlas.engert.me/"


def web_page(files):
    # Die Einzeldatei bleibt unverändert nutzbar. Öffentlich ist der Einstieg
    # schon vor der großen Lebensmitteltabelle lesbar (auch ohne JavaScript).
    intro = subprocess.run(["node"], input=core + "\nprocess.stdout.write(start())\n})();",
                           encoding="utf-8", stdout=subprocess.PIPE, check=True).stdout
    intro = intro.split('<div class="welcomeActions">', 1)[0]
    assert "<h1>" in intro and 'class="primer"' in intro and intro.rstrip().endswith("</section>")
    intro += ('<p class="small">Für die interaktiven Vergleiche müssen JavaScript und die '
              'Lebensmitteldaten geladen sein. <a href="./">Erneut laden</a></p></div>')
    page = html.replace('<main id="page" tabindex="-1"></main>',
                        '<main id="page" tabindex="-1">' + intro + '</main>')
    raw = read("materia/bls.js")
    assert raw.startswith("const BLS=") and raw.strip().endswith(";") and raw in page
    payload = raw.strip()[len("const BLS="):-1]
    # Das JSON zeichengetreu transportieren. Keine neuen Rundungen oder
    # geänderte Reihenfolge der Werte. Jede Ressource bleibt unter 2 MB.
    parts, tags = [], []
    for pos in range(0, len(payload), 1_300_000):
        part = payload[pos:pos+1_300_000]
        literal = json.dumps(part, ensure_ascii=False)
        parts.append(json.loads(literal))
        code = f"atlasData.push({literal});\n".encode()
        assert len(code) < 2_000_000
        digest = hashlib.sha256(code)
        name = f"bls-{digest.hexdigest()[:20]}.js"
        integrity = base64.b64encode(digest.digest()).decode("ascii")
        files[name] = (code, "text/javascript; charset=utf-8")
        tags.append(f'<script src="./{name}" integrity="sha256-{integrity}"></script>')
    assert "".join(parts) == payload
    page = page.replace(raw, "const BLS=JSON.parse(atlasData.join(''));\natlasData.length=0;\n")
    scripts = "<script>const atlasData=[];</script>" + "".join(tags)
    page = page.replace("script-src 'unsafe-inline'", "script-src 'self' 'unsafe-inline'")
    page = page.replace("<script>(()=>", scripts + "<script>(()=>", 1)
    assert page.count('integrity="sha256-') == len(parts) and len(page.encode()) < 2_000_000
    assert page.count(f'<link rel="canonical" href="{SITE}">') == 1
    assert "noindex" not in page.lower() and "nofollow" not in page.split("</head>")[0].lower()
    assert intro in page and page.index("<h1>") < page.index("<script>")
    return page.encode()


def build_pwa():
    # Nur diese öffentlichen Dateien ins Pages-Paket schreiben.
    dist = root / "dist"
    icons = {"192.png": 192, "512.png": 512, "maskable.png": 512, "apple.png": 180}
    manifest = json.loads(read("pwa/manifest.webmanifest"))
    assert manifest["id"] == manifest["scope"] == manifest["start_url"] == "./"
    assert set(i["src"] for i in manifest["icons"]) == {"./icons/" + f for f in icons if f != "apple.png"}
    files = {"manifest.webmanifest": (read("pwa/manifest.webmanifest").encode(), "application/manifest+json")}
    files["index.html"] = (web_page(files), "text/html; charset=utf-8")
    for name, size in icons.items():
        data = (root / "pwa/icons" / name).read_bytes()
        assert data[:8] == b"\x89PNG\r\n\x1a\n" and data[16:24] == size.to_bytes(4, "big") * 2
        files["icons/" + name] = (data, "image/png")
    assets = {"./" if name == "index.html" else name: [hashlib.sha256(data).hexdigest(), mime]
              for name, (data, mime) in files.items()}
    worker = read("pwa/worker.js").replace("@@ASSETS@@", json.dumps(assets, indent=2))
    release = hashlib.sha256(worker.encode()).hexdigest()[:20]
    worker = worker.replace("@@RELEASE@@", json.dumps(release))
    (dist / "icons").mkdir(exist_ok=True, parents=True)
    for old in dist.glob("bls-*.js"):
        if re.fullmatch(r"bls-[0-9a-f]{20}\.js", old.name) and old.name not in files:
            old.unlink()
    for name, (data, _) in files.items():
        (dist / name).write_bytes(data)
    if "--test" in sys.argv:
        subprocess.run(["node", "--check"], input=worker, encoding="utf-8", check=True)
        subprocess.run(["node", str(root / "test-pwa.cjs")], input=worker, encoding="utf-8", check=True)
    (dist / "robots.txt").write_text(f"User-agent: *\nAllow: /\nSitemap: {SITE}sitemap.xml\n", encoding="utf-8")
    sitemap = ElementTree.Element("urlset", xmlns="http://www.sitemaps.org/schemas/sitemap/0.9")
    ElementTree.SubElement(ElementTree.SubElement(sitemap, "url"), "loc").text = SITE
    ElementTree.ElementTree(sitemap).write(dist / "sitemap.xml", encoding="utf-8", xml_declaration=True)
    (dist / "sw.js").write_bytes(worker.encode())
    print(f"Web-App · {release} · {len(files)} geprüfte Dateien und Service Worker", flush=True)


build_pwa()

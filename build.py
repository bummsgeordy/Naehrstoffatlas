from pathlib import Path
import base64
import hashlib
import json
import re
import subprocess
import sys
from xml.etree import ElementTree
from zeitarchiv import protocol_basis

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


template = read("vorlage.html")
html = re.sub(r"@@([a-z0-9._/-]+)@@", lambda m: read(m[1]), template)
# Identität der tatsächlich eingebetteten Dateien, unabhängig vom Stand des Vergleichskatalogs.
materia = json.loads(read("materia/manifest.json"))
basis = protocol_basis(materia)
archive = json.loads(read("zeitarchiv.json"))
# Falls nur der Vergleichskatalog wechselt, bleiben die persönlichen Berechnungen kompatibel.
for version, record in archive["hashed"].items():
    if {**record["basis"], "catalog": basis["catalog"]} != basis:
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
    verify_materia()
    verify_matrix()
    subprocess.run(["node", str(root / "materia/test.cjs")], check=True)
    subprocess.run(["node", "--check"], input=script, encoding="utf-8", check=True)
    tests = "\n".join([core, read("tests.js"), read("test-quellen.js"), "})();"])
    subprocess.run(["node"], input=tests, encoding="utf-8", check=True)

(root / "index.html").write_text(html, encoding="utf-8")
if "--quellen" in sys.argv:
    export = core + read("quellenliste.js") + "\n})();"
    result = subprocess.run(["node"], input=export, encoding="utf-8", stdout=subprocess.PIPE, check=True)
    (root / "docs").mkdir(exist_ok=True)
    (root / "docs/quellen.json").write_text(result.stdout + "\n", encoding="utf-8")


def build_pwa():
    # Nur diese öffentlichen Dateien ins Pages-Paket schreiben.
    dist = root / "dist"
    icons = {"192.png": 192, "512.png": 512, "maskable.png": 512, "apple.png": 180}
    manifest = json.loads(read("pwa/manifest.webmanifest"))
    assert manifest["id"] == manifest["scope"] == manifest["start_url"] == "./"
    assert set(i["src"] for i in manifest["icons"]) == {"./icons/" + f for f in icons if f != "apple.png"}
    files = {"index.html": (html.encode(), "text/html; charset=utf-8"),
             "manifest.webmanifest": (read("pwa/manifest.webmanifest").encode(), "application/manifest+json")}
    for name, size in icons.items():
        data = (root / "pwa/icons" / name).read_bytes()
        assert data[:8] == b"\x89PNG\r\n\x1a\n" and data[16:24] == size.to_bytes(4, "big") * 2
        files["icons/" + name] = (data, "image/png")
    assets = {"./" if name == "index.html" else name: [hashlib.sha256(data).hexdigest(), mime]
              for name, (data, mime) in files.items()}
    worker = read("pwa/worker.js").replace("@@ASSETS@@", json.dumps(assets, indent=2))
    release = hashlib.sha256(worker.encode()).hexdigest()[:20]
    worker = worker.replace("@@RELEASE@@", json.dumps(release))
    if "--test" in sys.argv:
        subprocess.run(["node", "--check"], input=worker, encoding="utf-8", check=True)
        subprocess.run(["node", str(root / "test-pwa.cjs")], input=worker, encoding="utf-8", check=True)
    (dist / "icons").mkdir(exist_ok=True, parents=True)
    for name, (data, _) in files.items():
        (dist / name).write_bytes(data)
    (dist / "sw.js").write_bytes(worker.encode())
    print(f"Web-App · {release} · {len(files)} geprüfte Dateien und Service Worker", flush=True)


build_pwa()

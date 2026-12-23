from pathlib import Path
import hashlib
import json
import re
import subprocess
import sys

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

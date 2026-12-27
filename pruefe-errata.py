"""Einmalige Gegenprobe für das offizielle Originaldokument auf dem eigenen Gerät.

Lokales PDF von https://blsdb.de/bls → Errata mit pypdfium2 lesen.
Die App benötigt weder das PDF noch das Python-Paket. Kein Netzwerkzugriff.
"""
import argparse
from contextlib import closing
import hashlib
import json
from pathlib import Path
import re
import subprocess

ROOT = Path(__file__).resolve().parent


def read_lists(file):
    import pypdfium2 as pdf
    with pdf.PdfDocument(file) as document:
        if len(document) != 38:
            raise ValueError("Seiten neu überprüfen")
        groups = {}
        for page_no in range(14, 37):
            with closing(document[page_no]) as page:
                with closing(page.get_textpage()) as text:
                    for line in text.get_text_range().splitlines():
                        item = line.strip()
                        heading = re.match(r"^(7\.[1-7])\s", item)
                        if heading:
                            section = heading[1]
                            groups[section] = []
                        if item.startswith("•"):
                            groups[section].append(item.split()[1])
    return groups


def projected_lists():
    script = """
    const read=n=>require('node:fs').readFileSync('materia/'+n+'.js','utf8')
    eval(read('bls')+'\\n'+read('lebensmittel')+'\\n'+`
      const db=BLSIndex(BLS)
      const group=(key,filter)=>BLS.rows.map(row=>row[0]).filter(c=>filter(db.component(c,key)))
      console.log(JSON.stringify({...BLSStand.groups,
        '7.4':group('ENERCC',v=>v.revision?.chapter==='3.5'),
        '7.5':group('ZN',v=>v.revision?.flag==='-')}))
    `)
    """
    return json.loads(subprocess.check_output(["node", "-e", script], cwd=ROOT))


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("pdf", type=Path)
    source = parser.parse_args().pdf
    manifest = json.loads((ROOT / "materia/manifest.json").read_text(encoding="utf-8"))
    if hashlib.sha256(source.read_bytes()).hexdigest() != manifest["corrections"]["sha256"]:
        raise ValueError("Andere Ausgabe des Erratums. Fundstellen neu prüfen.")
    groups, expected = read_lists(source), projected_lists()
    if groups.keys() != expected.keys():
        raise ValueError("Abschnitte neu zuordnen")
    for section, codes in groups.items():
        matches = expected[section]
        if sorted(codes) != sorted(matches) or len(set(codes)) != len(codes):
            raise ValueError(f"{section} · Abweichung oder Doppelung {set(matches) ^ set(codes)}")
        print(f"Anhang {section} · {len(codes)} Codes bestätigt")


if __name__ == "__main__":
    main()

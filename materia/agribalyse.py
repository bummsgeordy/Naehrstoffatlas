"""Reproduzierbarer Offline-Auszug aus den vier originalen ADEME-Ergebnisdateien.
Aufruf: python3 agribalyse.py ORDNER [--write]. Der Dateiname ist unerheblich,
die CSV-Dateien werden über SHA-256 erkannt. Neue Ausgaben erfordern eine Prüfung.
"""
import csv
import hashlib
import io
import json
from pathlib import Path
import math
import re
import argparse

ROOT = Path(__file__).parent
FILES = {
    '3.2': ('31', '2024',
            '0c85fdf1a257e27e7ea771789a2b973b8c2fe946aa2bc43a1fcc906c2f565cc4',
            'd8395d470ef6230706db93c26770b3a701081ced66c245797fae8097e541fd93'),
    '4.0': ('4', 'Dezember 2026',
            '3f0fcd5da97edfe2cce465670d305d3eb6571015368ecca52ad2cbee04dd684c',
            '029e355ddf6e18a347eb0b17cb3ca98459e312ea46414711c9922297e1a883c7'),
}
KEYS = {
    'carbon': 'Changement climatique',
    'water': 'Épuisement des ressources eau',
    'mj': 'Épuisement des ressources énergétiques',
    'eut': 'Eutrophisation eaux douces',
    'land': 'Utilisation du sol',
    'acid': 'Acidification terrestre et eaux douces',
    'marine': 'Eutrophisation marine',
    'soil': 'Eutrophisation terrestre',
    'mineral': 'Épuisement des ressources minéraux',
    'dust': 'Particules fines',
    'smog': "Formation photochimique d'ozone",
    'ozone': "Appauvrissement de la couche d'ozone",
    'radiation': 'Rayonnements ionisants',
    'eco': "Écotoxicité pour écosystèmes aquatiques d'eau douce",
    'cancer': 'Effets toxicologiques sur la santé humaine : substances cancérogènes',
    'other': 'Effets toxicologiques sur la santé humaine : substances non-cancérogènes',
}
STEPS = ['Agriculture', 'Transformation', 'Emballage', 'Transport',
         'Supermarché et distribution', 'Consommation']


def normalized(s):
    # Geschützte bzw. doppelte Leerzeichen in einzelnen Spaltenköpfen.
    return ' '.join(s.split())


def original(raw, digest):
    if hashlib.sha256(raw).hexdigest() != digest:
        raise ValueError('Ungeprüfte Originaldatei')
    reader = csv.reader(io.StringIO(raw.decode('utf-8-sig'), newline=''))
    columns = [normalized(c) for c in next(reader)]
    if len(set(columns)) != len(columns):
        raise ValueError('Doppelte Spalte nach Normalisierung')
    rows = {}
    for fields in reader:
        if not any(fields):
            continue
        if len(fields) != len(columns):
            raise ValueError('Unvollständige Zeile')
        row = dict(zip(columns, fields))
        code = row['Code AGB']
        if not code or code in rows:
            raise ValueError('Fehlender oder doppelter Modellcode ' + code)
        rows[code] = row
    return rows


def number(value):
    v = float(value)
    if not math.isfinite(v):
        raise ValueError('Ungültiger Messwert')
    return v


def extract(folder):
    wanted = json.loads((ROOT / 'zuordnung-fr.json').read_text(encoding='utf-8'))
    # Ausschließlich CSV-Dateien lesen. Die Identität hängt nicht vom Dateinamen ab.
    files = [f for f in folder.iterdir() if f.suffix.lower() == '.csv' and f.is_file() and f.stat().st_size < 40_000_000]
    by_hash = {hashlib.sha256(f.read_bytes()).hexdigest(): f for f in files}
    data = dict(source='ADEME · AGRIBALYSE®', license='Licence Ouverte 2.0',
                terms='https://doc.agribalyse.fr/documentation/utiliser-agribalyse/precautions-et-conditions-dusage',
                basisGrams=1000, phases=STEPS, fields=KEYS, releases={})
    for edition, (slug, date, one, two) in FILES.items():
        if one not in by_hash or two not in by_hash:
            raise ValueError(f'Originaldateien für {edition} fehlen oder wurden geändert')
        totals, parts = [original(by_hash[h].read_bytes(), h) for h in (one, two)]
        base = f'https://data.ademe.fr/data-fair/api/v1/datasets/agribalyse-{slug}-'
        models = {}
        for item in wanted['links'] + wanted['examples']:
            code = item['agb']
            a, b = totals[code], parts[code]
            name = a['Nom du Produit en Français']
            if (a['Code CIQUAL'] != item['ciqual'] or a['Code CIQUAL'] != b['Code CIQUAL']
                    or name != b['Nom du Produit en Français']):
                raise ValueError(f'Andere Zuordnung für {code}')
            if code in models:
                continue
            impacts = {}
            for key, title in KEYS.items():
                values = [number(a[title])] + [number(b[title + ' - ' + phase]) for phase in STEPS]
                # Auch negative Modellbeiträge bleiben unverändert erhalten.
                impacts[key] = values
            models[code] = dict(label=name, ciqual=a['Code CIQUAL'], dqr=number(a['DQR']),
                                prep=a['Préparation'].strip(), delivery=a['Livraison'].strip(),
                                impacts=impacts)
        data['releases'][edition] = dict(date=date, totals=base+'synthese/raw',
             details=base+'detail-par-etape/raw', totalsSha256=one, detailsSha256=two, models=models)
        print(f'{edition} · {len(totals)} Gesamtzeilen, {len(parts)} Phasenzeilen, {len(models)} Modelle im Auszug')
    return data


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('folder', type=Path)
    parser.add_argument('--write', action='store_true')
    args = parser.parse_args()
    result = extract(args.folder)
    # Eine Zeile pro Modell hält Änderungen in Git lesbar.
    text = json.dumps(result, ensure_ascii=False, separators=(',', ':'))
    text = re.sub(r'("(?:[0-9_]+)":\{"label":)', r'\n\1', text) + '\n'
    target = ROOT / 'agribalyse.json'
    if args.write:
        target.write_text(text, encoding='utf-8')
    if target.read_bytes() != text.encode('utf-8'):
        raise SystemExit('Abweichender Auszug')

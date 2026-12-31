"""Prüfnachweise aus der Quellenmatrix. Keine Freigabe und kein Abruf beim Benutzen."""
from pathlib import Path
import re
import sys

ROOT = Path(__file__).resolve().parent
DOCS = ROOT / 'docs'
OUTPUT = DOCS / 'Regelregister-040.md'
# Die von mehreren Zeilen gemeinsam genutzten Stellen der Matrix ausdrücklich auflösen.
BASIS = {
    'P01-04 P06': '[DGE/ÖGE, Tabelle und Fußnoten a, b, d](https://www.dge.de/wissenschaft/referenzwerte/protein/)',
    'P05': '[EFSA, Abstract](https://doi.org/10.2903/j.efsa.2012.2557)',
    'P07-10 F04-05': '[DNSG/EASD, Protein bzw. Kohlenhydrate](https://doi.org/10.1007/s00125-023-05894-8)',
    'P12 S08': '[KDIGO 2024](https://kdigo.org/wp-content/uploads/2024/03/KDIGO-2024-CKD-Guideline.pdf)',
    'F01-02': '[DGE/ÖGE, Tabelle](https://www.dge.de/wissenschaft/referenzwerte/ballaststoffe/)',
    'F03': '[EFSA, Abschnitt Dietary fibre](https://doi.org/10.2903/j.efsa.2010.1462)',
    'F06 S05': '[ADA, Tabelle 5.1, historische Fassung 2026](https://doi.org/10.2337/dc26-S005)',
    'F07 S06': '[ADA, Tabelle 5.1, Ausgabe 2027](https://doi.org/10.2337/dc27-S005)',
    'F09 G01-08': '[DDG, Praxisempfehlung 2026](https://doi.org/10.1055/a-2874-4254)',
    'S01': '[DGE, Frage 5](https://www.dge.de/gesunde-ernaehrung/faq/speisesalz)',
    'S03': '[WHO 2012, Empfehlungen](https://www.ncbi.nlm.nih.gov/books/NBK133292/)',
    'D02': '[DGE/ÖGE, Tabelle Vitamin D](https://www.dge.de/wissenschaft/referenzwerte/vitamin-d/)',
    'E01-18': '[DGE/ÖGE, Tabelle Eisen und Fußnoten](https://www.dge.de/wissenschaft/referenzwerte/eisen/)',
}
# Geltungsbereich der Aussage, auch wenn sie bewusst nicht im persönlichen Rechner steht.
SCOPE = {
    'P01-05': 'Gesunde Erwachsene je Alterszeile · Protein in g/kg pro Tag, Normalgewicht',
    'P06 P19-20': 'Erwachsene · kg, Größe in m, BMI in kg/m² und Modellgewicht in kg. Schutzregeln gehen vor.',
    'P07-10': 'Diabetes und Nierensituation laut Originalstelle · Eiweiß in Prozent der Energie',
    'P11-13': 'Nierenkrankheit oder Gebrechlichkeit · Protein in g/kg, nur ärztliche Einordnung',
    'P14': 'Erwachsene · Aktivität und kcal pro Tag. Netto-Sport nur bei getrennter Angabe',
    'P15 M44': 'Gesunde Erwachsene, Sport und Krafttraining · g Eiweiß je kg und Tag. Ab 65 kein Sportziel',
    'P16-17 G08': 'Nach Magenoperation oder unter Inkretinen · g Eiweiß/Tag bzw. je kg der genannten Bezugsmasse. Kein persönliches Ziel',
    'P18 R03 L14': 'US-Planung für Gesunde · g Protein/kg und Tag, weitere Stoffe je Originalstelle',
    'F01-03': 'Erwachsene · g Ballaststoffe/Tag oder Dichte bezogen auf Energie',
    'F04-09': 'Diabetes · g Ballaststoffe/Tag oder Dichte je Energieeinheit',
    'G01-07 L19': 'Diabetes · Beratung nach Thema, keine automatische Behandlungs- oder Medikamentendosis',
    'S01-04 S07 M10': 'Erwachsene · g Salz oder mg bzw. g Natrium/Tag, keine Addition beider Zeilen',
    'S05-06 S08': 'Diabetes oder Nierenkrankheit · Natrium in mg bzw. g/Tag, Salz umgerechnet',
    'D01-05': 'Gesunde Erwachsene · Vitamin D in µg pro Tag. Internationale Einheiten nur für D₂/D₃',
    'D06-15': 'Je Risikogruppe · Vitamin D in µg bzw. I.E., kein automatischer Therapiebedarf',
    'E01-21': 'Eisen in mg pro Tag · Geschlecht, Alter und Lebensphase laut Fundstelle',
    'R01-02 U07 H04': 'Quellenvergleich mit jeweiliger Bevölkerungsgruppe und Originaleinheit. Gruppenwerte getrennt vom Profil',
    'R04 C01-08': 'Vitamin B12 in µg/Tag bzw. je Portion oder 100 g/ml, Kennzeichnung und Bedarf getrennt',
    'R05': 'Fluorid in mg/Tag · Quellen der Gesamtzufuhr berücksichtigen',
    'W01-02 W05-06 H11': 'Evidenz, Sicherheit und Darstellung · keine zusätzliche Dosis. Originalgrade getrennt von interner Bewertung',
    'W03 W07': 'Aminosäuren · mg/kg und Tag bzw. g isolierte Zusätze, keine Diabetesprognose',
    'W04': 'Abgrenzung von Labordiagnostik · keine Messwerte verarbeitet',
    'U01-03': 'Erwachsene · Vitamine in mg oder µg/Tag in der jeweils genannten Form',
    'U04-05': 'Erwachsene · Mineralstoffe in mg bzw. µg/Tag laut Tabellenzeile',
    'U06': 'Erwachsene · Wasser in l, Fettsäuren in mg bzw. Energieprozent',
    'U08-09 M03 M07-08 M34-35': 'Erwachsene · essbarer Anteil je 100 g, Portion oder Tag. Modell und Verzehrsdaten getrennt',
    'L01-03 K01-05 N07': 'Erwachsene, bei Kinderwunsch oder Schwangerschaft eigene Regeln · µg Folatäquivalente und µg Folsäure getrennt',
    'L04-05 L11': 'Erwachsene · Riboflavin in mg pro Tag',
    'L06-09 H10': 'Erwachsene · Sicherheit je erfasster Form in mg bzw. µg/Tag. Keine Einnahmezielwerte',
    'L10 L12-13 L15-18 M12 M41-43 H05 H07-09 N01': 'Technische Regel für Eingabe und Anzeige · keine eigenständige medizinische Dosierung',
    'J01-10': 'Erwachsene · Jod in µg/Tag, Salz in g. Schwangerschaft, Stillzeit und Schilddrüsenerkrankung getrennt',
    'Z01-06': 'Erwachsene · Zink in mg/Tag, gegebenenfalls je Phytatstufe',
    'H01-03': 'Erwachsene · Selen in µg/Tag, fehlende Lebensmitteldaten bleiben offen',
    'M01-02 M04 N02': 'Erwachsene · Calcium und Magnesium in mg/Tag, Magnesiumgrenze nur für bezeichnete Verbindungen und Quellen',
    'M05-06 M09': 'Erwachsene · Kalium und Phosphor in mg/Tag bzw. Portion. Keine Nierendiät ableiten',
    'M11 M13': 'Erwachsene · Gesamtwasser bzw. Getränke in l oder ml/Tag, Erkrankungen individuell',
    'M14': 'Hinweistexte zu Nährstoffen und Risikogruppen, keine Diagnose',
    'M15-19': 'Erwachsene · Mineralstoffe in mg oder µg/Tag je Zeile, geschätzte Zufuhr getrennt von Bedarf',
    'M20-27': 'Erwachsene · Makronährstoffe in g, kcal oder Energieprozent. Zucker- und Fettsäuregruppen getrennt',
    'M28-29': 'Typ-2-Diabetes bzw. Schwangerschaftsdiabetes · g und Energieanteile, keine Behandlungsziele im Rechner',
    'M30-33 N08': 'Erwachsene · EPA und DHA in mg je Tag oder Portion, ALA als Energieanteil. Präparat und Gesamtzufuhr getrennt',
    'M36': 'Schwangerschaft und Stillzeit · Profil, Trimester und Stillumfang, Einheiten je Stoff',
    'M37-40': 'Ungewollter Gewichtsverlust, Nahrungsmangel, Darm oder Operation · Schutzregel, keine Dosierung',
    'V01': 'Erwachsene · Vitamin C in mg/Tag',
    'V02': 'Thiamin · mg/Tag bzw. mg je Megajoule',
    'V03 N03': 'Erwachsene · Vitamin B6 in mg pro Tag aus allen Quellen',
    'V04 N05': 'Niacin · mg Äquivalente zur Zufuhr, mg freie Säure bzw. Amid zur Sicherheit. Keine Grenzübertragung auf Schwangerschaft und Stillzeit',
    'V05': 'Erwachsene · Pantothensäure in mg/Tag',
    'V06': 'Biotin in µg/Tag · Laborinterferenz bei Ergänzung beachten',
    'V07 N06': 'Vitamin A in µg RE oder RAE, für die Obergrenze nur vorgeformtes Vitamin A',
    'V08': 'Erwachsene · Vitamin E in mg α-Tocopherol/Tag, Wechselwirkungen beachten',
    'V09': 'Erwachsene · µg Vitamin K und K1/Tag, Gerinnungshemmer getrennt',
    'V10': 'Erwachsene · mg Cholin/Tag, keine Schätzung aus fehlenden Feldern',
    'H06': 'BLS 4.0 · je 100 g. Genaue Änderungen im gesonderten Korrekturprotokoll',
    'N04': 'Vitamin D · µg/Tag und I.E. für D₂/D₃, ohne Eigenbildung als Vergleich',
}

GRADE = {
    # Eine Aussage aus einer Sammelzeile darf keinen Grad an andere Teilfragen vererben.
    'G01-03 G05 G07': 'DDG · Praxisempfehlungen zu mehreren Situationen. Kein einheitlicher Grad für die zusammengefassten Aussagen',
    'G04': 'DDG · geringe Sicherheit zur genauen Ballaststoffmenge (F08). Beratung und Einzelfallentscheidungen gesondert beurteilen',
    'G06': 'DDG · Einsatzbedingungen und Ausnahmen aus mehreren Empfehlungskästen. Kein gemeinsamer Grad für Süßstoffe, Alkohol und Präparate',
    'G08': 'Begleittext zu Inkretinen ohne eigenen allgemeinen Dosisgrad. Keine Übertragung in ein persönliches Ziel',
    'S07 U08 J04 Z04 M03 M08 M21 M31 M34': 'Lebensmittel-, Portions- oder Rechendaten. Kein klinischer Empfehlungsgrad für einen Messwert oder eine Umrechnung',
    'D06 J05 J09 Z03 P14 M13 M26-27': 'Fachinformation oder Erläuterung zur Anwendung. Kein eigener Grad für das Beispiel im Atlas',
    'D11 D13': 'NIH · Zusammenfassung zu klinischen Besonderheiten, kein eigener Empfehlungsgrad für die angezeigte Information',
    'R03 P18 L14 M24': 'US-Ernährungsleitlinie für die Lebensmittelwahl. Kein einheitlicher Grad für die Übertragung auf die hier berechneten Beispiele',
    'R04-05 W03 U01-06 K03 M05-06 M11 V01-05 V07-10 M15-20 M30 M36': 'Referenzwerte der genannten Institutionen. Für den jeweiligen Tabellenwert ist kein eigener klinischer Empfehlungsgrad angegeben. Referenztypen getrennt betrachten',
    'W02 L08-09 M04 H10': 'Sicherheitsbeurteilung für die bezeichneten Stoffformen und Quellen. Kein klinischer Dosisgrad. Produktvorschläge separat betrachten',
    'W04 C06': 'Klinische Hintergrundinformation. Keine Empfehlung zur eigenständigen Diagnostik und kein gemeinsamer Grad für verschiedene Untersuchungen',
    'C04': 'DGE · Position zur veganen Ernährung. Die Lebensmittelangabe hat keinen klinischen Empfehlungsgrad',
    'C05': 'Rechtsgrundlage für das Etikett. Kein klinischer Empfehlungsgrad',
    'U09': 'Verzehrserhebung. Beschreibende Daten ohne individuellen Empfehlungsgrad',
    'K01-02 K04': 'Handlungsempfehlung zur Vorbeugung von Neuralrohrdefekten. Kein eigener Grad in der genannten Kurzempfehlung',
    'K05 J10 Z05': 'BfR · vorsorglicher Höchstmengenvorschlag pro Produkt. Kein klinischer Empfehlungsgrad',
    'J03': 'BfR · beschriebener Jodgehalt von Salz. Kein eigener Grad für die Umrechnung',
    'P16': 'Fachübersicht und Nachsorgeempfehlungen je Eingriff. Keine gemeinsame Graduierung der im Beispiel kombinierten Angaben',
    'P17': 'EASO/ESPEN · Orientierung des Fachblatts. Kein eigener klinischer Empfehlungsgrad für die Modellrechnung',
    'M09': 'KDIGO · Praxispunkte zur Kaliumzufuhr ohne eigenen Grad. 2D für die Phosphatbegrenzung bei Hyperphosphatämie nach 4.1.8',
    'M10': 'KDIGO · 2C für Natrium bei chronischer Nierenkrankheit. Kein klinischer Grad der Umrechnung auf Kochsalz',
    'V06': 'Schätzwert ohne eigenen klinischen Grad. Die Laborinterferenz ist ein Sicherheitshinweis',
    'M07 M14 M35': 'Redaktionelle Kurzfassung verschiedener Einzelquellen. Kein gemeinsamer Empfehlungsgrad für das Erklärangebot',
    'L19 H04': 'Historische Gegenüberstellung von Ausgaben. Für den Versionsunterschied selbst gibt es keinen Evidenzgrad',
    'M22': 'WHO · getrennte Empfehlungen zur Auswahl und zu Anteilen. Für die jeweiligen Stärken siehe M23 und M25',
    'M28': 'ADA · B für Ballaststoffe in 5.23 (F07). Für die Beratungsgröße der DDG siehe F08. Kein einheitlicher Grad für die gesamte Kohlenhydratwahl',
    'M29': 'Deutsche Leitlinie · 175 g im Expertenkonsens. Dieser Konsens ist kein gemeinsamer Grad der deutschen und amerikanischen Zielwerte',
    'M32': 'Etikett und klinische Studien mit verschiedenen Endpunkten. Keine gemeinsame Wirksamkeitsbewertung für Präparate',
    'M33': 'Persönliche Einschätzung. Kein eigener Leitliniengrad. Referenz der Fachgesellschaften bleibt getrennt',
    'M37': 'Kriterien aus der klinischen Versorgung. Kein eigener Empfehlungsgrad für die Schutzfunktion im Atlas',
    'M38': 'Europäischer Konsens zur Nährstoffaufnahme. Kein pauschaler Grad für alle Ursachen',
    'M39': 'Operationsspezifische Nachsorge. Kein gemeinsamer Grad für alle Eingriffe, Beschwerden und Präparate',
    'M40': 'Vorsichtige Modellentscheidung nach klinischen Risikokriterien. Kein diagnostischer Grad',
    'P07-10': 'DNSG · geringe Evidenz',
    'P11 S08 D12': 'KDIGO · 2C für die genannte Empfehlung, Praxispunkte ohne eigenen Grad',
    'P12': 'Praxispunkt, eigener Grad im Original nicht angegeben',
    'P13': 'ESPEN · B, starker Konsens',
    'P06 P19-20 M41 H09': 'Eigene Modellentscheidung, kein Leitliniengrad',
    'F04-05': 'DNSG · moderate Evidenz nach GRADE',
    'F06-07 S05-06': 'ADA · B',
    'F08-09': 'DDG · geringe Evidenz für die genaue Menge, Beispiel ohne eigenen Grad',
    'S02-03': 'WHO · starke Empfehlung für die Intervention',
    'D07 D09': 'Endocrine Society · bedingt, moderate Evidenz für den genannten Nutzen',
    'D08': 'Endocrine Society · bedingt, sehr geringe Evidenz für die Testfrage',
    'D10': 'DVO · A für die Zufuhr und B für die Ergänzung bei unzureichender Versorgung',
    'D14-15': 'Endocrine Society · bedingt, geringe Evidenz, deutscher Bezug separat',
    'M23': 'WHO · unter 10 Energieprozent stark, unter 5 bedingt',
    'M25': 'WHO · höchstens 10 bzw. 1 Energieprozent stark, strengere Senkung bedingt',
    'M44': 'Persönliche Einordnung der Studiendaten, kein eigener Leitliniengrad',
    'P01-05 P15 F01-03 S01 S04 D01-05 E01-21 C01-03 L01-07 L11 J01-02 J06-08 Z01-02 Z06 H01-03 M01-02 N02-08':
        'Eigener klinischer Empfehlungsgrad für den Tabellenwert oder die Sicherheitsmenge im Original nicht angegeben',
    'R01-02 W01 W05-07 C07-08 U07 L10 L12-13 L15-18 M12 M42-43 H05-08 H11 N01':
        'Technischer oder redaktioneller Prüfpunkt, kein eigener Grad',
}

def expand(groups):
    output = {}
    for ranges, entry in groups.items():
        for group in ranges.split():
            code, *end = group.split('-')
            for n in range(int(code[1:]), int(end[0] if end else code[1:])+1):
                key = f'{code[0]}{n:02}'
                if key in output:
                    raise ValueError(f'{key} doppelt')
                output[key] = entry
    return output


def register():
    scope, basis, grades = map(expand, [SCOPE, BASIS, GRADE])
    matrix = (DOCS / 'Quellenmatrix.md').read_text(encoding='utf-8')
    rows = re.findall(r'^\| ([A-Z]\d\d) \| (.*)$', matrix, re.M)
    codes = {k for k, _ in rows}
    if set(grades) != codes:
        raise ValueError(f'Bewertungsart je Regel prüfen {codes ^ set(grades)}')
    if codes != set(scope) or (grades.keys() | basis.keys()) - codes or len(codes) != len(rows):
        raise ValueError(f'Geltungsbereiche prüfen {codes ^ set(scope)}, Zusatzbelege {(grades.keys() | basis.keys()) - codes}')
    out = ['# Regelregister für den Nährstoffatlas 0.43.0',
           '', '[Prüfbogen und Grenzen](Pruefbogen-040.md) · [Quellenmatrix](Quellenmatrix.md) · [Testfälle](../test-quellen.js) · [Präparatetests](../test-praeparate.js)',
           '', '**Technischer Abgleich am 31.12.2026** · Für alle Zeilen gilt Materia 0.9.1-local mit den Regeln vom 28.12.2026 (r7). Verwendet werden die in der Quellenmatrix genannten Ausgaben. Frühere Fassungen sind zum Nachvollziehen dokumentiert. Bei neuer Ausgabe, geänderter Stoffform oder einer abweichenden Beobachtung ist die betroffene Zeile erneut zu prüfen.',
           '', '**Prüfende Person und Datum der unabhängigen Zweitprüfung** · Für alle Zeilen offen. Die technische Prüfung verbindet Angaben, Fundstellen und Tests. Sie bestätigt keine medizinische Leitlinie. Ein fehlender eigener Empfehlungsgrad sagt nichts über die Güte einzelner Studien aus. Bei Sammelzeilen darf ein Grad nicht auf andere Aussagen übertragen werden.',
           '', 'Die letzte Spalte enthält die konkrete Entscheidung im Atlas und die zuständigen Testgruppen. Ein Test zu einem Text überprüft nur die dafür hinterlegten Bedingungen und die Darstellung. Interne Entscheidungen haben eine lokale Fundstelle, externe Aussagen eine Publikation oder eine zugehörige Quellentabelle.']
    previous = ''
    for key, row in rows:
        chapter = re.findall(r'^## (.+)$',matrix[:matrix.index('| '+key+' |')],re.M)[-1]
        if chapter != previous:
            out += ['', '## '+chapter,'', '| Kennung | Fundstelle und Bezug | Gruppe, Form und Einheit | Bewertung in der Quelle | Aussage, Verwendung und Test |',
                    '|---|---|---|---|---|']
            previous = chapter
        parts = row.rstrip(' |').split(' | ')
        source = (basis[key]+' · ' if key in basis else '')+parts[0]
        decision = ' · '.join(parts[1:])
        if not decision or 'T-' not in decision or '](' not in source+decision:
            raise ValueError(f'{key} ohne prüfbaren Beleg oder Zuordnung')
        grade = grades[key]
        out.append(f'| {key} | {source} | {scope[key]} | {grade} | {decision} |')
    return '\n'.join(out)+'\n'


def verify_register(write=False):
    data = register()
    if write:
        OUTPUT.write_text(data,encoding='utf-8')
    if not OUTPUT.exists() or data != OUTPUT.read_text(encoding='utf-8'):
        sys.exit('Regelregister prüfen und mit python3 pruefbogen.py --write aktualisieren.')
    print('Regelregister · jede Kennung mit Geltungsbereich, Fundstelle und Test verbunden.', flush=True)


if __name__ == '__main__':
    verify_register(sys.argv[1:] == ['--write'])

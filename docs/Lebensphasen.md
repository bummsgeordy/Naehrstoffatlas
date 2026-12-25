# Schwangerschaft und Stillzeit

Geprüft am 25. Dezember 2026 für Atlas 0.27.0 · [Profil](https://naehrstoffatlas.engert.me/#erfassen) · [Analyse](https://naehrstoffatlas.engert.me/#analyse) · [Fragen und Antworten](https://naehrstoffatlas.engert.me/#faq-schwangerschaft)

Die Auswahl verändert die Bezugsgruppe. Die Lebensmittel und Mengen bleiben erhalten. Die ersten sechs Zeilen zeigen besonders relevante Vergleiche. Die Tabelle unten enthält die Werte der Deutschen und Österreichischen Gesellschaften für Ernährung (DGE/ÖGE) und der Europäischen Behörde für Lebensmittelsicherheit (EFSA) pro Tag. Ein einzelner Tag belegt weder die Versorgung noch einen Mangel.

| Größe | Schwangerschaft | Stillzeit | Was zählt? |
|---|---|---|---|
| [Folat](https://www.dge.de/wissenschaft/referenzwerte/folat/) | 550 / 600 µg | 450 / 500 µg | Folatäquivalente. Die [EFSA](https://www.efsa.europa.eu/en/efsajournal/pub/3893) gibt für die Schwangerschaft eine angemessene Zufuhr und für die Stillzeit eine empfohlene Zufuhr an. Die Umrechnung zugesetzter Folsäure unterscheidet sich. |
| [Jod](https://www.dge.de/wissenschaft/referenzwerte/jod/) | 220 / 200 µg | 230 / 200 µg | Gesamtzufuhr. Für den deutschen Wert gilt die aktualisierte Tabelle von 2025. [Quellenunterschied](Jod.md) |
| [Eisen](https://www.dge.de/wissenschaft/referenzwerte/eisen/) | 27 / 16 mg | 16 / 16 mg | Die [EFSA](https://www.efsa.europa.eu/en/efsajournal/pub/4254) berücksichtigt Reserven und eine erhöhte Aufnahme. In Deutschland gilt die Angabe nach der Geburt unabhängig vom Stillen. Für nicht Stillende wird keine Dauer geschätzt. |
| [Docosahexaensäure (DHA)](https://www.dge.de/wissenschaft/referenzwerte/fett-essenzielle-fettsaeuren/) | mindestens 200 mg | mindestens 200 mg | DGE/ÖGE, Fußnote d, Tagesmittel. Die Summe mit Eicosapentaensäure (EPA) erlaubt keinen Rückschluss auf den DHA-Anteil. |
| [Vitamin B12](https://www.dge.de/wissenschaft/referenzwerte/vitamin-b12/) | 4,5 / 4,5 µg | 5,5 / 5 µg | Schätzwerte. Angaben zur Anreicherung prüfen. |
| [Koffein](https://doi.org/10.2903/j.efsa.2015.4102) | höchstens 200 mg | höchstens 200 mg | EFSA, Sicherheitsorientierung aus allen Quellen. Nur als manueller Tageswert. |

[Empfehlungen zu Präparaten, Lebensmitteln und Energie](https://www.dge.de/gesunde-ernaehrung/gezielte-ernaehrung/ernaehrung-in-schwangerschaft-und-stillzeit/) sind getrennt erklärt. Aus der Differenz zwischen Zufuhr und Marker errechnet der Atlas keine Präparatdosis.

## Geltungsbereich und Datenweg

- Erwachsene ab 19 Jahren in der weiblichen Referenzgruppe. Die Auswahl der Lebensphase erfolgt ausdrücklich. Bei unpassendem Profil, aktuellem Schwangerschaftsdiabetes, Typ-2-Diabetes, Nierenkrankheit, Sarkopenie oder Aufnahmestörung bleibt der Vergleich aus. Ein früherer Schwangerschaftsdiabetes ist davon getrennt.
- Für Fett, B1, B2, Niacin, B6, Vitamin C und Zink hängt die deutsche Zuordnung in der Schwangerschaft vom Drittel ab. Zink setzt zusätzlich die Phytatangabe voraus. Für B1, B2 und Niacin in der Stillzeit ist die Angabe zum ausschließlichen Stillen in den ersten vier bis sechs Monaten erforderlich. Unabhängige europäische Angaben bleiben zugänglich.
- 38 reguläre Zeilen plus DHA und Koffein. Bis zu 33 erhalten einen Marker. Energie, Protein, Kohlenhydrate, Ballaststoffe, die Summe aus EPA und DHA, Kochsalz und Chrom bleiben ohne persönlichen Zielwert. Das bedeutet nur, dass hier keine passende Rechenregel aktiviert ist. Kein Zuschlag aus dem aktuellen Gewicht, keine Übernahme aus den Sport- oder Gewichtsmodellen.
- Wasser umfasst Speisen und Getränke. Der Vergleich lässt Oxidationswasser außen vor. [DGE/ÖGE](https://www.dge.de/wissenschaft/referenzwerte/wasser/) und [EFSA, Tabellen 2, 7 und 11](https://www.efsa.europa.eu/sites/default/files/2017_09_DRVs_summary_report.pdf) sowie die späteren Bewertungen für [Natrium](https://doi.org/10.2903/j.efsa.2019.5778) und [Chlorid](https://doi.org/10.2903/j.efsa.2019.5779) sind in den einzelnen Markern verlinkt.
- Materia liefert für DHA die Komponente F22:6CN3 des Bundeslebensmittelschlüssels. Für Koffein fehlt eine entsprechende Spalte. Die manuelle Erfassung ist ein eigenständiges Protokoll. Die [Phasenregeln](../lebensphasen.js) im Atlas steuern Analyse, Vorschau und Export. Eine spätere Übernahme in Foodie sollte über ein gemeinsames versioniertes Modul erfolgen.
- [T-PHASEN](../test-quellen.js) und [Prüfbuch](Pruefstand.md) dokumentieren die technischen Prüfungen. Die Freigabe zur Veröffentlichung ersetzt keine unabhängige fachliche Prüfung jeder Zahlenregel.

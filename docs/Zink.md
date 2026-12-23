# Zink und Phytat im Wochenplan

**23. Dezember 2026 · Atlas 0.11.0 · Grundlagen aus 0.9.4 abgenommen, IOM-Ergänzung aus 0.10.0 übernommen**

[Beispiel ausprobieren](https://naehrstoffatlas.engert.me/#beispiel-zink) · [Persönliche Analyse](https://naehrstoffatlas.engert.me/#analyse-39) · [Präparate und Risiken](https://naehrstoffatlas.engert.me/#wissen-zinc) · [Internationaler Vergleich](https://naehrstoffatlas.engert.me/#vergleich-zinc)

## Was verändert sich bei gleichbleibender Kost?

Im Beispiel liefert die vegetarische Woche im Tagesmittel rund 14 mg Zink. Für einen 40-jährigen Mann liegt der DGE/ÖGE-Marker bei niedriger Phytatzufuhr bei 11 mg, bei hoher bei 16 mg. Der Balken bleibt stehen, die Marker wandern. Bei unbekannter Phytatzufuhr zeigt der Atlas weiterhin die Zinkmenge und lässt die europäischen Zielmarker offen. Die Auswahl im Beispiel hat keine Auswirkung auf die eigene Erfassung.

Phytat bindet Zink im Darm und kann die Aufnahme verringern. Entscheidend sind die üblichen Mengen an Vollkorn und Hülsenfrüchten sowie die Verarbeitung. Einweichen, Keimen und Sauerteiggärung können den Phytatgehalt senken. Die Ernährungsform allein erlaubt keine sichere Einordnung. Die [DGE-FAQ zu Zink, Fragen 5–8](https://www.dge.de/gesunde-ernaehrung/faq/ausgewaehlte-fragen-und-antworten-zu-zink/) erläutert den Zusammenhang.

## Welche Referenzen stehen nebeneinander?

Gesunde Erwachsene außerhalb von Schwangerschaft und Stillzeit. Alle Werte in mg pro Tag. Die Spalten „Frauen“ und „Männer“ beziehen sich auf Zink. Die Phytatmengen sind Modellannahmen.

| Stufe | DGE/ÖGE Phytat | Frauen | Männer | EFSA Phytat | Frauen | Männer |
|---|---:|---:|---:|---:|---:|---:|
| Niedrig | ≈ 330 | 7 | 11 | 300 | 7,5 | 9,4 |
| Mittel | ≈ 660 | 8 | 14 | 600 | 9,3 | 11,7 |
| Hoch | ≈ 990 | 10 | 16 | 900 | 11 | 14 |
| Nur EFSA | – | – | – | 1.200 | 12,7 | 16,3 |

Die [DGE/ÖGE-Tabelle, Fußnoten a–d](https://www.dge.de/wissenschaft/referenzwerte/zink/) beschreibt drei Stufen für die empfohlene Zufuhr. Die EFSA modelliert die Aufnahme anhand von Zink und Phytat und nennt vier Stufen für die Referenzzufuhr der Bevölkerung (PRI). Siehe [Modell auf S. 42](https://www.efsa.europa.eu/sites/default/files/2017_09_DRVs_summary_report.pdf#page=42), [Männer, Tabelle 5](https://www.efsa.europa.eu/sites/default/files/2017_09_DRVs_summary_report.pdf#page=45) und [Frauen, Tabelle 7](https://www.efsa.europa.eu/sites/default/files/2017_09_DRVs_summary_report.pdf#page=47). Der Atlas stellt die benachbarten Stufen paarweise dar. Er interpoliert keine zusätzlichen Werte. Die vierte EFSA-Stufe ist in der Quellenansicht erläutert.

## Rechenweg und Gegenproben

- **Tagesmittel** · Materia rechnet die Zinkwerte des [BLS 4.0, Feld ZN](https://doi.org/10.25826/Data20251217-134202-0) auf die Portionen um und teilt die Summe durch sieben. In den drei Modellwochen sind alle Zinkbeiträge hinterlegt. Zur Kontrolle vor dem Runden ergeben sich etwa 13,56 mg omnivor, 14,36 mg vegetarisch und 13,46 mg vegan. Die Anzeige rundet auf ≈ 14, ≈ 14 und ≈ 13 mg.
- **Brot** · Je 100 g Weißbrot B311000 und Weizenvollkornbrot B111000 liefern rund 0,7 und 1,5 mg Zink. Die Gegenüberstellung ist separat. Die Lebensmittelwerte liefern keine individuell resorbierte Menge. Aus der Zinkverfügbarkeit allein lässt sich kein Vorzug für Weißbrot ableiten.
- **Sicherheit** · Die gemeinsame Skala reicht bis zur [europäischen Obergrenze für Erwachsene von 25 mg Zink täglich](https://www.bfr.bund.de/cm/343/hoechstmengenvorschlaege-fuer-zink-in-lebensmitteln-inklusive-nahrungsergaenzungsmitteln.pdf#page=1). Er betrifft die langfristige Gesamtzufuhr einschließlich Präparaten. Hohe Mengen können die Kupferaufnahme beeinträchtigen. Aus dem Abstand zum Marker ergibt sich keine Dosis.
- **Grenzen** · Drei Wochen, zwei Referenzgruppen und vier Auswahlmöglichkeiten einschließlich „Unbekannt“ ergeben 24 Kombinationen. Bei ungültigem Grundprofil und gesperrten Situationen bleiben persönliche Zielwerte aus. Die CSV und manuelle Eingaben bleiben beim Ausprobieren unverändert.

## Wie verändert die dritte Perspektive den Vergleich?

Das [IOM für USA und Kanada](https://www.canada.ca/en/health-canada/services/food-nutrition/healthy-eating/dietary-reference-intakes/tables/reference-values-elements.html) setzt für gesunde Erwachsene außerhalb von Schwangerschaft und Stillzeit eine RDA von 8 mg täglich für Frauen und 11 mg für Männer an. [NIH, Tabelle 1](https://ods.od.nih.gov/factsheets/Zinc-HealthProfessional/). Die RDA ist hier nicht nach Phytat gestaffelt. Sie bleibt im unabhängigen Beispiel auch bei offener Phytatstufe als Vergleich erhalten. Die persönliche Analyse setzt dann kein eigenes Zinkziel. Die 24 Fälle werden jeweils mit und ohne IOM getestet.

## Fragen für die Abnahme

Bleibt beim Wechsel der Phytatstufe deutlich, warum sich nur die europäischen Werte verschieben?

1. Ist erkennbar, dass sich bei gleicher Zinkmenge die Referenz verschiebt?
2. Sind die drei Alltagshilfen zur Phytatzufuhr ausreichend, wenn die persönliche Voreinstellung „Unbekannt“ bleibt?
3. Wird beim Brotvergleich der Unterschied zwischen Zinkgehalt und Aufnahme verständlich?

[Quellenmatrix Z01–Z06](Quellenmatrix.md) · [Berechnung und Oberfläche](../zink.js) · [Prüfung T-ZINK](../test-quellen.js). Bei geänderten BLS-Daten, Referenzwerten, Modellannahmen oder Obergrenzen erneut prüfen.

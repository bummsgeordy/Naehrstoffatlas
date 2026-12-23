# Welches Gewicht verwendet der Atlas für Protein?

23. Dezember 2026 · Atlas 0.11.0 · [Rechenweg im Atlas](https://naehrstoffatlas.engert.me/#protein-bezugsgewicht) · [Erfassung](https://naehrstoffatlas.engert.me/#erfassen) · [Quellenmatrix P19 und P20](Quellenmatrix.md#atlas-modell-evidenz-und-orientierung)

**Redaktionelle Entscheidung für das Rechenbeispiel.** Ab BMI 30 rechnet der Atlas mit dem korrigierten Gewicht und den bisherigen altersabhängigen Faktoren. Die Rechnung veranschaulicht, wie stark die Wahl des Gewichts das Ergebnis verändert. Für die Kombination aus 40 % des Mehrgewichts und diesen Proteinfaktoren fehlt ein Wirksamkeitsnachweis. Ein individueller Bedarf lässt sich daraus nicht ableiten.

## Welcher Wert erscheint?

| Profil im Atlas | Regel für Protein |
|---|---|
| 19–95 Jahre, 18,5 ≤ BMI < 25 | Bisherige Referenz aus dem aktuellen Gewicht. Sport und persönliche Einordnung haben eigene Voraussetzungen. |
| BMI < 18,5 oder 25 ≤ BMI < 30 | Das Bezugsgewicht bleibt wie bisher offen. |
| BMI ≥ 30 ohne Ausschluss | Zwei gestrichelte Modellmarker, ohne grünes Signal für Bedarfsdeckung. Die persönliche Empfehlung, der Sportbereich und zusätzliche Länderwerte aus dem aktuellen Gewicht bleiben aus. |
| Hohe Muskelmasse als Erklärung des Mehrgewichts oder Medikamente zur Gewichtsabnahme | In der Erfassung lässt sich die Rechnung dafür aussetzen. Die gesonderte Orientierung für [Adipositasmedikation](Protein-und-Sport.md) bleibt im Text. |
| Ungültige Angaben, Typ-2-Diabetes, Schwangerschaft, Stillzeit, Nierenkrankheit, Sarkopenie, Resorptionsstörung oder bariatrische OP | Kein automatisches Proteinziel. Bei Nierenkrankheit und Sarkopenie bleibt der Konflikthinweis erhalten. |

Der Atlas prüft den BMI vor der Rundung. Der [WHO-Grenzwert für Erwachsene](https://www.who.int/news-room/fact-sheets/detail/obesity-and-overweight) bestimmt, wann die Beispielrechnung erscheint. Der BMI trennt Fett- und Muskelmasse nicht. Für die Entscheidung über das Modell gibt es deshalb einen sichtbaren Ausschluss in der Erfassung.

## Wie rechnet der Atlas?

1. Bestimme die Abweichung von 152,4 cm in Zoll als `z = (Größe in cm − 152,4) / 2,54`.
2. Berechne das Robinson-Gewicht in kg für die weibliche Referenzgruppe mit `49 + 1,7 × z` und für die männliche mit `52 + 1,9 × z`. Unter 152,4 cm wird linear nach unten fortgeschrieben. Die Anzeige macht die zusätzliche Unsicherheit kenntlich.
3. Berechne das Bezugsgewicht mit `Robinson-Gewicht + 0,4 × (aktuelles Gewicht − Robinson-Gewicht)`. Die Formel folgt dem [Adjusted Body Weight Calculator von Omni](https://www.omnicalculator.com/health/adjusted-weight). [Robinson et al. 1983](https://pubmed.ncbi.nlm.nih.gov/6869387/) entwickelten das Ausgangsgewicht für die Arzneimitteldosierung. Es beschreibt kein anzustrebendes Körpergewicht.
4. Übergebe das ungerundete Ergebnis in kg an `Materia.protein`. Die führende Rechnung nutzt [DGE/ÖGE](https://www.dge.de/wissenschaft/referenzwerte/protein/) mit 0,8 g/kg täglich bis 64 Jahre, ab 65 den Schätzwert 1,0 g/kg. Für den Vergleich gilt [EFSA, 2012, Abschnitt zu Erwachsenen](https://www.efsa.europa.eu/en/efsajournal/pub/2557) mit 0,83 g/kg täglich. Erst die Anzeige rundet.

### Gegenprobe mit synthetischen Eingaben

Bei 175 cm und 100 kg ergibt sich ein BMI von rund 32,7. Die Werte für Protein sind Tagesmengen.

| Referenzgruppe | Robinson | Korrigiert | DGE/ÖGE-Faktor mit 40 | DGE/ÖGE-Faktor ab 65 | EFSA-Faktor |
|---|---:|---:|---:|---:|---:|
| Weiblich | ≈ 64,1 kg | ≈ 78,5 kg | ≈ 63 g | ≈ 78 g | ≈ 65 g |
| Männlich | ≈ 68,9 kg | ≈ 81,3 kg | ≈ 65 g | ≈ 81 g | ≈ 68 g |

Die erste Zeile erklärt einen möglichen Rundungseffekt. Intern liegt das korrigierte Gewicht knapp unter 78,5 kg. Der gerundete Tageswert ab 65 Jahren lautet deshalb ≈ 78 g.

## Was belegen die Quellen?

- Die [DGE, FAQ 7](https://www.dge.de/gesunde-ernaehrung/faq/ausgewaehlte-fragen-und-antworten-zu-protein-und-unentbehrlichen-aminosaeuren/) bezieht ihre g/kg-Werte auf Normalgewicht und verweist bei Adipositas auf die zuständigen Fachgesellschaften. Im Atlas bezeichnen die Namen DGE/ÖGE und EFSA die Herkunft der Faktoren. Die Übertragung auf das korrigierte Gewicht ist eine Annahme der Redaktion.
- [Krenitsky 2005, Nutrition in Clinical Practice 20, S. 468–473](https://aspenjournals.onlinelibrary.wiley.com/doi/10.1177/0115426505020004468) behandelt die Abschätzung des Kalorienbedarfs stationär behandelter Menschen mit Adipositas. Geprüft wurden bibliografische Angaben und das [Abstract](https://pubmed.ncbi.nlm.nih.gov/16207686/). Der Volltext war nicht zugänglich. Aus diesem Artikel wird keine Zahl für Protein übernommen.
- Die [gemeinsame Stellungnahme von ACLM, ASN, OMA und TOS 2025](https://pmc.ncbi.nlm.nih.gov/articles/PMC12125019/) diskutiert im Kontext von GLP-1 die Unsicherheit über die passende Bezugsgröße bei Adipositas. Für die spezielle Situation unter Medikation beschreiben [EASO/ESPEN 2026](https://www.espen.org/images/files/ESPEN-Fact-Sheets/ESPEN-Fact-Sheet-Nutritional-risk-OMM.pdf) eine eigene Rechnung aus dem Gewicht bei BMI 25 und einem Viertel des Mehrgewichts. Die Modelle werden getrennt gehalten.

## Technische Prüfung

[Atlas-Modul](../protein-modell.js) und [Zuordnung](../basis.js) verwenden die bestehende [Materia-Funktion](../materia/rechner.js). Energie, Lebensmittel, persönliche Aminosäuremarker, internationale Standardbeispiele und Foodie bleiben unverändert. Analyse, manuelle Eingabe, Vorschau, Quellenfenster und CSV verwenden dasselbe Modell. [T-MODELL](../test-quellen.js) prüft beide Referenzgruppen, BMI knapp unter und genau bei 30, die Altersgrenze, Sport, Ausschlüsse und die Einordnung im Export.

**Nächste fachliche Kontrolle** · Die Anwendung auf Protein, die lineare Fortsetzung bei kleiner Körpergröße und die Abgrenzung von Medikation und Sport getrennt beurteilen. Bei einer neuen Leitlinie Gewichtsbasis und Population vor jedem Austausch der Formel dokumentieren.

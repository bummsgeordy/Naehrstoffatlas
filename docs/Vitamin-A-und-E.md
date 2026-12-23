# Vitamin A und Vitamin E

**Atlas 0.18.0 · Quellen am 23. Dezember 2026 geprüft · zur fachlichen Abnahme**

Die Beispiele gelten für gesunde Erwachsene ab 19 Jahren. Die Auswahl verändert weder dein Profil noch dein Protokoll. Eine Portion und ein Tageswert zeigen unterschiedliche Zeiträume. Aus dem Abstand lässt sich kein Mangel ableiten.

## [Vitamin A · Möhre und Ei](https://naehrstoffatlas.engert.me/#vitamin-a)

| Bezug | Frauen | Männer | Grundlage |
|---|---:|---:|---|
| [DGE/ÖGE](https://www.dge.de/wissenschaft/referenzwerte/vitamin-a/) · empfohlene Tageszufuhr | 700 µg RAE | 850 µg RAE, ab 65 Jahren 800 µg RAE | BLS VITAA |
| [EFSA](https://doi.org/10.2903/j.efsa.2015.4028) · Referenzzufuhr für die Bevölkerung | 650 µg RE | 750 µg RE | BLS VITA |

Ein Mikrogramm Retinol zählt in beiden Systemen gleich. Für Beta-Carotin aus Lebensmitteln gelten 12 µg pro µg RAE und 6 µg pro µg RE. Andere Vorstufen haben eigene Faktoren. Die [DGE-FAQ](https://www.dge.de/gesunde-ernaehrung/faq/ausgewaehlte-fragen-und-antworten-zu-vitamin-a/) und die [EFSA-Übersicht, S. 58–59](https://www.efsa.europa.eu/sites/default/files/2017_09_DRVs_summary_report.pdf) erklären die Gewichtung.

**Gegenprobe mit [BLS 4.0](https://doi.org/10.25826/Data20251217-134202-0)** · 50 g Möhre (G620100) liefern rechnerisch 472,5 µg RAE bzw. 945 µg RE, Retinol 0 µg. Bei 50 g gekochtem Ei (E111132) sind es 127,05 µg RAE bzw. 127,6 µg RE, darin 126,5 µg Retinol. Die Oberfläche rundet erst bei der Anzeige. RETOL ist ein enthaltener Anteil. Die beiden Gesamtwerte werden weder addiert noch pauschal umgerechnet.

**Bitte prüfen** · Die [EFSA-Obergrenze von 2024](https://doi.org/10.2903/j.efsa.2024.8814) von 3.000 µg RE pro Tag gilt für die langfristige Gesamtzufuhr von vorgebildetem Vitamin A einschließlich Retinylestern. Grundlage ist die Gefahr für das ungeborene Kind. Die Grenze erscheint im Hinweis, da beide Balken Vorstufen enthalten. Der Hinweis zu Leber bei Kinderwunsch und Schwangerschaft sowie zu Beta-Carotin-Präparaten bei Rauchenden folgt derselben Stellungnahme. Eine einzelne Portion erlaubt keine Bewertung des langfristigen Risikos.

## [Vitamin E · Mandeln und Sonnenblumenkerne](https://naehrstoffatlas.engert.me/#vitamin-e)

| Bezug | Frauen | Männer | Grundlage |
|---|---:|---:|---|
| [DGE/ÖGE](https://www.dge.de/wissenschaft/referenzwerte/vitamin-e/) · Schätzwert pro Tag | 8 mg | 8 mg | RRR-α-Tocopherol |
| [EFSA](https://doi.org/10.2903/j.efsa.2015.4149) · angemessene Zufuhr pro Tag | 11 mg | 13 mg | α-Tocopherol |

Seit 2025 berücksichtigt die [DGE, Fragen 4 und 5](https://www.dge.de/gesunde-ernaehrung/faq/vitamin-e/) Verluste, Bioverfügbarkeit und individuelle Schwankungen. Die EFSA orientiert sich an beobachteten Zufuhrmengen in Europa. Beide Balken verwenden für natürliche Lebensmittel denselben α-Tocopherol-Gehalt (VITE). Für 25 g süße Mandeln (H210100) sind das rechnerisch 5,975 mg, für 25 g Sonnenblumenkerne (H430100) 9,3 mg. Alte Tocopheroläquivalente und synthetische Präparate werden nicht umgerechnet.

**Bitte prüfen** · Die [EFSA-Obergrenze von 2024](https://doi.org/10.2903/j.efsa.2024.8953) von 300 mg α-Tocopherol pro Tag bezieht sich langfristig auf alle Quellen und stereoisomeren Formen. Kritischer Endpunkt ist das Blutungsrisiko. Bei Gerinnungshemmern, Plättchenhemmern, kardiovaskulärer Sekundärprävention oder Vitamin-K-Malabsorption gilt diese Grenze nicht. Deshalb steht sie mit den Ausnahmen im Warnkasten. Die Portionsgrafik fokussiert auf die üblichen Mengen im Essen.

## Datenkontrolle

[Regeln V07 und V08](Quellenmatrix.md) · [Test T-AE](../test-quellen.js) · [Umsetzung](../vitamin-a-e.js). Materia liefert den BLS-Wert pro 100 g, multipliziert mit den essbaren Gramm und geteilt durch 100. Unter 7.140 Lebensmitteln fehlen jeweils 6 Angaben zu VITAA und VITA, 12 zu RETOL und 152 zu VITE. Bei VITE kommen 16 Spuren und 14 Angaben unter der Bestimmungsgrenze hinzu. Diese Kategorien bleiben von den 183 belegten Nullwerten getrennt. Das Beispiel prüft alle acht Lebensmittel, die angebotenen Portionen, Referenzgruppen, Alterswechsel und die bestehenden medizinischen Ausschlüsse der Analyse.

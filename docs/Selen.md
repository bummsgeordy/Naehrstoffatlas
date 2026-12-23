# Selen bei fehlenden Lebensmitteldaten

23. Dezember 2026 · Atlas 0.11.0 · [Lehrbeispiel öffnen](https://naehrstoffatlas.engert.me/#beispiel-selen) · Lehrbeispiel aus 0.10.0 übernommen

## Was lässt sich aus einem Protokoll ablesen?

Der verwendete [BLS 4.0](https://doi.org/10.25826/Data20251217-134202-0) liefert keine eigene Selenkomponente. Daher bleibt die persönliche Lebensmittelzufuhr für Selen offen. Ein expliziter Tageswert aus einer anderen App ist in der [manuellen Eingabe](https://naehrstoffatlas.engert.me/#naehrwerte) möglich. Die Beispieleingaben werden niemals in das Profil übernommen.

| Ernährung | Zusätzliches Präparat pro Tag | Aussage des Beispiels |
|---|---|---|
| Unbekannt | Keines | Keine Mengenangabe, Referenzen sichtbar |
| Unbekannt | 50 oder 200 µg | Nur die Teilmenge ist bekannt. Der Abstand zur Obergrenze bleibt offen. |
| Fiktive 60 µg | Keines | Die Vergleichswerte reichen von 55 bis 70 µg. |
| Fiktive 60 µg | 50 µg | 110 µg insgesamt. Die Differenz zur Obergrenze ist kein Auffüllziel. |
| Fiktive 60 µg | 200 µg | Bei täglicher Einnahme 260 µg, also 5 µg über der europäischen Obergrenze. |

## Welche Referenz gilt?

Für gesunde Erwachsene außerhalb von Schwangerschaft und Stillzeit. Alle Werte beziehen sich auf die Aufnahme in µg pro Tag.

| Quelle und Art | Weiblich | Männlich |
|---|---:|---:|
| [DGE/ÖGE · Schätzwert](https://www.dge.de/wissenschaft/referenzwerte/selen/) | 60 | 70 |
| [EFSA · angemessene Zufuhr](https://www.efsa.europa.eu/sites/default/files/2017_09_DRVs_summary_report.pdf#page=41) | 70 | 70 |
| [IOM · empfohlene Zufuhr, USA und Kanada](https://ods.od.nih.gov/factsheets/Selenium-HealthProfessional/) | 55 | 55 |
| [EFSA · tolerierbare Obergrenze bei langfristiger Gesamtzufuhr](https://www.efsa.europa.eu/sites/default/files/2024-05/ul-summary-report.pdf#page=2) | 255 | 255 |

DGE/ÖGE und EFSA verwenden Schätzwerte. Die EFSA orientiert sich am Plateau von Selenoprotein P. Das IOM leitet eine RDA aus einem geschätzten mittleren Bedarf ab. Aus dem Abstand zu einem dieser Werte lässt sich keine individuelle Unterversorgung ableiten. Die [DGE erläutert die Schwankungen des Selengehalts und die Radiumaufnahme bei Paranüssen](https://www.dge.de/gesunde-ernaehrung/faq/selen/). Stückzahlen ergeben keine verlässliche Dosierung.

## Fragen für die Abnahme

1. Ist erkennbar, weshalb bei unbekannter Ernährungszufuhr auch mit Präparat keine vollständige Bilanz möglich ist?
2. Verdeutlicht der Wechsel der Referenzgruppe, warum manche Marker auf derselben Linie liegen?
3. Wird nachvollziehbar, dass 255 µg eine Sicherheitsgrenze für die langfristige Gesamtzufuhr sind?

[Quellenmatrix H01–H03](Quellenmatrix.md) · [Berechnung](../selen.js) · [Test T-SELEN](../test-quellen.js). Bei BLS-Wechsel prüfen, ob eine geeignete Komponente ergänzt wurde und wie deren Datenabdeckung ist.

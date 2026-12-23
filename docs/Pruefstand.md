# Prüfbuch · 0.7.1 · 23. Dezember 2026

**Ausgangslage** · Die angehängte HTML-Datei und die index.html des archivierten 0.7-Pakets stimmen bytegenau überein. SHA-256 der Ausgangsdatei ist `a96ebf16f09b116b10d0df33fd74470e390908bd7120af70bdde75e969610d93`. Das Archiv unter referenz/ erlaubt den Vergleich mit den ursprünglichen Quellen. Der aktuelle Prompt im Hauptordner ist maßgeblich.

**Durchgeführte Prüfungen** · Python 3.12.16, Node 24.24.0, für die optionale BLS-Konvertierung openpyxl 3.1.5.

- Die enthaltene BLS-Arbeitsmappe liefert 7.140 Einträge, 138 Komponenten und 2.207 Kombinationen von Quellen- und Herkunftsangaben. Die neu erzeugte materia/bls.js ist bytegleich mit 0.7.
- Die bestehenden Tests prüfen Rechner, Lebensmittel, Tages- und Wochenaggregation, Auswahl von Referenzmarken, Unvollständigkeit, Simulation und CSV einschließlich des Konfliktbeispiels.
- Die Ergänzungen prüfen 25 Quellenschlüssel der Hauptregeln, die Proteinbasis bei 40 und 65 Jahren, Energie und Aktivität, ADA-Energiedichte, Salzformel, Vegan- und Eisenhinweise sowie die Reihenfolge der Quellen im erzeugten Dialog. Alltag und Fachansicht liefern dieselben CSV-Daten.
- Die Darstellungstests führen die JavaScript-Funktionen unter Node aus und prüfen erzeugtes HTML. Die Prüfung umfasst keine erneute visuelle Browserabnahme von 0.7.1, keine Screenreader-Prüfung und keinen Live-Abgleich mit Foodie.

**Ausstehend** · Medizinische Freigabe jeder Regel, Abgleich neuer Ausgaben, Validierung der Wochenpläne und Portionsannahmen, Vollständigkeit des Nährstoffkatalogs, echte Browserprüfung der neuen Interaktionen und Test der Quellenlinks auf Mobilgeräten. Bei deaktivierten Textfragmenten führt der Link zur Originalseite. Zeile und Spalte bleiben im Atlas ausgeschrieben.

**Bekannte Modellgrenzen** · Die simulierten Tageswerte sind Schätzungen. Bei einigen klinischen Kombinationen sperrt die Arbeitsprobe vorsorglich alle persönlichen Zielwerte. Die spätere Fassung soll nur betroffene Ziele sperren, sobald die Übertragbarkeit der übrigen Regeln gesichert ist. Die bisherige Datenbank von Lebensmitteln beantwortet weder die Frage nach dem individuellen Bedarf noch die nach der tatsächlichen Resorption.

## Unabhängige Erstprüfung am 23.12.2026

Die vorherigen Abschnitte beschreiben den gelieferten Stand. Das ursprüngliche Archiv und seine Prüfsummen verbleiben lokal. Die folgenden Befunde ergänzen diese Angaben.

- Alle 62 SHA-256-Prüfsummen stimmten vor und nach dem Ausgangsbuild. Erneut getestet mit Python 3.15.3 und Node.js 26.15.1. Die acht synthetischen Zuordnungsfälle in Materia liefen lokal. Es gab keinen Zugriff auf eine laufende Foodie-Installation.
- Die BLS-Arbeitsmappe wurde in einer isolierten Kopie mit openpyxl 3.1.5 konvertiert. Der Vergleich mit `materia/bls.js` war bytegleich. Die vollständige Tabelle enthält 7.140 Lebensmittel, 138 Komponenten und 2.207 Herkunftskombinationen.
- Die erzeugte Offline-Datei lief über einen nur lokal gebundenen Webserver. Geprüft wurden die Standardansicht, Fachansicht, Aufruf der Proteinquelle mit Enter, Schließen mit Escape, der Formularwechsel 64/65 und die Typ-2-Diabetes- und Konfliktprofile. Im schmalen Fenster (375 × 812 CSS-Pixel) waren die Dialoge für Ballaststoffe, Salz, Vitamin D, Eisen und Konflikt ohne horizontales Überlaufen bedienbar. Über die Pfeiltasten des Ballaststoffreglers wurden 2.500 kcal erreicht. In der Browserkonsole wurden bei diesem Durchlauf keine Fehler gemeldet.
- Im Browser exportierte CSV des vegetarischen Standardtags, Fachansicht, in Python mit UTF-8-BOM und Semikolon als Feldtrenner eingelesen. Alle 19 Zeilen einschließlich Kopfzeile entsprachen dem Ergebnis von `csvRows()` unter Node. Die Datei enthält ausschließlich das synthetische Standardbeispiel und wird nicht versioniert.
- Die acht neuen Gruppen in [test-quellen.js](../test-quellen.js) unterscheiden Vertragsverletzungen von offenen [Befunden B1 bis B3](Projektstand.md). Der Build prüft zusätzlich die neun Prüfsummen des Materia-Manifests. Die Offline-Datei und das Quellenregister sind inhaltlich unverändert.

### Vom Lebensmittel zum Export

| Prüfschritt | Beobachtung |
|---|---|
| T-BLS · Apfel roh, BLS 4.0, F110100 | ENERCC 58 kcal und PROT625 0,424 g je 100 g. Bei 150 g berechnet Materia 87 kcal und 0,636 g. HTML und CSV zeigen 0,6 g. Vitamin D ist hier numerisch null. Beim Karpfen T501100 fehlt ein Vitamin-D-Wert. Schwarztee N630000 führt bei Protein die Spur TR. |
| T-TAG · Vegetarischer Standardtag | `BLSIndex` ordnet die Komponenten zu. `sum()` summiert die Beiträge über `Materia.contribution`. 2.075,85 kcal und 80,6803 g Protein werden zu 2.076 kcal und 80,7 g. Im Wochenmodus wird über sieben Tage gemittelt. |
| T-TAG · Verbrauch | 40 Jahre, 70 kg, 175 cm, niedrigste Aktivität, BMI 22,9. [DGE-Energie-FAQ, Fragen 6 und 7](https://www.dge.de/gesunde-ernaehrung/faq/energiezufuhr/). Weiblich 1.414,6888 × 1,4 = 1.980,56432 kcal. Männlich 1.655,8398 × 1,4 = 2.318,17572 kcal. Rundung im Modell auf 1.980 bzw. 2.320 kcal. |
| T-PROT · Vergleich | `materiaRules` liefert Wert und Typ, `tagged` ergänzt die Basis. `nutrient` und `refstr` verwenden dieselben Referenzen. Bei 64/65 Jahren ändern sich DGE-Typ und Wert von 56 auf 70 g. 58,1 g EFSA und 80,7 g Zufuhr bleiben gleich. |
| T-FASER · Typ 2 und Simulation | 2.075,85 × 14 / 1.000 = 29,0619 g. Mit zusätzlich 150 g Apfel 30,2799 g. Anzeige und CSV zeigen 29,1 bzw. 30,3 g. Die feste Tagesmarke bleibt bei 35 g. Ein Aktivitätswechsel verändert nur den geschätzten Verbrauch. |
| T-KLIN · CKD und Sarkopenie | Keine persönliche Proteinmarke in Übersicht, Simulation und beiden Referenzspalten der CSV. Abweichung im direkt aufgerufenen Artikel siehe B1. |
| T-SALZ, T-D, T-FE | Operatoren, Umrechnung, Sicherheitsmarke, Referenzgruppen und fehlende Voraussetzungen siehe [Quellenmatrix](Quellenmatrix.md). |

### Reproduzierbare Versionskontrolle

| Datei des Übergabestands | SHA-256 |
|---|---|
| Originalarchiv BLS (lokal) | `12b7a6ba62807ec9b301eb276f897dc85f99b2292311618dec3749a12d984c91` |
| BLS-Datenmappe im Archiv | `524bbefe25b691f5cb3de7a9f3e27fa2967aebfeabf217d99414ba7806e78c60` |
| index.html | `007cb59c48c5d1bc5b9abf433d381d0d33934992eea82fb66c029decedb53422` |
| docs/quellen.json | `572f26d8952c6c13951a969533d5a0d699e5e35b787e1e297b66b84a5e8c6003` |

Offen bleiben insbesondere physische Mobilgeräte, Screenreader, Zoom, ein vollständiger Test auf Datenabfluss und Browser-Wiederherstellung, alle übrigen Profile und die ärztliche Freigabe. Die Browserstichprobe ist keine vollständige Abnahme.

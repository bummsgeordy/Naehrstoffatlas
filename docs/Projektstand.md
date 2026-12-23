# Projektstand am 23. Dezember 2026

**Arbeitsprobe 0.7.1 für Erwachsene. Fachliche Freigabe offen.** Der Atlas vergleicht geschätzte Zufuhr und Referenzwerte. Die erste Prüfung betrifft Protein, Ballaststoffe, Kochsalz, Vitamin D und Eisen. Die restlichen Hauptzeilen, Modellpläne, Portionsgrößen und Sondergruppen benötigen eigene Prüfungen.

[Quellenmatrix mit 52 Einträgen](Quellenmatrix.md) · [Prüfbuch](Pruefstand.md) · [Quellenpflege](Quellenpflege.md) · [Testfälle](../test-quellen.js)

## Technische Befunde vor einer öffentlichen Nutzung

Die drei Hinweise im Testlauf sind reproduzierbare Befunde des übernommenen Stands. Sie ändern die Berechnung nicht. Die folgenden Abnahmekriterien beschreiben die gewünschte Korrektur. Ein einzelner erfolgreicher Build ersetzt die Kontrolle dieser Fälle nicht.

| Priorität | Reproduktion und Auswirkung | Abnahme für den nächsten Schritt |
|---|---|---|
| **1 · B1** | Mit Nierenkrankheit und Sarkopenie sperren Analyse, Vergleich und CSV das Proteinziel. Ein Direktaufruf von `#protein` zeigt über `wider()` und `compare()` neben der aktuellen Zufuhr das gesunde Ersatzprofil mit 70 kg und 70 Jahren. Der Vergleich ist als gesund beschriftet, verliert aber den Konflikthinweis. | Konflikthinweis auch über Direktlink und Zurücknavigation. Keine Gegenüberstellung der eigenen Zufuhr mit einem Ersatzprofil. Ein unabhängiger Lehrfall darf nur eigene Beispieldaten verwenden. |
| **1 · B2** | Bei 43 BLS-Zeilen steht für Natrium ein Platzhalter und für Salz eine Zahl, davon 33-mal null. Bei 100 g Kaktusfeige roh (`F556100`) meldet die CSV für Natrium eine offene Teilsumme, für Salz 0 g. `materia/lebensmittel.js` projiziert die beiden Felder separat. | Die Herkunft der berechneten Salzwerte bei fehlenden Angaben oder Messgrenzen klären. Unsicherheit in Anzeige, Simulation und Export durchreichen. Echte Null, Rundung, Spur und fehlende Angabe getrennt testen. BLS-Original unverändert lassen. |
| **2 · B3** | Bei 40 Jahren nennt `basis.js → locator()` für Vitamin D die Protein-Alterszeile 25 bis unter 51 und eine Geschlechtsspalte. Die [DGE-Tabelle](https://www.dge.de/wissenschaft/referenzwerte/vitamin-d/) hat eine gemeinsame Zeile 15 bis unter 65 und keine solche Spalte. | Stoffbezogene Fundstelle mit Fußnote c für 19, 40, 64 und 65 Jahre in Dialog, Fachansicht und CSV prüfen. Der Zahlenwert bleibt gleich. |

Weitere technische Beobachtungen betreffen die doppelte Proteinformel im Artikel und die Rundung nahe einer Grenze. 5,749 g können als 5,75 g erscheinen, während der Vergleich noch mit dem ungerundeten Wert rechnet. Grenzfälle benötigen einen zusätzlichen Hinweis oder mehr sichtbare Stellen. Die aktuelle Diagnose zu B2 belegt eine Uneinheitlichkeit im Datenweg. Sie beweist keinen Fehler des MRI.

## Fachliche Entscheidungen

1. **Salz** · Zuerst klären, wie die mitgelieferten Salzäquivalente bei unbekanntem Natrium verwendet werden dürfen. Bis dahin empfiehlt sich eine sichtbare Unsicherheit für beide Größen. Das Beispiel sollte ausdrücklich „zusätzliches Salzäquivalent“ sagen, solange es die Zugabe nicht wie das konkrete BLS-Lebensmittel berechnet.
2. **Typ-2-Diabetes** · Die ADA-Ausgabe 2027 als eigene Fassung nachprüfen. Die Zahlen bleiben, die Stellen wechseln von 5.20 auf 5.19 und von 5.24 auf 5.23. Empfehlung, DOI und Jahr gemeinsam umstellen. Den klinischen Vorbehalt bei Natrium bereits neben der Marke sichtbar machen. Die DDG-Beratungsgröße zunächst als Erläuterung zur europäischen Tagesangabe aufnehmen.
3. **Eisen und Vitamin D** · Zeitfenster nach einer Geburt und unklare Gruppen vor einer persönlichen Zuordnung klären. Für die spätere Sicherheitsanzeige Eisen und Vitamin D getrennt behandeln. Für Eisen liegt ein EFSA-Sicherheitsniveau vor, für Vitamin D ein UL in Vitamin-D-Äquivalenten. Unbekannte Präparate lassen keine Aussage zur vollständigen Gesamtzufuhr zu.
4. **Prüfverantwortung** · Fachlich verantwortliche Person, Änderungsdatum und Freigabe je Regel festhalten. Der vorliegende Abgleich ist eine Arbeitsgrundlage.

## Redaktion und Ausbau

- Den Unterschied zwischen einer Menge aus der Tabelle und einer vom Atlas berechneten Menge auch im Export kurz erläutern. Gleich große Marken aus zwei Quellen weiter getrennt benennen.
- Beim vegetarischen, veganen und gemischten Menü die Modellannahmen pro Zutat dokumentieren. Eine belastbare Einordnung als übliche Kost in Deutschland steht aus.
- Zuerst die Befunde oben bearbeiten und die fünf Beispiele fachlich abnehmen. Anschließend die übrigen Referenzen für gesunde Erwachsene prüfen, danach vegetarische und vegane Kost, Sport und Gewichtsreduktion. Klinische Gruppen, Schwangerschaft und Stillzeit, Minderjährige sowie Resorptionsstörungen folgen mit getrennten Freigaben.
- Materia bleibt versioniert im Atlas. Foodie und die Übernahme von Angaben zwischen Anwendungen sind getrennte Vorhaben. Vor einer öffentlichen Website bleiben Datenschutz, Impressum, Nutzungsrechte, Barrierefreiheit und eine eigenständige Veröffentlichungsentscheidung offen. Kein laufender Quellencheck.

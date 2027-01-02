# Prüfbuch · 0.43.1 · 2. Januar 2027

[Lehrbeispiele, Belege und Prüfumfang](Lebensmittelvergleich.md) · T-FETTSAEUREN und T-HERKUNFT prüfen die Hinweise im Kontext. T-PRAEPARATE umfasst auch den Import aus Version 0.43.0.

## 0.43.0 · 31. Dezember 2026

[Abnahme P0 und P1](Materia-Abgleich.md) · [Roadmap](Roadmap-2026-12-31.md)

- Die Zuordnung von 223 Regelkennungen zu 74 Testgruppen ist vollständig. Die Ernährungstabelle, ihre Berichtigungen, der Vergleichskatalog und die medizinischen Regeln sind unverändert. Die unabhängige Zweitprüfung bleibt offen.
- Atlas und Foodie in Chromium und WebKit über den vorherigen Offline-Stand aktualisiert. Ein im bisherigen Atlas gespeichertes Testprotokoll mit 280 mg Magnesium und 120 mg aus einem Präparat ergab anschließend ohne Netz wieder 400 mg. Alte Dateien mit unpassender Kennung oder verfälschtem Datenstand wurden abgewiesen.
- Bei unvollständigen Tagen und gesundheitlichen Einschränkungen wurden Teilsummen, Sperren, Ansicht, Simulation und Export geprüft. Im Zeitvergleich liefen die Tests für 45 Themen, Schriftvergrößerung und Tastatur. Die Kontrolle betraf Testprofile auf dem Rechner. Echte Gerätetests und unabhängige medizinische Prüfungen gehören nicht zu dieser technischen Abnahme.

## Frühere Prüfungen

[0.42.0 · Fleischersatz und sieben Verbindungen zu Foodie](Fleischersatz.md) · [0.41.0 · Fragen, Navigation, Süßstoffe und App-Wechsel](Fragen-und-Suessstoffe.md) · [0.40.0 · Präparate und Protokolle](Pruefbogen-040.md) · [Regelregister](Regelregister-040.md)

## Früherer Stand · 0.39.1

**Fassung 0.39.1 vom 31. Dezember 2026** · [Prüfung der 43 Lebensmittel](Umwelt-Prioritaet-4.md) · [Drei getrennte Materia-Bereiche](Materia-Abgleich.md) · [Umweltmodelle und 16 Entscheidungen](Umwelt.md) · [Fachprüfung zu 0.38.0](Materia-Fachpruefung.md)

## Prüfung von 0.39.1

- Alle 43 offenen Lebensmittel geprüft. 19 Einzelentscheidungen, 14 neue Vergleiche mit Frankreich und drei deutsche Klima-Näherungen. Für 26 der 43 fehlt weiterhin ein verwendbarer Wert. Im gemeinsamen Modell sind 68 französische Datensätze je Ausgabe enthalten. Die 65 verwendbaren Foodie-Zuordnungen, fünf reinen Detailhinweise und der separate Lehrfall verwenden einzelne Modelle mehrfach.
- Alle 15.232 Zahlen für 16 Wirkungen mit je einem Gesamtwert und sechs Phasen in zwei Ausgaben mit den vier Originaldateien abgeglichen. In 3.2 weicht bei fünf Modellcodes außerhalb des Auszugs die Zahl vorangestellter Nullen ab. Die verwendeten Kennungen stimmen exakt überein. Der deutsche Auszug ist unverändert. Drei mit eigener Prüfsumme versehene Beispiele verwenden vorhandene Kategorien. Keine zusätzlichen Ressourcenwerte.
- Beide Apps vergleichen 350 französische Felder und die 27 neu begründeten Lücken für Frankreich. Die Prüfsummen für Ernährung und Referenzwerte sind unverändert. Beispielportion 0,5 g Pfeffer, Eingabe per Komma und Punkt, Rückkehr über Direktlink, gesperrte Varianten und fehlende Werte getestet.
- Chromium und WebKit, 320 bis 1.280 Pixel, vergrößerte Schrift, Tastatur und axe-core. Offline-Neuladen in Chromium. Kein Test auf einem physischen iPhone.

## Prüfung von 0.39.0

- Beide Ausgaben aus vier geprüften ADEME-Dateien rekonstruiert. 53 Modelle je Ausgabe, 16 Wirkungen und je sechs Phasen. Portionsverdoppelung, negative Zahlen, Zuordnungsfehler und unbekannte Werte getestet.
- Beide Websites gegen identische Bereichsstände geprüft. Ein Protokoll aus 0.38.0 hat dieselbe Nährstoffbasis. Die neue Gegenprobe prüft die Tomatenrechnung in beiden Apps und in beiden Ausgaben sowie 270 französische Portionsfelder.
- Atlas mit Quellenmatrix und Offline-Test. Foodie mit 75 Seiten, 35 Rezepten, 201 Offline-Dateien, Tastatur, 320 bis 1.280 Pixeln, normaler und großer Schrift, Chromium und WebKit. Der lokale Browsertest ersetzt keine Prüfung an einem physischen iPhone.

## Ergänzung vom 28. Dezember 2026 · Umweltwerte bei Foodie

Die Materia-Ansicht verlinkt auf die Erläuterung bei Foodie und den ifeu-Bericht. Das [gemeinsame Modul](Materia-Abgleich.md) bringt keine ifeu-Tabelle in die Atlas-App. Geprüft wurden der Build mit Quellenprüfung, der gemeinsame Datenabgleich und die Darstellung von 320 bis 1.220 Pixeln in Chromium und WebKit, auch mit größerer Schrift. Die automatisierten Barrierefreiheitsprüfungen liefen bei 390 und 1.280 Pixeln. Tests mit betroffenen Nutzern stehen aus.

## Prüfung von 0.38.0

- Regelstand r7, Katalog 2026-12-28.1. In beiden Projekten stimmt das Manifest überein. Das unveränderte BLS-Original enthält 7.140 Lebensmittel mit 138 Komponenten. Die Gegenprobe der 97 Foodie-Zeilen schließt Maßeinheiten und Herkunft ein.
- Neu sind Tests für die Grenzwerte des BMI einschließlich benachbarter Eingaben, den Trainingsvergleich ab 65, die Modellgewichte in beiden Referenzgruppen, medizinische Sperren, offene Aminosäuren und widersprüchliche Teilmengen. Der Übergangstest gegen 0.8.0 ist zusätzlich zum strikten Vergleich ausgeführt.
- Der Test für Protokolle prüft alle vier mit Prüfsummen gesicherten Vorversionen. Die ursprüngliche Fassung 0.37.1 bleibt im Archiv. Alte Eingaben werden neu ausgewertet. Das frühere Foodie-Profil mit dem BMI-22-Beispiel kann wieder geöffnet werden, ohne das frühere Eiweißziel zu setzen.
- Chromium und WebKit, lokale Datei, Offline-Start und automatisierte Barrierefreiheitsprüfungen liefen im vorgesehenen Testumfang durch. Foodie wurde zusätzlich bei 320 und 1.280 Pixeln für neun Lebensmitteldialoge samt CSV geprüft. Kein aktueller Test auf einem physischen Telefon.

## Prüfung von 0.37.1

- `python3 build.py --test --quellen`, `python3 zeitarchiv.py` und [strenger Abgleich mit Foodie](Materia-Abgleich.md) ohne Übergangsoption. Bestehende Protokolle einschließlich Version 0.37.0 bleiben zuordenbar.
- `node test-zeitvergleich.cjs` und `node test-zugang.cjs` umfassen zusammen 283 automatisierte Prüfungen mit axe-core in Chromium und WebKit, einschließlich schmaler und breiter Ansichten. Der Zeitvergleich funktioniert auch offline. Ein Praxistest mit VoiceOver auf dem iPhone steht für diese Fassung aus.

## Prüfung von 0.37.0

- [Fachlicher Abgleich beider Podcastfragen](Podcast-Einordnung.md) mit Trennung von Hörtipps und Studien, Bezug zu Lebensmitteln und Prüfung der Berichtigung bei Møller. Die Gesamtbewertung im [Wissensbereich](Wissen.md) und die persönlichen Berechnungen bleiben unverändert.
- `python3 build.py --test --quellen` prüft 215 Zuordnungen und 73 Testgruppen. [W07 und M26](Quellenmatrix.md) prüfen die verlinkten Fragen, die Portionen und den Buttertausch mit vier Alternativen. 652 Quellenschlüssel entsprechen 589 verschiedenen Adressen im Register.
- `python3 zeitarchiv.py` prüft 18 Versionen mit Namen und die veröffentlichten Fassungen 0.35.0 und 0.36.0 mit ihren jeweiligen Prüfsummen. Gültige Protokolle öffnen, unbekannte Stände und veränderte Prüfsummen werden abgewiesen.
- `node test-zeitvergleich.cjs` mit 124 Prüfungen in Chromium und 46 in WebKit mit axe-core. Die beiden Antworten sind über die Suche erreichbar. Tastaturfokus, Portionsvergleiche, Rückweg zum gewählten Beispiel, Quellenzuordnung, 320 bis 1.280 Pixel und 200 % Schrift sind mit erfasst. Ohne Netz funktionieren auch die neuen Inhalte und der Tausch in Chromium. Für den Aufruf externer Belege und Podcasts ist eine Verbindung erforderlich.
- Ergänzend wurde 0.36.0 aus Commit `158cfd7` lokal gebaut. In einem leeren Chromium-Profil ein Beispiel damit gespeichert, die App online auf 0.37.0 aktualisiert, im neuen Tab ohne Netz importiert und erneut exportiert. Außer der Atlas-Versionsnummer war der Inhalt identisch. Beide neuen Tabellen ließen sich offline öffnen.
- `node test-zugang.cjs` mit 34 Prüfungen bei 390 Pixeln und 79 bei 1.280 Pixeln. Sichtprüfung in WebKit und Chromium mit 320 und 390 Pixeln sowie mit 1.024 bzw. 1.360 Pixeln. Keine Prüfung auf einem echten iPhone mit VoiceOver.

## Prüfung von 0.36.0

- [Fachprüfung](Fachpruefung-036.md) mit den [16 Entscheidungen](Quellenmatrix.md), 35 DDG-Kästen, einem zusätzlichen Begleittext, 45 Themen im Zeitvergleich und den 82 zuvor offenen Evidenzfragen. Von 225 Fragen sind 118 bewertet, 76 offen und 31 entfallen. Zu allen offenen Fragen gehören jetzt eine begründete Einordnung und eine Fundstelle.
- `python3 build.py --test --quellen` prüft 215 Regelkennungen und 73 Testgruppen. Das Register enthält 632 öffentliche Quellenschlüssel mit 569 unterschiedlichen URLs. Mehrere Fundstellen können sich auf dieselbe Veröffentlichung beziehen.
- `python3 zeitarchiv.py` verifiziert 18 frühere Exportversionen über die Namen und zusätzlich 0.35.0 über die vollständige Prüfsumme. Die bekannten Dokumente öffnen, unbekannte Kombinationen werden abgewiesen. Der Katalog im Atlas ist getrennt von Lebensmittelbasis und Regelstand versioniert. Die Prüfung mit Foodie bleibt zurückgestellt.
- `node test-zeitvergleich.cjs` prüft die 45 Themen, den Wechsel der Fassungen, die neuen Fachbelege, DDG-Suche, Dateiwiederherstellung, Tastatur und große Schrift bei Breiten von 320 bis 1.280 Pixeln. Chromium und WebKit bestehen 116 bzw. 38 Prüfungen mit axe-core. In Chromium funktionieren Suche, Evidenz, Vergleiche, lokale Dateien, Analyse und Neuladen auch ohne Netz.
- `node test-zugang.cjs` besteht 34 Prüfungen bei 390 Pixeln und 79 bei 1.280 Pixeln mit axe-core 4.12.1. Die automatisierten Prüfungen ersetzen weder VoiceOver auf einem echten iPhone noch die unabhängige fachliche Einzelprüfung.

## Prüfung von 0.35.0

- `python3 build.py --test --quellen` prüft 215 Regelkennungen und 73 Testgruppen. Das Register enthält 588 Quellenschlüssel. Das sind keine 588 unabhängigen Publikationen. Die Einträge H04 bis H11 der [Quellenmatrix](Quellenmatrix.md) verknüpfen die neuen Tests mit den Fundstellen.
- `python3 zeitarchiv.py` vergleicht sieben historische Manifeststände und 18 Protokollfassungen mit den Git-Objekten. Der Import prüft die dazu passenden Versionskombinationen anhand synthetischer Dateien. `pruefe-errata.py` verglich die sieben Listen des [Korrekturdokuments](BLS-Korrekturen.md). Das Rohdatenmodul bleibt identisch. Mengen aus früheren Prüfungen im Prüfbuch beziehen sich jeweils auf die damalige Rechenfassung.
- T-ZEITPROFIL prüft 45 Themen für 120 Kombinationen aus Geschlecht, Alter, Kostform und Zeitraum. 1.296 passende Vergleiche stimmen mit den Einzelbeiträgen überein. In 4.104 Fällen erklärt die App die fehlende Vergleichbarkeit. Diese Zahlen sind technische Prüffälle und keine Stichprobe von Menschen.
- [Zeitvergleich](Zeitvergleich.md) mit 45 Themen, den vier Jodkombinationen, geänderten Einheiten, ungeeigneten Profilen, unvollständigen Tagen und alten Dateien. Die persönliche Rechnung, Lebensmittelliste und der Export dürfen durch einen Wechsel im Zeitvergleich nicht verändert werden.
- Nach dem Build `node test-zeitvergleich.cjs` mit Playwright in Chromium und WebKit, über `CHROMIUM_PATH` wahlweise mit vorhandenem Chromium. 103 und 25 Prüfungen mit axe-core. `node test-zugang.cjs` ergänzt 34 und 79 in Chromium. Insgesamt 241 teilweise überlappende Prüfsituationen ohne gemeldeten Regelverstoß. 320 bis 1.280 Pixel, vergrößerte Schrift, Tastatur, Zurück, Quellenhinweis, Dateivorschau und Offline-Start in einem neuen Tab mit Neuladen in Chromium.
- Zusätzliche Stichproben mit synthetischen Daten in Chromium und WebKit betrafen die bisherige Erfassung, Analyse, medizinische Sperren, Dateien und Quellen. [Gegenprobe mit Foodie](Materia-Abgleich.md) im Übergangsmodus. Gleichstand erst nach Übernahme der neuen Materia-Fassung in Foodie.
- Offen bleiben der Test mit VoiceOver am echten iPhone, die Verständlichkeitsprobe mit unabhängigen Personen und die fachliche Freigabe neuer Belege. Automatische Prüfungen belegen weder medizinische Richtigkeit noch vollständige Barrierefreiheit.

## Prüfung von 0.34.0

- Quellen und Rechenwege, Beispiele, Leitlinien, Evidenz, Belege und Technik haben eigene Ziele. Tests prüfen die Erreichbarkeit der Lehrbeispiele, eindeutige Quellenadressen, die vollständige Zuordnung der Wissensbelege und die Verknüpfungen zu Menge und Inhalt der Analysezeilen. Keine Änderung der Berechnungen.
- Nach `python3 build.py --test --quellen` lässt sich optional `node test-zugang.cjs` ausführen. Dafür werden Playwright mit Chromium und axe-core in der Testumgebung benötigt. `CHROMIUM_PATH` kann auf einen vorhandenen Browser zeigen. Die Prüfung verwendet nur Beispieldaten, blockiert externe Anfragen und verändert die Web-App nicht.
- axe-core 4.12.1 meldete in Chromium bei 390 Pixeln in 34 und bei 1.280 Pixeln in 79 Prüfungen keine Regelverletzung. Die Prüffälle überschneiden sich. Geprüft wurden die hinterlegten Regeln der Stufen A und AA bis WCAG 2.2 und zusätzliche Empfehlungen. Die Desktopprüfung umfasst die 37 Lehrbeispiele und die vollständig geöffnete Fachansicht.
- Weitere lokale Proben in Chromium und WebKit umfassten Tastaturbedienung, Schließen eines Dialogs mit Escape, Fokusrückgabe, Zurück mit Suchbegriff, Gesamtschalter und Schriftvergrößerung auf 200 % bei 320, 390, 768 und 1.280 Pixeln. In Chromium zusätzlich erzwungene Systemfarben und reduzierte Bewegung simuliert.
- Die Proben belegen keine vollständige Konformität. Die Sprachausgabe auf realen Geräten, alternative Eingabegeräte und das Verständnis der Fachbegriffe brauchen eigene Tests.

## Prüfung von 0.33.0

T-EINGABE prüft zusätzlich die 45 Themenseiten, Portionswerte, unabhängige Kopien von Etikettangaben, Rückgängig sowie die Unterscheidung zwischen null, fehlender Zufuhr und einer Überschreitung. Bei unvollständigen Tagen und ausgesetzten Zielen darf die Kurzansicht keine Unterschreitung ausweisen.

Lokale Durchläufe in Chromium und WebKit mit Testprofilen prüfen die Kategorien, Suchziele, Zurück mit Leseposition, Mehrfachauswahl, Löschkorrektur, Wochenkopie, Fehler an Menge und Körpergröße, Vorschau, Kurzüberblick, Filter, Tastatur und schmale Ansichten mit doppelter Schrift. Auf dem iPhone bleiben Touchbedienung mit Bildschirmtastatur, lokales Öffnen und Offline-Update als Praxistest.

## Prüfung von 0.32.0

T-EINGABE prüft Beispielstart, Kostformen, Änderungen der Tagessumme, eine leere eigene Liste und manuelle Werte. Lokale Tests in Chromium und WebKit mit synthetischen Eingaben decken außerdem den Wechsel zwischen Tag und Woche, Tastatur, Lebensmittelsuche, Speichern und Wiederöffnen, Rückkehr aus der Analyse, Zurücksetzen und doppelte Schriftgröße ab. Der Praxistest dieser Erfassung auf einem echten iPhone steht aus.

## Prüfung von 0.31.0

[Analyse mit Quellenzeile](Standardansicht.md) · T-ANSICHT und T-SKALA prüfen die Aufteilung in beiden Ansichten, identische Mengen und den Zugang zu zusätzlichen Referenzen. In Chromium und WebKit wurden mit synthetischen Beispielen die Breiten von 320 bis 1.920 Pixeln, doppelte Schriftgröße, Tastatur, Dialoge, Vorschau, Krafttraining, Zielkonflikt und unvollständige Tage geprüft. Ein Test dieser Version auf dem iPhone steht aus.

## Prüfung von 0.30.1

Bei Muskelaufbau und bestätigtem Krafttraining erläutert „Herleitung und Quellen“ die zum Daumen passende Einschätzung von rund 1,6 g/kg. T-ZIELE prüft beide Trainingsumfänge und schließt die versehentliche Anzeige des allgemeinen Texts zum Mindestmaß aus.

## Prüfung von 0.30.0

[Persönliche Ziele](Persoenliche-Ziele.md) abgenommen. Daumen bei bestätigtem Krafttraining mit und ohne mehr als fünf Stunden Sport, Abwahl, Quelle, medizinische Sperren und unveränderte Zufuhr geprüft. 207 Regel-IDs und 65 Testgruppen einschließlich T-ZIELE. Geprüft sind gleiche Eingaben bei Zielwechsel, allgemeine und sportbezogene Werte, medizinische Ausnahmen, Wochenansicht, fehlendes Eiweiß bei manueller Eingabe, Export und Foodie-Abgleich. Chromium und WebKit mit 320, 390 und 1.280 Pixeln, Tastaturwechsel und Quellenfenster. Konfliktdialog zusätzlich mit verdoppelter Schriftgröße. Kein physisches iPhone.

Vorherige Veröffentlichung [0.29.1 auf GitHub Pages](https://github.com/bummsgeordy/Naehrstoffatlas/actions/runs/51771325741). Alle sieben veröffentlichten Dateien stimmen mit dem geprüften Stand überein.

## Prüfung von 0.29.1

Abgenommen. 206 Regel-IDs und 64 Testgruppen, einschließlich T-MITTEL. Tage ohne Menge, Tage mit fehlenden Mahlzeiten, fehlende Nährstoffgehalte, Dateiübernahme, CSV, Tausch und Hinzufügen mit beiden Durchschnitten geprüft. Tastaturwechsel und Rückwechsel in Chromium und WebKit, 320, 390 und 1.280 Pixel. Kein physisches iPhone. Foodie-Gegenprobe bestanden.

## Lokale Prüfung von 0.29.0

205 Regel-IDs und 63 Testgruppen, einschließlich T-KONFLIKT und T-LUECKEN. Abgleich mit Foodie bestanden. Chromium und WebKit mit 320, 390 und 1.280 Pixeln. Geprüft wurden beide neuen Fragen, der Wechsel des freiwilligen Häkchens pro Tag per Tastatur, zwei von sieben erfassten Tagen und ein rein fiktiver Konflikt einschließlich Tastaturaufruf des Dialogs und doppelter Grundschrift. Kein Test auf einem physischen iPhone. Die veröffentlichte Version bleibt [0.28.2](https://github.com/bummsgeordy/Naehrstoffatlas/actions/runs/51769392282), alle sieben Dateien mit dem lokalen Veröffentlichungspaket abgeglichen.

## Prüfung von 0.28.2

[Protein individuell planen und Schwangerschaftsdiabetes](Quellen-und-Zielkonflikte-028.md) abgenommen. 203 Regel-IDs, 61 Testgruppen, 509 Quellenschlüssel. Abgleich mit Foodie bestanden. Chromium und WebKit mit 320, 390 und 1.280 Pixeln, einschließlich Blutzuckertabelle und Schutzfunktion. Kein Test auf einem physischen iPhone. SHA-256 index.html f9954bd43eb2f358ab63b9a2494b96eb54dbed61b85c834f62d5e1f35b704e03.

## Prüfung von 0.28.1

- [Drei Themen abgenommen](Ernaehrung-und-Aufnahme.md). Schutzfunktion und Veröffentlichung freigegeben.
- `python3 build.py --test --quellen` hat 203 Regel-IDs, 61 Testgruppen und 508 Quellenschlüssel geprüft. T-AUFNAHME erfasst die drei Sprungziele, Quellenzugang über die Erklärungen, Behandlungshinweise und Schutzregeln bei fünf Profilkombinationen. Keine persönliche Referenz in Vorschau und Export. `node abgleich-foodie.cjs` bestanden.
- Lokale Browsertests mit Chromium und WebKit, 320, 390 und 1.280 Pixel. Die drei Abschnitte, Profil und Analyse blieben ohne horizontalen Seitenüberlauf. Quellen geöffnet und zusätzlich bei doppelter Grundschrift überprüft. Wechsel zur Eiweißerklärung und zurück, Tastatursprung aus der Analyse und Wiederherstellung der Marker nach Abwahl geprüft. Kein Test auf einem physischen iPhone.

- T-SCHUTZ prüft die unveränderte Zufuhr und ausgesetzte Zielwerte bei acht Profilen in beiden Ansichten, Vorschau, Export, manueller Erfassung und lokalen Dateien. In beiden Browsern auch den Wechsel in der Schwangerschaft, den Link zur Warnung mit der Tastatur und die Wiederherstellung der passenden Werte nach Abwahl geprüft.
- SHA-256 für `index.html` ist `e6ee9205db878ce0a43694dc23ed02925fb6abaf5cb704369787d3a33a28c090` und für `docs/quellen.json` `cbac0f837a9599032626cd81cabce0f378c6e705116b54db4087d800f7d666c2`.

## Prüfung von 0.27.0

- [Schwangerschaft und Stillzeit](Lebensphasen.md) für die FAQ und die persönliche Analyse zur Veröffentlichung nach den Tests freigegeben. Eine unabhängige fachliche Gesamtprüfung steht aus.
- `python3 build.py --test --quellen` mit 199 Regel-IDs, 59 Testgruppen und 500 Quellenschlüsseln. T-PHASEN prüft beide Phasen, Drittel, Phytat, Stillumfang, die Altersgrenze bei Calcium, DHA im Fisch, Koffein als Obergrenze, fehlende Werte, Sperren, Export und das Wiederöffnen einschließlich 0.26.0. Bei identischem Protokoll bleiben die Mengen erhalten.
- `node abgleich-foodie.cjs` mit Foodie `31da22f`. Acht Grundprofile, 16 Kombinationen mit und ohne Sport, 97 Lebensmittel mit je 138 Komponenten und die weiteren Vergleichsfälle bestanden. Die Phasenmarker sind eine Erweiterung des Atlas. Für Foodie wurde keine Phasenberechnung vorausgesetzt.
- Lokale Browsertests mit synthetischen Daten in Chromium und WebKit, 320, 390 und 1.280 Pixel. Eingabe, sechs vorgezogene Zeilen, keine doppelten Zeilen, Quellenfenster und Escape, alle Details öffnen, FAQ zusätzlich mit doppelter Grundschrift, aktueller Schwangerschaftsdiabetes, Stillzeit, manueller Koffeinwert und Rückkehr zum Grundprofil. Kein horizontaler Seitenüberlauf in diesen Ansichten. Ein physisches iPhone wurde für diese Fassung nicht getestet.
- SHA-256 für `index.html` ist `79c14af31b1c5c458b5c955edbbb35107b946bbb9dceacbc583f2dc0276f1853` und für `docs/quellen.json` `47f44432a120e5c44a5398b80f023167b204b0980e6ba5f608d6faaf004bc49e`.

## Fachlicher Stand und Freigabeumfang

- **[Vitamin B12](Vitamin-B12.md)** habe ich am 23.12.2026 fachlich abgenommen. Diese Entscheidung aktualisiert den offenen Stand aus dem Prüfprotokoll zu 0.8.6.
- Ich habe am 23.12.2026 den [Folat-Wochenvergleich und die Folsäureumrechnung](Folat-und-B2.md) des Standes 0.9.1 abgenommen. Die neue Präventionsinformation bleibt separat zu prüfen. T-FOLAT prüft zusätzlich die Möhrenwoche und alle sechs Kombinationen von Folsäuremenge und Einnahmezeit. T-BZWEI prüft die unveränderte Zufuhr mit 50 und 51 Jahren und die Kennzeichnung gleicher gerundeter Werte bei fehlendem Reisdrink-Beitrag.
- Ich habe die [B2-Grundlagen](Folat-und-B2.md#vitamin-b2) aus 0.9.2 am 23.12.2026 fachlich abgenommen. Die zusätzliche IOM-Perspektive bleibt gesondert zu prüfen.
- Ich habe den [Jodsalzvergleich](Jod.md) aus 0.9.3 am 23.12.2026 fachlich abgenommen. Die Ergänzung zu Schwangerschaft, Stillzeit und Schilddrüsenerkrankungen bleibt zur Durchsicht.
- Die [Zink-Grundlagen](Zink.md) aus 0.9.4 sind abgenommen. Die Ergänzungen aus 0.10.0 zu IOM bei Zink, [Selen](Selen.md), [Protein und Sport](Protein-und-Sport.md) und den USA sind für die Veröffentlichung übernommen. Das ist keine fachliche Gesamtfreigabe.
- Am 23.12.2026 habe ich [Calcium und Magnesium](Calcium-und-Magnesium.md) einschließlich der Aussage zur Frakturprävention abgenommen. Die individuelle Planung bei Calcium ist farblich hervorgehoben.

- Die bisherigen Beispiele zu [Kalium und Phosphor](Kalium-und-Phosphor.md) sowie die Gestaltung zu Materia und Mako habe ich am 23.12.2026 freigegeben.

- [Natrium und Wasser](Natrium-und-Wasser.md) aus 0.14.0 sind fachlich abgenommen. Die Ergänzung zur Flüssigkeitsregulation ist im Fachblatt dokumentiert.

- [Vitamin K und Cholin](Vitamin-K-und-Cholin.md) aus 0.19.0 sind am 23.12.2026 fachlich abgenommen.

- [Kupfer und Mangan](Kupfer-und-Mangan.md) aus 0.20.0 sind am 23.12.2026 fachlich abgenommen.

- [Chlorid, Molybdän und Chrom](Chlorid-Molybdaen-Chrom.md) aus 0.21.0 sind am 23.12.2026 fachlich abgenommen.

- [Kohlenhydrate und Fett](Kohlenhydrate-und-Fett.md) aus 0.22.0 sind am 24.12.2026 fachlich abgenommen.

- Die [Diabetesergänzungen](Kohlenhydrate-und-Diabetes.md) aus 0.24.0 und [Zucker und Fettsäuren](Zucker-und-Fettsaeuren.md) aus 0.23.0 sind am 25.12.2026 fachlich abgenommen.

## Prüfung von 0.26.0

- [Omega-3](Omega-3.md) einschließlich Präparaten, Sicherheit und Daumen fachlich abgenommen. Veröffentlichung einschließlich [Ernährung im Alltag](Alltagswissen.md) freigegeben. Die ergänzenden Sicherheitstexte sind keine eigenständig abgenommenen Therapieregeln.
- `python3 build.py --test --quellen` mit 198 Regel-IDs, 58 Testgruppen und 469 Quellenschlüsseln. `node abgleich-foodie.cjs` mit Foodie 31da22f bestanden. T-OMEGA prüft beide Mengen, drei Fischarten, zwei Häufigkeiten, die Öle, Getränke, Nachweisgrenze, Wissensabschnitt und Rückwirkungen auf die Erfassung. Der Daumen teilt die Linie bei 250 mg und entfällt bei fünf Sonderfällen. T-ALLTAG prüft alle 45 Themen und die drei Portionen mit je 100 kcal.
- Chromium und WebKit mit 320, 390 und 1.280 Pixeln, Omega-3 zusätzlich mit doppelter Grundschrift bei 1.280 Pixeln. Keine horizontale Überbreite. Daumendialog, Nährstoffdichte, Portionswechsel, Tastatur, Studiendetails, Rückwege zur Schwangerschaftsfrage aus Omega-3 und Folsäure geprüft. Keine Prüfung auf einem echten iPhone in diesem Durchgang.
- Web-App `c01d3d9cb133cfe0a022`. SHA-256 für index.html `d273aa87f1527026dfb40d0913a777c29769c6f76eacd3911bf19dd302b66447` und für docs/quellen.json `3e5e4e482fcf0b531a9cf45c151d487865b76e6bb33d357f81704ac31bf64d15`.

## Prüfung von 0.25.0

- [Omega-3](Omega-3.md) · „Was liefern Pflanzen und Fisch?“ am 25.12.2026 fachlich abgenommen. Die ergänzende Prüfung der Präparate und Sicherheitsangaben folgte in 0.26.0. T-OMEGA prüft neun Kombinationen aus Pflanzenquelle und Tagesenergie und sechs aus Fischart und Häufigkeit, ferner Rundung, Nullwerte und Datenlücken.
- `python3 build.py --test --quellen` mit 195 Regel-IDs, 57 Testgruppen und 430 Quellenschlüsseln. `node abgleich-foodie.cjs` mit Foodie 31da22f und 97 × 138 Komponenten bestanden.
- Desktop mit 1.264 Pixeln, 768, 390 und 320 Pixel sowie 640 und 320 Pixel mit doppelter Schrift ohne horizontales Überlaufen. Tastatur, Abkürzungsdialog, Lebensmitteldetails und Rückweg zur Analyse geprüft. Kein physisches iPhone.
- Web-App `a965693a3c2049a7375b`. SHA-256 für index.html `b3c58b00ab8e326155d99ceeeef9007b39668e6a67cb19a210ab9e14bc525ad9` und für docs/quellen.json `4002aeb6ad0d920b9d7a3b13807244bf2aea41a6bd9663be1551f940e7702c9d`.

## Prüfung von 0.24.0

- [Kohlenhydrate und Diabetes](Kohlenhydrate-und-Diabetes.md) liegt zur fachlichen Abnahme vor. T-KHDIABETES prüft fünf Sprungziele und die Messwerte für Gestationsdiabetes ohne Insulin in beiden Einheiten.
- `python3 build.py --test --quellen` mit 192 Regel-IDs, 56 Testgruppen und 424 Quellenschlüsseln. `node abgleich-foodie.cjs` mit Foodie a178db2 und 97 × 138 Komponenten bestanden.
- Bei 1.264 × 985 Pixeln sind Hinweis und Artikel rund 1.100 Pixel breit. 320, 390 und 768 Pixel sowie 640 und 1.264 Pixel bei doppelter Schrift ohne horizontales Überlaufen. Pfeiltaste, Dialog, Fokus auf beiden Diabetesüberschriften und mobile Tabelle geprüft. Kein physisches iPhone.
- Web-App `e0102c3434c58663a462`. SHA-256 für index.html `ebee6e71955308a3806f7f7c6a268c455cfb81c82da319413604f7937f365895` und für docs/quellen.json `d128fbb09597b4a19a7ce408763f3aae112fe32cc231e1da8b72ca0b85edb2e6`.

## Prüfung von 0.23.0

- [Zucker und Fettsäuren](Zucker-und-Fettsaeuren.md) liegen zur Abnahme vor. T-ZUCKER prüft 24 Einstellungen des Beispielfrühstücks. T-FETTSAEUREN prüft 27 Kombinationen mit gleicher Energie je Tausch, die gemeinsame Skala und die ausgewiesene Datenlücke.
- `python3 build.py --test --quellen` mit 189 Regel-IDs, 55 Testgruppen und 419 Quellenschlüsseln. `node abgleich-foodie.cjs` mit Foodie e0d5adf und 97 gemeinsamen Lebensmitteln.
- Desktop, 320 und 390 Pixel, doppelte Schrift bei 320 Pixeln, Wechsel per Pfeiltaste, Abkürzungsdialog und Rückweg zur Frage nach freien Zuckern im Browser geprüft. Kein neuer Gerätetest am iPhone.
- Web-App `ada7e6b87c6f7f65d9c7`. SHA-256 für index.html `5056ba64b5d6a7a8f0675a561a66254021a06446771e80f3f2187e34ac64c624` und für docs/quellen.json `69b9cfd2e778088f1d426291b132ce40428bf1c576f543ee7420bfb3df2b4db8`.

## Prüfung von 0.22.0

- [Kohlenhydrate und Fett](Kohlenhydrate-und-Fett.md) liegen zur Abnahme vor. T-MAKRO prüft 30 Einstellungen des Tagesmodells und zwölf Portionsvergleiche einschließlich der Originalfelder, die Referenzmarker und die Trennung von persönlichen Angaben.
- `python3 build.py --test --quellen` mit 185 Regel-IDs, 53 Testgruppen und 415 Quellenschlüsseln. `node abgleich-foodie.cjs` mit Foodie 8769644 und 97 gemeinsamen Lebensmitteln nach Anpassung an die geänderte Sportauswahl in Foodie.
- Im Browser bei 320, 390, 740 und 1.280 Pixeln sowie mit vergrößerter Schrift geprüft. Bei 320 Pixeln nach Anpassung nochmals beide Auswahlzeilen sowie Tabellen bei normaler und doppelter Schrift geprüft. Kein neuer Gerätetest am iPhone.
- Web-App `31af7e9d9c15cf43e18a`. SHA-256 für index.html `8618f85cdbb1ddf8bc39e8e485b5d87fceccba05a7a0dcbbf30071f477f217ce` und für docs/quellen.json `25b5d5f274b21e6a3e0846f7a7f3183d71fdfc99f7806af43e1da011b0b8955c`.

## Prüfung von 0.21.0

- [Chlorid, Molybdän und Chrom](Chlorid-Molybdaen-Chrom.md) liegen zur Abnahme vor. T-ELEMENTE prüft unter anderem die Portionen, die gemeinsame Skala, die fehlenden Werte und die Referenzmarker.
- `python3 build.py --test --quellen` mit 182 Regel-IDs, 52 Testgruppen und 414 Quellenschlüsseln. `node abgleich-foodie.cjs` mit Foodie ba3a41d und 97 gemeinsamen Lebensmitteln.
- Im Browser bei 320, 390, 740 und 1.240 Pixeln sowie mit vergrößerter Schrift geprüft. Nach Korrektur der Skalenbeschriftung und der mehrzeiligen Verlinkung erneut auf schmalem Bildschirm kontrolliert. Tastatur, Portionswechsel und Rückweg zu den Fragen geprüft. Kein neuer Gerätetest am iPhone.
- Web-App `ea0b01ade5c1a260e765`. SHA-256 für index.html `10aec540b8c36fa1feadc815ff08d1305c36c16b89e5b9935ed42c0d25696220` und für docs/quellen.json `d274a35f8fd061e33fcc26d7320bda75475ef7b7756433190171c764407d3124`.

## Prüfung von 0.20.0

- [Kupfer und Mangan](Kupfer-und-Mangan.md) liegen zur fachlichen Abnahme vor. Die DDG-Nachdrucke vom Frühjahr wurden anhand der jeweiligen Erstveröffentlichung eingeordnet. Weiter offen ist der Dezember-Volltext.
- `python3 build.py --test --quellen` mit 179 Regel-IDs und 51 Testgruppen. 409 Quellenschlüssel. Lokaler Abgleich mit Foodie 787121b für 97 gemeinsame Lebensmittel und 138 Komponenten. 206 interne Ziele und Sprünge geprüft.
- Browser bei 320, 390 und 1.240 Pixeln, zusätzlich 740 Pixel bei 200 Prozent Schrift. Tastaturwechsel der Referenzgruppe, Brotvergleich mit 100 g, Abkürzungen und Escape. Keine horizontale Überbreite bei den geprüften Ansichten.
- Protokoll aus 0.19.0 mit 84 synthetischen Einträgen unter 0.20.0 erneut eingelesen. Alle Eingaben einschließlich der Profilangaben blieben identisch. Test der Dateifunktion auf einem echten iPhone weiterhin offen.
- SHA-256 der Offline-Datei `35227103efaf9faf16bc8dab7f2648fd935dc65e02cd3ad19bbb71ea7aba957a`. Quellenexport `d04a5672433456b0cff3ed8ccff0214dbb7dd56632d4da1dee42fc74b7fdf650`.

## Prüfung von 0.19.0

- Vitamin A und E sind abgenommen. Die bisherige App wurde auf einem iPhone erfolgreich verwendet. [K und Cholin](Vitamin-K-und-Cholin.md) bleiben abgenommen. Daumen bei bestätigtem Krafttraining mit und ohne mehr als fünf Stunden Sport, Abwahl, Quelle, medizinische Sperren und unveränderte Zufuhr geprüft. [Prüfumfang Medizin](Quellenpruefung-019.md).
- `python3 build.py --test --quellen` mit 176 Regel-IDs und 50 Testgruppen. 405 Quellenschlüssel. Erneuter lokaler Abgleich mit Foodie 4b1c2b6 für 97 gemeinsame Lebensmittel. Zusätzliche Tests im simulierten Dokument mit 204 Sprungzielen, Vorschau, Import, Zurücksetzen, manueller Eingabe und Kontrolle der Netz- und Webspeicheraufrufe.
- Browser bei 390 Pixeln mit synthetischem Wochenprotokoll, 84 Einträgen, Kontrollmenge 121 g und Konflikt bei Protein. Dateiauswahl, Übernahme, Download, Abkürzungsdialog und Schließen mit Escape geprüft. Bei 320 Pixeln Wechsel von Spinat zu Ei, Altersgrenze und zwei Cholinportionen. Bei 740 Pixeln und doppelter Schrift keine horizontale Überbreite bei Erfassung, K und Cholin. Desktop bei 1.240 Pixeln. Kein physischer iPhone-Test des neuen Dateidialogs.
- SHA-256 der Offline-Datei `4fc45699669e7d086ff1713452d4dadd02529ecc49ba5a233da298f9e72cc8b1`. Quellenexport `ab3c3a686d7dc60c4f7474b8680aed55a759f377bc8a8068e7b58676ea93553b`.

## Prüfung von 0.18.0

- Ich habe [B5 und Biotin](Vitamin-B5-und-Biotin.md) am 23.12.2026 abgenommen. Die [neuen Lehrfälle zu A und E](Vitamin-A-und-E.md) sind zur fachlichen Durchsicht veröffentlicht. Diese Einordnung bezieht sich nur auf die jeweiligen Beispiele.
- `python3 build.py --test --quellen` prüft 171 Regel-IDs in 46 Testgruppen sowie die PWA. T-AE prüft die beiden Vitamin-A-Felder, enthaltenes Retinol, Vitamin E, Alter, Geschlecht, Sicherheitsinformationen, Verlinkung und die Trennung von eigenen Eingaben. [Materia-Abgleich](Materia-Abgleich.md) mit 97 gemeinsamen Lebensmitteln bestanden.
- Lokal zusätzlich 202 interne Sprungziele, Portionswechsel und Modi im DOM geprüft. Im Browser Installationsdialog mit Escape, Vitamin A und Datenschutzsprung bei 390 px, Vitamin E mit Wechsel zu Sonnenblumenkernen und Männern bei 320 px, beide Beispiele bei 740 px mit doppelter Schrift und die Projektseite bei 1.240 px geprüft. Kein physisches iPhone, kein realer Mailversand.
- SHA-256 der Offline-Datei `60b5224758d6eeb6ceab100999757414ec671cf9f62b609fab649ac4c69965ee`. Quellenexport `6eec33ae3527616fecb1cfbe16bd07fefae5ffaec67a2726aa50363ff15c4c84`.

## Prüfung von 0.17.0

- Die [Lehrfälle zu B6 und Niacin](Vitamin-B6-und-Niacin.md) aus 0.16.0 habe ich am 23.12.2026 abgenommen. [B5 und Biotin](Vitamin-B5-und-Biotin.md) bleiben zur Durchsicht.
- T-PANTO prüft pro Nährstoff 16 Portionen, Referenzen, medizinische Sperren und den Biotinhinweis. T-KURZ prüft die Zeilen und Bedienelemente. Der Formularabgleich prüft zusätzlich die Eingabe der Körpergröße, BMI, leere Werte und Bereichsgrenzen.
- Das Größenfeld war im Ausgangsstand lokal sichtbar. Der konkrete Ausfall ließ sich nicht reproduzieren. Eindeutige DOM-Kennung und eigener Test für das Feld. Browserprüfung auf Desktop und bei 320 und 390 Pixeln sowie 200 Prozent Schrift bei 740 Pixeln. Kein physisches iPhone getestet.

## Prüfung von 0.16.0

- Die [Lehrfälle zu Vitamin C und B1](Vitamin-C-und-B1.md) aus 0.15.0 habe ich am 23.12.2026 abgenommen. [Vitamin B6 und Niacin](Vitamin-B6-und-Niacin.md) bleiben zur Durchsicht.
- T-BVIT prüft die Beiträge der Lebensmittel, die Referenzgruppen, die Abgrenzung der Obergrenzen und die Sperren. T-FAQ prüft die sechs Überschriften. T-EINSTIEG prüft auch die Phytatmengen.
- Browser bei 390 und 1.200 Pixel Breite, Tastatur, 200 Prozent Schrift bei 740 Pixel Breite. Alle sechs FAQ-Sprünge erreichen die passende Überschrift. Zusätzlich automatisierte Navigation, Dialoge, Portionswechsel, gemeinsamer Vergleich mit Foodie und Offline-Tests. Kein Test auf einem physischen iPhone.

## Prüfung von 0.15.0

- [Vitamin C und Vitamin B1](Vitamin-C-und-B1.md) zur Durchsicht. T-CB prüft beide Berechnungen. T-EINSTIEG prüft Hinweistexte, Begrüßung und Marken. T-SPORT deckt enthaltenes Training, getrennte Energie und klinische Ausnahmen ab. 164 Regel-IDs, 42 Testgruppen, 394 öffentliche Quellenschlüssel.
- Der DOM-Test hat 195 Unterseiten und Sprungziele, den Fokus bei der Rückkehr zur Frage, Umschalten, Leeren, Sperren sowie Tabellen- und Dialogfunktionen geprüft. [Foodie-Abgleich](Materia-Abgleich.md) mit acht Grundprofilen, 16 Sportfällen und acht zusätzlichen Prüfungen des Foodie-Zuschlags im gemeinsamen Rechenkern.
- Browser bei 320, 390 und 1.180 Pixeln sowie 740 Pixeln mit 200 % Schriftgröße geprüft. Bei den geprüften Ansichten kein horizontaler Überlauf. Installationshinweis nach Verlassen der Begrüßung, Tastatur, Schnellzugang zum Profil, Rückweg und App-Update geprüft. Kein Test auf einem physischen iPhone.

## Prüfung von 0.14.0

- Fachlich zur Durchsicht stehen [Natrium und Wasser](Natrium-und-Wasser.md) sowie die Ergänzungen zu Nierenkrankheiten und Portionsgrößen. Eine technische Prüfung ersetzt die medizinische Abnahme nicht.
- 161 Regel-IDs, 41 Testgruppen, 387 Quellenschlüssel. T-PORTION gleicht die 80 Lebensmittel für beide Mineralstoffe mit Materia ab. T-FLUID prüft Brotzeiten, Wassermengen, Altersgruppen und klinische Grenzen. T-INSEL prüft die eingebetteten Marken und die Verknüpfungen.
- Bedienprüfung im DOM mit beiden Sortiereinstiegen, Gruppen, Suche, Mengenwechsel, Zurücksetzen, Brotbelag, Trinkgläsern und drei Inselaktionen. 264 bisherige Varianten zu Folat, B2, Jod, Zink und Selen erneut geprüft. Foodie-Abgleich mit acht Grundprofilen, 24 Sportfällen und 97 × 138 Komponenten.
- Browserprüfung in schmalen und breiten Ansichten von 320 bis 1.280 Pixeln, mit vergrößertem Text, Tastatur und Dialog. Bei 90 g Gouda rund 502 mg Phosphor. Keine Prüfung auf einem physischen iPhone.

## Prüfung von 0.13.0

- Fachlich offen bleiben [Kalium und Phosphor](Kalium-und-Phosphor.md). Die Veröffentlichung der Lehrbeispiele erfolgt als Prüfstand.
- 156 Regel-IDs und 38 Testgruppen. T-TAUSCH prüft die Ausgangswoche, Portionsänderungen, unbekannte Mengen, beide Referenzgruppen und die Sperren bei Nierenkrankheit. T-HERKUNFT prüft die Quellenbezeichnungen, die Ziele der Links, den klinischen Kasten und den Zugang zu Rückmeldungen. Das Register enthält 378 Quellenschlüssel.
- Der Abgleich mit Foodie umfasst acht Grundprofile, 24 Sportfälle, 97 Lebensmittel mit je 138 Komponenten und die Exporte. Die Anwendungsdaten von Foodie und Materia bleiben unverändert.
- Ergänzend geprüft mit synthetischen Eingaben im Browser bei 320, 390 und 1.100 CSS-Pixeln sowie 200 Prozent Schrift bei 740 Pixeln. Tastaturwechsel, Teilsumme bei unbekanntem Gehalt, Rückmeldung und PWA-Aktualisierung. Kein Test auf einem physischen iPhone. Die DOM-Tests schlossen den Rückweg zur FAQ und 264 Bedienfolgen zu Folat, B2, Jod, Zink und Selen ein. Keine E-Mail wurde versendet.

## Prüfung von 0.12.0

- Fachlich zur Freigabe vorgelegt sind [Calcium und Magnesium](Calcium-und-Magnesium.md). Die Veröffentlichung als Prüfstand ist ausdrücklich freigegeben.
- 153 Regel-IDs in 36 Testgruppen, 369 Quellenschlüssel. T-MINERAL prüft unter anderem die EFSA-Altersgrenze, vier BLS-Getränke, unbekannten Gehalt, Mandeln, 250 und 300 mg Magnesium sowie medizinische Ausschlüsse. T-ANSICHT kontrolliert identische Zeilenköpfe und alle 40 internationalen Ansichten. T-FAQ und T-INSTALL kontrollieren Sprungziele, Filter und Anzeigeeinstellung.
- Browser mit 320, 390 und 1.280 CSS-Pixeln sowie 200 Prozent Schrift bei 740 Pixeln. Einmaliger Hinweis, Escape und Neuladen, Tastaturwahl einer Aminosäure und der Mineralstoffvarianten, Bewertungsfilter, Browser-Zurück, Fachansicht und Ausklappen überprüft. Kein seitlicher Seitenüberlauf in den geprüften Ansichten.
- Zusätzliche DOM-Tests aller neun Aminosäurezeilen, der Mineralstoffoptionen, des Rückwegs zur FAQ, des Quellenwechsels und der bestehenden 264 Bedienfolgen für Folat, B2, Jod, Zink und Selen. [Abgleich mit Foodie](Materia-Abgleich.md) bestanden. Physisches iPhone, native Installation und dauerhafter Offline-Start auf dem Gerät bleiben offen.

## Prüfung von 0.11.0

Am 23.12.2026 mit fiktiven Eingaben. Die lokalen Prüfungen und die in `python3 build.py --test --quellen` enthaltenen Tests sind getrennt zu lesen.

| Prüfung | Beobachtung |
|---|---|
| Build und Quellen | 146 IDs und 32 Testgruppen verknüpft. 360 Quellenschlüssel im öffentlichen Register. Service Worker einschließlich Versionswechsel, fehlgeschlagener Speicherung und Reparatur geprüft. |
| [Protein ab BMI 30](Protein-bei-Adipositas.md) | T-MODELL prüft die beiden Gewichtsformeln, den ungerundeten Übergang bei 30, die Altersgrenze, Energiemodell, Export und Sperren. Die Zahlen von Omni beschreiben eine Rechenkonvention. Die Anwendung für Protein bleibt eine Modellannahme. |
| Evidenztabelle und Sitemap | T-EVIDENZ vergleicht alle Fragen und Einordnungen mit ihren Belegen, inklusive leerer Gruppen. T-KONTAKT findet alle 38 Analyse-, 40 Vergleichs- und 45 Wissensziele genau einmal im Themenverzeichnis. |
| Mail | Leerer Entwurf, Umlaute, Zeilenumbrüche, Sonderzeichen und Überlänge geprüft. Beim simulierten Aufruf enthält die Adresse ausschließlich Empfänger, festen Betreff und Fragetext. Eine Testnachricht wurde nicht verschickt. |
| Mobil | Im Testfenster mit 402 × 700 CSS-Pixeln beginnt Energie bei 372 und Protein bei 530 Pixeln. Beide Zeilen einschließlich der Marker sind bis Pixel 694 vollständig sichtbar. Die Legende steht direkt über der Gruppe. |
| Lesbarkeit | Bei 320 × 660 Pixeln auch mit 200 % Grundschrift ohne seitlichen Seitenüberlauf in Analyse, Frageformular, Themenverzeichnis, Evidenztabelle und Modelltext. Desktop 1.280 × 800 mit gemeinsamer Öffnung der Nährstoffzeilen. Die Lebensmittelbeiträge blieben geschlossen. |
| Tastatur und Update | Wechsel der Ansicht und Aufruf des Quellenfensters per Eingabetaste. Escape bringt den Fokus zum Proteinmarker zurück. Lokales Update im Browser bis „Offline bereit“ geprüft. Ein physisches iPhone einschließlich Mail und Flugmodus steht noch aus. |
| Ergänzende lokale Gegenproben | [Materia und Foodie](Materia-Abgleich.md) sowie 264 Bedienfolgen für Folat, B2, Jod, Zink und Selen. Profiländerung, medizinische Sperre, Statusfilter mit Suche und Verwerfen des Entwurfs zusätzlich im simulierten Dokument geprüft. |

Die [Roadmap](Projektplan.md#29-ursprüngliche-abnahmefälle) bewertet die ursprünglichen Prüfsituationen gesondert. Die Prüfung der Tabellenzuordnung ersetzt keine unabhängige Literaturprüfung aller 225 Aussagen.

## Selen, Protein und Web-App in 0.10.0

- 142 verknüpfte Matrixeinträge, 29 Testgruppen und 355 Quellenschlüssel. [Abgleich beider Formulare](Materia-Abgleich.md) mit acht Grundprofilen, 24 Sportfällen und 97 × 138 BLS-Komponenten.
- 264 Bedienfolgen im gebauten HTML unter jsdom. Folat 30, B2 144, Jod 18, Zink 48 und Selen 24. Bei Selen geprüft, dass 200 µg ohne bekannte Ernährung eine Teilsumme bleiben und mit fiktiven 60 µg die Obergrenze um 5 µg überschreiten.
- Browser bei 1.208, 375 und 320 CSS-Pixeln. Bei 375 zusätzlich 200 % Grundschrift auf fünf Seiten. Kein horizontales Überlaufen der geprüften Seiten. Tastatur, Sportdialog, Fokus nach Escape, Alterswechsel und Sprunglinks geprüft. Bei „Alles ausklappen“ blieben alle 38 Lebensmittellisten zu. Eine einzelne Liste ließ sich per Tastatur öffnen.
- [Offline-Test](PWA.md) mit zunächst zwei Kopien. Nach Löschen des lokalen Test-Caches und Abschalten des Testservers startete der Atlas aus IndexedDB. IOM ließ sich offline aktivieren. Beim Versionswechsel funktionierten Aufschub, erneutes Anzeigen und Neuladen mit zwei geprüften Kopien. Das ist kein Nachweis für eine Installation auf einem physischen iPhone.
- SHA-256 der Offline-Datei `cc06dad5215362a044bcd901eedb5fac169ebb8cc75a9dd2529777fb48184525`. Quellenexport `3d652480da166274a7a0b667b76a2ad68a2d621ce59fed91610079d036d82fc4`.

## Jod und Zink in 0.9.4

- 132 verknüpfte Matrixeinträge, 26 Testgruppen und 347 Quellenschlüssel. Materia 0.8.0-local mit acht Profilvergleichen und 7.140 Lebensmitteln blieb unverändert.
- **T-JODPLUS** prüft beide Gesamtmengen und Ergänzungen, die EFSA-Einordnung, den BfR-Produktvorschlag, Warnhinweise, Belege und Einstiege. Bei Schwangerschaft und Stillzeit bleiben persönliche Ziele gesperrt. Manuelle Eingaben und CSV bleiben unverändert.
- **T-ZINK** prüft 24 Kombinationen aus drei Wochen, zwei Referenzgruppen und vier Einstellungen für Phytat. Geprüft sind auch die beiden Brote, Balken und Obergrenze, Fundstellen, gesperrte Situationen, ungültige Grundprofile und manuelle Eingaben.
- Mit synthetischen Eingaben in jsdom über die Bedienelemente der gebauten Datei 30 Abläufe für Folat, 144 für B2, 18 für Jod und 24 für Zink geprüft.
- Browser bei 1.208 und 320 CSS-Pixeln sowie 720 Pixeln mit 200 % Grundschrift. Jod und Zink ohne horizontales Überlaufen. Direktaufrufe und Sprung aus der Jod-FAQ, Verknüpfung zur Folsäure, Phytatwechsel per Leertaste, Wechsel zur Analyse und EFSA-Dialog bei 320 Pixeln. Escape gab den Fokus an den Auslöser zurück.
- Die kleinen Fenster simulieren die Breite. Tests auf einem physischen Mobilgerät und mit Screenreader stehen aus. Die Prüfungen bestätigen keine klinische Wirksamkeit.
- SHA-256 der Offline-Datei `8304ca619a5fa59a914640b56371c0f4beb000cc6b0717e73282906e19bb8876`. Quellenexport `3958bfad89dc06d7c130cd9fde015e3815dad6d4f0029f43e46ea73da13f3f75`.

## Vitamin B2 mit IOM und Jod in 0.9.3

- 122 verknüpfte Matrixeinträge, 24 Testgruppen und 345 Quellenschlüssel. Materia 0.8.0-local mit acht Profilvergleichen und 7.140 Lebensmitteln. Das bestehende Foodie-Modul wurde nicht geändert.
- **T-BZWEI** prüft beide Geschlechtsspalten mit zehn Alterswerten von 19 bis 95 Jahren, darunter die Übergänge der IOM-Gruppen, überlappende Symbole, die offene Teilsumme, Quellenlinks und die weitere Empfehlung in der Analyse.
- **T-JOD** prüft 18 Kombinationen aus drei Wochen, drei Salzmengen und zwei Haferdrinks. Getrennte Kontrolle von Salz- und Natriummenge, Joddifferenz, Frühstücksbeitrag, fehlenden Lebensmitteldaten, Referenztypen und getrenntem Fischbeispiel. Bei Schwangerschaft und Stillzeit bleiben die persönlichen Marker gesperrt. Manuelle Einträge und CSV bleiben unverändert.
- Ergänzender lokaler Test mit synthetischen Eingaben in jsdom über die Bedienelemente der gebauten Datei. 30 Bedienfolgen für Folat, 144 für B2 mit und ohne IOM und 18 für Jod.
- Browser bei 1.208 und 320 CSS-Pixeln sowie 720 Pixeln mit 200 % Schriftgröße. Beide Beispiele ohne horizontales Überlaufen. IOM mit Leertaste zuschalten, Referenzgruppe wechseln, Jod per Tastatur öffnen, Würzsalz, Plan und Drink wechseln, Nachweise öffnen. IOM-Dialog der B2-Zeile bei 320 Pixeln geöffnet und mit Escape zum Ausgangsknopf zurückgekehrt.
- **Mobile Analyse** · Vorher-Nachher-Vergleich mit den Touch-Regeln bei 402 × 690 CSS-Pixeln und dem unberührten vegetarischen Tagesbeispiel. Die zusammengeklappten Zusammenfassungen für Energie, Protein, Kohlenhydrate und Fett beanspruchen zusammen 606 statt 834 Pixel Höhe (rund 27 % weniger). Die EFSA-Raute sitzt wieder über der Linie. Zusätzliche Empfehlungen einzeln geöffnet, Gesamtansicht bei 402, 390, 375 und 320 Pixeln ohne horizontales Überlaufen. Einzelprüfung mit 200 % Grundschrift bei 720 Pixeln und Desktopkontrolle bei 1.208 Pixeln.
- **Entfernen** · T-SIM prüft den gemeinsamen Papierkorb, die zugänglichen Namen und die Sperre nach dem vorläufigen Entfernen. Im Browser den Apfel aus der Vorschau entfernt, zurückgenommen, erneut entfernt und übernommen. Die Erfassung enthielt anschließend elf Lebensmittel. Direkte Entfernung der Haferflocken separat geprüft. In beiden Listen liegt das 21 × 21 Pixel große Symbol mittig im 44 × 44 Pixel großen Tippfeld.
- Offen bleiben Bedienung mit Screenreader, reale Mobilgeräte sowie die fachlichen Freigaben der neuen Inhalte. Der Browsercheck nutzt simulierte Fensterbreiten und eine lokale Kopie mit vergrößerter Grundschrift.
- SHA-256 der Offline-Datei `1ff5e2ee51f8f1f67222dff4eb4ebbfe3d273a7c9d20011a840c8cf22f6dfa4a`. Quellenexport `d287d3c93f25ceeae841d66ca3698b58bf37b294d77e3eded64264e370f89243`.

## Folsäure und Frühstücksdrink in 0.9.2

- 116 verknüpfte Matrixeinträge, 23 Testgruppen und 341 Quellenschlüssel. T-KINDERWUNSCH prüft beide Startzeitpunkte, die Trennung von FÄ und Folsäure, Sonderfälle, Belege und Verweise. Bei Schwangerschaft und Stillzeit bleiben persönliche Marker für Folat und B2 gesperrt. Mit Modellplan und manueller Übertragung bleibt die CSV vor und nach dem Aufruf gleich.
- T-BZWEI prüft den Frühstücksbeitrag in drei Modellplänen. Der vegane Abenddrink ist eine eigene Protokollzeile. Der geschätzte Wert aus dem Reisdrink bleibt offen.
- Lokaler Browser mit synthetischen Daten bei 1.208 und 1.280 CSS-Pixeln, 320 Pixeln und 720 Pixeln mit doppelter Schriftgröße. Die zwei Dosierungen stehen je nach Breite nebeneinander oder untereinander. Kein seitlicher Seitenüberlauf in den geprüften Ansichten. Der Direkteinstieg blieb auch nach Neuladen bei veränderter Breite unterhalb der Navigation. Den Dialog mit Escape geschlossen, erneut geöffnet und per Maus zum Abschnitt gewechselt. Tastatursprung aus FAQ und Folatbeispiel geprüft. Beim Schwangerschaftsprofil in der Analyse keine persönlichen Zielmarker für Folat und B2. Die Browserprüfung umfasst weder physische Mobilgeräte noch eine vollständige Screenreader-Prüfung.

## Gegenprobe mit Foodie und Atlas 0.9.1

**23.12.2026 · Technische Prüfung mit synthetischen Angaben. Keine medizinische Freigabe.**

- Ausgangspunkt war der veröffentlichte Atlas 0.9.0 (`2ed2d19`). Zunächst Foodie `59b76f4`, nach der erneuten Veröffentlichung `97beca4`. Die jeweils abgerufene öffentliche Formularseite und das Skript stimmten mit dem getesteten Stand überein. Materia `0.8.0-local`, Regelstand r6 und BLS 4.0 blieben unverändert. [Versionen, Prüfsummen, Prüfablauf und Rückweg](Materia-Abgleich.md).
- Atlas vor und nach den Änderungen über `python3 build.py --test --quellen` geprüft. In 0.9.1 waren 111 verknüpfte Matrixeinträge, 22 Testgruppen und 338 Quellenschlüssel vorhanden. Foodie-Tests `daten-test.cjs`, `profil-test.cjs` und im zweiten Stand `src/tageswerte-test.cjs` bestanden. [Optionaler Test](../abgleich-foodie.cjs) mit Node 26.15.1 in zwei isolierten Formularen bestanden. Kein erneuter Import und keine Änderung im Foodie-Ordner.
- Identische Referenzgruppen, 175 cm, 70 kg, PAL 1,4, Alter 40. 2.320 kcal männlich bzw. 1.980 kcal weiblich, auch in zwei getrennten lokalen Browseransichten. Im ersten Durchlauf ebenfalls PAL 1,8 + 0,3 versus 2,1, Training ohne Zuschlag, 64/65 und 95/96 Jahre. In der zweiten Fassung Wechsel auf 65, 96, leer und zurück zu 40 erneut bedient. Für 8 Grundprofile, 24 Sportfälle, 2 PAL-Gleichwerte und die Altersfolge wurden die Formularmodule zusätzlich automatisiert geprüft. Foodie behält die breiteren Eingabegrenzen und den sichtbaren Hinweis auf die bisherige Rechnung. In `97beca4` wurde auch das Verwerfen des Tageswerts beim Sperren geprüft.
- Für alle 97 BLS-Codes wurden 138 Komponenten einschließlich Messgrenzen und Herkunft, die sieben Hauptfelder sowie 194 B2- und Folatportionen verglichen. 14 Lebensmittelprüfungen in Alltag, Fachansicht und CSV gegenüber Foodies Berechnung. Die Salzsumme mit einer unbekannten Komponente ist in Foodie offen. Im Atlas erscheint der bekannte Teil als Teilsumme. Bei 0 g entsteht keine zusätzliche Lücke. Die 22 übrigen Lebensmittel haben eigene Quellen. Nicht alle Rezepte wurden durchgespielt.
- **T-FOLAT und T-BZWEI** prüfen drei [Wochenpläne](Folat-und-B2.md), jeweils Ausgangsmenge, Tausch und unbekannten Beitrag, Folsäure mit und ohne Mahlzeit, Alters- und Gruppenwechsel sowie die Trennung von der persönlichen Eingabe.
- **T-SIM** prüft Zusatz, Tausch, Minus, Ablehnung eines leeren Tags, Verteilung auf sieben Tage, Erhalt oder Entfernung einer lokalen B12-Korrektur und die Übereinstimmung der 38 Mengen und Lücken nach Übernahme. **T-SKALA** prüft Endwerte, Quellen, Näherungszeichen, Sperren, Gesamtmengen, sichere Aufnahmen ohne Obergrenze und verschiedene Stoffformen. Zuordnung in [Matrix M8](Quellenmatrix.md).
- Desktop bei 1.208 Pixeln mit geöffneter Protein- und Fettzeile geprüft. Der Fettabsatz und der Hinweis unter den Fettsäuren nutzen jeweils die verfügbare Breite. Sammelschalter mit Tastatur, Quellen und Unterdetails geprüft. Die versteckte Ursprungsliste bleibt beim ersten Öffnen der Vorschau aufgeklappt. Im Tagesbeispiel 30 g Haselnuss hinzugefügt, Haferdrink getauscht, Apfel entfernt und die beiden manuellen Einträge kontrolliert.
- Im Wochenbeispiel bei 1.280 Pixeln den Apfel entfernt, 5.001 g als ungültig erkannt und 150 g Spinat täglich übernommen. Vor und nach Übernahme rund 492 µg FÄ pro Tag. Erste und letzte Tagesliste kontrolliert. Auf 360 Pixeln Vorschau mit Linsen und beide Sprungrichtungen geprüft. Bei 375 Pixeln alle Zeilen geöffnet, Calciumdialog mit Escape beendet, Präparatebeispiele, Evidenzbilanz und beide neuen Wochenvergleiche geprüft. Bei 320 Pixeln Vitamin D mit I.E. geprüft. Bei 720 Pixeln und doppelter CSS-Schriftgröße Analyse, Vorschau, B2 und FAQ auf horizontale Überläufe geprüft. Dabei kein seitliches Scrollen der Seite beobachtet.
- Nach der Gegenprobe an der gesicherten Veröffentlichung waren im parallelen Foodie-Arbeitsbaum weitere lokale Änderungen am Formular vorhanden. Der Materia-Ordner blieb gegenüber `97beca4` unverändert. Der optionale Abgleich und Foodies Tageswerttest liefen auch dort erfolgreich. Die Browserprüfung und Zuordnung zur Veröffentlichung beziehen sich auf `97beca4`. Der optionale Abgleich für 0.9.1 lief auch im parallel bearbeiteten Arbeitsbaum auf Basis von `24a47f9` erfolgreich. Die dort bearbeiteten Dateien blieben unverändert.
- Offen bleiben reale Touchgeräte, zusätzliche Browser und Screenreader, ein vollständiger Test sämtlicher Kombinationen sowie die fachliche Gesamtfreigabe. Die Materia-Freigabe blieb unverändert.

## Historische Prüfung 0.9.0 · 23. Dezember 2026

## Analyse, Erfassung und Wege in 0.9.0

- `python3 build.py --test --quellen` prüft [101 Matrixeinträge](Quellenmatrix.md) mit 18 Testgruppen. Das Register enthält 333 Quellenschlüssel. Die acht Profilvergleiche und der Manifesttest für Materia 0.8.0-local bleiben erhalten.
- **T-AUSBAU** prüft Alterswechsel, BLS-Einheiten, fehlende Komponenten, Sperren und Bezugsgrößen. **T-MARKER** prüft zusammenfallende Linien, zusätzliche Bereiche, den getrennten Daumen und die Sicherheitsgrenze. **T-EINGABE** prüft App-Daten, CSV, fehlende Werte, Null, I.E. und Portionen. **T-WEGE** prüft die Verzeichnisse und das Deutschlandbeispiel.
- Im lokalen Browser standen bei 1.208 × 1.024 CSS-Pixeln im Ausgangsprofil die sieben vollständigen Zeilen der ersten Gruppe auf dem Bildschirm. Manuell geprüft wurden alle Quellen, Detailöffnung, Escape, Rückkehr zur Tabelle, Simulation und direkter Einstieg aus der Sitemap. Bei Mandeln änderte sich eine Portion zu 30 g auf zwei Portionen zu insgesamt 60 g. Der B12-Etikettentest mit 0,38 µg je 100 g ergab bei 250 g einen Beitrag von 0,95 µg.
- Weitere Durchläufe bei 980, 375, 360 und 320 CSS-Pixeln. Bei 320 Pixeln und 200 Prozent Schriftgröße wurden zwei Breitenfehler korrigiert und erneut geprüft. Bei doppelter Schrift blieben Erfassung, Analyse, Dialog, FAQ, Wissen, Quellen, internationaler Vergleich, Sitemap und Deutschlandbeispiel innerhalb der Fensterbreite.
- Diese Stichproben ersetzen keine vollständige Prüfung mit Screenreader, physischen Mobilgeräten oder anderen Browser-Engines. Die fachliche Freigabe und der gemeinsame Test mit Foodie stehen aus.

## Vitamin B12, FAQ und Wochenmittel in 0.8.6

- `python3 build.py --test --quellen` prüft [92 Matrixeinträge](Quellenmatrix.md) mit 14 Testgruppen. Das Register enthält 314 Quellenschlüssel. Materia 0.8.0-local bleibt unverändert. Die acht Profilvergleiche und der BLS-Abgleich mit 7.140 Lebensmitteln sowie 43 unklaren Salzbeiträgen laufen weiter.
- **T-BZW** prüft im [B12-Beispiel](Vitamin-B12.md) die drei Referenzen und ihre Begründung, Altersgruppen, Einschränkungen, die Trennung von Labor-FAQ und Analyse, drei Pläne × vier Getränke × vier Mengen mit und ohne IOM sowie Summen und Tagesbezug aller 18 Hauptzeilen im Wochenmittel.
- **T-ETIKETT** prüft den Kreis der 15 Getränke, einzelne Produktangaben, Gramm- und Volumenbezug, Mengen je Portion, ungültige Eingaben, Null, offene und berechenbare Werte, andere Zeilen, Simulation, Ergebnis-CSV, Calciumvergleich und Rücknahme.
- Lokaler Browser mit synthetischen Eingaben bei 320, 360 und 1.280 CSS-Pixeln sowie 200 Prozent Schriftgröße bei 740 Pixeln. Geprüft wurden die Modellwochen, der Wechsel des Frühstücksdrinks, IOM per Leertaste, die Übernahme eines Etiketts, Escape und Fokusrückgabe im Dialog sowie Öffnen der Labor-FAQ per Eingabetaste. Keine horizontale Überbreite in diesen Stichproben.
- Offen bleiben fachliche Freigabe, vollständige Prüfung auf realen Geräten und mit Screenreader, Import und Wiederöffnen sowie die Gegenprobe mit einem tatsächlich auf Materia umgestellten Foodie.
- Lokale Offline-Datei · SHA-256 `0ae66443b662469e7679c16f9b5711b467376d1cd6ab45b97e3c87866da457fe`.

## Wissen, FAQ und Abgleich mit dem ursprünglichen Ziel in 0.8.5

- `python3 build.py --test --quellen` prüft [84 Matrixeinträge](Quellenmatrix.md) mit zwölf Testgruppen. Das Register enthält 311 Schlüssel. Materia 0.8.0-local bleibt unverändert. Alle acht Profilpaare, 7.140 Lebensmittel und 43 unklare Salzeinträge im BLS-Abgleich sind berücksichtigt.
- T-WISSEN kontrolliert die [45 Themen](Wissen.md) und 225 Fragen mit Verweisen, alle 18 Analysezeilen, 40 Vergleichseinstiege, neun Aminosäurepositionen und feste Rechenbeispiele. T-PLAN ergänzt Stichproben zu den [29 Abnahmefällen](Projektplan.md). Eine grüne Testgruppe bedeutet keine fachliche Freigabe.
- Lokale Browserprüfung mit synthetischen Daten bei 1.280 und 360 Pixel Breite sowie 200 Prozent Schriftgröße bei 740 Pixel Breite. FAQ per Eingabetaste, Wechsel zwischen Übersicht, Vitamin B6 und Magnesium, Grenze mit und ohne Lebensmittel bzw. Präparat, Tabelle, Vitamin-D-Jahresgabe, Vergleich, Quellen und B-PROOF geprüft. Der Lehrdialog ließ sich bei 360 Pixeln mit Escape schließen. Bei den geprüften Ansichten kein horizontaler Seitenüberlauf.
- Ausstehend sind ein vollständiger Geräte- und Screenreadertest, die Netzwerk- und Speicherprüfung für den gesamten künftigen Importablauf und die fachliche Einzelprüfung der Aussagen. Die öffentliche Testversion ist weiterhin nur für Beispiele gedacht.
- Lokale Offline-Datei · SHA-256 `78da621a0c44e60a73a05db3e60999acfbedac2df565c36cce260b8f92c15820`.

## Eisen und internationaler Vergleich in 0.8.4

- [79 Einträge](Quellenmatrix.md), zehn Testgruppen und 142 Quellenschlüssel im erzeugten Register. [Vergleich und Prüfplan](Vergleich.md). Erstabgleich, unabhängige fachliche Freigabe offen.
- **T-FE** prüft 13 mg im Lehrfall mit und ohne IOM. Bei Menstruation stehen 16, 16 und 18 mg, nach der Menopause 14, 11 und 8 mg und ohne Menstruation vor der Menopause nur 11 mg. Gleiche Positionen teilen sich eine Linie. Kein automatischer Marker nach einer Geburt, bei Schwangerschaft oder Stillzeit.
- **T-REF** prüft die Ansicht für alle 40 Einträge, beide Referenzgruppen und beide Anzeigestufen. Die 18 Hauptzeilen im passenden 40-Jahre-Profil zeigen DGE/ÖGE und EFSA. Die persönlichen Aussagen zum Protein bleiben von Export und klinisch gesperrten Profilen getrennt. Das B12-Beispiel reproduziert die Tages- und Wochenwerte mit einer Teilsumme bei Tofu.
- **Materia 0.8.0-local** prüft bei jedem Vergleichsfeld Quellen, Einheitenzuordnung und verfügbare BLS-Codes. Grenzalter von 19 bis 95 Jahren, gesperrte Profile, Salzumrechnungen, acht Vergleichsprofile und 7.140 BLS-Zeilen sind in den Tests enthalten. Die laufende Foodie-Anwendung war kein Teil des Tests.
- **Browser**. Im lokalen Testbrowser bei 1.280, 360 und 320 CSS-Pixeln mit Beispielwerten. Geprüft wurden Gruppenauswahl, IOM-Schalter, Tastatur mit Eingabe-, Leer- und Escape-Taste, weitere Empfehlungen, Proteinbelege und Vitamin D mit I.E. Bei 320 Pixeln und 200 % Basisschrift blieben Analyse, B12-Vergleich, Eisen- und Proteindialog ohne horizontalen Seitenüberlauf. Diese Prüfung ersetzt keinen Test auf einem physischen Mobilgerät und keinen vollständigen Test mit einem Screenreader.
- **Build**. `python3 build.py --test --quellen` · SHA-256 der Offline-Datei `a97e02002ec86abf2fc8568dfea29a4e01d2463b94d8ac9cb5cb29a31a91f39e`.

## Vitamin D in 0.8.3

- **Quellen** · [72 Einträge](Quellenmatrix.md) mit neun Testgruppen und 54 Schlüsseln im Quellenregister. Der Vergleich nutzt DGE/ÖGE und EFSA. Die zehn Abschnitte zu besonderen Risiken geben Hinweise für Gruppen, ohne die individuelle Zielauswahl zu verändern.
- **T-D** · Alle 31 Schritte zwischen 0 und 30 µg (0 bis 1.200 I.E.). Der EFSA-Marker liegt bei 15 µg (600 I.E.), der DGE/ÖGE-Marker bei 20 µg (800 I.E.). Ausblenden der EFSA entfernt ausschließlich den optionalen Marker. Die Obergrenze bleibt abseits des Balkens sichtbar, einschließlich des Hinweises auf D₂/D₃. Die DGE-Fundstelle wechselt bei 65 Jahren.
- **Datenweg** · µg und I.E. aus der ungerundeten D₂-/D₃-Menge, bekannte Null gegen unbekannten Wert und Teilsumme geprüft. Bei 100 g Hering roh (T102100) und 50 g zusätzlich in der Simulation ergeben sich 16 und 24 µg (640 und 960 I.E.). Beiträge, Differenz, beide CSV-Spalten und gesperrte Referenzen geprüft. Die Lesetexte bleiben beim Profilwechsel gleich.
- **Browser** · Im lokalen Testbrowser bei 1.280, 375 und 320 CSS-Pixeln mit Beispieldaten geprüft. Schnellwahl, Pfeiltaste, Anfang und Ende, offene EFSA-Fundstelle, Escape, Übergang zur Risikoseite, zehn aufklappbare Texte, Rückweg und Sicherheitsdialog. Auch Stichproben mit 200 % Grundschrift bei 320 Pixeln ohne horizontalen Überlauf von Seite und Dialog. Keine vollständige Prüfung mit Screenreader, auf physischen Mobilgeräten oder in allen Browsern.
- **Build** · `python3 build.py --test --quellen` einschließlich Materia 0.7.5-local und aller acht Vergleichsprofile. SHA-256 der Offline-Datei `6cb50ba88933b97faf6963b96c6639319d135d4b3f264c658a3617110f9d2504`. Die Prüfung umfasst keine fachliche Freigabe und keinen laufenden Foodie-Client.

## Kochsalz in 0.8.2

- **Quellen** · [61 Einträge](Quellenmatrix.md) in neun Testgruppen. DGE, WHO und ADA 2027, Tabelle 5.1, 5.19 abgeglichen. Der Bundeslebensmittelschlüssel 4.0 nennt in Abschnitt 5.8 auf S. 20 die Umrechnung von Natrium in Salz. D04 hält eine Prüffrage für den nächsten Lehrfall fest. Die Vitamin-D-Marker sind unverändert.
- **T-SALZ** · Alle 81 Stellungen von 0 bis 4 g zusätzlichem Salzäquivalent in Schritten zu 0,05 g. Von 4,5 g aus ergeben sich bei Zugaben von 0,50, 1,25 und 1,50 g genau die drei Marker. Die WHO- und ADA-Aussagen sind bei Gleichheit nicht erfüllt. Die DGE schließt ihren Orientierungswert ein. Bei der Erfassung von 0,5 g des BLS-Lebensmittels R111000 kämen rechnerisch 0,4768125 g hinzu. Die beiden Arten der Eingabe bleiben getrennt.
- **Datenweg** · Die allgemeine Analyse behält DGE und WHO, das geeignete Typ-2-Profil die ADA. Die drei Quellen zusammen gibt es im separaten Lehrbeispiel. Die Prüfung umfasst CSV vor und nach dem Aufruf sowie gesperrte Profile in der Simulation.
- **Browser** · In der lokalen Testfassung den Dialog mit Tastatur, Schnellwahl, Pfeiltasten und Escape geprüft. ADA-Nachweis beim Verstellen erhalten. Stichproben bei 320, 375 und 1.280 CSS-Pixeln, auch mit verdoppelter Grundschrift im schmalen Fenster. BLS-Verweis auf S. 20 geprüft. Physisches Mobilgerät, Screenreader, vollständiger Browserzoom und fachliche Abnahme stehen aus.
- **Build** · `python3 build.py --test --quellen` einschließlich Materia 0.7.4-local und der acht Vergleichsprofile. SHA-256 der Offline-Datei `13044c123ccc77bf2cd58eff145fbac0d78e95cb1a8aae3b7064895bdc3be33c`. Quellenregister unverändert.

## Ballaststoffe und DDG in 0.8.1

- **Quellen** · Die [Matrix](Quellenmatrix.md) verknüpft 60 Einträge mit neun Testgruppen. Das Register enthält 43 öffentliche Quellenschlüssel. Die [DDG-Übersicht](../ddg.js) fasst die 35 Empfehlungskästen aus 2025 zusammen. T-DDG prüft die Nummern, Seiten und zentrale Zahlen. Die inhaltliche Freigabe und der vollständige Abgleich mit der Neuauflage 2026 bleiben offen. Für die ADA wurden 5.19 und 5.23 in der Verlagstabelle 5.1 der Ausgabe 2027 geprüft.
- **Vergleich** · Bei 32 g Zufuhr alle 41 Schritte zwischen 1.200 und 3.200 kcal geprüft. Die 30 g der DDG bleiben ein Beratungswert. Bei 2.500 kcal liegen EASD und ADA auf 35 g. Zwei Symbole teilen sich eine Position. Die DDG-Dichte entspricht dann 37,5 g. Bei fehlender Energie gibt es keine Dichteumrechnung. Das Aktivitätsniveau verändert die Zufuhrwerte nicht.
- **Simulation und Export** · 2.075,85 kcal und zusätzlich 150 g Apfel ergeben 2.162,85 kcal. In den beiden CSV-Spalten stehen für die ADA 29,1 und 30,3 g. Die DDG bleibt bei 30 g mit 31,14 bzw. 32,44 g aus der Dichte. Die Nachschlagetexte werden nicht als persönliche Zielwerte exportiert. Bei Nierenkrankheit, Sarkopenie, Schwangerschaft oder Resorptionsstörung bleiben die Marker gesperrt.
- **Lokale Browserprüfung** · Tastatur, Regler, Dialoge mit Escape, DDG-Quellenwahl, Suche nach Metformin, Hafertagen und GLP-1, Suche ohne Treffer, Rückkehr zur Analyse. Synthetisches Typ-2-Profil und Kombination mit Nierenkrankheit und Sarkopenie. Stichproben bei 320, 375, 768 und 1.280 CSS-Pixeln. Bei 200 % Grundschrift wurden Umbrüche in Navigation, Profil und Analyse nachgebessert. Die Prüfung per CSS ersetzt keinen vollständigen Test mit Browserzoom, Screenreadern oder echten Mobilgeräten.
- **Reproduzierbarkeit** · `python3 build.py --test --quellen` inklusive Materia 0.7.3-local, acht Profilpaaren und BLS 4.0. SHA-256 der Offline-Datei `a4c6d6fd1fdc27ecdfb24a68d5d7986e56b00f58d8e2404b91659a38ac16a8e6`. SHA-256 des Quellenregisters `20623618d9679646028dcb7c3f75aac50d8589c9c942b4571935190ed1e8ac36`.

## Erste Testversion für GitHub Pages · 0.8.0

- **Fachlicher Umfang** · Abgleich der Altersgruppen für Protein anhand der [DGE-Tabelle](https://www.dge.de/wissenschaft/referenzwerte/protein/), der [EFSA-Originalpublikation](https://doi.org/10.2903/j.efsa.2012.2557) und von [ESPEN 2022, R2](https://www.espen.org/files/ESPEN-Guidelines/ESPEN_practical_guideline_Clinical_nutrition_and_hydration_in_geriatrics.pdf#page=3). Siehe P03–P05 und P13 der [Quellenmatrix](Quellenmatrix.md). Die Freigabe medizinischer Regeln bleibt offen.
- **Tests** · `materiaLessonRules` bleibt von persönlichen Referenzen getrennt. Geprüft sind auch kombinierte Ausschlüsse, 66 und 70 kg, der Wechsel 64/65, identische Markenpositionen bei unterschiedlichen Referenztypen, die fünf Lehrfälle und die Unabhängigkeit vom eingegebenen Profil. Für Ballaststoffe sind im Lehrbeispiel bei 2.000, 2.500 und 3.000 kcal die ADA-Werte 28, 35 und 42 g. Der europäische Tageswert bleibt bei 35 g.
- **Lokale Browserprüfung** · Tastatur, Schließen per Escape, direkte Einstiege und Wechsel zwischen Protein und Ballaststoffen. Beim Öffnen der ESPEN-Quelle waren Fundstelle, Grad B und Konsens sichtbar. Im zweiten Beispiel führten zehn Schritte zu je 50 kcal zum gemeinsamen Marker. Geprüft wurden Fenster mit 320, 375 und 1.280 CSS-Pixeln sowie eine Testkopie mit doppelter Grundschrift. Kein Ersatz für Tests auf physischen Geräten oder mit einem Screenreader.
- **Veröffentlichung** · Die Testfassung ist als solche gekennzeichnet und zur Prüfung mit fiktiven Angaben vorgesehen. Kein Zugriff auf die laufende Anwendung Foodie, keine Datenübergabe und kein DNS-Eingriff.

## Technische Nachprüfung für Atlas 0.7.2 und Materia 0.7.1-local

Geprüft mit `python3 build.py --test --quellen` und ausschließlich synthetischen Eingaben. Die medizinische Freigabe steht aus. Die [Quellenmatrix](Quellenmatrix.md) verknüpft 52 Einträge mit acht Testgruppen. B1, B2 und B3 waren Hinweise im Ausgangsstand. In dieser Fassung führen Abweichungen zum Testabbruch.

- **Materia** · Acht Profilvergleiche zwischen den beiden Eingabeformaten. Kontrolle der Originalspalten NA und NACL bei allen 7.140 Lebensmitteln. Prüfung der Werte, Einheiten, Herkunft und Kennzeichnung. Dieselbe Abfrage funktioniert in einem umsortierten Auszug von sechs Lebensmitteln ohne die Zahlen-IDs der Schnellwahl. Die Prüfsummen des Originalarchivs und von `materia/bls.js` stimmen mit dem Übergabestand überein. Das Foodie-Formular blieb unverändert. Der Test mit der neuen Bibliothek in Foodie steht aus.
- **B1** · Ausgangsprofil und Vergleichsalter getrennt geprüft. Die Tests umfassen ungültige Grundangaben, Gewicht außerhalb des Modellbereichs, Typ-2-Diabetes, Schwangerschaft, Stillzeit, Resorptionsstörung, Nierenkrankheit und Sarkopenie. Im Browser führt der FAQ-Link bei der Kombination aus Nierenkrankheit und Sarkopenie zum Konflikthinweis. Er blieb nach dem Umweg über den Artikel zur Proteinqualität und der Rückkehr sichtbar. Mit Enter und Escape waren die Leitlinien erreichbar. Das getrennte Beispiel zeigte bei 60 g Zufuhr und 70 kg nach einem Pfeiltastenschritt 65 statt 64 Jahre. Die Erfassung behielt 78 Jahre und beide klinischen Merkmale.
- **B2** · Geprüft wurden fehlende Angaben, Messgrenzen, eine Spur, belegte Null, Rundung kleiner positiver Mengen und Werte beidseits des Markers von 5,75 g. Unvollständige Summen erzeugen keine numerische Differenz. Die CSV des Browserfalls mit 100 g Kaktusfeige und simuliertem Zusatz von 1 g Speisesalz wurde als UTF-8 mit BOM und Semikolon eingelesen. Alle 19 Zeilen mit jeweils sieben Feldern einschließlich Kopfzeile stimmten mit `csvRows()` unter Node überein. Offene Einzelbeiträge bleiben im Dialog über die BLS-Herkunft nachvollziehbar.
- **B3** · Der automatisierte Vergleich von Dialog, Fachansicht und Export umfasste 19, 40, 64, 65 und 95 Jahre in beiden Referenzgruppen. Im Browser wurden die Zeilen mit 40 und 65 Jahren aufgerufen. In beiden Fällen war Fußnote c sichtbar. Die EFSA-Obergrenze blieb im Modell erhalten.
- **Darstellung** · Lokale Browserprüfung der Fachansicht mit 320, 375, 768, 960, 1.091 und 1.280 CSS-Pixeln Breite. Die geprüften Ansichten blieben ohne horizontalen Seitenüberlauf. Die Nährstoffzahlen im Datendialog werden zusammengehalten. Beim Wechsel zur Trefferliste kehrte der Fokus ins Suchfeld zurück. In einer getrennten Testkopie mit doppelter Grundschrift (32 statt 16 px) blieben Proteinartikel, Analyse und Vitamin-D-Dialog bei 1.280 px innerhalb der Fensterbreite. Ein echter Browserzoom war über die Tastenkürzel nicht nachweisbar. Physische Mobilgeräte und Screenreader bleiben offen.
- **Build** · SHA-256 der Offline-Datei `0c0ac87dcb39bab3a5a0c2be12ad31105a3494aba179a425d04fddcafe95bfad`. Das Quellenregister ist unverändert. Eingaben, CSV und Testkopien verbleiben lokal.

## Historischer Übergabestand 0.7.1

**Ausgangslage** · Die angehängte HTML-Datei und die index.html des archivierten 0.7-Pakets stimmen bytegenau überein. SHA-256 der Ausgangsdatei ist `a96ebf16f09b116b10d0df33fd74470e390908bd7120af70bdde75e969610d93`. Das Archiv unter referenz/ erlaubt den Vergleich mit den ursprünglichen Quellen. Der aktuelle Prompt im Hauptordner ist maßgeblich.

**Durchgeführte Prüfungen** · Python 3.12.16, Node 24.24.0, für die optionale BLS-Konvertierung openpyxl 3.1.5.

- Die enthaltene BLS-Arbeitsmappe liefert 7.140 Einträge, 138 Komponenten und 2.207 Kombinationen von Quellen- und Herkunftsangaben. Die neu erzeugte materia/bls.js ist bytegleich mit 0.7.
- Die bestehenden Tests prüfen Rechner, Lebensmittel, Tages- und Wochenaggregation, Auswahl von Referenzmarker, Unvollständigkeit, Simulation und CSV einschließlich des Konfliktbeispiels.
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
| T-FASER · Typ 2 und Simulation | 2.075,85 × 14 / 1.000 = 29,0619 g. Mit zusätzlich 150 g Apfel 30,2799 g. Anzeige und CSV zeigen 29,1 bzw. 30,3 g. Der feste Tagesmarker bleibt bei 35 g. Ein Aktivitätswechsel verändert nur den geschätzten Verbrauch. |
| T-KLIN · CKD und Sarkopenie | Kein persönlicher Proteinmarker in Übersicht, Simulation und beiden Referenzspalten der CSV. Abweichung im direkt aufgerufenen Artikel siehe B1. |
| T-SALZ, T-D, T-FE | Operatoren, Umrechnung, Sicherheitsmarker, Referenzgruppen und fehlende Voraussetzungen siehe [Quellenmatrix](Quellenmatrix.md). |

### Reproduzierbare Versionskontrolle

| Datei des Übergabestands | SHA-256 |
|---|---|
| Originalarchiv BLS (lokal) | `12b7a6ba62807ec9b301eb276f897dc85f99b2292311618dec3749a12d984c91` |
| BLS-Datenmappe im Archiv | `524bbefe25b691f5cb3de7a9f3e27fa2967aebfeabf217d99414ba7806e78c60` |
| index.html | `007cb59c48c5d1bc5b9abf433d381d0d33934992eea82fb66c029decedb53422` |
| docs/quellen.json | `572f26d8952c6c13951a969533d5a0d699e5e35b787e1e297b66b84a5e8c6003` |

Offen bleiben insbesondere physische Mobilgeräte, Screenreader, Zoom, ein vollständiger Test auf Datenabfluss und Browser-Wiederherstellung, alle übrigen Profile und die ärztliche Freigabe. Die Browserstichprobe ist keine vollständige Abnahme.

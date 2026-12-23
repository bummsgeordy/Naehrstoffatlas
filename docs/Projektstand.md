# Projektstand am 23. Dezember 2026

**Öffentliche Testversion 0.8.0 für Erwachsene. Fachliche Freigabe offen.** Der Atlas vergleicht geschätzte Zufuhr und Referenzwerte. Die erste Prüfung betrifft Protein, Ballaststoffe, Kochsalz, Vitamin D und Eisen. Die restlichen Hauptzeilen, Modellpläne, Portionsgrößen und Sondergruppen benötigen eigene Prüfungen.

[Quellenmatrix mit 52 Einträgen](Quellenmatrix.md) · [Prüfbuch](Pruefstand.md) · [Quellenpflege](Quellenpflege.md) · [Testfälle](../test-quellen.js)

## Testversion 0.8.0

- **Protein** · Das Lehrbeispiel ist redaktionell abgestimmt. Es unterscheidet den DGE/ÖGE-Schätzwert, den altersübergreifenden EFSA-PRI und die individuell anzupassende ESPEN-Empfehlung. Das persönliche Profil erhält keine zusätzliche Zielmarke.
- **Ballaststoffe** · Nächster Prüfpunkt ist der Vergleich von 32 g bei wechselnder Energiezufuhr. DNSG/EASD nennt 35 g pro Tag und in Klammern 4 g je 1.000 kJ. In der Grafik bleibt der Tageswert fest. Die ADA-Marke beruht auf der aufgenommenen Energie. Die Gegenüberstellung ist ein Vorschlag zur fachlichen Prüfung.
- **Testbetrieb** · Direkte Einstiege über `#beispiel-protein` und `#beispiel-ballaststoffe` verwenden ausschließlich feste Beispieldaten. Der [Pages-Workflow](../.github/workflows/pages.yml) baut aus `main` und veröffentlicht nur die HTML-Datei. Der Stand ist zur Erprobung vorgesehen. Die fachliche, rechtliche und vollständige barrierefreie Prüfung stehen aus.

## Technische Korrekturen in 0.7.2

Alle drei Befunde aus 0.7.1 haben jetzt Tests, die den Build bei einem Rückfall abbrechen. Die fachliche Prüfung der Regeln bleibt offen.

| Befund | Auslöser in 0.7.1 | Korrektur und Prüfung |
|---|---|---|
| **B1 · Protein** | Der Direktlink `#protein` verglich die erfasste Zufuhr bei gesperrtem Profil mit einer fiktiven Person von 70 kg und 70 Jahren. | Artikel und Analyse verwenden dieselben Materia-Regeln. Die Zulässigkeit des Ausgangsprofils wird vor einem Alterswechsel geprüft. Bei Nierenkrankheit und Sarkopenie erscheinen der Zielkonflikt und ein Zugang zu KDIGO und ESPEN. Das getrennte Lehrbeispiel verwendet eigene Daten. Siehe T-PROT und T-KLIN. |
| **B2 · Salz** | Bei 43 BLS-Zeilen liegt eine Zahl für das aus Natrium berechnete Salz vor, obwohl Natrium keine Zahl hat. 33 dieser Salzwerte sind null. | Materia hält den Beitrag beider Felder offen. Bei 100 g Kaktusfeige `F556100` stehen beide Mengen auf „offen“. Mit 1 g Speisesalz `R111000` kommen 0,95 g Salz und 381 mg Natrium als Teilsummen hinzu. Anzeige, Simulation, Wochenmittel und Export unterscheiden offene Mengen und belegte Null. Die Lebensmittelansicht erklärt Spuren und Messgrenzen. Siehe T-BLS und T-SALZ. |
| **B3 · Vitamin D** | Der allgemeine Tabellenverweis nannte im Alter von 40 Jahren „25 bis unter 51“ und eine Geschlechtsspalte. | Die [DGE-Tabelle](https://www.dge.de/wissenschaft/referenzwerte/vitamin-d/) nennt eine gemeinsame Zeile für 15 bis unter 65 und eine Zeile ab 65 Jahren. Beide haben Fußnote c. Fachansicht, Dialog und CSV verwenden diese Fundstelle. Der Schätzwert bei fehlender Eigenbildung bleibt 20 µg pro Tag. Siehe T-D. |

**Einordnung von B2.** Im Original stehen für Natrium 26 fehlende Werte, zehn Angaben unter der Bestimmungsgrenze, drei unter der Nachweisgrenze und vier mit kombinierter Kennzeichnung. Alle 7.140 NACL-Werte tragen die Herkunft „Formelberechnung“. Die Entscheidung für offene Beiträge ist eine vorsichtige Auswertungsregel des Projekts. Sie lässt die BLS-Daten unverändert und unterstellt dem MRI keinen Fehler. Die [Quellenmatrix](Quellenmatrix.md) beschreibt die Umrechnung unter S07. Bei Salz und Natrium werden Rundungen auf eine Vergleichsmarke bei Bedarf mit < oder > gekennzeichnet.

## Fachliche Entscheidungen

1. **Salz** · Die Behandlung der 43 offenen Beiträge fachlich bestätigen oder anhand einer dokumentierten Vorgabe des MRI anpassen. Im separaten Lehrfall zwischen der Masse des Lebensmittels „Speisesalz“ und einem zusätzlichen Salzäquivalent unterscheiden.
2. **Typ-2-Diabetes** · Die ADA-Ausgabe 2027 als eigene Fassung nachprüfen. Die Zahlen bleiben, die Stellen wechseln von 5.20 auf 5.19 und von 5.24 auf 5.23. Empfehlung, DOI und Jahr gemeinsam umstellen. Den klinischen Vorbehalt bei Natrium bereits neben der Marke sichtbar machen. Die DDG-Beratungsgröße zunächst als Erläuterung zur europäischen Tagesangabe aufnehmen.
3. **Eisen und Vitamin D** · Zeitfenster nach einer Geburt und unklare Gruppen vor einer persönlichen Zuordnung klären. Für die spätere Sicherheitsanzeige Eisen und Vitamin D getrennt behandeln. Für Eisen liegt ein EFSA-Sicherheitsniveau vor, für Vitamin D ein UL in Vitamin-D-Äquivalenten. Unbekannte Präparate lassen keine Aussage zur vollständigen Gesamtzufuhr zu.
4. **Prüfverantwortung** · Fachlich verantwortliche Person, Änderungsdatum und Freigabe je Regel festhalten. Der vorliegende Abgleich ist eine Arbeitsgrundlage.

## Redaktion und Ausbau

- Den Unterschied zwischen einer Menge aus der Tabelle und einer vom Atlas berechneten Menge auch im Export kurz erläutern. Gleich große Marken aus zwei Quellen weiter getrennt benennen.
- Beim vegetarischen, veganen und gemischten Menü die Modellannahmen pro Zutat dokumentieren. Eine belastbare Einordnung als übliche Kost in Deutschland steht aus.
- Nach den Ballaststoffen folgen Kochsalz, Vitamin D und Eisen. Anschließend die übrigen Referenzen für gesunde Erwachsene prüfen, danach vegetarische und vegane Kost, Sport und Gewichtsreduktion. Klinische Gruppen, Schwangerschaft und Stillzeit, Minderjährige sowie Resorptionsstörungen folgen mit getrennten Freigaben.
- Der Atlas pflegt den gemeinsamen Quellstand [Materia 0.7.2-local](../materia/README.md). Foodie soll eine festgelegte, geprüfte Ausgabe mit einer Auswahl aus denselben BLS-Daten übernehmen. Die Einbindung und der Test über beide Formulare stehen aus. Die Anwendungen teilen keine persönlichen Eingaben. Vor einem regulären Betrieb bleiben Datenschutz, Impressum, Nutzungsrechte, Barrierefreiheit und die fachliche Freigabe zu prüfen. Kein laufender Quellencheck.

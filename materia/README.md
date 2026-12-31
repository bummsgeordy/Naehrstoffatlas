# Materia · Entwicklungsstand 0.9.1-local

Fachprüfung vom 28.12.2026 · Regelstand r7, Katalog 2026-12-28.1. Die Rohdatei bleibt unverändert. Zwei ungeklärte Nullwerte bei Aminosäuren, davon abhängige Summen und 13 widersprüchliche Fettsäureprofile sowie 16 Ballaststoffaufteilungen werden vorsorglich ausgenommen. Eigene Prüfhinweise haben keine Kapitelnummer der amtlichen Korrekturliste. BMI unter 18,5, ab 65 Jahren unter 20 oder über 60 in jedem Alter pausiert persönliche Ziele. Das sind Modellgrenzen. Die Grundformel dient weiterhin auch isolierten Rechentests.

Gemeinsame lokale Rechen- und Datenbasis für Nährstoffatlas und Foodie. Bei 128 nur eingeschränkt nachrechenbaren Aminosäurensummen markiert limitedSum den unveränderten Rohwert. Er ersetzt kein Einzelprofil. Kein Datentransfer zwischen den Anwendungen. Kein automatischer Bezug externer Dateien. Nicht für eine eigenständige klinische Entscheidung freigegeben.

## Drei unabhängig versionierte Bereiche

Im [Manifest](manifest.json) hat jeder Bereich eine Version, eine Liste der zugehörigen Dateien und eine eigene SHA-256-Prüfsumme. Die übergeordnete Version 0.9.1-local kennzeichnet die gemeinsame Schnittstelle. Der Namenszusatz steht für die offene fachliche Gesamtfreigabe. Die zehn Einzelentscheidungen und die Zuordnungen sind gesondert dokumentiert.

| Bereich | Was kann sich ändern? | Was wird geprüft? |
|---|---|---|
| Ernährung · nutrition | Lebensmittel, Berichtigungen und Projektion | Originaltabelle, Index und Auswahl |
| Referenzwerte · references | Katalog, persönliche Regeln und Rechner | Referenzgruppen und zulässige Bezugsgrößen |
| Umwelt · environment | Zuordnungen, Indikatoren und Rechenweg | Zwei französische Ausgaben und die Schnittstelle zum Foodie-eigenen ifeu-Auszug |

Die Paketversion bezeichnet die gemeinsame Schnittstelle. Bei reinen Datenänderungen bleibt sie bestehen. Nur den betroffenen Bereich und seine Prüfsumme fortschreiben. Der Umweltbereich enthält auch Stand und Prüfsumme des getrennten deutschen Auszugs. Die deutschen Nutzdaten selbst liegen ausschließlich in Foodie.

Mit `node bereiche.cjs` die Prüfsummen prüfen. Nach einer fachlichen Änderung die betreffende Versionskennung anheben, dann `node bereiche.cjs --write` und `node test.cjs` ausführen. Die Prüfsumme über das vollständige Manifest ist zusätzlich im Zielprojekt festgelegt. Eine reine Umweltaktualisierung lässt die beiden anderen Bereiche und den Bezug alter Ernährungsprotokolle unverändert. Die Nummer der Rechner-Schnittstelle ist selbst Teil des Referenzbereichs. Seit 0.9.1-local bezeichnet `referenceVersion` den Stand des gesamten Referenzbereichs (2026-12-31.1). `references` bleibt die Kennung des unveränderten internationalen Katalogs (2026-12-28.1). So erzeugt eine Änderung am Rechner in alten Protokollen keinen scheinbaren Wechsel der Empfehlungen.

## Gemeinsame Energieformel in 0.9.1-local

`Materia.restingEnergy` berechnet den Ruheenergieverbrauch für Rechenbeispiele. `Materia.calculate` und `Materia.foodieEnergy` nutzen dieselbe Formel und dieselben Aktivitätsfaktoren. Der erste Weg behält die Grenzen des Atlas. Der zweite erwartet die Foodie-Felder age, cm, kg, sex (0 männlich, 1 weiblich), activity und training (0 oder 1). Er prüft den bisherigen Eingabebereich von Foodie (19–110 Jahre, 120–230 cm und 30–300 kg). Sport ist im Aktivitätsfaktor bereits enthalten. Außerhalb des Atlas-Bereichs erhält das Ergebnis die Kennzeichnung `foodie: true`. Bei ungültigen Werten gibt dieser Weg null zurück. Die Anwendung prüft weiterhin die gesundheitlichen Ausschlüsse vor Anzeige und Weitergabe persönlicher Ziele.

Foodie übernimmt für das Kochbuch neben dem Hauptauszug einen separaten, geprüften Auszug aus derselben BLS-Fassung. Beide lesen die Zellwerte über `BLSIndex`. Die persönlichen Ziele, fachlichen Regeln und Originaldaten bleiben unverändert. [Zuordnungen und Abnahmekriterien](../docs/Materia-Abgleich.md)

## Einbau und Schnittstellen

- Das lokale Beispiel beispiel.html zeigt den Rechner mit rechner.js und rechner.css. Das Anwendungspaket für Foodie wird über einen geprüften Import synchronisiert.
- Materia.calculate nimmt ageYears, heightCm, weightKg, referenceGroup als female oder male, activity als seated, mixed, standing oder heavy, training und activityIncludesTraining entgegen. Die Eingrenzung des Erwachsenenprototyps umfasst 19–95 Jahre, 130–220 cm, 35–220 kg. Diese Eingabegrenzen sind technische Festlegungen für den Entwurf. Die Übernahme in die weiteren Bereiche von Foodie muss einzeln geprüft werden.
- Bei Gesamtaktivität gilt activityIncludesTraining gleich true und training gleich included. Bei gesonderter Angabe steht false zusammen mit none, example oder unquantified. Das Wochenbeispiel example bildet den bisherigen Foodie-Sonderfall ab und ist kein allgemeiner Zuschlag. Bei unquantified gilt die Ausgabe nur für den Alltag ohne Training.
- Das Ergebnis enthält ok, version und entweder reason oder bmi, rest, raw, kcal, unit, scope. raw und rest sind ungerundet. Die Anzeige kcal ist auf 10 gerundet. Materia.normalized übersetzt das vereinfachte Profil mit age, cm, kg, sex und activity aus dem Entwurf. Beim zweiten Parameter foodie erwartet die Zuordnung zusätzlich den numerischen Trainingscode des bisherigen Foodie-Formulars. Niemals den Namen einer Formularoption mit der Reihenfolge gleichsetzen.
- Materia.form(profil, praefix) unterstützt ein optionales ID-Präfix je Instanz. Materia.result(profil, gesperrt) ist die Ausgabe der Atlas-Fassung. Im Produktionsbetrieb ist die Anwendung für die Prüfung von Risiken und die korrekte Auswahl des Modells verantwortlich.
- Materia.protein und Materia.contribution enthalten ausschließlich Rechenoperationen. Für klinische Schutzregeln ist der Aufruf von materiaRules im Modul regeln.js mit vollständigem Atlasprofil erforderlich. Eine leere Regelliste ist kein Zahlenwert. Die medizinische Auswahl und die Kommunikation von Konflikten sind im Atlas weiter zu prüfen.
- Der vollständige BLS liegt in bls.js. Zur Erzeugung des lokalen Suchindexes dienen lebensmittel.js und auswahl.js. Die Datei enthält auch Herkunft und jeweilige Referenz je Komponente. Gesamtgröße und Ladezeit vor einer Integration in Foodie prüfen. Die Tabelle kann zur Buildzeit auf eine freigegebene Auswahl reduziert werden.

## Vergleichskatalog 2026-12-27.1 · Materia 0.8.2-local im Atlas 0.36.0

Das Manifest führt die Kennung `references` des Vergleichskatalogs getrennt von `rules`, dem Lebensmittelstand und den Berichtigungen. In `rechner.js` ändert sich nur die Versionskennung. Es gibt keine Änderung der Zielberechnung. Der Abgleich mit Foodie folgt separat.

- Die [nordischen Referenzwerte](https://pub.norden.org/nord2023-003/sodium.html) unterscheiden 1.500 mg Natrium als Schätzwert von 2.300 mg für die Risikosenkung. Nur die erste Zahl steht in der Zufuhrzeile.
- [ANSES, S. 47](https://www.anses.fr/system/files/NUT2012SA0103Ra-2.pdf#page=47) leitet für Mangan aus dem mittleren Verzehr Schätzwerte von 2,5 mg für Frauen und 2,8 mg für Männer über 18 Jahren ab.
- Die 240 Felder umfassen 226 Mengen oder Bereiche, 12 Quellenhinweise und zwei offene Zuordnungen für Chlorid. Ein Hinweis oder eine Lücke erzeugt keine Zahl. Die Herleitungen stehen unter [Vergleich](../docs/Vergleich.md).

## Korrekturstand 0.8.1-local

`rechner.js` ändert nur die Versionskennung. Die Energiebedarfsformel und die Empfehlungen bleiben gleich. `lebensmittel.js` wertet den ursprünglichen BLS 4.0 mit der [Korrekturliste des Max Rubner-Instituts](https://blsdb.de/bls) vom August 2026 aus. Der Reiter „Errata (Korrekturen)“ enthält die Fassung. Die Liste ist mit einem eigenen Fingerabdruck in `manifest.json` belegt. [Regeln, Grenzen, Testfälle und Attribution](../docs/BLS-Korrekturen.md).

- Dieselbe Rohdatei oder ein Auszug mit derselben Herkunft ist erforderlich. `BLSIndex` prüft Fassung und Kennung der Ausgangsdatei und stellt die Berichtigungen vor der Berechnung auf `food` und `component` bereit. Auch Teilmengen werden nach Code und Feld zugeordnet. Jede Anwendung prüft die tatsächlichen Dateien beim Bau zusätzlich gegen die hinterlegten Prüfsummen.
- `component(code,field).raw` und `full` bleiben die veröffentlichten Originalwerte. Für Berechnungen ausschließlich `value` oder `food` verwenden. Bei einer Änderung enthält `revision` Kapitel, Herkunft des ursprünglichen Eintrags und gegebenenfalls `approx` für angenäherte Beträge, `flag` für Messgrenzen oder `note` zur Lücke. `status: 'pending'` bedeutet, dass es keine belastbare Einzelzahl gibt. `changed(code)` zeigt, ob mindestens ein Feld berührt ist. `revision` am Index benennt die Fassung.
- Alte Protokolle enthalten Eingaben, die nach einem Hinweis neu berechnet werden können. Ein alter Wert darf nur in einem ausdrücklich gekennzeichneten Rückblick auftauchen. Aus einer aufgehobenen Null wird keine geschätzte Aufnahme.
- Für Foodie sind die [Gegenprobe und der getrennte Freigabeweg](../docs/Materia-Abgleich.md) dokumentiert. Die Korrekturlogik steht nur in dieser gemeinsamen Bibliothek. Der bisherige geprüfte Code ist über den Git-Stand `46d93fb` erreichbar.

## Umstieg auf 0.8.0-local

Das Formular und die acht Vergleiche der beiden Eingabeformate bleiben kompatibel. Für die Ernährungsauswertung müssen `rechner.js`, `referenzen.js`, `vergleich.js` und `regeln.js` gemeinsam in dieser Reihenfolge eingebunden sein. Die reine Energieformel in `rechner.js` bleibt allein verwendbar. Die Bibliothek ist ein lokaler Entwicklungsstand. Foodie bezieht sie erst nach eigener Prüfung.

- `materiaIndex` enthält die Modellannahmen und 40 Einträge mit je sechs Quellenfeldern. Zeilenschlüssel und Quellkürzel bilden mit `version` die Kennung eines Vergleichsfeldes. `urls` löst die Quellenschlüssel auf. `at` nennt die Fundstelle, `type` die Aussageart, `op` die Richtung. Zahlen stehen in `value`, `female` und `male` oder `range`. `text` kann eine qualitative Aussage oder eine offene Zelle sein. `form` und `phytateMg` bezeichnen zusätzliche Voraussetzungen. `fromId` kennzeichnet Umrechnungen bei Natrium und Salz, `sameAs` die gleiche Bewertung im zweiten Kontext.
- `materiaCell(id, quelle, sex)` liefert einen Lesewert für das feste 40-Jahre-Beispiel. `sex` ist 0 für die weibliche und 1 für die männliche Referenzgruppe. Die Einheit der einzelnen Quelle hat Vorrang. `components` führt die beteiligten BLS-Codes auf. Vitamin A wird als RE oder RAE zugeordnet. Leere Listen, etwa bei Selen, bedeuten fehlende Grundlage für eine Berechnung. Die Liste führt keine Einheitenumrechnung aus.
- `materiaRules` liefert nur anwendbare Regeln. Verwende Schlüssel und Typ statt Positionen. Neu sind `gt` und `guide` für Energieanteile, `safe` für Natrium sowie `group`, `equiv` und `context` für ergänzende Informationen ohne persönliche Zielmarke. `iomFe` ist bei Menstruation an eine Annahme zur Kontrazeption gebunden. Ohne Angabe der Blutung vor der Menopause, bei unklarer Zuordnung oder nach einer Geburt wird keine Ersatzgruppe angenommen. Die Personenauswahl `iron=3` hat einen expliziten DGE-Wert.
- `materiaMore(i, profil)` gibt ergänzende Lesewerte zu passenden Zeilen zurück. Die Sperrprüfung erfolgt in `materiaRules`. Keine Addition, automatische Bewertung oder Übernahme in die Lebensmitteldaten. Die [Dokumentation](../docs/Vergleich.md) erläutert den Abgleich.

## Umstieg auf 0.7.5-local

`Materia.vitaminDIU(ug)` wandelt nichtnegative, endliche Mengen von D₂ oder D₃ in µg ohne Rundung in I.E. um. Unbekannte oder ungültige Werte liefern `null`. Grundlage sind [DGE/ÖGE, Fußnote a](https://www.dge.de/wissenschaft/referenzwerte/vitamin-d/) und VITD im BLS 4.0, S. 19. Die Umrechnung gilt weder für die Masse von Calcidiol-Monohydrat noch für aktive Analoga.

Bei Vitamin D liefern `materiaRules` und `materiaLessonRules` für geeignete Erwachsene jetzt drei Einträge. Nach Schlüssel oder Typ auswählen, da sich die Position des UL geändert hat. `vd` ist der Schätzwert bei fehlender Eigenbildung, `efVitD` die [angemessene Zufuhr bei minimaler Eigenbildung](https://doi.org/10.2903/j.efsa.2016.4547). `efUL` steht separat für die [langfristige orale Gesamtzufuhr in µg Vitamin-D-Äquivalenten](https://doi.org/10.2903/j.efsa.2023.8145). Nur eine rein aus D₂/D₃ bestehende Menge lässt sich hier direkt in I.E. angeben. Klinische Sperren, BLS-Daten, Energie-API und acht Vergleichsprofile bleiben erhalten. Die Erläuterungen zu Risikogruppen ändern keine persönlichen Regeln. Die Foodie-Anwendung bleibt unverändert.

## Umstieg auf 0.7.4-local

Für Kochsalz ergänzt `materiaLessonRules(28, kcal, profil)` im allgemeinen Lehrfall die ADA als dritte Perspektive für ein separates Typ-2-Beispiel. Die beiden allgemeinen Marken bleiben DGE und WHO. Bei gesperrtem Profil gibt es keine Marke. `materiaRules` behält seine persönliche Auswahl und alle Zahlen bei. Die ADA-Einträge für Salz und Natrium stellen zusätzlich `sodiumMg` und `saltFactor` bereit. Aus der Natriumangabe der ADA (2027, 5.19) berechnet die Regel das Salzäquivalent nach BLS 4.0. Beide betreffen dieselbe Menge. Die persönlichen Vergleiche, BLS-Daten, Energie-API und die acht Vergleichsprofile bleiben mit 0.7.3-local kompatibel. Foodie wurde nicht geändert.

## Umstieg auf 0.7.3-local

Bei Typ-2-Diabetes kann `materiaRules(7, kcal, profil)` jetzt drei Einträge zurückgeben. Die DDG nennt für die Beratung 30 g pro Tag und in Klammern 15 g je 1.000 kcal (Praxisempfehlung 2025, S265). `k: 'ddg'` hat den neuen Typ `advice`. Nur als Orientierung anzeigen, ohne Erfüllungsstatus. `x` enthält die Tagesangabe in Gramm, `per1000` die Dichte und `densityAmount` deren rechnerische Tagesmenge in Gramm. Die Umrechnung verwendet die aufgenommene Energie. Bei fehlender, nicht endlicher oder nicht positiver Energie bleibt sie `null` und die ADA-Marke entfällt. Bei gesperrtem Profil bleiben alle Marken gesperrt.

Verbraucher wählen nach `k` und `t` und prüfen die Länge der Liste. Für die ADA gilt Kapitel 5 der Ausgabe 2027 (5.23 und 5.19). Werte und klinischer Vorbehalt sind unverändert. Energie-API, acht Vergleichsprofile und BLS 4.0 bleiben gleich. Die Foodie-App nutzt diese Fassung noch nicht.

## Ergänzung in 0.7.2-local

`materiaLessonRules(i, cal, profil)` liefert Referenzen ausschließlich für synthetische Lehrbeispiele. Grundlage sind die unveränderten Schutzregeln von `materiaRules`. Im Proteinbeispiel kommt ab 65 Jahren zusätzlich `senior` hinzu, sofern das Ausgangsprofil für den Vergleich geeignet ist. Die ESPEN-Leitlinie zur geriatrischen Ernährung (2022, S. 959–960, R2) nennt mindestens 1 g/kg pro Tag, individuell anzupassen. Der Atlas zeigt die klinische Perspektive getrennt vom DGE-Schätzwert. Die bisherige Schnittstelle für persönliche Auswertungen und der Energievergleich mit Foodie bleiben unverändert. Kein Eingriff in Foodie.

## Gemeinsame Lebensmittelbasis ab 0.7.1-local

Beide Anwendungen können `BLSIndex(BLS, quick).component('F556100', 'NACL')` verwenden. Eine Auswahl von Zeilen funktioniert auch ohne `quick`. Der Datensatz trägt die BLS-Fassung in `version`, den BLS-Code in `code` und das Komponentenkürzel in `field`. `title` und `header` sind die originalen Bezeichnungen. `unit` und `basisGrams` geben die Einheit und den Bezug auf 100 g essbaren Anteil an. `source` und `reference` dokumentieren die Herkunft. Unbekannte Codes oder Kürzel liefern `null`. Interne Zahlen-IDs sind nur für die aktuelle Sitzung geeignet.

- `raw` enthält den unveränderten Tabelleninhalt. `value` ist die Zahl für `Materia.contribution` oder `null` bei einem offenen Beitrag. Eine Teilmenge bekannter Beiträge ist als Teilsumme auszuweisen.
- `status` unterscheidet `value`, `zero`, `trace`, `below-limit` und `missing`. Messgrenzen bleiben in `raw` unterscheidbar. Die Datenansicht greift weiter auf die Originalzeile zu.
- Für `NACL` ist `dependency` das Feld `NA` mit dessen Rohwert. Fehlt eine Zahl für Natrium, lautet der Status `unquantified-sodium`. Das gilt auch bei einem numerischen Salzrohwert. Dies ist eine vorsichtige Auswertungsregel für BLS 4.0. Quantifizierbare Salzwerte werden unverändert übernommen. Die alte Atlas-Projektion und die benannte Abfrage nutzen dieselbe Regel.
- Für die spätere Foodie-Integration sind dieselbe Materia-Fassung und dieselbe BLS-Fassung festzuschreiben. Ein Auszug darf Zeilen anhand der Codes auswählen. Spalten und Herkunftsverweise müssen erhalten bleiben. Produktangaben und Preise bleiben in Foodie. Rezeptsummen mit offenen Zutatenbeiträgen sind gesondert zu prüfen.

**Umstieg von 0.7.0-local** · Die Rechnerparameter bleiben gleich. Für Lebensmittel `value` und `status` aus `component` gemeinsam übernehmen. Der Atlas-Eintrag für Salz kann jetzt trotz eines numerischen Rohwerts `null` sein. Das gilt auch für die ergänzende Liste an Position 35, die jetzt die Analysewerte enthält. Für die Originalwerte `raw` oder `full` lesen. Die Umstellung ändert weder die zugrunde liegenden BLS-Daten noch den klinischen Regelsatz.

## Prüfung und Grenzen

Führe im Verzeichnis der Bibliothek node test.cjs aus. Getestet werden beide Referenzgruppen und vier Aktivitätsstufen, die Entkopplung von Training, die Eingabegrenzen, die Portionsrechnung und ausgewählte Referenzfälle. Die vorhandenen Formeltests enthalten keine Nutzerdaten. Vor einer produktiven Integration müssen dieselben Fälle auch über die Foodie-Formulare laufen.

Die Grundregeln vom 23.12.2026 wurden am 28.12.2026 um die gemeinsamen Profilgrenzen ergänzt. Am 27.12.2026 wurde im Vergleichskatalog nur der DGE-Link zu Fettsäuren auf die Tabelle für beide Geschlechter umgestellt. Die Werte und die Regelkennung blieben gleich. Das Manifest enthält die neue Prüfsumme. Die zugehörigen Quellen und Erklärungen sind im Atlas-Paket in references.js, evidenz.js und vorlage.html hinterlegt. Bei einem separaten Release ist dieses Register mitzugeben. Version und Prüfsummen im Manifest gelten für die beigelegten Dateien.

Datenquelle der Lebensmittel ist das Max Rubner-Institut (2025), Bundeslebensmittelschlüssel 4.0, Karlsruhe, DOI 10.25826/Data20251217-134202-0. https://blsdb.de/download · https://creativecommons.org/licenses/by/4.0/ . Die Originaltabelle wurde nach JavaScript konvertiert. Wiederholte Herkunftsangaben wurden zusammengefasst. Für die Vorauswahl gibt es Kurzbezeichnungen. Die Lizenzangabe bezieht sich auf den BLS.

## Umweltwerte für Foodie · Bereich 1.2.0

Das separat versionierte [Umweltmodul](umwelt.cjs) wird beim Erstellen von Foodie ausgeführt. Es verändert weder den Nährstoffrechner noch die Kompatibilität der gespeicherten Atlas-Profile. Der Atlas liefert den geprüften Programmcode mit seinem Manifest. Die freigegebenen deutschen ifeu-Werte und Zuordnungen liegen ausschließlich im Materia-Verzeichnis von Foodie. Eine allgemeine Lizenz für die Verteilung der Tabelle im Atlas ist damit nicht verbunden.

`environment(data,foods)` verknüpft ausschließlich ausgewählte Lebensmittel nach ID, Bezeichnung, gegebenenfalls BLS-Code und Gewichtseinheit. `lookup(id)` liefert Fundstelle, Modelljahr, Zuordnungsstatus und Faktoren oder `null`. `portion(id,grams,key)` multipliziert mit dem Einkaufsgewicht in kg. Ein fehlender Faktor bleibt auch für eine kleine Menge unbekannt. Die zusätzliche Zuordnung zu Tabelle 7 ist pro Lebensmittel ausdrücklich anzugeben. Das Modul überträgt sie nicht auf andere Produkte derselben Kategorie.

Grundlage für Foodie ist [Reinhardt, Gärtner und Wagner (2020), Ökologische Fußabdrücke von Lebensmitteln und Gerichten in Deutschland, ifeu Heidelberg](https://www.umweltbundesamt.de/system/files/medien/6232/dokumente/ifeu_2020_oekologische-fussabdruecke-von-lebensmitteln.pdf). Die Werte bis zur Kasse beziehen sich auf Deutschland 2019. Eine Übersicht und die Einzelnachweise bietet [Foodie](https://foodie.engert.me/quellen.html). Französische Modellwerte aus AGRIBALYSE gehören nicht zu diesem Datenbestand. Die Tests im Atlas verwenden nur synthetische Daten.

### Französische Ergebnisse und Zuordnung

[ADEME · AGRIBALYSE® 4.0, Dezember 2026](https://www.data.gouv.fr/datasets/agribalyse-4) ist die aktive Ausgabe. [3.2, 2024](https://www.data.gouv.fr/datasets/agribalyse-synthese) dient dem historischen Vergleich. Es gelten die [Bedingungen der Licence Ouverte 2.0](https://doc.agribalyse.fr/documentation/utiliser-agribalyse/precautions-et-conditions-dusage). Eigene Bearbeitung umfasst Auswahl, Übersetzung, Zuordnung und Portionsrechnung. Keine Hintergrundprozesse oder auf eine Marke bezogene Aussagen. Die französischen Ergebnisse sind getrennt von der projektspezifischen deutschen Auswahl.

Die vier Originaldateien im [Quellennachweis](agribalyse.json) sind in den Metadaten jeder Ausgabe mit URL und Prüfsumme benannt. Die Dateien lokal als CSV speichern und `python3 agribalyse.py ORDNER` ausführen. Mit `--write` entsteht der kompakte Auszug neu. Der unveränderte Quellbezug gilt je Kilogramm des beschriebenen Modellprodukts. Der erste Wert ist die veröffentlichte Gesamthöhe einer einzelnen Wirkung, danach folgen Landwirtschaft, Verarbeitung, Verpackung, Transport, Handel und Konsum. Erst die gemeinsame Funktion in [agribalyse.js](agribalyse.js) skaliert auf eine Portion. Bei negativen Beiträgen bleiben die absoluten Werte mit Vorzeichen stehen. Sonst beziehen sich Anteile auf die Summe der sechs Phasen. Der gewichtete Sammelwert gehört zu keiner der beiden Ansichten.

[zuordnung-fr.json](zuordnung-fr.json) hält den Foodie-Schlüssel und, wo vorhanden, den BLS-Code getrennt vom französischen Modellcode AGB und dem französischen Lebensmittelcode CIQUAL. 41 direkte Zuordnungen, 24 gekennzeichnete Beispiele und 5 reine Detailhinweise. Die 27 Einträge in `withoutModel` enthalten die Erklärung zur fehlenden französischen Zuordnung. Sie liefern keine Zahlen. Bei gegarten Portionen gilt das Gewicht nach der Zubereitung. Ein Phasenmodell für den Ofen lässt sich nicht auf den Grill übertragen. Die zusätzliche gekochte grüne Linse bleibt ein eigenes Lehrmodell ohne Verknüpfung zu roten Linsen. Bei einer neuen Ausgabe alle vier Dateiprüfsummen, Felder, Modellcodes, Produktnamen, Garzustände und Freigaben erneut prüfen. [Die ersten 16 Entscheidungen](../docs/Umwelt.md) und die [Prüfung der 43 offenen Lebensmittel](../docs/Umwelt-Prioritaet-4.md) erläutern die Auswahl. Die drei neuen deutschen Näherungen nutzen vorhandene Studienpositionen ausschließlich für das Klima. Neue Werte für Fläche, Wasser, Primärenergie oder Phosphatgestein werden daraus nicht berechnet.

# Materia · lokaler Stand 0.7.0-local

Unveröffentlichte Arbeitsprobe für Nährstoffatlas und die spätere Prüfung in Foodie. Kein Datentransfer zwischen den Anwendungen. Kein automatischer Bezug externer Dateien. Nicht für eine eigenständige klinische Entscheidung freigegeben.

## Einbau und Schnittstellen

- Das lokale Beispiel beispiel.html zeigt den Rechner mit rechner.js und rechner.css. Die öffentliche Foodie-Seite wurde nicht geändert.
- Materia.calculate nimmt ageYears, heightCm, weightKg, referenceGroup als female oder male, activity als seated, mixed, standing oder heavy, training und activityIncludesTraining entgegen. Die Eingrenzung des Erwachsenenprototyps umfasst 19–95 Jahre, 130–220 cm, 35–220 kg. Diese Eingabegrenzen sind technische Festlegungen für den Entwurf. Die Übernahme in die weiteren Bereiche von Foodie muss einzeln geprüft werden.
- Bei Gesamtaktivität gilt activityIncludesTraining gleich true und training gleich included. Bei gesonderter Angabe steht false zusammen mit none, example oder unquantified. Das Wochenbeispiel example bildet den bisherigen Foodie-Sonderfall ab und ist kein allgemeiner Zuschlag. Bei unquantified gilt die Ausgabe nur für den Alltag ohne Training.
- Das Ergebnis enthält ok, version und entweder reason oder bmi, rest, raw, kcal, unit, scope. raw und rest sind ungerundet. Die Anzeige kcal ist auf 10 gerundet. Materia.normalized übersetzt das vereinfachte Profil mit age, cm, kg, sex und activity aus dem Entwurf. Beim zweiten Parameter foodie erwartet die Zuordnung zusätzlich den numerischen Trainingscode des bisherigen Foodie-Formulars. Niemals den Namen einer Formularoption mit der Reihenfolge gleichsetzen.
- Materia.form(profil, praefix) unterstützt ein optionales ID-Präfix je Instanz. Materia.result(profil, gesperrt) ist die Ausgabe der Atlas-Fassung. Im Produktionsbetrieb ist die Anwendung für die Prüfung von Risiken und die korrekte Auswahl des Modells verantwortlich.
- Materia.protein und Materia.contribution enthalten ausschließlich Rechenoperationen. Für klinische Schutzregeln ist der Aufruf von materiaRules im Modul regeln.js mit vollständigem Atlasprofil erforderlich. Eine leere Regelliste ist kein Zahlenwert. Die medizinische Auswahl und die Kommunikation von Konflikten sind im Atlas weiter zu prüfen.
- Der vollständige BLS liegt in bls.js. Zur Erzeugung des lokalen Suchindexes dienen lebensmittel.js und auswahl.js. Die Datei enthält auch Herkunft und jeweilige Referenz je Komponente. Gesamtgröße und Ladezeit vor einer Integration in Foodie prüfen. Die Tabelle kann zur Buildzeit auf eine freigegebene Auswahl reduziert werden.

## Prüfung und Grenzen

Führe im Verzeichnis der Bibliothek node test.cjs aus. Getestet werden beide Referenzgruppen und vier Aktivitätsstufen, die Entkopplung von Training, die Eingabegrenzen, die Portionsrechnung und ausgewählte Referenzfälle. Die vorhandenen Formeltests enthalten keine Nutzerdaten. Vor einer produktiven Integration müssen dieselben Fälle auch über die Foodie-Formulare laufen.

Die Daten zu den Referenzregeln sind ein Arbeitsstand vom 23.12.2026. Die zugehörigen Quellen und Erklärungen sind im Atlas-Paket in references.js, evidenz.js und vorlage.html hinterlegt. Bei einem separaten Release ist dieses Register mitzugeben. Version und Prüfsummen im Manifest gelten für die beigelegten Dateien.

Datenquelle der Lebensmittel ist das Max Rubner-Institut (2025), Bundeslebensmittelschlüssel 4.0, Karlsruhe, DOI 10.25826/Data20251217-134202-0. https://blsdb.de/download · https://creativecommons.org/licenses/by/4.0/ . Die Originaltabelle wurde nach JavaScript konvertiert. Wiederholte Herkunftsangaben wurden zusammengefasst. Für die Vorauswahl gibt es Kurzbezeichnungen. Die Lizenzangabe bezieht sich auf den BLS.

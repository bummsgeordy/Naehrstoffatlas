# Gemeinsame Rechengrundlage von Atlas und Foodie

## Gemeinsamer Stand am 31. Dezember 2026 · Atlas 0.39.1

Beide Projekte verwenden Materia 0.9.0-local. [Fachentscheidungen, Originale und Grenzen](Materia-Fachpruefung.md). 97 Lebensmittel, 13.386 Komponenten und 3.686 verwendete Felder. Davon sind 147 offen. Die ursprüngliche Rohdatei bleibt unverändert. Seit 0.38.0 sind bei Hummus und körnigem Frischkäse je ein Einzelwert offen. Der Index sperrt zusätzlich zwei Summen im Foodie-Auszug, die Foodie selbst nicht verwendet. Beim Import zählt der im Foodie-Projekt festgelegte Fingerabdruck des gesamten Manifests.

### Umweltmodul für Foodie · 31. Dezember 2026

Das optionale [Umweltmodul 1.2.0](../materia/umwelt.cjs) liest beim Bau von Foodie den dort freigegebenen ifeu-Auszug. Es prüft die Zuordnung und rechnet Einkaufsgewichte in Umweltwerte um. Der freigegebene ifeu-Auszug bleibt mit 62 Zuordnungen unverändert, darunter 27 mit zusätzlichen Ressourcenangaben. Für die [drei eigenen Klima-Näherungen](Umwelt-Prioritaet-4.md) bindet das Manifest einen zweiten Foodie-Schlüssel. Dieser darf keine alten Zuordnungen ersetzen, neuen Kategorien anlegen oder Ressourcenwerte übernehmen. Der Atlas liefert die gemeinsame Rechenfunktion und erklärt unter `#materia` den Weg zu den Werten. Die konkrete Tabelle liegt nur in Foodie.

Der [Vergleich von AGRIBALYSE 4.0 und 3.2](Umwelt.md) verwendet dieselben Modellcodes, Einheiten und Portionsrechnungen. Im Atlas werden beim Bauen nur die Tomatenwerte übernommen. Die Foodie-App enthält die Auszüge und die interaktive Ansicht. Beim Erzeugen des Quellenregisters und der CSV gelten dieselben Zuordnungen wie im Rechner.

Das [Manifest](../materia/manifest.json) mit SHA-256 `0885821c8771f82ea892df6a1be2310f770adfabaa9c4f5051f1d19345e8e231` hält Ernährung `2026-12-28.1`, Referenzwerte `2026-12-28.1` mit Regelstand r7 und Umwelt `1.2.0` getrennt. Das Datum der ersten beiden ist gleich. Die Inhalte und Prüfsummen sind unabhängig. Die Paketversion bezeichnet die gemeinsame Schnittstelle. Neue Umweltdaten allein dürfen weder Nährstoffsummen noch die Auswertung alter Tage ändern.

Für beide Projekte als Geschwisterordner wird der Import mit `node src/materia/import.cjs ../Naehrstoffatlas/materia` im Foodie-Ordner bewusst angestoßen. Zuvor den Quellstand prüfen und die Manifest-Prüfsumme im Importer festlegen. Danach `npm run build` und `npm test`. Im Atlas `python3 build.py --test --quellen` und `node abgleich-foodie.cjs` ausführen. Die Gegenprobe liest die beiden gebauten Apps. Sie vergleicht die acht Grundprofile, 16 Sportkombinationen, 97 vollständige Rohprofile, alle 3.686 übernommenen Felder, drei Bereichsstände, 350 französische Portionsfelder, 27 begründete Lücken für Frankreich und das Beispiel in zwei Ausgaben. Die Ausnahme `--uebergang` gehört nur zum dokumentierten alten Stand.

## Rückblick · Atlas 0.37.1

Der Atlas liefert das [versionierte Paket](../materia/manifest.json). [Foodie](https://github.com/bummsgeordy/Foodie/tree/main/src/materia) übernimmt den geprüften Auszug beim Import. Beide Anwendungen rechnen lokal und bleiben getrennt nutzbar. Es werden keine Profile übertragen. Der technische Abgleich enthält keine neue medizinische Freigabe.

- Materia `0.8.2-local`, Vergleichskatalog `2026-12-27.1`, Manifest SHA-256 `6a795572d6286dac6700b0c455cf60fdf83fed7af42b04f74be25493cd7184e8`. Ausgangspunkt im Atlas [a064ca1](https://github.com/bummsgeordy/Naehrstoffatlas/commit/a064ca1e8166104e43515900285e4b0f2b1319a9). Die Regeln für persönliche Ziele bleiben unverändert.
- Foodie bezieht alle 38 gemeinsamen Felder der 97 Lebensmittel aus Materia. 145 von 3.686 Feldern bleiben offen. Spuren, Werte unter Bestimmungsgrenzen, ausstehende Prüfungen und echte Nullen bleiben unterscheidbar. Die 22 weiteren Einträge in Foodie bleiben separat.
- Die [Berichtigungen](BLS-Korrekturen.md) ändern zwölf Felder. Bei fünf Lebensmitteln ändern sich beide Energieeinheiten. 25 g Mandeln liefern rechnerisch 63,5 mg Calcium. Für Phenylalanin in Eisbergsalat ist der Wert offen. Foodie passt die Mengen einer Beispielmahlzeit an. Gespeicherte Eingaben bleiben unangetastet.

### Erneut prüfen

Beide Projekte als Geschwisterordner auschecken, in Foodie `npm run build` und `npm test` ausführen. Im Atlas `python3 build.py --test --quellen` und `node abgleich-foodie.cjs` ausführen. Der [Test](../abgleich-foodie.cjs) vergleicht 8 Grundprofile, 16 Kombinationen mit und ohne Sport, Sperren, Altersgrenzen, 97 × 138 Komponenten samt Herkunft und Status, 3.686 Portionswerte, 194 Einzelportionen für Folat und Vitamin B2 sowie 21 Lebensmittelprüfungen in beiden Ansichten und im CSV-Export. Er prüft auch die Bezugsgrößen für Natrium und Mangan. Nur dieser strenge Lauf zählt als Abnahme.

## Rückblick · Atlas 0.36.0

Die damalige Änderung betraf ausschließlich den [Vergleichskatalog im Atlas](Vergleich.md). Materia 0.8.2-local trennt die Katalogfassung `2026-12-27.1` von der Rechenregel und dem Stand der Lebensmittel. Ein Abgleich mit der laufenden Foodie-Aktualisierung wurde auf Wunsch zurückgestellt. Der folgende Befund gilt für die damaligen Dateien.

Nach Abschluss der Aktualisierung zuerst die beiden Manifeste und die Bezugsgrößen prüfen. Danach den vollständigen Abgleich mit identischen Profilen und Lebensmitteln durchführen. Insbesondere Natrium, Mangan, die qualitativen Felder, fehlende Werte und die zuletzt berichtigten Lebensmittel einzeln prüfen.

## Übergang am 27. Dezember 2026 · Atlas 0.35.0

Im geprüften Foodie-Auszug steckt Materia 0.8.0-local. Der Atlas verarbeitet die identische Rohdatei des Bundeslebensmittelschlüssels (BLS) jetzt mit Materia 0.8.1-local und den [Berichtigungen](BLS-Korrekturen.md). Die Regeln bleiben gleich. Im Referenzkatalog wurde der gemeinsame Link zur Fetttabelle für beide Geschlechter berichtigt. Beide Projekte arbeiten lokal. Es werden keine Profile oder Mahlzeiten übertragen.

| Test | Ergebnis |
|---|---|
| Vor den Änderungen, `node abgleich-foodie.cjs` | Strenger Abgleich des früheren Atlas mit dem Foodie-Auszug bestanden. |
| Übergang, `node abgleich-foodie.cjs --uebergang` | Die identische Rohbasis ist belegt. Bei 97 Lebensmitteln mit je 138 Feldern weichen zwölf Felder bei sieben Lebensmitteln ab. |
| Dieselben Rohdaten mit der neuen Verarbeitung im Speicher | Alle 13.386 Felder stimmen mit dem neuen Atlas überein. Das ist eine Probe für die Übernahme in Foodie. Die eigentliche Foodie-Anwendung blieb unverändert. |
| Wieder gleichauf | Nach einer gesonderten Aktualisierung des Auszugs im Foodie-Projekt den strengen Test ohne `--uebergang` mit beiden gebauten Anwendungen wiederholen. Bis dahin ist er erwartungsgemäß nicht erfüllt. |

Die Unterschiede betreffen Kilokalorien und Kilojoule bei B491000, H742100, H742132, H742902 und H750100 sowie Calcium bei H210100 und Phenylalanin bei G103100. Beim Vergleich müssen unbekannte Beiträge offen bleiben. Insbesondere dürfen die fehlenden Phenylalaninwerte nicht als null ausgegeben werden. Für eine neue Ausgabe den in Foodie dokumentierten Import verwenden und auch die dortige Behandlung von Folat und Riboflavin prüfen. Historische Testergebnisse im Folgenden beziehen sich auf die jeweils genannte Fassung.

## Stand vom 23. Dezember 2026

**23. Dezember 2026 · Technische Gegenprobe bestanden, fachliche Freigabe offen.** Getestet wurden ausschließlich synthetische Daten. Beide Websites rechnen eigenständig. Zwischen ihnen fließen weder Profile noch Mahlzeiten.

## Gegenprobe für Atlas 0.22.0

Am 23.12.2026 mit Foodie 8769644 geprüft. Foodie erfasst mehr als fünf Stunden Training pro Woche über ein Kontrollkästchen. Der bisherige separate Zuschlag ist dort entfallen. Der Test vergleicht dieselbe Aktivitätsstufe einschließlich Sport und prüft zusätzlich, dass die alte Auswahl 2 im aktuellen Rechner ungültig ist. Bei aktivierter Sportoption bleibt die Energie gleich und der Eiweißbereich ändert sich. Der Atlas kann optional getrennt erfasste Trainingsenergie einrechnen.

Die 97 gemeinsamen Lebensmittel stimmen in allen 138 Komponenten überein. Von den sieben Lebensmitteln der neuen Lehrbeispiele sind Apfel und Rapsöl im Foodie-Auszug enthalten. Alle sieben Einträge werden im Atlas gegen die jeweiligen Originalfelder von Materia geprüft.

## Gegenprobe für Atlas 0.18.0

Erneut mit dem lokalen Foodie-Stand 4b1c2b6 geprüft. `node abgleich-foodie.cjs` bestätigt beide Eingabeformulare, acht Grundprofile, 16 Sportfälle, acht Vergleiche mit Trainingszuschlag, 97 Lebensmittel mit je 138 Komponenten und die bisherigen Portions- und Ausgabetests. Die neuen A- und E-Beispiele greifen direkt auf denselben BLS-Stand zu. Ihre Erklärungen und Referenzmarker gehören zum Atlas. Foodie wurde nicht geändert.

## Gegenprobe für Atlas 0.15.0

Lokal mit Foodie 4b1c2b6 geprüft. Die gemeinsame Materia-Fassung bleibt unverändert. Im Atlas werden die Gesamtaktivität oder bei über fünf Trainingsstunden optional die zusätzlichen aktiven Wochenkalorien verwendet. Beim Umschalten bleibt die allgemeine Kalorienschätzung erhalten, solange der Sport bereits in der Aktivität enthalten ist. Die Proteinspanne wird nur bei passendem Profil angezeigt.

## Gegenprobe für Atlas 0.12.0

[Foodie 4fa058c](https://github.com/bummsgeordy/Foodie/commit/4fa058c051b665ad1a2ed8dc36656eb1db449ccf) wurde lokal mit `node abgleich-foodie.cjs` erneut geprüft. Die gemeinsamen Dateien für Rechner, Lebensmittel und Manifest stimmen überein. Bestanden sind acht Grundprofile, 24 Sportfälle, zwei PAL-Gleichwerte, 97 Lebensmittel mit je 138 Komponenten, 679 Hauptfelder, 194 B2- und Folatportionen sowie 14 Lebensmittelprüfungen in den Ansichten und im CSV.

Die beiden Apps verwenden weiterhin dieselben Grundfunktionen. Der Atlas wählt **nur für die eigene Proteinansicht** ab BMI 30 ein [korrigiertes Bezugsgewicht](Protein-bei-Adipositas.md) und übergibt es an die vorhandene Funktion `Materia.protein`. Die Gegenprobe der gemeinsamen Funktionen belegt keine Übernahme dieser redaktionellen Entscheidung in Foodie. Weder Foodie noch Materia wurden dazu geändert.

## Ergänzung für Atlas 0.10.0

Die Gegenprobe mit [Foodie 669633e](https://github.com/bummsgeordy/Foodie/commit/669633e8b49b75d31452dee8985b27b503404889) bedient die Sportauswahl in beiden Formularen. Der Atlas verwendet weiterhin denselben Materia-Stand. Bei über fünf Stunden Training ist die aktive Wochenenergie optional. Der [Vergleichstest](../abgleich-foodie.cjs) prüft den offenen Fall und 2.100 kcal zusätzlich pro Woche. Die zweite Eingabe ist eine Erweiterung des Atlas. [Energie und Proteinzufuhr](Protein-und-Sport.md).

## Stände und Zuständigkeit

| Gegenstand | Beleg |
|---|---|
| Atlas | [Ausgangspunkt 0.9.0, 2ed2d19](https://github.com/bummsgeordy/Naehrstoffatlas/commit/2ed2d1985eacfe16332c4f12e56fe9ac0a7c440b), zusätzlich der Build für 0.9.1 |
| Foodie | Zuerst [59b76f4](https://github.com/bummsgeordy/Foodie/commit/59b76f4497726b2ddd233eea60ae9b31c0f158ca), danach erneut [97beca4](https://github.com/bummsgeordy/Foodie/commit/97beca4b2ebbbe74592a023e33f3612bfb974f42) mit interner Weitergabe der Tageswerte. Die öffentlich abgerufene Formularseite und das jeweilige Skript waren bytegleich mit den getesteten Dateien. |
| Materia | [Quellstand c6ecefb](https://github.com/bummsgeordy/Naehrstoffatlas/tree/c6ecefba5ebadf5b12de0b4dae15c95dfc5cb622/materia), Git-Baum `b72ad8a871a098913fd0d44939ba87871cf3fddc`. `0.8.0-local`, Regelstand `2026-12-23-prototyp-r6`, `release: false`. |
| Identität | SHA-256 des Manifests `82eab6887f9282c4a00245a8adef057cf258cc1f251edb7c35f036272ad15d16`. Manifest, Rechner und Lebensmittelmodul bytegleich. Foodie enthält einen Auszug. Sein Ordner hat deshalb einen anderen Git-Baum als die vollständige Bibliothek. |
| Foodie-Formular bei 97beca4 | [grundlagen-eiweiss.html](https://foodie.engert.me/grundlagen-eiweiss.html) · SHA-256 `20485a77a43d02cf9fc7fd544c60250e0e922fc643d6db42f5a3f78dd2decd45`. [Skript](https://foodie.engert.me/foodie.js?v=f64d205af7) · SHA-256 `1b5f20596627586c0da75cfe0aa482621b5637285340f1a56fdfbd5948bba3a5`. |

**Einmal pflegen** · Die gemeinsame Basis liefert die Energieschätzung im Überschneidungsbereich, DGE/ÖGE- und EFSA-Proteinwerte, die Portionsrechnung und den BLS-Zugriff. Foodie übernimmt sieben Felder beim Bau. Weitere 31 Felder, darunter B2, Folat und Aminosäuren, werden dort noch separat gepflegt und gegen Materia geprüft. Für die nächste Datenübernahme zuerst Folat (FOL, µg FÄ) und B2 (RIBF, mg) auf die schon vorhandene identische Projektion umstellen. Den Bestand von 22 Lebensmitteln außerhalb des Auszugs mit seinen eigenen Quellen erhalten.

**Getrennt entscheiden** · Foodie verantwortet Bezugsgewicht, BMI- und Risikoregeln, Ziele für Sport und Gewichtsreduktion, US-Vergleich, Rezepte und Produktdaten. Seit 97beca4 verwendet Foodie den eigenen Energie- und Proteinwert in Tagesplan und Mahlzeiten. Andere Bezugswerte können dort auch EU-Etikettenwerte sein. Der Atlas bewertet die erfasste Zufuhr mit seinen eigenen Referenzgruppen und klinischen Sperren. Foodies Aminosäurenvergleich bezieht sich auf ein Proteinmuster je Gramm Eiweiß, der Atlas auf die Tagesmenge je kg Körpergewicht.

## Gleiche Fälle in zwei Formularen

Eingaben bei 175 cm und 70 kg. Geschlecht über Gruppennamen vergleichen. Die beiden Formulare kodieren weiblich und männlich umgekehrt. Der Atlas kann den gesamten PAL oder wie Foodie Alltag und Sport getrennt erfassen. Bei Foodie bedeutet der Sportwert 0 kein Zuschlag, 2 einmalig +0,3, 1 nur den Alltag bei unbeziffertem Training.

| Fall | Geprüftes Ergebnis |
|---|---|
| 40 Jahre, PAL 1,4, männlich / weiblich | 2.320 / 1.980 kcal Verbrauch, Rohwerte 2.318,17572 / 1.980,56432 kcal |
| Weiblich, 40 Jahre, PAL 2,1 | 2.970 kcal in beiden Formularen, auch bei Foodie 1,8 + 0,3. Ohne beziffertes Training bei 1,8 nur 2.550 kcal. |
| 64 → 65 Jahre, PAL 1,4 | DGE/ÖGE 56 → 70 g, EFSA durchgehend 58,1 g vor Anzeigerundung. Weiblich jeweils 1.860 kcal nach Rundung. |
| 95 → 96 → leer → 40 Jahre | Atlas löscht das Ergebnis außerhalb seiner Grenzen. Foodie zeigt bei 96 Jahren ausdrücklich die bisherige Schätzung, bei leerer Angabe keinen alten Wert. Beide rechnen nach gültiger Eingabe erneut. |
| Risikofall | Foodie verwirft den Tageswert. Der Atlas sperrt bei Nierenerkrankung und Sarkopenie das persönliche Proteinziel einschließlich Vergleich und CSV. |

Acht Grundprofile, 16 Sportfälle in beiden Formularen, acht direkte Prüfungen des Foodie-Zuschlags von 0,3 PAL mit Materia und zwei weitere Vergleiche bei gleichem effektivem PAL. Rohwerte mit Toleranz unter 10⁻⁸, angezeigte kcal exakt. Die 87 kcal im Apfeltest sind Zufuhr, die oben genannten kcal geschätzter Verbrauch.

**Übrige Doppelpflege** · Der [Foodie-Randpfad](https://github.com/bummsgeordy/Foodie/blob/97beca4b2ebbbe74592a023e33f3612bfb974f42/erweiterung.js) verwendet dieselbe Ruheenergieformel, denselben PAL-Zuschlag und dieselbe Rundung wie [Materia](../materia/rechner.js). Der Unterschied liegt im Anwendungsbereich. Atlas 19–95 Jahre, 130–220 cm, 35–220 kg. Foodie 19–110 Jahre, 120–230 cm, 30–300 kg. Beim nächsten Versionswechsel den arithmetischen Teil auslagern und zwei ausdrücklich begrenzte Eingabeprüfungen vorschalten. Eine gemeinsame breite Freigabe würde Atlas-Sperren aufheben. Abnahmekriterien sind gleiche Rohwerte, erhaltene Hinweise und leere Ausgaben bei ungültigen oder gesperrten Angaben.

## Gleiche Lebensmittel

Die [Foodie-Datendokumentation](https://github.com/bummsgeordy/Foodie/blob/97beca4b2ebbbe74592a023e33f3612bfb974f42/src/materia/DATEN.md) trennt den historischen Vorlagenvergleich vom heutigen Vergleich. 97 von 119 Foodie-Lebensmitteln stammen aus den 7.140 Einträgen des [BLS 4.0](https://doi.org/10.25826/Data20251217-134202-0). Bei allen 13.386 Komponenten stimmen Rohwert, Berechnungswert, Einheit, Messstatus und Herkunft überein. 679 Hauptfelder samt 150-g-Portion sowie separat 194 Portionen für B2 und Folat geprüft. Im **historischen** Vergleich sind 672 numerisch identisch, drei schon vorher offen und vier Salzwerte jetzt offen. Die 3.007 zusätzlichen Felder sind eine eigene Prüfung.

| Prüffall | Auswertung |
|---|---|
| 150 g Apfel F110100 | 87 kcal in beiden Rechenwegen |
| H130100 Haselnuss, H430100 Sonnenblumenkerne, H120100 Walnusskerne | Natrium unter Nachweisgrenze. Aus Natrium abgeleitetes Salz offen. |
| H742132 Kidneybohnen, gekocht | Natrium unter Bestimmungsgrenze. 0,0012 g Salz/100 g bleiben Rohwert, kein gesicherter Beitrag. |
| R114000 Jodsalz | Energie belegt null, Eisen offen. |
| 1 g Jodsalz plus je 30 g der vier Zutaten | Gleicher bekannter Beitrag. Atlas zeigt die Teilsumme mit Grund, Foodies Summenfunktion lässt das Gesamtergebnis offen. Die Tagesansicht kann bekannte Beiträge getrennt zeigen. Bei 0 g der zweiten Zutat besteht keine zusätzliche Lücke. |

Vier der 43 Salzlücken im Atlas befinden sich im Foodie-Auszug. In 14 Fällen wurden beide Atlasansichten und CSV gegen Foodies Portions- und Summenfunktionen geprüft. Das ist keine Abnahme aller Rezepte.

## Wiederholen und zurückwechseln

Im Atlasordner, mit getrennt gebauten Projekten und vorhandenen Foodie-Abhängigkeiten für die optionalen Tests unter Node ab 24.

```sh
python3 build.py --test --quellen
node ../Foodie/src/materia/daten-test.cjs
node ../Foodie/src/materia/profil-test.cjs
node ../Foodie/src/tageswerte-test.cjs
node abgleich-foodie.cjs
```

[Der optionale Test](../abgleich-foodie.cjs) lädt die erzeugten Formulare mit jsdom in zwei getrennten Dokumenten und prüft zusätzlich die Rohwerte. Bei getrennter Ablage den Foodie-Ordner als erstes Argument angeben. Kein Netz, Import oder Schreibzugriff auf Foodie. Der normale Build bleibt unabhängig.

Vor einem Versionswechsel Manifest, Quellbaum, Herkunft, Einheiten, Status, Zuordnung und Grenzen prüfen. Den neuen Stand in jedem Projekt getrennt übernehmen und beide Seiten offline testen. Bei Abweichungen das vorige zusammengehörige Set aus Modul, Manifest und Datenauszug im betroffenen Projekt wiederherstellen und neu bauen. Diese Prüfung hat weder einen Import noch eine Veröffentlichung ausgelöst.

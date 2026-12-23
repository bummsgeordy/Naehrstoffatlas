# Wie weit ist der Nährstoffatlas?

**23. Dezember 2026 · [Atlas 0.12.0](https://naehrstoffatlas.engert.me/) · Vitamin B12 sowie Grundlagen zu Folat, B2, Jod und Zink abgenommen · Gesamtfreigabe offen**

Der Atlas kann für Erwachsene bereits zeigen, wie sich Zufuhr und Referenzwerte unterscheiden und was der Austausch eines Lebensmittels verändert. Der größte Abstand zum Ziel liegt bei der zuverlässigen Auswertung eines eigenen Protokolls über längere Zeit, bei unterschiedlichen persönlichen Zielen und bei mehreren gleichzeitig geltenden Empfehlungen.

## Vier Fragen aus dem ursprünglichen Auftrag

| Frage | Heute ausprobierbar | Wesentliche Lücke |
|---|---|---|
| Welche Referenz gilt für mich? | [Analyse](https://naehrstoffatlas.engert.me/#analyse) mit 38 Hauptzeilen, DGE/ÖGE und EFSA, soweit passend, weiteren Quellen auf Wunsch und ausgewählten Sonderfällen | Die 40 internationalen Zeilen gelten für ein festes Beispiel. Für die persönliche Einordnung fehlen weitere Altersgruppen, Lebensphasen, Ziele und klinische Kombinationen. |
| Wie gut ist das begründet? | [Dreizehn Lehrbeispiele](https://naehrstoffatlas.engert.me/#quellen) einschließlich [Folat und Vitamin B2](Folat-und-B2.md), [Jod](Jod.md), [Zink](Zink.md) und [Selen](Selen.md), [40 Vergleichszeilen](https://naehrstoffatlas.engert.me/#vergleich) mit sechs Referenzwerken, [45 Wissensthemen](https://naehrstoffatlas.engert.me/#wissen), [35 DDG-Kästen](https://naehrstoffatlas.engert.me/#ddg) aus der Ausgabe 2025 | Die Mengen, die Sicherheit einzelner Endpunkte und die Übertragbarkeit brauchen eine dokumentierte fachliche Freigabe. 229 von 240 Vergleichsfeldern haben Belege, darunter auch qualitative Aussagen. Elf bleiben offen. |
| Was nehme ich auf? | [Erfassung](https://naehrstoffatlas.engert.me/#erfassen) mit drei Modellwochen, eigener Lebensmittelliste und manuellen Tageswerten aus einer App. [22 historische Gruppenmediane](https://naehrstoffatlas.engert.me/#deutschland) zum Vergleich. BLS 4.0 mit 7.140 Lebensmitteln, je 138 Komponenten und 34 Schnelleinträgen | Produktkorrekturen über B12 bei Pflanzendrinks hinaus ausbauen, unvollständige Tage erklären, geprüfte Importe und Wiederöffnen. Die Modellwochen sind keine repräsentative deutsche Verzehrsstudie. |
| Welche Änderung hilft und was verändert sie noch? | Suche, Mengenänderung, Tausch und Entfernen mit gemeinsamer Vorschau, Richtungsanzeige und ausdrücklicher Übernahme | Häufigkeiten pro Woche, Ziele, begründete Reihenfolge, verfügbare Produkte, Kosten und Aufwand. |

Die drei Zahlen 38, 40 und 45 beschreiben verschiedene Funktionen. Sie lassen sich weder addieren noch als einheitliche Abdeckungsquote lesen.

**Materia-Abgleich** · [Beide Formulare und 97 gemeinsame Lebensmittel](Materia-Abgleich.md) wurden mit derselben Materia-Fassung geprüft. Foodie 4fa058c verwendet die Tageswerte intern weiter. Ein neuer Import ist für diesen Stand unnötig. Die fachliche Freigabe bleibt eigenständig.

Seit 0.9.0 sind die wesentlichen Angaben und die Alternativen zur Eingabe sichtbar. Die [Sitemap](https://naehrstoffatlas.engert.me/#themen) zeigt pro Thema getrennte Ziele für Zufuhr, Vergleich und Wissen. Die 20 neuen Zeilen verwenden die vorhandenen BLS-Felder, soweit verfügbar. Die Einzelprüfung der zugrunde liegenden Empfehlungen und ihrer Übertragbarkeit bleibt eine eigene Aufgabe. Die manuelle Übertragung von Tageswerten ersetzt keinen Dateiimport.

## 29 ursprüngliche Abnahmefälle

| Einschätzung | Anzahl | Bedeutung |
|---|---:|---|
| Im Kern umgesetzt | **16** | Das wesentliche Verhalten ist im Atlas vorhanden. Die fachliche und geräteübergreifende Abnahme bleibt gesondert. |
| Teilweise | **7** | Es gibt eine konkrete Teilfunktion oder ein Lehrbeispiel. Mindestens ein wichtiger Schritt fehlt. |
| Offen | **5** | Der verlangte Ablauf oder die zugehörige Entscheidungslogik fehlt. |
| Geändert | **1** | Eine spätere Entscheidung hat die ursprüngliche Vorgabe ersetzt. |

**Einordnung des Abstands.** 16 der 29 Situationen lassen sich im Kern durchspielen. 12 erfordern noch Ausbau oder weitere Prüfung. Das ist keine Schätzung des erledigten Arbeitsaufwands. Ein vollständiger Verlauf, die Quellenhistorie und klinische Kombinationen sind wesentlich aufwendiger als ein einzelner Anzeigetest. Weitere Ziele wie die Ausweitung auf Kinder und die Einbindung in Foodie haben außerdem eigene Abnahmekriterien.

| Nr. | Prüfsituation | Stand | Beleg oder verbleibender Schritt |
|---:|---|---|---|
| 1 | Protein mit 70 Jahren, 70 kg, 60 g Zufuhr | Im Kern umgesetzt | [Lehrfall](https://naehrstoffatlas.engert.me/#beispiel-protein) mit 70 und 58,1 g sowie getrennter ESPEN-Einordnung. |
| 2 | Wechsel von 64 auf 65 Jahre | Im Kern umgesetzt | Menge und Referenztyp wechseln, die Zufuhr bleibt konstant. T-PROT |
| 3 | 12 mg Zink und unbekannte Phytatzufuhr | Im Kern umgesetzt | Die Auswahl bleibt offen, drei Szenarien sind wählbar. Keine automatische Ableitung aus der Ernährungsform. [Wochenvergleich](Zink.md). T-PLAN · T-ZINK |
| 4 | Pflanzendrink mit unbekannter Anreicherung | Im Kern umgesetzt | [B12](Vitamin-B12.md) bleibt bei C650000 offen, die Energie zählt. Im neuen Calciumvergleich bleibt der Gehalt ohne Angabe offen. Bei 15 Pflanzendrinks lässt sich B12 für eine Zeile ändern und zurücksetzen. T-ETIKETT |
| 5 | Obergrenze für bestimmte Verbindungen | Teilweise | [B6](https://naehrstoffatlas.engert.me/#wissen-b6) und [Magnesium](https://naehrstoffatlas.engert.me/#wissen-magnesium) trennen im Lehrfall die Mengen. Im eigenen Protokoll fehlen Form, Herkunft und transparente Behandlung unklarer Anteile. |
| 6 | Nierenkrankheit und mögliche Sarkopenie | Im Kern umgesetzt | Gezielte Sperre der Proteinempfehlung, beide Quellen und Hinweis auf ärztliche Planung einschließlich Simulation und CSV. T-KLIN |
| 7 | Frühere und heutige Leitlinien bei gleichem Essen | Offen | Versionen der Empfehlung und der Lebensmittelbasis getrennt umschaltbar machen. |
| 8 | Beide Ansichten, CSV und Wiederöffnen | Teilweise | Gleiche Ergebniswerte und bewusster CSV-Export. Ein geprüfter Weg zurück in den Atlas fehlt. |
| 9 | Datenschutz bei Eingabe, Import und Export | Teilweise | Verarbeitung im Tab, lokale Datei, keine Profilwerte in den neuen Links. Vollständigen Lauf mit Netzwerk- und Speicherprüfung einschließlich Import und Reset nachholen. |
| 10 | Früherer Gestationsdiabetes | Im Kern umgesetzt | Die Vorgeschichte ändert die Referenzen nicht. Keine Laborfelder. T-PLAN |
| 11 | Ernährungsform und zwei Lebensmittel | Teilweise | Modellwoche und eigene Erfassung sind getrennt. Einen ergänzten Schätztag mit nachvollziehbarem Modellanteil gibt es noch nicht. |
| 12 | Portion an fünf statt drei Wochentagen | Offen | Neue Portionen gelten für alle sieben Tage. Zwei zusätzliche Wochenportionen müssen noch gezielt wählbar werden. |
| 13 | Bedarfsdeckung und Muskelaufbau | Offen | Die Trainingsspanne ist umgesetzt. Hauptziel und Vergleichsziel lassen sich noch nicht umschalten. |
| 14 | Ähnlicher Nutzen bei fehlendem Preis | Offen | Preis und Aufwand als optionale Sortierkriterien einbauen. Unbekannte Preise bleiben offen. |
| 15 | Fehler an einer Quelle melden | Teilweise | Fußbereich und FAQ ermöglichen E-Mail-Entwürfe ohne angefügtes Profil. Direkter Bezug zu Quelle und Fassung mit Vorschau fehlt. |
| 16 | Mahlzeiten und Liste wechseln | Im Kern umgesetzt | Zuordnung und Summen bleiben erhalten. T-PLAN |
| 17 | Salz oberhalb der Orientierung | Im Kern umgesetzt | [Salzbeispiel](https://naehrstoffatlas.engert.me/#beispiel-salz) zeigt die Richtung und unterscheidet offene Beiträge. T-SALZ |
| 18 | Haferdrink gegen angereicherten Sojadrink tauschen | Im Kern umgesetzt | Bei 250 g ändern sich Energie, Protein und Calcium. Verwerfen erhält die Ausgangswerte, Übernehmen aktualisiert die Erfassung. T-PLAN und T-SIM |
| 19 | Unlösliche Ballaststoffe fehlen | Im Kern umgesetzt | Bei Vollkornnudeln E510000 bleiben 10,2 g je 100 g insgesamt sichtbar. Die Fraktion bleibt offen. T-PLAN |
| 20 | Typ-2-Diabetes und Ballaststoffe | Im Kern umgesetzt | [Bei 2.000 und 2.500 kcal](https://naehrstoffatlas.engert.me/#beispiel-ballaststoffe) sind die EASD- und ADA-Werte getrennt bzw. deckungsgleich. DDG ist als Beratungswert ergänzt. T-FASER |
| 21 | Typ-2-Diabetes, Calcium und Protein | Im Kern umgesetzt | Allgemeiner Vergleich für Calcium, keine pauschale Proteinzahl bei fehlendem Kontext. T-PLAN |
| 22 | Zweite von zwei Änderungen zurücknehmen | Im Kern umgesetzt | Der erste Vergleich lässt sich wiederherstellen. Bis zur Übernahme bleibt die Erfassung erhalten. T-PLAN und T-SIM |
| 23 | Lebensmittel außerhalb der Vorauswahl | Im Kern umgesetzt | Code-Suche, Datenansicht mit Komponenten und Herkunft, Übernahme erst bei Auswahl. T-BLS und T-PLAN |
| 24 | Ähnliche Quellen automatisch ausblenden | Geändert | Auf Wunsch werden DGE/ÖGE und EFSA bei passendem Profil gemeinsam gezeigt. Weitere Quellen lassen sich einblenden. T-REF |
| 25 | Fiktive Mindestwerte 25 und 35, Zufuhr 30 | Offen | Das Diagramm kann zwei Marker zeigen. Die Beurteilung einer Differenz anhand der Unsicherheit der Zufuhr ist noch zu entwickeln. |
| 26 | Identische Marker nach Umrechnung | Im Kern umgesetzt | Die berechneten 35 g bei 2.500 kcal teilen sich eine Position mit beiden Quellenzeichen. Herleitung pro Quelle. T-FASER |
| 27 | Unvereinbare klinische Unter- und Obergrenze | Teilweise | Der konkrete Proteinfall ist abgesichert. Der allgemeine Test für mindestens 35 und höchstens 25 über alle Filter, Ansichten und Ausgaben steht aus. |
| 28 | Kein Evidenzgrad im Original | Teilweise | Die Evidenztabelle unterscheidet redaktionelle Stufen und mit ★ markierte Originalbewertungen. Fehlende Originalgrade, eigene Prüfung und Freigabe durchgängig getrennt je Aussage hinterlegen. |
| 29 | Quellenwechsel und Simulation | Im Kern umgesetzt | Die Quellenauswahl ändert die Zufuhr nicht. Ausgangs- und Vergleichsspur verwenden dieselbe Auswahl. T-REF und T-PLAN |

Nachweise liegen in [Tests](../tests.js), [Prüffällen](../test-quellen.js), [Matrix](Quellenmatrix.md) und [Prüfbuch](Pruefstand.md). Die Fallnummern beziehen sich auf die Reihenfolge der ursprünglichen Abnahmeliste. Die dokumentierte Einordnung ist eine technische Bestandsaufnahme.

## Roadmap ab 0.12.0

**Nächster fachlicher Schritt ist die Abnahme von [Calcium und Magnesium](Calcium-und-Magnesium.md).** Die Getränkemengen, der Alterswechsel bei Calcium und die getrennte Einordnung der Magnesiumquellen sind als Lehrfälle umgesetzt. Zuerst die klinischen Grenzen, dann die Aussagen zur Vorbeugung und die Zuordnung der Obergrenzen prüfen. Danach Kalium und Phosphor mit derselben Trennung von gesunder Referenz und individueller Therapie bearbeiten.

**Nächster technischer Schritt ist das lokale Wiederöffnen.** Wer eine Woche erfasst hat, verliert beim Neuladen den bearbeitbaren Stand. Die installierbare App hält die Webdateien offline bereit. Die heutige CSV enthält Ergebnisse. Für den Wiedereinstieg brauchen wir eine bewusst gespeicherte lokale Datei mit den zugrunde liegenden Eingaben und einem überprüfbaren Datenstand.

### Was hat sich bei den 29 Fällen geändert?

Die Prüfung vom 23.12.2026 berücksichtigt die neuen Funktionen. Die Ergebnisse der Tabelle bleiben gleich. Die [Frage per E-Mail](https://naehrstoffatlas.engert.me/#frage-stellen) unterstützt Fall 15, bis zur gezielten Quellenkorrektur fehlen Quellenschlüssel und Fassung. Die [Evidenztabelle](https://naehrstoffatlas.engert.me/#evidenz) verbessert Fall 28, ein fehlender Originalgrad ist noch nicht bei jeder einzelnen Empfehlung ausdrücklich ausgewiesen. Das [Proteinmodell](Protein-bei-Adipositas.md) ergänzt die Fälle 1, 2 und 6. Einen Wechsel zwischen Bedarfsdeckung und Muskelaufbau nach Fall 13 bietet es noch nicht.

Die Übernahme von Selen, IOM bei Zink, Sport, US-Vergleich und Web-App aus 0.10.0 ist dokumentiert. Die Freigabe zur Veröffentlichung ist vom fachlichen Nachweis der Einzelregeln getrennt. Das [Prüfbuch](Pruefstand.md) hält diese Grenzen fest.

### Reihenfolge und Abnahme

| Priorität | Arbeit und Bezug zu den Fällen | Woran wir die Fertigstellung erkennen |
|---|---|---|
| **P0 · Medizinische Grenzen** | [Bezugsgewicht](Protein-bei-Adipositas.md) mit und ohne Ausschluss prüfen. Ergänzungen zu [Jod](Jod.md), [Folsäure und B2/IOM](Folat-und-B2.md) gesondert beurteilen. Fälle 6, 21, 27 und 28. | Für jede Regel sind Population, Stichtag, Quelle, Grad oder fehlender Originalgrad und verantwortliche Prüfung dokumentiert. Bei Konflikten bleibt die Warnung in beiden Ansichten, beim Quellenwechsel, in der Vorschau und im Export sichtbar. |
| **P0 · Mobil und Datenschutz** | [App auf einem echten iPhone](PWA.md) über das Symbol starten, offline neu öffnen, wieder online aktualisieren. Den Kontaktweg in Mail mit einem fiktiven Text bis zur Vorschau prüfen. Fall 9. | Offline bleiben Suche und Analyse nutzbar. Es gibt keine Übertragung von Profil oder Mahlzeiten. Im Entwurf erscheinen nur Empfänger, Betreff und eingegebene Frage. Das Update warnt vor Verlust flüchtiger Eingaben. |
| **P1 · Calcium und Magnesium** | [Beide Beispiele](Calcium-und-Magnesium.md) fachlich abnehmen. Fälle 4, 5 und 18. | Teilsummen bleiben erkennbar. Keine pauschale Calciumbegrenzung. Natürliches Magnesium bleibt aus der Rechnung zur Obergrenze heraus. |
| **P1 · Eigenes Protokoll** | Lokale Datei mit Version, Tagen, Mahlzeiten, Einheiten, BLS-Codes, eigenen Produktwerten und manuellen Lücken. Keine automatische Speicherung. Fälle 8, 9 und 16. | Nach Export, neuem Tab und Wiederöffnen stimmen Werte, Datenlücken und Quellen. Bei ungültiger oder neuerer Datei bleibt der aktuelle Stand erhalten. Erst danach Fddb, MyFitnessPal und YAZIO mit anonymisierten Formatmustern erproben. |
| **P2 · Wochenplanung** | Modellanteile sichtbar trennen und Häufigkeiten pro Wochentag wählen. Fälle 11, 12 und 22. | Eine Änderung von drei auf fünf Tage ergibt genau zwei zusätzliche Portionen. Zurücknehmen stellt den früheren Stand vollständig her. |
| **P2 · Ziele und Vergleich** | Bedarfsdeckung und Muskelaufbau als erste wählbare Ziele. Unterschiedliche Schwellen, unsichere Zufuhr und echte Konflikte getrennt erklären. Fälle 13, 25 und 27. | Ein Zielwechsel verändert die Zufuhr nicht. Bei 30 und zwei Mindestwerten von 25 und 35 werden die Aussagen getrennt. Bei unvereinbaren Unter- und Obergrenzen gibt es keine gemittelte Empfehlung. |
| **P3 · Zeit, Quellen und Auswahl** | Eigener Verlauf, Lebensphasen und historische Leitlinien getrennt anzeigen. Meldung direkt an einer Quelle mit sichtbarer Vorschau. Reihenfolge nach Nutzen, Kosten oder Aufwand. Fälle 7, 14 und 15. | Bei identischem Essen bleibt die Ursache einer Änderung erkennbar. Öffentliche Quellendaten lassen sich ohne Profil teilen. Fehlender Preis gilt als unbekannt. |

### Laufende Arbeit

- **Materia und Foodie** · Die gemeinsame Basis ist [erneut geprüft](Materia-Abgleich.md). Beim nächsten Versionswechsel FOL und RIBF im Foodie-Auszug prüfen. Die Gewichtsannahme bleibt vorerst im Atlas. Gemeinsame Faktoren werden in Materia gepflegt.
- **Quellen** · Die 43 offenen Salzbeiträge, den DDG-Volltext 2026 gegenüber 2025 und den Stand der Originalgrade verfolgen. Keine feste Quote für „bewertete“ Fragen anstreben. Unter den 225 Fragen sind auch sachlich unpassende Fragestellungen. Änderungen benötigen einen belegten Grund.
- **Weitere Beispiele** · Nach Calcium und Magnesium folgen Kalium, Phosphor, Natrium und Wasser, danach weitere Vitamine, Spurenelemente und Fettsäuren nach [Prüfreihenfolge](Vergleich.md).
- **Zielgruppen** · Für gesunde Erwachsene zuerst die Grundlagen vervollständigen. Dann pflanzliche Ernährung, Sport und Gewichtsreduktion vertiefen. Klinische Konstellationen benötigen eigene Regeln. Schwangerschaft, Stillzeit, Minderjährige und Resorptionsstörungen bleiben gesonderte Aufgaben.

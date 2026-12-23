# Wie weit ist der Nährstoffatlas?

**23. Dezember 2026 · [Atlas 0.10.0](https://naehrstoffatlas.engert.me/) · Vitamin B12 sowie Grundlagen zu Folat, B2, Jod und Zink abgenommen · Gesamtfreigabe offen**

Der Atlas kann für Erwachsene bereits zeigen, wie sich Zufuhr und Referenzwerte unterscheiden und was der Austausch eines Lebensmittels verändert. Der größte Abstand zum Ziel liegt bei der zuverlässigen Auswertung eines eigenen Protokolls über längere Zeit, bei unterschiedlichen persönlichen Zielen und bei mehreren gleichzeitig geltenden Empfehlungen.

## Vier Fragen aus dem ursprünglichen Auftrag

| Frage | Heute ausprobierbar | Wesentliche Lücke |
|---|---|---|
| Welche Referenz gilt für mich? | [Analyse](https://naehrstoffatlas.engert.me/#analyse) mit 38 Hauptzeilen, DGE/ÖGE und EFSA, soweit passend, weiteren Quellen auf Wunsch und ausgewählten Sonderfällen | Die 40 internationalen Zeilen gelten für ein festes Beispiel. Für die persönliche Einordnung fehlen weitere Altersgruppen, Lebensphasen, Ziele und klinische Kombinationen. |
| Wie gut ist das begründet? | [Elf Lehrbeispiele](https://naehrstoffatlas.engert.me/#quellen) einschließlich [Folat und Vitamin B2](Folat-und-B2.md), [Jod](Jod.md), [Zink](Zink.md) und [Selen](Selen.md), [40 Vergleichszeilen](https://naehrstoffatlas.engert.me/#vergleich) mit sechs Referenzwerken, [45 Wissensthemen](https://naehrstoffatlas.engert.me/#wissen), [35 DDG-Kästen](https://naehrstoffatlas.engert.me/#ddg) aus der Ausgabe 2025 | Die Mengen, die Sicherheit einzelner Endpunkte und die Übertragbarkeit brauchen eine dokumentierte fachliche Freigabe. 229 von 240 Vergleichsfeldern haben Belege, darunter auch qualitative Aussagen. Elf bleiben offen. |
| Was nehme ich auf? | [Erfassung](https://naehrstoffatlas.engert.me/#erfassen) mit drei Modellwochen, eigener Lebensmittelliste und manuellen Tageswerten aus einer App. [22 historische Gruppenmediane](https://naehrstoffatlas.engert.me/#deutschland) zum Vergleich. BLS 4.0 mit 7.140 Lebensmitteln, je 138 Komponenten und 34 Schnelleinträgen | Produktkorrekturen über B12 bei Pflanzendrinks hinaus ausbauen, unvollständige Tage erklären, geprüfte Importe und Wiederöffnen. Die Modellwochen sind keine repräsentative deutsche Verzehrsstudie. |
| Welche Änderung hilft und was verändert sie noch? | Suche, Mengenänderung, Tausch und Entfernen mit gemeinsamer Vorschau, Richtungsanzeige und ausdrücklicher Übernahme | Häufigkeiten pro Woche, Ziele, begründete Reihenfolge, verfügbare Produkte, Kosten und Aufwand. |

Die drei Zahlen 38, 40 und 45 beschreiben verschiedene Funktionen. Sie lassen sich weder addieren noch als einheitliche Abdeckungsquote lesen.

**P0 · Parallel in Foodie abgeschlossen** · [Beide Formulare und 97 gemeinsame Lebensmittel](Materia-Abgleich.md) wurden mit derselben Materia-Fassung geprüft. Foodie 97beca4 verwendet die Tageswerte intern weiter. Ein neuer Import ist für diesen Stand unnötig. Die fachliche Freigabe bleibt eigenständig.

Seit 0.9.0 sind die wesentlichen Angaben und die Alternativen zur Eingabe sichtbar. Die [Sitemap](https://naehrstoffatlas.engert.me/#sitemap) verknüpft die Verzeichnisse. Die 20 neuen Zeilen verwenden die vorhandenen BLS-Felder, soweit verfügbar. Die Einzelprüfung der zugrunde liegenden Empfehlungen und ihrer Übertragbarkeit bleibt eine eigene Aufgabe. Die manuelle Übertragung von Tageswerten ersetzt keinen Dateiimport.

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
| 4 | Pflanzendrink mit unbekannter Anreicherung | Im Kern umgesetzt | [B12](Vitamin-B12.md) bleibt bei C650000 offen, die Energie zählt. Bei 15 Pflanzendrinks lässt sich B12 für eine Zeile ändern und zurücksetzen. T-ETIKETT |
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
| 15 | Fehler an einer Quelle melden | Teilweise | Der Fußbereich öffnet eine E-Mail ohne Profildaten. Direkter Bezug zu Quelle und Fassung mit Vorschau fehlt. |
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
| 28 | Kein Evidenzgrad im Original | Teilweise | Die Lehrfälle erklären einzelne Originalgrade. Der neue Bereich kennzeichnet redaktionelle Stufen. Fehlende Originalgrade, eigene Prüfung und Freigabe durchgängig getrennt je Aussage hinterlegen. |
| 29 | Quellenwechsel und Simulation | Im Kern umgesetzt | Die Quellenauswahl ändert die Zufuhr nicht. Ausgangs- und Vergleichsspur verwenden dieselbe Auswahl. T-REF und T-PLAN |

Nachweise liegen in [Tests](../tests.js), [Prüffällen](../test-quellen.js), [Matrix](Quellenmatrix.md) und [Prüfbuch](Pruefstand.md). Die Fallnummern beziehen sich auf die Reihenfolge der ursprünglichen Abnahmeliste. Die dokumentierte Einordnung ist eine technische Bestandsaufnahme.

## In welcher Reihenfolge weiterarbeiten?

**Abgeschlossen am 23.12.2026** · Jan Engert hat [Vitamin B12](Vitamin-B12.md), [Folat bei Erwachsenen](Folat-und-B2.md#folat-bei-erwachsenen), [Vitamin B2 im Stand 0.9.2](Folat-und-B2.md#vitamin-b2), den [Jodsalzvergleich aus 0.9.3](Jod.md) und den [Zinkvergleich aus 0.9.4](Zink.md) fachlich abgenommen. Der technische Abgleich mit Foodie ist für die [dokumentierten Stände](Materia-Abgleich.md) abgeschlossen.

**Jetzt prüfen** · Das [Selenbeispiel](Selen.md), [IOM bei Zink](Zink.md), [Protein und Sport](Protein-und-Sport.md) sowie den [Abschnitt zu Jod](Jod.md#schwangerschaft-und-stillzeit) beurteilen. Die dritte B2-Perspektive und die Folsäureprävention separat prüfen.

| Priorität | Was zuerst zu tun ist | Woran wir die Fertigstellung erkennen |
|---|---|---|
| **P0 · Jod** | [Schwangerschaft, Stillzeit und Schilddrüse](https://naehrstoffatlas.engert.me/#jod-schwangerschaft-stillzeit) prüfen. | Die Präparatmenge zählt zur Gesamtzufuhr. Bei Schilddrüsenerkrankungen ist ärztliche Abstimmung nötig. |
| **P0 · Selen und Zink** | [Selen](https://naehrstoffatlas.engert.me/#beispiel-selen) und [IOM beim Phytatwechsel](https://naehrstoffatlas.engert.me/#beispiel-zink) prüfen. | Unbekannt bleibt offen. Der IOM-Wert für Zink ändert sich nur mit der Gruppe. |
| **P0 · Protein** | [Rechner und klinische Texte](Protein-und-Sport.md) prüfen. | Kein doppelter Energiezuschlag, klare Bezugsgewichte und klinische Sperren. |
| **P0 · Web-App** | [Installation auf einem iPhone](PWA.md), Neustart im Flugmodus, App-Wechsel und Update. | Die installierte App startet und rechnet ohne Netz. Kein erzwungenes Neuladen bei Eingaben. |
| **P0 · IOM bei Vitamin B2** | [IOM zuschalten und Alter wechseln](https://naehrstoffatlas.engert.me/#beispiel-b2). | Der Wechsel auf 51 Jahre ändert allein die DGE/ÖGE-Marker. Gemeinsame Werte lassen sich beiden Quellen zuordnen. |
| **P0 · Neue Präventionsinformation** | [Kinderwunsch und Schwangerschaft](https://naehrstoffatlas.engert.me/#folsaeure-kinderwunsch) redaktionell prüfen. | Die beiden Einnahmezeiten lassen sich ohne Verwechslung mit den Folatreferenzen erkennen. Keine individuelle Dosis im Profil, in der Vorschau oder in der CSV. |
| **P1 · Materia beim nächsten Versionswechsel** | Gemeinsame Energieformel mit zwei Eingabeprüfungen. FOL und RIBF als erste zusätzliche Foodie-Felder aus dem Auszug ableiten. | Alle bisherigen Grenz- und Profilfälle sowie 194 Portionsvergleiche stimmen weiter. Freigabe, Datenherkunft und Rückweg für beide Projekte dokumentiert. |
| **P1 · Produktangaben erweitern** | Weitere Produkte und Anreicherungen mit Herkunft und Bezugsmenge erfassen. B6 und Magnesium als Gegenprobe für Sicherheitsgrenzen nutzen. | Bei gleicher Gesamtmenge kann sich der relevante Anteil für eine Grenze unterscheiden. Unbekannte Mengen bleiben offen. Originalwerte sind wiederherstellbar. Fall 5. |
| **P2 · Eigene Protokolle** | Lokales Wiederöffnen vor externen Importen. Anonymisierte Muster zunächst für Fddb, dann für MyFitnessPal und YAZIO bei belegtem Format. | Export und Wiederöffnen unter gleicher Version erhalten Herkunft, Status und Ergebnis. Keine Schätzung ohne Kennzeichnung. Leere Tage, Zurücksetzen, Tabwechsel, Netzwerk und Speicher geprüft. Fälle 8, 9 und 11. |
| **P3 · Alltag und Ziele** | Wochentage, Haupt- und Vergleichsziel, fachliche oder persönliche Sortierung. Kosten und Aufwand ergänzen, sobald belastbare Daten vorliegen. | Von drei auf fünf Tage ergeben sich zwei zusätzliche Portionen. Ziele und Sortierung ändern die dokumentierte Zufuhr nicht. Fehlende Preise bleiben offen. Fälle 12, 13 und 14. |
| **P4 · Zeit und Quellen** | Eigenen Verlauf, Leitlinienstand und BLS-Version getrennt zeigen. Fehler an der Quelle melden können. | Bei festgehaltenem Essen ist die Ursache einer Änderung erkennbar. Ein Meldetext enthält nur öffentliche Angaben. Fälle 7 und 15. |
| **P4 · Klinische Kombinationen** | Unsicherheit bei verschiedenen Zielwerten und bei unvereinbaren Unter- und Obergrenzen in allen Ansichten berücksichtigen. | Für 30 bei Vorgaben von 25 und 35 beide Ergebnisse mit Unsicherheit zeigen. Bei unlösbarem Konflikt bleiben Zielzahl und Ausweichwert auch in Simulation und Export gesperrt. Fälle 25 und 27. |

### Nach der Prüfung von Selen

**Weitere Themen** · Für gesunde Erwachsene folgen gemäß [Prüfreihenfolge](Vergleich.md) Calcium, Magnesium, Kalium, Phosphor, Natrium und Wasser sowie die übrigen Vitamine, Spurenelemente und Fettsäuren. Die sechs geplanten Ziele sind Mangelvermeidung, Bedarfsdeckung, Prävention, gesundes Altern, Sport und Muskelaufbau sowie Unterstützung einer Behandlung.

**Zielgruppen** · Zuerst pflanzenbasierte Kost, Sport und Gewichtsreduktion vertiefen, danach Diabetes, Adipositas, Nierenkrankheit und Sarkopenie. Schwangerschaft, Stillzeit, Minderjährige und Resorptionsstörungen brauchen eigene Module mit Einschluss, Ausschluss und Freigabe.

**Fortlaufend** · Den DDG-Volltext 2026 mit der Fassung 2025 abgleichen, die 43 offenen Salzbeiträge im gesamten BLS klären und jede neue Regel fachlich prüfen. Mobile Bedienung und Offline-Nutzung mit jeder Version erneut prüfen. Die [Quellenpflege](Quellenpflege.md) ist geplant, ein monatlicher Lauf ist nicht aktiviert. Die [FAQ](https://naehrstoffatlas.engert.me/#fragen) bleiben auf Ernährung, Verständnis und Grenzen des Atlas ausgerichtet.

# Wie weit ist der Nährstoffatlas?

**Stand 23. Dezember 2026 · [Testversion 0.8.5](https://naehrstoffatlas.engert.me/) · Fachliche Freigabe offen**

Der Atlas kann für Erwachsene bereits zeigen, wie sich Zufuhr und Referenzwerte unterscheiden und was der Austausch eines Lebensmittels verändert. Der größte Abstand zum Ziel liegt bei der zuverlässigen Auswertung eines eigenen Protokolls über längere Zeit, bei unterschiedlichen persönlichen Zielen und bei mehreren gleichzeitig geltenden Empfehlungen.

## Vier Fragen aus dem ursprünglichen Auftrag

| Frage | Heute ausprobierbar | Wesentliche Lücke |
|---|---|---|
| Welche Referenz gilt für mich? | [Analyse](https://naehrstoffatlas.engert.me/#analyse) mit 18 Hauptzeilen, DGE/ÖGE und EFSA, soweit passend, weiteren Quellen auf Wunsch und ausgewählten Sonderfällen | Die 40 internationalen Zeilen gelten für ein festes Beispiel. Für die persönliche Einordnung fehlen weitere Altersgruppen, Lebensphasen, Ziele und klinische Kombinationen. |
| Wie gut ist das begründet? | [Fünf Lehrbeispiele](https://naehrstoffatlas.engert.me/#quellen), [40 Vergleichszeilen](https://naehrstoffatlas.engert.me/#vergleich) mit sechs Referenzwerken, [45 Wissensthemen](https://naehrstoffatlas.engert.me/#wissen), [35 DDG-Kästen](https://naehrstoffatlas.engert.me/#ddg) aus der Ausgabe 2025 | Die Mengen, die Sicherheit einzelner Endpunkte und die Übertragbarkeit brauchen eine dokumentierte fachliche Freigabe. 229 von 240 Vergleichsfeldern haben Belege, darunter auch qualitative Aussagen. Elf bleiben offen. |
| Was nehme ich auf? | [Erfassung](https://naehrstoffatlas.engert.me/#erfassen) mit drei Modellwochen, eigener Eingabe, Mahlzeiten oder Liste, Tag und Wochenmittel. BLS 4.0 mit 7.140 Lebensmitteln, je 138 Komponenten und 34 Schnelleinträgen | Eigene Produkte und Anreicherungen korrigieren, unvollständige Tage erklären, geprüfte Importe und Wiederöffnen. Die Modellwochen sind keine repräsentative deutsche Verzehrsstudie. |
| Welche Änderung hilft und was verändert sie noch? | Austausch, Mengenänderung und mehrere reversible Schritte mit Vergleich der Nährstoffe | Häufigkeiten pro Woche, Ziele, begründete Reihenfolge, verfügbare Produkte, Kosten und Aufwand. |

Die drei Zahlen 18, 40 und 45 beschreiben verschiedene Funktionen. Sie lassen sich weder addieren noch als einheitliche Abdeckungsquote lesen. Die [gemeinsame Bibliothek Materia](../materia/README.md) liegt als 0.8.0-local im Atlas. Acht Kombinationen der beiden Eingabeformate werden getestet. Der Einbau in Foodie und die Prüfung an beiden echten Formularen sind ein eigener Auftrag.

## 29 ursprüngliche Abnahmefälle

| Einschätzung | Anzahl | Bedeutung |
|---|---:|---|
| Im Kern umgesetzt | **15** | Das wesentliche Verhalten ist in der Testversion vorhanden. Die fachliche und geräteübergreifende Abnahme bleibt gesondert. |
| Teilweise | **8** | Es gibt eine konkrete Teilfunktion oder ein Lehrbeispiel. Mindestens ein wichtiger Schritt fehlt. |
| Offen | **5** | Der verlangte Ablauf oder die zugehörige Entscheidungslogik fehlt. |
| Geändert | **1** | Eine spätere Entscheidung hat die ursprüngliche Vorgabe ersetzt. |

**Einordnung des Abstands.** Rund die Hälfte der beschriebenen Situationen lässt sich im Kern durchspielen. 13 erfordern noch Ausbau oder weitere Prüfung. Das ist keine Schätzung des erledigten Arbeitsaufwands. Ein vollständiger Verlauf, die Quellenhistorie und klinische Kombinationen sind wesentlich aufwendiger als ein einzelner Anzeigetest. Weitere Ziele wie die Ausweitung auf Kinder und die Einbindung in Foodie haben außerdem eigene Abnahmekriterien.

| Nr. | Prüfsituation | Stand | Beleg oder verbleibender Schritt |
|---:|---|---|---|
| 1 | Protein mit 70 Jahren, 70 kg, 60 g Zufuhr | Im Kern umgesetzt | [Lehrfall](https://naehrstoffatlas.engert.me/#beispiel-protein) mit 70 und 58,1 g sowie getrennter ESPEN-Einordnung. |
| 2 | Wechsel von 64 auf 65 Jahre | Im Kern umgesetzt | Menge und Referenztyp wechseln, die Zufuhr bleibt konstant. T-PROT |
| 3 | 12 mg Zink und unbekannte Phytatzufuhr | Im Kern umgesetzt | Die Auswahl bleibt offen, drei Szenarien sind wählbar. Keine automatische Ableitung aus der Ernährungsform. T-PLAN |
| 4 | Pflanzendrink mit unbekannter Anreicherung | Teilweise | Beim Reisdrink C650000 bleibt B12 offen, die Energie zählt. Selektive Korrektur anhand des Etiketts fehlt. |
| 5 | Obergrenze für bestimmte Verbindungen | Teilweise | [B6](https://naehrstoffatlas.engert.me/#wissen-b6) und [Magnesium](https://naehrstoffatlas.engert.me/#wissen-magnesium) trennen im Lehrfall die Mengen. Im eigenen Protokoll fehlen Form, Herkunft und transparente Behandlung unklarer Anteile. |
| 6 | Nierenkrankheit und mögliche Sarkopenie | Im Kern umgesetzt | Gezielte Sperre der Proteinempfehlung, beide Quellen und Hinweis auf ärztliche Planung einschließlich Simulation und CSV. T-KLIN |
| 7 | Frühere und heutige Leitlinien bei gleichem Essen | Offen | Versionen der Empfehlung und der Lebensmittelbasis getrennt umschaltbar machen. |
| 8 | Beide Ansichten, CSV und Wiederöffnen | Teilweise | Gleiche Ergebniswerte und bewusster CSV-Export. Ein geprüfter Weg zurück in den Atlas fehlt. |
| 9 | Datenschutz bei Eingabe, Import und Export | Teilweise | Verarbeitung im Tab, lokale Datei, keine Profilwerte in den neuen Links. Vollständigen Lauf mit Netzwerk- und Speicherprüfung einschließlich Import und Reset nachholen. |
| 10 | Früherer Gestationsdiabetes | Im Kern umgesetzt | Die Vorgeschichte ändert die Referenzen nicht. Keine Laborfelder. T-PLAN |
| 11 | Ernährungsform und zwei Lebensmittel | Teilweise | Modellwoche und eigene Erfassung sind getrennt. Einen ergänzten Schätztag mit nachvollziehbarem Modellanteil gibt es noch nicht. |
| 12 | Portion an fünf statt drei Wochentagen | Offen | Zwei zusätzliche Wochenportionen müssen gezielt simuliert werden können. |
| 13 | Bedarfsdeckung und Muskelaufbau | Offen | Die Unterscheidung ist erklärt. Hauptziel und Vergleichsziel lassen sich noch nicht umschalten. |
| 14 | Ähnlicher Nutzen bei fehlendem Preis | Offen | Preis und Aufwand als optionale Sortierkriterien einbauen. Unbekannte Preise bleiben offen. |
| 15 | Fehler an einer Quelle melden | Teilweise | Der Fußbereich öffnet eine E-Mail ohne Profildaten. Direkter Bezug zu Quelle und Fassung mit Vorschau fehlt. |
| 16 | Mahlzeiten und Liste wechseln | Im Kern umgesetzt | Zuordnung und Summen bleiben erhalten. T-PLAN |
| 17 | Salz oberhalb der Orientierung | Im Kern umgesetzt | [Salzbeispiel](https://naehrstoffatlas.engert.me/#beispiel-salz) zeigt die Richtung und unterscheidet offene Beiträge. T-SALZ |
| 18 | Haferdrink gegen angereicherten Sojadrink tauschen | Im Kern umgesetzt | Bei 250 g ändern sich Energie, Protein und Calcium. Zurücksetzen stellt die Ausgangswerte wieder her. T-PLAN |
| 19 | Unlösliche Ballaststoffe fehlen | Im Kern umgesetzt | Bei Vollkornnudeln E510000 bleiben 10,2 g je 100 g insgesamt sichtbar. Die Fraktion bleibt offen. T-PLAN |
| 20 | Typ-2-Diabetes und Ballaststoffe | Im Kern umgesetzt | [Bei 2.000 und 2.500 kcal](https://naehrstoffatlas.engert.me/#beispiel-ballaststoffe) sind die EASD- und ADA-Werte getrennt bzw. deckungsgleich. DDG ist als Beratungswert ergänzt. T-FASER |
| 21 | Typ-2-Diabetes, Calcium und Protein | Im Kern umgesetzt | Allgemeiner Vergleich für Calcium, keine pauschale Proteinzahl bei fehlendem Kontext. T-PLAN |
| 22 | Zweite von zwei Änderungen zurücknehmen | Im Kern umgesetzt | Der erste Vergleich lässt sich wiederherstellen. Die ursprüngliche Erfassung bleibt erhalten. T-PLAN |
| 23 | Lebensmittel außerhalb der Vorauswahl | Im Kern umgesetzt | Code-Suche, Datenansicht mit Komponenten und Herkunft, Übernahme erst bei Auswahl. T-BLS und T-PLAN |
| 24 | Ähnliche Quellen automatisch ausblenden | Geändert | Auf Wunsch werden DGE/ÖGE und EFSA bei passendem Profil gemeinsam gezeigt. Weitere Quellen lassen sich einblenden. T-REF |
| 25 | Fiktive Mindestwerte 25 und 35, Zufuhr 30 | Offen | Das Diagramm kann zwei Marken zeigen. Die Beurteilung einer Differenz anhand der Unsicherheit der Zufuhr ist noch zu entwickeln. |
| 26 | Identische Marken nach Umrechnung | Im Kern umgesetzt | Die berechneten 35 g bei 2.500 kcal teilen sich eine Position mit beiden Quellenzeichen. Herleitung pro Quelle. T-FASER |
| 27 | Unvereinbare klinische Unter- und Obergrenze | Teilweise | Der konkrete Proteinfall ist abgesichert. Der allgemeine Test für mindestens 35 und höchstens 25 über alle Filter, Ansichten und Ausgaben steht aus. |
| 28 | Kein Evidenzgrad im Original | Teilweise | Die Lehrfälle erklären einzelne Originalgrade. Der neue Bereich kennzeichnet redaktionelle Stufen. Fehlende Originalgrade, eigene Prüfung und Freigabe durchgängig getrennt je Aussage hinterlegen. |
| 29 | Quellenwechsel und Simulation | Im Kern umgesetzt | Die Quellenauswahl ändert die Zufuhr nicht. Ausgangs- und Vergleichsspur verwenden dieselbe Auswahl. T-REF und T-PLAN |

Nachweise liegen in [Tests](../tests.js), [Prüffällen](../test-quellen.js), [Matrix](Quellenmatrix.md) und [Prüfbuch](Pruefstand.md). Die Fallnummern beziehen sich auf die Reihenfolge der ursprünglichen Abnahmeliste. Die dokumentierte Einordnung ist eine technische Bestandsaufnahme.

## In welcher Reihenfolge weiterarbeiten?

| Schritt | Ziel | Woran wir die Fertigstellung erkennen |
|---|---|---|
| **1 · Den ersten vollständigen Alltagstest abschließen** | B12, Folat und B2 anhand der drei Modellwochen fachlich prüfen. Eigene Produkte mit Angaben je Portion oder 100 g ergänzen, unbekannte Anreicherung offen lassen. B6 und Magnesium als Kontrollfälle für unterschiedliche Quellen nutzen. | Bei demselben Getränk ändert ein korrigierter B12-Wert nur die betroffenen Summen. Quelle, Einheit und Unsicherheit sind sichtbar. Das ursprüngliche Protokoll lässt sich wiederherstellen. |
| **2 · Eigene Daten verlässlich nutzen** | Lokales Wiederöffnen, anonymisierte Importmuster zuerst für Fddb, danach MyFitnessPal und YAZIO bei belegtem Format. Modellanteile sichtbar trennen. | Export und Wiederöffnen liefern bei gleicher Version dieselben Zahlen. Netzwerk- und Speichertests, leere Tage, Zurücksetzen und Tabwechsel bestehen. Keine Kontoverknüpfung. |
| **3 · Alltag und Ziele vergleichen** | Wochenhäufigkeit, Haupt- und Vergleichsziel, fachliche oder persönliche Sortierung. Die sechs Ziele sind Mangelvermeidung, Bedarfsdeckung, Prävention, gesundes Altern, Sport und Muskelaufbau sowie Unterstützung einer Behandlung. Kosten und Aufwand ergänzen, sobald belastbare Daten vorliegen. | Drei auf fünf Tage ergibt zwei zusätzliche Portionen. Ziele und Sortierung ändern die dokumentierte Zufuhr nicht. Fehlende Preise bleiben offen. |
| **4 · Quellen und Zeit verständlich machen** | Lebensphasen, eigener Verlauf und historischer Wissensstand separat zeigen. Evidenz und Empfehlung je Endpunkt dokumentieren. Rückmeldungen direkt an öffentlichen Belegen ermöglichen. | Bei festgehaltenem Essen ist erkennbar, welche Änderung von der Leitlinie und welche vom BLS kommt. Ein Meldetext enthält nur öffentliche Angaben. |
| **5 · Geltungsbereich erweitern** | Nach gesunden Erwachsenen vegetarische und vegane Kost, Sport und Gewichtsreduktion, Diabetes und Adipositas, Nierenkrankheit und Sarkopenie. Danach Schwangerschaft und Stillzeit, Kinder und Jugendliche, Resorptionsstörungen und weitere Erkrankungen. | Pro Modul sind Einschluss, Ausschluss, Quellenkonflikte und Freigabe geprüft. Bei ungelösten Konflikten erscheint in keiner Ansicht eine Ausweichzahl. |

**Durchgehend erforderlich.** Fachliche Prüfung vor Freigabe jeder neuen Regel, Abgleich des DDG-Volltexts 2026, Prüfung der 43 offenen Salzbeiträge, zugängliche mobile und lokale Nutzung sowie reproduzierbare Versionswechsel. Die [Quellenpflege](Quellenpflege.md) ist geplant, ein monatlicher Lauf ist nicht aktiviert. Die [FAQ](https://naehrstoffatlas.engert.me/#fragen) bleiben auf Ernährung, Verständnis und Grenzen des Atlas ausgerichtet.

**Übergabe an Foodie.** Die geprüfte Materia-Fassung mit Manifest, Versionsregeln und BLS-Teilauszug festschreiben. In einem separaten Schritt beide tatsächlichen Eingabeformulare und Ausgaben gegeneinander prüfen, einschließlich Einheiten, fehlender Mengen und Doppelzählung von Sport. Persönliche Angaben bleiben jeweils im eigenen Tab.

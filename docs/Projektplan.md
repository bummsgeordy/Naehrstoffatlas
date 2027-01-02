# Wie weit ist der Nährstoffatlas?

[Gemeinsame Roadmap vom 31.12.2026](Roadmap-2026-12-31.md) · Materia, Nährstoffatlas und Foodie. 26 der 29 ursprünglichen Abnahmefälle sind im vereinbarten Umfang technisch umgesetzt. Die Fälle 12, 14 und 24 wurden bewusst geändert.

## Version 0.43.1 · Was zeigt der Vergleich?

Die Beispiele zu [Fettqualität und Klimawirkung](Lebensmittelvergleich.md) trennen die berechneten Werte von gesundheitlichen und sozialen Fragen. Rechner und Materia 0.9.1-local bleiben unverändert.

## Version 0.43.0 · Gemeinsame Energieformel und Kochbuch

Die [technische Prüfung von P0 und P1](Materia-Abgleich.md) umfasst den Wechsel von 0.42.0 mit einer älteren Protokolldatei und alle 35 Grundrezepte. Foodie bezieht 18 weitere Kochbuchzutaten aus Materia 0.9.1-local. Die Empfehlungstabellen und die persönlichen Ziele bleiben gleich. Bei der Übernahme einer gegessenen Portion geht es um einen [optionalen nächsten Schritt](Roadmap-2026-12-31.md#drei-beispiele-für-die-erste-übernahme).

## Ausgangslage vor 0.43.0

Der [Vergleich mit Foodie 10c78b8](Materia-Abgleich.md#rezeptvergleich) umfasst jetzt auch die 35 Grundrezepte. Bei 18 lassen sich bereits alle Zutaten über gemeinsame Codes abbilden. Die übrigen 17 enthalten mindestens eine weitere Zutat, die gesondert behandelt werden muss. Die [Prioritäten](Roadmap-2026-12-31.md#prioritäten-für-die-nächste-runde) trennen die gemeinsame Datenpflege von der optionalen Übernahme einer Portion.

## Version 0.42.0 · Fleischersatz

[Nahrungsergänzungsmittel](Pruefbogen-040.md), [Süßstoffe](Fragen-und-Suessstoffe.md) und [Fleischersatzprodukte](Fleischersatz.md) sind fachlich abgenommen. [Fleischersatz](https://naehrstoffatlas.engert.me/#faq-fleischersatz) ist der dritte Direkteinstieg. Zwei neutrale Portionsvergleiche und zwölf kurze Antworten führen zu [sieben Produktgruppen in Foodie](https://foodie.engert.me/alltag-etikett.html#fleischersatz). Die persönliche Faustregel trägt den Daumen. Zu jeder Antwort gibt es getrennte Fachbelege.

[Entscheidungen, Originalquellen und Gegenbefunde](Fleischersatz.md) · Keine neuen Rechenziele. Die Fassung 0.41.0 ist im Versionsarchiv hinterlegt. Die Produktbeispiele bleiben in Foodie und die Links übergeben nur das Thema.

## Version 0.41.0 · Kürzere Wege zu den Antworten

Die [Fragen und Antworten](https://naehrstoffatlas.engert.me/#fragen) führen direkt zu [Nahrungsergänzungsmitteln](https://naehrstoffatlas.engert.me/#wissen-praeparate) und [Süßstoffen](https://naehrstoffatlas.engert.me/#faq-suessstoffe). Zu beiden Themen gibt es eigene Leseseiten. Die Suche versteht auch E-Nummern. Die 45 Nährstoffthemen sind alphabetisch geordnet.

[Neun fachliche Entscheidungen, Originalquellen, Prüfungen und Grenzen](Fragen-und-Suessstoffe.md) · Die persönlichen Mengen, der Datenstand von Materia und das Dateiformat bleiben unverändert. Die vorangegangene App-Fassung 0.40.0 ist im Versionsarchiv hinterlegt.

## Version 0.40.0 · Präparate und Fragen aus dem Alltag

[Prüfergebnisse und Grenzen](Pruefbogen-040.md) · [223 Regeln und ihre Belege](Regelregister-040.md) · [Protokolle mit mehreren Präparaten](Protokoll.md)

- Im Atlas mehrere Quellen pro Tag erfassen, Doppelzählungen verhindern und die richtige Stoffform für die Obergrenze prüfen. Ein einzelner hoher Tageswert bleibt auch außerhalb des gewählten Mittels sichtbar.
- [Präparate](https://naehrstoffatlas.engert.me/#wissen-praeparate), [Kreatin](https://naehrstoffatlas.engert.me/#faq-kreatin), [Süßungsmittel](https://naehrstoffatlas.engert.me/#faq-suessstoffe) und [Fleischalternativen](https://naehrstoffatlas.engert.me/#faq-fleischersatz) sind mit den [Packungsbeispielen in Foodie](https://foodie.engert.me/alltag-etikett.html) verbunden. Es werden keine persönlichen Eingaben übertragen.
- P0 und P1 sind technisch geprüft. Für diese Fassung sind weder eine unabhängige fachliche Zweitprüfung noch Verständnistests mit Personen, ein echtes iPhone oder VoiceOver belegt. Die persönlichen Referenzwerte bleiben unverändert.

## Vorheriger Stand · Umwelt

**Fassung 0.39.1 vom 31. Dezember 2026** · [Prüfung der 43 Lebensmittel](Umwelt-Prioritaet-4.md) · [Drei getrennte Materia-Bereiche](Materia-Abgleich.md) · [Umweltmodelle und 16 Entscheidungen](Umwelt.md) · [Fachprüfung zu 0.38.0](Materia-Fachpruefung.md)

1. **Umgesetzt** · Gemeinsame Schnittstelle 0.9.0-local, Ernährung, Referenzwerte und Umwelt getrennt versioniert. Die persönlichen Berechnungen und Nährstoffprofile bleiben unverändert.
2. **Umgesetzt** · Foodie zeigt die sechs Schritte bis zum Verzehr, die fünf Wirkungen im Portionsvergleich und alle 16 in der Phasenansicht. Die deutsche ifeu-Auswahl bleibt getrennt.
3. **Umgesetzt** · Alle französischen Rechner verwenden 4.0. Der Rückblick auf 3.2 gilt für dieselbe Auswahl und Menge. Der Atlas zeigt das Beispiel mit Tomaten und führt direkt in Foodie zum Vergleich.
4. **Geprüft** · Alle 43 bisher offenen Lebensmittel wurden einzeln beurteilt. 17 lassen sich ergänzen, zwei dienen nur der Einordnung und 24 bleiben offen. Bei neuen Datensätzen zuerst Rezeptur, Bezugsgewicht und Garverfahren prüfen. [Einzelbelege und Kriterien](Umwelt-Prioritaet-4.md)

[Tagesübersicht und Analyse · Standard- und Fachansicht](Standardansicht.md)

**Prüfumfang** · Ich prüfe neue oder geänderte Referenzwerte an ihren Originalquellen und gehe konkreten Widersprüchen nach. Eine zweite, flächendeckende Einzelprüfung aller 240 internationalen Quellenfelder gehört nicht zum Projekt. Die beiden offenen Chloridfelder bleiben sichtbar.

**31. Dezember 2026 · [Atlas 0.39.1](https://naehrstoffatlas.engert.me/) · Vitamin B12, Calcium, Magnesium, Kalium, Phosphor, Natrium, Wasser, Vitamin C, B1, B6, Niacin, Pantothensäure, Biotin, Vitamin A, E, K, Cholin, Kupfer, Mangan, Chlorid, Molybdän, Chrom, Kohlenhydrate inklusive Diabetes, Fett, Zucker, Fettsäuren und Omega-3 sowie Grundlagen zu Folat, B2, Jod und Zink abgenommen · Gesamtfreigabe offen**

**[Zwei Fragen aus Podcasts](Podcast-Einordnung.md)** · Die Vergleiche zu Aminosäuren und Samenölen sind im Wissensbereich ergänzt. Sie helfen, Blutwerte von der aufgenommenen Menge und die Zusammensetzung eines Lebensmittels von möglichen Langzeiteffekten zu unterscheiden. Die persönlichen Ziele bleiben gleich.

**[Fachprüfung vom 27. Dezember](Fachpruefung-036.md)** · 16 Entscheidungen sind abgestimmt. Die 45 Zeitvergleiche und die zuvor offenen Evidenzfragen sind einzeln durchgesehen. In 76 Fällen reichen die Belege für die konkrete Frage weiterhin nicht aus. Den Volltext zur Ernährung bei Typ-2-Diabetes habe ich mit der Vorfassung abgeglichen.

Der Atlas zeigt für Erwachsene, wie sich Zufuhr und Referenzwerte unterscheiden und was der Austausch eines Lebensmittels verändert. Im [Zeitvergleich](Zeitvergleich.md) kannst du bei gleichem Essen Änderungen der Empfehlung und der Lebensmitteldaten getrennt untersuchen.

## Vereinbart · Stufe 2

Der Atlas erklärt Referenzen, kennzeichnet Unsicherheit und hilft dir, einzelne sinnvolle Änderungen zu prüfen. Die automatische Optimierung, Preisvergleiche, Rezepte und Wochenplanung gehören zu Foodie.

**Abgenommen mit 0.28.1** · [Mangelernährung, Aufnahmestörungen und Ernährung nach Magenoperationen](Ernaehrung-und-Aufnahme.md). Die Schutzfunktion setzt alle persönlichen Zielwerte bei gewähltem Warnhinweis aus.

**Abgenommen mit 0.28.2** · [Protein bei Nierenkrankheit und Muskelabbau sowie Schwangerschaftsdiabetes](Quellen-und-Zielkonflikte-028.md). Von einem Zielkonflikt sprechen wir nur bei gleichzeitig geltenden, unvereinbaren Vorgaben für dieselbe Frage, die sich auch anhand der Leitlinien nicht auflösen lassen. Die Praxisempfehlung der Deutschen Diabetes Gesellschaft zu Typ 2 vom Dezember 2026 wurde inzwischen [im Volltext geprüft](Fachpruefung-036.md).

## Vier Fragen aus dem ursprünglichen Auftrag

| Frage | Heute ausprobierbar | Wesentliche Lücke |
|---|---|---|
| Welche Referenz gilt für mich? | [Analyse](https://naehrstoffatlas.engert.me/#analyse) mit 38 Hauptzeilen, in [Schwangerschaft und Stillzeit](Lebensphasen.md) 40 Zeilen mit bis zu 33 passenden Markern, DGE/ÖGE und EFSA, soweit passend, weiteren Quellen auf Wunsch und ausgewählten Sonderfällen | Die 40 internationalen Zeilen gelten für ein festes Beispiel. Für die persönliche Einordnung fehlen weitere Altersgruppen, Lebensphasen, Ziele und klinische Kombinationen. |
| Wie gut ist das begründet? | [37 Lehrbeispiele](https://naehrstoffatlas.engert.me/#quellen), [40 Vergleichszeilen](https://naehrstoffatlas.engert.me/#vergleich) mit sechs Referenzwerken, [225 Evidenzfragen](Wissen.md), [35 DDG-Kästen und ein Begleittext von Dezember 2026](https://naehrstoffatlas.engert.me/#ddg) sowie [45 Themen im Zeitvergleich](Zeitvergleich.md) | 238 von 240 Vergleichsfeldern haben Belege, darunter 12 qualitative Aussagen. Für Chlorid sind zwei Fundstellen offen. Die unabhängige Freigabe je Regel bleibt eine eigene Aufgabe. |
| Was nehme ich auf? | [Erfassung](https://naehrstoffatlas.engert.me/#erfassen) mit drei Modellwochen, eigener Lebensmittelliste und manuellen Tageswerten aus einer App sowie Präparaten je Tag. [Lokale Protokolldatei](Protokoll.md) für Tag, Woche oder manuelle Werte. [22 historische Gruppenmediane](https://naehrstoffatlas.engert.me/#deutschland) zum Vergleich. BLS 4.0 mit 7.140 Lebensmitteln, je 138 Komponenten, 34 Schnelleinträgen und [Berichtigungen](BLS-Korrekturen.md) | Produktangaben über B12 bei Pflanzendrinks hinaus ausbauen. Fremdformate nur mit nachvollziehbarer Zuordnung übernehmen. Die Modellwochen sind keine repräsentative deutsche Verzehrsstudie. |
| Welche Änderung hilft und was verändert sie noch? | Suche, Mengenänderung, Tausch und Entfernen mit gemeinsamer Vorschau, Richtungsanzeige und ausdrücklicher Übernahme | Der Wechsel zum konkreten Foodie-Rezept erfolgt über Themenlinks. Die Produktoptimierung gehört zu Foodie. |

Die 40 Zeilen der persönlichen Analyse in Schwangerschaft und Stillzeit und die 40 internationalen Vergleiche für ein festes Beispiel mit 40 Jahren haben unterschiedliche Bezugsgruppen. Die 45 Wissensthemen gehen über beide Ansichten hinaus.

**Materia-Abgleich** · [Gegenprobe mit Foodie](Materia-Abgleich.md) bestanden. 97 × 138 Komponenten stimmen überein. Bei jeder Aktualisierung beide Projekte erneut mit denselben Profilen und Portionen testen.

Seit 0.9.0 sind die wesentlichen Angaben und die Alternativen zur Eingabe sichtbar. Die [Sitemap](https://naehrstoffatlas.engert.me/#sitemap) zeigt pro Thema getrennte Ziele für Zufuhr, Vergleich und Wissen. Die 20 neuen Zeilen verwenden die vorhandenen BLS-Felder, soweit verfügbar. Die Einzelprüfung der zugrunde liegenden Empfehlungen und ihrer Übertragbarkeit bleibt eine eigene Aufgabe. Die manuelle Übertragung von Tageswerten ersetzt keinen Dateiimport.

## 29 ursprüngliche Abnahmefälle

Abgenommen mit 0.29.1 · [Zielkonflikte und unterschiedliche Mindestmengen](Quellen-und-Zielkonflikte-028.md) sowie der [Umgang mit Lücken und der zusätzliche Tagesdurchschnitt](Protokoll.md).

| Einschätzung | Anzahl | Bedeutung |
|---|---:|---|
| Im Kern umgesetzt | **26** | Das wesentliche Verhalten ist im Atlas vorhanden. Die dokumentierten fachlichen Entscheidungen und die technischen Prüfungen sind getrennt nachlesbar. |
| Teilweise | **0** | Maßstab ist die vereinbarte technische Prüfung. Ihre Grenzen stehen im Prüfbogen. |
| Offen | **0** | Für alle unverändert vereinbarten Fälle gibt es mindestens einen erprobbaren Ablauf. |
| Geändert | **3** | Spätere Entscheidungen haben die Vorgaben ersetzt. |

**Was hat sich seit dem [Stand vom 25. Dezember](https://github.com/bummsgeordy/Naehrstoffatlas/blob/46d93fbac1fd39adeb5b4fe7a1654f32125bfe99/docs/Projektplan.md) geändert?** Die Fälle 7, 11, 15 und 25 sind seit dem damaligen Stand im Kern umgesetzt. Mit 0.40.0 sind auch die Fälle 5 und 28 technisch geprüft. Das ist keine Prozentangabe für die medizinische Qualität, den erforderlichen Aufwand oder die Abschlussreife des Projekts.

| Nr. | Prüfsituation | Stand | Beleg oder verbleibender Schritt |
|---:|---|---|---|
| 1 | Protein mit 70 Jahren, 70 kg, 60 g Zufuhr | Im Kern umgesetzt | [Lehrfall](https://naehrstoffatlas.engert.me/#beispiel-protein) mit 70 und 58,1 g sowie getrennter ESPEN-Einordnung. |
| 2 | Wechsel von 64 auf 65 Jahre | Im Kern umgesetzt | Menge und Referenztyp wechseln, die Zufuhr bleibt konstant. T-PROT |
| 3 | 12 mg Zink und unbekannte Phytatzufuhr | Im Kern umgesetzt | Die Auswahl bleibt offen, drei Szenarien sind wählbar. Keine automatische Ableitung aus der Ernährungsform. [Wochenvergleich](Zink.md). T-PLAN · T-ZINK |
| 4 | Pflanzendrink mit unbekannter Anreicherung | Im Kern umgesetzt | [B12](Vitamin-B12.md) bleibt bei C650000 offen, die Energie zählt. Im neuen Calciumvergleich bleibt der Gehalt ohne Angabe offen. Bei 15 Pflanzendrinks lässt sich B12 für eine Zeile ändern und zurücksetzen. T-ETIKETT |
| 5 | Obergrenze für bestimmte Verbindungen | Im Kern umgesetzt | [Mehrere Präparate und Tagesbezug](Pruefbogen-040.md) für Magnesium, Niacin, Retinol und Folat. Unbekannte Form und ungeklärte Überschneidung bleiben offen. T-FORM, T-PRAEPARATE |
| 6 | Nierenkrankheit und mögliche Sarkopenie | Im Kern umgesetzt | Gezielte Sperre der Proteinempfehlung, beide Quellen und Hinweis auf ärztliche Planung einschließlich Simulation und CSV. T-KLIN |
| 7 | Frühere und heutige Leitlinien bei gleichem Essen | Im Kern umgesetzt | [Zeitvergleich](Zeitvergleich.md) und [Lebensmitteldaten](BLS-Korrekturen.md) getrennt schaltbar. [39 Zahlenpaare und sechs Einordnungen](Fachpruefung-036.md). Jod bietet vier Kombinationen. Keine unbelegte zweite BLS-Version. T-ZEIT · T-ARCHIV · T-ERRATA |
| 8 | Beide Ansichten, CSV und Wiederöffnen | Im Kern umgesetzt | CSV für die Auswertung und eigene [Protokolldatei](Protokoll.md) für die Weiterarbeit. Nach dem Öffnen werden Ergebnisse neu berechnet. T-DATEI |
| 9 | Datenschutz bei Eingabe, Import und Export | Im Kern umgesetzt | Lokale Vorschau und Bestätigung in beide Richtungen. Keine Übertragung an einen Server und keine automatische Profilspeicherung. Unverschlüsselte Datei mit Gesundheitshinweis. T-DATEI |
| 10 | Früherer Gestationsdiabetes | Im Kern umgesetzt | Die Vorgeschichte ändert die Referenzen nicht. Keine Laborfelder. T-PLAN |
| 11 | Ernährungsform und zwei Lebensmittel | Im Kern umgesetzt | [Modellanteile](Protokoll.md) für Portionen, Energie und einzelne Nährstoffe. Die eigene Liste beginnt unabhängig vom Beispiel. Übernahme nur auf Wunsch. T-ANTEIL |
| 12 | Portion an fünf statt drei Wochentagen | Geändert | Die Wochenplanung gehört nach Entscheidung vom 23.12.2026 zu Foodie. Der Atlas kann eine erfasste Woche auswerten, sichern und wieder öffnen. |
| 13 | Bedarfsdeckung und Muskelaufbau | Im Kern umgesetzt | [Zielvergleich](Persoenliche-Ziele.md) mit gesonderter Orientierung für regelmäßiges Krafttraining. |
| 14 | Ähnlicher Nutzen bei fehlendem Preis | Geändert | Die Optimierung nach Preis und Aufwand ist mit Stufe 2 Foodie zugeordnet. |
| 15 | Fehler an einer Quelle melden | Im Kern umgesetzt | [Quellenhinweis](Quellenpflege.md) an der Fundstelle, lokaler Entwurf mit Version und Vorschau. Die App fügt keine Gesundheitsdaten an. T-MELDUNG |
| 16 | Mahlzeiten und Liste wechseln | Im Kern umgesetzt | Zuordnung und Summen bleiben erhalten. T-PLAN |
| 17 | Salz oberhalb der Orientierung | Im Kern umgesetzt | [Salzbeispiel](https://naehrstoffatlas.engert.me/#beispiel-salz) zeigt die Richtung und unterscheidet offene Beiträge. T-SALZ |
| 18 | Haferdrink gegen angereicherten Sojadrink tauschen | Im Kern umgesetzt | Bei 250 g ändern sich Energie, Protein und Calcium. Verwerfen erhält die Ausgangswerte, Übernehmen aktualisiert die Erfassung. T-PLAN und T-SIM |
| 19 | Unlösliche Ballaststoffe fehlen | Im Kern umgesetzt | Bei Vollkornnudeln E510000 bleiben 10,2 g je 100 g insgesamt sichtbar. Die Fraktion bleibt offen. T-PLAN |
| 20 | Typ-2-Diabetes und Ballaststoffe | Im Kern umgesetzt | [Bei 2.000 und 2.500 kcal](https://naehrstoffatlas.engert.me/#beispiel-ballaststoffe) sind die EASD- und ADA-Werte getrennt bzw. deckungsgleich. DDG ist als Beratungswert ergänzt. T-FASER |
| 21 | Typ-2-Diabetes, Calcium und Protein | Im Kern umgesetzt | Allgemeiner Vergleich für Calcium, keine pauschale Proteinzahl bei fehlendem Kontext. T-PLAN |
| 22 | Zweite von zwei Änderungen zurücknehmen | Im Kern umgesetzt | Der erste Vergleich lässt sich wiederherstellen. Bis zur Übernahme bleibt die Erfassung erhalten. T-PLAN und T-SIM |
| 23 | Lebensmittel außerhalb der Vorauswahl | Im Kern umgesetzt | Code-Suche, Datenansicht mit Komponenten und Herkunft, Übernahme erst bei Auswahl. T-BLS und T-PLAN |
| 24 | Ähnliche Quellen automatisch ausblenden | Geändert | Die [Standardansicht](Standardansicht.md) zeigt eine Hauptorientierung und relevante Unterschiede. Die Fachansicht zeigt die passenden Quellen nebeneinander und bietet weitere Vergleiche. T-REF |
| 25 | Fiktive Mindestwerte 25 und 35, Zufuhr 30 | Im Kern umgesetzt | [Rechenbeispiel mit zwei Markern](https://naehrstoffatlas.engert.me/#faq-ziele) und auswählbaren Mengen und Spannen. Unvollständige Protokolle bekommen kein erfundenes Unsicherheitsintervall. T-MINIMUM |
| 26 | Identische Marker nach Umrechnung | Im Kern umgesetzt | Die berechneten 35 g bei 2.500 kcal teilen sich eine Position mit beiden Quellenzeichen. Herleitung pro Quelle. T-FASER |
| 27 | Unvereinbare klinische Unter- und Obergrenze | Im Kern umgesetzt | Die individuelle Abwägung bei Protein ist abgesichert. Der allgemeine Test ist für mindestens 35 und höchstens 25 mit fiktiven Vorgaben umgesetzt. |
| 28 | Kein Evidenzgrad im Original | Im Kern umgesetzt | [Regelregister](Regelregister-040.md) mit Fundstellen, Zielgruppe, Stoffform, Einheit, Grad oder fehlender Angabe und technischer Prüfung. Unabhängige Freigabe offen vermerkt. T-PRUEFUNG |
| 29 | Quellenwechsel und Simulation | Im Kern umgesetzt | Die Quellenauswahl ändert die Zufuhr nicht. Ausgangs- und Vergleichsspur verwenden dieselbe Auswahl. T-REF und T-PLAN |

Nachweise liegen in [Tests](../tests.js), [Prüffällen](../test-quellen.js), [Matrix](Quellenmatrix.md) und [Prüfbuch](Pruefstand.md). Die Fallnummern beziehen sich auf die Reihenfolge der ursprünglichen Abnahmeliste. Die dokumentierte Einordnung ist eine technische Bestandsaufnahme.

## Wie weit tragen die bisherigen Ziele?

| Ziel | Was im vereinbarten Umfang funktioniert | Wo die Aussage endet |
|---|---|---|
| Versorgung verstehen | Referenz, erfasste Zufuhr, Datenlücke und Teilsumme werden getrennt. Hinweise auf fehlende Tage und bekannte Beiträge vor einer Einordnung. | Eine erfasste Menge belegt weder Mangel noch tatsächliche Aufnahme. |
| Bedarf decken | Erwachsene, ausgewählte Lebensphasen, Tagesmittel, Modellanteil, lokale Datei, Vergleich vor und nach einer Änderung. | Ein über längere Zeit verlaufendes persönliches Tagebuch und eine vollständige Abbildung aller Lebensphasen fehlen. |
| Erkrankungen vorbeugen | 225 redaktionelle Evidenzfragen, getrennte Sicherheitsbetrachtung und Hinweise zur Übertragbarkeit. | Geltungsbereiche und Grenzen stehen bei der Quelle. Eine unabhängige Zweitprüfung jeder Regel ist nicht belegt. |
| Gesund altern | Protein ab 65 Jahren, Unterschiede im Referenztyp, Warnhinweise bei Muskelabbau und Mangelernährung. | Die Zufuhr allein beschreibt keine Muskelkraft und keine individuelle Behandlung. |
| Sport und Muskelaufbau | [Trainingsziel und allgemeiner Bedarf](Persoenliche-Ziele.md) bei demselben Essen. Persönliche Einschätzung separat gekennzeichnet. | Die Wirkung hängt auch vom Training und Gesundheitszustand ab. |
| Medizinische Sonderfälle | Individuelle Ziele werden bei den hinterlegten Einschränkungen gesperrt. Echte Konflikte sind von vereinbaren Mindestangaben getrennt. | Das allgemeine Konfliktmodell hat synthetische Tests. Eine echte, zusätzlich freizugebende Regelkombination erfordert Quellen und fachliche Abwägung. |
| Entwicklung der Empfehlungen | Frühere und heutige Grundlagen für alle 45 Themen recherchiert. 39 Wertepaare und sechs erklärte Lücken, ergänzt um 27 internationale Einordnungen. | Keine lückenlose Chronik aller Länder und Altersgruppen. BLS 3.02 bleibt mangels Verbreitungsrecht außerhalb des Projekts. |

## Wie geht es weiter?

Die [gemeinsame Roadmap](Roadmap-2026-12-31.md) ist die aktuelle Prioritätenliste für alle drei Projekte. Die Abnahmetabelle oben bleibt der Maßstab für den Atlas. Persönliche Verläufe, eine vollständige Lebensphasenansicht, weitere Ziele und der Import fremder Daten sind Ideen aus dem größeren Zielbild. Die vereinbarte Stufe 2 setzt keinen automatischen Planer voraus.

Die [26 Lücken bei den Klimawerten](Umwelt-Prioritaet-4.md) bleiben bewusst offen. Auch die 76 offenen wissenschaftlichen Fragen werden nur bei passenden neuen Belegen anders eingeordnet.

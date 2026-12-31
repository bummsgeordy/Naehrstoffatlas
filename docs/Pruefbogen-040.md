# Was wurde für die Fassung 0.40.0 geprüft?

**31. Dezember 2026 · Technische Abnahme von P0 und P1** · [Auftrag und Ausgangsstand](https://github.com/bummsgeordy/Naehrstoffatlas/blob/8fcd0fd037215a6d3272a5cdddda8c84515b746b/docs/Roadmap-2026-12-31.md#ausgangspunkt-vor-der-abnahme) · [Aktuelle Prioritäten](Roadmap-2026-12-31.md) · [Regelregister](Regelregister-040.md) · [Zuordnung zu Tests](Quellenmatrix.md) · [Ernährung erfassen](https://naehrstoffatlas.engert.me/#erfassen) · [Foodie im Alltag](https://foodie.engert.me/alltag-etikett.html)

Im vereinbarten Umfang genügt eine technische Prüfung. Es gab für diese Fassung keine unabhängige fachliche Zweitprüfung, keine Beobachtungen mit Testpersonen, keinen Test mit VoiceOver und keine neue Prüfung an einem physischen iPhone. Die neun Entscheidungen zu Inhalt, Prüftiefe und Freigabe sind redaktionell abgestimmt. Eine bestandene Prüfung sagt, dass die Software die festgelegten Regeln in den getesteten Fällen anwendet. Sie belegt weder deren Wirksamkeit noch, wie gut Leser sie verstehen.

Die gemeinsame Grundlage bleibt Materia 0.9.0-local. Die Änderungen betreffen die Erfassung, Erklärungen und Rechenwege der Anwendungen. Persönliche Referenzwerte, die drei Versionen für Ernährung, Empfehlungen und Umwelt sowie die 26 offenen Klimazuordnungen bleiben unverändert.

## Was bedeutet die Dokumentation einer Regel?

Das [Register](Regelregister-040.md) verbindet 223 Kennungen mit ihren Fundstellen, dem Geltungsbereich, der Art der Beurteilung und den zugehörigen Prüfgruppen. Die Datumsangabe bezeichnet den technischen Abgleich, die jeweilige Publikation den fachlichen Stand. Eine formale Stärke der Empfehlung gilt nur, soweit die Quelle sie für diese Aussage ausweist. Ein Messwert, eine Sicherheitsbeurteilung und ein persönlicher Ratschlag sind verschiedene Aussagen. Wo aus dem Original kein eigener Grad hervorgeht, wird keiner ergänzt. Wo eine Bewertung noch auszuwerten ist, bleibt das vermerkt.

Die nachfolgenden Tabellen vertiefen Regeln mit besonderen Folgen für die Anzeige. Für jede Zeile gilt der Stand oben. Die Felder „Unabhängige Person“ und „Datum dieser Freigabe“ sind für alle Zeilen offen. Die Prüfungen umfassen keine erneute medizinische Bewertung sämtlicher Veröffentlichungen aus dem Quellenverzeichnis.

## P0 · Wessen Ziele erscheinen?

| Geltung und Originalstelle | Entscheidung im Atlas und Test |
|---|---|
| Erwachsene, Alter in Jahren und Körpergewicht in kg. [DGE/ÖGE, Protein](https://www.dge.de/wissenschaft/referenzwerte/protein/), [DGE, Sport](https://www.dge.de/fileadmin/dok/gesunde-ernaehrung/gezielte-ernaehrung/sportler-innen/EU07_2020_M406_M413_1.pdf) | Ab 65 Jahren gilt außerhalb von Sperren der Schätzwert von 1 g/kg am Tag. Die Spanne zum Sport bleibt zur Einordnung. Grenzfälle direkt vor und ab 65, mit und ohne höhere Aktivität. |
| Erwachsene, Body-Mass-Index in kg/m². [NICE CG32, Abschnitte 1.3.1 und 1.4.6](https://www.nice.org.uk/guidance/cg32/chapter/Recommendations) und [GLIM](https://doi.org/10.1016/j.clnu.2018.08.002) | Unter 18,5 persönliche Ziele pausieren, unter 16 zusätzlicher Hinweis zum Kostaufbau. Über 60 sowie ab dem Alter von 65 Jahren unter 20 sind weitere vorsichtige Modellgrenzen. Kein Befund aus dem Gewicht allein. |
| Erwachsene ab Body-Mass-Index 30 bis einschließlich 60. [Robinson](https://pubmed.ncbi.nlm.nih.gov/6869387/) und [Gewichtskorrektur](https://www.omnicalculator.com/health/adjusted-weight) | Eigenes Rechenbeispiel mit 40 % des Mehrgewichts für geeignete Profile. Die Formel stammt aus der Arzneimitteldosierung. Kein Beleg für ein individuelles Therapieziel. Ausnahmen und Gegenprobe in der [Materia-Prüfung](Materia-Fachpruefung.md). |
| Medizinische Besonderheiten. [Mangelernährung, Darm und Operation](Ernaehrung-und-Aufnahme.md), [Niere, Muskelverlust und Schwangerschaftsdiabetes](Quellen-und-Zielkonflikte-028.md) | Bei Sperren bleibt die Zufuhr sichtbar. Auch sehr hohe Testeinträge schalten keine persönlichen Ziel- oder Grenzvergleiche frei. Bei einem echten Widerspruch bleibt die betroffene Zeile offen. |
| Schwangerschaft und Stillzeit. [EFSA, Tabellen 1 bis 3](https://www.efsa.europa.eu/sites/default/files/2024-05/ul-summary-report.pdf#page=2) und [Geltungsbereiche](Materia-Fachpruefung.md) | Nur für die jeweilige Gruppe gültige Mengen zeigen. Die als sicher beurteilten Mengen für Eisen und Mangan sind keine Obergrenzen. Die Niacingrenzen für Erwachsene werden hier nicht auf Schwangerschaft oder Stillzeit übertragen. |

Die technische Gegenprobe nutzt [Profil- und Datenabgleich](../abgleich-foodie.cjs), [Lehrfälle](../test-quellen.js) und [Präparatetests](../test-praeparate.js). Eine Änderung des zugrunde liegenden Profils oder eine neue Fassung der Originalquelle erfordert eine erneute Kontrolle.

## P0 · Woher kommen Korrekturen bei Lebensmitteln?

Grundlage ist der [Bundeslebensmittelschlüssel 4.0](https://doi.org/10.25826/Data20251217-134202-0), kurz BLS. Maßgeblich sind die [Errata vom August 2026](https://blsdb.de/bls) des Max Rubner-Instituts. Der BLS bezieht sich auf 100 g Lebensmittel und weist für diese Berichtigungen keinen klinischen Empfehlungsgrad aus. [Ursprüngliche Werte und Änderungen](BLS-Korrekturen.md) sowie [Prüfsumme](../materia/manifest.json) bleiben zugänglich.

| Originalstelle | Geprüftes Ergebnis |
|---|---|
| Abschnitte 1.2, 1.3 und 2, PDF-Seiten 5 bis 7 | Acht Einzelkorrekturen am Original gegengelesen. In entrahmter Milch 2,4 µg Retinol, 3,1 µg Retinoläquivalente und 2,7 µg Retinolaktivitätsäquivalente. Drei Jodwerte in Milch von 9,5 bzw. zweimal 11,6 µg. In Mandeln 254 mg Calcium, blanchiert 236 mg. |
| Anhänge 7.1, 7.2 und 7.3 | 6, 19 und 132 Codes stimmen überein. Betroffene Rezepturwerte bleiben offen. |
| Abschnitt 3.5 und Anhang 7.4 | 411 Codes. Je Gramm doppelt berücksichtigter Oligosaccharide 2 Kilokalorien bzw. 8 Kilojoule abziehen. Diese Korrektur aus gerundeten Daten bleibt eine Näherung. |
| Abschnitt 4.3, Tabelle 4 und Anhang 7.5 | Zink bei fünf Angaben unter der Bestimmungsgrenze und einer unter der Nachweisgrenze, dazu 53 Codes ohne Angabe. Keine rechnerische Null. |
| Abschnitt 5 und Anhang 7.6 | 118 Codes mit fraglicher Phenylalanin-Null. 32 weitere sind eine getrennte redaktionelle Vorsichtsentscheidung. |
| Abschnitt 6.4 und Anhang 7.7 | Fett bei rohen Sardellen und 16 Rezepturen mit Abhängigkeiten offen. Keinen Ersatzwert aus der Spannweite bilden. |

[Abgleich der Anhänge](../pruefe-errata.py) und Tests der tatsächlich verwendeten Felder ergänzen das Gegenlesen. Die [eigenen Vorbehalte](Materia-Fachpruefung.md) bleiben separat, insbesondere bei 13 Fettprofilen, 16 Ballaststoffaufteilungen, auffälligen Aminosäuren und Summen. Erst eine belastbare Angabe des Instituts rechtfertigt dort einen Austausch. Die Anzahlen verschiedener Prüfungen dürfen sich überschneiden.

## P0 · Vergleich von Präparaten pro Tag

Die Werte sind fiktive Testdaten für Erwachsene. Die [Quellenmatrix N01 bis N08](Quellenmatrix.md) beschreibt den Geltungsbereich der einzelnen Prüfungen. Die Eingaben wurden mit der [lokalen Protokolldatei](Protokoll.md) gespeichert, wiederhergestellt und zusätzlich als Ergebnistabelle geprüft. Bei allen Zahlenbeispielen bleiben fehlende Beiträge als solche erkennbar. Eine unbekannte Überschneidung führt zu getrennter Anzeige. Gesonderte Hinweise bei hohen **bekannten** Einzelmengen bleiben möglich.

| Fall | Eingabe und beobachtetes Ergebnis |
|---|---|
| F5-MG | Essen 280 mg und zweimal Magnesiumoxid mit 150 und 120 mg **Magnesium** ergeben 550 mg. Für die Obergrenze von 250 mg sind 270 mg erfasst. Eine unbekannte Verbindung trägt zur allgemeinen Zufuhr bei, der Anteil für die Obergrenze bleibt offen. [EFSA, Tabelle 1](https://www.efsa.europa.eu/sites/default/files/2024-05/ul-summary-report.pdf#page=2) und [Trimagnesiumdicitrat](https://doi.org/10.2903/j.efsa.2016.4599). Für die Eingabe werden Oxid, Citrat, Chlorid, Sulfat, Aspartat, Lactat und ausschließlich daraus bestehende Mischungen berücksichtigt. |
| F5-B6 | Zweimal 3 mg und einmal 5 mg ergeben 11 mg als Teilsumme. Mit 2 mg aus bekannten Lebensmitteln sind 13 mg erfasst. Die [12 mg für Erwachsene](https://doi.org/10.2903/j.efsa.2023.8006) beziehen sich auf alle Quellen. |
| F5-D | 1.000 Internationale Einheiten und 20 µg Vitamin D ergeben 45 µg bzw. 1.800 Internationale Einheiten. Die Doppelanzeige wird einmal gezählt. Nur Vitamin D₂ und D₃. [EFSA 2023](https://doi.org/10.2903/j.efsa.2023.8145). |
| F5-N | Eine bloße Niacinangabe lässt die Grenzfrage offen. Freie Nicotinsäure und Nicotinamid werden getrennt mit 10 bzw. 900 mg je Tag verglichen, sofern der Vergleich anwendbar ist. [Wissenschaftlicher Lebensmittelausschuss, Abschnitte 4 bis 6](https://food.ec.europa.eu/system/files/2020-12/sci-com_scf_out80j_en.pdf#page=14). |
| F5-A | 200 µg Retinol und 1.100 µg β-Carotin liefern einen bekannten Grenzbeitrag von 200 µg. Die Menge vorgebildeten Vitamins aus einer Gesamtangabe bleibt offen. [EFSA, Vitamin A](https://doi.org/10.2903/j.efsa.2024.8814). |
| F5-F | 200 µg Folatäquivalente und zusätzlich 400 µg Folsäure zum Essen ergeben 880 µg Folatäquivalente. Bereits in 880 µg enthaltene oder möglicherweise enthaltene 400 µg werden nicht erneut addiert. Die [Obergrenze](https://doi.org/10.2903/j.efsa.2023.8353) prüft die bekannten Mengen an Folsäure und bezeichneten Folatsalzen. |
| F5-O | Aus 1.000 mg Öl mit 180 mg Eicosapentaensäure (EPA) und 120 mg Docosahexaensäure (DHA) sind 300 mg beider Fettsäuren zusammen belegt. Aus der Ölmenge allein ergibt sich kein Wert. Ein leeres EPA-Feld liefert keinen Beleg für reines DHA. |
| F28 | Im Register bleiben die Aussage der Originalquelle und die eigene Entscheidung unterscheidbar. Ein fehlender eigener Grad hat einen eigenen Text. Neu erzeugtes und eingechecktes Register müssen übereinstimmen. |

Bei einer Woche prüft der Atlas die erfassten Tagesmengen auch außerhalb des gewählten Mittels. Im Filter „Über Obergrenze“ zählen auch nachgewiesene Überschreitungen für bestimmte Verbindungen an einem einzelnen Tag. Das Erreichen der Linie, eine vorsorgliche Orientierung und eine als sicher beurteilte Menge zählen dort nicht als Überschreitung. Ein reines Tagesmittel lässt die Einnahme einzelner Tage offen. Bereits verordnete Präparate bitte mit dem Behandlungsteam besprechen.

## P1 · Welche Entscheidungen sind neu?

- **Fisch- und Algenöle.** Die persönliche Orientierung für EPA und DHA bleibt 250 mg aus allen Quellen. Die [Vorsicht des BfR](https://www.bfr.bund.de/assets/01_Ver%C3%B6ffentlichungen/FAQ_deutsch/fragen-und-antworten-omega-3-fettsaeuren-wichtig-aber-in-ma%C3%9Fen.pdf#page=6) bei 1.500 mg aus allen Quellen und die [Beurteilung von zusätzlichem DHA](https://pubmed.ncbi.nlm.nih.gov/41542352/) mit 1.000 mg bei einem Verhältnis von EPA zu DHA unter 0,3 haben unterschiedliche Bezüge. Die [Auswertung zu Vorhofflimmern](https://pubmed.ncbi.nlm.nih.gov/42517224/) unterscheidet Dosis und Ausgangsrisiko. [PISCES](https://pubmed.ncbi.nlm.nih.gov/41201837/) betrifft eine besondere Behandlungssituation. Die Studienmenge steht nur im Fachtext zur Hämodialyse. [VITAL](https://pubmed.ncbi.nlm.nih.gov/30415637/) untersucht eine andere Population.
- **Vitamin D.** Die [deutschsprachige Orientierung](https://www.dge.de/wissenschaft/referenzwerte/vitamin-d/) von 20 µg ohne Eigenbildung bleibt bestehen. Ab 75 Jahren, bei Hochrisiko-Prädiabetes und in der Schwangerschaft sind Empfehlungen und Endpunkte jeweils gesondert bezeichnet. [Leitlinie](https://www.endocrine.org/clinical-practice-guidelines/vitamin-d-for-prevention-of-disease), [Prädiabetes](https://pubmed.ncbi.nlm.nih.gov/36745886/) und [Stürze und Frakturen](https://pubmed.ncbi.nlm.nih.gov/42161415/).
- **Magnesium und Kreatin.** [Muskelkrämpfe](https://pubmed.ncbi.nlm.nih.gov/32956536/), Blutdruck, Schlaf und Arzneimittel werden getrennt erläutert. 3 g Kreatin im Rahmen von regelmäßigem Krafttraining sind ein freiwilliges Beispiel für gesunde Erwachsene. Die [Auswertung zur Kraft](https://pubmed.ncbi.nlm.nih.gov/42765482/) und die [Beurteilung der Nierenmessungen](https://pubmed.ncbi.nlm.nih.gov/43050022/) beantworten unterschiedliche Fragen. Eigene Produktangaben erscheinen ohne Tagesziel.
- **Süßungsmittel.** Ein Getränketausch hängt vom Ausgangsgetränk ab. Fehlende Konzentrationen erlauben keine Mengenberechnung für einzelne Süßstoffe. Bei [Erythrit](https://pubmed.ncbi.nlm.nih.gov/39114916/) und [Xylit](https://pubmed.ncbi.nlm.nih.gov/38842092/) werden kurzfristige Gerinnungsbefunde, beobachtete Zusammenhänge und die persönliche Vorsicht bei hohem Herzrisiko getrennt erklärt. Die [EFSA-Bewertung für Erythrit](https://www.efsa.europa.eu/en/plain-language-summary/re-evaluation-erythritol-e-968-food-additive) bezieht sich auf Durchfall.
- **Fleischalternativen.** Der [Atlas](https://naehrstoffatlas.engert.me/#faq-fleischersatz) ordnet Austauschpartner, Eiweiß, Salz, gesättigte Fettsäuren, Anreicherung und besondere Lebenslagen ein. [SWAP-MEAT](https://pubmed.ncbi.nlm.nih.gov/32780794/) ist ein kurzzeitiger Produktvergleich. Für die Praxis zeigt [Foodie](https://foodie.engert.me/alltag-etikett.html#fleischersatz) konkrete, datierte Packungen und veränderliche Portionen. Fehlende Angaben ergeben keine Null.

Die [Belegliste der neuen Fragen](../praxisquellen.js) ist mit den Antworten verbunden. Namens- und Rezepturbeispiele stammen ausschließlich aus der [Foodie-Auswahl](https://foodie.engert.me/alltag-etikett.html#praeparate). Ein Produktetikett belegt eine Deklaration. Es dient weder als unabhängige Qualitätskontrolle noch als Wirksamkeitsnachweis.

## Ergänzender fachlicher Gegencheck

Für Begriffe, klinische Ausnahmen und mögliche Verwechslungen habe ich die folgenden StatPearls-Kapitel gegengelesen. Angegeben ist der Stand der eingesehenen Fassung. Über den Link kann inzwischen eine neuere Fassung erreichbar sein. Für den Nutzen von Präparaten, Sicherheitsbewertungen und Zahlen gelten die verlinkten Originalarbeiten und Behördenbelege. Für Ashwagandha und den Nutzen von Kollagenpräparaten ergab dieser ergänzende Abgleich keinen passenden eigenständigen Wirksamkeitsbeleg. Aus der Kollagenbildung im Körper lässt sich keine Wirkung eines Produkts ableiten.

| Kapitel | Stand |
|---|---|
| [Anemia](https://www.ncbi.nlm.nih.gov/books/NBK499994/) | 05.07.2026 |
| [Biochemistry, Collagen Synthesis](https://www.ncbi.nlm.nih.gov/books/NBK507709/) | 18.06.2026 |
| [Creatinine Clearance](https://www.ncbi.nlm.nih.gov/books/NBK544228/) | 27.07.2024 |
| [Diet and Nutrition to Prevent Dental Problems](https://www.ncbi.nlm.nih.gov/books/NBK534248/) | 10.07.2023 |
| [Dietary Therapy for LDL Cholesterol Reduction - Evidence-Based Patterns for Cardiovascular Risk Management](https://www.ncbi.nlm.nih.gov/books/NBK551722/) | 10.08.2026 |
| [Folic Acid](https://www.ncbi.nlm.nih.gov/books/NBK554487/) | 19.06.2026 |
| [Goiter](https://www.ncbi.nlm.nih.gov/books/NBK562161/) | 26.10.2026 |
| [Initial Antepartum Care](https://www.ncbi.nlm.nih.gov/books/NBK570635/) | 12.08.2024 |
| [Magnesium](https://www.ncbi.nlm.nih.gov/books/NBK519036/) | 20.02.2023 |
| [Magnesium Toxicity](https://www.ncbi.nlm.nih.gov/books/NBK554593/) | 05.07.2026 |
| [Niacin Toxicity](https://www.ncbi.nlm.nih.gov/books/NBK559137/) | 25.07.2023 |
| [Omega-3 Fatty Acids](https://www.ncbi.nlm.nih.gov/books/NBK564314/) | 28.02.2024 |
| [Phenylketonuria (PKU)](https://www.ncbi.nlm.nih.gov/books/NBK535378/) | 12.04.2026 |
| [The Low-FODMAP Diet in Clinical Practice - Evidence-Based Indications, Implementation, and Interprofessional Care](https://www.ncbi.nlm.nih.gov/books/NBK562224/) | 31.01.2026 |
| [Vitamin A Toxicity](https://www.ncbi.nlm.nih.gov/books/NBK532916/) | 19.06.2026 |
| [Vitamin B12 Deficiency](https://www.ncbi.nlm.nih.gov/books/NBK441923/) | 10.09.2024 |
| [Vitamin B6 Toxicity](https://www.ncbi.nlm.nih.gov/books/NBK554500/) | 07.02.2023 |
| [Vitamin C (Ascorbic Acid)](https://www.ncbi.nlm.nih.gov/books/NBK499877/) | 19.06.2026 |
| [Vitamin D Deficiency](https://www.ncbi.nlm.nih.gov/books/NBK532266/) | 15.02.2025 |
| [Vitamin D Toxicity](https://www.ncbi.nlm.nih.gov/books/NBK557876/) | 24.05.2023 |

## So lässt sich die technische Prüfung wiederholen

Für die Browserprüfungen müssen Playwright mit Chromium und WebKit sowie axe-core für Node erreichbar sein. Alle Protokolle enthalten fiktive Angaben. Für den Anwendungsabgleich müssen beide Projekte als Geschwisterordner vorliegen.

| Arbeitsschritt | Ergebnis |
|---|---|
| Im Atlas `python3 build.py --test --quellen` | Quellenmatrix, Register, 74 Prüfgruppen, Profil, BLS, Grenzwerte, Beispielrechnungen, Versionsschutz und Offline-Dateien geprüft. |
| Im Atlas `node abgleich-foodie.cjs` | Unter anderem 8 Grundprofile, 16 Kombinationen mit Sport und Alltag, 97 Lebensmittel mit je 138 Komponenten, die drei Bereichsstände, vier Übergänge zwischen beiden Apps und übereinstimmende Beispiele für Fettsäuren, Vitamin B6, Vitamin D, Zucker und Aufschnitt abgeglichen. Der Umfang dieser Stichprobe ist vom Umweltkatalog getrennt. |
| Im Atlas `node test-zeitvergleich.cjs` und `node test-zugang.cjs` | Unter anderem Jod bei gleicher Eingabe, Datengrundlage, Teilsumme, gesperrtes Profil, Abbruch, Altversion 0.39.1, Null, unbekannter Beitrag, unvollständiger Tag, vollständige Tage und eine gespeicherte Woche mit Präparaten. Rückwege, Fokus, Dialoge, kleine Breite und große Schrift geprüft. Neue Seite in Chromium und WebKit mit abgeschaltetem lokalem Testserver geöffnet, zusätzlich in Chromium den Offline-Modus aktiviert. |
| In Foodie `npm run build` und `npm test` | 75 Seiten, interne Ziele und Berechnungen. Pro Beispiel wird die Packungsangabe von der wählbaren Portion getrennt. |
| In Foodie `node src/etikett/praxis-test.cjs` | Vergleich und Zurücknavigieren, Portionen, Rezept für zwei, Hälfte des Hacks ersetzt, halbe Portion im Tagesplan, ändern und entfernen. Die berechnete Portion mit 666 Kilokalorien lieferte halbiert 333. |
| In Foodie `node src/app/test.cjs chromium` und `node src/app/test.cjs webkit` | Installationshilfe, 201 lokale Dateien, 35 Rezepte, gespeicherte Mahlzeiten und Kochmodus ohne erreichbaren Testserver. |

Technisch simulierte Bedienwege betreffen konkrete Programme und Größen, keine Testpersonen. Die Aufgaben im Atlas betreffen drei unterschiedliche Aussagen. Bei Foodie wurden fünf Browser- und Anzeigevarianten geprüft. Bei späteren Änderungen sind besonders falsche Rückschlüsse aus Lücken, unbemerkte Doppelzählungen, verlorene Einträge und Hinweise außerhalb des sichtbaren Bereichs erneut zu testen.

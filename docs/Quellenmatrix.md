# Quellenmatrix für die 37 Lehrfälle

**Bestandsaufnahme vom 27.12.2026 · Atlas 0.37.0 · Mangelernährung, Aufnahmestörungen und Ernährung nach Magenoperationen abgenommen · Vitamin B12, Calcium, Magnesium, Kalium, Phosphor, Natrium, Wasser, Vitamin C, B1, B6, Niacin, Pantothensäure, Biotin, Vitamin A, E, K, Cholin, Kupfer, Mangan, Chlorid, Molybdän, Chrom, Kohlenhydrate inklusive Diabetes, Fett, Zucker, Fettsäuren und Omega-3 sowie Grundlagen zu Folat, B2, Jod und Zink abgenommen · Gesamtfreigabe offen**

Die wichtigste Unterscheidung ist die zwischen der **erfassten Zufuhr**, der **Referenz für eine Gruppe** und der **Versorgung eines Menschen**. Ein Tagesprotokoll kann die erste Größe schätzen. Aus der Differenz zur zweiten folgt keine Diagnose.

[Protein](#protein) · [Ballaststoffe](#ballaststoffe) · [DDG](#ddg-bei-typ-2-diabetes) · [Kochsalz und Natrium](#kochsalz-und-natrium) · [Vitamin D](#vitamin-d) · [Eisen](#eisen) · [Vitamin B12](Vitamin-B12.md) · [Folat und Vitamin B2](Folat-und-B2.md) · [Jod](Jod.md) · [Zink](Zink.md) · [Weitere Analysezeilen und Eingabe](#weitere-analysezeilen-und-eingabe-in-090) · [Suchprotokoll](#suchprotokoll) · [Fehler und Entscheidungen](Projektstand.md)

[Modell für Protein ab BMI 30](Protein-bei-Adipositas.md) · [Fachprüfung und Fundstellen](Fachpruefung-036.md) · [Evidenztabelle](https://naehrstoffatlas.engert.me/#evidenz)

## Leseschlüssel

- Eine ID bezeichnet eine Aussage in einem bestimmten Geltungsbereich. **Fassung M17** aktualisiert P14 und M12 und ergänzt M13 und V01–V02. M15–M16 ergänzen M05–M12. M14 ergänzt M01–M04, L14–L15 und W07. M13 ergänzt P19–P20, W06 und L13. M12 ergänzt Z06, H01–H03, P14–P18 und L12. Die Fassung M11 ergänzt M10 (L11 und J01 bis J05) um J06 bis J10 zu Schwangerschaft, Stillzeit und Schilddrüse sowie Z01 bis Z05 zu Zink. Der Versionsschlüssel kombiniert ID, Matrixfassung und Quellenausgabe. Bei einem Quellenwechsel bleibt die alte Aussage belegt.
- Abruf und inhaltlicher Erstabgleich durch Codex am **23.12.2026** im unten beschriebenen Umfang. Die Abnahmen von [Vitamin B12](Vitamin-B12.md), der [Beispiele für Folat und Vitamin B2 bei Erwachsenen](Folat-und-B2.md), des [Jodvergleichs](Jod.md) und des [Zinkvergleichs](Zink.md) sind auf Modulebene dokumentiert. Die Freigaben einzelner Regeln bleiben getrennt zu führen. Die nächste Prüfung ist vor Übernahme oder bei neuer Ausgabe vorgesehen. Es läuft kein Zeitplan.
- Im Fachabgleich vom 28.12.2026 galt Materia `0.8.3-local`. Der [Stand vom 31.12.2026](Materia-Abgleich.md) nutzt Materia `0.9.0-local` mit getrenntem Umweltmodul. Katalog `2026-12-28.1`, Regeln `2026-12-28-prototyp-r7` und BLS 4.0 sind unverändert. Die Schlüssel in Code-Schrift stehen in [quellen.json](quellen.json). Diese Datei bildet die App ab. Recherchefunde stehen zunächst nur hier.
- Standard sind Erwachsene von 19 bis 95 Jahren im Modell. Die freiwillige Schutzfunktion M40 hat Vorrang vor allen persönlichen Zielwerten. Für Schwangerschaft und Stillzeit ersetzt M36 den Standardvergleich. Bei zusätzlichem Diabetes, einschließlich aktuellem Schwangerschaftsdiabetes, bleiben die Phasenmarker aus. Bei ungültigem Grundprofil, Resorptionsstörung, Nierenkrankheit oder Sarkopenie sperrt der Prototyp **alle** persönlichen Marker. Bei Typ-2-Diabetes gelten für Ballaststoffe und Natrium eigene Regeln, Protein bleibt offen. Vitamin D und Eisen erscheinen dann als allgemeine Vergleiche mit noch ungeprüfter Übertragbarkeit.
- Alle Tabellenwerte gelten **pro Tag**, soweit kein anderer Nenner angegeben ist. Die Anzeige rundet erst am Ende. Die Tests in [test-quellen.js](../test-quellen.js) überprüfen das Verhalten der Software. Bei einer Textstelle ohne ausführbare Regel prüft der zugehörige Test nur die aktuelle Auswahl oder Sperre. Ein bestandener Test bestätigt keine Leitlinie.

## Protein

**P-D** · [DGE/ÖGE, Protein](https://www.dge.de/wissenschaft/referenzwerte/protein/), Ableitung 2017, Erwachsene, beide Geschlechtsspalten. Fußnote a betrifft das Normalgewicht, b die absoluten Tagesmengen der Tabelle, d den Schätzwert. Die [Fragen 4 und 6 der FAQ](https://www.dge.de/gesunde-ernaehrung/faq/ausgewaehlte-fragen-und-antworten-zu-protein-und-unentbehrlichen-aminosaeuren/) erläutern Stickstoffbilanzen und Funktionserhalt. Die Tabelle gibt keinen separaten Evidenz- oder Empfehlungsgrad an.

**P-E** · [EFSA, Dietary Reference Values for protein, 09.02.2012](https://doi.org/10.2903/j.efsa.2012.2557), Abstract, Erwachsene. Aus Stickstoffbilanzen und der Streuung des Bedarfs wird die Referenzzufuhr für die Bevölkerung (PRI) abgeleitet. Sie umfasst ausdrücklich auch ältere Erwachsene. Im Abstract ist kein klinischer Empfehlungsgrad ausgewiesen.

| ID | Stelle und Population | Originalbezug | Umsetzung und Prüfung |
|---|---|---|---|
| P01 | P-D, 19 bis unter 25, a/b | Empfohlene Zufuhr 0,8 g/kg | `protein` × Normalgewicht · T-PROT |
| P02 | P-D, 25 bis unter 51, a/b | Empfohlene Zufuhr 0,8 g/kg | Bei 70 kg ergeben sich 56 g · T-PROT, T-TAG, T-BLS |
| P03 | P-D, 51 bis unter 65, a/b | Empfohlene Zufuhr 0,8 g/kg | Auch mit 64 Jahren 56 g · T-PROT |
| P04 | P-D, ab 65, a/b/d | Schätzwert 1,0 g/kg | Mit 65 Jahren 70 g, anderer Referenztyp · T-PROT |
| P05 | P-E, gesunde Erwachsene aller Altersgruppen | PRI 0,83 g/kg | `efsa` ergibt 58,1 g bei 70 kg · T-PROT |
| P06 | Modellgrenze außerhalb des Normalgewichts | DGE a verlangt bei Übergewicht ein Normalgewicht als Basis | Atlas nutzt das aktuelle Gewicht nur bei 18,5 ≤ BMI < 25, ab 65 Jahren erst ab BMI 20. Bei BMI über 60 pausiert auch das Modell. Bei BMI unter 18,5 oder 25 bis unter 30 bleibt der Vergleich offen. Ab 30 gesondertes Atlas-Modell P19 und P20 · T-PROT, T-MODELL |

Die **56 g** berechnet der Atlas aus Faktor und Gewicht. Für die weibliche Referenzgruppe 25 bis unter 51 nennt die absolute DGE-Spalte **48 g** auf Basis eines Referenzgewichts. Die Differenz ist durch die unterschiedlichen Gewichte erklärbar. Ein Geburtstag ändert die Gruppenzuordnung. Ein individueller Bedarfssprung lässt sich daraus nicht ableiten.

**Lehrbeispiel ab 0.8.0.** Bei 60 g Zufuhr und 70 kg Gewicht wechselt mit 65 der DGE/ÖGE-Marker von 56 auf 70 g. Die EFSA behält 58,1 g für gesunde Erwachsene aller Altersgruppen bei. Im unabhängigen Beispiel erscheint ab 65 zusätzlich die ESPEN-Empfehlung P13. Bei gleichem Betrag trennt die Legende den Schätzwert von der individuell anzupassenden geriatrischen Mindestmenge. Das Beispiel lässt keine Mangeldiagnose zu. Die Aufnahme als dritte Perspektive wurde am 23.12.2026 vereinbart. Es liegt keine allgemeine klinische Freigabe vor.

### Klinische Abgrenzung

Die folgenden Angaben dokumentieren, warum die App keine eigene Zielzahl ausgibt. [DNSG/EASD 2023, Abschnitt Protein, Punkte 1–3](https://doi.org/10.1007/s00125-023-05894-8) stuft die Evidenz jeweils als gering ein. Die Prozentangaben beziehen sich auf die Energiezufuhr. Die Nierenfunktionsgrenzen beziehen sich auf die eGFR in ml/min/1,73 m². Der Atlas erhebt keine Laborwerte.

| ID | Originalstelle und Gruppe | Aussage und Ziel | Atlas und Test |
|---|---|---|---|
| P07 | DNSG 1, Diabetes, gewichtsstabil, Normalgewicht, unter 65, eGFR > 60 | 10–20 Energie-% | Kontext fehlt · T-PROT |
| P08 | DNSG 1, gewichtsstabil, Normalgewicht, Diabetes, ab 65 | 15–20 Energie-% für die ältere Gruppe. Nierenfunktion gesondert klären | Keine Berechnung · T-PROT |
| P09 | DNSG 2, Typ 2, Übergewicht oder Adipositas, eGFR > 60 | 23–32 Energie-% als mögliche Reduktionskost für höchstens zwölf Monate | Kein allgemeiner Zielbereich · T-PROT |
| P10 | DNSG 3, diabetische Nephropathie, 45 < eGFR < 60 im Text | 10–15 Energie-% | Keine automatische Anwendung · T-KLIN |
| P11 | [KDIGO 2024](https://kdigo.org/wp-content/uploads/2024/03/KDIGO-2024-CKD-Guideline.pdf#page=42), 3.3.1.1, Erwachsene mit CKD G3–G5 | 0,8 g/kg, Vorschlag 2C, Nierenfunktion berücksichtigen | `ckd` nur als Kontext. Stadium und Dialyse klären · T-KLIN |
| P12 | KDIGO, Praxispunkt 3.3.1.5, Ältere mit Gebrechlichkeit oder Sarkopenie | Höhere Protein- und Energieziele erwägen, kein gemeinsamer Zahlenwert oder eigener Grad | Individuelle Planung · T-KLIN |
| P13 | [ESPEN 2022, Geriatrie](https://www.espen.org/files/ESPEN-Guidelines/ESPEN_practical_guideline_Clinical_nutrition_and_hydration_in_geriatrics.pdf#page=3), S. 959–960, R2, ältere Menschen, üblicherweise ab 65 Jahren | ≥ 1 g/kg, Grad B, starker Konsens (100 %), individuell an Erkrankung, Ernährungszustand, Aktivität und Verträglichkeit anpassen | `senior` im Konfliktdialog und im separaten Lehrfall ab 65. Kein persönlicher Zielmarker · T-KLIN, T-PROT |

**Einordnung.** Die Leitlinien lassen Spielraum. Die Kombination rechtfertigt einen Hinweis auf einen möglichen Konflikt. Ob tatsächlich verschiedene Ziele unvereinbar sind, hängt von der klinischen Situation ab. Beide CSV-Spuren und die Simulation bleiben ohne Zielwert. Der direkte Artikelaufruf prüft dasselbe Profil. Bei einem Konflikt bleiben die Leitlinien und der getrennte Lehrfall erreichbar (B1).

## Ballaststoffe

**F-D** · [DGE/ÖGE, Ballaststoffe](https://www.dge.de/wissenschaft/referenzwerte/ballaststoffe/), Ableitung 2021, Tabelle Erwachsene, Fußnote a, und [DGE, Frage 5](https://www.dge.de/gesunde-ernaehrung/faq/ausgewaehlte-fragen-und-antworten-zu-ballaststoffen/). Primärprävention ist die Grundlage. Die FAQ vergibt für die Zahl keinen separaten Grad. [EFSA 2010, Abstract](https://doi.org/10.2903/j.efsa.2010.1462) bewertet die Darmfunktion, ohne separaten klinischen Grad im Abstract.

**F-G** · [DNSG/EASD, Diabetologia 2023, 66, 965–985](https://doi.org/10.1007/s00125-023-05894-8), Carbohydrates, Empfehlung zur Gesamtmenge. Kontrollierte Studien und Kohorten zu metabolischen und längerfristigen Endpunkten. Moderate Evidenz nach GRADE, kein separater Zahlenwert zur Empfehlungsstärke in dieser Zeile.

**A26 und A27** · ADA, Standards of Care in Diabetes, Kapitel 5, jeweils Tabelle 5.1. [2026, S93](https://doi.org/10.2337/dc26-S005) ist der Vorläufer. Die verwendete Ausgabe [2027, S100](https://doi.org/10.2337/dc27-S005) wurde [am 14.12.2026 veröffentlicht](https://diabetes.org/newsroom/press-releases/american-diabetes-association-releases-standards-care-diabetes-2027). Beide Aussagen betreffen Ernährungsberatung. Die ADA kennzeichnet sie jeweils mit **B**. Eine Umrechnung in GRADE ist nicht vorgesehen.

| ID | Stelle und Gruppe | Originalaussage | Atlas und Test |
|---|---|---|---|
| F01 | F-D, alle vier Erwachsenenzeilen | Richtwert ≥ 30 g zur Prävention | `fiber` als Tagesmarker · T-FASER |
| F02 | F-D, zweite Spalte und a | ≥ 14,6 g/1.000 kcal bzw. 3,5 g/MJ, abgeleitet bei 2.050 kcal | Dichte erläutern, bisher keine zweite Rechenregel · T-FASER |
| F03 | EFSA, 25.03.2010, Erwachsene | 25 g angemessen für die normale Darmentleerung | `efFiber` als AI im Quellenvergleich · T-FASER |
| F04 | F-G, Menschen mit Diabetes | ≥ 35 g pro Tag | `easd` als fester Hauptmarker bei Typ 2 · T-FASER |
| F05 | F-G, dieselbe Empfehlung, Klammerangabe | 4 g/1.000 kJ als Dichte | Erläuterung, keine zweite Zielzahl · T-FASER |
| F06 | A26, 5.24, Diabetes | ≥ 14 g/1.000 kcal, ballaststoffreiche, wenig verarbeitete Kohlenhydratquellen | Historischer Stand bis 0.8.0, siehe F07 · T-FASER |
| F07 | A27, 5.23, Nachfolger von F06 | Gleiche Dichte und Einstufung B | `ada` · Dichte × aufgenommene kcal / 1.000, nur bei positiver Energie · T-FASER |
| F08 | [DDG 2026, Skurk et al., PDF-S. 8](https://doi.org/10.1055/a-2874-4254), „Ballaststoffe allgemein“, Typ 2 | Beratungsgröße 30 g bzw. 15 g/1.000 kcal bei geringer Evidenz für die genaue Menge | `ddg` · Beratungswert ohne Mindestoperator. Dichte als Erläuterung bei positiver Zufuhr · T-DDG · T-FASER |
| F09 | DDG, gleicher Abschnitt, Fließtext | Ausgangsbeispiel 20 g plus 15 g ergibt 35 g | Veränderungsbeispiel getrennt von F08 lesen · T-FASER |

**Rechenprobe.** Der ADA-Marker liegt bei 2.000 kcal bei 28 g und bei 2.500 kcal bei 35 g. Der Tageswert F04 bleibt unverändert. Würde man stattdessen F05 umrechnen, ergäben sich bei 2.500 kcal und 4,184 kJ/kcal rund 41,8 g. Nur der Tagesmarker der EASD stimmt dann mit der ADA überein. Für die DDG bleibt der Marker bei 30 g. Die Dichte F08 entspricht bei 2.000 kcal genau 30 g und bei 2.500 kcal 37,5 g. Das ist keine zweite Anforderung. Bei der Simulation verwendet der Atlas die Energie jeder Spur vor der Rundung. Das Aktivitätsniveau verändert die Marker nicht.

## DDG bei Typ-2-Diabetes

Der [Themenüberblick](../ddg.js) fasst die 35 Kästen der [Praxisempfehlung von Dezember 2026](https://doi.org/10.1055/a-2874-4254) nach Fragen zusammen. Die Nummern bezeichnen die Reihenfolge im Volltext. Seitenzahlen ab der ersten PDF-Seite. G08 ist ein gesonderter Begleittext. Der [Abgleich mit der Vorfassung und abweichenden Aussagen](Fachpruefung-036.md) dokumentiert die Grenzen der Übertragung.

| ID | Stelle und Gruppe | Gegenstand | Atlas und Test |
|---|---|---|---|
| G01 | PDF-S. 2–4 · 1–6 | Gewicht, Remission, Begleitung, Bewegung und Low Carb | Indikation, Alter und Insulin beachten · T-DDG |
| G02 | PDF-S. 4–6 · 7–13 | Fette, Fasten, Formulakost und Insulin | Begleitung, keine Dosisberechnung · T-DDG |
| G03 | PDF-S. 6–7 · 14–17 | Ernährungsmuster, Protein, glykämischer Index | Gewichtsverlauf und Nierenfunktion beachten. Das Alter von genau 60 Jahren ist im Kasten nicht ausdrücklich zugeordnet · T-DDG |
| G04 | PDF-S. 8–9 · 18–23 | Ballaststoffe, Geriatrie, Lebensumstände und Getränke | F08 als Beratungsgröße, Vielfalt, lösliche und unlösliche Fasern · T-DDG |
| G05 | PDF-S. 9–11 · 24–27 | Vollkorn, Obst, Gemüse, Fisch und Fleisch | Insulin berücksichtigen. [DGE zu Fleisch und Wurst](https://www.dge.de/gesunde-ernaehrung/gut-essen-und-trinken/dge-empfehlungen/fleisch-und-wurst/) separat · T-DDG |
| G06 | PDF-S. 11–14 · 28–34 | Zimt, Süßstoffe, Darmflora, Fruktose, Alkohol und Supplemente | B12 unter Metformin, Vitamin D bei Mangel. [DGE zu Alkohol](https://www.dge.de/wissenschaft/stellungnahmen-und-positionspapiere/positionen/alkohol/) separat · T-DDG |
| G07 | PDF-S. 14 · 35 | Hafertage bei ausgeprägter Insulinresistenz | Ambulante und stationäre Situation unterscheiden · T-DDG |
| G08 | [DDG, PDF-S. 13](https://doi.org/10.1055/a-2874-4254) | Begleittext zu GLP-1 und GIP/GLP-1 | Muskelerhalt, Essmenge und Gewichtsverlauf. Ausnahme für Multivitamine nur bei beiden Bedingungen, 100 % nur fachlich. Kein automatisches Therapieziel · T-DDG |

## Kochsalz und Natrium

Die [DGE-Stellungnahme von 2016](https://www.dge.de/wissenschaft/stellungnahmen-und-positionspapiere/stellungnahmen/speisesalzzufuhr-in-deutschland/) und die [FAQ, Frage 5](https://www.dge.de/gesunde-ernaehrung/faq/speisesalz) nennen einen Orientierungswert. Die [WHO-Leitlinie von 2012, Recommendations and remarks](https://www.ncbi.nlm.nih.gov/books/NBK133292/) und das [WHO-Faktenblatt vom 11.05.2026](https://www.who.int/news-room/fact-sheets/detail/sodium-reduction) beziehen sich auf Blutdruck und kardiovaskuläre Prävention. Die Stärke der Empfehlung gilt für die Intervention. Die Evidenzsicherheit kann je Endpunkt verschieden sein.

| ID | Stelle und Gruppe | Originalaussage | Atlas und Test |
|---|---|---|---|
| S01 | DGE, Erwachsene, gesamte Salzzufuhr | Orientierung ≤ 6 g Salz, keine Obergrenze und kein gesonderter Grad in der FAQ | `salt`, 6 g noch innerhalb der Orientierung · T-SALZ |
| S02 | [WHO, Empfehlung und Begründung](https://www.ncbi.nlm.nih.gov/sites/books/NBK133292/), Erwachsene laut Leitlinie ab 16, hier ab 19 | < 2 g Natrium, starke Empfehlung | Quellengröße von S03, kein zusätzlicher Marker · T-SALZ |
| S03 | WHO, derselbe Endpunkt, als Salz | < 5 g Salz, exakt 5 g fallen nicht mehr darunter | `whosalt`, zweiter Marker · T-SALZ |
| S04 | [DGE/ÖGE, Natrium](https://www.dge.de/wissenschaft/referenzwerte/natrium/), Ableitung 2016, vier Erwachsenenzeilen | Schätzwert für angemessene Zufuhr 1.500 mg, Fußnote a zur mmol-Einheit | `sodium` beantwortet eine eigene Frage · T-SALZ |
| S05 | A26, 5.20, Diabetes, sofern klinisch geeignet | < 2.300 mg Natrium, B | Historischer Stand bis 0.8.0, siehe S06 · T-SALZ |
| S06 | A27, 5.19, Nachfolger von S05 | Gleiche Grenze, Bedingung und Einstufung B | `ada` bei Typ 2 und als dritte Perspektive im Lehrfall. Klinische Eignung genannt, keine automatische Beurteilung · T-SALZ |
| S07 | [MRI, BLS 4.0, S. 20, 5.8](https://www.openagrar.de/servlets/MCRFileNodeServlet/openagrar_derivate_00069363/BLS_4_0_Dokumentation_DE.pdf#page=20), NACL | Salzäquivalent in g = Natrium in mg × 2,5 / 1.000 | S06 ergibt < 5,75 g als Atlas-Rechnung. Nicht mit Natrium addieren · T-SALZ |
| S08 | KDIGO 2024, 3.3.2.1, CKD | < 2 g Natrium pro Tag, Vorschlag 2C | Vorläufig gesperrt, auch bei gleichzeitigem Diabetes · T-KLIN |

Die WHO beschreibt Ausnahmen bei Störungen des Wasser- und Natriumhaushalts, entsprechender Medikation und ärztlich geführten Spezialdiäten. Die App erfasst diese Voraussetzungen nicht vollständig. Die DNSG grenzt Natrium in ihrem Methodenteil als anderweitig behandeltes Thema ab. Daraus entsteht keine eigene EASD-Zahl.

**Messgrenze und Salzmenge.** NACL ist bereits im BLS berechnet. Wenn NA keine Zahl enthält, wertet Materia auch den davon abhängigen NACL-Beitrag als offen. Die [Auswertungsregel B2](Projektstand.md) lässt die Originalwerte und Herkunftsangaben unverändert. Außerdem entspricht 1 g des BLS-Lebensmittels `R111000` anhand von 381,45 mg Natrium rechnerisch 0,953625 g Salzäquivalent. Im Lehrbeispiel ist die Zugabe explizit ein Salzäquivalent. 4,5 g und 0,5 g zusätzlich ergeben exakt 5 g. Die gleiche Masse des BLS-Lebensmittels ergäbe rechnerisch 4,9768125 g insgesamt. Die beiden Eingaben sind deshalb getrennt.

**Lehrbeispiel ab 0.8.2.** Die WHO-Empfehlung ist bei genau 5 g und die ADA-Empfehlung bei genau 5,75 g bereits nicht mehr erfüllt. Die DGE-Orientierung schließt 6 g ein. Die ADA-Zahl bezieht sich auf ein separates Diabetesbeispiel. Der Vergleich der drei Stellen ändert die Quellenwahl im persönlichen Profil und im CSV-Export nicht.

## Vitamin D

| ID | Stelle und Population | Aussage | Atlas und Test |
|---|---|---|---|
| D01 | [DGE/ÖGE 2012](https://www.dge.de/wissenschaft/referenzwerte/vitamin-d/), 15 bis unter 65, im Atlas ab 19, a/c | 20 µg (800 I.E.) bei fehlender endogener Synthese, Schätzwert | `vd` als bedingter Vergleich. Gemeinsame Alterszeile mit Fußnote c · T-D, T-BLS |
| D02 | DGE/ÖGE, ab 65, a/c | Gleicher Schätzwert 20 µg (800 I.E.) unter derselben Bedingung | Alterszeile ab 65, Fußnote c. Keine Ableitung der Hautsynthese aus Nahrung · T-D |
| D03 | [EFSA 08.08.2023, 8145](https://doi.org/10.2903/j.efsa.2023.8145), Abstract, Erwachsene | Obergrenze 100 µg Vitamin-D-Äquivalente (VDE) pro Tag für langfristige orale Gesamtzufuhr. 4.000 I.E. nur bei reiner D₂-/D₃-Zufuhr | `efUL` bleibt beim Ausblenden der EFSA sichtbar. Der Lebensmittelanteil allein reicht für eine Entwarnung nicht aus · T-D |
| D04 | [EFSA 2016, 4547, Abstract und Abschnitte 5.3.2 und 6.1](https://doi.org/10.2903/j.efsa.2016.4547), Erwachsene | Angemessene Zufuhr (AI) 15 µg (600 I.E.) täglich bei angenommener minimaler Eigenbildung | `efVitD` im Vergleich mit D01 bzw. D02. Der optionale EFSA-Marker ist unabhängig von D03 · T-D |
| D05 | [DGE/ÖGE, Fußnote a](https://www.dge.de/wissenschaft/referenzwerte/vitamin-d/), [BLS 4.0, S. 19](https://www.openagrar.de/servlets/MCRFileNodeServlet/openagrar_derivate_00069363/BLS_4_0_Dokumentation_DE.pdf#page=19) | 1 µg D₂ oder D₃ entspricht 40 I.E. VITD umfasst die Summe | `Materia.vitaminDIU` vor Anzeigerundung, fehlend bleibt offen. Kein Massenfaktor für Calcidiol · T-D, T-BLS |

Die DGE stützt sich auf die Beziehung zwischen Zufuhr und Versorgung bei fehlender Eigenbildung. Kein zusätzlicher formaler Grad in der Tabelle. Die EFSA identifizierte anhaltende Hyperkalziurie als entscheidenden Endpunkt. Aus zwei randomisierten Studien leitete sie 250 µg (10.000 I.E. bei D₂/D₃) als niedrigste beobachtete schädliche Dosis und mit Unsicherheitsfaktor 2,5 die Obergrenze ab. Das ist eine Sicherheitsbewertung ohne klinischen Empfehlungsgrad.

**Lehrbeispiel ab 0.8.3.** D04 verwendet eine Metaregression zur Beziehung von Zufuhr und 25-Hydroxyvitamin D bei angenommener minimaler Eigenbildung. Die EFSA konnte keinen Durchschnittsbedarf oder PRI ableiten und wählte eine angemessene Zufuhr. D01 und D02 setzen fehlende Eigenbildung voraus. Im Beispiel mit 5 µg (200 I.E.) aus dem Essen ist die tatsächliche Hautsynthese unbekannt. Die Differenz ist keine Dosierungsempfehlung. D03 bleibt in Beispiel und Analyse außerhalb der Zufuhrskala.

Der [BLS 4.0, S. 19](https://www.openagrar.de/servlets/MCRFileNodeServlet/openagrar_derivate_00069363/BLS_4_0_Dokumentation_DE.pdf#page=19) beschreibt VITD als D₂ plus D₃. EFSA berücksichtigt zusätzlich Calcidiol-Monohydrat. Präparate sind im aktuellen Protokoll nicht erfasst. Die Spanne zwischen Schätzwert und Sicherheitsgrenze ist kein Zielbereich. Beide Angaben erlauben weder die Diagnose eines Mangels noch die Berechnung einer Präparatdosis.

### Besondere Risiken

Die [Leseansicht](../vitamin-d.js) ist unabhängig von Profil und Simulation. T-D prüft die Anzeige, die Quellenverknüpfungen und die Trennung von den persönlichen Regeln. Die medizinische Gültigkeit einer Aussage lässt sich damit nicht automatisch prüfen.

| ID | Quelle | Gruppe | Einordnung und Test |
|---|---|---|---|
| D06 | [DGE, Fragen 8, 9 und 12](https://www.dge.de/gesunde-ernaehrung/faq/vitamin-d/) | Wenig Aufenthalt im Freien, weitgehend bedeckte Haut, eingeschränkte Mobilität | Bei nachgewiesener Unterversorgung ergänzen, wenn Nahrung und Eigenbildung nicht ausreichen. FAQ ohne formalen Grad · T-D |
| D07 | [BfR, Mikronährstoffe im Alter](https://www.bfr.bund.de/fragen-und-antworten/thema/nutzen-und-risiken-von-mikronaehrstoffsupplementen-im-alter) · [Endocrine Society, 2–7 und 11](https://www.endocrine.org/clinical-practice-guidelines/vitamin-d-for-prevention-of-disease) | Pflegeheim und höheres Alter getrennt betrachten | BfR erwägt für Heimbewohner bis zu 20 µg (800 I.E.) als tägliche Ergänzung. Ab 75 bedingtes Votum der Endocrine Society zur Prävention wegen möglicher Mortalitätsreduktion, moderate Evidenz. Täglich niedrigere Gaben bevorzugt. Kein routinemäßiger Test ohne weiteren Anlass · T-D |
| D08 | [NIH ODS, Gruppen mit erhöhtem Risiko](https://ods.od.nih.gov/factsheets/VitaminD-HealthProfessional/) · [Endocrine Society, 12–14](https://www.endocrine.org/clinical-practice-guidelines/vitamin-d-for-prevention-of-disease) | Dunklere Haut oder Adipositas ohne andere Testindikation | Bedingtes Votum gegen Routine-Screening, sehr geringe Evidenz. Keine Dosis aus Gewicht oder Pigmentierung · T-D |
| D09 | [Endocrine Society, 10](https://www.endocrine.org/clinical-practice-guidelines/vitamin-d-for-prevention-of-disease) · [ADA 2027, Kapitel 3, Vitamin D](https://diabetesjournals.org/care/article/50/Supplement_1/S53/173022/3-Prevention-or-Delay-of-Diabetes-and-Associated) | Hochrisiko-Prädiabetes mit gestörter Glukosetoleranz oder mehreren Kriterien in den Studien | Bedingtes Votum für zusätzliche Gabe neben Lebensstilmaßnahmen, moderate Evidenz. ADA betont Unsicherheit bei breiter Anwendung. Keine Übertragung auf bestehenden Typ-2-Diabetes · T-D |
| D10 | [DVO 2023, Kapitel 6](https://leitlinien.dv-osteologie.org/kapitel/6-generelle-osteoporose-und-frakturprophylaxe/) | Frakturprophylaxe nach der Menopause oder Männer ab 50. [Geltungsbereich der Kurzfassung](https://leitlinien.dv-osteologie.org/wp-content/uploads/2024/04/Kurzfassung-Leitlinie-DVO-2023-V2.2.pdf#page=1) bei schwerer Niereninsuffizienz beachten | Mindestens 20 µg (800 I.E.) über die Nahrung oder vor 70 auch Eigenbildung, Grad A. Bei unzureichender Versorgung Ergänzung, Grad B. Kein pauschales Rezept · T-D |
| D11 | [NIH ODS, Fat malabsorption und Gastric bypass](https://ods.od.nih.gov/factsheets/VitaminD-HealthProfessional/) | Fettmalabsorption und Magenbypass | Mögliche Einschränkung der Aufnahme, individuelle Nachsorge. Fachübersicht ohne eigene Zahlenregel · T-D |
| D12 | [KDIGO CKD-MBD 2017, 3.1.3, 4.1.1 und 4.2.2](https://kdigo.org/wp-content/uploads/2026/04/KDIGO-2017-CKD-MBD-Guideline.pdf#page=16) | G3a–G5D für die ärztliche Planung, G3a–G5 ohne Dialyse für aktive Analoga | Kein Routineeinsatz von Calcitriol oder Analoga (2C). Ausnahme bei schwerem progredientem sekundärem Hyperparathyreoidismus in G4–G5 ohne Grad · T-D |
| D13 | [NIH ODS, Interactions with Medications](https://ods.od.nih.gov/factsheets/VitaminD-HealthProfessional/) | Orlistat, systemische Glukokortikoide, Thiazide | Aufnahme, Stoffwechsel bzw. Hyperkalzämierisiko beachten. Hintergrundtext ohne Medikationsabfrage · T-D |
| D14 | [Gesund ins Leben, Supplement Vitamin D](https://www.gesund-ins-leben.de/fuer-fachkreise/familien-vor-und-in-der-schwangerschaft/handlungsempfehlungen/supplemente/supplement-vitamin-d/) · [DGE/ÖGE, Schwangerschaft und Stillzeit](https://www.dge.de/wissenschaft/referenzwerte/vitamin-d/) · [Endocrine Society, 8 und 9](https://www.endocrine.org/clinical-practice-guidelines/vitamin-d-for-prevention-of-disease) | Geringe Eigenbildung in der Schwangerschaft, davon getrennt Stillzeit | Deutsche Handlungsempfehlung für Schwangere bei geringer Eigenbildung 20 µg (800 I.E.) als tägliche Ergänzung. International bedingtes Votum in der Schwangerschaft allgemein bei geringer Evidenz. 20 µg (800 I.E.) als Schätzwert ohne Eigenbildung auch in der Stillzeit · T-D |
| D15 | [DGKJ, Elterninformation S. 3](https://www.dgkj.de/fileadmin/user_upload/images/Elternseite/Elterninformationen/DGKJ_GesundeZ%C3%A4hne_22.pdf#page=3) · [DGE/ÖGE, b](https://www.dge.de/wissenschaft/referenzwerte/vitamin-d/) · [DGKJ und DGKED 2018](https://www.dgkj.de/fileadmin/user_upload/Stellungnahmen/1804_EKSN_VitaminDnach2temLj.pdf) · [Endocrine Society, 1](https://www.endocrine.org/clinical-practice-guidelines/vitamin-d-for-prevention-of-disease) | Reif geborene Säuglinge, Kinder und Jugendliche außerhalb des Rechners | DGKJ zur Rachitisprophylaxe 10–12,5 µg (400–500 I.E.) ab erster Lebenswoche bis zum zweiten Frühsommer. Nach dem zweiten Geburtstag in Deutschland keine generelle Gabe ohne Risiken. International bedingtes Votum für 1–18 Jahre, geringe Evidenz · T-D |

**Umfang der Recherche am 23.12.2026.** Gezielte Prüfung der deutschsprachigen Versorgungsfragen und der Empfehlungen zur Prävention. Die [Leitlinie der Endocrine Society](https://doi.org/10.1210/clinem/dgae290) behandelt Personen ohne bereits feststehende Indikation zur Behandlung oder Testung. Maßgeblich waren die Empfehlungen auf der Website der Fachgesellschaft. Die [Klarstellung](https://doi.org/10.1210/clinem/dgae854) war nur auszugsweise zugänglich. Die Passagen der ADA zur Risikoabwägung und des Netzwerks Gesund ins Leben zur Schwangerschaft waren im indexierten Originaltext einsehbar. Studienmittelwerte sind keine Dosisvorgaben. Der Atlas bewertet keine Laborwerte und behandelt weder einen gesicherten Mangel noch seltene Störungen des Vitamin-D-Stoffwechsels.

## Eisen

[DGE/ÖGE, Eisen, Ableitung 2023](https://www.dge.de/wissenschaft/referenzwerte/eisen/), Tabelle in mg/Tag, Spalten m und w, Fußnoten d und e. [FAQ, Fragen 3 und 4](https://www.dge.de/gesunde-ernaehrung/faq/eisen/) erläutert Verluste und Bioverfügbarkeit. Die Tabelle weist keinen separaten Evidenz- oder Empfehlungsgrad aus. Alle Mengen beschreiben die empfohlene orale Zufuhr. Der Schlüssel `fe` verwendet Referenzgruppe, Alter und bei Bedarf die Angabe `iron`.

| ID | Gruppe und Zeile | Wert in mg/Tag | Atlas und Test |
|---|---|---|---|
| E01 | m, 19 bis unter 25 | 11 | Ohne Zusatzangabe · T-FE |
| E02 | m, 25 bis unter 51 | 11 | Ohne Zusatzangabe · T-FE |
| E03 | m, 51 bis unter 65 | 11 | Ohne Zusatzangabe · T-FE |
| E04 | m, ab 65 | 11 | Ohne Zusatzangabe · T-FE |
| E05 | w, 19 bis unter 25, menstruierend | 16 | `iron=1`, d · T-FE |
| E06 | w, 25 bis unter 51, menstruierend | 16 | `iron=1`, d · T-FE |
| E07 | w, 51 bis unter 65, menstruierend | 16 | `iron=1`, d · T-FE |
| E08 | w, 19 bis unter 25, keine Menstruation vor der Menopause | 11 | `iron=3`, d · T-FE |
| E09 | w, 25 bis unter 51, keine Menstruation vor der Menopause | 11 | `iron=3`, d · T-FE |
| E10 | w, 51 bis unter 65, keine Menstruation vor der Menopause | 11 | `iron=3`, d · T-FE |
| E11 | w, 19 bis unter 25, Postmenopause | Keine eigene Tabellenzelle | `iron=2` bleibt offen · T-FE |
| E12 | w, 25 bis unter 51, Postmenopause | 14 | `iron=2` · T-FE |
| E13 | w, 51 bis unter 65, Postmenopause | 14 | `iron=2` · T-FE |
| E14 | w, ab 65 | 14 | Eigene Alterszeile, Zusatzfeld entfällt · T-FE |
| E15 | Nach Geburt, nicht stillend | 16 | `iron=4` unter 65, Fußnote e. Kein persönlicher Marker. Zeitfenster ungeklärt · T-FE |
| E16 | Nach Geburt, stillend | 16 | Fußnote e. Stillzeit nach M36 · T-PHASEN |
| E17 | Schwangerschaft | 27 | Eigene Zeile nach M36 · T-PHASEN |
| E18 | w, unter 65, unbekannte Gruppe | Keine Zuordnung möglich | `iron=0` bleibt offen · T-FE |
| E19 | [EFSA 12.06.2024, 8819](https://doi.org/10.2903/j.efsa.2024.8819), Abstract, Erwachsene | 40 als „safe level of intake“ für die Gesamtzufuhr | Keine Obergrenze. Getrennt erläutert, ohne Marker · T-FE |
| E20 | [EFSA 2015, 4254](https://doi.org/10.2903/j.efsa.2015.4254), Abstract | PRI 11 für Männer und nach der Menopause, 16 vor der Menopause mit Menstruation | `efFe`. Bei ausbleibender Menstruation vor der Menopause hier offen · T-FE |
| E21 | [IOM 2001, Iron](https://www.ncbi.nlm.nih.gov/sites/books/NBK222309/), Summary und Adults | RDA 8 für Männer und nach der Menopause, 18 bei Menstruation ohne orale Kontrazeptiva | `iomFe`. Nur unter dieser Voraussetzung. Keine Annahme der Kontrazeption im persönlichen Diagramm · T-FE |

**Einordnung.** Bei konstanten 13 mg unterscheiden wir Menstruation, ausbleibende Blutung vor der Menopause und Postmenopause. Die DGE/ÖGE nennt in dieser Reihenfolge 16, 11 und 14 mg. EFSA und IOM sind bei der zweiten Auswahl offen. Im Lehrbeispiel ist das IOM zuschaltbar. Für die Zeit nach der Geburt gibt es einen getrennten Hinweis. Fußnote e nennt den Ausgleich der Verluste rund um Schwangerschaft und Geburt. Ein belastbares Ende dieses Zeitfensters lässt sich aus dieser Tabellenstelle allein nicht bestimmen. Die EFSA konnte keine Obergrenze festlegen. Das Sicherheitsniveau beruht auf Daten zu zusätzlichem Eisen und Schwarzfärbung des Stuhls. Eine Überschreitung ist kein automatischer Toxizitätsnachweis.

Das [BfR zu Eisenpräparaten](https://www.bfr.bund.de/veroeffentlichung/fragen-und-antworten-zu-eisen-in-lebensmitteln/) stützt die ärztliche Abklärung. Für Mengen und Altersgruppen gilt hier die neuere DGE-Tabelle. Aus Ernährungsmuster oder rechnerischer Differenz folgt keine Supplementverordnung. Die [DGE-Aussage zu B12 bei veganer Ernährung](https://www.dge.de/gesunde-ernaehrung/faq/faqs-vegane-ernaehrung/) ist davon unabhängig. Die unveränderten Modellhinweise werden zusätzlich in [tests.js](../tests.js) geprüft.

## Internationaler Vergleich

| ID | Referenz | Gegenstand | Test |
|---|---|---|---|
| R01 | [Vergleich](../materia/referenzen.js) | 40 Zeilen mit je sechs Quellenfeldern, beide Referenzgruppen, Einheiten, Erklärungen und Vergleichsgrafiken | T-REF |
| R02 | [Auswahl](../materia/vergleich.js) | Zusätzliche Quellen nur bei passendem Profil. Datenbasis und fachliche Grenzen siehe [Vergleichsprotokoll](Vergleich.md) | T-REF |
| R03 | [US-Ernährungsleitlinie 2025–2030](https://cdn.realfood.gov/DGA_508.pdf#page=3) | Persönliche Einordnung separat von DGE/ÖGE, EFSA und US-RDA. Kein eigener Zielmarker | T-REF |
| R04 | [DGE](https://www.dge.de/gesunde-ernaehrung/faq/vitamin-b12/), [EFSA](https://doi.org/10.2903/j.efsa.2015.4150), [IOM](https://www.ncbi.nlm.nih.gov/books/NBK114302/?report=printable) | Vitamin B12 bei Gesunden, 4 bzw. 2,4 µg pro Tag. BLS-Beispielmenüs ohne Präparate mit Tageswert und Wochenmittel. Tofu H861000 unter Nachweisgrenze | T-REF |
| R05 | [EFSA](https://www.efsa.europa.eu/en/news/fluoride-safety-updated-intake-levels-all-ages) und [DGE](https://www.dge.de/gesunde-ernaehrung/faq/fluorid) | Fluorid, Gesamtzufuhr. Getrennte Bewertung außerhalb der Grafik | T-REF |

## Wissen und Sicherheit

Stand 23.12.2026 · [Prüfumfang und Grenzen](Wissen.md) · ausschließlich redaktionell, keine neue Zahlenregel im persönlichen Profil.

| ID | Grundlage | Anwendung und Test |
|---|---|---|
| W01 | [Evidenzdaten](../wissensdaten.js) und [Darstellung](../wissen.js) | 45 Themen, fünf getrennte Fragen, 225 Zuordnungen, Quellen, zehn Studienbefunde und fünf Vorsichtshinweise. Verlinkung aus 40 Vergleichsthemen und 18 Analysezeilen · T-WISSEN |
| W02 | [EFSA, Tabellen 1–3](https://www.efsa.europa.eu/sites/default/files/2024-05/ul-summary-report.pdf) und [BfR, Tagesportion](https://www.bfr.bund.de/cm/343/hoechstmengenempfehlungen-des-bfr.pdf) | Erwachsene. B6 aus allen Quellen in mg pro Tag, Magnesium in mg pro Tag aus erfassten Verbindungen und Quellen. Zwei feste Lehrfälle ohne Rückwirkung auf Analyse oder Export · T-WISSEN |
| W03 | WHO/FAO/UNU TRS 935, Tab. 23 und [IOM Kap. 10](https://doi.org/10.17226/10490) | Neun Positionen in mg/kg pro Tag, Mittelwerte und empfohlene Zufuhr getrennt. Nur WHO-Werte in der bestehenden Analyse · T-WISSEN |
| W04 | [WHO](https://www.who.int/publications/i/item/9789240000124), [NICE](https://www.nice.org.uk/guidance/ng239/chapter/Recommendations) und [NIH](https://ods.od.nih.gov/factsheets/VitaminD-HealthProfessional/) | Eine FAQ zur Abgrenzung. Keine Laborwertverarbeitung oder Testempfehlung · T-WISSEN |
| W05 | [Abgleich zum ursprünglichen Ziel](Projektplan.md) | Ergänzende Stichproben mit festen BLS-Einträgen, Profil- und Ansichtswechsel, Quellenfilter sowie Änderungen an einer Kopie des Tages · T-PLAN |

## Vitamin B12 · Lehrfall, Produktangaben und FAQ

Das [B12-Modul](Vitamin-B12.md) wurde am 23.12.2026 fachlich abgenommen. Die eigenständige Labor-FAQ, insbesondere die Eisenhinweise, ist davon ausgenommen. Die persönlichen Mengenregeln bleiben unverändert.

| ID | Grundlage | Anwendung und Test |
|---|---|---|
| C01 | [DGE/ÖGE](https://www.dge.de/wissenschaft/referenzwerte/vitamin-b12/), [Herleitung, Fragen 8 bis 10](https://www.dge.de/gesunde-ernaehrung/faq/vitamin-b12/) | Erwachsene 4 µg täglich als Schätzwert. Altersspalten und Einschränkungen prüfen · T-BZW |
| C02 | [EFSA Journal 2015, 4150](https://doi.org/10.2903/j.efsa.2015.4150), Zusammenfassung | Erwachsene 4 µg täglich als AI. Gleiche Position, unabhängige Einordnung · T-BZW |
| C03 | [IOM 1998, Vitamin B12, Adults](https://www.ncbi.nlm.nih.gov/books/NBK114302/?report=printable), [NIH, Tabelle 1](https://ods.od.nih.gov/factsheets/VitaminB12-HealthProfessional/) | US-RDA 2,4 µg für Erwachsene. Dritte Perspektive auf Wunsch · T-BZW |
| C04 | [DGE · vegane Ernährung](https://www.dge.de/gesunde-ernaehrung/faq/faqs-vegane-ernaehrung/), [BLS 4.0](https://blsdb.de/download) | Drei Modellwochen ohne Präparate, vier Frühstücksdrinks, bekannte Null und unbekannte Beiträge. Veganer Plan mit ausdrücklicher Einordnung · T-BZW |
| C05 | [EU 1169/2011, Anhang XIII Teil A](https://eur-lex.europa.eu/legal-content/DE/TXT/PDF/?uri=CELEX:32011R1169#page=44) | 2,5 µg ausschließlich für die Kennzeichnung. Produkt je 100 g, je 100 ml oder Portion nur mit belegtem Gewichtsbezug · T-BZW und T-ETIKETT |
| C06 | [Onkopedia, Abschnitte 3.5 und 3.6](https://www.onkopedia.com/de/onkopedia/guidelines/eisenmangel-und-eisenmangelanaemie/%40%40guideline/html/index.html), DGE Frage 8 und NIH zu B12 | Ausgewählte Marker nur in der FAQ. Keine Befundauswertung oder Eingabefelder · T-BZW |
| C07 | [Produktangabe](../produkt-b12.js) und [Erfassung](../vorlage.html) | Nur B12 der gewählten Zeile. Identische Produkte an anderen Tagen behalten ihre Daten. Unbekannt, null, Teilsumme, Berechnung, Simulation, CSV und Rücknahme · T-ETIKETT |
| C08 | [Anzeige der Zufuhr](../chart.js) | Lebensmittelbeiträge im Wochenmittel durch sieben, simulierte Tagesbeiträge durch eins teilen. Summen in allen 18 Hauptzeilen abgleichen · T-BZW |

## Suchprotokoll

Am 23.12.2026 lautete die Prüffrage, ob sich die fünf bereits programmierten Erwachsenenbeispiele mit den aktuell auffindbaren Veröffentlichungen, ihren Einheiten, Einschränkungen und Evidenzangaben reproduzieren lassen. Gesucht wurde bei den herausgebenden Institutionen, in PubMed, bei den Fachzeitschriften und nach Titel oder DOI in Verbindung mit „2026“, „2027“, „update“, „correction“, „erratum“, „protein“, „dietary fibre“, „sodium“, „Vitamin D“ und „Eisen“. Fachliche Orientierung durch Übersichtsartikel zu Ernährungserhebung, Ballaststoffen, Vitamin D und Eisen. Die numerischen Angaben oben beruhen auf den jeweils verlinkten Originaldokumenten.

| Prüfpfad | Was sich belegen ließ | Grenze |
|---|---|---|
| DGE/ÖGE | Die [Korrekturliste vom Mai 2026](https://www.dge.de/fileadmin/dok/wissenschaft/referenzwerte/Erratum_Referenzwerte_1_2026.pdf) zur 3. Auflage 2025 korrigiert die Einheit der zweiten Spaltenüberschrift der Ballaststofftabelle 3 auf g/100 g. | Betrifft die Lebensmittelbeispiele. Keine Änderung der hier verwendeten Tageswerte daraus. Geprüft sind die frei zugänglichen Tabellen, FAQ und Korrekturseiten. |
| EFSA und WHO | [EFSA-Übersicht](https://www.efsa.europa.eu/en/topics/topic/dietary-reference-values), Originalgutachten und WHO-Faktenblatt mit Leitlinie wurden gegengeprüft. | Bei den EFSA-Einzelgutachten wurden die genannten Abschnitte ausgewertet. Keine erneute Bewertung sämtlicher zugrunde liegender Primärstudien. |
| ADA | Tabelle 5.1 der [Verlagsfassung 2026](https://diabetesjournals.org/care/article-pdf/49/Supplement_1/S89/848861/dc26s005.pdf#page=5) und S100 der [zugänglichen Heftkopie 2027](https://waltersport.com/wp-content/uploads/2026/12/standards-of-care-2027_compressed.pdf#page=106) gelesen. Beide neuen Zeilen stimmen mit dem indexierten Verlagstext überein. | [Verlagsseite 2027](https://diabetesjournals.org/care/article/50/Supplement_1/S95/173034/5-Facilitating-Positive-Health-Behaviors-and-Well) im Browser am 23.12.2026 direkt geprüft. Tabelle 5.1, Nummern 5.19 und 5.23 sowie B bestätigt. |
| DNSG/EASD | Verlagsseite mit Abstract, dazu [zugängliche Kopie der korrigierten Publikation](https://endoinfo.ru/guidelines/s00125-023-05894-8_1.pdf) im Volltext. [ADA/EASD-Konsens 2026](https://doi.org/10.1007/s00125-026-06855-7) und [Korrektur](https://doi.org/10.1007/s00125-026-06911-2) geprüft. Die Korrektur betrifft die ESSENCE-Stichprobe. | Verlagsvolltext der Ernährungsleitlinie 2023 zugangsbeschränkt. Der breitere Konsens liefert keinen belegten Ersatz der angegebenen Dichte. |
| Deutschland | [NVL Typ-2-Diabetes 3.0, S. 4](https://www.leitlinien.de/themen/diabetes/langfassung/diabetes-vers3-0.pdf#page=4) listet Ernährungstherapie unter ausstehenden Themen. [Versionsseite](https://www.leitlinien.de/themen/diabetes) nennt Gültigkeit bis 15.05.2028. | Die [Fassung für Typ-2-Diabetes 2025](https://doi.org/10.1055/a-2592-8207) und die [DDG-Aktualisierung 2026](https://doi.org/10.1055/a-2874-4254) sind abgeglichen. Die Nachprüfung vom 27.12.2026 ergänzt das Suchprotokoll vom 23.12. · G01–G08 |
| KDIGO und ESPEN | Original-PDFs 2024 und 2022 sowie [ESPEN-Verzeichnis](https://www.espen.org/guidelines-home/espen-guidelines) geprüft. | [KDIGO-Übersicht](https://kdigo.org/guidelines/ckd-evaluation-and-management/) im Direktabruf nicht erreichbar. Hinweise auf ein Arzneimittel-Update 2027 sind keine neue Ernährungsregel. |
| MRI | [BLS 4.0, MRI 2025](https://www.mri.bund.de/de/institute/ernaehrungsverhalten/forschungsbereiche/bundeslebensmittelschluessel-bls/), DOI [10.25826/Data20251217-134202-0](https://doi.org/10.25826/Data20251217-134202-0). Lokale Originaldokumentation S. 17–20 und Datenmappe geprüft. | Der [Download](https://blsdb.de/download) war im direkten Webabruf nicht verfügbar. Bytegleichheit gilt für die mitgelieferte Mappe. |

Die Prüfung ist gezielt und keine systematische Literaturübersicht. Interessenkonflikte, Finanzierung, mögliche Rücknahmen und die Übertragbarkeit einzelner Studien sind nicht durchgängig unabhängig bewertet. Die in den Quellen verwendeten Bewertungssysteme bleiben getrennt. Es wurde weder ein eigener Evidenzgrad vergeben noch ein Freigabestatus in der App geändert.

## Weitere Analysezeilen und Eingabe in 0.9.0

Erstabgleich am 23.12.2026. Gesunde Erwachsene in der jeweiligen Bezugsgruppe. Die Altersbänder sind 19 bis unter 25, 25 bis unter 51, 51 bis unter 65 und ab 65 Jahren. Die gemeinsamen Regeln und der BLS bleiben auf dem Stand von Materia 0.8.0-local. Die zusätzlichen Zuordnungen in [erweiterung.js](../erweiterung.js) beziehen Zahlen für das Grundprofil und Fundstellen aus der Materia-Vergleichstabelle. Klinische Einschränkungen gelten in der gesamten Analyse. Die fachliche Freigabe steht aus.

| ID | Primärquellen | Bedeutung und technische Prüfung |
|---|---|---|
| U01 | DGE/ÖGE [A](https://www.dge.de/wissenschaft/referenzwerte/vitamin-a/), [E](https://www.dge.de/wissenschaft/referenzwerte/vitamin-e/), [K](https://www.dge.de/wissenschaft/referenzwerte/vitamin-k/), [EFSA-Übersicht](https://www.efsa.europa.eu/sites/default/files/2017_09_DRVs_summary_report.pdf#page=72), Tabellen 9 und 11 | A in µg RAE bzw. µg RE, α-Tocopherol in mg, K gesamt bzw. K1 in µg. Keine Addition oder pauschale Umrechnung zwischen den Paaren. Eigene DGE-Bänder für A und K · T-AUSBAU |
| U02 | DGE/ÖGE [B1](https://www.dge.de/wissenschaft/referenzwerte/thiamin/), [B3](https://www.dge.de/wissenschaft/referenzwerte/niacin/), [EFSA](https://www.efsa.europa.eu/sites/default/files/2017_09_DRVs_summary_report.pdf#page=72), Tabellen 9 und 11 | Altersabhängige Tageswerte in mg bzw. mg NE. Bei EFSA 0,1 mg/MJ bzw. 1,6 mg NE/MJ. Die Umrechnung nach geschätztem Verbrauch ist eine Modellentscheidung des Atlas. Kein Rückgriff auf protokollierte kcal · T-AUSBAU |
| U03 | DGE/ÖGE [B5](https://www.dge.de/wissenschaft/referenzwerte/pantothensaeure/), [B6](https://www.dge.de/wissenschaft/referenzwerte/vitamin-b6/), [Biotin](https://www.dge.de/wissenschaft/referenzwerte/biotin/), [EFSA](https://www.efsa.europa.eu/sites/default/files/2017_09_DRVs_summary_report.pdf#page=72) | B5 und B6 in mg, Biotin in µg. Cholin in mg nur mit EFSA. Für B6 erfolgt bei der BLS-Zuordnung eine Umrechnung von µg in mg · T-AUSBAU |
| U04 | DGE/ÖGE [Chlorid](https://www.dge.de/wissenschaft/referenzwerte/chlorid/), [Phosphor](https://www.dge.de/wissenschaft/referenzwerte/phosphor/), [Selen](https://www.dge.de/wissenschaft/referenzwerte/selen/), [EFSA Chlorid](https://doi.org/10.2903/j.efsa.2019.5779), [EFSA](https://www.efsa.europa.eu/sites/default/files/2017_09_DRVs_summary_report.pdf) | Chlorid 2.300 bzw. 3.100 mg, Phosphor 550 mg. Selen in µg. Für Selen und Cholin manuelle Werte oder offene Zufuhr · T-AUSBAU |
| U05 | [DGE/ÖGE](https://www.dge.de/wissenschaft/referenzwerte/kupfer-mangan-chrom-molybdaen/), [EFSA](https://www.efsa.europa.eu/sites/default/files/2017_09_DRVs_summary_report.pdf) | Kupfer 1–1,5 mg, Mangan 2–5 mg, Molybdän 50–100 µg und Chrom 30–100 µg sind DGE-Schätzbereiche. Für Chrom fehlt eine EFSA-Referenz. Keine Sicherheitsgrenzen ableiten · T-AUSBAU |
| U06 | [DGE/ÖGE Wasser](https://www.dge.de/wissenschaft/referenzwerte/wasser/), [DGE/ÖGE Fettsäuren](https://www.dge.de/wissenschaft/referenzwerte-tool/filter/684/635), [EFSA](https://www.efsa.europa.eu/sites/default/files/2017_09_DRVs_summary_report.pdf) | Flüssigkeit aus Getränken und Speisen ohne Oxidationswasser, 2,36 / 2,27 / 1,97 / 1,99 l nach Altersband. EPA und DHA als Summe 250 mg. Beide Komponenten müssen quantifizierbar sein · T-AUSBAU |
| U07 | [Vergleich](Vergleich.md) und Einzelfundstellen in Materia | Zusammenfallende Marker teilen eine Linie. Keine gemeinsame Skala bei abweichenden Bezugsgrößen. Die Autorenmeinung und die US-Spanne verändern keine Zielbewertung. Weitere Länder in den neuen Zeilen auf das belegte Vergleichsprofil beschränkt · T-MARKER |
| U08 | [BLS 4.0](https://doi.org/10.25826/Data20251217-134202-0) und Nutzerangaben | 30 g Mandeln sind eine veränderbare Beispielportion. Manuelle Tageswerte ohne Lebensmittelbeiträge. Leeres Feld, Null, unbekannte Anteile und ungültige Zeichen bleiben getrennt. Vitamin D in µg oder I.E. nur für D₂/D₃ · T-EINGABE |
| U09 | [Max Rubner-Institut, NVS II, Tabellen 3 und 4](https://www.mri.bund.de/fileadmin/MRI/Institute/EV/Lebensmittelverzehr_N%C3%A4hrstoffzufuhr_24h-recalls-neu.pdf#page=12) | 22 historische Zufuhrmediane je Gruppe, 35–50 Jahre, ohne Präparate, Jod gemäß Fußnote 8. Reines Lesebeispiel mit eigener Route. Sitemap, offene Inhalte und stabile Sprungziele · T-WEGE |

## Lehrbeispiele, Einordnung hoher Mengen und Vorschau in 0.9.1

Prüfung am 23.12.2026. Gesunde Erwachsene außerhalb von Schwangerschaft und Stillzeit. Das Folatbeispiel einschließlich Umrechnung und Abgrenzung der Obergrenze (L01–L03) habe ich am 23.12.2026 abgenommen. Die B2-Grundlagen (L04 und L05) hat er im Stand 0.9.2 abgenommen. Die zusätzliche IOM-Perspektive (L11) bleibt zur Durchsicht. Die [Ableitungen und Modellannahmen](Folat-und-B2.md) und die [Gegenprobe](Materia-Abgleich.md) dokumentieren die jeweiligen Grenzen. Die Sicherheitsangaben ergänzen die Darstellung im Atlas. Sie verändern keine Regel des gemeinsamen Materia-Stands.

| ID | Fundstelle | Zuordnung und Prüfung |
|---|---|---|
| L01 | [DGE/ÖGE · Folat, Erwachsene](https://www.dge.de/wissenschaft/referenzwerte/folat/) · [EFSA 2014, Zusammenfassung](https://www.efsa.europa.eu/en/efsajournal/pub/3893) | Je Tag 300 µg FÄ als Empfehlung und 330 µg DFE als PRI. Der mittlere Bedarf der EFSA von 250 µg ist kein dritter Zielmarker. T-FOLAT |
| L02 | [DGE · Folat, FAQ zur Umrechnung](https://www.dge.de/gesunde-ernaehrung/faq/folat/) · [NIH · Einnahme nüchtern](https://ods.od.nih.gov/factsheets/Folate-HealthProfessional/) · [BLS 4.0](https://doi.org/10.25826/Data20251217-134202-0) | FOL schon als FÄ. Nur getrennt angegebene synthetische Folsäure im Lehrbeispiel mit 1,7 zur Mahlzeit oder 2 nüchtern gewichten. T-FOLAT |
| L03 | [EFSA 2023, Schlussfolgerungen](https://www.efsa.europa.eu/en/efsajournal/pub/8353) | Obergrenze 1.000 µg täglich für die zugelassenen zugesetzten Formen zusammen. Kein Vergleich mit dem Gesamtwert FÄ. T-FOLAT · T-SKALA |
| L04 | [DGE/ÖGE · Riboflavin, Tabelle Erwachsene](https://www.dge.de/wissenschaft/referenzwerte/riboflavin/) · [FAQ](https://www.dge.de/gesunde-ernaehrung/faq/riboflavin/) | Weiblich/männlich bis 50 Jahre 1,1/1,4 mg, ab 51 Jahren 1,0/1,3 mg pro Tag. Gruppe statt erfasster Tagesenergie. T-BZWEI |
| L05 | [EFSA 2017, Zusammenfassung und Abschnitte 2 und 6](https://www.efsa.europa.eu/en/efsajournal/pub/4919) | Mittlerer Bedarf 1,3 mg, PRI 1,6 mg am Tag. Für B2 war keine tolerierbare Obergrenze ableitbar. BLS C660000, H841400 und C650000 getrennt abgleichen. T-BZWEI |
| L06 | [EFSA/SCF · Version 11, Tabellen 1 und 3](https://www.efsa.europa.eu/sites/default/files/2024-05/ul-summary-report.pdf) | Obergrenze pro Tag für Calcium 2.500 mg, Zink 25 mg, B6 12 mg, Selen 255 µg und Molybdän 0,6 mg = 600 µg. Keine Abstandsangabe für eine Teilsumme. Vitamin D siehe T-D. T-SKALA |
| L07 | [EFSA/SCF · Tabelle 2](https://www.efsa.europa.eu/sites/default/files/2024-05/ul-summary-report.pdf) | Als sicher bewertete Aufnahme aus allen Quellen für Eisen 40 mg und Mangan 8 mg am Tag. Keine Obergrenze und keine Einnahmeempfehlung. T-SKALA |
| L08 | [BfR 19.12.2025, Abschnitt 2.1, S. 3–4](https://doi.org/10.17590/20251219-142600-0) | Jod für Erwachsene, europäische Obergrenze 600 µg am Tag. Frühere deutsche Orientierung 500 µg ist historisch. Produktvorschlag nicht übertragen. T-SKALA |
| L09 | [EFSA 2024 · Vitamin E, Zusammenfassung](https://www.efsa.europa.eu/en/efsajournal/pub/8953) und [EFSA/SCF · Tabellen 1 und 3, Fußnoten](https://www.efsa.europa.eu/sites/default/files/2024-05/ul-summary-report.pdf) | Bei besonderen Ausschlüssen, abweichenden Formen oder Bezugsgrößen keine automatischen Abstände. Skalenende und gerundete Werte sind Darstellungsgrößen. T-SKALA |
| L10 | [Erfassung und Vorschau](../sim.js) · [Materia und Foodie](Materia-Abgleich.md) | Tagesmittel, Verteilung, Rücknahme, Übernahme, Produktidentität, Messgrenzen und Leertagsperre. T-SIM · T-ETIKETT · T-SALZ |

## Folsäure bei Kinderwunsch und Schwangerschaft in 0.9.2

Gezielter Quellenabgleich am 23.12.2026. Die [Ergänzung](Folat-und-B2.md) zeigt allgemeine deutsche Empfehlungen. Die redaktionelle Durchsicht der neuen Texte bleibt offen. Keine personenbezogene Berechnung, Umrechnung von Präparaten, Behandlung von Risikokonstellationen oder Aktivierung von Schwangerschaftsregeln in Materia.

| ID | Fundstelle | Zuordnung und Prüfung |
|---|---|---|
| K01 | [Netzwerk Gesund ins Leben, Handlungsempfehlungen 2026, Supplement Folsäure](https://www.gesund-ins-leben.de/fuer-fachkreise/familien-vor-und-in-der-schwangerschaft/handlungsempfehlungen/supplemente/supplement-folsaeure/) | Allgemeine Prävention von Neuralrohrdefekten. Ab Kinderwunsch mindestens vier Wochen vor Empfängnis beginnen, täglich 400 µg Folsäure zusätzlich zur folatreichen Ernährung bis Ende der 12. Schwangerschaftswoche. T-KINDERWUNSCH |
| K02 | [DGE, Handlungsempfehlungen 2026, Supplemente](https://www.dge.de/gesunde-ernaehrung/gezielte-ernaehrung/ernaehrung-in-schwangerschaft-und-stillzeit/) und K01 | Beginn weniger als vier Wochen vor Empfängnis oder in der Frühschwangerschaft. Insgesamt 800 µg Folsäure pro Tag als Präparat bis Ende der 12. Woche, kein Aufaddieren. Gleichwertige andere zugelassene Folate sind möglich. Die Begründung ist die raschere Verbesserung der Versorgung. Keine Aussage über eine Verdopplung der Schutzwirkung. T-KINDERWUNSCH |
| K03 | [DGE/ÖGE, Schwangerschaft und Fußnote c](https://www.dge.de/wissenschaft/referenzwerte/folat/) · [EFSA 2014, Summary, Pregnancy](https://www.efsa.europa.eu/en/efsajournal/pub/3893) | Referenz für Folat in der gesamten Schwangerschaft 550 µg FÄ pro Tag (Empfehlung) bzw. 600 µg DFE pro Tag (AI). Keine Tablettendosen und keine Restmengenrechnung. T-KINDERWUNSCH · T-FOLAT |
| K04 | [DGE, FAQ 10](https://www.dge.de/gesunde-ernaehrung/faq/folat/) | Bei vorausgegangenem Neuralrohrdefekt Dosis frühzeitig ärztlich klären. Der Atlas zeigt weder eine Hochdosis noch ein individueller Zielmarker. T-KINDERWUNSCH |
| K05 | [BfR 22.02.2024, S. 2, Tab. 1 und S. 9](https://www.bfr.bund.de/cm/343/aktualisierung-2024-hoechstmengenvorschlaege-fuer-folsaeure-in-lebensmitteln-inklusive-nahrungsergaenzungsmitteln.pdf#page=2) | Der vorsorgliche allgemeine Höchstmengenvorschlag von 200 µg je Tagesportion eines Produkts ist von der gezielten Prävention zu unterscheiden. Zur Dosierung und zum späten Beginn siehe K01/K02. T-KINDERWUNSCH · T-WISSEN |

## Vitamin B2 und Jod in 0.9.3

Gezielter Quellenabgleich am 23.12.2026 für gesunde Erwachsene außerhalb von Schwangerschaft und Stillzeit. Die [B2-Grundlagen](Folat-und-B2.md) sind abgenommen. Der [Jodvergleich](Jod.md) für Erwachsene ist abgenommen. Die zusätzliche IOM-Perspektive für B2 bleibt getrennt zu prüfen. Die Lebensmittelbeispiele prüfen weder die Versorgung einzelner Personen noch einen Bevölkerungsdurchschnitt.

| ID | Fundstelle | Zuordnung und Prüfung |
|---|---|---|
| L11 | [IOM, DRIs, Riboflavin, S. 6](https://www.nationalacademies.org/cdn/materials/9fb9fae3-aa7a-4523-b898-888fe844b2dc#page=6) · [Health Canada, Tabelle 2](https://www.canada.ca/en/health-canada/services/food-nutrition/healthy-eating/dietary-reference-intakes/tables/reference-values-vitamins.html) | RDA ab 19 Jahren weiblich 1,1 mg, männlich 1,3 mg täglich. Gleiche Werte in allen vier erwachsenen Altersgruppen. Auf Wunsch als dritte Perspektive aus Materia, keine Energieanpassung. T-BZWEI · T-MARKER |
| J01 | [DGE/ÖGE, Tabelle Jod 2025](https://www.dge.de/wissenschaft/referenzwerte/jod/) · [DGE, FAQ 2 und 3](https://www.dge.de/gesunde-ernaehrung/faq/jod/) | Empfohlene Zufuhr 150 µg täglich aus Radiojod- und Bilanzstudien. Seit 2025 kein länderspezifischer Zuschlag. T-JOD |
| J02 | [EFSA, DRV for iodine 2014, Abstract](https://www.efsa.europa.eu/en/efsajournal/pub/3660) | AI 150 µg täglich. Beobachtungen zu Schilddrüsenvergrößerungen bei Schulkindern auf Erwachsene übertragen. Eine Linie mit zwei Quellen, keine diagnostische Schwelle. T-JOD · T-MARKER |
| J03 | [BfR, Jodversorgung, Gehalt im Jodsalz](https://www.bfr.bund.de/fragen-und-antworten/thema/jodversorgung-in-deutschland-wieder-ruecklaeufig-tipps-fuer-eine-gute-jodversorgung/) | 15–25 mg je kg entsprechen 15–25 µg je g. Der Bereich erklärt die Produktunterschiede. Zum Vergleich der Salzportionen dient allein der BLS. T-JOD |
| J04 | [BLS 4.0, MRI, Iodid ID](https://doi.org/10.25826/Data20251217-134202-0) · [Rechenweg und Codes](Jod.md) | Identische Menge Würzsalz, optional angereicherter Haferdrink auf beiden Seiten. Restliche Woche unverändert. Unbekannte Beiträge bleiben offen, die Salzdifferenz wird direkt berechnet. Fisch separat. T-JOD · T-BLS |
| J05 | [DGE, FAQ Jod, Obergrenze und Algen](https://www.dge.de/gesunde-ernaehrung/faq/jod/) | 600 µg täglich für die langfristige Gesamtzufuhr bei Erwachsenen. Kein Ziel und keine Einzeldosis. Stark schwankende Gehalte bei Algen. T-JOD · T-SKALA · T-WISSEN |

## Schwangerschaft, Stillzeit und Zink in 0.9.4

Gezielter Quellenabgleich vom 23.12.2026. [Jod in Schwangerschaft und Stillzeit](Jod.md) ist eine allgemeine Information. Die Referenzen im [Zinkbeispiel](Zink.md) gelten für gesunde Erwachsene außerhalb dieser Phasen. Beide Ergänzungen bleiben zur fachlichen Durchsicht.

| ID | Fundstelle | Zuordnung und Prüfung |
|---|---|---|
| J06 | [DGE/ÖGE, Tabelle Jod 2025, Fußnote b](https://www.dge.de/wissenschaft/referenzwerte/jod/) | Schwangerschaft, 220 µg täglich insgesamt, davon 100–150 µg als Präparat zu einer ausgewogenen Ernährung mit Jodsalz. Ärztliche Rücksprache, besonders bei Schilddrüsenerkrankungen. T-JODPLUS |
| J07 | [DGE/ÖGE, Tabelle Jod 2025, Fußnote c](https://www.dge.de/wissenschaft/referenzwerte/jod/) | Stillzeit, 230 µg täglich insgesamt, davon 100 µg als Präparat. Zum abweichenden älteren Wert siehe [Einordnung](Jod.md). Keine Dosis aus dem Protokoll. T-JODPLUS |
| J08 | [EFSA, DRV for iodine 2014, Abstract](https://www.efsa.europa.eu/en/efsajournal/pub/3660) | AI 200 µg täglich insgesamt in beiden Phasen. Bei Stillenden berücksichtigt die EFSA Reserven bei guter Versorgung vor der Schwangerschaft. T-JODPLUS |
| J09 | [BfR, Jodversorgung, Schilddrüse und Jodsalz](https://www.bfr.bund.de/fragen-und-antworten/thema/jodversorgung-in-deutschland-wieder-ruecklaeufig-tipps-fuer-eine-gute-jodversorgung/) · [ATA 2026, Tabelle 3](https://journals.sagepub.com/doi/pdf/10.1177/10507256261445624#page=11) | Hohe zusätzliche Zufuhr und eigenständige Einnahme vermeiden. Übliche Lebensmittel mit Jodsalz bei Hashimoto und Basedow zulässig. Ärztlich abgestimmte Ausnahme in der Schwangerschaft unter Thyreostatika bei Basedow oder Levothyroxin bei Unterfunktion, bedingte Empfehlung bei geringer Evidenzsicherheit. T-JODPLUS |
| J10 | [BfR, Jod 2025, Tabelle 1](https://www.bfr.bund.de/veroeffentlichung/aktualisierung-2025-hoechstmengenvorschlaege-fuer-jod-in-lebensmitteln-inklusive-nahrungsergaenzungsmitteln/) | Höchstmengenvorschlag je Tagesportion eines Nahrungsergänzungsmittels 100 µg ab 15 Jahren, für Schwangere und Stillende 150 µg. Keine Einnahmeempfehlung, getrennt von J06 und J07. T-JODPLUS |
| Z01 | [DGE/ÖGE, Tabelle Zink 2019, Fußnoten a–d](https://www.dge.de/wissenschaft/referenzwerte/zink/) | Für etwa 330, 660 oder 990 mg Phytat pro Tag beträgt die empfohlene Zinkzufuhr für Frauen 7, 8 oder 10 mg pro Tag und für Männer 11, 14 oder 16 mg. Ohne Auswahl keinen Zielmarker. T-ZINK · T-PLAN |
| Z02 | [EFSA, DRV Summary Report, S. 42, Tabellen 5 und 7](https://www.efsa.europa.eu/sites/default/files/2017_09_DRVs_summary_report.pdf#page=45) | PRI für 300, 600, 900 und 1.200 mg Phytat täglich, Frauen 7,5 / 9,3 / 11 / 12,7 mg Zink, Männer 9,4 / 11,7 / 14 / 16,3 mg. Die ersten drei Stufen stehen neben der jeweiligen DGE/ÖGE-Stufe. T-ZINK |
| Z03 | [DGE, FAQ Zink, Fragen 5–8](https://www.dge.de/gesunde-ernaehrung/faq/ausgewaehlte-fragen-und-antworten-zu-zink/) | Phytat und Verfügbarkeit, Einfluss von Keimen, Einweichen und Gärung. Keine automatische Ableitung aus dem Speiseplan. T-ZINK |
| Z04 | [BLS 4.0, MRI, Zink ZN](https://doi.org/10.25826/Data20251217-134202-0) · [Rechenweg](Zink.md) | Tagesmittel aus sieben Tagen. B311000 und B111000 je 100 g getrennt gegenübergestellt. Keine Berechnung der resorbierten Menge. T-ZINK · T-BLS |
| Z05 | [BfR, Zink, S. 1 und Tabelle 2](https://www.bfr.bund.de/cm/343/hoechstmengenvorschlaege-fuer-zink-in-lebensmitteln-inklusive-nahrungsergaenzungsmitteln.pdf#page=1) · [DGE, FAQ Zink](https://www.dge.de/gesunde-ernaehrung/faq/ausgewaehlte-fragen-und-antworten-zu-zink/) | Obergrenze 25 mg täglich für die langfristige Gesamtzufuhr Erwachsener, siehe L06. Hohe Mengen können die Kupferaufnahme hemmen. Keine Ableitung einer Präparatdosis. T-ZINK · T-SKALA |
| Z06 | [IOM, Mineralstoffe, Tabelle 3](https://www.canada.ca/en/health-canada/services/food-nutrition/healthy-eating/dietary-reference-intakes/tables/reference-values-elements.html) · [NIH, Tabelle 1](https://ods.od.nih.gov/factsheets/Zinc-HealthProfessional/) | RDA Zink für Erwachsene 8 bzw. 11 mg/Tag ohne Phytatstaffel. Der Schalter im Beispiel verändert keine Profilregel. T-ZINK |

## Selen, Protein und US-Empfehlungen

Abgleich am 23.12.2026. Gesunde Erwachsene außerhalb von Schwangerschaft und Stillzeit, sofern kein anderer Kontext genannt ist. [Selen](Selen.md) · [Sport, klinische Orientierung und USA](Protein-und-Sport.md)

| ID | Fundstelle | Zuordnung und Prüfung |
|---|---|---|
| H01 | [DGE/ÖGE, Selen](https://www.dge.de/wissenschaft/referenzwerte/selen/) · [EFSA, S. 40–41](https://www.efsa.europa.eu/sites/default/files/2017_09_DRVs_summary_report.pdf#page=41) | Frauen und Männer 60 bzw. 70 µg/Tag als Schätzwert, EFSA 70 µg/Tag für beide als angemessene Zufuhr. T-SELEN |
| H02 | [IOM, Tabelle 3](https://www.canada.ca/en/health-canada/services/food-nutrition/healthy-eating/dietary-reference-intakes/tables/reference-values-elements.html) · [NIH, Tabelle 1](https://ods.od.nih.gov/factsheets/Selenium-HealthProfessional/) | RDA Selen 55 µg/Tag. Eigener Schalter für die dritte Perspektive. T-SELEN |
| H03 | [EFSA, Tabelle 1](https://www.efsa.europa.eu/sites/default/files/2024-05/ul-summary-report.pdf#page=2) · [DGE, FAQ Selen](https://www.dge.de/gesunde-ernaehrung/faq/selen/) | Obergrenze 255 µg täglich aus allen Quellen. Fehlende BLS-Werte bleiben offen, Gehalte von Paranüssen schwanken. T-SELEN |
| P14 | [DGE, Energie, Fragen 6, 7 und 9](https://www.dge.de/gesunde-ernaehrung/faq/energiezufuhr/) | Gesamtaktivität einschließlich Sport oder Alltag plus zusätzliche Wochenenergie geteilt durch sieben. Keine Doppelzählung. T-SPORT |
| P15 | [DGE, Sport, Positionspapier](https://www.dge.de/fileadmin/dok/wissenschaft/positionen/EU07_2020_M406_M413_1.pdf) | Über fünf Trainingsstunden wöchentlich 1,2–2,0 g/kg täglich, gesunde Erwachsene mit geeignetem Bezugsgewicht. Ab 65 nur als Kontext, keine persönliche Sportspanne. T-SPORT |
| P16 | [Bariatrische Nachsorge 2026](https://link.springer.com/article/10.1186/s12986-026-01115-2) · [ERAS 2021](https://link.springer.com/article/10.1007/s00268-021-06394-9) | Schlauchmagen und Roux-en-Y, mindestens 60 g und 1,2–1,5 g/kg Idealgewicht täglich laut Übersicht. Reiner Informationstext. T-SPORT |
| P17 | [EASO/ESPEN 2026](https://www.espen.org/images/files/ESPEN-Fact-Sheets/ESPEN-Fact-Sheet-Nutritional-risk-OMM.pdf) | Gewichtsabnahme mit Adipositasmedikation, mindestens 60 g täglich und 1,0–1,5 g/kg angepasstes Gewicht. Nur Kontext. T-SPORT |
| P18 | [US-Leitlinie 2025–2030, S. 3–6](https://cdn.realfood.gov/DGA_508.pdf) | Protein 1,2–1,6 g/kg für die Planung. Natrium, gesättigte Fettsäuren und zugesetzter Zucker mit eigener Bezugsgröße. T-SPORT |
| L12 | [Fragen und Antworten](../wissen.js) · [Navigation](../navigation.js) | Alterswechsel, Marker, integrierte Aminosäuren, manuelle Lebensmittelbeiträge und App-Einstieg. T-BEDIENUNG |

## Atlas-Modell, Evidenz und Orientierung

| ID | Fundstelle | Zuordnung und Prüfung |
|---|---|---|
| P19 | [WHO, Erwachsene](https://www.who.int/news-room/fact-sheets/detail/obesity-and-overweight) · [Omni, Formel und Anwendungsgrenzen](https://www.omnicalculator.com/health/adjusted-weight) · [Robinson 1983](https://pubmed.ncbi.nlm.nih.gov/6869387/) | Atlas-Modell ab BMI 30. Bezugsgewicht nach Robinson plus 40 % des Mehrgewichts. Berechnungsbeispiel, keine klinisch validierte Proteindosis. T-MODELL |
| P20 | P-D, P-E, P17 · [DGE FAQ 7](https://www.dge.de/gesunde-ernaehrung/faq/ausgewaehlte-fragen-und-antworten-zu-protein-und-unentbehrlichen-aminosaeuren/) · [Krenitsky 2005](https://aspenjournals.onlinelibrary.wiley.com/doi/10.1177/0115426505020004468) · [Einordnung](Protein-bei-Adipositas.md) | Bestehende Faktoren auf das korrigierte Gewicht übertragen. Alterswechsel, Ausschlüsse, Export und Vorschau. Krenitsky betrifft die Energie in der Klinik. T-MODELL |
| W06 | [Evidenztabelle](../evidenz-tabelle.js) · [Wissen](Wissen.md) · [Fachprüfung](Fachpruefung-036.md) | 225 Zuordnungen, 118 bewertet, 76 offen, 31 entfallen. Risiko und Schwelle getrennt. T-EVIDENZ |
| L13 | [Kontakt](../frage.js) · [Themenverzeichnis](../wegweiser.js) · [Analyse](../vorlage.html) | Nur eingegebener Fragetext im E-Mail-Entwurf. Getrennte Ziele für Analyse, Vergleich und Wissen. Position der Legende. T-KONTAKT |

## Calcium, Magnesium und Orientierung in 0.12.0

| ID | Fundstelle | Zuordnung und Prüfung |
|---|---|---|
| M01 | [DGE/ÖGE Calcium](https://www.dge.de/wissenschaft/referenzwerte/calcium/) · [EFSA S. 25, Tabellen 5 und 7](https://www.efsa.europa.eu/sites/default/files/2017_09_DRVs_summary_report.pdf#page=25) | Gesunde Erwachsene ab 19 Jahren. 1.000 mg täglich, EFSA ab 25 Jahren 950 mg. T-MINERAL |
| M02 | [DGE/ÖGE Magnesium](https://www.dge.de/wissenschaft/referenzwerte/magnesium/) · [EFSA S. 34, Tabellen 5 und 7](https://www.efsa.europa.eu/sites/default/files/2017_09_DRVs_summary_report.pdf#page=34) · [IOM, Tabellen 1 und 2](https://www.canada.ca/en/health-canada/services/food-nutrition/healthy-eating/dietary-reference-intakes/tables/reference-values-elements.html) | Frauen 300, Männer 350 mg täglich als Schätzwerte. RDA separat im Beispiel mit 40 Jahren. T-MINERAL |
| M03 | [BLS 4.0](https://doi.org/10.25826/Data20251217) · [IQWiG](https://www.gesundheitsinformation.de/kalzium-rechner.html) · [Lehrfälle](Calcium-und-Magnesium.md) | Tagesmittel, Getränketausch und Mandeln. Unbekannte Beiträge bleiben offen. T-MINERAL |
| M04 | [EFSA Tabelle 1, Fußnote g](https://www.efsa.europa.eu/sites/default/files/2024-05/ul-summary-report.pdf#page=2) · [BfR und klinische Belege](Calcium-und-Magnesium.md) | Obergrenzen in mg täglich. Calcium 2.500 insgesamt, Magnesium 250 für bestimmte Quellen. Keine Berechnung klinischer Zielmengen. T-MINERAL |
| L14 | P18 · [US-Leitlinie](https://cdn.realfood.gov/DGA_508.pdf#page=3) · [RDA](https://www.canada.ca/en/health-canada/services/food-nutrition/healthy-eating/dietary-reference-intakes/tables/reference-values-macronutrients.html) | 1,2–1,6 und 0,8 g/kg täglich mit unterschiedlichem Zweck. Alle sechs Referenzwerke sichtbar, gleiche Analysewerte in beiden Ansichten. T-ANSICHT |
| W07 | [Aminosäuren](../aminosaeuren.js) · [Wissensbereich](Wissen.md) · [Aminosäuren und Diabetes](Podcast-Einordnung.md) | Neun Mengenvergleiche und fünf Bewertungen mit eigenem Geltungsbereich. Ergänzende Frage zu Blutwert, Zufuhr und Präparaten, getrennt von den fünf Bewertungen. Portionsvergleich von Linsen und Joghurt. T-FAQ |
| L15 | [Installationshilfe](../pwa/hilfe.js) · [Offlinebetrieb](PWA.md) | Einmaliger Hinweis, gerätespezifische Anleitung, blockierter Speicher. T-INSTALL |

## Kalium, Phosphor und Datenbasis in 0.13.0

| ID | Quelle | Anwendung und Test |
|---|---|---|
| M05 | [DGE/ÖGE Kalium](https://www.dge.de/wissenschaft/referenzwerte/kalium/) · [EFSA S. 39](https://www.efsa.europa.eu/sites/default/files/2017_09_DRVs_summary_report.pdf#page=39) · [NASEM 2019](https://www.nationalacademies.org/read/25353/chapter/2) | Modellwoche, Apfel und Banane, Kaliumpräparate, Salzersatz, Nierenfunktion. T-TAUSCH |
| M06 | [DGE/ÖGE Phosphor](https://www.dge.de/wissenschaft/referenzwerte/phosphor/) · [EFSA](https://www.efsa.europa.eu/en/efsajournal/pub/4185) · [IOM 1997](https://www.nationalacademies.org/read/5776/chapter/7) · [Sicherheit](https://doi.org/10.2903/j.efsa.2019.5674) | Gouda und Schmelzkäsezubereitung. ADI separat. Keine individuelle Obergrenze. T-TAUSCH |
| M07 | [BLS 4.0](https://doi.org/10.25826/Data20251217-134202-0) · [NAM 2015](https://nam.edu/wp-content/uploads/2016/06/NAM-Annual-Report-2015.pdf#page=7) · [Datenbasis](../markenprofil.js) | Quellen und Seitenziele, IOM und NASEM, klinischer Hinweis und Rückmeldung. T-HERKUNFT |

## Lebensmittel bei Nierenkrankheit sowie Natrium und Wasser in 0.15.0

| ID | Quelle | Anwendung und Test |
|---|---|---|
| M08 | [BLS 4.0](https://doi.org/10.25826/Data20251217-134202-0) · [DGE-Portionen](https://www.dge.de/gesunde-ernaehrung/gut-essen-und-trinken/dge-ernaehrungskreis/) | Kalium und Phosphor in mg, Portionswahl, Sortierung, fehlende Werte und belegte Null. T-PORTION |
| M09 | [KDIGO, Praxispunkte 3.11.5.1–2](https://kdigo.org/wp-content/uploads/2024/03/KDIGO-2024-CKD-Guideline.pdf#page=46) · [KDIGO 4.1.8](https://kdigo.org/wp-content/uploads/2026/04/KDIGO-2017-CKD-MBD-Guideline.pdf#page=17) · [DGfN](https://www.dgfn.eu/haemodialyse.html) | Nahrungsquellen, individuelle Entscheidungen, Trennung von Zufuhr und Aufnahme. T-PORTION |
| M10 | [DGE Natrium](https://www.dge.de/wissenschaft/referenzwerte/natrium/) · [EFSA](https://doi.org/10.2903/j.efsa.2019.5778) · [WHO](https://www.who.int/news-room/fact-sheets/detail/sodium-reduction) · [EU Anhang I Nr. 11](https://eur-lex.europa.eu/eli/reg/2011/1169/oj?locale=de) | Salzäquivalent und Prävention, [KDIGO 3.3.2.1](https://kdigo.org/wp-content/uploads/2017/02/KDIGO-2024-CKD-Guideline-Executive-Summary.pdf#page=10). T-FLUID |
| M11 | [DGE Wasser](https://www.dge.de/wissenschaft/referenzwerte/wasser/) · [EFSA Abschnitt 3.5](https://www.efsa.europa.eu/sites/default/files/2017_09_DRVs_summary_report.pdf#page=20) | Vier Altersgruppen ohne Oxidationswasser, Getränke und Speisen. T-FLUID |
| M12 | [Materia](../marken/README.md) | Eingebettete Grafiken, Navigation und Orientierung. T-EINSTIEG |

## Neue Lehrfälle und Präzisierungen in 0.15.0

| ID | Quelle | Anwendung und Test |
|---|---|---|
| M13 | [DGE Wasser](https://www.dge.de/wissenschaft/referenzwerte/wasser/) · [IQWiG](https://www.gesundheitsinformation.de/fluessigkeitsmangel-dehydration.html) · [Natrium und Wasser](Natrium-und-Wasser.md) | Durst, Flüssigkeitsbilanz, höheres Alter, Herz und Nieren. T-EINSTIEG |
| V01 | [DGE Vitamin C, Fußnote b](https://www.dge.de/wissenschaft/referenzwerte/vitamin-c/) · [EFSA](https://doi.org/10.2903/j.efsa.2013.3418) | 95 und 110 mg pro Tag. Nur im Lehrfall für Rauchende 135 und 155 mg nach DGE/ÖGE. T-CB |
| V02 | [DGE Thiamin](https://www.dge.de/wissenschaft/referenzwerte/thiamin/) · [EFSA](https://doi.org/10.2903/j.efsa.2016.4653) | Altersgruppen und 0,1 mg pro MJ Energiebedarf. T-CB |

## Neue Lehrfälle in 0.16.0

| ID | Quelle | Anwendung und Test |
|---|---|---|
| V03 | [DGE Vitamin B6](https://www.dge.de/wissenschaft/referenzwerte/vitamin-b6/) · [EFSA](https://www.efsa.europa.eu/en/press/news/160624) · [Obergrenze](https://doi.org/10.2903/j.efsa.2023.8006) | VITB6 in µg je 100 g, Tagesreferenzen in mg und Obergrenze für Erwachsene aus allen Quellen. T-BVIT |
| V04 | [DGE Niacin](https://www.dge.de/wissenschaft/referenzwerte/niacin/) · [EFSA](https://doi.org/10.2903/j.efsa.2014.3759) · [SCF](https://food.ec.europa.eu/system/files/2020-12/sci-com_scf_out80j_en.pdf) | NIAEQ, Altersgruppen, 1,6 mg NE je MJ Energiebedarf und getrennte Sicherheitsbetrachtung der Formen. T-BVIT |

## Neue Lehrfälle und Kurztexte in 0.17.0

| ID | Quelle | Anwendung und Test |
|---|---|---|
| V05 | [DGE Pantothensäure](https://www.dge.de/wissenschaft/referenzwerte/pantothensaeure/) · [EFSA](https://doi.org/10.2903/j.efsa.2014.3581) | Schätzwert für Erwachsene, 5 mg täglich. BLS PANTAC. T-PANTO |
| V06 | [DGE Biotin](https://www.dge.de/wissenschaft/referenzwerte/biotin/) · [EFSA](https://doi.org/10.2903/j.efsa.2014.3580) · [ATA](https://www.thyroid.org/patient-thyroid-information/ct-for-patients/january-2022/vol-15-issue-1-p-7-8/) | Schätzwert für Erwachsene, 40 µg täglich. BLS BIOT. Hinweise zur möglichen Messstörung, keine automatische Pausenregel. T-PANTO |
| M14 | [Kurztexte und Nachweise](Vitamin-B5-und-Biotin.md) · [DGE Ballaststoffe](https://www.dge.de/fileadmin/dok/gesunde-ernaehrung/faq/DGE-FAQ-Ballaststoffe-2021.pdf) · [NICE](https://www.nice.org.uk/guidance/ng246/chapter/Identifying-and-assessing-overweight-obesity-and-central-adiposity) | Analyse, lösliche und unlösliche Fasern, Eingabefelder und BMI-Hilfe. T-KURZ |

## Vitamin A und Vitamin E in 0.18.0

| ID | Quelle | Anwendung und Test |
|---|---|---|
| V07 | [DGE Vitamin A](https://www.dge.de/wissenschaft/referenzwerte/vitamin-a/) · [EFSA](https://doi.org/10.2903/j.efsa.2015.4028) · [Obergrenze](https://doi.org/10.2903/j.efsa.2024.8814) | VITAA und VITA getrennt. RETOL separat, keine Summierung oder Bewertung der Gesamtäquivalente gegen die Retinolgrenze. T-AE |
| V08 | [DGE Vitamin E](https://www.dge.de/wissenschaft/referenzwerte/vitamin-e/) · [EFSA](https://doi.org/10.2903/j.efsa.2015.4149) · [Obergrenze](https://doi.org/10.2903/j.efsa.2024.8953) | VITE, natürliches α-Tocopherol. Schätzwerte und Einschränkungen bei Blutungsrisiko. T-AE |

## Vitamin K, Cholin und lokales Protokoll in 0.19.0

| ID | Quelle | Anwendung und Test |
|---|---|---|
| V09 | [DGE/ÖGE](https://www.dge.de/wissenschaft/referenzwerte/vitamin-k/) · [EFSA 2017](https://doi.org/10.2903/j.efsa.2017.4780) · [NIH](https://ods.od.nih.gov/factsheets/VitaminK-Consumer/) | VITK und VITK1 getrennt, Alterswechsel 51 und Hinweis auf Vitamin-K-Antagonisten. T-KCH |
| V10 | [EFSA 2016](https://doi.org/10.2903/j.efsa.2016.4484) · [NIH Tabelle 2](https://ods.od.nih.gov/factsheets/Choline-HealthProfessional/) | Für Erwachsene 400 mg pro Tag. Portionen nur im Lehrbeispiel, keine Ergänzung der BLS-Daten. T-KCH |
| L16 | [Protokolldatei](../protokoll.js) | Version, Herkunft, Produktdaten, Einheiten, Profil, Berechnungsgrenzen, ungültige Dateien. T-DATEI |
| L17 | [Begriffe und BLS-Einheiten](../begriffe.js) | Definitionen in jeder Ansicht und in Dialogen. T-KUERZEL |
| L18 | [Quellenprüfung und Umfang](Quellenpruefung-019.md) | Modell, Risikogruppen, klinische Sperren nach Dateiaustausch, Originalgrade. T-PRUEFUNG · T-KLIN |

## Kupfer und Mangan in 0.20.0

| ID | Quelle | Anwendung und Test |
|---|---|---|
| M15 | [DGE/ÖGE](https://www.dge.de/wissenschaft/referenzwerte/kupfer-mangan-chrom-molybdaen/) · [EFSA S. 28](https://www.efsa.europa.eu/sites/default/files/2017_09_DRVs_summary_report.pdf#page=28) · [EFSA 2023](https://www.efsa.europa.eu/en/news/total-copper-intakes-below-new-safe-level) | Kupfer, CU von µg auf mg, Schätzbereich und Referenzgruppe. T-SPUREN |
| M16 | [DGE/ÖGE](https://www.dge.de/wissenschaft/referenzwerte/kupfer-mangan-chrom-molybdaen/) · [EFSA S. 36](https://www.efsa.europa.eu/sites/default/files/2017_09_DRVs_summary_report.pdf#page=36) · [EFSA 2023](https://www.efsa.europa.eu/en/plain-language-summary/scientific-opinion-tolerable-upper-intake-level-manganese) | Mangan, MN von µg auf mg, sichere Aufnahme, Null und fehlender Gehalt. T-SPUREN |
| L19 | [Typ 1](https://doi.org/10.1007/s11428-026-01471-w) · [Typ 2](https://doi.org/10.1007/s11428-026-01472-9) | DDG, Nachdrucke der Ausgaben von 2025 im Frühjahr 2026 getrennt von der Dezember-Aktualisierung. T-SPUREN · T-DDG |

## Chlorid, Molybdän und Chrom in 0.21.0

| ID | Quelle | Anwendung und Test |
|---|---|---|
| M17 | [DGE/ÖGE](https://www.dge.de/wissenschaft/referenzwerte/chlorid/) · [DGE FAQ](https://www.dge.de/gesunde-ernaehrung/faq/chlorid/) · [EFSA 2019](https://doi.org/10.2903/j.efsa.2019.5779) | CLD und NA in mg für dieselbe Portion und auf derselben Skala. T-ELEMENTE |
| M18 | [DGE/ÖGE](https://www.dge.de/wissenschaft/referenzwerte/kupfer-mangan-chrom-molybdaen/) · [EFSA S. 36–37](https://www.efsa.europa.eu/sites/default/files/2017_09_DRVs_summary_report.pdf#page=36) · [Obergrenze S. 11](https://ec.europa.eu/food/fs/sc/scf/out80h_en.pdf#page=11) | MO in µg. Berechnete Null und fehlender Eintrag getrennt. Obergrenze für die langfristige Gesamtzufuhr. T-ELEMENTE |
| M19 | [DGE/ÖGE](https://www.dge.de/wissenschaft/referenzwerte/kupfer-mangan-chrom-molybdaen/) · [EFSA S. 26–27](https://www.efsa.europa.eu/sites/default/files/2017_09_DRVs_summary_report.pdf#page=26) · [NIH](https://ods.od.nih.gov/factsheets/chromium/HealthProfessional/) · [ADA 2027](https://doi.org/10.2337/dc27-S005) | CR in µg. Nur der deutsche und österreichische Schätzbereich im Lehrfall. Kein europäischer Ersatzwert und keine Supplementdosis. T-ELEMENTE |

## Kohlenhydrate und Fett in 0.22.0

| ID | Quelle | Anwendung und Test |
|---|---|---|
| M20 | [DGE/ÖGE · Kohlenhydrate](https://www.dge.de/wissenschaft/referenzwerte/kohlenhydrate/) und [Fett, Fußnote a](https://www.dge.de/wissenschaft/referenzwerte/fett-essenzielle-fettsaeuren/) · [EFSA, S. 13 und 15](https://www.efsa.europa.eu/sites/default/files/2017_09_DRVs_summary_report.pdf#page=13) | Gesunde Erwachsene, im Beispiel geringe bis mittlere Aktivität. Mehr als 50 bzw. 30 Energieprozent, europäische Bereiche 45–60 bzw. 20–35. T-MAKRO |
| M21 | [DGE · Energie pro Gramm](https://www.dge.de/gesunde-ernaehrung/faq/energiezufuhr/) · [Bundeslebensmittelschlüssel 4.0](https://blsdb.de/download) | 4 und 9 kcal je Gramm. Tagesanteile und Tausch mit konstanter Energie. Für Portionen den Energiegehalt des Lebensmittels direkt nutzen. T-MAKRO |
| M22 | [WHO · Lebensmittelqualität und Austausch](https://www.who.int/news/item/17-07-2023-who-updates-guidelines-on-fats-and-carbohydrates) · [WHO · freie Zucker](https://www.who.int/news-room/fact-sheets/detail/healthy-diet) | Unterschied zwischen Gesamtzucker und freien Zuckern. Gesättigte und ungesättigte Fettsäuren getrennt vergleichen. T-MAKRO |

## Zucker und Fettsäuren in 0.23.0

| ID | Quelle | Anwendung und Test |
|---|---|---|
| M23 | [DGE, DAG und DDG](https://www.dge.de/wissenschaft/stellungnahmen-und-positionspapiere/stellungnahmen/quantitative-empfehlung-zur-zuckerzufuhr-in-deutschland/) · [WHO 2015](https://www.who.int/news/item/04-03-2015-who-calls-on-countries-to-reduce-sugars-intake-among-adults-and-children) · [EFSA 2022](https://www.efsa.europa.eu/en/news/added-and-free-sugars-should-be-low-possible) | Freie Zucker unter 10 Energieprozent täglich. Unter 5 Energieprozent als bedingte Empfehlung. Gesamtzucker aus dem BLS, Aufteilung nur anhand bekannter Zutaten. T-ZUCKER |
| M24 | [US-Leitlinie 2025–2030, S. 5](https://www.realfood.gov/documents/DGA.pdf#page=5) | Höchstens 10 g zugesetzter Zucker je Mahlzeit. Tagesanteil freier Zucker und Menge je Mahlzeit getrennt. T-ZUCKER |
| M25 | [DGE/ÖGE, Fußnote ag](https://www.dge.de/wissenschaft/referenzwerte-tool/filter/684/635) · [WHO](https://www.who.int/news-room/fact-sheets/detail/healthy-diet) · [US-Leitlinie, S. 4](https://www.realfood.gov/documents/DGA.pdf#page=4) · [EFSA, Tabelle 2](https://www.efsa.europa.eu/sites/default/files/2017_09_DRVs_summary_report.pdf#page=23) | Gesättigte Fettsäuren höchstens 10 Energieprozent. Transfettsäuren unter 1 bei DGE/ÖGE, höchstens 1 bei WHO. EFSA qualitativ. T-FETTSAEUREN |
| M26 | [DGE · Kennzeichnung und Vorkommen](https://www.dge.de/wissenschaft/fachinformationen/trans-fettsaeuren-und-die-gesundheit/) · [BLS 4.0](https://blsdb.de/download) · [Samenöle und Herzgesundheit](Podcast-Einordnung.md) | Gleiche Energie, getrennte Fettsäuregruppen. Keine Summenbildung für Transfette. Sonnenblumenöl als vierte Alternative zu Butter, Kerne und Öl je 10 g. T-FETTSAEUREN |

## Kohlenhydrate und Diabetes in 0.24.0

| ID | Quelle | Anwendung und Test |
|---|---|---|
| M27 | [Gesundheitsportal Österreich](https://www.gesundheit.gv.at/leben/ernaehrung/info/kohlenhydrate.html) · [DGE](https://www.dge.de/wissenschaft/stellungnahmen-und-positionspapiere/stellungnahmen/glykaemischer-index-und-glykaemische-last/) | Zucker und Stärke, Verarbeitung, glykämische Last je Portion, keine individuelle Glukoseprognose. T-KHDIABETES |
| M28 | [DDG 2025, S261 und S265](https://doi.org/10.1055/a-2592-8207) · [ADA 2027, 5.14, 5.20 und 5.23](https://doi.org/10.2337/dc27-S005) | Erwachsene mit Typ-2-Diabetes. Unterschiedliche Bezugsgrößen für Ballaststoffe. T-KHDIABETES |
| M29 | [Deutsche Langfassung 2026, 8-5 bis 8-7, 8-12 bis 8-14, Tabelle 15](https://register.awmf.org/assets/guidelines/057-008l_S3_Gestationsdiabetes-mellitus-GDM-Diagnostik-Therapie-Nachsorge_2026-12.pdf#page=86) · [ADA 2027, 15.8 und Tabelle 15.2](https://doi.org/10.2337/dc27-S015) | [Abgenommen](Quellen-und-Zielkonflikte-028.md). 175 g im Expertenkonsens, getrennte Nüchternziele, Selbstmessung, beide Einheiten, alternative Zeitpunkte. Keine Diagnose- oder Rechenregel. T-KHDIABETES |

## Omega-3 in 0.25.0

| ID | Quelle | Anwendung und Test |
|---|---|---|
| M30 | [DGE/ÖGE · Fettsäuren](https://www.dge.de/wissenschaft/referenzwerte-tool/filter/684/635) · [EFSA · Tabelle 2](https://www.efsa.europa.eu/sites/default/files/2017_09_DRVs_summary_report.pdf#page=23) | Gesunde Erwachsene. ALA 0,5 Energieprozent, EPA und DHA zusammen 250 mg täglich. Zwei getrennte Bezugsgrößen. T-OMEGA |
| M31 | [BLS 4.0](https://blsdb.de/download) · [Fisch](https://www.dge.de/gesunde-ernaehrung/gut-essen-und-trinken/dge-empfehlungen/fisch/) · [DGE zu Mikroalgenöl](https://www.dge.de/presse/meldungen/2025/faq-vegane-ernaehrung/) | Drei pflanzliche Tagesportionen und drei Fischarten in je einer oder zwei Wochenportionen. Fehlende Werte bleiben offen. T-OMEGA |
| M32 | [Packungsbeispiel](https://ods.od.nih.gov/factsheets/omega3fattyacids-healthprofessional/) · [Studien und Sicherheitsbelege](Omega-3.md) | Ölmenge und Wirkstoffgehalt unterscheiden. Primärprävention, ärztliche Behandlung bei hohem Risiko und Vorhofflimmern getrennt. T-OMEGA |

## Ernährung im Alltag und persönliche Einordnung in 0.26.0

| ID | Quelle | Anwendung und Test |
|---|---|---|
| M33 | [Omega-3](Omega-3.md) · [DGE/ÖGE](https://www.dge.de/wissenschaft/referenzwerte-tool/filter/684/635) | Persönliche Orientierung für gesunde Erwachsene an 250 mg EPA und DHA zusammen im Tagesmittel. Gleiche Position wie beide Fachmarker. Keine Addition, keine Dosisregel. T-OMEGA |
| M34 | [Bundeslebensmittelschlüssel](https://blsdb.de/download) · [Nährstoffdichte](https://pubmed.ncbi.nlm.nih.gov/16210699/) | 38 Portionen aus Materia, sieben Einordnungen mit anderer Bezugsgröße oder Datenlage. Mengen für 100 kcal vor der Rundung vergleichen. T-ALLTAG |
| M35 | [DGE](https://www.dge.de/gesunde-ernaehrung/gut-essen-und-trinken/dge-empfehlungen/) · [Fachquellen](Alltagswissen.md) | Lebensmittelwahl, Aufnahme und Sicherheitsfragen werden erklärt. Geprüfte Phasenwerte siehe M36. T-ALLTAG, T-OMEGA |
| M36 | [Schwangerschaft und Stillzeit](Lebensphasen.md) · [DGE/ÖGE](https://www.dge.de/wissenschaft/referenzwerte/) · [EFSA](https://www.efsa.europa.eu/sites/default/files/2017_09_DRVs_summary_report.pdf) | Geprüfte Gruppenwerte ab 19 Jahren. Drittel, Stillumfang, Phytat, DHA und Koffein getrennt prüfen. Medizinische Kombinationen sperren, Protokolle und Export testen. T-PHASEN |
| M37 | [Mangelernährung](https://pubmed.ncbi.nlm.nih.gov/40222089/) · [Ernährungsaufbau](https://www.ncbi.nlm.nih.gov/sites/books/NBK553310/?report=reader) | Warnzeichen und Refeeding-Risiko getrennt einordnen. [Anreicherung bei wenig Appetit](https://cios.icb.nhs.uk/health/nutrition/small-appetite/). Kein Diagnose- oder Aufbauplan. T-AUFNAHME |
| M38 | [Europäischer Konsens zur Nährstoffaufnahme](https://pmc.ncbi.nlm.nih.gov/articles/PMC12188380/) | Gestörte Verdauung und verminderte Aufnahme erklären. Kein pauschaler Abschlag von der Zufuhr. T-AUFNAHME |
| M39 | [Nachsorge](https://bomss.org/wp-content/uploads/2023/03/BOMSS-post-bariatric-surgery-nutritional-guidance-for-GPs-final-24.1.23.pdf) · [Magenentfernung](https://www.krebsinformationsdienst.de/magenkrebs/gewicht-und-ernaehrung) | Nachsorge, Vitamin B1 und B12, Warnzeichen nach Operationen. Die Schutzregel gilt auch für Vorschau und Export. T-AUFNAHME |
| M40 | [Kriterien für Mangelernährung](https://www.espen.org/images/files/ESPEN-Fact-Sheets/ESPEN-Fact-Sheet-GLIM.pdf) · [Kostaufbau, Abschnitt 1.4](https://www.ncbi.nlm.nih.gov/sites/books/NBK553310/?report=reader) | Freiwillige Profilangabe bei ungewolltem Gewichtsverlust oder länger sehr geringer Zufuhr. Aussetzen der Ziele ist eine Schutzfunktion des Atlas. Kein Diagnosekriterium. T-SCHUTZ |
| M41 | [Zielkonflikte](Quellen-und-Zielkonflikte-028.md) | Zwei fiktive Grenzen, keine neue medizinische Regel. T-KONFLIKT |
| M42 | [Protokoll](Protokoll.md) | Tage mit Einträgen, Teilmengen, manuelle Werte und Vergleich zweier Mindestmengen. T-LUECKEN |
| M43 | [Wochendurchschnitt](Protokoll.md) | Auswahl, Einträge, Erhaltung ausgelassener Tage, Speichern, Vorschau und Export. T-MITTEL |
| M44 | [Zielvergleich](Persoenliche-Ziele.md) · [DGE](https://www.dge.de/fileadmin/dok/wissenschaft/positionen/EU07_2020_M406_M413_1.pdf) · [Morton et al.](https://doi.org/10.1136/bjsports-2017-097608) | 25.12.2026 · Bedarf decken und Muskelaufbau, gleiche Zufuhr und unveränderter Energieverbrauch. Regelmäßiges Krafttraining separat bestätigt, persönliche Orientierung ≈ 1,6 g/kg täglich aus allen Quellen, unsichere Schätzung laut Abbildung 5 bei Morton. T-ZIELE |

## Zeitvergleich und Korrekturen · 27.12.2026

| ID | Beleg | Geltungsbereich und Gegenprobe |
|---|---|---|
| H04 | [Internationale Vergleiche](Zeitvergleich.md#was-zeigen-die-anderen-länder) · [DGE/ÖGE, Kapitelstände](https://www.dge.de/fileadmin/dok/wissenschaft/referenzwerte/DGE_Referenzwerte_Erlaeuterungen_zur_3._Auflage_2025.pdf#page=2) · [Katalog und Fundstellen](Zeitvergleich.md) | [45 Themen](Fachpruefung-036.md), 39 Paare, sechs Einordnungen, Magnesium ab 2015, historische Fettsäuregruppen ohne Deckungsquote. T-ZEIT und T-ZEITPROFIL |
| H05 | [Frühere Materia-Stände](../zeitarchiv.json) · [Protokolle](Protokoll.md) | 18 Versionen mit Namen und die Fassungen 0.35.0 und 0.36.0 mit vollständigen Prüfsummen, unveränderte Eingaben, alte Dateien, Messlücken, Sicherheitssperren und Berechnungswege. T-ARCHIV |
| H06 | [Max Rubner-Institut · Errata (Korrekturen)](https://blsdb.de/bls) · [BLS 4.0 mit Berichtigungen vom August 2026](BLS-Korrekturen.md) | Gehalte, gemeldete Nullwerte, abgeleitete und unvollständige Angaben. T-ERRATA |
| H07 | [Quellenpflege](Quellenpflege.md) | Freiwilliger Hinweis mit öffentlicher Fundstelle, Fassung und lokaler Vorschau. T-MELDUNG |
| H08 | [Schätzung und eigene Einträge](Protokoll.md) | Modellanteil der erfassten Portionen und ihrer Zufuhr im Beispiel, getrennte eigene Liste, Vorschau und Wochenmittel. T-ANTEIL |
| H09 | [Zwei Mindestmengen](https://naehrstoffatlas.engert.me/#faq-ziele) | Erfundenes Beispiel für zwei vereinbare Mindestwerte, Grenzfälle und unklare Mengen. T-MINIMUM |
| H10 | [EFSA · vorgebildetes Vitamin A](https://doi.org/10.2903/j.efsa.2024.8814) · [EFSA · Folsäure und weitere Formen](https://doi.org/10.2903/j.efsa.2023.8353) | Gehalte der erfassten Formen je Tag, unbekannte Anteile, Zusätze, Simulation und Export. T-FORM |
| H11 | [Prüfstand](Pruefstand.md) | Originalgrade und Stand der Einordnung im Atlas getrennt, ausstehende Bewertung erkennbar. T-PRUEFUNG |

## Präparate und Zusätze · Atlas 0.40.0

Erwachsene, Tagesmenge in der deklarierten Form. Die Eingabe ist eine freiwillige Ergänzung des Protokolls. Sie begründet keine Einnahme. Details, Fundstellen und Prüfgrenzen stehen im [Prüfbogen](Pruefbogen-040.md).

| ID | Grundlage | Bedeutung und Prüfung |
|---|---|---|
| N01 | [Tagesprotokoll](../protokoll.js) | Tatsächliche Anzahl je Einheit, Überschneidung getrennt, keine Addition bei Unklarheit, keine Dosis aus einem Mittelwert. T-PRAEPARATE |
| N02 | [Magnesium, EFSA Tabelle 1, Fußnote g](https://www.efsa.europa.eu/sites/default/files/2024-05/ul-summary-report.pdf#page=2) · [EFSA, Trimagnesiumdicitrat](https://doi.org/10.2903/j.efsa.2016.4599) | 250 mg je Tag nur für die genannten Verbindungen in Präparaten, Wasser und Zusätzen. T-PRAEPARATE |
| N03 | [Vitamin B6, EFSA 2023](https://doi.org/10.2903/j.efsa.2023.8006) | 12 mg für die tägliche Gesamtzufuhr Erwachsener. Keine Entwarnung bei Teilsumme. T-PRAEPARATE |
| N04 | [Vitamin D, EFSA 2023](https://doi.org/10.2903/j.efsa.2023.8145) | D₂ und D₃ in µg oder Internationalen Einheiten. Keine Calcidiol-Umrechnung. T-PRAEPARATE |
| N05 | [Niacin, Wissenschaftlicher Lebensmittelausschuss, Abschnitte 4 bis 6](https://food.ec.europa.eu/system/files/2020-12/sci-com_scf_out80j_en.pdf#page=14) | Freie Nicotinsäure und Nicotinamid, keine Übertragung auf Schwangerschaft und Stillzeit, keine Umrechnung von Niacinäquivalenten in eine freie Form. T-PRAEPARATE |
| N06 | [Vitamin A, EFSA](https://doi.org/10.2903/j.efsa.2024.8814) | Gesamtangabe und vorgeformtes Vitamin A getrennt, β-Carotin aus Produkten separat. T-PRAEPARATE |
| N07 | [Folat, EFSA](https://doi.org/10.2903/j.efsa.2023.8353) | Folsäure und definierte 5-MTHF-Salze, FÄ für die Zufuhr getrennt. T-PRAEPARATE |
| N08 | [BfR, Frage zur Tagesmenge](https://www.bfr.bund.de/assets/01_Ver%C3%B6ffentlichungen/FAQ_deutsch/fragen-und-antworten-omega-3-fettsaeuren-wichtig-aber-in-ma%C3%9Fen.pdf#page=6) und [EFSA, DHA 2026](https://pubmed.ncbi.nlm.nih.gov/41542352/) | 1,5 g EPA und DHA insgesamt als Vorsichtsangabe. Getrennt 1 g DHA zusätzlich aus Quellen mit EPA zu DHA unter 0,3. T-PRAEPARATE |

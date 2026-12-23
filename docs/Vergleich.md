# Welche Referenz gilt für wen?

Stand 23. Dezember 2026 · Atlas 0.9.4 · Materia 0.8.0-local · fachliche Freigabe offen

[Vergleich öffnen](https://naehrstoffatlas.engert.me/#vergleich) · [Eisen ausprobieren](https://naehrstoffatlas.engert.me/#beispiel-eisen) · [Vitamin B12 prüfen](https://naehrstoffatlas.engert.me/#vergleich-b12)

## Umfang und Datenweg

Der [Katalog](../materia/referenzen.js) bildet 40 Vergleichszeilen ab. Protein und Natrium haben jeweils zwei Fragestellungen. Unter den 240 Feldern gibt es 229 Einträge mit Quellen, darunter qualitative Aussagen und Umrechnungen. Elf Felder sind im Vergleich offen. Für die Vollständigkeit des gesamten Referenzwerks lässt sich daraus nichts ableiten.

Das Beispiel bezieht sich auf gesunde, normalgewichtige 40-Jährige ohne Schwangerschaft, Stillzeit, Rauchen oder besondere Trainingsziele. Für den weiblichen Eisenvergleich nehmen wir Menstruation mit üblichen Verlusten an. Allein eine Altersangabe klärt die Situation im individuellen Profil nicht.

1. Das Feld ist über Katalogfassung, Stoffschlüssel und Quelle identifizierbar. Der Zusatz `at` nennt Tabelle oder Abschnitt. Die [Quellenliste](quellen.json) wird im Build erzeugt. Die Herkunft der BLS-Lebensmittel bleibt davon unabhängig.
2. [Materia](../materia/README.md) trennt den Lesewert für das Beispiel, die [Auswahl weiterer Quellen](../materia/vergleich.js) und die [Regeln für die persönliche Analyse](../materia/regeln.js). Nur eine passende Regel darf die 18 Hauptzeilen der Analyse verändern. Alter, Referenzgruppe, Aktivität, Menstruation und Phytatzufuhr können das Ergebnis verändern.
3. Der [Atlas](../vergleich.js) erläutert die Werte und verlinkt auf die Originale. In der Zeile öffnet „Weitere Empfehlungen“ die Ergänzungen. Ein erklärender Vergleichswert verändert die Bewertung der Zufuhr nicht. Der CSV-Export enthält die anwendbaren Regeln samt Herkunft. Persönliche Kommentare und die zusätzlichen internationalen Lesewerte bleiben getrennt.
4. Eine Prüfung der Datenstruktur ist keine fachliche Freigabe. Der Erstabgleich umfasst die in der Ansicht genannten Tabellen, Altersgrenzen und ergänzenden Originale. Vertiefte Prüfung der Endpunkte, Herleitung und Evidenzsicherheit sowie unabhängige Freigabe pro Aussage stehen aus.

## Originale und Besonderheiten

| System | Was wir daraus verwenden |
|---|---|
| [DGE/ÖGE](https://www.dge.de/wissenschaft/referenzwerte/) | Die jeweilige Stofftabelle mit Fußnoten bleibt der Ausgangspunkt für gesunde Erwachsene in Deutschland. Speisesalz folgt der eigenen [DGE-Orientierung](https://www.dge.de/gesunde-ernaehrung/faq/speisesalz). |
| [EFSA](https://www.efsa.europa.eu/sites/default/files/2017_09_DRVs_summary_report.pdf) | Tabellen 1 bis 3, 5 und 7 sowie 9 und 11. Die beiden Geschlechter stehen teils in verschiedenen Tabellen. Für [Natrium](https://doi.org/10.2903/j.efsa.2019.5778) und [Chlorid](https://doi.org/10.2903/j.efsa.2019.5779) gelten eigene Gutachten von 2019. |
| [Nordic Nutrition Recommendations 2023](https://pub.norden.org/nord2023-003/recommendations.html) | Tabellen 8 und 11 bis 16 sowie Erläuterungen zu Makronährstoffen. Zahlreiche Ableitungen greifen EFSA-Kriterien auf. Gleiche Werte bedeuten daher keine unabhängige Bestätigung. |
| USA und Kanada | Health Canada bündelt die DRI für [Makronährstoffe](https://www.canada.ca/en/health-canada/services/food-nutrition/healthy-eating/dietary-reference-intakes/tables/reference-values-macronutrients.html), [Vitamine](https://www.canada.ca/en/health-canada/services/food-nutrition/healthy-eating/dietary-reference-intakes/tables/reference-values-vitamins.html) und [Mineralstoffe](https://www.canada.ca/en/health-canada/services/food-nutrition/healthy-eating/dietary-reference-intakes/tables/reference-values-elements.html). Für Eisen im Lehrfall gilt die explizite Zuordnung im [IOM-Kapitel](https://www.ncbi.nlm.nih.gov/sites/books/NBK222309/). |
| Frankreich | ANSES veröffentlicht [Mikronährstoffe](https://www.anses.fr/fr/content/les-references-nutritionnelles-en-vitamines-et-mineraux), [Energieanteile](https://anses.fr/fr/system/files/NUT2012SA0103Ra-1.pdf#page=27), [Protein](https://anses.fr/fr/system/files/NUT2012SA0103Ra-2.pdf#page=96) und [Fettsäuren](https://www.anses.fr/fr/article/lipides) in unterschiedlichen Dokumenten. |
| Australien und Neuseeland | Die [NRV-Kapitel](https://www.eatforhealth.gov.au/nutrient-reference-values/nutrients) trennen altersbezogene Referenzen und [Prävention](https://www.eatforhealth.gov.au/nutrient-reference-values/chronic-disease/summary). Bei [Natrium](https://www.eatforhealth.gov.au/nutrient-reference-values/nutrients/sodium) bezeichnet die Fassung 2026 den Präventionswert von 2.000 mg als CDRR. Der AI beträgt 920 mg. |

Ergänzend erläutert der Atlas Präventionsziele der [WHO](https://www.who.int/news-room/fact-sheets/detail/healthy-diet) für Ballaststoffe, Fett, freie Zucker, Salz und Kalium. Für freie und zugesetzte Zucker fehlt dem BLS-Gesamtzucker die notwendige Trennschärfe. Die nationale Lebensmittelplanung, Portionsmodelle, Süßstoffe, Salzersatz und ein eigener Alkoholvergleich sind noch keine neuen Analysemodule.

## Entscheidungen für die Anzeige

- **Protein**. Die [DGE](https://www.dge.de/gesunde-ernaehrung/faq/ausgewaehlte-fragen-und-antworten-zu-protein-und-unentbehrlichen-aminosaeuren/) addiert zwei Standardabweichungen zum anhand der Stickstoffbilanz ermittelten Bedarf. Die persönliche Formulierung „eher ein Mindestmaß“ gehört zum Kommentar des Autors. Die [US-Ernährungsleitlinie 2025–2030](https://www.realfood.gov/documents/DGA.pdf#page=3) nennt 1,2–1,6 g/kg am Tag. Die im [Hintergrundbericht](https://www.realfood.gov/documents/Scientific%20Report_508.pdf#page=58) ausgewerteten Studien untersuchten überwiegend Menschen mit Übergewicht bei Kalorienreduktion. Das begrenzt die Übertragbarkeit. Der Kommentar bezieht sich auf gesunde Normalgewichtige von 19 bis 64 Jahren und erzeugt keine eigene Marke.
- **Energie**. Die DGE-Schätzung verwendet die persönlichen Modellangaben. EFSA und NNR liefern einen Gruppenvergleich in MJ je Tag für vergleichbare PAL-Stufen. Für die Anzeige rechnen wir 1 kcal = 4,184 kJ und runden auf 10 kcal. Bei PAL 2,1 entfällt der Vergleich, für die EFSA auch ab 80 Jahren. Bei höherer Aktivität steht der [DGE-Richtwert für Fett](https://www.dge.de/wissenschaft/referenzwerte/fett-essenzielle-fettsaeuren/) nur im erläuternden Kontext.
- **[Zink und Phytat](Zink.md)**. Die [DGE](https://www.dge.de/wissenschaft/referenzwerte/zink/) modelliert 330, 660 und 990 mg Phytat. Die EFSA rechnet mit 300, 600, 900 und 1.200 mg. Verglichen wird die jeweils benachbarte Modellstufe mit sichtbarer Phytatmenge. Ohne Auswahl keine Marke. Der [NNR-Wert](https://pub.norden.org/nord2023-003/zinc.html) für 600 mg erscheint nur beim mittleren Modell.
- **Form und Einheit**. Der BLS unterscheidet bei Vitamin A zwischen RE und RAE. EPA und DHA werden in Australien und Neuseeland zusammen mit DPA betrachtet. Die nordische Angabe zu Linolsäure schließt α-Linolensäure ein. Unterschiedliche Nenner oder Stoffformen erhalten keine gemeinsame Rangfolge. Bei Vitamin D zeigt die App auch I.E. für D₂ und D₃. Das [Fluorid-Sicherheitsniveau der EFSA](https://www.efsa.europa.eu/en/news/fluoride-safety-updated-intake-levels-all-ages) für die Gesamtaufnahme wird getrennt vom [DGE-Richtwert](https://www.dge.de/gesunde-ernaehrung/faq/fluorid) behandelt.
- **Eisen und Salz**. Siehe die [Quellenmatrix](Quellenmatrix.md). Kein automatisches Übertragen einer RDA allein nach Lebensalter auf die Postmenopause. Eine sichere Zufuhr ist keine Auffüllvorgabe. Die Darstellung als Salzäquivalent macht aus dem EFSA-Natriumwert keine Obergrenze.

## Nächster fachlicher Durchgang

| Schritt | Entscheidung am Beispiel | Prüfkriterium |
|---|---|---|
| 1 · Vitamin B12, anschließend Folat und B2 | Welche Unterschiede erklären die Ableitungen? Wie verändern einzelne Lebensmittel den Wochenmittelwert? | Gleiche Marke für DGE/ÖGE und EFSA bei B12, eigene Erläuterung zur RDA, getrennte Darstellung von Anreicherung und Präparaten. Bei Folat Nahrungsfolat und Folsäure auseinanderhalten. |
| 2 · Jod, Zink und Selen | Was bewirken Jodsalz, Phytat und Lücken in der Lebensmittelanalyse? | Fehlende Angaben führen zu einer Teilsumme oder offenen Zeile. Keine Selenberechnung ohne passende Datenquelle. |
| 3 · Calcium, Magnesium, Kalium, Phosphor, Natrium und Wasser | Welche altersabhängigen Angaben sind tatsächlich vergleichbar? | Lebensphase, Getränke und Wasser in Speisen, Präventionswerte und Salzäquivalente sind getrennt. |
| 4 · Übrige Vitamine, Spurenelemente und Fettsäuren | Sind Form, Einheit, Bezugsgröße und BLS-Code kompatibel? | Freigabe je Kombination, mit dokumentiertem offenen Fall. Danach pflanzenbasierte Kost und weitere Zielgruppen in der vereinbarten Reihenfolge. |

**Folat und Vitamin B2.** Die Wochenvergleiche für [Folat](https://naehrstoffatlas.engert.me/#beispiel-folat) und [B2](https://naehrstoffatlas.engert.me/#beispiel-b2) sind [dokumentiert](Folat-und-B2.md). Die Folat- und B2-Grundlagen für Erwachsene wurden am 23.12.2026 abgenommen. Die Durchsicht der zusätzlichen IOM-Perspektive bei B2 und der [neuen Information bei Kinderwunsch](https://naehrstoffatlas.engert.me/#folsaeure-kinderwunsch) steht noch aus.

**Jod** · Der [Hinweis zu Schwangerschaft und Stillzeit](Jod.md#schwangerschaft-und-stillzeit) steht außerhalb der Vergleichstabelle für gesunde Erwachsene. Beim [Salztausch](https://naehrstoffatlas.engert.me/#beispiel-jod) teilen DGE/ÖGE und EFSA den Wert von 150 µg täglich. Die Art und die Herleitung der Referenz unterscheiden sich. Bei gleicher Salzmenge lässt sich der Unterschied auch bei lückenhaften Lebensmittelwerten quantifizieren. [Rechenweg und Prüffragen](Jod.md). Danach folgen Zink mit unterschiedlicher Phytatzufuhr und die Datenlage zu Selen.

**Interaktiver B12-Vergleich, fachlich abgenommen am 23.12.2026.** Im [sechsten Lehrbeispiel](https://naehrstoffatlas.engert.me/#beispiel-b12) lassen sich Frühstücksdrink und Menge variieren. Die Produktkorrektur in der Erfassung ist davon unabhängig. [Rechenwege und Prüffälle](Vitamin-B12.md).

**Prüffall B12.** Das Beispiel verwendet die unveränderten Modellmenüs ohne Präparate. Für sieben Tage wird jeder Beitrag einmal summiert und auf den Tag bezogen. Im ersten omnivoren Tag liefern 150 g gedünsteter Lachs 5,4 µg. Im veganen Plan ergeben 200 g angereicherter Sojadrink (H841400) 0,76 µg. Für Tofu (H861000) meldet der [BLS 4.0](https://doi.org/10.25826/Data20251217-134202-0) einen Wert unter der Nachweisgrenze. Die berechenbare Menge bleibt eine Teilsumme. Der [DGE-Hinweis zur Supplementierung](https://www.dge.de/gesunde-ernaehrung/faq/vitamin-b12/) bleibt beim Beispiel sichtbar. Die Pläne sind keine Verzehrsstudie.

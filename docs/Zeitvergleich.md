# Gleiche Portionen, andere Referenzwerte

**Prüfstand 28. Dezember 2026 · Atlas 0.37.1** · [Zeitvergleich öffnen](https://naehrstoffatlas.engert.me/#zeitvergleich) · [Berichtigte Lebensmittel](https://naehrstoffatlas.engert.me/#zeitdaten) · [Abnahmefall 7](Projektplan.md#29-ursprüngliche-abnahmefälle)

## Was du selbst prüfen kannst

Öffne [Jod](https://naehrstoffatlas.engert.me/#zeit-iodine). Wechsle oben zwischen dem früheren und dem heutigen Wert. Die erfasste Menge bleibt gleich. Wähle anschließend im Bereich „Was liefert das Essen?“ den früheren Lebensmittelwert. Jetzt ändert sich die berechnete Menge. Die ausgewählte Empfehlung bleibt stehen. Die persönliche Analyse, dein Protokoll und die Ergebnistabelle bleiben bei allen vier Kombinationen unverändert.

Für dieses Beispiel verwende ich 65 g Kabeljau als Rohgewicht (T204100), 60 g gekochtes Ei (E111132) und 200 g fettarme Frischmilch (M111200). Die Tabelle zeigt Anteile an der jeweiligen Tagesempfehlung, gerundet auf ganze Prozent.

| Dieselben drei Portionen | Jodmenge | Deutschland und Österreich 2000, 200 µg | DGE/ÖGE 2025, 150 µg |
|---|---:|---:|---:|
| Ursprüngliche Angaben im BLS 4.0 | 182,4 µg | 91 % | 122 % |
| Mit Berichtigung für die Milch | 195,8 µg | 98 % | 131 % |

Die [frühere Tabelle des Bundesinstituts für Risikobewertung, S. 206](https://www.bfr.bund.de/cm/350/verwendung_von_mineralstoffen_in_lebensmitteln_bfr_wissenschaft_4_2004.pdf#page=206) gibt die D-A-CH-Werte wieder. Die [DGE erklärt die Änderung von 2025](https://www.dge.de/presse/meldungen/2025/neue-referenzwerte-fuer-die-jodzufuhr/). Der frühere Zuschlag entfiel. Die ältere Schweiz hatte einen eigenen Wert. Die zweite Änderung betrifft allein die Berechnung des Essens. 200 g Milch mit 9,5 statt 2,8 µg pro 100 g ergeben 13,4 µg mehr. Fundstelle ist Abschnitt 1.3 der [Berichtigungen des Max Rubner-Instituts vom August 2026](https://blsdb.de/bls).

## Unterschiedliche Arten von Änderungen

| Beispiel | Beobachtung | Grenze der Aussage |
|---|---|---|
| [Protein](https://naehrstoffatlas.engert.me/#zeit-protein) | Bei 70 kg und 40 Jahren jeweils 56 g. Mit 70 Jahren früher 56 g, jetzt 70 g. | Ab 65 Jahren gilt ein Schätzwert. [DGE zur Neubewertung](https://www.dge.de/fileadmin/dok/presse/meldungen/2011-2018/DGE-Pressemeldung-aktuell-08-2017-Referenzwert-Protein.pdf). |
| [Vitamin B12](https://naehrstoffatlas.engert.me/#zeit-b12) | Früher 3 µg empfohlene Zufuhr, heute 4 µg Schätzwert. Die DGE nennt für vier Portionen 4,2 µg. Materia berechnet 4,164 µg. | Bei gleicher Rundung ergibt beides 4,2 µg. Die ältere Quelle nennt DGExpert. Eine konkrete BLS-Ausgabe lässt sich daraus nicht ableiten. [DGE 2018, Tabelle 1 und Frage 11](https://www.dge.de/fileadmin/dok/gesunde-ernaehrung/faq/DGE-FAQ-Vitamin_B12-2018.pdf#page=4). |
| [Calcium](https://naehrstoffatlas.engert.me/#zeit-calcium) | Unverändert 1.000 mg für Erwachsene. Bei 25 g süßen Mandeln steigt der errechnete Beitrag von rund 21 auf 64 mg. | Der Austausch der Datenquelle betrifft das Lebensmittel. Daraus folgt keine reale Veränderung aller Mandeln. [MRI, Abschnitt 2](https://blsdb.de/bls). |
| [Vitamin A](https://naehrstoffatlas.engert.me/#zeit-vita) | Retinoläquivalente und Retinolaktivitätsäquivalente gewichten pflanzliche Vorstufen unterschiedlich. | Zwei getrennte Lebensmittelspalten und keine prozentuale Veränderung zwischen den verschiedenen Einheiten. [DGE 2020](https://www.dge.de/presse/meldungen/2020/neue-d-a-ch-referenzwerte-fuer-die-vitamin-a-zufuhr/). |
| [Vitamin D](https://naehrstoffatlas.engert.me/#zeit-vitd) | Mit 40 Jahren früher 5 µg (200 I.E.), heute 20 µg (800 I.E.) ohne körpereigene Bildung. | Andere Annahme zur Hautbildung. Daraus folgt keine Dosierung für ein Präparat. [DGE](https://www.dge.de/wissenschaft/referenzwerte/vitamin-d/). |
| [Kochsalz](https://naehrstoffatlas.engert.me/#zeit-salt) | Je 100 g Apfel und Himbeeren. Die frühe Rechnung ergab 0,0032 g, jetzt sind 0,002 g als Teilsumme bekannt. | Die Natriummenge der Himbeeren lag unter der Bestimmungsgrenze. Der Unterschied ist ein korrigierter Rechenweg. [Änderung im Atlas](https://github.com/bummsgeordy/Naehrstoffatlas/compare/016c374...4f38280). |

## Auswahl und Grenzen

**Was heißt früher?** Das frühere Jahr bezeichnet einen dokumentierten Stand. Ältere Tabellen werden nur für die belegten Gruppen wiedergegeben. Der Zeitpunkt der fachlichen Ableitung kann vom Erscheinungsjahr einer Auflage abweichen. So veröffentlichte die DGE die neue Folatmenge schon [2013](https://www.dge.de/presse/meldungen/pressearchiv/dge-veroeffentlicht-neue-referenzwerte-fuer-folat/). Die [Chronik zur dritten Auflage, Seite 2](https://www.dge.de/fileadmin/dok/wissenschaft/referenzwerte/DGE_Referenzwerte_Erlaeuterungen_zur_3._Auflage_2025.pdf#page=2) führt 2015 als Kapitelstand. Die Fachgesellschaften aus Deutschland, Österreich und der Schweiz erarbeiteten die älteren D-A-CH-Werte gemeinsam. Heute geben die Deutsche und die Österreichische Gesellschaft für Ernährung (DGE/ÖGE) das Werk heraus.

**Was heißt heute?** Ausgangspunkt sind die aktuellen Tabellen der Fachgesellschaften, Ausgabe 2025 mit Prüfung der [Berichtigung vom Mai 2026](https://www.dge.de/fileadmin/dok/wissenschaft/referenzwerte/Erratum_Referenzwerte_1_2026.pdf). Eine korrigierte Einheit bei Ballaststoffen in einer Lebensmitteltabelle ändert den Tagesrichtwert nicht. Freie Zucker werden als gemeinsame Position der deutschen Fachgesellschaften von 2018 gekennzeichnet.

**Wer wird verglichen?** Das Hauptbeispiel gilt für gesunde, normalgewichtige Erwachsene mit 40 Jahren ohne Rauchen, Schwangerschaft, Stillzeit oder besonderes Trainingsziel. Zink bezieht sich auf mittlere Phytatzufuhr. Bei Frauen gilt im Eisenvergleich eine übliche Menstruation. Energieangaben vergleichen feste Referenzpersonen mit geringer Aktivität. Persönliche Energieberechnungen bleiben in der Analyse. Der Vergleich benutzt bei Eiweiß dasselbe Körpergewicht in beiden Spalten.

**Alle 45 Themen** wurden geprüft. 39 haben ein Zahlenpaar. Bei 40-jährigen Frauen ändern sich bei acht Themen die Mengen auf vergleichbarer Grundlage, 17 bleiben gleich, 14 wechseln die Grundlage oder den Referenztyp. Für Männer sind es sieben, 18 und 14. Bei Riboflavin unterscheidet sich die Entwicklung. Sechs Themen bleiben ohne Zahlenpaar.

[Belege zu allen 45 Themen](Fachpruefung-036.md) · Bei Magnesium gilt die nachgewiesene Ausgangsfassung 2015. Der abweichende Bericht von 2004 bleibt mit Begründung sichtbar. Für frühere Omega-6- und Omega-3-Gruppen wird keine prozentuale Deckung einzelner Fettsäuren berechnet. Bei Chrom gibt es trotz des Schätzbereichs kein Urteil zur Bedarfsdeckung. Das Beispiel zur europäischen Eiweiß-Untergrenze von 1993 ist eine fachliche Erläuterung ohne zusätzlichen Marker.

| Thema ohne Zahlenpaar | Begründung |
|---|---|
| Anteil aus Protein | Der tägliche Energieanteil hängt von der Tagesenergie ab. Der Vergleich je Kilogramm gehört zum Protein. |
| Stärke | Der Richtwert für alle Kohlenhydrate ist kein eigenes Stärkeziel. |
| Zucker | Die deutsche Begrenzung betrifft freie Zucker. Aus dem Gesamtzucker lässt sich deren Menge nicht eindeutig ableiten. |
| Lösliche und unlösliche Ballaststoffe | Es gibt einen gemeinsamen Tagesrichtwert. Getrennte Ziele fehlen. |
| Eicosapentaensäure und Docosahexaensäure (EPA und DHA) | Ein klinischer Endpunkt aus einer älteren Leitlinie ist kein gleichartiger früherer Tageswert. |
| Cholin | Kein eigenes D-A-CH-Wertepaar in den geprüften Ausgaben. Die europäische Schätzung bleibt separat. |

## Was zeigen die anderen Länder?

**27 der 45 Themen** enthalten einen zusätzlichen internationalen Vergleich. Die Angaben sind auf den jeweiligen Detailseiten mit den Originalfundstellen verknüpft. Sie ändern die für Deutschland und Österreich gezeigten Werte nicht.

Bei 18 Themen stelle ich den 1993 veröffentlichten Bericht des damaligen wissenschaftlichen Ausschusses der Europäischen Gemeinschaft und die [europäische Zusammenfassung von 2017](https://www.efsa.europa.eu/sites/default/files/2017_09_DRVs_summary_report.pdf) gegenüber. Die erste Stellungnahme wurde am 11. Dezember 1992 verabschiedet. Die Berichtsjahre geben keine einheitlichen Änderungszeitpunkte vor.

| Was lässt sich daran erkennen? | Frühere Fundstelle | Spätere Fundstelle |
|---|---|---|
| Protein stieg in dieser Quelle von 0,75 auf 0,83 g je kg Körpergewicht am Tag. Die europäische Tabelle fasst Erwachsene einschließlich der älteren Personen zusammen. | [Tabelle 37.1](https://ec.europa.eu/food/fs/sc/scf/reports/scf_reports_31.pdf#page=242) | [Tabelle 3](https://www.efsa.europa.eu/sites/default/files/2017_09_DRVs_summary_report.pdf#page=24) |
| Die europäische Jodangabe ging von 130 auf 150 µg pro Tag. Der zweite Wert ist eine Schätzung. Bei Eisen für Frauen vor den Wechseljahren blieb die Zahl gleich, aber der angestrebte Anteil der Gruppe änderte sich. Auch Phosphor, Kupfer, Magnesium, Mangan und Zink zeigen Unterschiede in der Ableitung oder Höhe. | [Tabelle 37.1 mit Fußnoten und Spannen](https://ec.europa.eu/food/fs/sc/scf/reports/scf_reports_31.pdf#page=243) | [Tabelle 5 für Männer](https://www.efsa.europa.eu/sites/default/files/2017_09_DRVs_summary_report.pdf#page=45) und [Tabelle 7 für Frauen](https://www.efsa.europa.eu/sites/default/files/2017_09_DRVs_summary_report.pdf#page=47) |
| Bei Vitamin B1 und Niacin blieb die Angabe je Energieeinheit gleich. Für B2, B5, Biotin, Folat, B12, C und E zeigt der Atlas, wo sich Höhe, Art oder Bezug unterscheiden. | [Tabelle 37.1, erster Teil](https://ec.europa.eu/food/fs/sc/scf/reports/scf_reports_31.pdf#page=242) und [Fortsetzung](https://ec.europa.eu/food/fs/sc/scf/reports/scf_reports_31.pdf#page=243) | [Tabelle 9 für Männer](https://www.efsa.europa.eu/sites/default/files/2017_09_DRVs_summary_report.pdf#page=72) und [Tabelle 11 für Frauen](https://www.efsa.europa.eu/sites/default/files/2017_09_DRVs_summary_report.pdf#page=74) |
| Bei Vitamin K sprach der frühere Ausschuss ausdrücklich keine förmliche Empfehlung aus. Seine grobe Einschätzung wurde später auf festgelegte Körpergewichte bezogen. | [Kapitel 18, gedruckte Seite 148](https://ec.europa.eu/food/fs/sc/scf/reports/scf_reports_31.pdf#page=154) | [Ableitung für Vitamin K₁, Seite 69](https://www.efsa.europa.eu/sites/default/files/2017_09_DRVs_summary_report.pdf#page=69) |

**Die übrigen neun internationalen Einordnungen** betreffen freie Zucker, Calcium, Natrium, Kalium, Vitamin D, Vitamin B6, Selen, Cholin und Chrom. Sicherheitsgrenzen und Werte für die Vorbeugung sind getrennt von Zielmengen. Beispiele sind die Tabellen zu [Calcium und Vitamin D von 1997](https://www.nationalacademies.org/read/5776/chapter/2) und [2011](https://www.nationalacademies.org/read/13050/chapter/2) sowie der Wechsel von der [Natrium-Obergrenze 2005](https://www.nationalacademies.org/read/10925/chapter/2) zur [Risikosenkung 2019](https://www.nationalacademies.org/read/25353/chapter/2).

## Nachrechnen und weiterpflegen

- Der [Themenkatalog](../zeitdaten.js) enthält den historischen Betrag oder Bereich, Richtung, Bezugsgröße, Einheit, Art, Fundstelle und Einordnung. Die [Quellen](../zeitbelege.js) einschließlich Tabellen- und Seitenangaben sind auf der jeweiligen Detailseite erreichbar. Einige frühere Werte wurden aus damaligen Veröffentlichungen von Fachgesellschaften und öffentlichen Instituten rekonstruiert. Die Herkunft ist sichtbar. Es gibt keine lückenlose Jahresreihe.
- [Die Rechnung](../zeitvergleich.js) hält Profil und Portionen fest. Ein Quotient ist nur bei numerisch passenden Punktwerten möglich. Bei Vitamin B12 dient er allein dem arithmetischen Mengenvergleich. Für Grenzen, Intervalle, wechselnde Einheiten, unterschiedliche Voraussetzungen und unvollständige Angaben entfällt er. Die beiden Dimensionen lassen sich dort wechseln, wo für beide eine belegte Alternative existiert.
- Mit deinem [Protokoll](Protokoll.md) kannst du passende Vergleiche für 25 bis unter 51 Jahre sowie bei Protein ab 65 Jahren ansehen. Das aktuelle Profil muss zum historischen Paar und zu einer heute anwendbaren Regel passen. Für spezielle Zielsetzungen und medizinische Einschränkungen bleiben die neutralen Lehrbeispiele getrennt. Bei laufender Simulation und unzulässigen Angaben ist kein persönlicher Vergleich möglich. Manuelle Tageswerte enthalten keine Lebensmittelhistorie.
- Das [Git-Archiv](../zeitarchiv.json) dokumentiert sieben unterschiedliche Manifeststände bis 0.34.0 und alle 18 Atlas-Fassungen mit Protokollexport von 0.19.0 bis 0.34.0. Die vollständigen Kennungen der Datenbasis von 0.35.0, 0.36.0 und 0.37.0 werden jeweils am veröffentlichten Commit geprüft. Alle enthalten dieselbe BLS-Rohdatei. 0.37.0 und 0.37.1 nutzen den Katalog und den Rechenstand von 0.36.0. Prüfen mit `python3 zeitarchiv.py` in einem vollständigen Checkout. Das Skript liest feste Git-Objekte ohne historischen Code auszuführen. Beim Seitenaufruf sind weder Git noch Netz erforderlich.
- Eine neue Ausgabe benötigt eine Quellenprüfung pro Stoff und Gruppe, den Abgleich der Einheiten und den Test beider Vergleichsrichtungen. Ein Datum oder eine Versionsnummer allein reicht nicht. Die [Testgruppen](../test-quellen.js) T-ZEIT, T-ARCHIV und T-ERRATA und die [Browserprüfung](../test-zeitvergleich.cjs) sichern Auswahl, Lücken, Schutzhinweise und die unveränderte heutige Analyse ab.

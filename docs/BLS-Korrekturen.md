# Welche Lebensmitteldaten darf der Atlas vergleichen?

**27. Dezember 2026 · Atlas 0.35.0 · Materia 0.8.1-local** · [Lebensmittel durchsuchen](https://naehrstoffatlas.engert.me/#zeitdaten) · [Zeitvergleich](Zeitvergleich.md) · [Gemeinsame Fassung mit Foodie prüfen](Materia-Abgleich.md)

## Entscheidung zur Weitergabe

Ich liefere den Bundeslebensmittelschlüssel (BLS) **4.0** mit einer getrennten Korrekturschicht aus. Vor der Korrektur und nach der Korrektur sind zwei Rechenstände auf derselben BLS-Ausgabe. Für BLS **3.02** konnte ich keine Erlaubnis zur freien öffentlichen Weiterverteilung im Quellcode, als herunterladbare Datei oder im Offline-Speicher belegen. Ältere Nährstofftabellen sind daher weder in Git noch im App-Paket enthalten. Das ist eine dokumentierte Freigabeentscheidung für dieses Projekt, keine verbindliche Rechtsauskunft.

| Frage | Befund und Folgerung |
|---|---|
| Was ist offen verfügbar? | Das [Max Rubner-Institut](https://www.mri.bund.de/de/institute/ernaehrungsverhalten/forschungsbereiche/bundeslebensmittelschluessel-bls/) stellt die Daten seit Version 4.0 unter [Creative Commons Namensnennung 4.0 International](https://creativecommons.org/licenses/by/4.0/deed.de) bereit. Herkunft, Lizenz und Änderungen müssen erkennbar bleiben. |
| Gilt das rückwirkend? | Aus dieser Erklärung ergibt sich keine rückwirkende Freigabe. Das frühere MRI-Blatt „Lizenzmodelle und Preisliste für den Bundeslebensmittelschlüssel“, Stand der Reihe 3.0, Abschnitt 4 c–e auf Blatt 2, unterscheidet Servernutzung und Weitergabe. Im damaligen Servermodell war der Download auch von Teilen zu verhindern. Der frühere Dateilink lieferte beim Direktabruf keinen dauerhaften Nachweis mehr. Das historische Blatt ist kein Nachweis eines eigenen Vertrags für 3.02. |
| Was wäre bei einer bestehenden Lizenz? | [Hinweise eines Softwareanbieters zu BLS 3.02](https://www.nutritional-software.at/content/support/faq/daten/) beschreiben die weitere Nutzung nach bestehendem Vertrag. Diese ergänzende Auskunft räumt dem Atlas keine Rechte ein. Eine webbasierte Offline-App übergibt dem Endgerät die eingebetteten Daten. Auch eine Einzelnutzungslizenz würde die geplante Weitergabe nicht automatisch abdecken. |
| Hilft eine Zuordnung von Codes? | Das [MRI bietet eine Umstiegstabelle](https://blsdb.de/bls) an. Sie dient der Zuordnung von Lebensmitteln zwischen Ausgaben. Sie enthält keine zweite frei nutzbare Tabelle der früheren Nährstoffgehalte. |
| Kann man die alte Tabelle stückweise nachbauen? | [§ 87b Urheberrechtsgesetz](https://www.gesetze-im-internet.de/urhg/__87b.html) erfasst unter bestimmten Umständen auch die wiederholte systematische Übernahme kleiner Teile. Ich rekonstruiere die ältere Datenbank nicht durch Sammeln solcher Auszüge. |
| Was ist mit dem älteren Beispiel zu Vitamin B12? | Ein veröffentlichter Summenwert aus [DGE 2018, Tabelle 1](https://www.dge.de/fileadmin/dok/gesunde-ernaehrung/faq/DGE-FAQ-Vitamin_B12-2018.pdf#page=4) illustriert einen konkreten Speisevergleich. Ich ordne der Summe keine BLS-Version zu und verwende sie für keine anderen Mengen. |

Für eine zweite vollständige Ausgabe brauche ich einen belastbaren Nachweis, der die jeweilige Version, öffentliche Weitergabe einschließlich Browser- und Offlinekopien und die zulässigen Bearbeitungen abdeckt. Danach sind Originaldatei, Prüfsummen, Zubereitung, Bezugsgewicht, Nährstoffdefinitionen, Messgrenzen und mehrdeutige Zuordnungen einzeln zu prüfen. Eine Lücke bleibt offen, wenn sich zwei Angaben nicht auf dieselbe Grundlage beziehen. Es gibt keinen automatischen Austausch der Quelle.

## Datenbezug und Änderungen

Max Rubner-Institut (Hrsg.), Bundeslebensmittelschlüssel 4.0, Karlsruhe 2025, [Datensatz](https://doi.org/10.25826/Data20251217-134202-0) · [Download](https://blsdb.de/download) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Ich wandle die Daten für die Anwendung in JavaScript um, rechne Portionen und Einheiten um und berücksichtige die hier dokumentierten Korrekturen. Die Datenlizenz erstreckt sich nicht automatisch auf Programmcode, Grafiken und fremde Texte.

**Primärbeleg** · Max Rubner-Institut, [BLS 4.0, Reiter „Errata (Korrekturen)“](https://blsdb.de/bls), „Errata – Zusammenfassung methodischer und inhaltlicher Korrekturen“, August 2026, 38 PDF-Seiten. Beim Institut wird der PDF-Verweis dynamisch bereitgestellt. Zur Kontrolle des exakten Dokuments dient die Prüfsumme im [Manifest](../materia/manifest.json).

Der [BLS-Datenbestand](../materia/bls.js) bleibt unverändert. [Die Berechnung](../materia/lebensmittel.js) unterscheidet ursprünglichen Inhalt (`raw`), tatsächlich verwendete Menge (`value`), Status, Herkunft, Verweis und Korrektur (`revision`). Beim alten Stand wird die ursprüngliche Herkunft angezeigt. Null, unbekannt, Spur und unterhalb der Nachweis- oder Bestimmungsgrenze bleiben verschieden. Unbeteiligte Nährstoffe desselben Lebensmittels sind weiter verwendbar.

### Direkt berichtigte Werte je 100 Gramm

| Code und Lebensmittel | Angabe | Ursprünglich | Berichtigung | Abschnitt |
|---|---|---:|---:|---|
| M111100 · Entrahmte Frischmilch | Retinol | 414 µg | 2,4 µg | 1.2 |
| M111100 | Vitamin A in Retinoläquivalenten | 415 µg | 3,1 µg | 1.2 |
| M111100 | Vitamin A in Retinolaktivitätsäquivalenten | 414 µg | 2,7 µg | 1.2 |
| M111200 · Fettarme Frischmilch | Jod | 2,8 µg | 9,5 µg | 1.3 |
| M113200 · Fettarme H-Milch | Jod | 8,3 µg | 11,6 µg | 1.3 |
| M1A5200 · Fettarme H-Milch, laktosefrei | Jod | 8,3 µg | 11,6 µg | 1.3 |
| H210100 · Süße Mandeln | Calcium | 84,864 mg | 254 mg | 2 |
| H210200 · Süße Mandeln, blanchiert | Calcium | 84,864 mg | 236 mg | 2 |

Die Dezimalstellen in der Prüftabelle dokumentieren Rechenwerte. Sie beschreiben keine Messgenauigkeit. Bei abgeleiteten Rezepturen wäre ein Austausch je 100 g ohne Kenntnis der tatsächlich verwendeten Zutaten und Mengen fachlich unzulässig.

### Fehlende und berechnete Angaben

| Beleg | Umsetzung |
|---|---|
| Anhänge 7.1, 7.2 und 7.3 | Für sechs, 19 und 132 weiterverarbeitete Lebensmittel fehlen verlässliche neue Einzelwerte. Nur die betroffenen Vitamin-A-, Jod- beziehungsweise Calciumangaben bleiben offen. |
| Abschnitt 3.5 und Anhang 7.4 | Bei 411 Lebensmitteln wurde ein Anteil der Oligosaccharide zusätzlich in die Energie eingerechnet. Für die Näherung im Atlas ziehe ich je Gramm Oligosaccharide 2 kcal beziehungsweise 8 kJ vom bisherigen gerundeten Energiewert ab. Ich setze keine fehlenden Einzelbestandteile auf null. Ein später vom Institut vollständig neu errechneter Energiewert kann wegen der Rundung abweichen. |
| Abschnitt 4.3, Tabelle 4 und Anhang 7.5 | Bei Zink sind fünf Mengen unterhalb der Bestimmungsgrenze, eine unterhalb der Nachweisgrenze und 53 weitere ohne Angabe. Keine dieser 59 Angaben ist eine gemessene Null. |
| Abschnitt 5 und Anhang 7.6 | Für 118 aufgeführte Lebensmittel ist die frühere Null für Phenylalanin zu prüfen. Diese Beiträge bleiben offen. **Zusätzliche Entscheidung im Atlas** · Bei 32 weiteren Lebensmitteln lasse ich null Phenylalanin trotz Eiweiß vorsorglich ebenfalls offen. Diese 32 gehören nicht zur amtlichen Liste. |
| Abschnitt 6.4 und Anhang 7.7 | Für rohe Sardellen (T104100) fehlt ein sicherer Ersatz für den zurückgezogenen Fettwert. Es wird nur eine Spanne von 2,3 bis 6,3 g je 100 g beschrieben. Auch bei 16 zugehörigen Rezepturen lasse ich Fett, davon abhängige Fettsäuren und Energie offen. Es wird kein Mittelwert erfunden. |

Im ursprünglichen Katalog 0.35.0 betrafen die Hinweise **778 verschiedene Lebensmittel**. Sechs haben direkt berichtigte Zahlen, 411 eine angepasste Energie und 382 mindestens eine offene Angabe. Die Gruppen überschneiden sich. Die 43 bereits separat behandelten unklaren Salzbeiträge bleiben unverändert.

Seit [0.38.0](Materia-Fachpruefung.md) sind es 797 Lebensmittel mit Einträgen in der Korrekturliste oder eigenen Vorbehalten. 13 Fettprofile, 16 Ballaststoffaufteilungen und zwei zusätzliche Aminosäureangaben sind ungeklärt. Der Hinweis zum Brennwert des Bitterlikörs ändert den Originalwert nicht und zählt separat.

### Auswirkung auf ein vorhandenes Protokoll

Der vegetarische Beispieltag enthält 30 g süße Mandeln und 130 g Dinkelvollkornbrötchen. Die Tagesmenge Calcium ändert sich dadurch von rund 826 auf 877 mg, die Energie von rund 2.076 auf 2.075 kcal. Das Essen ist gleich geblieben. Die 25 g im gesonderten [Mandelvergleich](https://naehrstoffatlas.engert.me/#zeit-calcium) sind eine andere Beispielportion.

**Reproduzierbarkeit** · `python3 build.py --test --quellen` prüft Manifest, Rechenwege und Fälle. Die gesonderte Kontrolle `python3 pruefe-errata.py /Pfad/zum/Original.pdf` benötigt lokal `pypdfium2`. Sie gleicht die Prüfsumme und alle sieben Codelisten mit der verwendeten Berechnung ab. Der Tagesvergleich testet alle berücksichtigten Einträge. Suchen und Filtern verändern nur die Liste. Wenn ein Wert unklar ist, gibt es für die betroffene Zeile kein Paar scheinbar vollständiger Summen.

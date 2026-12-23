# Vitamin B12 im Wochenvergleich

**Fachlich abgenommen durch Jan Engert am 23. Dezember 2026 · Atlas 0.9.1**

Die Abnahme gilt für die B12-Darstellung im Atlas mit Wochenvergleich, Referenzen, Etikettangaben und offenen Beiträgen. Das Beispiel besteht seit 0.8.6. Änderungen der Referenzen, Berechnung oder Produktzuordnung benötigen eine erneute Prüfung. Die Labor-FAQ und die Gesamtfreigabe des Atlas bleiben eigenständige Themen.

[Lehrbeispiel öffnen](https://naehrstoffatlas.engert.me/#beispiel-b12) · [Erfassung](https://naehrstoffatlas.engert.me/#erfassen) · [Quellenmatrix C01–C08](Quellenmatrix.md#vitamin-b12--lehrfall-produktangaben-und-faq)

## Welche Zahlen gehören zusammen?

Der Markern beziehen sich auf die längerfristige Zufuhr gesunder Erwachsener. Die drei Wochen illustrieren den Einfluss der Lebensmittelauswahl. Sie sind weder typische Durchschnittsverläufe noch eine Anleitung zur Bedarfsdeckung.

| Quelle | Bezugswert | Einordnung |
|---|---:|---|
| [DGE/ÖGE](https://www.dge.de/wissenschaft/referenzwerte/vitamin-b12/) mit [Herleitung, Fragen 8–10](https://www.dge.de/gesunde-ernaehrung/faq/vitamin-b12/) | 4 µg/Tag | Schätzwert für eine angemessene Zufuhr. Ausgangspunkt sind Studien zur Zufuhr und Versorgung. Hauptquelle im Atlas. |
| [EFSA, 2015](https://doi.org/10.2903/j.efsa.2015.4150), [Volltext](https://backend.orbit.dtu.dk/ws/files/118542494/4150.pdf) | 4 µg/Tag | Angemessene Zufuhr (AI). Die Daten reichen nicht für die Ableitung eines mittleren Bedarfs und seiner Streuung. Gemeinsame Position im Diagramm, eigene Begründung. |
| [IOM, Kapitel 9](https://www.ncbi.nlm.nih.gov/books/NBK114302/?report=printable), [NIH, Tabelle 1](https://ods.od.nih.gov/factsheets/VitaminB12-HealthProfessional/) | 2,4 µg/Tag | Zuschaltbare RDA. Ausgehend von 2 µg mittlerem Bedarf und einem angenommenen Variationskoeffizienten von 10 % addiert das IOM zwei Standardabweichungen. |
| [EU 1169/2011, Anhang XIII Teil A](https://eur-lex.europa.eu/legal-content/DE/TXT/PDF/?uri=CELEX:32011R1169#page=44) | 2,5 µg | Referenzmenge für die Kennzeichnung (NRV). Nur für die Prozentangabe zum Drink. |

Für die drei Ernährungsreferenzen bleibt ein formaler Empfehlungsgrad offen. Aus der Differenz zwischen Zufuhr und Marker lässt sich keine individuelle Präparatdosis ableiten. Die [DGE](https://www.dge.de/gesunde-ernaehrung/faq/faqs-vegane-ernaehrung/) empfiehlt bei veganer Ernährung eine dauerhafte, zuverlässige B12-Supplementierung. Diese Empfehlung bleibt auch bei hohen errechneten Beiträgen aus angereicherten Lebensmitteln sichtbar. Hinweise zur Aufnahme im Alter und nach Operationen stützen sich auf das [NIH](https://ods.od.nih.gov/factsheets/VitaminB12-HealthProfessional/), zu Metformin auf die [MHRA](https://www.gov.uk/drug-safety-update/metformin-and-reduced-vitamin-b12-levels-new-advice-for-monitoring-patients-at-risk).

## So lässt sich das Beispiel prüfen

Alle Wochen verwenden das feste 40-Jahre-Beispiel und dieselben sieben Modellmenüs wie die Erfassung. Präparate sind nicht eingerechnet. Die Eingaben bleiben beim Wechsel ins Beispiel erhalten. Bei 250 g Haferdrink ohne B12-Zusatz (C660000) pro Frühstück ergibt sich aus dem [BLS 4.0](https://doi.org/10.25826/Data20251217-134202-0) folgendes Bild.

| Modellwoche | B12 pro Tag im Wochenmittel | Was den Wert erklärt |
|---|---:|---|
| Omnivor | 4,36 µg | Vier Tage mit Lachs, drei mit Hähnchen. 150 g gedünsteter Lachs liefern pro Portion 5,4 µg. |
| Vegetarisch | 1,22 µg | Täglich 45 g Gouda und 200 g Joghurt. |
| Vegan | 0,76 µg, Teilsumme | Täglich 200 g angereicherter Sojadrink H841400 am Abend. Für Tofu H861000 liegt der B12-Gehalt an vier Tagen unter der Nachweisgrenze. |

Im veganen Plan nur den Frühstücksdrink ändern. 250 g angereicherter Haferdrink C660200 mit 0,85 µg je 100 g liefern zusätzlich 2,125 µg. Das entspricht 85 % der EU-Referenzmenge. Aus 0,76 + 2,125 werden ungerundet 2,885 µg, angezeigt als **2,89 µg pro Tag · Teilsumme**. Der Sojadrink am Abend bleibt im Plan. Bei Reisdrink C650000 ist der B12-Beitrag offen. 0 g dieses Drinks erzeugen keine zusätzliche Lücke.

## Eigene Angaben in der Erfassung

Bei 15 einzelnen Hafer-, Soja-, Reis- und Mandeldrinks gibt es „B12 laut Etikett“. Die Auswahl gilt für eine Protokollzeile. Alle übrigen Komponenten, der BLS und gleichnamige Einträge bleiben unverändert. Ein fehlender Gehalt, eine belegte Null und ein berechenbarer Beitrag sind getrennte Fälle.

1. Bei 100 g den Gehalt in µg direkt übernehmen. Bei einer Portion zusätzlich deren Gewicht, bei 100 ml das Gewicht dieser 100 ml in Gramm angeben.
2. Synthetisches Testetikett mit 0,38 µg je 100 ml und 95 g je 100 ml. Für einen Eintrag von 250 g ergeben sich 250 × 0,38 / 95 = 1 µg. Bei einer Simulation mit 125 g sind es 0,5 µg.
3. In der B12-Zeile Herkunft und Bezugsmenge prüfen. „BLS-Wert wiederherstellen“ entfernt die Produktangabe. Die Angaben bleiben im Arbeitsspeicher. Eine bewusst erstellte Ergebnis-CSV nennt die Herkunft, ein erneuter Import ist noch offen.

Im Wochenmodus zeigen auch die aufgeklappten Lebensmittelbeiträge den Mittelwert pro Tag. Bereits gemittelte Simulationen werden nur einmal umgerechnet. Die Tests T-BZW und T-ETIKETT prüfen diese Fälle. Die [FAQ zur Labordiagnostik](https://naehrstoffatlas.engert.me/#fragen) ist eine eigenständige Erläuterung ohne Eingabefelder oder Befundauswertung.

# Jod und Jodsalz im Wochenplan

**23. Dezember 2026 · Atlas 0.9.3 · Zur fachlichen Prüfung**

[Beispiel ausprobieren](https://naehrstoffatlas.engert.me/#beispiel-jod) · [Jod in der Analyse](https://naehrstoffatlas.engert.me/#analyse-37) · [Wissen und Sicherheit](https://naehrstoffatlas.engert.me/#wissen-iodine)

## Was lässt sich aus einem unvollständigen Protokoll lernen?

Eine Person verwendet zum Würzen im Beispiel 1 g Salz pro Tag. Ersetzt sie diese Menge durch Jodsalz, steigt der berechenbare Jodbeitrag um rund 20 µg täglich. Die Salzmenge bleibt gleich. Die beiden Pläne unterscheiden sich nur in der Salzsorte. Das gesamte Salz in Brot und anderen Lebensmitteln bleibt unverändert. Die Auswahl von 0, 1 oder 2 g illustriert unterschiedliche Ausgangssituationen und ist keine Verzehrempfehlung.

Die Standardansicht zeigt die vegetarische Woche. Die Tabelle gibt die **bekannten Anteile** in µg Jod pro Tag wieder, gerundet nach der Berechnung des Wochenmittels.

| Bei 1 g Würzsalz pro Tag | Ohne Jodzusatz | Jodsalz | Ohne Jodzusatz, Drink angereichert | Jodsalz, Drink angereichert |
|---|---:|---:|---:|---:|
| Omnivor | ≈ 38 | ≈ 58 | ≈ 89 | ≈ 109 |
| Vegetarisch | ≈ 35 | ≈ 55 | ≈ 86 | ≈ 106 |
| Vegan | ≈ 32 | ≈ 52 | ≈ 83 | ≈ 103 |

Alle Wochen enthalten Vollkornnudeln (E510000), die omnivore zusätzlich Hähnchenbrustfilet aus dem Ofen (V416162). Hier fehlen im BLS Jodmengen. Schraffur, Bezeichnung „Teilsumme“ und Aufzählung der Lücken bleiben sichtbar. Die Beiträge dieser Lebensmittel sind auf beiden Seiten gleich und heben sich beim Vergleich auf. Aus dem Abstand zur Referenz ergibt sich kein persönlicher Fehlbetrag.

## Welche Referenz gilt?

Bei gesunden Erwachsenen außerhalb von Schwangerschaft und Stillzeit stehen beide Symbole auf **150 µg pro Tag**. [DGE/ÖGE](https://www.dge.de/wissenschaft/referenzwerte/jod/) geben eine empfohlene Zufuhr an. Sie stützen sich auf Radiojod- und Bilanzstudien. Der frühere Zuschlag für Deutschland und Österreich ist [2025 entfallen](https://www.dge.de/gesunde-ernaehrung/faq/jod/). Die [EFSA](https://www.efsa.europa.eu/en/efsajournal/pub/3660) überträgt Beobachtungen zu Schilddrüsenvergrößerungen bei Schulkindern auf Erwachsene und leitet einen Schätzwert für eine angemessene Zufuhr (AI) ab.

Der Skalenendwert von 200 µg gilt für die Darstellung der Modellwochen. Die europäische tolerierbare Obergrenze von 600 µg täglich betrifft die langfristige Gesamtzufuhr für Erwachsene. Sie ist kein Ziel. Gerade Algen können sehr unterschiedliche und teils hohe Mengen liefern. [DGE, Fragen zu Jod und Algen](https://www.dge.de/gesunde-ernaehrung/faq/jod/).

## Rechenweg und Gegenproben

Alle Lebensmittelwerte stammen aus dem [Bundeslebensmittelschlüssel 4.0, MRI](https://doi.org/10.25826/Data20251217-134202-0). Materia nutzt Iodid (ID) als Näherung für den Jodbeitrag und rechnet die Werte je 100 g auf die jeweiligen Mengen um. Für das Tagesmittel werden die bekannten Beiträge von sieben Tagen durch sieben geteilt. Die Erfassung und der Export bleiben unverändert.

- **Speisesalz R111000 und Jodsalz R114000** enthalten 11 bzw. 2.020 µg je 100 g. Der Unterschied pro Gramm ergibt sich aus (2.020 − 11) ÷ 100 = 20,09 µg. Bei 0 g ist er null, bei 2 g rund 40 µg. Der [deutsche Anreicherungsbereich](https://www.bfr.bund.de/fragen-und-antworten/thema/jodversorgung-in-deutschland-wieder-ruecklaeufig-tipps-fuer-eine-gute-jodversorgung/) von 15 bis 25 µg je Gramm wird kein zweites Mal addiert. Salz- und Natriumwerte sind im Modell bei beiden Produkten gleich.
- **Haferdrink C660000 oder C660200** liefert bei 250 g im Modell rund 5 bzw. 56 µg. Der Wechsel betrifft beide Wochen gleichermaßen. Die ausgewiesene Differenz durch das Salz bleibt deshalb gleich. Diese zwei Einträge stehen für Beispielprodukte. Die Zusammensetzung anderer Marken kann abweichen.
- **Kabeljau T204132** liefert pochiert 208 µg je 100 g. Die getrennte Beispielportion von 150 g enthält rechnerisch 312 µg. Eine solche Portion in sieben Tagen entspricht rund 45 µg im Tagesmittel. Sie fließt in keinen der beiden Balken ein.

## Fragen für die Abnahme

1. Ist auf Anhieb klar, dass die gleiche Menge Würzsalz ersetzt wird?
2. Lässt sich die sichere Aussage über den Unterschied von den offenen Tagesmengen unterscheiden?
3. Reicht das getrennte Fischbeispiel als Einordnung einer gelegentlich verzehrten Jodquelle?

[Quellenmatrix J01–J05](Quellenmatrix.md) · [Berechnung und Oberfläche](../jod.js) · [Prüfung T-JOD](../test-quellen.js). Bei geänderten BLS-Daten, Referenzwerten oder Vorgaben zur Anreicherung erneut prüfen.

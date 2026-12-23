# Jod und Jodsalz im Wochenplan

**23. Dezember 2026 · Atlas 0.9.4 · Salzvergleich abgenommen · Ergänzung zu Schwangerschaft, Stillzeit und Schilddrüse zur Durchsicht**

[Beispiel ausprobieren](https://naehrstoffatlas.engert.me/#beispiel-jod) · [Schwangerschaft und Stillzeit](https://naehrstoffatlas.engert.me/#jod-schwangerschaft-stillzeit) · [Jod in der Analyse](https://naehrstoffatlas.engert.me/#analyse-37) · [Wissen und Sicherheit](https://naehrstoffatlas.engert.me/#wissen-iodine)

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
- **Haferdrink C660000 oder C660200** liefert bei 250 g im Modell rund 5 bzw. 56 µg. Der Wechsel betrifft beide Wochen gleichermaßen. Die ausgewiesene Differenz durch das Salz bleibt deshalb gleich. Diese zwei Einträge stehen für Beispielprodukte. Die Zusammensetzung anderer Hersteller kann abweichen.
- **Kabeljau T204132** liefert pochiert 208 µg je 100 g. Die getrennte Beispielportion von 150 g enthält rechnerisch 312 µg. Eine solche Portion in sieben Tagen entspricht rund 45 µg im Tagesmittel. Sie fließt in keinen der beiden Balken ein.

## Was ist abgenommen?

Jan Engert hat den Salzvergleich aus 0.9.3 am 23.12.2026 fachlich abgenommen. Er umfasst den Austausch gleicher Salzmengen, die Teilsummen, den Frühstücksdrink, den gesonderten Fischvergleich und die zwei Referenzen für gesunde Erwachsene. Die folgenden Ergänzungen in 0.9.4 bleiben gesondert zu prüfen.

## Schwangerschaft und Stillzeit

Die [DGE/ÖGE-Jodtabelle von 2025, Fußnoten b und c](https://www.dge.de/wissenschaft/referenzwerte/jod/) nennt die tägliche Gesamtzufuhr und die Ergänzung zu einer ausgewogenen Ernährung mit Jodsalz. Die Präparatmenge zählt zur Gesamtzufuhr. Sie wird weder zusätzlich zur Zielzahl addiert noch aus einem Protokoll errechnet.

| Lebensphase | DGE/ÖGE insgesamt | Davon als Präparat nach ärztlicher Absprache | EFSA insgesamt |
|---|---:|---:|---:|
| Gesamte Schwangerschaft | 220 µg/Tag | 100–150 µg/Tag | 200 µg/Tag |
| Stillzeit | 230 µg/Tag | 100 µg/Tag | 200 µg/Tag |

**Warum 230 µg in der Stillzeit?** Die [allgemeine DGE-Seite zur Ernährung in Schwangerschaft und Stillzeit](https://www.dge.de/gesunde-ernaehrung/gezielte-ernaehrung/ernaehrung-in-schwangerschaft-und-stillzeit/) nennt noch 260 µg. Für die Gesamtzufuhr hat die speziell für Jod überarbeitete Referenztabelle Vorrang. Bei der Ergänzung von 100 µg in der Stillzeit stimmen beide überein. Die [EFSA](https://www.efsa.europa.eu/en/efsajournal/pub/3660) leitet Schätzwerte ab und berücksichtigt in der Stillzeit Reserven bei guter Versorgung vor der Schwangerschaft.

**Wie unterscheiden sich Produktvorschlag und Empfehlung?** Der [BfR-Höchstmengenvorschlag von 2025, Tabelle 1](https://www.bfr.bund.de/veroeffentlichung/aktualisierung-2025-hoechstmengenvorschlaege-fuer-jod-in-lebensmitteln-inklusive-nahrungsergaenzungsmitteln/) bezieht sich auf die empfohlene Tagesportion eines einzelnen Nahrungsergänzungsmittels. Allgemein schlägt das BfR ab 15 Jahren 100 µg vor, für Schwangere und Stillende 150 µg. Das ist weder eine Dosieranweisung noch die Obergrenze für Jod aus allen Quellen. Bei Kombipräparaten bereits enthaltenes Jod beachten.

## Was gilt bei Schilddrüsenerkrankungen?

Bei ausgeprägter Hashimoto-Thyreoiditis, Überfunktion oder Morbus Basedow sollen Leserinnen und Leser eigenständig begonnene Jodpräparate und hohe Zusatzmengen aus jodreichen Algen vermeiden. Für Lebensmittel mit üblichen Mengen Jodsalz sieht das [BfR bei Hashimoto und Basedow](https://www.bfr.bund.de/fragen-und-antworten/thema/jodversorgung-in-deutschland-wieder-ruecklaeufig-tipps-fuer-eine-gute-jodversorgung/) keinen Anlass zum Verzicht.

Die [ATA-Leitlinie 2026, Tabelle 3](https://journals.sagepub.com/doi/pdf/10.1177/10507256261445624#page=11) bezieht Schwangere unter Thyreostatika bei Basedow oder Levothyroxin bei Unterfunktion in die risikobezogene Abwägung ein. Die Empfehlung ist bedingt, die Evidenzsicherheit gering. Über eine Ergänzung oder Änderung verordneter Präparate entscheidet die behandelnde Ärztin oder der behandelnde Arzt mit der Patientin. Der Atlas übernimmt daraus keine Dosierungsregel.

**Zur Durchsicht** · Ist der Unterschied zwischen Gesamtzufuhr, Ergänzung und Produktvorschlag deutlich? Gelingt die Abgrenzung zwischen dem Verzicht auf Selbstmedikation und einer individuell ärztlich geplanten Ergänzung?

[Quellenmatrix J01–J10](Quellenmatrix.md) · [Berechnung und Oberfläche](../jod.js) · [Prüfungen T-JOD und T-JODPLUS](../test-quellen.js). Bei geänderten BLS-Daten, Referenzwerten, Leitlinien oder Vorgaben zur Anreicherung erneut prüfen.

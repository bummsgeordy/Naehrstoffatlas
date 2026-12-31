# Umweltwirkungen einer Portion

Geprüft am 31. Dezember 2026 · [Prüfung der 43 Lücken](Umwelt-Prioritaet-4.md) · [Foodie, vom Acker bis zur Küche](https://foodie.engert.me/umwelt.html#chain) · [Kompaktes Beispiel im Atlas](https://naehrstoffatlas.engert.me/#materia)

## Welche Frage beantwortet der Vergleich?

Wie viel trägt ein Schritt wie der Transport zur Klimawirkung einer Portion im jeweiligen Modell bei? Ich halte Lebensmittel, Zustand, Menge und Einheit fest. Dann wechsle ich die Datenausgabe. Das Ergebnis erklärt Unterschiede zwischen zwei Modellrechnungen. Es ist keine Messreihe für den Anbau und keine Bilanz einer bestimmten Marke.

### Ein Beispiel zum Nachrechnen

Für **150 g rohe Tomaten** (Modell 20047_1) ergeben die Originaltabellen der französischen Umweltagentur ADEME folgende Werte. CO₂e steht für Kohlendioxid-Äquivalente. Ich runde erst nach der Umrechnung.

| Pro Portion | [4.0, Dezember 2026](https://www.data.gouv.fr/datasets/agribalyse-4) | [3.2, 2024](https://www.data.gouv.fr/datasets/agribalyse-synthese) |
|---|---:|---:|
| Treibhausgase, veröffentlichter Wert × 0,15 kg | ≈ 339 g CO₂e | ≈ 113 g CO₂e |
| Davon Anbau laut Phasentabelle | ≈ 280 g | ≈ 49 g |
| Transport | ≈ 44 g | ≈ 48 g |
| Anteil des Transports an der Phasensumme | ≈ 13,0 % | ≈ 42,6 % |

Der Transportanteil fällt vor allem deshalb kleiner aus, weil im Modell 4.0 der Beitrag des Anbaus größer ist. Der Transport selbst unterscheidet sich um rund 4 g CO₂e. Aus Anteilen allein lässt sich kein Rückgang der Transportemissionen in der Realität ablesen.

Die Linkziele enthalten höchstens Modellkennung, Portion, Wirkung und Ansicht. Beim Öffnen des Beispiels im Atlas werden keine Profildaten und keine Ernährungsprotokolle an Foodie übermittelt. Beide Apps rechnen lokal. Die französischen Ergebnistabellen werden beim Bauen verarbeitet. In der Atlas-App landen nur die Zahlen für Tomaten und die drei Bereichsstände.

## Quellen und Grenzen

- Frankreich · [ADEME 4.0](https://www.data.gouv.fr/datasets/agribalyse-4) mit [Gesamtwerten](https://data.ademe.fr/data-fair/api/v1/datasets/agribalyse-4-synthese/raw) und [Phasen](https://data.ademe.fr/data-fair/api/v1/datasets/agribalyse-4-detail-par-etape/raw) für 2.452 Modelle. Grundlage ist ein Kilogramm verzehrtes Lebensmittel auf dem französischen Markt. Foodie verwendet diese Ausgabe für alle regulären französischen Rechnungen.
- Rückblick · [ADEME 3.2](https://www.data.gouv.fr/datasets/agribalyse-synthese) mit [Gesamtwerten](https://data.ademe.fr/data-fair/api/v1/datasets/agribalyse-31-synthese/raw) und [Phasen](https://data.ademe.fr/data-fair/api/v1/datasets/agribalyse-31-detail-par-etape/raw) für 2.451 Modelle. Die technische Adresse enthält „31“. Die Ausgabe ist über die offizielle Datensatzseite und Dateiprüfsummen festgelegt. Diese Daten stehen nur für den Versionsvergleich bereit.
- Die veröffentlichten aggregierten Ergebnisdaten stehen unter der [Licence Ouverte](https://doc.agribalyse.fr/documentation/utiliser-agribalyse/precautions-et-conditions-dusage). Änderungen durch das Projekt sind Auswahl, deutsche Erläuterungen, Zuordnung und Umrechnung. Die Datenbank der zugrunde liegenden Prozesse ist kein Bestandteil der App. Die [ADEME-Methodik](https://doc.agribalyse.fr/documentation/les-donnees/methodologie-acv) erklärt auch, warum in den 4.0-Tabellen keine gewichtete Gesamtnote mehr steht. Aus den 16 Wirkungen errechne ich keine eigene Rangpunktzahl.
- Deutschland · [Reinhardt, Gärtner und Wagner, ifeu 2020](https://www.umweltbundesamt.de/system/files/medien/6232/dokumente/ifeu_2020_oekologische-fussabdruecke-von-lebensmitteln.pdf) mit Bezugsjahr 2019. Je Kilogramm Einkaufsgewicht bis zur Kasse. Foodie hat 25 passende und 40 angenäherte Klimaeinträge, davon 27 mit vier weiteren Ressourcenindikatoren. Drei eigene Näherungen über bestehende Kategorien werden separat ausgewiesen. Der deutsche Auszug liegt nur in Foodie. Materia bindet ihn über die geprüfte Schnittstelle und eine Prüfsumme ein. Der [deutsche Jahreswarenkorb](https://foodie.engert.me/umwelt.html#chain) des Umweltbundesamts ist eine eigene Berechnung für fünf Phasen. Ich addiere weder Länder noch Bilanzgrenzen.
- Nährwerte · [Bundeslebensmittelschlüssel 4.0](https://blsdb.de/download) und [Foodie-Einzelnachweise](https://github.com/bummsgeordy/Foodie/blob/main/LEBENSMITTEL.md). Eine Umweltzuordnung ändert weder Portionsgröße noch Nährstoffzusammensetzung.

## Was wird verbunden?

Der [Zuordnungsschlüssel](../materia/zuordnung-fr.json) enthält 70 Verweise auf 67 verschiedene französische Modelle. Drei Modellcodes werden doppelt verwendet, für Vollmilch, Naturjoghurt und das Sojadessert. Hinzu kommt als separates Lehrbeispiel [gekochte grüne Linse, 20587](https://agribalyse.ademe.fr/app/aliments/20587). Damit umfasst der Auszug **68 Modelle je Ausgabe**.

- 51 der 56 Einträge im Portionsvergleich sind für Vergleiche zugelassen. 38 davon sind reguläre Zuordnungen, 13 sind eigens gekennzeichnete Beispiele. „Passend“ bezeichnet die Zuordnung zur Lebensmittelart. Eine konkrete Packung ist damit nicht überprüft.
- Drei weitere Einträge zeigen ausschließlich im Detail das verwandte französische Beispiel je Kilogramm. Beim Sortieren, bei Portionsberechnungen, in Auswahllisten für die sechs Schritte und beim Export liefern sie keinen französischen Zahlenwert. Skyr und körniger Frischkäse bleiben ohne französische Zuordnung.
- Hinzu kommen 14 weitere vergleichbare Lebensmittel und zwei reine Detailhinweise außerhalb der neun Gruppen. Die Suche umfasst damit 65 freigegebene Foodie-Einträge plus grüne Linsen. Davon sind 41 reguläre Zuordnungen und 24 gekennzeichnete Beispiele. Für 26 von 119 Lebensmitteln gibt es weder einen verwendbaren deutschen noch einen französischen Klimawert. [Einzelfälle und Quellen](Umwelt-Prioritaet-4.md)
- Für [0,5 g schwarzen Pfeffer](https://foodie.engert.me/umwelt.html#chain;modell=38324&gramm=0.5&wirkung=carbon&vergleich=1) ergeben sich etwa 3,73 g CO₂e in Ausgabe 4.0 und 4,70 g in 3.2. Die Eingabe akzeptiert 0,1 bis 5.000 g mit höchstens zwei Nachkommastellen.

### Die 16 Entscheidungen

Der [vollständige Schlüssel](../materia/zuordnung-fr.json) enthält neben der Foodie-ID und dem BLS-Code den französischen Modellcode AGB und den Lebensmittelcode CIQUAL. Ein einzelner CIQUAL-Code genügt zur Unterscheidung von Varianten nicht. Namen, Zuordnung und Mengenbasis werden beim Import geprüft. Nur bei den zwei Produkten ohne BLS-Code ist zusätzlich der genaue Produktname Teil des Schlüssels.

| Foodie | Modell in beiden Ausgaben | Entscheidung und Grenze |
|---|---|---|
| Feta | [12061](https://agribalyse.ademe.fr/app/aliments/12061) | Beispiel aus Schafmilch. Der Nährwerteintrag legt die Milchart nicht fest. |
| Haferdrink ungesüßt | [18905](https://agribalyse.ademe.fr/app/aliments/18905) | Beispiel natur. Der Zuckerzusatz ist nicht gesondert erfasst. |
| Joghurt mit Magermilchpulver | [19593](https://agribalyse.ademe.fr/app/aliments/19593) | Naturjoghurt. Der Zusatz von Milchpulver bleibt unbewertet. |
| Laktosefreier Joghurt | [19593](https://agribalyse.ademe.fr/app/aliments/19593) | Dasselbe Grundmodell ohne eigene Laktosespaltung. |
| Lachs | [26036](https://agribalyse.ademe.fr/app/aliments/26036) | Nur Zuchtlachs, roh. |
| Dosenlinsen | [20510](https://agribalyse.ademe.fr/app/aliments/20510) | **Nur im Detail.** Gewürzt, abgetropft und in der Mikrowelle erwärmt. |
| Magerquark | [19644](https://agribalyse.ademe.fr/app/aliments/19644) | **Nur im Detail.** Fettfreier Fromage blanc kann anders hergestellt und konzentriert sein. |
| Pistazien | [15044](https://agribalyse.ademe.fr/app/aliments/15044) | Geröstete Pistazien. |
| Rinderhack | [6254](https://agribalyse.ademe.fr/app/aliments/6254) | Bei rund 16 % Fett im deutschen Eintrag dient die französische Stufe mit 15 % als Beispiel. |
| Rückensteak | [6111](https://agribalyse.ademe.fr/app/aliments/6111) | Französischer Zuschnitt Faux-filet, roh. |
| Angereicherter Sojadrink | [18901](https://agribalyse.ademe.fr/app/aliments/18901) | Mit Calcium. Vitamine und ungesüßte Rezeptur bleiben offen. |
| Räuchertofu | [20912](https://agribalyse.ademe.fr/app/aliments/20912) | Pfannenzubereitung, allgemeines Beispiel ohne Markenaussage. |
| Laktosefreie Vollmilch | [19024](https://agribalyse.ademe.fr/app/aliments/19024) | Pasteurisierte Vollmilch ohne eigene Laktosespaltung. Die Lieferung wechselt im Modell von ungekühlt zu gekühlt. |
| Sojajoghurt | [19693](https://agribalyse.ademe.fr/app/aliments/19693) | **Nur im Detail.** Beim Sojadessert sind Fermentation und Zuckerzusatz offen. |
| Trockene Erbsen | [20515](https://agribalyse.ademe.fr/app/aliments/20515) | Getrocknete Schälerbsen. |
| Sojadrink ungesüßt | [18900](https://agribalyse.ademe.fr/app/aliments/18900) | Beispiel natur, Zuckerzusatz offen. |

## So prüfe ich eine neue Ausgabe

1. Die vier offiziellen CSV-Dateien separat speichern. Mit `python3 materia/agribalyse.py ORDNER` gegen den [Auszug mit SHA-256-Prüfsummen](../materia/agribalyse.json) testen. Jede Änderung braucht eine neue Prüfung der Spalten, Einheiten, Quellen, Modellcodes und Nutzungsbedingungen. Nur nach Freigabe mit `--write` neu erzeugen.
2. [Materia](../materia/agribalyse.js) verknüpft die Umrechnung „Wert je Kilogramm × Gramm ÷ 1.000“ mit der Einheit jeder Wirkung. Sie gilt für den separat veröffentlichten Wert und jeden Schritt. Ein Anteil ist der Schritt geteilt durch die Summe der sechs Schritte. Eine fehlende oder doppelte Zeile stoppt den Import.
3. Phasensumme und veröffentlichter Wert können abweichen. Die größte relative Abweichung im Auszug beträgt rund 3,39 % bei Wasser im Haferdrink 3.2, in 4.0 rund 0,43 % bei Überdüngung an Land für Fromage blanc. Ab mehr als 1 % nennt die Ansicht beide Zahlen. Diese Grenze ist eine redaktionelle Lesehilfe. Bei einem negativen Beitrag in einer sichtbaren Ausgabe erscheinen die Werte auf derselben Skala mit Nulllinie und ohne Prozentanteile. Im Auszug sind 12 Kombinationen aus Modell und Wirkung in 3.2 und 26 in 4.0 betroffen. Ein Minus belegt für sich keinen Umweltvorteil.
4. Die Qualitätszahl DQR (Data Quality Ratio) reicht von 1 bis 5. Kleinere Werte stehen für bessere Daten. Ab 3 gibt Foodie einen vorsorglichen Hinweis. Weder der Schwellenwert noch die Qualitätszahl ist ein Vertrauensintervall. Wie gut das französische Beispiel zum deutschen Lebensmittel passt, wird gesondert beurteilt.
5. `node materia/bereiche.cjs`, `node materia/test.cjs` und `python3 build.py --test --quellen` ausführen. Foodie nur explizit importieren, dann `npm run build` und `npm test` sowie `node src/materia/umwelt-web.cjs`. Abschließend `node abgleich-foodie.cjs` im Atlas. Bei Warnungen zu Modell oder Daten erst Originaldaten klären und das betroffene Beispiel bis dahin offenlassen.

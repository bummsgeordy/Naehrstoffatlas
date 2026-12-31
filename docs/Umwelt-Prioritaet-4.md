# Umweltmodelle für die 43 bisher offenen Lebensmittel

Stand 31. Dezember 2026 · [Foodie testen](https://foodie.engert.me/umwelt.html#chain;modell=38324&gramm=0.5&wirkung=carbon&vergleich=1) · [Daten und Methode](Umwelt.md) · [Zuordnungsschlüssel](../materia/zuordnung-fr.json)

Von den 43 Lücken lassen sich 17 für einen Klimavergleich schließen. Drei französische Modelle passen direkt zur Lebensmittelart und Zubereitung. Bei elf weiteren beschreibe ich die konkrete Modellvariante. Drei deutsche Näherungen gelten nur fürs Klima. Zwei verwandte Modelle lassen sich im Detail ansehen. Für die übrigen 24 fehlen geeignete Daten.

**93 von 119** Lebensmitteln haben damit mindestens einen vergleichbaren Klimawert. Von 65 deutschen und 65 französischen Zuordnungen betreffen 37 dieselben Lebensmittel. Es bleiben 26 ohne Vergleichswert, einschließlich der beiden neuen Detailfälle. Fehlende Werte bleiben leer. Eine Null würde fälschlich aussagen, dass keine Emissionen entstehen.

## Wie liest du die Tabellen?

- Der Lebensmittelname führt zum Bundeslebensmittelschlüssel oder zur Produktbeschreibung. Die Nummer in der ersten Spalte bezeichnet die fachliche Einzelentscheidung dieser Runde. Ein Strich kennzeichnet die eindeutigen Fälle.
- Frankreich rechnet bis zum Verzehr, einschließlich der angegebenen Zubereitung. [AGRIBALYSE 4.0](https://www.data.gouv.fr/datasets/agribalyse-4) liefert die aktuellen Werte. Für den Rückblick nutze ich [3.2](https://www.data.gouv.fr/datasets/agribalyse-synthese). Maßgeblich sind die hinterlegten Ergebnisdateien, auch wenn sich die verlinkte Modellseite ändert.
- Deutschland rechnet bis zur Supermarktkasse je Einkaufsgewicht. Die Verweise führen zur Tabelle und Zeile im [ifeu-Bericht](https://www.umweltbundesamt.de/system/files/medien/6232/dokumente/ifeu_2020_oekologische-fussabdruecke-von-lebensmitteln.pdf). Die drei [eigenen Näherungen](https://github.com/bummsgeordy/Foodie/blob/main/src/materia/klima-beispiele.json) verwenden bereits erfasste Kategorien. Bei Seitami gilt der Ersatz für die ganze Portion. Mit nur 79 % des Gewichts würde man die übrigen Zutaten aus der Rechnung streichen. Alle drei Fälle lassen sich in Foodie mit „Ohne Ersatzwerte“ ausschließen.
- Vergleiche innerhalb eines Modells. Die Zahlen erlauben keine Aussage über einzelne Hersteller. Für eine andere Zubereitung oder für dieselbe Menge vor und nach dem Garen brauchst du eigene Daten.

## Direkte Zuordnungen · 3

| Fall | Lebensmittel | Grundlage | Einordnung |
|---:|---|---|---|
| – | [Basilikum, frisch](https://blsdb.de/food?foodId=38178) | [11033 · Basilikum, frisch](https://agribalyse.ademe.fr/app/aliments/11033) | Lebensmittelart und Zubereitung stimmen überein. |
| – | [Ingwer](https://blsdb.de/food?foodId=38957) | [11074 · Ingwerwurzel, roh](https://agribalyse.ademe.fr/app/aliments/11074) | Lebensmittelart und Zubereitung stimmen überein. |
| – | [Hähnchenbrustfilet · Ofen](https://blsdb.de/food?foodId=41493) | [36018 · Hähnchenbrustfilet ohne Haut, Ofen](https://agribalyse.ademe.fr/app/aliments/36018) | Lebensmittelart und Zubereitung stimmen überein. |

## Französische Beispiele mit Einschränkung · 11

| Fall | Lebensmittel | Grundlage | Einordnung |
|---:|---|---|---|
| 1 | [Weiße Bohnen · d’aucy, Dose](https://daucy.de/sortiment/weisse-bohnen) | [20511 · Weiße Bohnen aus der Dose, abgetropft und erwärmt](https://agribalyse.ademe.fr/app/aliments/20511) | Das Modell rechnet mit Erwärmen in der Mikrowelle. Es gilt für die abgetropfte Portion und beschreibt keine bestimmte Marke. |
| 2 | [BIO Curry mild, Gewürzmischung](https://foodieandfriends.de/products/currymild) | [11005 · Currypulver, allgemein](https://agribalyse.ademe.fr/app/aliments/11005) | Mischungsverhältnis und Bio-Anbau sind im Modell nicht ausgewiesen. Das Beispiel beschreibt keine bestimmte Marke. |
| 3 | [Pfeffer, schwarz](https://blsdb.de/food?foodId=38324) | [11015 · Schwarzer Pfeffer, gemahlen](https://agribalyse.ademe.fr/app/aliments/11015) | Der deutsche Eintrag bezeichnet getrockneten Pfeffer und lässt den Mahlgrad offen. |
| 4 | [Senf, mittelscharf](https://blsdb.de/food?foodId=38318) | [11013 · Senf, allgemein](https://agribalyse.ademe.fr/app/aliments/11013) | Die genaue Rezeptur und der Schärfegrad sind im Modell offen. |
| 5 | [Hähnchenoberkeule mit Haut · Ofen](https://blsdb.de/food?foodId=42020) | [36004 · Hähnchenkeule mit Haut, Ofen](https://agribalyse.ademe.fr/app/aliments/36004) | Für den Oberschenkel dient die ganze Keule mit Haut als Beispiel. Wiege den gegarten essbaren Teil ohne Knochen. |
| 6 | [Putenbrust ohne Haut · Pfanne](https://blsdb.de/food?foodId=42372) | [36306 · Putenschnitzel, Pfanne](https://agribalyse.ademe.fr/app/aliments/36306) | Das unpanierte Schnitzel dient als Beispiel für die gegarte Brust. Der genaue Zuschnitt bleibt offen. Der englische Modellname nennt Salz. |
| 7 | [Lachs · Ofen](https://blsdb.de/food?foodId=41398) | [26230 · Zuchtlachs, Ofen](https://agribalyse.ademe.fr/app/aliments/26230) | Das Modell gilt für Zuchtlachs. Für Wildlachs ist die Umweltwirkung hier offen. |
| 9 | [Rinderhack · Pfanne](https://blsdb.de/food?foodId=45117) | [6255 · Rinderhacksteak, 15 % Fett, Pfanne](https://agribalyse.ademe.fr/app/aliments/6255) | Die 15 % bezeichnen die Fettstufe des Modells. Die rund 22 g Fett je 100 g in Foodie beziehen sich auf das gebratene Hack. In 4.0 haben alle vier Fettstufen dieselben Umweltwerte für das fertige Hacksteak. |
| 10 | [Rindersteak, Rücken · Pfanne](https://blsdb.de/food?foodId=41307) | [6110 · Rückensteak vom Rind, Pfanne](https://agribalyse.ademe.fr/app/aliments/6110) | Das französische Faux-filet ist ein Beispiel für den Rückenzuschnitt. Im Namen steht auch Grillen, für die Rechnung gilt die Pfanne. |
| 11 | [Rindersteak, Rücken · Ofen](https://blsdb.de/food?foodId=42627) | [6105 · Rückensteak vom Rind, Ofen](https://agribalyse.ademe.fr/app/aliments/6105) | Das französische Faux-filet ist ein Beispiel für den Rückenzuschnitt. Die Portion wird nach dem Garen gewogen. |
| 19 | [Jodsalz](https://blsdb.de/food?foodId=38763) | [11058 · Jodsalz ohne Fluoridzusatz](https://agribalyse.ademe.fr/app/aliments/11058) | Das Modell gilt für weißes Speisesalz mit Jod. Weitere Zusätze sind im deutschen Eintrag nicht spezifiziert. |

## Deutsche Klima-Näherungen · 3

| Fall | Lebensmittel | Grundlage | Einordnung |
|---:|---|---|---|
| 13 | [Seidentofu](https://blsdb.de/food?foodId=37936) | [ifeu 3-25 · Tofu](https://www.umweltbundesamt.de/system/files/medien/6232/dokumente/ifeu_2020_oekologische-fussabdruecke-von-lebensmitteln.pdf#page=14) | Tofu allgemein, Wassergehalt und Ausbeute von Seidentofu können abweichen. Das französische Modell beschreibt Naturtofu aus der Mikrowelle. Wassergehalt und Ausbeute bei Seidentofu können abweichen. |
| 14 | [Körniger Frischkäse](https://blsdb.de/food?foodId=38681) | [ifeu 2-10 · Käse, Frischkäse](https://www.umweltbundesamt.de/system/files/medien/6232/dokumente/ifeu_2020_oekologische-fussabdruecke-von-lebensmitteln.pdf#page=11) | Frischkäse allgemein, der Milcheinsatz für fettarmen körnigen Frischkäse kann abweichen. Für die körnige Variante mit wenig Fett fehlt ein französisches Modell mit vergleichbarer Herstellung. |
| 18 | [Seitanaufschnitt · Wheaty Seitami](https://www.wheaty.de/produkt/vegane-salami/) | [ifeu 3-22 · Seitan](https://www.umweltbundesamt.de/system/files/medien/6232/dokumente/ifeu_2020_oekologische-fussabdruecke-von-lebensmitteln.pdf#page=14) | Seitan allgemein für die gesamte Portion, weitere Zutaten und Verarbeitung des Aufschnitts mit 79 % Seitan sind offen. Das französische Modell beschreibt Seitan aus der Pfanne. Es erfasst die Rezeptur des kalten Aufschnitts mit 79 % Seitan nicht. |

## Nur zur Einordnung im Detail · 2

| Fall | Lebensmittel | Grundlage | Einordnung |
|---:|---|---|---|
| 8 | [Lachs · Gedünstet](https://blsdb.de/food?foodId=42704) | [26038 · Lachs, gedämpft laut Produktname](https://agribalyse.ademe.fr/app/aliments/26038) | Die Berechnung verwendet einen Ofen. Auch Dünsten und Dämpfen unterscheiden sich. Für gedünsteten Lachs bleibt der Wert offen. |
| 17 | [Alpro Skyr-Alternative ohne Zucker](https://www.alpro.com/de-de/products/plant-based-alternative-to-yogurt/skyr-style-unsweetened-400g) | [19693 · Sojadessert natur, gekühlt](https://agribalyse.ademe.fr/app/aliments/19693) | Das Dessert bildet weder die Konzentration von 15,7 % Sojabohnen noch die Herstellung der Skyr-Alternative verlässlich ab. |

## Ohne ausreichende Grundlage · 24

| Fall | Lebensmittel | Grundlage | Einordnung |
|---:|---|---|---|
| 12 | [Rindersteak, Rücken · Grill](https://blsdb.de/food?foodId=39798) | Offen | Die Modelle nennen Grillen, rechnen beim Faux-filet aber mit der Pfanne und beim Rumpsteak mit dem Ofen. Siehe [6110](https://agribalyse.ademe.fr/app/aliments/6110) und [6207](https://agribalyse.ademe.fr/app/aliments/6207). |
| 15 | [Skyr natur](https://blsdb.de/food?foodId=38683) | Offen | Wie viel Milch für den konzentrierten Skyr nötig ist, bleibt im Modell für Fromage blanc offen. |
| 16 | [Dinkelvollkornbrötchen](https://blsdb.de/food?foodId=39608) | Offen | Vollkornbrot aus Weizen bildet weder das Dinkelmehl noch die Brötchenform verlässlich ab. |
| – | [Billie Green Salami Baguette-Style](https://billie-green.com/de/produkte/vegane-salami-baguette-style) | Offen | Der Aufschnitt aus Weizengluten, Pflanzenprotein und Kokosfett lässt sich weder mit reiner Weizenwurst noch mit Fleischsalami abbilden. |
| – | [EDEKA Bio Linsenwaffeln](https://www.edeka.de/sortiment/4311501004920/) | Offen | Für die Verarbeitung der Linsen zu Waffeln fehlt ein Modell. Die Bilanz trockener Linsen reicht dafür nicht aus. |
| – | [Seeberger Fava-Mix](https://www.rewe.de/shop/p/seeberger-crunchy-fava-snack-gesalzen-vegan-125g/8888910) | Offen | Für den gerösteten Mix aus Ackerbohnen, Mandeln und Kichererbsen fehlt eine passende Bilanz der Mischung und Verarbeitung. |
| – | [KoRo Favabohnen Jalapeño](https://www.korodrogerie.de/geroestete-favabohnen-jalapeno-500-g) | Offen | Das Modell für getrocknete Ackerbohnen erfasst die Verarbeitung mit Öl und Gewürzen nicht. |
| – | [Linsenpasta · dmBio, trocken](https://www.dm.de/p/d/1517830/dmbio-nudeln-fusilli-aus-roten-linsen) | Offen | Das Modell für Weizennudeln passt nicht zu Linsenpasta. Trockene Linsen erfassen die Verarbeitung zur Nudel ebenfalls nicht. |
| – | [KoRo Kichererbsen, geröstet](https://www.korodrogerie.de/kichererbsen-geroestet-und-gesalzen-1-kg) | Offen | Rösten und Salzen des Snacks fehlen im Modell für trockene Kichererbsen. |
| – | [KoRo schwarze Sojabohnen, geröstet](https://www.korodrogerie.de/geroestete-und-gesalzene-schwarze-sojabohnen-750-g) | Offen | Das Modell für ganze Sojabohnen bildet die schwarze Sorte und das Rösten mit Salz nicht gesondert ab. |
| – | [Bohnenaufstrich · Nabio Bayerische Art](https://www.rewe.de/shop/p/nabio-bio-aufstrich-bayerische-art-vegan-135g/9963469) | Offen | Der Aufstrich enthält nur 23 % weiße Bohnen. Öl, Kerne und Verarbeitung fehlen im Bohnenmodell. |
| – | [Erbsendrink · vly Ungesüsst](https://www.vlyfoods.com/products/ungesuesst) | Offen | Ein ungesüßter Drink aus Erbsenprotein hat eine andere Rezeptur als Sojadrink. Für die Menge in Millilitern fehlt zudem eine belastbare Umrechnung. |
| – | [Erbsenproteinisolat · nu3](https://www.shop-apotheke.com/fitness/8101157/nu3-premium-vegan-protein-erbse.htm) | Offen | Für die Gewinnung und Trocknung des isolierten Erbsenproteins fehlt ein passendes Modell. |
| – | [Sojaproteinisolat · Bulk, aromatisiert](https://www.bulk.com/de/products/soja-protein-isolat-90-de/bpb-spi9-0000?o=MTc5LTI1LDE3OC02OTI%3D) | Offen | Texturiertes Sojaprotein ist ein anderes Produkt als aromatisiertes Isolat. Für dessen Herstellung fehlt ein Modell. |
| – | [Molkenprotein · Naduria, neutral](https://naduria.de/products/bio-whey-protein-neutral-300g) | Offen | Für die Gewinnung, Aufkonzentrierung und Trocknung des Molkenproteins fehlt ein passendes Modell. |
| – | [Erbsenmehl](https://blsdb.de/food?foodId=38960) | Offen | Für das Mahlen der Erbsen und die Ausbeute fehlt ein passendes Modell. Kichererbsenmehl ist ein anderes Produkt. |
| – | [Schweinefilet, Medaillon · Grill](https://blsdb.de/food?foodId=39343) | Offen | Das Modell für gegartes Schweinefilet rechnet mit dem Ofen. Für ein gegrilltes Medaillon fehlt der Wert. |
| – | [Schweinefilet, Medaillon · Pfanne](https://blsdb.de/food?foodId=39702) | Offen | Das Modell für gegartes Schweinefilet rechnet mit dem Ofen. Für ein Medaillon aus der Pfanne fehlt der Wert. |
| – | [Hähnchenbrustfilet · Gekocht](https://blsdb.de/food?foodId=41255) | Offen | Das Modell für gegartes Brustfilet rechnet mit dem Ofen. Für Kochen in Wasser fehlt ein passender Wert. |
| – | [Hähnchenbrustfilet · Grill](https://blsdb.de/food?foodId=41675) | Offen | Das Modell für gegartes Brustfilet rechnet mit dem Ofen. Der Grill ist damit nicht erfasst. |
| – | [Hähnchenbrustfilet · Pfanne](https://blsdb.de/food?foodId=42636) | Offen | Das Modell für gegartes Brustfilet rechnet mit dem Ofen. Die Zubereitung in der Pfanne ist damit nicht erfasst. |
| – | [Rinderhack · Grill](https://blsdb.de/food?foodId=44480) | Offen | Alle vier gegarten Hacksteaks im Modell werden in der Pfanne zubereitet. Grillen ist nicht gesondert erfasst. |
| – | [Bratwurst, mittelgrob · Grill](https://blsdb.de/food?foodId=46038) | Offen | Die mittlere Körnung und das Grillen sind nicht gemeinsam erfasst. Eine im Ofen erhitzte französische Wurst ist dafür kein passender Ersatz. |
| – | [Hackfleisch, Rind & Schwein · Pfanne](https://blsdb.de/food?foodId=46093) | Offen | Die französischen Hacksteaks bestehen aus Rind. Für gebratenes gemischtes Hack fehlen die passende Mischung und die Garverluste. |

## Wann lohnt sich eine neue Prüfung?

Bei einem neuen Datensatz prüfe ich zuerst Rezeptur, Bezugsgewicht und Zubereitung, dann den Modellcode und die Phasentabelle. So heißt [Lachs 26038](https://agribalyse.ademe.fr/app/aliments/26038) im Produktnamen gedämpft, obwohl die Berechnung den Ofen verwendet. Ebenso wenig lässt sich aus einem Pfannenmodell ein Klimavorteil des Grillens ableiten. Bei späteren Änderungen sind die [Regressionstests](../materia/test-umwelt.cjs), die vier [Originaldateien](../materia/agribalyse.py) und der [Vergleich beider Apps](../abgleich-foodie.cjs) erneut zu prüfen.

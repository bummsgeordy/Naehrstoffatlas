# Ernährung im Alltag · Stand 0.28.1

[Drei fachlich abgenommene Abschnitte](Ernaehrung-und-Aufnahme.md) ergänzen die Abschnitte zu Mangelernährung und Verdauung um konkrete Beispiele sowie einen eigenen Abschnitt zur Ernährung nach Magenoperationen.

## Wie lese ich die Beispiele?

In [45 Wissensthemen](https://naehrstoffatlas.engert.me/#wissen) findest du jeweils ein Beispiel. Die Portionen sind Rechengrößen. Sie verändern weder dein Protokoll noch die Empfehlungen für dein Profil.

- Für 38 Themen rechnet Materia mit dem essbaren Anteil aus dem [Bundeslebensmittelschlüssel 4.0](https://blsdb.de/download). Der Schlüssel steht jeweils neben dem Ergebnis. Der Atlas zeigt die vorliegende Lebensmittelvariante, einschließlich Garmethode und Anreicherung, wo angegeben.
- Beim Eiweißanteil bleibt die Eiweißmenge konstant und die Energie ändert sich. Bei Linolsäure lese ich das einzelne Fettsäurefeld aus. Die [Cholinportion](https://ods.od.nih.gov/factsheets/Choline-HealthProfessional/) ist ein gesondertes amerikanisches Beispiel. Bei Fasertypen, Transfetten, Selen und Fluorid erkläre ich Eigenschaften oder Datenlücken.
- [100 kcal im Vergleich](https://naehrstoffatlas.engert.me/#faq-dichte) · 100 × 100 geteilt durch den Brennwert je 100 g ergibt die Menge in Gramm. Die übrigen Werte berechne ich vor der Rundung mit genau dieser Menge. [Nährstoffdichte](https://pubmed.ncbi.nlm.nih.gov/16210699/) und [Lebensmittelauswahl](https://www.dge.de/gesunde-ernaehrung/gut-essen-und-trinken/dge-empfehlungen/) beantworten unterschiedliche Fragen.

## Wo finde ich welches Thema?

| Im Atlas | Einordnung und Ausgangsquellen |
|---|---|
| [Verdauung](https://naehrstoffatlas.engert.me/#faq-aufnahme) | [Stationen der Verdauung](https://www.niddk.nih.gov/health-information/digestive-diseases/digestive-system-how-it-works), [Aufnahme von Vitamin B12](https://ods.od.nih.gov/factsheets/VitaminB12-HealthProfessional/) und [Bauchspeicheldrüse](https://espen.org/files/ESPEN-Guidelines/ESPEN_guideline_on_Clinical_Nutrition_in_acute_and_chronic_pancreatitis.pdf) |
| [Darmbakterien](https://naehrstoffatlas.engert.me/#faq-darm) | Begriffe nach den Konsensberichten zu [Präbiotika](https://pubmed.ncbi.nlm.nih.gov/28611480/), [Probiotika](https://pubmed.ncbi.nlm.nih.gov/24912386/) und [Synbiotika](https://pubmed.ncbi.nlm.nih.gov/32826966/). [Beta-Glucan aus Hafer](https://pubmed.ncbi.nlm.nih.gov/25411276/) als konkretes Beispiel im Wissen zu Faserarten. |
| [Proteine](https://naehrstoffatlas.engert.me/#faq-qualitaet) und [Kohlenhydrate](https://naehrstoffatlas.engert.me/#kohlenhydrate) | [Biologische Wertigkeit](https://www.fao.org/4/m2835e/m2835e00.htm), Verdaulichkeit einzelner Aminosäuren, [glykämische Last](https://glycemicindex.com/faqs/) und [Sport](https://www.dge.de/wissenschaft/stellungnahmen-und-positionspapiere/kohlenhydrate-in-der-sporternaehrung/). |
| [Fettsäuren](https://naehrstoffatlas.engert.me/#fettsaeuren) und [Omega-3](Omega-3.md) | Vergleich von vier Ölen. [EFSA zu Fettsäuren](https://doi.org/10.2903/j.efsa.2010.1461) und [Studien zu Linolsäure](https://pubmed.ncbi.nlm.nih.gov/28752873/). Der persönliche Daumen bleibt getrennt von Fachgesellschaften und Sicherheitsangaben. |
| [Milch und Pflanzendrinks](https://naehrstoffatlas.engert.me/#faq-calcium) | Je 200 g, [Anreicherung und Nährstoffgehalte](https://www.dge.de/gesunde-ernaehrung/faq/pflanzliche-milchalternativen/). Bei [Beschwerden](https://naehrstoffatlas.engert.me/#faq-allergie) sind Milchzuckerunverträglichkeit, Allergie und Zöliakie zu unterscheiden. |
| [Schwangerschaft und Stillzeit](https://naehrstoffatlas.engert.me/#faq-schwangerschaft) | Energie, Folat, Jod, Eisen und DHA nach DGE/ÖGE. [Persönlicher Vergleich](Lebensphasen.md) ab 0.27.0. Die Originaltabellen und Empfehlungen zu Präparaten, Koffein und Infektionsschutz stehen bei der jeweiligen Angabe. [Beispiel DHA](https://www.gesund-ins-leben.de/fuer-fachkreise/familien-vor-und-in-der-schwangerschaft/handlungsempfehlungen/supplemente/supplement-dha/). |
| [Ungewollter Gewichtsverlust](https://naehrstoffatlas.engert.me/#faq-gewicht) | [Mangelernährung](https://pubmed.ncbi.nlm.nih.gov/40222089/), [Grenzen von Albumin](https://pubmed.ncbi.nlm.nih.gov/33125793/) und [Risiken beim Wiedereinstieg](https://www.nice.org.uk/guidance/cg32/chapter/Recommendations). Bei erheblichen Einschränkungen ist eine individuelle medizinische Beurteilung notwendig. |

## Fachliche Grenzen

Der Atlas richtet sich an Erwachsene. Referenzwerte für gesunde Gruppen reichen zur Planung bei akuter Erkrankung, Dialyse, künstlicher Ernährung oder nach langer Nahrungskarenz nicht aus. Deshalb enthalten die Beispiele keine Dosierungen für Infusionen, Sondenkost, Medikamente oder den klinischen Kostaufbau. Auch aus verminderter Aufnahme oder zusätzlichen Verlusten entsteht kein pauschaler Korrekturfaktor.

Die Quelldaten für diese Erläuterungen stehen in [alltagswissen.js](../alltagswissen.js) und [ernaehrungswissen.js](../ernaehrungswissen.js). Die Tests T-ALLTAG und T-OMEGA prüfen die Berechnungen, Erreichbarkeit und Unabhängigkeit vom Profil. Für die laufende Quellenpflege gibt es das [Register](quellen.json).

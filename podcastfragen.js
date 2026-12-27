// Die Folgen geben die Fragen vor. Im Verzeichnis der Originalquellen stehen getrennt davon die Belege.
const listening={
 bikman:['The Metabolic Classroom · Ben Bikman über Muskelaufbau und Diabetes','https://podcasts.apple.com/us/podcast/can-muscle-building-amino-acids-cause-diabetes/id1553952528?i=1000807442174'],
 kitchen:['Dirt to Dinner · Samenöle in der Küche','https://podcasts.apple.com/us/podcast/the-truth-behind-the-internets-most-controversial/id1641167685?i=1000806645628'],
 kitchenText:['Begleitartikel zur Folge','https://dirt-to-dinner.com/are-seed-oils-bad-for-you/']
}
const bcaaSources={
 aaBlood:['Wang 2011 · Blutwerte','https://pubmed.ncbi.nlm.nih.gov/21423183/'],
 aaFood:['Zheng 2016 · drei US-Studien','https://pubmed.ncbi.nlm.nih.gov/27413102/'],
 aaPooled:['Wang 2025 · Ernährung und Diabetesrisiko','https://pmc.ncbi.nlm.nih.gov/articles/PMC12269111/'],
 aaSun:['de la O 2025 · spanische Studie','https://pubmed.ncbi.nlm.nih.gov/41153840/'],
 aaMuscle:['Gelfand und Barrett 1987 · Muskelabbau','https://pubmed.ncbi.nlm.nih.gov/3298320/'],
 aaInsulin:['Møller 2025 · Insulinwirkung','https://pubmed.ncbi.nlm.nih.gov/40404819/'],
 aaErratum:['Korrektur der Einheit 2026','https://pmc.ncbi.nlm.nih.gov/articles/PMC13109163/'],
 aaPowder:['Woo 2019 · Blutzucker','https://pubmed.ncbi.nlm.nih.gov/31005973/'],
 aaLeucine:['Churchward-Venne 2012 · Leucin und Muskelaufbau','https://pmc.ncbi.nlm.nih.gov/articles/PMC3424729/'],
 aaHours:['Jackman 2017 · nach dem Training','https://pubmed.ncbi.nlm.nih.gov/28638350/'],
 aaTraining:['Martinho 2022 · 24 Studien im Sport','https://pubmed.ncbi.nlm.nih.gov/36235655/']
}
const seedOilSources={
 oilGuide:['DGE · Pflanzliche Öle','https://www.dge.de/gesunde-ernaehrung/gut-essen-und-trinken/pflanzliche-oele'],
 oilLdl:['Schwingshackl 2018 · Blutfette','https://pubmed.ncbi.nlm.nih.gov/30006369/'],
 oilEvents:['Steen 2026 · Herz und Kreislauf','https://pubmed.ncbi.nlm.nih.gov/41397264/'],
 oilReview:['Clemente-Suárez 2026 · Samenöle','https://pubmed.ncbi.nlm.nih.gov/43092919/'],
 oilCooking:['Verbraucherzentrale · Braten und Erhitzen','https://www.verbraucherzentrale.de/wissen/lebensmittel/gesund-ernaehren/speiseoele-welche-eignen-sich-fuer-was-38811'],
 oilTime:['Aniołowska 2016 · Bratdauer','https://pmc.ncbi.nlm.nih.gov/articles/PMC4711448/'],
 oilTest:['Liu 2023 · Messungen in Ölen','https://pmc.ncbi.nlm.nih.gov/articles/PMC10412762/'],
 oilLaw:['Extraktionslösungsmittelverordnung · Anlage 3','https://www.gesetze-im-internet.de/elv/anlage_3.html'],
 oilHexane:['EFSA · Bewertung von Hexan','https://www.efsa.europa.eu/en/topics/extraction-solvents']
}
const questionSources=[['Aminosäuren und Diabetes · BCAA',bcaaSources],['Samenöle und Braten',seedOilSources]]
Object.assign(src,bcaaSources,seedOilSources)
const readingLinks=(...ids)=>`<span class="kRefs">${ids.map(cite).join('')}</span>`
const bcaaQuestion='Können BCAA Typ-2-Diabetes verursachen?'
const oilQuestion='Sind Samenöle gesund? Welches Öl passt in die Pfanne?'
const podcastRoutes=[
 ['faq-bcaa',bcaaQuestion,'BCAA BCAAs verzweigtkettige Aminosäuren branched chain amino acids Leucin Isoleucin Valin Diabetes Insulin Muskelaufbau Krafttraining Pulver Eiweiß Protein Linsen Joghurt Podcast Ben Bikman The Metabolic Classroom'],
 ['faq-samenoele',oilQuestion,'Samenöl Samenöle Saatenöl seed oils gesunde Fette Fett Pflanzenöl Linolsäure Omega 6 Entzündung Bratöl Rapsöl Sonnenblumenöl Braten Rauchpunkt Hexan Pfanne Herz Podcast Dirt to Dinner']
]
const bcaaLink=()=>jump('faq-bcaa','Aminosäuren und Diabetes')
const oilsLink=()=>jump('faq-samenoele','Samenöle und Braten')

function bcaaAnswer(){
 return textBlock(bcaaQuestion,`<p><b>Für BCAA aus Lebensmitteln ist das nicht belegt.</b> Die drei verzweigtkettigen Aminosäuren (BCAA) Leucin, Isoleucin und Valin sind lebenswichtige Eiweißbausteine. Sie stecken etwa in Linsen und Joghurt.</p>
 <p>Wer nüchtern <b>mehr BCAA im Blut</b> hatte, erkrankte in Studien später häufiger an Typ-2-Diabetes. Die Werte hängen auch davon ab, wie der Körper die Aminosäuren verarbeitet. Daraus allein ergibt sich kein Grund, eiweißreiche Lebensmittel zu meiden.</p>
 <p><b>Leucin regt den Aufbau von Muskeleiweiß an.</b> Dafür braucht dein Körper alle unentbehrlichen Aminosäuren. Wenn du Krafttraining machst und genug Eiweiß isst, ist unklar, ob BCAA-Pulver zusätzlich hilft. Wie sich solche Präparate langfristig auf das Diabetesrisiko auswirken, ist offen.</p>
 <details class="kCites" id="bcaaPortion"><summary>Wie viel steckt in Linsen und Joghurt?</summary>
 ${exampleTable('Aminosäuren · Näherungswerte je 150 g','Lebensmittel',[['H730132','Linsen, gekocht'],['M141300','Naturjoghurt']],150,[['Leucin<br>g','LEU',1],['Isoleucin<br>g','ILE',1],['Valin<br>g','VAL',1]])}
 <p>Die Werte zeigen, was du mit dem Essen aufnimmst. Aus der Portion lässt sich weder ein Blutwert noch dein Diabetesrisiko ablesen. Die Angaben für die Linsen sind aus einem Rezept berechnet, die für den Joghurt gemessen.</p>
 </details>
 <details class="kCites" id="bcaaStudien"><summary>Ben Bikmans Erklärung und die Studien dazu</summary>
 <p><b>Im Blut.</b> Die Framingham-Studie untersuchte, wer in den zwölf Jahren nach der Blutabnahme Diabetes entwickelte. Die häufig zitierte Risikoschätzung bezog sich auf die Blutwerte von Isoleucin, Phenylalanin und Tyrosin. Von diesen dreien gehört nur Isoleucin zu den BCAA. ${readingLinks('aaBlood')}</p>
 <p><b>Im Muskel.</b> Insulin bremst den Abbau von Muskeleiweiß. Bikman vermutet, dass bei schwächerer Insulinwirkung mehr Aminosäuren aus den Muskeln ins Blut gelangen. In Versuchen senkte Insulin die BCAA im Blut bei Menschen mit Typ-2-Diabetes weniger stark als bei Menschen mit normalem Zuckerstoffwechsel. Welchen Anteil daran der Muskelabbau hat, bleibt offen. ${readingLinks('aaMuscle','aaInsulin','aaErratum')}</p>
 <p><b>Im Essen.</b> Drei US-Studien fanden bei höherer Zufuhr etwas häufiger Diabetes. In einer gemeinsamen Auswertung mehrerer Studien und in einer späteren spanischen Studie war der Zusammenhang unklar. Auch die Lebensmittel und die übrige Ernährung können sich unterscheiden. ${readingLinks('aaFood','aaPooled','aaSun')}</p>
 <p><b>Als Pulver.</b> Zwölf Menschen mit erhöhtem Diabetesrisiko testeten je vier Wochen BCAA und ein Vergleichsprodukt. Ihr Zuckerstoffwechsel verschlechterte sich unter BCAA nicht eindeutig. Für Aussagen über spätere Erkrankungen war der Versuch zu kurz. ${readingLinks('aaPowder')}</p>
 <p><b>Beim Training.</b> Zehn trainierte Männer bildeten in den vier Stunden nach dem Krafttraining mit BCAA mehr Muskeleiweiß als mit einem Scheinpräparat. Ob Muskeln dadurch über Monate stärker wachsen, lässt sich daraus nicht ableiten. GlaxoSmithKline Healthcare unterstützte den Versuch finanziell. ${readingLinks('aaLeucine','aaHours','aaTraining','athlete')}</p>
 </details>
 <p class="small">Hörtipp auf Englisch · ${link(listening.bikman[1],listening.bikman[0])}</p>`,'faqBcaa')
}

function seedOilAnswer(){
 return `<p><b>Fürs Herz zählt, was du ersetzt.</b> Mit Raps- oder Sonnenblumenöl statt Butter nimmst du bei gleicher Energie weniger gesättigte Fettsäuren auf. Das kann das LDL-Cholesterin im Blut senken. Für eine pauschale Warnung vor Ölen aus Samen gibt es keinen guten Beleg.</p>
 <p><b>Für die Pfanne</b> eignen sich raffiniertes Rapsöl und Sonnenblumenöl, das als Bratöl gekennzeichnet ist. Wenn das Öl raucht, ist es zu heiß. Verwende Leinöl kalt, etwa im Salat.</p>
 <p><b>Fördert Omega-6 Entzündungen?</b> Dein Körper braucht die Omega-6-Fettsäure Linolsäure. In kontrollierten Studien stiegen die untersuchten Entzündungswerte bei höherer Zufuhr im Mittel nicht eindeutig an.</p>
 <p>${jump('fettsaeuren','Butter und Öl vergleichen')}</p>
 <details class="kCites" id="oelStudien"><summary>Herzgesundheit und Entzündungen</summary>
 <p>Eine Auswertung von 54 Studien fand mit Raps- oder Sonnenblumenöl anstelle von Butter niedrigere Werte für das LDL-Cholesterin. LDL steht für Lipoprotein geringer Dichte. Es transportiert Cholesterin im Blut. Wie viele Herzinfarkte sich mit einem bestimmten Öl verhindern lassen, wissen wir daraus nicht. ${readingLinks('oilLdl','oilReview')}</p>
 <p>Eine Auswertung von 17 Studien zu gesättigten Fetten schätzt den Nutzen für Menschen mit niedrigem Herz-Kreislauf-Risiko über fünf Jahre als gering ein. Bei hohem Risiko könnten mehr Herzinfarkte vermieden werden, besonders wenn mehrfach ungesättigte Fettsäuren einen Teil der gesättigten ersetzen. Die Schätzung ist unsicher. ${readingLinks('oilEvents','whoTransOrigin')}</p>
 <p>30 Studien untersuchten Linolsäure und Entzündungswerte im Blut. Bei sehr stark erhöhter Zufuhr gab es für einen Wert, das C-reaktive Protein, einen unsicheren Hinweis auf einen Anstieg. ${readingLinks('plantMarkers','plantFat')}</p>
 </details>
 <details class="kCites" id="oelHerstellung"><summary>Rauchpunkt und Rückstände von Hexan</summary>
 <p><b>Beim Erhitzen.</b> Der Rauchpunkt zeigt, wann ein Öl sichtbar raucht. Wie schnell es sich verändert, hängt auch von seinen Fettsäuren und der Dauer des Erhitzens ab. Spezielle Sonnenblumen-Bratöle enthalten besonders viel Ölsäure und vertragen deshalb mehr Hitze. ${readingLinks('oilCooking','oilTime','oilGuide')}</p>
 <p><b>Bei der Herstellung.</b> Manche Hersteller lösen das Öl mithilfe von Hexan aus dem Samen. Das Lösungsmittel wird wieder entfernt. Anders als es der Begleitartikel nahelegt, können Spuren zurückbleiben. Für Rückstände gelten Höchstwerte. Die Europäische Behörde für Lebensmittelsicherheit (EFSA) bewertet Hexan erneut. Ob dein Öl Spuren enthält, lässt sich nur durch eine Messung klären. ${readingLinks('oilTest','oilLaw','oilHexane')}</p>
 </details>
 <details class="kCites" id="oelKerne"><summary>Kerne und Öl im Nährstoffvergleich</summary>
 <p>Im Begleitartikel zur Folge wird Öl als Eiweißquelle genannt. Bei der Sonnenblume liefern die Kerne das Eiweiß und die Ballaststoffe. Das Öl liefert fast ausschließlich Fett.</p>
 ${exampleTable('Sonnenblume · Näherungswerte je 10 g','Lebensmittel',[['H430100','Kerne'],['Q320000','Öl']],10,[['Fett<br>g','FAT',1],['Eiweiß<br>g','PROT625',1],['Ballaststoffe<br>g','FIBT',1]])}
 <p>Die Nullen sind im Bundeslebensmittelschlüssel für Öl so hinterlegt. Die Portionen sind gleich schwer und liefern unterschiedlich viel Energie.</p>
 </details>
 <p class="small">Hörtipp auf Englisch · ${link(listening.kitchen[1],listening.kitchen[0])} · ${link(listening.kitchenText[1],listening.kitchenText[0])}</p>`
}

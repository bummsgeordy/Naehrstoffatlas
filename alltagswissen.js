// Fachquellen und Rechenbeispiele für die Wissensseiten, unabhängig vom persönlichen Profil.
const kitchenSources={
 energyDrugs:['Europäische Arzneimittel-Agentur · Dapagliflozin, Abschnitt 5.1','https://www.ema.europa.eu/de/documents/product-information/forxiga-epar-product-information_de.pdf','Energie'],
 nitrogenValue:['Welternährungsorganisation · Biologische Wertigkeit','https://www.fao.org/4/m2835e/m2835e00.htm','Protein'],
 gutTolerance:['Britische Leitlinie · Reizdarm','https://www.nice.org.uk/guidance/cg61/resources/irritablebowelsyndrome-in-adults-diagnosis-and-management-975562917829#page=14','Ballaststoffe'],
 refeeding:['Konsens zum Kostaufbau','https://pubmed.ncbi.nlm.nih.gov/32115791/','Gesundheitliche Besonderheiten'],
 dailyDge:['DGE · Essen und Trinken','https://www.dge.de/gesunde-ernaehrung/gut-essen-und-trinken/dge-empfehlungen/','Lebensmittelauswahl'],
 densityStudy:['Drewnowski · Nährstoffdichte','https://pubmed.ncbi.nlm.nih.gov/16210699/','Energie'],
 loadExample:['Universität Sydney · Glykämische Last','https://glycemicindex.com/faqs/','Kohlenhydrate'],
 gutPre:['Präbiotika','https://pubmed.ncbi.nlm.nih.gov/28611480/','Ballaststoffe'],
 gutPro:['Probiotika','https://pubmed.ncbi.nlm.nih.gov/24912386/','Ballaststoffe'],
 gutSyn:['Synbiotika','https://pubmed.ncbi.nlm.nih.gov/32826966/','Ballaststoffe'],
 oatEvidence:['Hafer und Cholesterin · Studienübersicht','https://pubmed.ncbi.nlm.nih.gov/25411276/','Ballaststoffe'],
 pancreas:['Europäische Gesellschaft für klinische Ernährung · Bauchspeicheldrüse','https://espen.org/files/ESPEN-Guidelines/ESPEN_guideline_on_Clinical_Nutrition_in_acute_and_chronic_pancreatitis.pdf#page=11','Verdauung'],
 loss:['Internationaler Konsens zur Mangelernährung','https://pubmed.ncbi.nlm.nih.gov/40222089/','Gesundheitliche Besonderheiten'],
 activeCarbs:['DGE · Sport und Kohlenhydrate','https://www.dge.de/wissenschaft/stellungnahmen-und-positionspapiere/kohlenhydrate-in-der-sporternaehrung/','Kohlenhydrate'],
 allergyGuide:['Europäische Allergieleitlinie','https://eaaci.org/guidelines-position-papers/eaaci-guidelines-on-the-diagnosis-of-ige-mediated-food-allergy/','Verdauung'],
 celiac:['Deutsche Zöliakie-Gesellschaft','https://dzg-online.de/faq/was-ist-zoeliakie','Verdauung'],
 pregHygiene:['Gesund ins Leben · Infektionsschutz','https://www.gesund-ins-leben.de/fuer-fachkreise/familien-vor-und-in-der-schwangerschaft/handlungsempfehlungen/schutz-vor-infektionen-durch-lebensmittel-in-der-schwangerschaft/','Schwangerschaft und Stillzeit'],
 lactase:['US-Institut für Verdauungs- und Nierenkrankheiten · Milchzucker','https://www.niddk.nih.gov/health-information/digestive-diseases/lactose-intolerance/symptoms-causes','Verdauung'],
 albuminRole:['Amerikanische Gesellschaft für klinische Ernährung · Albumin','https://pubmed.ncbi.nlm.nih.gov/33125793/','Gesundheitliche Besonderheiten'],
 cancerPrevention:['Weltkrebsforschungsfonds · Präparate','https://www.wcrf.org/research-policy/evidence-for-our-recommendations/supplements/','Lebensmittelauswahl'],
 qualityMeasure:['Welternährungsorganisation · Proteinqualität','https://www.fao.org/ag/humannutrition/35978-02317b979a686a57aa4593304ffc17f06.pdf#page=32','Protein']
}
Object.assign(src,kitchenSources)

// Zeile, Lebensmittelschlüssel und essbare Menge in Gramm. Keine Verzehrempfehlungen.
const servingExamples={
 energy:[3,'C133000',50],
 protein:[4,'H730132',150],
 carb:[5,'K110132',200],
 fat:[6,'H120100',25],
 fiber:[7,'B111000',50],
 sat:[13,'M402600',30],
 ala:[16,'Q180000',10],
 epa:[60,'T102162',125],
 water:[59,'F110100',150],
 sodium:[40,'B111000',50],
 salt:[28,'B111000',50],
 chloride:[52,'R114000',1],
 potassium:[30,'K110132',200],
 vita:[41,'G620100',80],
 vitd:[31,'T102162',125],
 vite:[43,'H130100',25],
 vitk:[44,'G210132',100],
 b1:[46,'C133000',50],
 b2:[9,'M111300',200],
 b3:[47,'K701100',100],
 b5:[48,'K701100',100],
 b6:[49,'K110132',200],
 biotin:[50,'E111132',60],
 folate:[29,'H730132',150],
 b12:[8,'E111132',60],
 vitc:[38,'F514100',80],
 calcium:[10,'M402600',30],
 magnesium:[11,'C133000',50],
 phosphorus:[53,'M402600',30],
 iron:[36,'H730132',150],
 iodine:[37,'T204162',125],
 zinc:[39,'B111000',50],
 copper:[55,'H170100',25],
 manganese:[56,'C133000',50],
 molybdenum:[57,'C133000',50],
 chromium:[58,'C133000',50],
 starch:[32,'K110132',200],
 sugar:[12,'F110100',150]
}

function servingCard(id){
 const [i,code,grams]=servingExamples[id]
 const food=ensureFood(catalog.codes[code])
 const value=portionValues(i,[[code,'']],grams)[0].value
 const label=food[0].replace('i. Tr.','Fett in der Trockenmasse')
 return `<strong>${grams} g ${label}</strong> · ${value==null?'Gehalt unbekannt':estimate(value,i)}
 <small>${link(src.bls[1],'Bundeslebensmittelschlüssel · '+code)}</small>`
}
function dailyKnowledge(id){
 const special={
  proteinPct:()=>`<strong>Gleiche Menge, anderer Anteil.</strong> 56 g Eiweiß liefern rund 224 kcal. Bei 2.000 kcal am Tag sind das rund 11 %, bei 1.600 kcal schon 14 %. ${cite('labelEnergy')}`,
  fiberTypes:()=>`<strong>Hafer als Beispiel.</strong> Löslichkeit, Wasserbindung und Vergärbarkeit durch Darmbakterien sind verschiedene Eigenschaften. Das lösliche Beta-Glucan im Hafer macht den Speisebrei zähflüssiger und kann das LDL-Cholesterin senken. ${cite('oatEvidence')} · ${jump('faq-darm','Was ist ein Präbiotikum?')}`,
  trans:()=>`<strong>Eine Lücke ist keine Null.</strong> Fehlen Gehalte für einzelne Lebensmittel, kann ich aus dem Protokoll keine sichere Tagessumme ableiten. ${jump('fettsaeuren','Fette vergleichen')}`,
  la:()=>`<strong>10 g Rapsöl</strong> · ≈ ${foodCell('Q180000',materiaIndex.rows.la.bls[0],10,2)} g Linolsäure. Das gleiche Öl liefert auch Alpha-Linolensäure. ${cite('bls')} · ${jump('fettsaeuren','Vier Öle vergleichen')}`,
  choline:()=>`<strong>${chPortions[0][1]}, hart gekocht</strong> · ≈ ${chPortions[0][2]} mg Cholin. Dieses US-Beispiel fließt nicht in deine Tagesbilanz ein. ${cite('chFood')}`,
  selenium:()=>`<strong>Wie viel Selen steckt im Getreide?</strong> Das hängt unter anderem vom Boden ab. Ohne passende Daten lasse ich die Menge offen. ${cite('seFAQ')} · ${seleniumLink()}`,
  fluoride:()=>`<strong>Mehr als Essen und Trinken.</strong> Auch fluoridiertes Salz und verschluckte Zahnpasta können beitragen. Ein Tagesprotokoll allein erfasst diese Quellen nur zum Teil. ${knowledgeRefs([103,104])}`
 }
 const notes={
  energy:()=>`Eine Kilokalorie entspricht 4,184 Kilojoule. Die Zufuhr sagt wenig über individuelle Verluste aus. So kann unter dem Medikament Dapagliflozin mehr Zucker über den Urin verloren gehen. Dafür ziehe ich keinen festen Kalorienbetrag ab. ${cite('pregKcal')} · ${cite('energyDrugs')} · ${jump('faq-dichte','100 kcal im Vergleich')}`,
  protein:()=>jump('faq-qualitaet','Wie gut kann dein Körper Eiweiß nutzen?'),
  carb:()=>jump('faq-dichte','Kartoffeln, Pommes und Linsen vergleichen'),
  starch:()=>`Auch Stärke kann schnell verdaut werden. Zerkleinerung, Zubereitung und Portionsgröße spielen eine Rolle. ${cite('carbLoad')}`,
  sugar:()=>`Beim ganzen Apfel zählt der enthaltene Zucker zum Gesamtzucker. Im Saft zählt er auch zu den freien Zuckern. ${cite('whoFree')}`,
  fiber:()=>`Für die Energieberechnung zählen im Mittel 2 kcal je Gramm Ballaststoffe. Diese Energie steckt bereits im Brennwert. ${cite('labelEnergy')} · ${jump('faq-darm','Ballaststoffe und Darmbakterien')}`,
  fat:()=>jump('faq-aufnahme','Wie wird Fett verdaut?'),
  sat:()=>jump('fettsaeuren','Butter und Pflanzenöl bei gleicher Energie vergleichen'),
  ala:()=>jump('omega-3','Rapsöl, Leinöl und Walnüsse vergleichen'),
  epa:()=>jump('omega-3','Was bedeutet eine Fischportion im Wochenschnitt?'),
  water:()=>`Das Wasser im Apfel zählt zur Gesamtzufuhr. Die Orientierung von rund 1,5 Litern bezieht sich allein auf Getränke. ${cite('dailyDge')}`,
  sodium:()=>`Dasselbe Brot trägt auch zur Salzmenge bei. Beide Angaben beschreiben denselben Natriumbeitrag. ${knowledgeLink('salt','Umrechnung in Salz')}`,
  salt:()=>`Auf dem Etikett steht der gesamte Natriumgehalt mal 2,5 als Salz. ${link(src.labelEnergy[1],'Lebensmittelrecht · Anhang I')}`,
  vita:()=>`Der Wert in Retinolaktivitätsäquivalenten fasst hier die Wirkung der pflanzlichen Vorstufen zusammen.`,
  vitd:()=>`Hier siehst du nur die Zufuhr mit dem Fisch. Die Bildung in der Haut kommt je nach Sonneneinstrahlung hinzu.`,
  vitk:()=>`Vitamin K1 heißt Phyllochinon. Die Menachinone bilden die Gruppe K2. ${link(materiaIndex.urls.D_vitk,'DGE · Vitamin K')}`,
  b1:()=>jump('faq-gewicht','Warum Vitamin B1 nach längeren Esspausen wichtig sein kann'),
  b3:()=>`Niacinäquivalente berücksichtigen auch, dass dein Körper aus der Aminosäure Tryptophan Niacin bilden kann.`,
  folate:()=>jump('faq-schwangerschaft','Folat und zusätzliche Folsäure unterscheiden'),
  b12:()=>jump('faq-aufnahme','Welche Rolle spielen Magen und Dünndarm?'),
  calcium:()=>jump('faq-calcium','Milch und Pflanzendrinks vergleichen'),
  magnesium:()=>jump('faq-gewicht','Was bei sehr geringer Zufuhr wichtig ist'),
  phosphorus:()=>`Hier ist die Masse des Elements Phosphor angegeben. Phosphat enthält zusätzlich Sauerstoff und wiegt deshalb mehr.`,
  iron:()=>`Vitamin C aus Paprika oder Obst zur Mahlzeit kann die Aufnahme von pflanzlichem Eisen verbessern. ${cite('ironFAQ')}`,
  iodine:()=>jump('omega-3','Jod in drei Fischarten vergleichen'),
  zinc:()=>`Phytat bindet Zink. Einweichen oder eine lange Teigführung können Phytat abbauen. ${cite('znFAQ')}`
 }
 const example=special[id]?special[id]():servingCard(id)
 return `<div class="dailyExample">${example}${notes[id]?`<div>${notes[id]()}</div>`:''}</div>`
}

const densityFoods=[['K110132','Kartoffeln, gekocht'],['K130492','Pommes, frittiert'],['H730132','Linsen, gekocht']]
function densityFAQ(){
 const indices=[4,7,30,36]
 return `<p>Die <b>Energiedichte</b> sagt dir, wie viele Kilokalorien in 100 g stecken. Für die <b>Nährstoffdichte</b> vergleiche ich hier, wie viel von einem Nährstoff du für dieselbe Energie bekommst. ${cite('densityStudy')}</p>
 <table class="foodGrid densityGrid"><caption>Jeweils 100 kcal · gerundete Werte</caption>
 <thead><tr><th scope="col">Lebensmittel</th><th scope="col">Eiweiß<br>g</th><th scope="col">Ballast­stoffe<br>g</th><th scope="col">Kalium<br>mg</th><th scope="col">Eisen<br>mg</th></tr></thead>
 <tbody>${densityFoods.map(([code,label])=>{
  const {grams,values}=macroPortion(code,100,indices)
  return `<tr><th scope="row">${label}<br>≈ ${fmt(grams,0)} g</th>${values.map((n,j)=>`<td>${n==null?'offen':fmt(n,indices[j]===30?0:1)}</td>`).join('')}</tr>`
 }).join('')}</tbody></table>
 <p>Von den Kartoffeln kannst du für 100 kcal mehr essen als von den Pommes. Die Linsen liefern hier am meisten Eiweiß und Ballaststoffe, die Kartoffeln am meisten Kalium. Welcher Vergleich dir hilft, hängt von deiner Frage ab.</p>
 <p class="small">${cite('bls')} · ${densityFoods.map(([code])=>code).join(' / ')}</p>`
}
function dailyFAQ(){
 return `<p>Für gesunde Erwachsene von 18 bis 65 Jahren, die auch tierische Lebensmittel essen, gibt die Deutsche Gesellschaft für Ernährung (DGE) folgende Orientierung. ${cite('dailyDge')}</p>
 <p><b>Am Tag</b> rund 1,5 Liter Wasser oder andere ungesüßte Getränke, mindestens fünf Portionen Obst und Gemüse zusammen und eine kleine Handvoll Nüsse. Wähle bei Brot, Nudeln oder Reis möglichst Vollkorn.</p>
 <p><b>In der Woche</b> mindestens einmal Hülsenfrüchte, ein- bis zweimal Fisch und höchstens 300 g Fleisch und Wurst zusammen. Für deine Gesundheit verzichtest du am besten auf Alkohol.</p>
 <p>Zur Krebsvorbeugung empfiehlt der Weltkrebsforschungsfonds, den Bedarf über Lebensmittel zu decken. Gezielte Ergänzungen aus medizinischen Gründen sind eine eigene Frage. ${cite('cancerPrevention')}</p>`
}
function absorptionFAQ(){
 return `<p><b>Mund und Magen.</b> Beim Kauen beginnt die Verdauung der Stärke, im Magen die des Eiweißes.</p>
 <p><b>Dünndarm.</b> Galle verteilt Fett in feine Tröpfchen, Enzyme spalten es. Hier nimmt dein Körper die meisten Nährstoffe auf. Für Vitamin B12 braucht er normalerweise ein Eiweiß aus dem Magen und das letzte Stück des Dünndarms. Operationen dort können die Aufnahme verringern. ${cite('usb12')}</p>
 <p><b>Dickdarm.</b> Bakterien verwerten einen Teil der Ballaststoffe. ${cite('digestion')} · ${jump('faq-darm','Was Darmbakterien nutzen')}</p>
 <p>Bei chronischer Entzündung der Bauchspeicheldrüse können Verdauungsenzyme fehlen. Dann kann auch die Aufnahme der fettlöslichen Vitamine A, D, E und K leiden. Lass dich zu Enzymen und Ernährung beraten, bevor du Fett einschränkst. ${cite('pancreas')}</p>
 <div class="detailLinks">${jump('beispiel-zink','Zink und Phytat')}${jump('beispiel-b12','Vitamin B12')}</div>`
}
function gutFAQ(){
 return `<p>Ein <b>Präbiotikum</b> ist ein Stoff, den bestimmte Mikroorganismen nutzen und der dir dadurch nachweislich gesundheitlich nützt. Das trifft nur auf einen Teil der Ballaststoffe zu.</p>
 <p>Ein <b>Probiotikum</b> enthält lebende Mikroorganismen mit belegtem Nutzen in ausreichender Menge. Ein <b>Synbiotikum</b> kombiniert lebende Mikroorganismen mit gezielt von Mikroorganismen verwertbaren Stoffen. Für die Kombination muss ein Nutzen gezeigt sein.</p>
 <p class="small">Internationale Konsensberichte · ${cite('gutPre')} · ${cite('gutPro')} · ${cite('gutSyn')}</p>`
}
function weightFAQ(){
 return `<p>Wenn du ungewollt abnimmst, Muskelkraft verlierst oder länger kaum essen kannst, lass die Ursache abklären. Auch bei höherem Körpergewicht ist Mangelernährung möglich. Ein einzelner Blutwert wie Albumin reicht zur Beurteilung nicht aus. ${cite('loss')} · ${cite('albuminRole')}</p>
 <p class="hint">Nach längerer Zeit mit sehr wenig Nahrung kann ein rascher Kostaufbau gefährlich sein. Dabei können Phosphat, Kalium und Magnesium im Blut abfallen und der Bedarf an Vitamin B1 steigen. Lass den Wiedereinstieg dann ärztlich begleiten. Die Tagesziele im Atlas sind dafür ungeeignet. ${cite('restartFood')} · ${cite('refeeding')}</p>`
}
function allergyFAQ(){
 return `<p>Bei einer <b>Milchzuckerunverträglichkeit</b> reicht das Enzym Laktase im Darm für die gegessene Menge Milchzucker nicht aus. ${cite('lactase')}</p>
 <p>Bei einer <b>Milcheiweißallergie</b> reagiert dein Immunsystem auf Eiweiß. Ein positiver Allergietest allein kann auch nur eine Sensibilisierung anzeigen. Besprich Beschwerden und Befunde zusammen mit deiner Ärztin oder deinem Arzt. Teste eine vermutete Allergie nicht selbst durch erneutes Essen. ${cite('allergyGuide')}</p>
 <p><b>Zöliakie</b> ist eine durch Gluten ausgelöste Autoimmunerkrankung des Dünndarms. ${cite('celiac')}</p>`
}

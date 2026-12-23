const elementSources={
 clBasics:['DGE · Wie wird der Schätzwert für Chlorid abgeleitet?','https://www.dge.de/gesunde-ernaehrung/faq/chlorid/'],
 moIntake:['EFSA · Molybdän, S. 36–37','https://www.efsa.europa.eu/sites/default/files/2017_09_DRVs_summary_report.pdf#page=36'],
 moLimit:['Wissenschaftlicher Lebensmittelausschuss der EU · Molybdän, S. 11','https://ec.europa.eu/food/fs/sc/scf/out80h_en.pdf#page=11'],
 crIntake:['EFSA · Chrom, S. 26–27','https://www.efsa.europa.eu/sites/default/files/2017_09_DRVs_summary_report.pdf#page=26'],
 crHealth:['NIH · Chrom in Lebensmitteln und Präparaten','https://ods.od.nih.gov/factsheets/chromium/HealthProfessional/'],
 crDiabetes:['ADA · Diabetes und Nahrungsergänzung, Kapitel 5 (2027)','https://doi.org/10.2337/dc27-S005']
}
Object.assign(src,elementSources)
Object.assign(findings,{
 atlas_52_D:['DGE/ÖGE · Chlorid','Die Ableitung geht vom Schätzwert für Natrium aus.','Die Quellen beider Stoffe überschneiden sich stark.','Schätzwert für eine angemessene Zufuhr.','Ich nutze den Chloridgehalt des Lebensmittels. Die Salzangabe allein reicht dafür nicht.'],
 atlas_52_E:['EFSA · Chlorid','Die Menge entspricht chemisch der gleichen Teilchenzahl wie 2.000 mg Natrium.','Der mittlere Bedarf lässt sich nicht zuverlässig ableiten.','Sichere und angemessene Zufuhr für Erwachsene.','Der Marker ist kein Anlass zum Nachsalzen.'],
 atlas_57_D:['DGE/ÖGE · Molybdän','Die Tabelle nennt eine Spanne für Jugendliche und Erwachsene.','Der individuelle Bedarf ist unklar.','Schätzwerte für eine angemessene Zufuhr.','Die obere Kante des Bereichs ist keine Sicherheitsgrenze.'],
 atlas_57_E:['EFSA · Molybdän','Die Schätzung orientiert sich am unteren Ende der beobachteten mittleren Zufuhr in Europa.','Die wenigen Bilanzstudien reichen zur Bestimmung des Bedarfs nicht aus.','Angemessene Zufuhr für Erwachsene.','Fehlt der Gehalt, bleibt der Beitrag offen.'],
 atlas_58_D:['DGE/ÖGE · Chrom','Die Tabelle nennt einen Schätzbereich aus dem Jahr 2000.','Ob gesunde Menschen Chrom zwingend über die Nahrung benötigen, ist ungeklärt.','Schätzbereich für Jugendliche und Erwachsene.','Ich zeige den Bereich zur Orientierung. Die EFSA leitet keinen Referenzwert ab.']
})
const elementExamples={
 52:['chlorid','Chlorid · Was steckt im Salz?'],
 57:['molybdaen','Molybdän · Was bedeutet eine Null?'],
 58:['chrom','Chrom · Warum fehlt der zweite Marker?']
}
const elementLink=i=>jump(...elementExamples[i])
const elementTopicLink=id=>{
 const i=Object.keys(elementExamples).find(key=>atlasRows[key]===id)
 return i?elementLink(i):''
}
const elementLinks=i=>`<div class="detailLinks">${i===52?fluidLink(40)+jump('beispiel-salz','Kochsalz im Vergleich'):elementLink(i===57?58:57)}${knowledgeLink(atlasRows[i],'FAQ · Evidenz und Risiken')}${jump('vergleich-'+atlasRows[i],'Internationaler Vergleich')}${jump('analyse-'+i,'Zur Analyse · '+name(i))}</div>`
const chlorideFoods=[['R111000','Speisesalz',1],['B121000','Roggenvollkornbrot',sizeHint[catalog.codes.B121000][1]],['M402600','Gouda',sizeHint[catalog.codes.M402600][1]]]
const elementPairs={
 57:[tracePairs[1],['Kerne',['H210100','Mandeln'],['H110600','Erdnüsse, geröstet']],['Hülsenfrüchte',['G770432','Kichererbsen, gekocht'],['H742902','Kidneybohnen, Dose, abgetropft']]],
 58:[['Nüsse',['H210100','Mandeln'],['H120100','Walnusskerne']],tracePairs[1],['Bulgur und Nudeln',['C119100','Bulgur, trocken'],['E510000','Vollkornnudeln, trocken']]]
}
function chlorideReading(j,count){
 const [code,label,base]=chlorideFoods[j],g=count*base
 const results=[52,40].map(i=>({i,rows:portionValues(i,[[code,name(i)]],g),refs:tagged(i,0,defaults())}))
 const scale=niceEnd(1.2*Math.max(...results.flatMap(r=>[r.rows[0].value??0,...r.refs.map(o=>o.x)])))
 return `<h3>${g} g ${label}</h3>
 <p class="small">Beide Balken zeigen dieselbe Portion auf derselben Skala. Die Linien markieren die Tageswerte für gesunde Erwachsene.</p>
 ${results.map(({i,rows,refs})=>portionChart(i,rows,refs,scale)).join('')}
 <p>${j===0?'Speisesalz besteht überwiegend aus Natrium und Chlorid. Die beiden Werte sind bereits in der Salzmenge enthalten.':'Auch ohne Nachsalzen liefert diese Portion Natrium und Chlorid. Der Gehalt hängt von der Rezeptur ab.'}</p>
 <p class="small">${jump('materia','Bundeslebensmittelschlüssel (BLS) 4.0')} · ${code}</p>`
}
function chlorideLesson(){
 return `<article class="read article mineralLesson"><div class="faqTrail">${jump('quellen','Quellen')} › Lehrbeispiele › Chlorid</div>
 <h1>${elementExamples[52][1]}</h1><p>${shortFacts[52]}</p>
 <section class="chart mineralLab" data-vitamin="52"><h2>Eine Portion, zwei Mineralstoffe</h2>
 ${pick('Beispielportion','vitFood',chlorideFoods.map(([,label,g])=>g+' g '+label),0,true)}
 ${choices('Anzahl der Portionen','vitPortion',[[1,'Eine'],[2,'Zwei'],[3,'Drei']],1)}
 <div class="mineralOut" id="vitOutput" aria-live="polite">${chlorideReading(0,1)}</div></section>
 <h2>Warum unterscheiden sich die Tageswerte?</h2>
 <p>Die Fachgesellschaften leiten die Chloridwerte aus ihren jeweiligen Natriumwerten ab. Im Kochsalz kommt auf jedes Natriumteilchen ein schwereres Chloridteilchen. Deshalb unterscheiden sich die Mengen in Milligramm.</p>
 <p>Die DGE und die ÖGE gehen von 1.500 mg Natrium aus und schätzen 2.300 mg Chlorid täglich als angemessen ein. Die EFSA bewertet 2.000 mg Natrium und entsprechend 3.100 mg Chlorid als sicher und angemessen.</p>
 <p><b>Bitte salze nicht extra nach, um einen Marker zu erreichen.</b> Die Angabe „Salz“ auf der Verpackung wird aus Natrium berechnet. Für die Balken nutze ich die getrennten Lebensmittelwerte.</p>
 ${kpRefs('atlas_52_D','clBasics','atlas_52_E','sodium','efNa','sodiumLabel')}${elementLinks(52)}</article>`
}
function microReading(i,j,g){
 const rows=portionValues(i,elementPairs[i][j].slice(1),g)
 const note=i===57&&j===2?'Bei Kichererbsen fehlt der Wert. Für die abgetropften Kidneybohnen steht in der Datenbank eine berechnete Null. Das beweist nicht, dass die Bohnen völlig frei von Molybdän sind.':
  rows.some(r=>r.value==null)?'Für die Nudeln fehlt der Wert. Ohne Mess- oder Rechenwert bleibt ihr Beitrag offen.':
  (i===57?j===0:j===1)?'Beide Mengen gelten vor dem Kochen. Reis nimmt beim Garen Wasser auf.':
  'Die Werte gelten für die ausgewählten Einträge. Sorte, Herkunft und Verarbeitung können den Gehalt verändern.'
 return `<h3>${name(i)} in jeweils ${g} g</h3>
 <p class="small">Der Balken zeigt die Portion, die Fläche den Schätzbereich pro Tag. ${i===57?'Die gestrichelte Linie zeigt den europäischen Schätzwert.':'Die EFSA hat für Chrom keinen Referenzwert abgeleitet.'}</p>
 ${portionChart(i,rows,tagged(i,0,defaults()))}
 <p>${note}</p><p class="small">${jump('materia','Bundeslebensmittelschlüssel (BLS) 4.0')} · ${rows.map(r=>r.code).join(' und ')}</p>`
}
function microLesson(i){
 const mo=i===57,g=mo?50:25
 return `<article class="read article mineralLesson"><div class="faqTrail">${jump('quellen','Quellen')} › Lehrbeispiele › ${name(i)}</div>
 <h1>${elementExamples[i][1]}</h1><p>${shortFacts[i]}</p>
 <section class="chart mineralLab" data-vitamin="${i}"><h2>Vergleiche gleich große Portionen</h2>
 ${pick('Lebensmittel','vitFood',elementPairs[i].map(pair=>pair[0]),0,true)}
 ${choices('Menge je Lebensmittel','vitPortion',[25,50,100].map(n=>[n,n+' g']),g)}
 <div class="mineralOut" id="vitOutput" aria-live="polite">${microReading(i,0,g)}</div></section>
 ${mo?`<h2>Was zählt in deiner Analyse?</h2>
 <p>Wähle „Hülsenfrüchte“. Ein fehlender Gehalt lässt die Summe unvollständig. Eine ausgewiesene Null zählt dagegen als Tabellenwert. Bei einer Teilsumme weißt du nur, wie viel die Lebensmittel mit bekannten Werten beitragen.</p>
 <h2>Welche Menge ist gemeint?</h2>
 <p>Die DGE und die ÖGE schätzen 50 bis 100 µg pro Tag als angemessen ein. Die EFSA nennt 65 µg. Sie orientiert sich am unteren Ende der in Europa beobachteten Durchschnittswerte. Für eine genaue Bestimmung des Bedarfs fehlen Daten.</p>
 <p>Die <b>Obergrenze von ${fullLimits[57]} µg</b> bezieht sich auf die langfristige Gesamtzufuhr für Erwachsene einschließlich Präparaten. Sie beruht vor allem auf Tierstudien. Sie ist kein Tagesziel.</p>
 ${kpRefs('atlas_57_D','moIntake','moLimit')}`:
 `<h2>Was sagt die Fläche aus?</h2>
 <p>Die DGE und die ÖGE geben einen Schätzbereich von 30 bis 100 µg pro Tag an. Die Ableitung stammt aus dem Jahr 2000. Die EFSA fand bei Gesunden keinen ausreichend belegten Nutzen, aus dem sich ein Referenzwert ableiten lässt.</p>
 <p><b>Ein kurzer Balken belegt keinen Mangel.</b> Die Fläche zeigt einen Schätzbereich. Ihr oberer Rand ist keine Sicherheitsgrenze. Auch die Chromgehalte können je nach Verarbeitung stark schwanken.</p>
 ${kpRefs('atlas_58_D','crIntake','crHealth')}
 <h2>Hilft Chrom bei Diabetes?</h2>
 <p>Ein verlässlicher Nutzen für den Blutzucker ist nicht belegt. Die amerikanische Diabetesgesellschaft (ADA) empfiehlt Chrompräparate dafür nicht routinemäßig. Aus der Differenz zum Schätzbereich lässt sich keine Einnahmemenge ableiten.</p>
 ${kpRefs('crDiabetes','crHealth')}`}
 ${elementLinks(i)}</article>`
}

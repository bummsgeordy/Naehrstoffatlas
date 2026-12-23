const traceSources={
 cuSafety:['EFSA · Kupfer und langfristige Aufnahme (2023)','https://www.efsa.europa.eu/en/news/total-copper-intakes-below-new-safe-level'],
 cuHealth:['NIH · Kupfer und Zink','https://ods.od.nih.gov/factsheets/Copper-HealthProfessional/'],
 mnSafety:['EFSA · Sichere Aufnahme von Mangan (2023)','https://www.efsa.europa.eu/en/plain-language-summary/scientific-opinion-tolerable-upper-intake-level-manganese'],
 mnHealth:['NIH · Mangan und Lebererkrankungen','https://ods.od.nih.gov/factsheets/Manganese-HealthProfessional/']
}
Object.assign(src,traceSources)
for(const i of [55,56]){
 const label=name(i)
 findings['atlas_'+i+'_D']=['DGE/ÖGE · '+label,'Die Tabelle nennt für Jugendliche und Erwachsene eine Spanne.','Der individuelle Bedarf lässt sich nicht genau bestimmen.','Schätzwerte für eine angemessene Zufuhr.','Ich zeige beide Enden des Bereichs. Der obere Rand ist keine Sicherheitsgrenze.']
 findings['atlas_'+i+'_E']=['EFSA · '+label,i===55?'Die Schätzung beruht auf beobachteten Aufnahmemengen und berücksichtigt Bilanzstudien.':'Die Schätzung stützt sich auf die europäische Ernährung und Bilanzstudien.','Die Daten reichen für eine genaue Bestimmung des Bedarfs nicht aus.','Angemessene Zufuhr für gesunde Erwachsene.','Ich zeige '+(i===55?'den Wert der jeweiligen Referenzgruppe.':'für Frauen und Männer denselben Wert.')]
}
const tracePairs=[
 ['Nüsse',['H170100','Cashewkerne'],['H120100','Walnusskerne']],
 ['Getreide',['C133000','Haferflocken'],['C352000','Weißer Reis, trocken']],
 ['Brot',['B121000','Roggenvollkornbrot'],['B311000','Weißbrot']]
]
const traceLink=i=>i===55?jump('kupfer','Kupfer · Cashews und Walnüsse vergleichen'):jump('mangan','Mangan · Hafer und Reis vergleichen')
function portionValues(i,foods,grams){
 return foods.map(([code,label])=>{
  const per100=ensureFood(catalog.codes[code])[i]
  return {code,label,value:per100==null?null:Materia.contribution(grams,per100)}
 })
}
function portionChart(i,rows,refs,scale){
 const max=scale??niceEnd(1.25*Math.max(...refs.flatMap(o=>o.x),...rows.map(r=>r.value??0)))
 const legend=refs.map(o=>{
  const [agency,marker,color]=colorKey(o)
  return `<span><b aria-hidden="true" style="color:${color}">${marker}</b> ${agency} · ${markText(o,i)}</span>`
 }).join('')
 return `<div class="detailLinks small">${legend}</div>
 ${rows.map(({label,value})=>`<div class="aePair"><b>${label}</b><span>${value==null?'Gehalt unbekannt':estimate(value,i)}</span></div>
 ${value==null?'':`<div class="scaled tracePlot"><div class="track chartline" aria-hidden="true"><i class="bar intake" style="width:${pct(100*value/max)}"></i>${plotGuides(refs,max)}</div>${axis(max,unit(i))}</div>`}`).join('')}`
}
function traceReading(i,j,grams,sex){
 const refs=tagged(i,0,{...defaults(),sex,age:40})
 const rows=portionValues(i,tracePairs[j].slice(1),grams)
 return `<h3>${name(i)} in jeweils ${grams} g</h3>
 <p class="small">Der blaue Balken zeigt die Portion. Die Fläche und die gestrichelte Linie zeigen Schätzwerte pro Tag für gesunde Erwachsene.</p>
 ${portionChart(i,rows,refs)}
 <p>${j===0?'Cashewkerne liefern bei gleichem Gewicht mehr Kupfer, Walnusskerne mehr Mangan.':j===1?'Beide Mengen gelten vor dem Kochen. Reis nimmt beim Garen Wasser auf.':'Hier vergleichst du zwei Brotsorten. Auch die Getreideart unterscheidet sich.'}</p>
 <p class="small">${jump('materia','Bundeslebensmittelschlüssel (BLS) 4.0')} · ${rows.map(r=>r.code).join(' und ')}</p>`
}
function traceLesson(i){
 const cu=i===55,j=cu?0:1,g=cu?25:50,id=atlasRows[i]
 return `<article class="read article mineralLesson"><div class="faqTrail">${jump('quellen','Quellen')} › Lehrbeispiele › ${name(i)}</div>
 <h1>${cu?'Kupfer · Cashews oder Walnüsse?':'Mangan · Was liefern Hafer und Reis?'}</h1>
 <p>${shortFacts[i]}</p>
 <section class="chart mineralLab" data-vitamin="${i}"><h2>Vergleiche gleich große Portionen</h2>
 ${pick('Lebensmittel', 'vitFood',tracePairs.map(pair=>pair[0]),j)}
 ${choices('Menge je Lebensmittel','vitPortion',[25,50,100].map(v=>[v,v+' g']),g)}
 ${cu?pick('Referenzgruppe','vitSex',sexes,0):''}
 <div class="mineralOut" id="vitOutput" aria-live="polite">${traceReading(i,j,g,0)}</div></section>
 <h2>Wie lese ich die Marker?</h2>
 <p>${cu?'Die DGE und die ÖGE schätzen 1,0 bis 1,5 mg pro Tag als angemessen ein. Die EFSA nennt 1,3 mg für Frauen und 1,6 mg für Männer. Wähle die männliche Gruppe. Dort liegt der Marker der EFSA knapp rechts vom Bereich der DGE und ÖGE.':'Die DGE und die ÖGE geben 2 bis 5 mg täglich an. Der Schätzwert der EFSA von 3 mg liegt für Frauen und Männer innerhalb dieser Spanne.'}</p>
 <p>Der obere Rand der Fläche ist <b>keine Obergrenze</b>. Eine einzelne Portion muss den Tageswert nicht erreichen. Ein Tag darunter belegt keinen Mangel.</p>
 ${kpRefs('atlas_'+i+'_D','atlas_'+i+'_E')}
 ${cu?`<h2>Warum spielt Zink eine Rolle?</h2>
 <p>Wer über längere Zeit hoch dosiertes Zink einnimmt, kann weniger Kupfer aus dem Darm aufnehmen. Besprich eine längere Einnahme mit deiner Praxis, bevor du zusätzlich Kupfer einnimmst.</p>
 <p>Für die Sicherheit bewertet die EFSA die langfristige Gesamtaufnahme. Sie nennt 0,07 mg Kupfer pro kg Körpergewicht und Tag als akzeptabel. Das ist kein Zufuhrziel.</p>${kpRefs('cuHealth','cuSafety')}`:
 `<h2>Was bedeuten die 8 mg in der Analyse?</h2>
 <p>Die EFSA bewertet für Erwachsene insgesamt ${fullLimits[56]} mg täglich aus allen Quellen als sicher. Für eine belastbare Obergrenze reichen die Daten nicht aus. Wie stark das Risiko bei höheren Mengen steigt, ist unklar.</p>
 <p>Bei chronischen Lebererkrankungen kann der Körper Mangan schlechter ausscheiden. Besprich manganhaltige Präparate dann vorab mit deiner Praxis.</p>${kpRefs('mnSafety','mnHealth')}`}
 <div class="detailLinks">${traceLink(cu?56:55)}${cu?jump('beispiel-zink','Zink und Phytat'):''}${knowledgeLink(id,'FAQ · Evidenz und Risiken')}${jump('vergleich-'+id,'Internationaler Vergleich')}${jump('analyse-'+i,'Zur Analyse · '+name(i))}</div></article>`
}

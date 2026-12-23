// Die BLS-Felder für RAE und RE enthalten bereits die gewichteten Vorstufen.
const aeSources={
 aFaq:['DGE · Vitamin A und seine Vorstufen','https://www.dge.de/gesunde-ernaehrung/faq/ausgewaehlte-fragen-und-antworten-zu-vitamin-a/'],
 aEfsa:['EFSA · Vitamin A in RE (2015)','https://doi.org/10.2903/j.efsa.2015.4028'],
 aLimit:['EFSA · Retinol und Beta-Carotin (2024)','https://doi.org/10.2903/j.efsa.2024.8814'],
 eFaq:['DGE · Wie der Schätzwert entsteht','https://www.dge.de/gesunde-ernaehrung/faq/vitamin-e/'],
 eEfsa:['EFSA · Vitamin E (2015)','https://doi.org/10.2903/j.efsa.2015.4149'],
 eLimit:['EFSA · Vitamin E und Blutungsrisiko (2024)','https://doi.org/10.2903/j.efsa.2024.8953']
}
Object.assign(src,aeSources)
Object.assign(findings,{
 atlas_41_D:['DGE/ÖGE · Vitamin A','Der Bedarf orientiert sich am Vitamin-A-Vorrat in der Leber.','Die Umwandlung von Vorstufen ist individuell verschieden.','Empfohlene Zufuhr in µg RAE.','Ich verwende die Retinolaktivitätsäquivalente des BLS.'],
 atlas_42_E:['EFSA · Vitamin A','Die EFSA berücksichtigt die benötigten Leberspeicher.','Pflanzliche Vorstufen zählen anders als bei der DGE.','Referenzzufuhr für die Bevölkerung (PRI) in µg RE.','Ich verwende die Retinoläquivalente des BLS. Beide Zeilen beschreiben dieselbe Zufuhr.'],
 atlas_43_D:['DGE/ÖGE · Vitamin E','Die Schätzung berücksichtigt Verluste und die Aufnahme im Darm.','Der individuelle Bedarf ist ungewiss.','Schätzwert für RRR-α-Tocopherol.','Für natürliche Lebensmittel nutze ich das α-Tocopherol im BLS.'],
 atlas_43_E:['EFSA · Vitamin E','Die EFSA betrachtet die übliche Zufuhr in Europa.','Ein genauer Bedarf lässt sich daraus nicht bestimmen.','Angemessene Zufuhr (AI) an α-Tocopherol.','Ich zeige den Schätzwert für die jeweilige Referenzgruppe.']
})
Object.assign(vitaminFoods,{
 41:[['G620100','Möhre, roh'],['E111132','Ei, gekocht'],['G210132','Spinat, gekocht'],['Y173113','Rinderleber, gebraten']],
 43:[['H210100','Mandeln'],['H430100','Sonnenblumenkerne'],['Q180000','Rapsöl'],['Q320000','Sonnenblumenöl']]
})
const aePortions={41:[25,50,100],43:[10,20,25,30]}
function aeExample(i,foodIndex,grams,sex,age=40){
 const [code,label]=vitaminFoods[i][foodIndex],food=ensureFood(catalog.codes[code])
 const person={...defaults(),sex,age}
 const rows=(i===41?[41,42]:[43]).flatMap(j=>tagged(j,0,person).map(ref=>({
  field:j,target:ref.x,value:food[j]==null?null:Materia.contribution(grams,food[j])
 })))
 const ret=i===41?catalog.component(code,'RETOL'):null
 const retinol=ret?.basisGrams===100&&ret.unit==='µg'&&Number.isFinite(ret.value)?Materia.contribution(grams,ret.value):null
 return {code,label,rows,retinol}
}
function aeReading(i,j,g,sex,age){
 const {code,label,rows,retinol}=aeExample(i,j,g,sex,age)
 const end=niceEnd(1.1*Math.max(...rows.flatMap(r=>[r.target,r.value??0])))
 return `<h3>${g} g · ${label}</h3>
 <p class="small">Balken · deine Portion &nbsp; ${i===41?'Linie · empfohlene Tageszufuhr':'Gestrichelte Linie · Schätzwert pro Tag'}</p>
 ${rows.map(({field,target,value},k)=>`<div class="aePair"><b>${k?'EFSA':'DGE/ÖGE'} · ${value==null?'Gehalt unbekannt':estimate(value,field)}</b><span>pro Tag ${target} ${unit(field)}</span></div>
 ${value==null?'':bar(value,end,target,i===43,'intake',unit(field))}`).join('')}
 ${i===41?`<p>Davon Retinol · <b>${retinol==null?'unbekannt':retinol===0?'0 µg':'≈ '+fmt(retinol,0)+' µg'}</b>. In beiden Balken schon enthalten.</p>`:''}
 ${code==='Y173113'?'<p class="hint note"><b>Rechenbeispiel, keine Portionsempfehlung.</b> Leber enthält sehr viel Retinol. Meide sie bei Kinderwunsch und in der Schwangerschaft.</p>':''}
 <p class="small">${jump('materia','BLS 4.0')} · ${code} · Dieses Beispiel ändert deine Analyse nicht.</p>`
}
function aeLesson(i){
 const a=i===41,g=a?50:25
 return `<article class="read article mineralLesson"><div class="faqTrail">${jump('quellen','Quellen')} › Lehrbeispiele › Vitamin ${a?'A':'E'}</div>
 <h1>${a?'Vitamin A · Warum zählt die Möhre doppelt?':'Vitamin E · Warum zwei Schätzwerte?'}</h1>
 <p>${shortFacts[i]}</p>
 <p>${a?'Wechsle von der Möhre zum Ei. In Retinoläquivalenten (RE) ist der Wert der Möhre doppelt so groß wie in Retinolaktivitätsäquivalenten (RAE). Beim Ei ist er fast gleich. Beide Balken zeigen dieselbe Portion. <b>Addiere sie nicht.</b>':'Probiere 25 g Sonnenblumenkerne. Die Menge an Vitamin E liegt zwischen den beiden Schätzwerten. Wie kommt das?'}</p>
 <section class="chart mineralLab" data-vitamin="${i}"><h2>Was trägt deine Portion bei?</h2>
 ${pick('Lebensmittel','vitFood',vitaminFoods[i].map(x=>x[1]),0,true)}
 ${choices('Essbare Portion','vitPortion',aePortions[i].map(n=>[n,n+' g']),g)}
 ${pick('Referenzgruppe','vitSex',sexes,0)}
 ${a?choices('Alter','vitAge',[[40,'40 Jahre'],[70,'70 Jahre']],40):''}
 <div class="mineralOut" id="vitOutput" aria-live="polite">${aeReading(i,0,g,0,40)}</div></section>
 ${a?`<h2>Der Unterschied steckt in den Vorstufen</h2>
 <p>Aus Beta-Carotin kann dein Körper Vitamin A bilden. Für 1 µg Retinolaktivitätsäquivalent (RAE) rechnen DGE und ÖGE mit <b>12 µg Beta-Carotin</b> aus Lebensmitteln. Für 1 µg Retinoläquivalent (RE) rechnet die EFSA mit <b>6 µg</b>.</p>
 <p>Fertiges Vitamin A zählt gleich. 1 µg Retinol entspricht 1 µg RAE und 1 µg RE. Wie viel Retinol und wie viele Vorstufen im Essen stecken, entscheidet also über den Unterschied. Deshalb kannst du die Gesamtsumme nicht einfach verdoppeln.</p>
 ${kpRefs('atlas_41_D','aFaq','aEfsa')}
 <aside class="clinicalNote"><h2>Wofür gilt die Obergrenze?</h2>
 <p>Für Erwachsene nennt die EFSA langfristig <b>3.000 µg RE pro Tag</b> für vorgebildetes Vitamin A aus allen Quellen, also Retinol und seine Ester. Beta-Carotin zählt hier nicht mit. Daher zeige ich diese Grenze in keinem der beiden Gesamtbalken.</p>
 <p>Meide bei Kinderwunsch und in der Schwangerschaft Leber und Leberprodukte. Wenn du rauchst, verzichte auf Präparate mit Beta-Carotin. Möhren kannst du weiter essen.</p>${kpRefs('aLimit')}</aside>`:
 `<h2>Gleiche Portion, andere Grundlage</h2>
 <p><b>DGE und ÖGE</b> schätzen, wie viel Vitamin E der Körper verliert und wie viel er aus dem Essen aufnimmt. Für Erwachsene ergeben sich <b>8 mg</b> natürliches Vitamin E (RRR-α-Tocopherol) pro Tag.</p>
 <p><b>Die EFSA</b> orientiert sich an der üblichen Zufuhr gesunder Menschen in Europa. Sie nennt <b>11 mg</b> α-Tocopherol für Frauen und <b>13 mg</b> für Männer pro Tag. Ein einzelner Tag unter einem Schätzwert belegt keinen Mangel.</p>
 <p>Hier vergleiche ich natürliches α-Tocopherol in Lebensmitteln. Die Mengenangabe eines synthetischen Präparats ist nicht immer direkt vergleichbar.</p>
 ${kpRefs('atlas_43_D','eFaq','eEfsa')}
 <aside class="clinicalNote"><h2>Vorsicht bei hoch dosierten Präparaten</h2>
 <p>Viel Vitamin E kann das Blutungsrisiko erhöhen. Die EFSA nennt für gesunde Erwachsene langfristig <b>300 mg α-Tocopherol pro Tag</b> als Obergrenze für alle Formen zusammen aus Lebensmitteln und Präparaten. Das ist kein Zielwert.</p>
 <p>Diese Grenze gilt nicht, wenn du Gerinnungshemmer oder Mittel wie ASS einnimmst, nach einer Herz-Kreislauf-Erkrankung einem weiteren Ereignis vorbeugst oder dein Darm Vitamin K schlecht aufnimmt. Besprich Präparate dann ärztlich.</p>${kpRefs('eLimit')}</aside>`}
 <div class="detailLinks">${vitaminLink(a?43:41)}${knowledgeLink(atlasRows[i],'FAQ · Evidenz und Risiken')}${jump('vergleich-'+atlasRows[i],'Internationaler Vergleich')}${jump('analyse-'+i,'Zur Analyse · '+name(i))}${a?jump('analyse-42','Zur Analyse · Vitamin A in RE'):''}</div></article>`
}

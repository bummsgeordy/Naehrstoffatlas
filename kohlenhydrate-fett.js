const macroExamples={
 5:['kohlenhydrate','Kohlenhydrate · Was liefern Brot, Obst und Saft?'],
 6:['fett','Fett · Was ändert sich beim Tauschen?']
}
Object.assign(src,{
 macroWHO:['WHO · Kohlenhydrate und Fettqualität','https://www.who.int/news/item/17-07-2023-who-updates-guidelines-on-fats-and-carbohydrates']
})
Object.assign(findings,{
 dgeCarb:['DGE/ÖGE · Kohlenhydrate','Richtwert für eine vollwertige Mischkost.','Der Spielraum hängt auch vom Energie-, Protein- und Fettbedarf ab.','Mehr als die Hälfte der Nahrungsenergie.','Ich beziehe den Anteil auf die aufgenommene Energie. Bei der Auswahl zählen auch Ballaststoffe und Verarbeitung.'],
 dgeFat:['DGE/ÖGE · Gesamtfett','Richtwert für die Verteilung der Nahrungsenergie.','Bei hohem Energiebedarf kann der passende Anteil höher liegen.','Für gesunde Erwachsene bei geringer bis mittlerer Aktivität.','Die Zusammensetzung der Fettsäuren beurteile ich getrennt.'],
 carb:['EFSA · Kohlenhydrate','Bereich für den Energieanteil verwertbarer Kohlenhydrate.','Auch die Qualität der Quellen und die Ballaststoffzufuhr spielen eine Rolle.','Die Mitte des Bereichs hat keine Sonderstellung.','Für die Umrechnung verwende ich rund 4 kcal je Gramm.'],
 fat:['EFSA · Gesamtfett','Der Bereich orientiert sich an der Versorgung mit Fettsäuren und an beobachteten Ernährungsmustern.','Auch außerhalb der Spanne können gesunde Ernährungsmuster vorkommen.','Der obere Rand ist keine Sicherheitsgrenze.','Für die Umrechnung verwende ich rund 9 kcal je Gramm.']
})
const macroFoods={
 5:[
  ['Brot',['B311000','Weißbrot'],['B111000','Weizen&shy;voll&shy;korn&shy;brot'],[5,7,32,12],
   'Beide Brote bestehen aus Weizen. Bei gleicher Energie liefert das Vollkornbrot hier mehr Ballaststoffe. Auch Wassergehalt und Rezeptur beeinflussen, wie schwer die Portion ist.'],
  ['Apfel und Saft',['F110600','Apfelsaft'],['F110100','Apfel'],[5,7,12],
   'Der ganze Apfel liefert mehr Ballaststoffe. Die Weltgesundheitsorganisation (WHO) zählt den Zucker im Saft auch ohne Zuckerzusatz zu den freien Zuckern. Der Zucker im intakten Apfel zählt nicht dazu.']
 ],
 6:[
  ['Butter und Öl',['Q630000','Süß&shy;rahm&shy;butter'],['Q180000','Rapsöl'],[6,13,14,15],
   'Wenn du Butter durch Rapsöl ersetzt, sinkt hier die Menge gesättigter Fettsäuren. Du nimmst mehr ungesättigte Fettsäuren auf. Butter enthält auch Wasser, deshalb ist ihre Portion etwas schwerer.'],
  ['Zwei Öle',['Q120000','Olivenöl'],['Q180000','Rapsöl'],[6,13,14,15],
   'Bei fast gleicher Gesamtfettmenge liefert das Olivenöl hier mehr einfach ungesättigte Fettsäuren, das Rapsöl mehr mehrfach ungesättigte.']
 ]
}
const macroGrams=(i,kcal,percent)=>kcal*percent/100/energyFactor(i)
function macroDay(focus,kcal,percent){
 const difference=percent-(focus===5?50:30)
 const other=11-focus
 const moved=kcal*Math.abs(difference)/100
 const line=(i,x)=>{
  const refs=tagged(i,kcal,defaults())
  const amount=macroGrams(i,kcal,x)
  const legend=refs.map(o=>{
   const [label,shape,color]=colorKey(o)
   const grams=[o.x].flat().map(x=>fmt(macroGrams(i,kcal,x),0)).join('–')
   return `<span><b style="color:${color}" aria-hidden="true">${shape}</b> ${label} ${markText(o,i)} <span>(${o.t==='gt'?'über ':'≈ '}${grams} g)</span></span>`
  }).join('')
  return `<div class="macroLine"><div class="aePair"><b>${name(i)} · ${x} E%</b><span>${fmt(kcal*x/100,0)} kcal · <b>≈ ${fmt(amount,0)} g</b></span></div>
   <div class="scaled tracePlot"><div class="track chartline" aria-hidden="true"><i class="bar intake" style="width:${pct(x)}"></i>${plotGuides(refs,100)}</div>${axis(100,'E%')}</div>
   <div class="macroKey small">${legend}</div></div>`
 }
 const from=difference>0?other:focus,to=11-from
 const change=i=>fmt(moved/energyFactor(i),1)+' g '+name(i)
 return `${line(focus,percent)}${line(other,80-percent)}
 <p class="hint">${difference?`Gegenüber dem Ausgangsbeispiel tauschst du ${fmt(moved)} kcal aus. Das sind rund <b>${change(from)} weniger</b> und <b>${change(to)} mehr</b>.`:'Wähle einen anderen Anteil. Dann siehst du, wie viele Gramm du bei gleicher Tagesenergie tauschst.'}</p>
 <p class="small">${fmt(kcal)} kcal × ${percent} % ÷ ${energyFactor(focus)} kcal je Gramm ≈ ${fmt(macroGrams(focus,kcal,percent),0)} g ${name(focus)}.</p>`
}
function macroPortion(code,kcal,indices){
 const food=ensureFood(catalog.codes[code])
 if(!(food[3]>0))return null
 const grams=100*kcal/food[3]
 return {grams,values:indices.map(i=>food[i]==null?null:Materia.contribution(grams,food[i]))}
}
function macroTable(i,pair,kcal){
 const [,a,b,indices,note]=macroFoods[i][pair]
 const [left,right]=[a,b].map(([code])=>macroPortion(code,kcal,indices))
 if(!left||!right)return '<p>Ohne Energieangabe lässt sich die Portion nicht vergleichen.</p>'
 const cell=(o,j)=>o.values[j]==null?'offen':estimate(o.values[j],indices[j])
 return `<table class="macroCompare"><caption>Je ${kcal} kcal pro Portion</caption>
 <thead><tr><th scope="col">Lebensmittel</th><th scope="col">${a[1]}</th><th scope="col">${b[1]}</th></tr></thead>
 <tbody><tr><th scope="row">Portion</th><td>≈ ${fmt(left.grams,left.grams<20?1:0)} g</td><td>≈ ${fmt(right.grams,right.grams<20?1:0)} g</td></tr>
 ${indices.map((n,j)=>`<tr><th scope="row">${name(n)}</th><td>${cell(left,j)}</td><td>${cell(right,j)}</td></tr>`).join('')}</tbody></table>
 <p>${note}</p><p class="small">${jump('materia','Bundeslebensmittelschlüssel (BLS) 4.0')} · ${a[0]} und ${b[0]} · gerundete Werte</p>`
}
function macroLesson(i){
 const carbs=i===5,start=carbs?50:30,topic=atlasRows[i]
 return `<article class="read article mineralLesson macroLesson" lang="de"><div class="faqTrail">${jump('quellen','Quellen')} › Lehrbeispiele › ${name(i)}</div>
 <h1>${macroExamples[i][1]}</h1>
 <p>Ein Gramm Kohlenhydrate liefert rund 4 Kilokalorien (kcal), ein Gramm Fett rund 9. Energieprozent (E%) zeigen, wie viel der gesamten Nahrungsenergie darauf entfällt.</p>
 <section class="chart mineralLab"><h2>Was ändert sich bei gleicher Energie?</h2>
 <p class="small">Ich starte mit 50 E% Kohlenhydraten und 30 E% Fett. Die übrigen 20 E% bleiben gleich, etwa aus Eiweiß und Ballaststoffen. Dein Protokoll bleibt unverändert.</p>
 ${choices('Tagesenergie in kcal','macroCal',[1600,2000,2400].map(n=>[n,fmt(n)]),2000)}
 ${choices('Anteil aus '+(carbs?'Kohlenhydraten':'Fett'),'macroPct',[-10,-5,0,5,10].map(n=>[start+n,(start+n)+' %']),start)}
 <div class="mineralOut" id="macroDay" data-focus="${i}" aria-live="polite">${macroDay(i,2000,start)}</div></section>
 <h2>Wie lese ich die Marker?</h2>
 <p>Die Linie zeigt den Richtwert der DGE und ÖGE für gesunde Erwachsene mit geringer bis mittlerer Aktivität. Die Fläche zeigt die Spanne der EFSA. ${carbs?'Für Kohlenhydrate empfehlen DGE und ÖGE mehr als 50 E%. Genau 50 E% liegen schon im europäischen Bereich. Bei gleicher Prozentzahl steigt die Grammmenge mit der Tagesenergie.':'Die 30 E% für Fett dienen der Orientierung. Bei hohem Energiebedarf kann der passende Anteil größer sein. Die 35 E% am Rand der Fläche sind keine medizinische Obergrenze.'}</p>
 <section class="chart mineralLab"><h2>Was liefert dieselbe Energie?</h2>
 <p class="small">Hier vergleichst du zwei einzelne Lebensmittel unabhängig vom Beispieltag. Ich passe die Portionsgewichte an die gewählte Energie an.</p>
 ${pick('Lebensmittel','macroPair',macroFoods[i].map(pair=>pair[0]),0,true)}
 ${choices('Energie je Portion','macroAmount',(carbs?[50,100,150]:[45,90,135]).map(n=>[n,n+' kcal']),carbs?100:90)}
 <div id="macroTable" data-focus="${i}" aria-live="polite">${macroTable(i,0,carbs?100:90)}</div></section>
 <h2>${carbs?'Welche Kohlenhydrate wähle ich?':'Welche Fette wähle ich?'}</h2>
 <p>${carbs?'Greife oft zu Vollkornprodukten, Hülsenfrüchten, Gemüse und ganzem Obst. Wie dein Blutzucker reagiert, hängt auch von Portion und Verarbeitung ab. Die Tabelle zeigt verwertbare Kohlenhydrate. Stärke und Zucker sind darin enthalten, Ballaststoffe stehen separat. Die Stärkeangabe umfasst auch Dextrine und Glykogen.':'Ersetze einen Teil der gesättigten Fettsäuren durch ungesättigte, etwa mit pflanzlichen Ölen, oder durch ballaststoffreiche Lebensmittel wie Vollkorn. Die Fettsäuren sind Teile des Gesamtfetts. Die aufgeführten Gruppen müssen sich nicht zum Gesamtfett addieren.'}</p>
 <div class="detailLinks small">${link(src.energy[1],'DGE · Energie je Gramm')}</div>
 ${kpRefs('dgeCarb','dgeFat','carb','fat','macroWHO',...(carbs?['whoDiet','blsdoc']:[]))}
 <div class="detailLinks">${jump(...qualityExamples[i])}${jump(...macroExamples[11-i])}${knowledgeLink(topic,'Fragen und Antworten · '+name(i))}${jump('vergleich-'+topic,'Internationaler Vergleich')}${jump('analyse-'+i,'Zur Analyse · '+name(i))}</div></article>`
}

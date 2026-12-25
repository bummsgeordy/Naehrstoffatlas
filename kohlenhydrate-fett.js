const macroExamples={
 5:['kohlenhydrate','Kohlenhydrate aus Brot, Obst und Saft'],
 6:['fett','Fett · Was ändert sich beim Tauschen?']
}
Object.assign(src,{
 carbTypes:['Gesundheitsportal Österreich · Zucker, Stärke und Ballaststoffe','https://www.gesundheit.gv.at/leben/ernaehrung/info/kohlenhydrate.html'],
 carbLoad:['DGE · Glykämischer Index und glykämische Last','https://www.dge.de/wissenschaft/stellungnahmen-und-positionspapiere/stellungnahmen/glykaemischer-index-und-glykaemische-last/'],
 ddgPreg:['Deutsche Leitlinie 2026 · Ernährung, Empfehlungen 8-5 bis 8-7','https://register.awmf.org/assets/guidelines/057-008l_S3_Gestationsdiabetes-mellitus-GDM-Diagnostik-Therapie-Nachsorge_2026-12.pdf#page=86'],
 ddgTiming:['Deutsche Leitlinie 2026 · Messzeiten, Empfehlungen 8-12 bis 8-14','https://register.awmf.org/assets/guidelines/057-008l_S3_Gestationsdiabetes-mellitus-GDM-Diagnostik-Therapie-Nachsorge_2026-12.pdf#page=90'],
 ddgGoals:['Deutsche Leitlinie 2026 · Blutzuckerziele, Tabelle 15','https://register.awmf.org/assets/guidelines/057-008l_S3_Gestationsdiabetes-mellitus-GDM-Diagnostik-Therapie-Nachsorge_2026-12.pdf#page=93'],
 adaPreg:['ADA · Schwangerschaft 2027, Empfehlung 15.8 und Tabelle 15.2','https://doi.org/10.2337/dc27-S015'],
 macroWHO:['WHO · Kohlenhydrate und Fettqualität','https://www.who.int/news/item/17-07-2023-who-updates-guidelines-on-fats-and-carbohydrates']
})
const carbReading=['carbTypes','carbLoad','ddg','ada','ddgPreg','ddgTiming','ddgGoals','adaPreg']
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
 ${carbs?`<div class="lessonNav" role="navigation" aria-label="Auf dieser Seite">${[['macroEnergy','Energie'],['macroFoods','Portionen'],['carbKinds','Zucker und Stärke'],['carbType2','Typ-2-Diabetes'],['carbPreg','Schwangerschaftsdiabetes']].map(([id,label])=>`<button type="button" class="none" data-jump-group="${id}">${label}</button>`).join('')}</div>`:''}
 <p>Kohlenhydrate liefern etwa 4 Kilokalorien (kcal) je Gramm, Fett 9. Energieprozent (E%) beziehen sich auf die Tagesenergie.</p>
 <section class="chart mineralLab"><h2 id="macroEnergy">Was ändert sich bei gleicher Energie?</h2>
 <p class="small">Beispiel für gesunde Erwachsene. Du tauschst Kohlenhydrate gegen Fett oder umgekehrt. Die übrigen 20 E% und dein Protokoll bleiben unverändert.</p>
 <div class="macroControls">${choices('Tagesenergie in kcal','macroCal',[1600,2000,2400].map(n=>[n,fmt(n)]),2000)}
 ${choices('Anteil aus '+(carbs?'Kohlenhydraten':'Fett'),'macroPct',[-10,-5,0,5,10].map(n=>[start+n,(start+n)+' %']),start)}</div>
 <div class="mineralOut" id="macroDay" data-focus="${i}" aria-live="polite">${macroDay(i,2000,start)}</div></section>
 <h2>Wie lese ich die Marker?</h2>
 <p>Die Linie zeigt den Richtwert der DGE und ÖGE für gesunde Erwachsene mit geringer bis mittlerer Aktivität. Die Fläche zeigt die Spanne der EFSA. ${carbs?'Für Kohlenhydrate empfehlen DGE und ÖGE mehr als 50 E%. Genau 50 E% liegen schon im europäischen Bereich. Bei gleicher Prozentzahl steigt die Grammmenge mit der Tagesenergie.':'Die 30 E% für Fett dienen der Orientierung. Bei hohem Energiebedarf kann der passende Anteil größer sein. Die 35 E% am Rand der Fläche sind keine medizinische Obergrenze.'}</p>
 <section class="chart mineralLab"><h2 id="macroFoods">Was liefert dieselbe Energie?</h2>
 <p class="small">Hier vergleichst du zwei einzelne Lebensmittel unabhängig vom Beispieltag. Ich passe die Portionsgewichte an die gewählte Energie an.</p>
 <div class="macroControls">${pick('Lebensmittel','macroPair',macroFoods[i].map(pair=>pair[0]),0,true)}
 ${choices('Energie je Portion','macroAmount',(carbs?[50,100,150]:[45,90,135]).map(n=>[n,n+' kcal']),carbs?100:90)}</div>
 <div id="macroTable" data-focus="${i}" aria-live="polite">${macroTable(i,0,carbs?100:90)}</div></section>
 ${carbs?carbGuide():`<h2>Welche Fette wähle ich?</h2>
 <p>Ersetze einen Teil der gesättigten Fettsäuren durch ungesättigte, etwa mit pflanzlichen Ölen, oder durch ballaststoffreiche Lebensmittel wie Vollkorn. Die Fettsäuren sind Teile des Gesamtfetts. Die aufgeführten Gruppen müssen sich nicht zum Gesamtfett addieren.</p>`}
 <div class="detailLinks small">${link(src.energy[1],'DGE · Energie je Gramm')}</div>
 ${kpRefs('dgeCarb','dgeFat','carb','fat','macroWHO',...(carbs?['whoDiet','blsdoc']:[]))}
 <div class="detailLinks">${jump(...qualityExamples[i])}${carbs?'':jump(...omegaRoute)}${jump(...macroExamples[11-i])}${knowledgeLink(topic,'Fragen und Antworten · '+name(i))}${jump('vergleich-'+topic,'Internationaler Vergleich')}${jump('analyse-'+i,'Zur Analyse · '+name(i))}</div></article>`
}

function carbGuide(){
 return `<section class="carbGuide">
 <h2 id="carbKinds">Was unterscheidet Zucker und Stärke?</h2>
 <div class="chainTypes">
 <div><h3>Einfachzucker</h3><p>Ein Baustein. Traubenzucker (Glukose) und Fruchtzucker (Fruktose) stecken zum Beispiel in Obst.</p></div>
 <div><h3>Zweifachzucker</h3><p>Zwei verbundene Bausteine. Dazu gehören Haushaltszucker (Saccharose) und Milchzucker (Laktose).</p></div>
 <div><h3>Stärke</h3><p>Viele Glukosebausteine bilden lange Ketten. Stärke steckt etwa in Brot, Kartoffeln und Linsen.</p></div>
 </div>
 <p>Einfach- und Zweifachzucker zählen zu den kurzkettigen Kohlenhydraten, Stärke zu den langkettigen. In der Tabelle zähle ich Zucker und verwertbare Stärke zu den Kohlenhydraten. Die Stärkeangabe umfasst auch Dextrine und Glykogen. Ballaststoffe zeige ich separat.</p>
 <p><strong>Was ist im Alltag günstig?</strong> Wähle oft Vollkorn, Hülsenfrüchte, Gemüse und ganzes Obst. Sie liefern Ballaststoffe. Trinke lieber Wasser als Limonade oder Saft. Auch ohne Zuckerzusatz zählt der Zucker im Saft zu den freien Zuckern.</p>
 <h3>Warum kann auch Weißbrot den Blutzucker rasch erhöhen?</h3>
 <p>Deine Verdauung kann die langen Stärkeketten in fein gemahlenem Brot schnell zerlegen. Die Kettenlänge allein sagt deshalb wenig aus. Auch die Struktur des Lebensmittels, die Portion und die übrige Mahlzeit spielen eine Rolle.</p>
 <p>Der <strong>glykämische Index</strong> vergleicht die Blutzuckerwirkung bei gleicher Menge verwertbarer Kohlenhydrate. Die <strong>glykämische Last</strong> berücksichtigt zusätzlich die Portion. Bei einem angenommenen Index von 60 und 20 g verwertbaren Kohlenhydraten pro Scheibe beträgt die Last 60 × 20 ÷ 100 = 12. Zwei Scheiben ergeben 24. ${cite('loadExample')} Wie stark dein Blutzucker nach dem Frühstück steigt, lässt sich daraus nicht vorhersagen.</p>
 ${kpRefs('carbTypes','carbLoad')}
 <h2 id="carbType2">Welche Kohlenhydrate passen bei Typ-2-Diabetes?</h2>
 <p>Welcher Anteil für dich passt, hängt von deinen Gewohnheiten, Medikamenten und Behandlungszielen ab. Die Energieanteile im Beispiel oben sind allgemeine Orientierungswerte.</p>
 <div class="diabetesViews">
 <div><h3>Deutsche Diabetes Gesellschaft (DDG)</h3>
 <p>Bevorzuge Vollkorn, Hülsenfrüchte und Nüsse. Für die Beratung nennt die DDG 30 g Ballaststoffe pro Tag. Wenn du abnehmen möchtest, kann es vor allem kurzfristig helfen, die Kohlenhydratmenge moderat zu senken.</p>
 <div class="detailLinks small">${link(ddgPdf+'#page=4','DDG · Kohlenhydratmenge')}${link(src.ddg[1],'DDG · Auswahl und Ballaststoffe')}${jump('ddg','Alle Empfehlungen der DDG')}</div></div>
 <div><h3>American Diabetes Association (ADA)</h3>
 <p>Wähle möglichst wenig verarbeitete Lebensmittel. Die ADA empfiehlt mindestens 14 g Ballaststoffe je 1.000 kcal. Ersetze süße Getränke durch Wasser. Manchen Erwachsenen hilft eine geringere Kohlenhydratmenge bei der Blutzuckerkontrolle.</p>
 <div class="detailLinks small">${link(src.ada[1],'ADA 2027 · Empfehlungen 5.14, 5.20 und 5.23')}</div></div>
 </div>
 <p class="hint">Wenn du Insulin oder Medikamente mit Unterzuckerungsrisiko nutzt, besprich größere Änderungen der Kohlenhydratmenge vorab mit deinem Behandlungsteam.</p>
 <h2 id="carbPreg">Wie kontrolliere ich den Blutzucker bei Schwangerschaftsdiabetes?</h2>
 <p>Bei Schwangerschaftsdiabetes (Gestationsdiabetes) hilft dir eine Ernährungsberatung, die Mahlzeiten zu planen. Bevorzuge ballaststoffreiche Lebensmittel mit niedrigem glykämischem Index, etwa Linsen. Die Fachleute der deutschen Leitlinie empfehlen gemeinsam, <strong>175 g Kohlenhydrate täglich</strong> nicht zu unterschreiten. Die amerikanische Diabetesgesellschaft (ADA) nennt diese Menge für Schwangere allgemein.</p>
 <p>Zu Beginn empfiehlt die deutsche Leitlinie für ein bis zwei Wochen vier Messungen am Tag. Miss morgens nüchtern und eine oder zwei Stunden nach Beginn jeder Hauptmahlzeit. Vereinbare mit deinem Behandlungsteam, welcher Zeitpunkt für dich passt und wie oft du danach messen solltest.</p>
 <table class="glucoseGoals"><caption>Blutzucker selbst messen · Welche Ziele gelten?</caption>
 <thead><tr><th scope="col">Zeitpunkt</th><th scope="col">mg/dl</th><th scope="col">mmol/l</th></tr></thead>
 <tbody><tr><th scope="row">Nüchtern und vor dem Essen · deutsche Leitlinie</th><td>65–95</td><td>3,6–5,3</td></tr>
 <tr><th scope="row">Nüchtern · ADA bei Gestationsdiabetes ohne Insulin</th><td>&lt; 95</td><td>&lt; 5,3</td></tr>
 <tr><th scope="row">1 Stunde nach Beginn der Mahlzeit · beide</th><td>&lt; 140</td><td>&lt; 7,8</td></tr>
 <tr><th scope="row">oder nach 2 Stunden · beide</th><td>&lt; 120</td><td>&lt; 6,7</td></tr></tbody></table>
 <p class="small">Zähle ab dem ersten Bissen. Beide Leitlinien nennen nach dem Essen dieselben oberen Ziele. &lt; bedeutet „unter“. Die Einheiten sind Milligramm pro Deziliter (mg/dl) und Millimol pro Liter (mmol/l).</p>
 <p class="hint">Halte dich an die mit deinem Team vereinbarten Ziele für die Messung am Finger. Für die Diagnose beim Zuckerbelastungstest gelten andere Grenzen. Mit Insulin sind auch Untergrenzen wichtig. Bei wiederholt auffälligen Werten melde dich bei deinem Behandlungsteam. Ändere Medikamente bitte nur nach Rücksprache.</p>
 ${kpRefs('ddgPreg','ddgTiming','ddgGoals','adaPreg')}
 </section>`
}

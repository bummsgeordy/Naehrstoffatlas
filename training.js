// Das Profil bleibt im Atlas. Materia berechnet wie bei Foodie Ruheumsatz und PAL.
const activityModes=[
 [0,'Sport bereits enthalten'],[3,'Bis 5 Std. ohne Zuschlag'],
 [2,'4–5 × 30–60 Min.'],[1,'Über 5 Std. Training']
]
function trainingModel(person){
 const mode=person.training??0
 const base=Materia.normalized(person)
 const v=Materia.calculate(mode===0?base:{...base,activityIncludesTraining:false,training:({1:'unquantified',2:'example',3:'none'})[mode]})
 if(!v.ok)return null
 const separate=mode===1
 const bonus=separate&&Number.isSafeInteger(person.netWeek)&&person.netWeek>0?person.netWeek/7:0
 const kcal=separate?(bonus?Math.round((v.raw+bonus)/10)*10:null):v.kcal
 return {...v,baseKcal:v.kcal,kcal,bonus,pal:v.raw/v.rest,open:kcal===null}
}
function trainingProfile(){
 return `<section class="training"><div>${choices('Sport pro Woche','training',activityModes,p.training,true)}</div>
 <p class="small" id="sportHelp">${trainingHint()}</p>
 <div id="netInput" ${p.training===1?'':'hidden'}><label class="label">Zusätzliche Trainingsenergie in kcal pro Woche (optional)
 <input type="number" id="netWeek" autocomplete="off" inputmode="numeric" min="1" step="1" value="${p.netWeek??''}" aria-describedby="netNote"></label>
 <small id="netNote">Nur aktive Kalorien der Sporteinheiten über den Alltag hinaus. Keine Ruhekalorien oder Tagesgesamtwerte. Bei Unsicherheit leer lassen.</small></div></section>`
}
function trainingHint(){
 return ['Wähle die Gesamtaktivität einschließlich Sport. Es gibt keinen weiteren Zuschlag.',
 'Wähle oben nur deinen Alltag. Die Stundenzahl allein verrät den Verbrauch nicht. Aus einer Wochensumme berechne ich den Tagesdurchschnitt.',
 'Wähle oben nur deinen Alltag. Für dieses Wochenbeispiel erhöht sich der Aktivitätsfaktor (PAL) einmalig um 0,3.',
 'Wähle oben deinen Alltag. Die Rechnung enthält keinen zusätzlichen Sportverbrauch.'][p.training]
}
function syncTraining(){
 $('activity').querySelector('legend').textContent=p.training?'Alltag ohne Sport':'Alltag einschließlich Sport'
 $('netInput').hidden=p.training!==1
 $('sportHelp').textContent=trainingHint()
 if(p.training!==1){p.netWeek=null;$('netWeek').value=''}
}
const trainingRange=kg=>[1.2*kg,2*kg]
function trainingResult(){
 const v=trainingModel(p)
 if(!v||unavailable())return Materia.result(p,unavailable())
 const energy=v.open?'Alltag ohne Training':'Geschätzter Verbrauch'
 const calculation=`≈ ${fmt(v.rest,0)} kcal in Ruhe × PAL ${fmt(v.pal)}${v.bonus?' + ≈ '+fmt(v.bonus,0)+' kcal Training pro Tag':''}`
 const sport=p.training===1
 const weight=proteinWeight(p)
 const protein=weight?shortModel(weight):modelEligible(p)&&p.skipModel?`<p>${modelExcluded} ${jump(...weightRoute)}</p>`:sport&&suitable()?`<p><b>Sport · ${trainingRange(p.kg).map(x=>fmt(x,0)).join('–')} g Protein pro Tag</b><br>1,2–2,0 g/kg je nach Trainingsziel. ${cite('sport')}</p>`:sport?'<p>Die passende Proteinmenge bleibt bei diesem Profil offen.</p>':''
 return `<div class="materia-output"><div>${energy}<b>≈ ${fmt(v.kcal??v.baseKcal,0)} kcal/Tag</b></div><div>BMI<b>≈ ${fmt(v.bmi,1)} kg/m²</b></div></div>
 <div class="materia-note">${calculation}. ${v.open?(p.netWeek==null?'Gesamtverbrauch offen.':'Bitte eine positive ganze Zahl angeben. Gesamtverbrauch offen.'):''}${protein}</div>`
}
function trainingRules(i,person,rs){
 if(!rs.length||![3,4,6].includes(i))return rs
 if(i===4){
  if(person.training!==1||!rs.some(o=>o.k==='protein'))return rs
  return [{a:'D',k:'sport',agency:'DGE · Sport',t:'interval',x:trainingRange(person.kg),basisText:`Über 5 Std. Training pro Woche · 1,2–2,0 g/kg × ${fmt(person.kg,3)} kg`,
   at:'DGE · Position zur Proteinzufuhr im Sport · Trainingsumfang über fünf Stunden pro Woche',
   note:'Die Spanne hängt von Trainingszustand, Belastung und Ziel ab. Die allgemeinen Referenzen dienen der Einordnung.'},...rs]
 }
 const v=trainingModel(person)
 if(!v)return []
 if(i===6){
  if(person.training===1||v.pal>1.70001)return rs.map(o=>o.k==='dgeFat'?{...o,t:'context'}:o)
  return rs
 }
 const primary=rs[0]
 if(!person.training||person.training===3)return rs.map(o=>o.a==='E'?{...o,note:'Gruppenmittel mit eigenen Referenzgewichten. Es dient der Einordnung.'}:person.training===3?{...o,note:'Alltag ohne zusätzlichen Sportzuschlag.'}:o)
 if(v.open)return []
 const what=v.bonus?`+ ${fmt(person.netWeek,0)} kcal/Woche ÷ 7`:'inklusive 0,3 PAL für Sport'
 return [{...primary,x:v.kcal,basisText:`${fmt(person.kg,3)} kg · ${person.age} Jahre · ${sexes[person.sex]} · ≈ ${fmt(v.rest,0)} kcal × PAL ${fmt(v.pal)} ${what}`,
  note:'Auf 10 kcal gerundetes Tagesmittel. Die Vergleichstabellen mit festen Aktivitätsstufen passen nicht zum gesonderten Trainingszuschlag.'}]
}
function trainingContext(){
 if(!p.training||!valid()||unavailable())return ''
 return ' · '+activityModes.find(([id])=>id===p.training)[1]+(trainingModel(p).open?' · Trainingsenergie offen':'')
}
const usRoute=['usa','US-Empfehlungen 2025–2030']
const proteinSources={
 opReview:['Übersicht zur Nachsorge nach bariatrischer Operation · 2026','https://link.springer.com/article/10.1186/s12986-026-01115-2'],
 eras:['ERAS · Ernährung nach bariatrischen Eingriffen','https://link.springer.com/article/10.1007/s00268-021-06394-9'],
 omm:['EASO und ESPEN · Ernährung unter Adipositasmedikation 2026','https://www.espen.org/images/files/ESPEN-Fact-Sheets/ESPEN-Fact-Sheet-Nutritional-risk-OMM.pdf'],
 athlete:['DGE · Sport über fünf Stunden pro Woche','https://www.dge.de/presse/meldungen/2020/positionspapier-zur-proteinzufuhr-im-sport/'],
 usDga:['Dietary Guidelines for Americans 2025–2030','https://cdn.realfood.gov/DGA_508.pdf']
}
Object.assign(src,proteinSources)
findings.sport=['DGE · Sporternährung','Positionspapier zur Proteinzufuhr im Sport.','Unterschiedliche Trainingsarten, Intensitäten und Ziele.','Orientierung bei mehr als fünf Trainingsstunden pro Woche.','Die Spanne dient der Planung. Ihre obere Grenze ist kein allgemeines Trainingsziel.']
function proteinSituations(){
 return `<section class="caseProtein"><h2>Wann kann mehr Protein sinnvoll sein?</h2>
 <h3 id="sportProtein">Sport und Muskelaufbau</h3>
 <p>Bis fünf Stunden Sport pro Woche gilt für gesunde Erwachsene die übliche altersabhängige Empfehlung. Bei <b>mehr als fünf Stunden Training</b> nennt die DGE <b>1,2–2,0 g pro kg Körpergewicht am Tag</b>. Entscheidend sind Belastung, Trainingsphase und Ziel. Mehr ist nicht automatisch besser. ${cite('athlete')}</p>
 <div class="detailLinks">${jump('erfassen','Sport im Rechner angeben')}${link('https://foodie.engert.me/grundlagen-eiweiss.html','Zum Eiweißrechner bei Foodie')}</div>
 <h3 id="surgeryProtein">Nach einer bariatrischen Operation</h3>
 <p>Bei kleinen Essensmengen ist es oft schwer, genug Protein aufzunehmen. Nach Schlauchmagen oder Roux-en-Y-Magenbypass nennt eine Übersicht von 2026 als Orientierung <b>mindestens 60 g täglich</b> und für die Planung <b>1,2–1,5 g pro kg Idealgewicht am Tag</b>. Maßgeblich sind OP-Verfahren, Kostaufbau, Verträglichkeit und das Nachsorgeteam. Bei stärker eingeschränkter Aufnahme kann der Bedarf abweichen. ${cite('opReview')} · ${cite('eras')}</p>
 <h3 id="incretinProtein">Beim Abnehmen mit Inkretinen</h3>
 <p>Unter GLP-1- oder GIP/GLP-1-Medikamenten wie Semaglutid oder Tirzepatid sinkt oft der Appetit. Proteinreiche kleine Mahlzeiten und angepasstes Krafttraining helfen, die Muskulatur zu erhalten. EASO und ESPEN nennen 2026 als Orientierung <b>1,0–1,5 g pro kg angepasstem Körpergewicht am Tag</b>, mindestens 60 g täglich. ${cite('omm')}</p>
 <p class="small">Beim angepassten Gewicht wird zum Gewicht bei einem BMI von 25 ein Viertel des darüberliegenden Gewichts addiert. Das ist eine andere Rechengröße als das Idealgewicht nach einer Operation.</p>
 <p class="hint">Besprich deine individuelle Menge bei einer Operation, Adipositasmedikation oder Nierenkrankheit mit deinem Behandlungsteam. Die Bereiche werden weder addiert noch als persönliches Therapieziel berechnet.</p>
 <h3>Was empfehlen die USA?</h3>
 <p>Die US-Ernährungsleitlinie 2025–2030 nennt für die Essensplanung <b>1,2–1,6 g/kg täglich</b>, angepasst an den Energiebedarf. Die nordamerikanische Referenzzufuhr für gesunde Erwachsene beträgt weiterhin 0,8 g/kg. ${jump(...usRoute)} · ${cite('dgaProtein')}</p></section>`
}
function foodieProteinLinks(){
 const base='https://foodie.engert.me/grundlagen-proteinqualitaet.html'
 return `<aside class="foodieAA"><b>Proteinqualität bei Foodie</b><div class="detailLinks">${link(base+'#diaas','DIAAS und Aufnahme im Dünndarm')}${link(base+'#mix','Aminosäuren zweier Lebensmittel vergleichen')}</div></aside>`
}
function usPage(){
 return `<article class="read article caseProtein">${back()}<h1>${usRoute[1]}</h1>
 <p>Die Dietary Guidelines for Americans beschreiben, wie sich Mahlzeiten zusammenstellen lassen. Die Referenzwerte des Institute of Medicine (IOM) für die USA und Kanada beantworten eine andere Frage. Sie geben an, welche Zufuhr den Bedarf fast aller gesunden Menschen einer Gruppe decken soll.</p>
 <p>${iomGuide()}</p><h2 class="gap">Was bedeutet das für den Vergleich?</h2>
 <h3>Protein</h3><p>Für die Essensplanung 1,2–1,6 g/kg Körpergewicht täglich, angepasst an den Energiebedarf. Die RDA des IOM liegt bei 0,8 g/kg. Beides kannst du in der ${jump('analyse-4','Proteinzeile')} über „Weitere Empfehlungen“ vergleichen, wenn das Profil passt. ${cite('dgaProtein')}</p>
 <h3>Gesättigte Fettsäuren</h3><p>Im Allgemeinen höchstens 10 % der täglichen Energie. Das gilt für die gesättigten Fettsäuren und nicht für den gesamten Fettanteil. ${jump('analyse-6','Fettsäuren ansehen')}</p>
 <h3>Zugesetzter Zucker</h3><p>Möglichst vermeiden, höchstens 10 g pro Mahlzeit. Der BLS-Gesamtzucker schließt natürlich vorkommende Zucker ein. Daraus lässt sich keine Menge für zugesetzten Zucker pro Mahlzeit berechnen. ${jump('analyse-5','Kohlenhydrate ansehen')}</p>
 <h3>Natrium</h3><p>Für die Allgemeinbevölkerung ab 14 Jahren unter 2.300 mg täglich. Bei hohen Schweißverlusten im Sport kann die Situation anders sein. ${jump('analyse-40','Natrium ansehen')}</p>
 <p>${cite('usDga')} · Seiten 3–6</p>
 <h2 class="gap">Zink und Selen</h2>
 <p>Hier verwendet der Atlas die nordamerikanischen Referenzwerte für Erwachsene außerhalb von Schwangerschaft und Stillzeit. Anders als bei DGE/ÖGE und EFSA gibt es für Zink nur einen Wert je Referenzgruppe. ${cite('iomElements')}</p>
 <div class="detailLinks">${zincLink()}${seleniumLink()}${jump('vergleich','Internationaler Vergleich')}</div></article>`
}

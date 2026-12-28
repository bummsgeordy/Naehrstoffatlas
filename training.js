// Materia liefert den Ruheumsatz und den gewählten Aktivitätsfaktor.
// Nur getrennt erfasste, zusätzliche Trainingsenergie wird addiert.
const highTraining=x=>x.training===1
const separateEnergy=x=>highTraining(x)&&x.splitSport===true
function trainingModel(person){
 const separate=separateEnergy(person)
 const base=Materia.normalized(person)
 const v=Materia.calculate(separate?{...base,activityIncludesTraining:false,training:'unquantified'}:base)
 if(!v.ok)return null
 const bonus=separate&&Number.isSafeInteger(person.netWeek)&&person.netWeek>0?person.netWeek/7:0
 const kcal=separate?(bonus?Math.round((v.raw+bonus)/10)*10:null):v.kcal
 return {...v,baseKcal:v.kcal,kcal,bonus,pal:v.raw/v.rest,open:kcal===null}
}
function trainingProfile(){
 return `<section id="sportBlock" class="training" ${unavailable()?'hidden':''}>
 <label class="check"><input type="checkbox" autocomplete="off" id="training" aria-controls="sportOptions" ${highTraining(p)?'checked':''}><b>Ich trainiere mehr als 5 Stunden pro Woche</b></label>
 <div id="sportOptions" ${highTraining(p)?'':'hidden'}>
 ${check('splitSport','Trainingskalorien getrennt erfassen')}
 <div id="netInput" ${separateEnergy(p)?'':'hidden'}><label class="label">Aktive Trainingskalorien pro Woche (kcal)
 <input type="number" id="netWeek" autocomplete="off" inputmode="numeric" min="1" step="1" value="${p.netWeek??''}" aria-describedby="sportHelp"></label></div></div>
 <p class="small" id="sportHelp">${trainingHint()}</p></section>`
}
function trainingHint(){
 if(separateEnergy(p))return 'Wähle oben nur deinen Alltag ohne Training. Trage hier den zusätzlichen Verbrauch deiner Einheiten ein. Ich teile die Wochenmenge durch sieben.'
 if(highTraining(p))return 'Wähle oben die Aktivität einschließlich Training. Je nach Alter und Gewicht kann sich der Proteinvergleich ändern. Für den Energieverbrauch zählt deine Gesamtaktivität.'
 return 'Wähle deine durchschnittliche Aktivität mit Beruf, Freizeit und Sport. Bis einschließlich fünf Stunden ist keine weitere Angabe nötig.'
}
function syncTraining(){
 const sport=highTraining(p)
 $('sportBlock').hidden=unavailable()
 if(!sport){p.splitSport=false;$('splitSport').checked=false}
 const separate=separateEnergy(p)
 $('activity').querySelector('legend').textContent=separate?'Alltag ohne Training':'Alltag einschließlich Sport'
 $('sportOptions').hidden=!sport
 $('netInput').hidden=!separate
 $('netWeek').disabled=!separate
 $('sportHelp').textContent=trainingHint()
 if(!separate){p.netWeek=null;$('netWeek').value=''}
}
const trainingRange=kg=>[1.2*kg,2*kg]
function trainingResult(){
 if(!valid())return Materia.result(p,true)
 if(Materia.weightHold(p))return '<p class="intakeAlert">'+Materia.weightHold(p)+' '+jump('faq-gewicht','Ernährungszustand und Kostaufbau')+'</p>'
 if(p.lowIntake)return '<p class="small">Energie- und Nährstoffziele sind ausgesetzt. Bitte plane den Kostaufbau ärztlich begleitet.</p>'
 if(p.stage)return `<p class="small">${stageMessage(p)}</p>`
 const v=trainingModel(p)
 if(!v||unavailable())return Materia.result(p,unavailable())
 const energy=v.open?'Alltag ohne Training':'Geschätzter Verbrauch'
 const calculation=`≈ ${fmt(v.rest,0)} kcal in Ruhe × PAL ${fmt(v.pal)}${v.bonus?' + ≈ '+fmt(v.bonus,0)+' kcal Training pro Tag':''}`
 const weight=proteinWeight(p),target=refs(4,0)[0]
 const protein=conflictFor(4)?'<p>⚠ Zielkonflikt bei Protein. Bitte kläre die Menge mit deinem Behandlungsteam.</p>':weight?shortModel(weight):modelEligible(p)&&p.skipModel?`<p>${modelExcluded} ${jump(...weightRoute)}</p>`:
  target?.k==='sport'?`<p><b>Sport · ${fmtRef(target,4)} Protein pro Tag</b><br>1,2–2,0 g/kg je nach Trainingsziel. ${cite('athlete')}</p>`:
  target?`<p><b>Protein · ${fmtRef(target,4)} pro Tag</b> (DGE/ÖGE)</p>${p.age>=65&&highTraining(p)?'<p>'+seniorSportText()+'</p>':''}`:'<p>Die passende Proteinmenge bleibt bei diesem Profil offen.</p>'
 return `<div class="materia-output"><div>${energy}<b>≈ ${fmt(v.kcal??v.baseKcal,0)} kcal/Tag</b></div><div>BMI ${helpButton('bmi')}<b>≈ ${fmt(v.bmi,1)} kg/m²</b></div></div>
 <div class="materia-note">${calculation}. ${v.open?'Gesamtverbrauch offen. Gib positive ganze kcal pro Woche an oder deaktiviere die getrennte Erfassung.':''}${protein}</div>`
}
function seniorSportText(){
 return 'Ab 65 Jahren zeige ich den allgemeinen Schätzwert. Die DGE nennt für intensiven Sport je nach Belastung und Ziel 1,2–2,0 g/kg. Für ältere Sporttreibende gibt es dort keine eigene Spanne. '+cite('athlete')
}
function trainingRules(i,person,rs){
 if(!rs.length||![3,4,6].includes(i))return rs
 if(i===4){
  if(person.age>=65||!highTraining(person)||!rs.some(o=>o.k==='protein'))return rs
  return [{a:'D',k:'sport',agency:'DGE · Sport',t:'interval',x:trainingRange(person.kg),basisText:`Über 5 Std. Training pro Woche · 1,2–2,0 g/kg × ${fmt(person.kg,3)} kg`,
   at:'DGE · Position zur Proteinzufuhr im Sport · Trainingsumfang über fünf Stunden pro Woche',
   note:'Die Spanne hängt von Trainingszustand, Belastung und Ziel ab. Die allgemeinen Referenzen dienen der Einordnung.'},...rs]
 }
 const v=trainingModel(person)
 if(!v)return []
 if(i===6){
  if(v.open||(v.raw+v.bonus)/v.rest>1.70001)return rs.map(o=>o.k==='dgeFat'?{...o,t:'context'}:o)
  return rs
 }
 if(!separateEnergy(person))return rs.map(o=>o.a==='E'?{...o,note:'Gruppenmittel mit eigenen Referenzgewichten. Es dient der Einordnung.'}:o)
 if(v.open)return []
 return [{...rs[0],x:v.kcal,basisText:`${fmt(person.kg,3)} kg · ${person.age} Jahre · ${sexes[person.sex]} · ≈ ${fmt(v.rest,0)} kcal × PAL ${fmt(v.pal)} ohne Training + ${fmt(person.netWeek,0)} kcal/Woche ÷ 7`,
  note:'Auf 10 kcal gerundetes Tagesmittel. Die Vergleichstabellen mit festen Aktivitätsstufen passen nicht zum gesonderten Trainingszuschlag.'}]
}
function trainingContext(){
 if(!highTraining(p)||!valid()||unavailable())return ''
 return ' · Über 5 Std. Training/Woche'+(separateEnergy(p)?trainingModel(p).open?' · Trainingsenergie offen':' · Training separat':' · im Alltag enthalten')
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
 ${muscleDetails()}
 <p>Bei langen, intensiven Einheiten spielen auch Kohlenhydrate eine Rolle. Die passende Menge hängt von Dauer, Belastung und Erholung bis zum nächsten Training ab. Eine Menge pro Trainingsstunde ist kein Tagesziel. ${cite('activeCarbs')}</p>
 <div class="detailLinks">${jump('erfassen','Sport im Rechner angeben')}${link('https://foodie.engert.me/grundlagen-eiweiss.html','Zum Eiweißrechner bei Foodie')}</div>
 <h3 id="surgeryProtein">Nach einer Magenverkleinerung oder Magenbypass-Operation</h3>
 <p>Bei kleinen Essensmengen ist es oft schwer, genug Protein aufzunehmen. Nach Schlauchmagen oder Roux-en-Y-Magenbypass nennt eine Übersicht von 2026 als Orientierung <b>mindestens 60 g täglich</b> und für die Planung <b>1,2–1,5 g pro kg Idealgewicht am Tag</b>. Maßgeblich sind OP-Verfahren, Kostaufbau, Verträglichkeit und das Nachsorgeteam. Bei stärker eingeschränkter Aufnahme kann der Bedarf abweichen. ${cite('opReview')} · ${cite('eras')}</p>
 <p>${jump('faq-magenoperation','Nachsorge und Warnzeichen nach einer Magenoperation')}</p>
 <h3 id="incretinProtein">Beim Abnehmen mit Inkretinen</h3>
 <p>Medikamente wie Semaglutid oder Tirzepatid können deinen Appetit stark bremsen. Um Muskeln zu erhalten, empfiehlt die DDG, auf ausreichend Eiweiß zu achten, die Kraft zu trainieren und Veränderungen von Kraft, Gewicht und Trinkmenge mit dem Behandlungsteam zu besprechen. ${ddgSource(13,'Inkretine')}</p>
 <p>Wenn du sehr wenig isst <strong>und</strong> rasch abnimmst, lass deine Versorgung zeitnah prüfen. Dann empfiehlt die DDG ein Multivitaminpräparat. Welches für dich passt, klärst du mit deinem Behandlungsteam. Diabetes allein ist kein Grund für eine routinemäßige Einnahme. ${ddgLink('text')}</p>
 <p>EASO und ESPEN nennen bei Medikamenten zur Gewichtsabnahme als Orientierung <b>1,0–1,5 g pro kg angepasstem Körpergewicht am Tag</b>, mindestens 60 g täglich. ${cite('omm')}</p>
 <p class="small">Beim angepassten Gewicht wird zum Gewicht bei einem BMI von 25 ein Viertel des darüberliegenden Gewichts addiert. Diese Formel unterscheidet sich vom Idealgewicht nach einer Operation und vom allgemeinen Rechenbeispiel des Atlas bei Adipositas.</p>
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

// Nur redaktionell geprüfte Paare für dieselbe klinische Frage eintragen.
// Die Beispielzahlen der FAQ werden ausschließlich in den Tests als Regeln benutzt.
const clinicalPairs=[]
function incompatible(pair,person){
 const {lower,upper}=pair
 return pair.review==='unresolved' && pair.applies(person) &&
  ['question','unit','period','basis'].every(k=>lower[k]&&lower[k]===upper[k]) &&
  [lower,upper].every(r=>Number.isFinite(r.value)&&r.value>=0&&r.population&&r.source&&r.location&&r.url)&&
  ['min','gt'].includes(lower.op)&&['max','lt'].includes(upper.op)&&
  (lower.value>upper.value||lower.value===upper.value&&(lower.op==='gt'||upper.op==='lt'))
}
const conflictFor=i=>clinicalPairs.find(pair=>pair.i===i&&incompatible(pair,p))
function conflictEvidence(i,plain=false){
 const pair=conflictFor(i)
 if(!pair)return ''
 const rows=[pair.lower,pair.upper].map(r=>{
  const direction={min:'mindestens',max:'höchstens',gt:'mehr als',lt:'weniger als'}[r.op]
  const line=`${r.population} · ${direction} ${fmt(r.value,6)} ${r.unit} ${r.period} · ${r.basis}`
  return plain?line+' · '+r.source+' · '+r.location+' · '+r.url:`<p>${line}<br>${link(r.url,r.source+' · '+r.location)}</p>`
 })
 const message='Diese beiden Empfehlungen lassen sich nicht gleichzeitig einhalten. Bitte kläre mit deiner Ärztin oder deinem Arzt, welche für dich Vorrang hat.'
 return plain?['Zielkonflikt',message,...rows].join(' | '):`<div class="clinical"><strong>⚠ Zielkonflikt bei ${name(i)}</strong><p>${message}</p></div>${rows.join('')}`
}
const hasFood=rows=>rows.some(([,g])=>g>0)
let completeRequested=false
const onlyComplete=()=>completeRequested&&week&&!manual&&dayList().some((d,n)=>hasFood(d)&&!partialAt(n))&&dayList().some((d,n)=>suppRecorded(d,n)&&partialAt(n))
function includedDays(){
 const filter=onlyComplete()
 return dayList().map((d,n)=>suppRecorded(d,n)&&(!filter||!partialAt(n)))
}
const countedDays=()=>week?includedDays().filter(Boolean).length:1
const dayDivisor=()=>Math.max(1,countedDays())
const partlyRecorded=new Set()
const partialKey=n=>manual?'manual':customKey()+'-'+n
const partialAt=n=>partlyRecorded.has(partialKey(n))||suppOnly(n)
const incompleteLog=()=>manual?partialAt(0):!onlyComplete()&&dayList().some((d,n)=>partialAt(n)&&suppRecorded(d,n))
const partialChoice=()=>suppOnly(day)?'<span class="small">Ohne Lebensmittel automatisch unvollständig</span>':check('partialLog',manual?'In den Werten fehlen noch Mahlzeiten oder Getränke.':'Tag noch unvollständig',partialAt(day))
function periodLabel(){
 const n=manual?1:countedDays()
 if(onlyComplete())return n===1?'1 vollständig erfasster Tag':`Durchschnitt aus ${n} vollständig erfassten Tagen`
 const label=manual?(manualPeriod?'Tagesmittel':'Ein Tag'):!week?'Ein Tag':n===7?'Wochenmittel':n===0?'Woche ohne Einträge':n===1?'1 von 7 Tagen erfasst':`Durchschnitt aus ${n} von 7 Tagen`
 return label+(incompleteLog()?' · unvollständig':'')
}
function coverageHint(){
 const omitted=[],partial=[]
 if(!manual&&week)dayList().forEach((list,n)=>{
  if(!suppRecorded(list,n))omitted.push(days[n])
  else if(partialAt(n))partial.push(days[n])
 })
 const info=[]
 const selected=onlyComplete(),all=7-omitted.length,full=all-partial.length
 const picker=partial.length&&full?`<div class="averagePicker" role="group" aria-label="Durchschnitt pro Tag">
  <strong>Durchschnitt pro Tag</strong>
  <div class="switch"><button type="button" data-average="all" aria-pressed="${!selected}" ${sim?'disabled':''}>Alle erfassten (${all})</button><button type="button" data-average="full" aria-pressed="${selected}" ${sim?'disabled':''}>Nur vollständige (${full})</button></div>
 </div>`:''
 if(picker&&sim)info.push('Zum Wechseln bitte die Vorschau übernehmen oder verwerfen.')
 if(selected)info.push(`Als unvollständig markierte Tage lasse ich aus (${partial.join(', ')}).`)
 if(partial.length&&!full)info.push('Noch kein Tag ist vollständig erfasst.')
 if(omitted.length)info.push(`Tage ohne Einträge lasse ich aus (${omitted.join(', ')}).`)
 if(incompleteLog())info.push(`Es fehlen noch Mahlzeiten oder Getränke${partial.length?' ('+partial.join(', ')+')':''}. Die Balken zeigen nur, was du bisher eingetragen hast.`)
 return info.length?picker+`<p class="hint small">${info.join(' ')} ${jump('erfassen','Angaben ergänzen')}</p>`:''
}
function gapInfo(i,s){
 const supplements=suppNotesFor(s,i)
 if(supplements)return supplements+(s.gaps[i].size>1?' Auch bei der Ernährung fehlen Angaben.':'')
 if(s.gaps[i].has('Tag ohne Essen'))return 'An mindestens einem Tag sind nur Präparate oder Zusätze erfasst.'
 if(s.manual)return s.provided.has(i)?'':'Du hast für diesen Nährstoff keinen Wert eingetragen. Das Feld bleibt offen.'
 if(wider[i]&&!wider[i][3].length)return 'Für diesen Nährstoff enthält die Lebensmitteltabelle keine Mengenangaben.'
 if(!s.gaps[i].size)return ''
 const missing=[...s.gaps[i]]
 const note=amount(s,i).status==='Teilsumme'?'Ich habe nur die bekannten Mengen addiert.':'Ich kann die Menge noch nicht berechnen.'
 return `${note} Für ${missing.slice(0,3).join(', ')}${missing.length>3?' und '+(missing.length-3)+' weitere Lebensmittel':''} fehlt eine genaue Angabe.${missing.length>3?' Die ganze Liste findest du unten bei den Lebensmitteln.':''}`
}
function betweenMinimums(rs,s,i){
 if(incompleteLog()||amount(s,i).status||s.gaps[3].size)return ''
 const mins=rs.filter(o=>o.t==='min'&&Number.isFinite(o.x))
 if(!mins.length)return ''
 const low=Math.min(...mins.map(o=>o.x)),high=Math.max(...mins.map(o=>o.x))
 const x=s.t[i]
 if(minimumPosition(low,high,x)!=='between'||displayed(x,i)>=high)return ''
 return 'Rechnerisch erreichst du die niedrigere Empfehlung. Für die höhere reicht die eingetragene Menge nicht. Beides sind Mindestangaben. Ob du ausreichend versorgt bist, bleibt offen.'
}

// Nur für tatsächlich verwendete Zutaten und betroffene Zeilen, unabhängig von Ziel und Quellenwahl.
function correctionNotice(i,s){
 if(s.manual)return ''
 const field=({3:'ENERCC',4:'PHE',6:'FAT',7:'FIBSOL',10:'CA',37:'ID',39:'ZN',41:'VITAA',42:'VITA',60:'F20:5CN3',61:'F22:6CN3'})[i]
 const energyDependent=[5,6].includes(i)&&s.gaps[3].size
 const energyNote=energyDependent?'Ohne die gesamte Energie bleibt der Energieanteil offen. ':''
 if(!field&&!energyNote)return ''
 const changed=new Map()
 if(field)for(const [k,g] of s.items){
  if(g<=0)continue
  const code=food[k][1]
  if(!catalog.changed(code)||changed.has(code))continue
  const keys=i===4?['PHE','VAL','CYSTE']:i===6?['FAT','FASAT']:[field]
  const c=keys.map(k=>catalog.component(code,k)).find(v=>v?.revision)
  if(c)changed.set(code,c)
 }
 if(!changed.size&&!energyNote)return ''
 const cells=[...changed.values()]
 const pending=cells.some(c=>c.status==='pending')
 if(!expert&&!pending&&!energyNote)return ''
 const notes=[...new Set(cells.map(c=>c.revision.note).filter(Boolean))]
 const aminoNames={PHE:'Phenylalanin',CYSTE:'Cystein',VAL:'Valin'}
 const names=[...new Set(cells.map(c=>aminoNames[c.field]))].join(', ')
 const reasons=i===4&&pending?'Ungeklärte Einzelwerte für '+names+'. Die Eiweißmenge bleibt erhalten.':notes.length?notes.join(' · ').replace(/\.$/,'')+'.':''
 const detail=expert&&cells.length?' '+cells.map(c=>c.code).join(', ')+' · '+jump('zeitdaten','Lebensmitteldaten und Korrekturen'):''
 return `<p class="small">${energyNote}${reasons}${detail}</p>`
}

// Nur für zwei Mindestangaben auf derselben Basis. Keine Toleranz aus gerundeten Ziffern ableiten.
function minimumPosition(low,high,left,right=left){
 if(![low,high,left,right].every(Number.isFinite)||low<0||low>=high||left<0||left>right)return 'invalid'
 if(right<low)return 'below'
 if(left>=high)return 'both'
 return left>=low&&right<high?'between':'uncertain'
}
const minimumCases=[[30,30],[28,32],[24,36],[35,35]]
function minimumResult(n){
 const [left,right]=minimumCases[n]
 const pos=minimumPosition(25,35,left,right)
 const message={
  both:'Mit 35 erreichst du beide Mindestmengen.',
  between:left===right?'Mit 30 erreichst du 25, aber noch keine 35.':'Bei 28 bis 32 ist es genauso. Du erreichst sicher 25 und bleibst unter 35.',
  uncertain:'Bei 24 bis 36 ist beides offen. Die tatsächliche Menge könnte unter 25 oder sogar über 35 liegen.'
 }[pos]
 return `<div class="minChart" aria-hidden="true">
  <i style="width:${pct(2*left)}"></i>${left===right?'':`<i class="minRange" style="left:${pct(2*left)};width:${pct(2*(right-left))}"></i>`}
  <b style="left:50%">25</b><b style="left:70%">35</b>
 </div><p>${message} Die beiden Empfehlungen lassen sich gleichzeitig erfüllen.</p>`
}
function minimumExample(){
 return `<div class="minExample">
  <span class="small"><strong>Rechenbeispiel</strong> · Wähle eine erfundene Tagesmenge oder eine Spanne.</span>
  <div class="minChoices" role="group" aria-label="Menge im Rechenbeispiel">${minimumCases.map(([a,b],n)=>`<button type="button" aria-pressed="${n===0}" data-minimum="${n}">${a===b?a:a+'–'+b}</button>`).join('')}</div>
  <div role="status" aria-atomic="true">${minimumResult(0)}</div>
 </div>`
}
function switchMinimum(btn){
 const box=btn.closest('.minExample')
 for(const choice of box.querySelectorAll('button'))choice.setAttribute('aria-pressed',String(choice===btn))
 box.querySelector('[role="status"]').innerHTML=minimumResult(+btn.dataset.minimum)
}

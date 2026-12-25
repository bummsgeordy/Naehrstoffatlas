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
const onlyComplete=()=>completeRequested&&week&&!manual&&dayList().some((d,n)=>hasFood(d)&&!partialAt(n))&&dayList().some((d,n)=>hasFood(d)&&partialAt(n))
function includedDays(){
 const filter=onlyComplete()
 return dayList().map((d,n)=>hasFood(d)&&(!filter||!partialAt(n)))
}
const countedDays=()=>week?includedDays().filter(Boolean).length:1
const dayDivisor=()=>Math.max(1,countedDays())
const partlyRecorded=new Set()
const partialKey=n=>manual?'manual':customKey()+'-'+n
const partialAt=n=>partlyRecorded.has(partialKey(n))
const incompleteLog=()=>manual?partialAt(0):!onlyComplete()&&dayList().some((d,n)=>partialAt(n)&&hasFood(d))
const partialChoice=()=>check('partialLog',manual?'In den Werten fehlen noch Mahlzeiten oder Getränke.':'Für diesen Tag fehlen noch Mahlzeiten oder Getränke.',partialAt(day))
function periodLabel(){
 const n=manual?1:countedDays()
 if(onlyComplete())return n===1?'1 vollständig erfasster Tag':`Durchschnitt aus ${n} vollständig erfassten Tagen`
 const label=manual?(manualPeriod?'Tagesmittel':'Ein Tag'):!week?'Ein Tag':n===7?'Wochenmittel':n===0?'Woche ohne Einträge':n===1?'1 von 7 Tagen erfasst':`Durchschnitt aus ${n} von 7 Tagen`
 return label+(incompleteLog()?' · unvollständig':'')
}
function coverageHint(){
 const omitted=[],partial=[]
 if(!manual&&week)dayList().forEach((list,n)=>{
  if(!hasFood(list))omitted.push(days[n])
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
 if(!(x>=low&&x<high&&displayed(x,i)<high))return ''
 return 'Rechnerisch erreichst du die niedrigere Empfehlung. Für die höhere reicht die eingetragene Menge nicht. Beides sind Mindestangaben. Ob du ausreichend versorgt bist, bleibt offen.'
}

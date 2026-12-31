// Nur Darstellung. Vergleich, CSV und Berechnungen verwenden die bisherigen Rohwerte.
function niceEnd(n){
 if(!Number.isFinite(n)||n<=0)return 1
 const power=10**Math.floor(Math.log10(n))
 return Math.ceil(n/power*5)*power/5
}
function axis(max,label,approx=false){
 const digits=approx&&max>=1?(max>=10?0:1):Math.max(0,Math.min(8,2-Math.floor(Math.log10(max||1))))
 const high=(approx?'≈ ':'')+fmt(max,digits)+' '+label
 return `<span class="scale"><span>0</span><span>${high}</span></span>`
}
function estimate(n,i){
 const raw=show(n,i)
 if(!n||raw.startsWith('<'))return raw
 if(isSaltAmount(i))return '≈ '+raw
 const d=Math.min(precision(i),n>=10?0:n>=1?1:2)
 if(n<.5*10**-d)return '< '+fmt(10**-d,d)+' '+unit(i)
 const value='≈ '+fmt(n,d)+' '+unit(i)
 return i===31?value+' · '+fmt(Materia.vitaminDIU(n),n<.1?1:0)+' I.E.':value
}
function shownAmount(u,i){
 const {text,status}=amount(u,i)
 if(u.manual&&u.provided.has(i)&&displayed(u.t[i],i)!==u.t[i]&&!text.startsWith('<')&&!text.startsWith('>'))return '≈ '+text
 if(u.manual||!text||text.startsWith('<')||text.startsWith('>')||status&&status!=='Teilsumme')return text
 return estimate(u.t[i],i)
}
function movement(s,b,i){
 if(!sim)return ''
 const gap=s.gaps[i].size||b.gaps[i].size
 const change=(x,label)=>Math.abs(x)<1e-8?'':`<small class="moveTag">${x>0?'↑':'↓'} ${label(Math.abs(x))}</small>`
 const mass=s.t[i]-b.t[i]
 if(gap){
  const modified=[...s.gaps[i]].some(k=>!b.gaps[i].has(k))||[...b.gaps[i]].some(k=>!s.gaps[i].has(k))
  return modified||Math.abs(mass)>1e-8?'<small class="moveTag">Vergleich offen</small>':''
 }
 const part=[5,6].includes(i)&&completeEnergy(s)&&completeEnergy(b)?share(s.t[i],i,completeEnergy(s),s)-share(b.t[i],i,completeEnergy(b),b):0
 return change(mass,x=>estimate(x,i))+change(part,x=>(x<.1?'< 0,1':'≈ '+fmt(x,1))+' %-Pkt.')
}
function missingGuide(i,refs){
 if(refs.length)return ''
 if(p.lowIntake)return 'Individuell planen'
 if(p.stage&&phaseAllowed(p))return phaseReason(i,p)
 if(unavailable())return clash()&&i===4?'Nierenkrankheit und Muskelabbau erfordern individuelle Ziele.':'Keine freigegebene Referenz für diese Situation.'
 if(i===36)return p.iron===4?'Nach Geburt ist der Zeitraum offen.':p.iron===2?'Für diese Altersgruppe ohne Menstruation fehlt ein passender Wert.':'Für die Eisenreferenz fehlt die Angabe zur Menstruation.'
 if(i===3&&trainingModel(p)?.open)return 'Trainingsenergie fehlt.'
 if(i===39)return valid()?'Für den Zinkbedarf fehlt die Phytatstufe.':'Für die Zinkreferenz fehlen gültige Profilangaben.'
 if(i===4&&modelEligible(p)&&p.skipModel)return 'Individuelle Proteinplanung erforderlich.'
 if(i===4&&!normal()&&!p.diabetes)return 'Bezugsgewicht außerhalb des Normalbereichs.'
 if(p.diabetes)return i===4?'Nierenfunktion und Gewichtsziel müssen berücksichtigt werden.':'Bei Diabetes wird die Verteilung individuell vereinbart.'
 return 'Keine passende Referenz für diese Gruppe.'
}
// EFSA/SCF, Tabellen 1–3. Nur vergleichbare Gesamtmengen, keine formgebundenen Obergrenzen.
const limitsAllowed=()=>usable()||phaseAllowed(p)
const fullLimits={31:100,10:2500,37:600,39:25,49:12,54:255,57:600,36:40,56:8}
const safetyNote={
 11:'Die Obergrenze gilt nur für bestimmte Magnesiumverbindungen aus Zusätzen, Präparaten und Wasser. Für erfasste Präparate zeige ich die bekannten Mengen oben bei „Präparate und Zusätze“. Die Lebensmitteltabelle trennt diese Anteile nicht zuverlässig.',
 42:'Die Obergrenze zählt nur vorgebildetes Vitamin A.',
 43:'Die Obergrenze für α-Tocopherol gilt unter anderem bei Gerinnungshemmern, Plättchenhemmern, kardiovaskulärer Sekundärprävention oder Vitamin-K-Malabsorption nicht.',
 47:'Erfasste Präparate mit eindeutiger Form prüfe ich gesondert. Die Lebensmitteltabelle trennt beide Formen nicht.',
 55:'Die EFSA beurteilt Kupfer seit 2023 auch nach dem Körpergewicht. Die frühere Obergrenze und der ADI sind unterschiedliche Größen.'
}
// Die Form zählt. Die Spalten für Folatäquivalente und Gesamtvitamin A gehen hier nie ein.
const formLimits={
 29:{field:'FOLAC',label:'Zugesetzte Folsäure',high:1000,ref:68,scope:'Natürliches Folat zählt hier nicht mit. Bestimmte weitere Formen (5-MTHF-Salze) zählen mit. Bei Lebensmitteln können Angaben dazu fehlen.'},
 41:{field:'RETOL',label:'Retinol',high:3000,ref:44,scope:'Nur vorgebildetes Vitamin A zählt, einschließlich Retinylestern. Pflanzliche Vorstufen wie β-Carotin zählen nicht mit.'}
}
function foodForm(i,s){
 const spec=formLimits[i]
 if(!spec)return null
 const gaps=new Set(),sources=[]
 let amount=0
 if(!s.manual)for(const [k,g] of s.items){
  if(!(g>0))continue
  const code=ensureFood(k)[1],part=catalog.component(code,spec.field)
  if(!Number.isFinite(part?.value)){gaps.add(code);continue}
  const quantity=Materia.contribution(g,part.value)/s.daysCount
  if(quantity>0)sources.push([code,quantity])
  amount+=quantity
 }
 const known=!s.manual&&s.items.some(([k,g])=>g>0&&!gaps.has(ensureFood(k)[1]))
 return {...spec,amount:known?amount:null,atLimit:known&&amount>=spec.high,gaps,sources}
}
function recordedForm(i,s){
 if(!formLimits[i]||!usable()||conflictFor(i))return null
 const base=foodForm(i,s)
 const supplements=s.supp?.records.filter(d=>d.selected&&d.forms[i]?.known)||[]
 if(!supplements.length)return base
 const additional=supplements.reduce((total,d)=>total+d.forms[i].additional,0)/(manual?1:dayDivisor())
 const known=base.amount!=null||additional>0
 const amount=known?(base.amount||0)+additional:null
 return {...base,amount,atLimit:known&&amount>=base.high,withProducts:true}
}
function formReading(record){
 const {label,amount,atLimit,gaps,high}=record
 const value=amount===null?'Menge offen':amount===0?'0 µg':amount<1?'unter 1 µg':'≈ '+fmt(amount,0)+' µg'
 const missing=gaps.size?' Für '+gaps.size+' Lebensmittel fehlen Mengenangaben.':''
 const highNote=atLimit?' Bereits diese Teilmenge erreicht oder überschreitet die Obergrenze. Ein einzelner Tag belegt keinen Schaden. Lass regelmäßig so hohe Mengen ärztlich einordnen.':''
 return `${label} aus ${record.withProducts?'eindeutig zugeordneten Angaben':'erfassten Lebensmitteln'} · ${value} pro Tag.${missing} Obergrenze für Erwachsene · ${fmt(high,0)} µg pro Tag.${highNote} ${record.scope} Präparate und weitere Zusätze können fehlen. Die Gesamtmenge für diesen Vergleich bleibt offen.`
}
function formCsvNote(i,s){
 const record=recordedForm(i,s)
 return record?' · '+formReading(record)+' · '+knowledgeSources[record.ref].url:''
}
function limitContext(i,s=currentTotals()){
 const topic=knowledgeTopics[atlasRows[i]]
 if(!usable()||!topic||![4,11,29,38,41,42,43,47,51,53,55,60].includes(i))return ''
 if(!expert&&i===4)return '<p class="small safetyContext"><b>Gut zu wissen</b> · Für Eiweiß ist keine feste Obergrenze bekannt. Das bedeutet nicht, dass jede Menge unbedenklich ist.</p>'
 const record=recordedForm(i,s)
 const text=record?formReading(record):topic.limit+(safetyNote[i]?' '+safetyNote[i]:'')
 const basis=expert&&record?`BLS-Feld ${record.field} · ${knowledgeRefs([record.ref])} `:''
 return `<p class="small safetyContext${record?.atLimit?' clinical':''}"><b>Einordnung hoher Mengen</b> · ${text} ${basis}${expert?knowledgeLink(atlasRows[i],'Geltungsbereich und Quellen'):''}</p>`
}
function limitDistance(i,high,s=currentTotals()){
 const v=s.t[i],max=niceEnd(1.1*Math.max(high,v)),diff=Math.abs(v-high)
 return incompleteLog()||amount(s,i).status?'<p>Die Gesamtmenge ist offen. Deshalb fehlt die Abstandsangabe.</p>':
 `<p>${sim?'Vorschau':'Erfasst'} · ${shownAmount(s,i)} · ${diff<1e-8?'auf der Linie':estimate(diff,i)+(v<high?' darunter':' darüber' )}</p>${bar(v,max,high,false,'',unit(i))}`
}
const limitTitle=i=>[36,56].includes(i)?'Sichere Aufnahme · keine Obergrenze':'Obergrenze'
function limitView(i,s,ul){
 if(conflictFor(i)||!ul&&!limitsAllowed())return ''
 const high=ul?.x??fullLimits[i]
 if(!high)return ''
 const missing=incompleteLog()||amount(s,i).status
 const rate=100*s.t[i]/high
 const reading=missing?'Anteil offen':(rate===0?'0':rate<1?'< 1':rate>99&&rate<100?'< 100':rate>100&&rate<101?'> 100':'≈ '+fmt(rate,0))+' %'
 const source=ul?'data-evidence="31" data-ref="'+ul.k+'"':'data-limit="'+i+'"'
 const title=ul?fmtRef(ul,i):limitTitle(i)+' · '+show(high,i)
 return `<button type="button" class="vitLimit" ${source}>${title} (EFSA) <strong>${reading}</strong></button>`
}
function explainLimit(i){
 const high=fullLimits[i]
 showDialog(`<h2>${name(i)} · ${limitTitle(i)}</h2>
 <p>${show(high,i)} pro Tag aus allen Quellen für gesunde Erwachsene, auch in Schwangerschaft und Stillzeit. ${[36,56].includes(i)?'Oberhalb dieser Menge lässt sich das Risiko nicht sicher einschätzen. Die Daten reichen für eine Obergrenze nicht aus.':'Die Obergrenze bezieht sich auf die langfristige Gesamtzufuhr. Eine einzelne Überschreitung belegt keinen Schaden.'}</p>
 ${i===31?'<p>Die Obergrenze bezieht sich auf Vitamin-D-Äquivalente. Bei Vitamin D₂ und D₃ entsprechen 100 µg insgesamt 4.000 Internationalen Einheiten. Für Calcidiol gelten andere Umrechnungen.</p>':''}
 ${limitDistance(i,high)}
 <p>Die Linie ist kein Einnahmeziel. Das Protokoll kann Quellen wie Präparate auslassen. Aus dem Abstand lässt sich keine Dosis ableiten.</p>
 <p>${knowledgeRefs(i===37?[5,89]:[5])}</p><p>${knowledgeLink(atlasRows[i],'Evidenz und Risiken zu '+name(i))}</p>`)
}

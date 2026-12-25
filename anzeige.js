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
 const part=[5,6].includes(i)&&s.t[3]&&b.t[3]?share(s.t[i],i,s.t[3])-share(b.t[i],i,b.t[3]):0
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
const fullLimits={10:2500,37:600,39:25,49:12,54:255,57:600,36:40,56:8}
const safetyNote={
 11:'Die Obergrenze gilt nur für bestimmte Magnesiumverbindungen aus Zusätzen, Präparaten und Wasser.',
 29:'Die Obergrenze zählt zugesetzte Folsäure und bestimmte 5-MTHF-Salze. Die Summe in FÄ ist damit nicht vergleichbar.',
 41:'Die Obergrenze zählt nur vorgebildetes Vitamin A.',42:'Die Obergrenze zählt nur vorgebildetes Vitamin A.',
 43:'Die Obergrenze für α-Tocopherol gilt unter anderem bei Gerinnungshemmern, Plättchenhemmern, kardiovaskulärer Sekundärprävention oder Vitamin-K-Malabsorption nicht.',
 47:'Nicotinsäure und Nicotinamid haben unterschiedliche Obergrenzen.',
 55:'Die EFSA beurteilt Kupfer seit 2023 auch nach dem Körpergewicht. Die frühere Obergrenze und der ADI sind unterschiedliche Größen.'
}
function limitContext(i){
 const topic=knowledgeTopics[atlasRows[i]]
 if(!usable()||!topic||![4,11,29,38,41,42,43,47,51,53,55,60].includes(i))return ''
 if(!expert&&i===4)return '<p class="small safetyContext"><b>Gut zu wissen</b> · Für Eiweiß ist keine feste Obergrenze bekannt. Das bedeutet nicht, dass jede Menge unbedenklich ist.</p>'
 return `<p class="small safetyContext"><b>Einordnung hoher Mengen</b> · ${topic.limit}${safetyNote[i]?' '+safetyNote[i]:''} ${expert?knowledgeLink(atlasRows[i],'Geltungsbereich und Quellen'):''}</p>`
}
function limitDistance(i,high,s=currentTotals()){
 const v=s.t[i],max=niceEnd(1.1*Math.max(high,v)),diff=Math.abs(v-high)
 return incompleteLog()||amount(s,i).status?'<p>Die Gesamtmenge ist offen. Deshalb fehlt die Abstandsangabe.</p>':
 `<p>${sim?'Vorschau':'Erfasst'} · ${shownAmount(s,i)} · ${diff<1e-8?'auf der Linie':estimate(diff,i)+(v<high?' darunter':' darüber' )}</p>${bar(v,max,high,false,'',unit(i))}`
}
const limitTitle=i=>[36,56].includes(i)?'Sichere Aufnahme · keine Obergrenze':'Obergrenze'
function limitView(i,s,ul){
 if(conflictFor(i)||!ul&&!usable())return ''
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
 <p>${show(high,i)} pro Tag aus allen Quellen für gesunde Erwachsene. ${[36,56].includes(i)?'Oberhalb dieser Menge lässt sich das Risiko nicht sicher einschätzen. Die Daten reichen für eine Obergrenze nicht aus.':'Die Obergrenze bezieht sich auf die langfristige Gesamtzufuhr. Eine einzelne Überschreitung belegt keinen Schaden.'}</p>
 ${limitDistance(i,high)}
 <p>Die Linie ist kein Einnahmeziel. Das Protokoll kann Quellen wie Präparate auslassen. Aus dem Abstand lässt sich keine Dosis ableiten.</p>
 <p>${knowledgeRefs(i===37?[5,89]:[5])}</p><p>${knowledgeLink(atlasRows[i],'Evidenz und Risiken zu '+name(i))}</p>`)
}

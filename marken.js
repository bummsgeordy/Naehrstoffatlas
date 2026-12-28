// Internationale Werte sind Vergleichsmarker. Der persönliche Rechenweg bleibt in Materia.
const extraNames={R:['NNR','✚','#7650a1'],N:['DRI','■','#206d68'],F:['ANSES','▲','#a45321'],U:['AU/NZ','▼','#216786'],Y:['USA · Planung','◆','#7e5d37'],J:['Meine Empfehlung','','#20674e']}
const thumb=`<svg class="thumb" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M7.5 10c3.4-2.6 4.5-5.3 5.3-7.5 3.4-.2 3.3 3.4 2.1 6.2h4.5c2.2 0 2.6 1.4 2 3.4l-2 6.3a3 3 0 0 1-3 2.1h-5.3c-1.6 0-2.2-.8-3.6-1.2M3 9.5h4.5v11H3z" fill="currentColor" fill-opacity=".09"/></svg>`
const moreOpen=i=>expert&&(allSources!==moreRows.has(i))
function comparisonExtras(i,rs){
 if(!rs.length||unavailable()||!valid()||rs[0].t==='adjusted')return []
 if(!wider[i]&&!rs.some(o=>o.a==='D'))return []
 if(i===3&&separateEnergy(p))return []
 const id=atlasRows[i]
 // Für die neue Projektion sind die zusätzlichen Länder nur im belegten 40-Jahre-Beispiel zulässig.
 const cells=wider[i]?p.age===40&&normal()&&!special()?['R','N','F','U'].map(a=>materiaCell(id,a,p.sex)).filter(r=>r&&!r.text&&r.src):[]:materiaMore(i,p)
 if(i===54&&p.age!==40&&normal()&&!special())cells.push({...materiaCell('selenium','N',p.sex),at:'Erwachsene ab 19 Jahren'})
 const extra=cells.filter(r=>(i!==44||!r.components.includes('VITK1'))&&(i!==45||r.components.includes('VITK1'))&&!hiddenSources.has(r.a)&&!([46,47].includes(i)&&!energy()&&r.unit===unit(i)+'/MJ')).map(r=>{
  let x=r.range?.slice()??r.value,formula=''
  let fits=r.unit===unit(i)||i===29&&r.unit==='µg DFE'||[5,6].includes(i)&&r.unit==='E%'
  if(i===4&&r.unit==='g/kg'){
   x=r.value*p.kg;fits=true;formula=cellText(r)+' × '+fmt(p.kg,3)+' kg'
  }
  if(i===3&&r.unit==='MJ'){
   x=Math.round(r.value/.004184/10)*10;fits=true;formula=cellText(r)+' ÷ 0,004184, auf 10 kcal gerundet'
  }
  if([46,47].includes(i)&&r.unit===unit(i)+'/MJ'){
   const mj=energy()*.004184
   formula=cellText(r)+' × '+fmt(mj,3)+' MJ aus geschätztem Verbrauch'
   x=r.value*mj;fits=true
  }
  if(r.energyBasis||i===44||i===43&&r.form||i===60&&r.form)fits=false
  if(![5,6].includes(i)&&Array.isArray(x)&&!wider[i])fits=false
  const t=Array.isArray(x)?'interval':r.op==='≥'?'min':r.op==='<'?'lt':'extra'
  return {x,a:r.a,k:'int_'+r.a,extra:true,t,r,formula,noMark:!fits||!(Array.isArray(x)?x.every(Number.isFinite):Number.isFinite(x))}
 })
 if(i===4&&suitable())extra.push({a:'Y',k:'usa',extra:true,t:'interval',x:proteinUS.map(f=>f*p.kg)})
 return extra
}
function preference(i){
 if(conflictFor(i))return null
 if(i===4&&muscleFocus())return strengthGuide()?{a:'J',t:'opinion',x:strengthFactor*p.kg,k:'strength'}:null
 if(i===4&&authorApplies())return {a:'J',t:'opinion',x:1.2*p.kg,k:'jan'}
 if(i===60&&usable()&&refs(60).some(o=>o.a==='D'&&o.x===omegaOpinionMg))
  return {a:'J',t:'opinion',x:omegaOpinionMg,k:'opinionEPA'}
 return null
}
function colorKey(o){
 if(o.k==='int_N'&&o.r?.id==='protein')return ['USA/Kanada · RDA',...extraNames.N.slice(1)]
 if(o.agency)return [o.agency,...agencies[o.a].slice(1)]
 if(o.a==='N'&&['b2','zinc','selenium'].includes(o.r?.id))return agencies.N
 return o.extra||o.a==='J'?extraNames[o.a]:agencies[o.a]
}
const glyph=o=>o.a==='J'?thumb:colorKey(o)[1]
const markText=(o,i)=>o.noMark?cellText(o.r):o.extra&&[5,6].includes(i)?cellText(o.r):o.extra&&i===4?Array.isArray(o.x)?o.x.map(x=>fmt(x,2)).join('–')+' g':fmt(o.x,2)+' g':o.extra&&i===3?'≈ '+fmt(o.x,0)+' kcal':fmtRef(o,i)
function extraDialog(i,key){
 const o=comparisonExtras(i,refs(i)).find(r=>r.k===key)
 if(!o)return
 if(o.a==='Y'){showDialog('<h2>US-Ernährungsleitlinie 2025–2030</h2><p>1,2–1,6 g/kg × '+fmt(p.kg,3)+' kg = '+markText(o,4)+' pro Tag. Der Bereich ist an den Energiebedarf anzupassen.</p>'+cite('dgaProtein')+proteinVoice());return}
 const {r,formula}=o
 showDialog(`<div class="overline">Weitere Empfehlungen · ${r.a==='N'?northOrigin(atlasRows[i]):''}${systemName(r.a)}</div><h2>${name(i)} · ${markText(o,i)}</h2>
 ${r.a==='N'?'<p>'+iomGuide()+'</p>':''}<p>${cellNote(r)} · ${r.at}</p><p>${formula||cellText(r)}${formula?' = '+markText(o,i):''}</p>
 <p>${o.noMark?'Die Bezugsgröße unterscheidet sich. Deshalb steht dieser Wert getrennt neben der Skala.':'Dieser zusätzliche Marker dient dem Vergleich. Die Hauptquelle der Auswertung bleibt unverändert.'}</p>
 <p>${cellSource(r)}${i===9&&r.a==='N'?' · '+cite('b2Iom'):[39,54].includes(i)&&r.a==='N'?' · '+cite('iomElements'):''}</p>${atlasRows[i]?jump('vergleich-'+atlasRows[i],'Sechs Referenzwerke im Detail →','btn'):''}`)
}
function compactGoal(i,o,old,short=false){
 const [label,,color]=colorKey(o)
 const agency=o.k==='strength'?'Meine Einschätzung · unsicher':o.k==='opinionEPA'?'Meine Einschätzung':label
 const own=o.a==='J',context=i===58&&o.a==='D'?' · Schätzung':o.t==='group'?' · Gruppe':o.t==='equiv'?' · Äquivalent':o.t==='context'?' · bis PAL 1,7':o.k==='iomFe'&&o.basis.iron===1?' · bedingt':o.noMark?' · separat':''
 const shown=o.k==='strength'?strengthAmount():i===4&&!o.noMark&&typeof o.x==='number'&&!Number.isInteger(o.x)?'≈ '+fmt(o.x,0)+' g':own?show(o.x,i):markText(o,i)
 const action=own?`data-opinion="${o.k==='strength'?'strength':i===4?1:i}"`:o.extra?`data-extra="${i}" data-ref="${o.k}"`:`data-evidence="${i}" data-ref="${o.k}"`
 const details=o.k==='opinionEPA'?'Meine Einschätzung zur Gesamtzufuhr':own?'Meine persönliche Empfehlung':o.extra?o.r?systemName(o.a)+' · '+cellNote(o.r):'US-Ernährungsleitlinie':kind[o.t]+' · '+originText(i,o)
 if(short){
  const text=(o.a==='D'?'':label+' · ')+shown+context
  return `<button type="button" class="refline mainGoal" ${action} title="${safe(agency+context+' · '+details)}" aria-label="${safe(text+' · '+(o.a==='D'?agency+' · ':'')+details)}">${text}</button>`
 }
 return `<button type="button" class="refline${own?' pref':''}" ${action} title="${safe(details)}" aria-label="${safe(shown+' ('+agency+context+') · '+details)}"><b aria-hidden="true" style="color:${color}">${glyph(o)}</b> ${old&&sim&&fmtRef(old,i)!==fmtRef(o,i)?fmtRef(old,i)+' → ':''}${shown} <span>(${agency}${o.t==='group'?`<span class="groupContext">${context}</span>`:context})</span></button>`
}
// Markierungen derselben Zahl teilen sich eine Linie. Bereiche haben eigene Spuren.
function plotGuides(marks,max){
 const single=new Map(),areas=new Map()
 for(const o of marks){
  const area=Array.isArray(o.x),set=area?areas:single,key=area?o.x.join('-'):Math.round(1e8*o.x)
  if(!set.has(key))set.set(key,[])
  set.get(key).push(o)
 }
 const colors=items=>items.map(o=>`<span style="color:${colorKey(o)[2]}">${glyph(o)}</span>`).join('')
 const bands=[...areas.values()].map((items,j)=>{
  const o=items[0],[lo,hi]=o.x
  return `<i class="refArea" data-marks="${items.map(v=>v.k).join(' ')}" style="--j:${j};--rows:${areas.size};color:${colorKey(o)[2]};left:${pct(100*lo/max)};width:${pct(100*(hi-lo)/max)}"><b>${colors(items)}</b></i>`
 }).join('')
 const lines=[...single.values()].sort((a,b)=>a[0].x-b[0].x).map((items,j)=>{
  const o=items[0],types=[...new Set(items.map(o=>o.t))].join(' ')
  return `<i class="rmark ${types} ${j%2?'second':''}" data-marks="${items.map(v=>v.k).join(' ')}" style="color:${colorKey(o)[2]};left:${pct(100*o.x/max)}"><b>${colors(items)}</b></i>`
 }).join('')
 return bands+lines
}

// Dicht benachbarte Symbole versetzen, ihre senkrechten Linien bleiben exakt am Zahlenwert.
let markObserver
function watchTracks(){
 markObserver?.disconnect()
 const el=$('bars')
 if(!el)return
 const arrange=()=>{
  const changes=[]
  for(const track of el.querySelectorAll('.chartline')){
   const edges=[-Infinity,-Infinity]
   for(const line of track.querySelectorAll('.rmark')){
    const lane=+line.classList.contains('second'),center=line.offsetLeft
    const radius=line.firstElementChild.offsetWidth/2
    const move=Math.ceil(Math.max(0,edges[lane]+3+radius-center))
    edges[lane]=center+radius+move
    changes.push([line,move])
   }
  }
  for(const [el,px] of changes)px?el.style.setProperty('--shift',px+'px'):el.style.removeProperty('--shift')
 }
 if(typeof ResizeObserver==='undefined'){arrange();return}
 markObserver=new ResizeObserver(arrange)
 markObserver.observe(el)
}

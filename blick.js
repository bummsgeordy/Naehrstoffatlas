// Die Einordnung nutzt die ungerundeten Werte derselben Zeile. Keine Diagnose und kein Gesamtscore.
let rowFilter='all',briefOpen=false,trialRow=0
function clearOverview(){rowFilter='all';briefOpen=false;trialRow=0}
const filters={all:'Alle',below:'Unter Orientierung',above:'Über Obergrenze',missing:'Angaben fehlen'}
function rowReading(i,s){
 const rules=goalSources(i,completeEnergy(s)),r=rules.find(hasMark)
 const band=i===5||i===6
 const missing=i===5&&!!s.polyolsOpen||!!amount(s,i).status||incompleteLog()||band&&(!completeEnergy(s)||!!amount(s,3).status)
 const v=band&&completeEnergy(s)?share(s.t[i],i,completeEnergy(s),s):s.t[i]
 const conflict=!!conflictFor(i)
 const limit=conflict?null:rules.find(a=>a.t==='ul')?.x??(limitsAllowed()&&![36,56].includes(i)?fullLimits[i]:null)
 const above=!!limit&&s.t[i]>limit||excessNotes(s,i).length>0
 const max=r&&['lt','max'].includes(r.t)
 const bounds=Array.isArray(r?.x)?r.x:[r?.x,r?.x]
 const low=bounds[0],high=bounds[1]
 const canCompare=!!r&&!conflict&&!missing&&!max&&![3,31,58].includes(i)
 const below=canCompare&&(v<low||r.t==='gt'&&v===low)
 const warning=rules.some(o=>o.t==='lt'?v>=o.x:o.t==='max'&&v>o.x)
 const keep=conflict||warning||above||limitsAllowed()&&[36,56].includes(i)&&s.t[i]>fullLimits[i]||i===4&&clash()
 return {i,r,v,band,missing,low,high,max,canCompare,below,above,limit,keep}
}
function overview(s){
 const rows=phaseIds(p).map(i=>rowReading(i,s))
 const labels=key=>rows.filter(r=>r[key]).map(r=>rowName(r.i))
 const low=labels('below'),high=labels('above'),gaps=labels('missing')
 const count=k=>k==='all'?rows.length:labels(k).length
 const core=unavailable()&&!rows.some(x=>x.r)?'Ich zeige nur die Zufuhr. Persönliche Ziele sind ausgesetzt.':s.manual&&s.provided.size===0?'Trage Werte ein, um sie mit den Markern zu vergleichen.':p.lowIntake?'Die persönlichen Ziele sind ausgesetzt.':incompleteLog()?'Es fehlen Mahlzeiten oder Getränke. Ich zeige deshalb keine Unterschreitungen.':low.length?'Unter der ersten Orientierung liegen '+low.slice(0,3).join(', ')+(low.length>3?' und '+(low.length-3)+' weitere Zeilen':'')+'.':rows.some(x=>x.canCompare)?'Keine Unterschreitung in den dafür auswertbaren Zeilen.':'Für die erfassten Angaben ist kein Vergleich mit einer unteren Orientierung möglich.'
 return `<div class="overviewTools"><button class="none" data-brief="1" aria-expanded="${briefOpen}" aria-controls="briefText">${icon('bars')} Kurzüberblick</button><button class="none filterToggle" data-filters="1" aria-expanded="${rowFilter!=='all'}">Filter · ${filters[rowFilter]}</button><div class="filterList" role="group" aria-label="Analyse filtern">${Object.entries(filters).map(([k,t])=>`<button class="pill" data-filter="${k}" aria-pressed="${rowFilter===k}">${t} ${count(k)}</button>`).join('')}</div></div>
 <div id="briefText" class="brief" ${briefOpen?'':'hidden'}><b>${sim?'Vorschau':headline()}</b>
 <p>${core} ${high.length?'Über der Obergrenze · '+high.join(', ')+'. '+(week&&!manual?'Auch einzelne Tage außerhalb des Mittels zählen hier. ':''):''}${gaps.length?'Bei '+gaps.length+' Zeilen fehlen Angaben.':''}</p>
 <p>Ich vergleiche die erfassten Mengen. Ein einzelner Tag belegt keinen Mangel. Energie und Vitamin D bewerte ich hier nicht als zu niedrig. Eine Obergrenze ist kein Ziel.</p>${jump('faq-analyse','Wie lese ich die Analyse?')}</div>
 <p class="filterInfo small" role="status" ${rowFilter==='all'?'hidden':''}>${count(rowFilter)?count(rowFilter)+' passende Zeilen.':'Keine passenden Zeilen.'} Wichtige Warnhinweise bleiben sichtbar. ${rowFilter==='above'?'Für manche Grenzen zählen nur bestimmte Verbindungen. '+(week&&!manual?'Auch einzelne Tage außerhalb des Mittels zählen hier.':''):''} <button class="none" data-filter="all">Alle anzeigen</button></p>`
}
function applyRowFilter(){
 if(!$('bars'))return
 const s=currentTotals()
 let first=0
 for(const block of document.querySelectorAll('#bars .nutrients>.group')){
  const rows=block.querySelectorAll(':scope>.row')
  let shown=0
  for(const el of rows){
   const i=+el.id.slice(3),state=rowReading(i,s)
   el.hidden=rowFilter!=='all'&&!state[rowFilter]&&!state.keep
   if(!el.hidden){shown++;first||=i}
  }
  block.hidden=rowFilter!=='all'&&!shown
 }
 for(const b of document.querySelectorAll('#bars [data-jump-group]'))b.hidden=!!$(b.dataset.jumpGroup)?.hidden
 const aside=$('rowInfo')
 if(aside)aside.hidden=!first
 if(first&&(!$('nut'+infoRow)||$('nut'+infoRow).hidden))infoRow=first
}
function intervalNote(state){
 const {r,v,band,missing,low,high,max,i}=state
 if(i===58&&r)return 'Das ist ein Schätzbereich. Daraus lässt sich keine Aussage zur Bedarfsdeckung ableiten.'
 if(missing)return 'Der Vergleich ist unvollständig.'
 if(!r)return missingGuide(i,[])||'Für diese Situation gibt es hier keinen passenden Marker.'
 const delta=v<low?low-v:v>high?v-high:0
 const distance=band?'≈ '+fmt(delta,1)+' Prozentpunkte':estimate(delta,i)
 if(max&&v<=high&&!(v===high&&r.t==='lt'))return 'Innerhalb des angegebenen Höchstwerts.'
 if(v===low&&r.t==='gt'||v===high&&r.t==='lt')return 'Genau auf der Grenze. Beachte das Vergleichszeichen.'
 if(!delta)return low===high?'Die Menge entspricht dem Marker.':'Im angegebenen Bereich.'
 if(delta<10**-(band?1:precision(i)))return 'Knapp '+(v<low?'unter':'über')+' dem Marker.'
 return distance+(v<low?' darunter.':' darüber.')
}
function readBar(i){
 const s=currentTotals(),a=rowReading(i,s),id=i===3?'energy':atlasRows[i]
 const anchor=a.r?fmtRef(a.r,i):'offen'
 showDialog(`<h2>${rowName(i)} pro Tag</h2>
 <div class="readingLines">${sim?'<div>Erfasst <b>'+shownAmount(sum(),i)+'</b></div>':''}
 <div>${sim?'Vorschau':'Erfasst'} <b>${shownAmount(s,i)} ${a.band&&!a.missing?' · ≈ '+fmt(a.v,1)+' E%':''}</b></div>
 <div>Orientierung <b>${anchor}</b></div>
 ${a.limit?'<div>Obergrenze <b>'+show(a.limit,i)+'</b></div>':''}</div>
 ${excessNotes(s,i).map(line=>'<p class="clinical small">'+line+'</p>').join('')}
 <p class="brief">${intervalNote(a)} ${a.band?'E% bedeutet Anteil an der Nahrungsenergie.':''}${i===31?' Die körpereigene Produktion ist variabel.':''}</p>
 ${scope(i)?'<p>'+scope(i)+'</p>':''}${conflictEvidence(i)}
 <p>Der Abstand ist keine Empfehlung zum Auffüllen. Auch die erfassten Mengen sind Näherungen.</p>
 <div class="atlasLinks">${!manual?`<button class="btn" data-contribute="${i}">Welche Lebensmittel tragen dazu bei?</button>`:''}
 ${id?jump('thema-'+id,'Lebensmittel & Wissen'):''}${trialButton(i)}</div>`)
}
const trialButton=i=>manual?'':`<button class="none" data-trial="${i}">${icon('swap')} Änderung ausprobieren</button>`
function trialBox(){
 if(!trialRow)return ''
 const i=trialRow,s=currentTotals()
 return `<div class="brief" role="status"><b>${rowName(i)} · ${shownAmount(s,i)}</b>${sim?' · '+changeText(s,sum(),i):''}
 <button class="none" data-contribute="${i}" data-return-row="1">Zur Zeile ↓</button></div>`
}
function overviewAction(b,event){
 const d=b.dataset
 if(d.filters)b.setAttribute('aria-expanded',String(b.getAttribute('aria-expanded')!=='true'))
 if(d.filter||d.brief){
  if(d.filter)rowFilter=d.filter
  else briefOpen=!briefOpen
  redraw()
  document.querySelector(d.filter?'[data-filter="'+rowFilter+'"]':'[data-brief]')?.focus({preventScroll:true})
 }
 if(d.bar){event.preventDefault();readBar(+d.bar)}
 if(d.trial||d.contribute){
  event.preventDefault()
  const i=+(d.trial||d.contribute)
  if($('overlay').open)$('overlay').close()
  infoRow=i;rowFilter='all'
  if(d.trial){
   trialRow=i;panelOpen=true;redraw(true)
   $('simSearch').focus({preventScroll:true});$('panel').scrollIntoView({block:'start'})
  }else{
   redraw()
   setAnalysisRow(i,true)
   if($('parts'+i)&&!d.returnRow)$('parts'+i).open=true
   jumpWithin('nut'+i)
  }
 }
}

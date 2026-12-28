// Öffentlicher Katalog. Nur die Ansicht „Erfassung“ liest Mengen aus dem geöffneten Tab.
// Kein Lebensmittelcode und keine Nutzerauswahl wird an die Adresse angehängt.
const timeFieldsShown={
 CA:['Calcium','calcium'],ID:['Jod','iodine'],VITAA:['Vitamin A · RAE','vita'],VITA:['Vitamin A · RE','vita'],RETOL:['Retinol','vita'],
 ENERCC:['Energie','energy'],ENERCJ:['Energie','energy'],ZN:['Zink','zinc'],PHE:['Phenylalanin','protein'],
 VAL:['Valin','protein'],CYSTE:['Cystein','protein'],AAE9:['Neun unentbehrliche Aminosäuren','protein'],
 FIBINS:['Unlösliche Ballaststoffe','fiber'],FIBSOL:['Lösliche Ballaststoffe','fiber'],
 FAT:['Fett','fat'],FASAT:['Gesättigte Fettsäuren','sat']
}
const timeFoodGroups={
 all:'Alle',direct:'Berichtigte Werte',energy:'Energieformel',pending:'Offene Angaben'
}
function timeFoodData(){
 const items=[]
 for(const code of Object.keys(catalog.codes)){
  if(!catalog.changed(code))continue
  const cells=Object.keys(timeFieldsShown).map(k=>catalog.component(code,k)).filter(c=>c.revision)
  const title=cells[0].title
  const flags=Array.from(new Set(cells.map(c=>c.revision.chapter==='3.5'?'energy':c.value==null?'pending':'direct')))
  const terms=searchNorm([code,title,...cells.map(c=>timeFieldsShown[c.field][0]),cells.some(c=>c.field==='FAT')?'Fettsäuren Omega EPA DHA Sardelle':''].join(' '))
  items.push({code,title,cells,flags,terms})
 }
 return items.sort((a,b)=>Number(b.flags.includes('direct'))-Number(a.flags.includes('direct'))||a.title.localeCompare(b.title,'de'))
}
let timeFoods=null,timeFoodState
function timeFoodAmounts(){
 if(manual||sim||!hasData())return null
 const rows=new Map(),d=dayDivisor()
 for(const [k,g] of entries()){
  const code=food[k][1]
  rows.set(code,(rows.get(code)||0)+g/d)
 }
 return rows
}
// Gleiches Essen, gleicher Tagesnenner, keine persönliche Zielrechnung. Die
// Lebensmittel-Suche filtert nur die Liste, nie die Summe über das Protokoll.
function timeDayValues(amounts){
 if(!amounts?.size)return []
 const result=[]
 for(const field of Object.keys(timeFieldsShown)){
  if(field==='ENERCJ')continue
  let before=0,after=0,changed=false,gap=false,unit
  for(const [code,grams] of amounts){
   const cell=catalog.component(code,field)
   if(!cell||!Number.isFinite(grams)||grams<=0){gap=true;continue}
   unit=cell.unit
   if(cell.revision)changed=true
   if(!Number.isFinite(cell.value)||!Number.isFinite(cell.raw)){gap=true;continue}
   before+=Materia.contribution(grams,cell.raw)
   after+=Materia.contribution(grams,cell.value)
  }
  if(changed)result.push({field,unit,before:gap?null:before,after:gap?null:after})
 }
 return result
}
function timeDayTable(amounts){
 const rows=timeDayValues(amounts)
 if(!rows.length)return ''
 const body=rows.map(({field,unit,before,after})=>{
  const [label,id]=timeFieldsShown[field]
  const number=v=>timeNumber(v,id,unit)
  return `<tr><th scope="row">${label}</th><td>${number(before)}</td><td>${number(after)}</td></tr>`
 }).join('')
 const note=rows.some(x=>x.after===null)?' Sobald ein Beitrag fehlt oder zurückgezogen wurde, bleibt der ganze Vorher-nachher-Vergleich dieser Zeile offen. Bekannte Teilmengen siehst du in der Analyse.':''
 const old=openedAtlas?` Geöffnet aus Atlas ${openedAtlas}.`:''
 return `<section class="timeDay">
 <table class="timeParts"><caption>${incompleteLog()?'Unvollständige Einträge':'Deine Erfassung'} · ${periodLabel()}</caption>
 <thead><tr><th scope="col">Pro Tag</th><th scope="col">Vor Korrektur</th><th scope="col">Heute</th></tr></thead>
 <tbody>${body}</tbody></table>
 <p class="timeFine">${headline()}.${old} Beide Spalten verwenden dieselben erfassten Mengen. Ich zeige nur betroffene Angaben. Die Suche darunter filtert nur die Liste.${note}</p></section>`
}
function timeFoodCell(c,grams){
 const [title,id]=timeFieldsShown[c.field]
 const n=x=>Number.isFinite(x)?timeNumber(x*grams/100,id,c.unit):'–'
 const after=c.value!=null?n(c.value):c.status==='below-limit'?'Unter Messgrenze':'Offen'
 const before=c.status==='pending'?(!c.revision.chapter&&Number.isFinite(c.raw)?n(c.raw)+' · ungeklärt':'Ungeklärt'):n(c.raw)
 return `<tr><th scope="row">${jump('zeit-'+id,title)}</th><td>${before}</td><td>${after}</td></tr>`
}
function timeFoodRow(row,amounts){
 const {code,title,cells}=row
 const first=cells[0]
 const mass=amounts?.get(code)??100
 const label=amounts?'≈ '+fmt(mass,2)+' g pro Tag':'je 100 g'
 const notes=[...new Set(cells.map(c=>c.revision.note).filter(Boolean))]
 const has=id=>cells.some(c=>c.field===id)
 if(has('FAT'))notes.push('Auch das Fettsäureprofil bleibt offen')
 if(has('VITAA'))notes.push('Die beiden Vitamin-A-Werte und Retinol bitte nicht addieren')
 if(has('CA')&&first.value!=null)notes.push('Neue Vergleichsdaten für die in Deutschland angebotenen Mandeln')
 if(has('ID')&&first.value!=null)notes.push('Mittelwerte aus mehreren Messungen')
 const place=[...new Set(cells.map(c=>c.revision.chapter||'Plausibilitätsprüfung im Atlas'))]
 return `<li><h3>${safe(title)} <small>${code}</small></h3>
 <table class="timeParts timeCells"><caption>${label}</caption>
 <thead><tr><th scope="col">Angabe</th><th scope="col">Ursprünglich</th><th scope="col">Heute</th></tr></thead>
 <tbody>${cells.map(c=>timeFoodCell(c,mass)).join('')}</tbody></table>
 <p class="timeFine">${notes.map(s=>safe(s.replace(/\.$/,''))+'.').join(' ')} ${place.some(z=>/^\d/.test(z))?'Korrekturliste · ':''}${place.join(' · ')}</p></li>`
}
function timeFoodsResult(){
 const {mode,filter,query,limit}=timeFoodState
 const amounts=mode?timeFoodAmounts():null
 const q=searchNorm(query)
 const found=timeFoods.filter(r=>(!mode||amounts?.has(r.code))&&(filter==='all'||r.flags.includes(filter))&&(!q||searchMatch(q,r.terms)))
 const n=found.length
 const msg=n?'Angezeigt · '+Math.min(limit,n)+' von '+n+' Lebensmitteln':mode&&!q&&filter==='all'?'In deiner Erfassung ist aktuell kein betroffenes Lebensmittel.':'Keine Treffer. Versuche ein anderes Wort oder „Alle anzeigen“.'
 return `<h2 id="timeFoodCount" class="timeFine">${msg}</h2>
 <ul class="timeFoodList">${found.slice(0,limit).map(r=>timeFoodRow(r,amounts)).join('')}</ul>
 ${limit<n?'<button class="timeOption" type="button" data-time="next">Weitere Lebensmittel anzeigen</button>':''}`
}
function timeFoodPage(){
 timeFoods??=timeFoodData()
 timeFoodState={mode:0,filter:'all',query:'',limit:12}
 return `<article class="read article sources timeline"><div class="timeFlex timeBack">${jump('zeitvergleich','← Zum Zeitvergleich')}${jump('quellen','Quellen')}</div>
 <div id="timeContent"><h1>Was wurde bei Lebensmitteln korrigiert?</h1>
 <p>Bundeslebensmittelschlüssel (BLS) 4.0 · Stand August 2026. In der Analyse zählt die rechte Spalte. Fehlt ein Ersatzwert, bleibt der Beitrag offen.</p>
 ${timeFoodAmounts()?timeSwitch('mode','Mengen',[[0,'Je 100 g'],[1,'In meiner Erfassung']],0):'<p class="timeFine">Ein persönlicher Vergleich ist nur bei erfassten Lebensmitteln ohne laufende Vorschau möglich.</p>'}
 <div id="timeDaySummary"></div>
 <div class="directorySearch"><label for="timeFoodQuery">Lebensmittel, Nährstoff oder BLS-Code</label><div><input id="timeFoodQuery" type="search" autocomplete="off" placeholder="Zum Beispiel Mandeln"><button class="none" type="button" data-time="clearFood">Alle anzeigen</button></div></div>
 ${timeSwitch('foodGroup','Korrekturen filtern',Object.entries(timeFoodGroups),'all')}

 <div id="timeFoodResults">${timeFoodsResult()}</div><span class="visuallyHidden" role="status" id="timeFoodStatus"></span>
 <h2>Was wurde überprüft?</h2>
 <p>Ein Lebensmittel kann mehrere Änderungen haben. Bei Sardellen fasse ich die Fettsäuren zusammen.</p>
 <div class="atlasLinks">${link(BLSStand.url,'Max Rubner-Institut · Reiter „Errata (Korrekturen)“')}${sourceReportButton(BLSStand.url,'Korrekturen des BLS')}</div>
 <p>Bei Zink unterscheide ich fehlende Messwerte und sehr kleine, nicht genau messbare Mengen. Bei Phenylalanin behandle ich zusätzlich 32 ungeklärte Nullangaben bei eiweißhaltigen Lebensmitteln als offen. Das ist meine Vorsichtsentscheidung. Die Korrekturliste selbst nennt 118 Einträge zur Überprüfung.</p>
 <p>Bei Hummus (Valin) und körnigem Frischkäse (Cystein) ist die Nullangabe ungeklärt. Auch Summen mit fraglichen Werten bleiben offen. Bei weiteren 128 Summen fehlt mindestens ein genauer Einzelwert. In den Lebensmittelangaben kennzeichne ich die Originalsumme als nur eingeschränkt prüfbar.</p>
 <p>Bei 13 Lebensmitteln übersteigen die Fettsäuregruppen das Gesamtfett um mehr als 1 g und zugleich mehr als 10 % je 100 g. Ich lasse die Aufteilung offen. Das sind eigene Plausibilitätsprüfungen. In der Lebensmittelsuche findest du die Originalwerte.</p>
 <p>Bei 16 Lebensmitteln ergeben die löslichen und unlöslichen Ballaststoffe zusammen mehr als die Gesamtmenge. Ich verwende die ausgewiesene Gesamtmenge. Die getrennten Anteile lasse ich bei einer Abweichung von mehr als 1 g und zugleich mehr als 10 % je 100 g offen.</p>
 <p>Bei 411 Lebensmitteln enthielt die Energie bestimmte Kohlenhydrate doppelt. Ich ziehe den zusätzlichen Anteil von der veröffentlichten, gerundeten Energie ab. Das Ergebnis ist eine Näherung. Die übrigen Zutaten ändere ich dabei nicht.</p>
 <p>${jump('zeitvergleich','Alle Nährstoffe im Zeitvergleich')} · ${jump('technik','Herkunft der Lebensmitteldaten')}</p></div></article>`
}
function timeFoodChange(key,v){
 const state=timeFoodState,root=$('timeFoodResults')
 const more=key==='next',prev=state.limit
 if(key!=='restore')state.limit=more?prev+12:12
 if(key==='mode')state.mode=+v
 if(key==='foodGroup')state.filter=v
 if(key==='foodQuery')state.query=v
 if(key==='clearFood'){
  state.query=$('timeFoodQuery').value=''
  state.filter='all'
  state.mode=0
  $('timeFoodQuery').focus()
 }
 for(const b of document.querySelectorAll('#timeContent [data-time="mode"],#timeContent [data-time="foodGroup"]')){
  b.setAttribute('aria-pressed',String(b.dataset.option===String(b.dataset.time==='mode'?state.mode:state.filter)))
 }
 if(['mode','restore','clearFood'].includes(key))
  $('timeDaySummary').innerHTML=state.mode?timeDayTable(timeFoodAmounts()):''
 root.innerHTML=timeFoodsResult()
 $('timeFoodStatus').textContent=$('timeFoodCount').textContent
 if(more){
  const el=root.querySelectorAll('li h3')[prev]
  if(el){el.tabIndex=-1;el.focus();el.scrollIntoView({block:'center'})}
 }
}

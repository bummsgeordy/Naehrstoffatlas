// Suchbegriffe, Lesepositionen und Verlauf bleiben im Tab.
const searchNorm=text=>String(text).toLowerCase().replaceAll('ß','ss').normalize('NFD').replace(/\p{M}/gu,'').replace(/[^a-z0-9]+/g,' ').trim()
const faqNorm=s=>searchNorm(String(s).replaceAll('α','alpha')).replace(/([aou])e/g,'$1').replace(/\be *(\d{3})([a-z]?)\b/g,'e$1$2').replace(/\b(omega|b) *(\d{1,2})\b/g,'$1$2').replace(/\bvit(?:amin)? *([acdek])\b/g,'vitamin$1')
const topicAliases={protein:'Eiweiß Proteine Aminosäuren',epa:'Omega 3 Fischöl Algenöl',ala:'Omega 3 Leinöl',fiber:'Fasern',carb:'Kohlenhydrate Zucker Stärke',vitd:'Sonne',b12:'Cobalamin vegan',b6:'Pyridoxin',calcium:'Kalzium',iodine:'Iod',folate:'Folsäure',sodium:'Salz',salt:'Natrium',sugar:'Zucker zugesetzt',iron:'Ferritin',water:'Trinken',fat:'Fett Fettsäuren'}
const searchMatch=(q,t)=>q.split(' ').every(w=>w==='eisen'?/(^| )eisen|eisenzufuhr|haemeisen|hameisen/.test(t):t.includes(w))
const topicWords=id=>searchNorm(knowledgeTopics[id].title+' '+(topicAliases[id]||''))
const topicNumber=id=>mainIds.filter(i=>(i===3?'energy':atlasRows[i])===id)
// Jede Gruppe hat eine feste Adresse. Im Suchindex stehen auch die Begriffe von der Packung.
const guideCards=[
 ['wissen-praeparate','Nahrungsergänzungsmittel','capsule','Omega-3, Vitamin D, Magnesium und Kreatin','Präparate NEM Supplemente Kapseln Tabletten Nahrungsergänzung Kombiprodukte'],
 ['faq-suessstoffe','Süßstoffe','drink','Zero-Getränke, Aspartam, Stevia und Zuckeralkohole','Süßstoff Zuckerersatz Erythrit Xylit Light süssen'],
 ['faq-fleischersatz','Fleischersatz','burger','Aufschnitt, Hack, Schnitzel und Steak im Vergleich','Fleischalternativen Ersatzprodukte veganes Fleisch vegetarisch gesund gesünder pflanzlicher Ersatz Wurst Burger Einkauf Fleischersatzprodukte'],
 ['faq-essen','Lebensmittel & Verdauung','food','Lebensmittelauswahl, Fette und Darm'],
 ['faq-protein','Eiweiß & Aminosäuren','protein','Bedarf, Qualität und Krafttraining'],
 ['faq-situationen','Besondere Situationen','need','Schwangerschaft, Erkrankungen und Bluttests'],
 ['faq-analyse','Meine Analyse verstehen','bars','Zielwerte, Teilsummen und fehlende Angaben'],
 ['wissen','Nährstoffe von A bis Z','book','45 Themen mit Empfehlungen und Belegen'],
 ['praeparate-wechselwirkungen','Wechselwirkungen','swap','Medikamente, Kombinationen und Bluttests','Arzneimittel Tabletten Untersuchung'],
 ['haeufige-fragen','Alle Fragen nach Thema','directory','Die Fragen im Überblick'],
 ['frage-stellen','Frage stellen oder Fehler melden','edit','Schreib mir deine Rückmeldung']
]
const searchBox=(id,label)=>`<label class="findInput">${icon('search')}<input type="search" id="${id}" aria-label="${label}" autocomplete="off" placeholder="${label}"></label><div class="findResults" id="${id}Hits" aria-live="polite"></div>`
const categories={
 'faq-essen':['faqDaily','faqMeat','faqSweet','faqOils','faqDensity','faqDigestion','faqGut','faqB12','faqCalcium','faqMagnesium'],
 'faq-situationen':['faqPregnancy','faqWeight','faqStomach','faqAllergy','faqLabor'],
 'faq-analyse':['faqHundred','faqZiele','faqLuecken']
}
const supplementTopics=[...knowledgePrecautions,...knowledgeStudies]
const questionTargets={faqHundred:'faq-hundert',faqLabor:'faq-labor',faqQuality:'faq-qualitaet',faqProtein:'faq-protein',...Object.fromEntries(Object.entries(faqOrigins).map(([k,v])=>[k,v[0]]))}
let publicIndex
function buildIndex(){
 if(publicIndex)return publicIndex
 const list=[]
 const add=(url,title,group,extra='',faq=false)=>list.push({url,title,group,faq:faq||['Frage','Nährstoff','Präparate'].includes(group),name:faqNorm(title),text:faqNorm(title+' '+extra)})
 for(const [url,title,,hint,terms] of guideCards)add(url,title,'Thema',hint+' '+(terms||''),true)
 for(const [url,title,hint,terms] of faqExtras){
  const hub=sideFor(url)
  const [name,context]=hub==='faq-suessstoffe'?['Süßstoffe','Zuckerersatz Süßungsmittel']:
   hub==='faq-fleischersatz'?['Fleischersatz','Fleischalternativen Ersatzprodukte vegan vegetarisch pflanzlich']:
   ['Präparate','Nahrungsergänzungsmittel Supplemente']
  add(url,title,name,[name,context,hint,terms].join(' '),true)
 }
 for(const [url,title,hint] of proteinQuestions)add(url,title,'Frage',hint)
 add('zeitvergleich','Empfehlungen im Zeitvergleich','Quellen','Geschichte Lebensmitteldaten frühere Referenzwerte')
 add('zeitdaten','Korrekturen bei Lebensmitteln','Quellen','BLS Korrekturliste Errata Jod Milch Energie Mandeln Sardellen')
 for(const [id,t] of Object.entries(knowledgeTopics))add('thema-'+id,t.title,'Nährstoff',topicAliases[id]||'')
 for(const [id,t] of Object.entries(knowledgeTopics)){
  add('risiken-'+id,t.title+' · Risiken und Präparate','Wissen',t.risk)
  add('zeit-'+id,t.title+' · früher und heute','Zeitvergleich','historische Referenzwerte Geschichte Empfehlungen '+topicWords(id))
  add('belege-'+id,t.title+' · Studien und Evidenz','Wissen',knowledgeQuestions.join(' '))
 }
 for(const [route,title,terms] of podcastRoutes)add(route,title,'Frage',terms)
 add('protein-aminosaeuren','Aminosäuren im Vergleich','Frage',knowledgeAminos.map(row=>row[0]).join(' '))
 supplementTopics.forEach((entry,n)=>add('praeparat-'+n,entry.title,entry.note?'Wechselwirkung':'Fachbeleg',entry.hint+' '+(entry.note||entry.design),true))
 for(const [url,t] of lessonLinks())add(url,t,'Lehrbeispiel',url==='fettsaeuren'?'Lebensmittelmatrix Käse LDL Cholesterin Herzinfarkt Butter Öl':'')
 const fragment=document.createElement('template')
 fragment.innerHTML=basicAnswers()+basicAnswers('','',true)
 for(const el of fragment.content.querySelectorAll('.proseBlock')){
  const title=el.querySelector('h3').textContent
  if(el.id!=='faqOils')add(questionTargets[el.id]||'faq-protein',title,'Frage',(el.id==='faqCreatine'?'Kreatin Creatin Creatine Monohydrat ':'')+el.textContent)
 }
 for(const [url,t] of [...sourcePaths,...sourceFolders,...Object.entries(navs),...faqTopics,['themen','Nährstoffverzeichnis'],['evidenz','Evidenz und Studien'],['vergleich','Internationaler Vergleich'],['protein-sport','Sport und Krafttraining'],['protein-operation','Magenoperation und Eiweiß'],['protein-inkretine','Inkretine und Eiweiß'],['ddg','Diabetes Typ 2'],['naehrwerte','Nährwerte aus einer App eingeben'],['deutschland','Deutschland im Vergleich'],['materia','Materia und Mako'],['app','App installieren'],['info','Über den Atlas und Datenschutz']])add(url,t,'Bereich',url==='materia'?'Umwelt Klimawert Tomaten Ernährungssysteme Modellvergleich AGRIBALYSE ifeu':'')
 publicIndex=list
 return list
}
function showHits(input){
 const q=input.id==='sourceFind'?searchNorm(input.value):faqNorm(input.value),out=$(input.id+'Hits')
 if(input.id==='faqFind')return faqResults(input,out,q)
 if(!q){out.replaceChildren();return}
 if(input.id==='sourceFind'){
  const topics=Object.keys(knowledgeTopics).filter(id=>searchMatch(q,topicWords(id)))
  const questions=podcastRoutes.filter(([,title,terms])=>searchMatch(q,searchNorm(title+' '+terms)))
  const hits=topics.map(id=>jump('belege-'+id,'<span>'+knowledgeTopics[id].title+'</span><small>Einordnung und Belege →</small>','foundLink'))
  for(const [route,title] of questions)hits.push(jump(route,'<span>'+title+'</span><small>Frage und Studien →</small>','foundLink'))
  out.innerHTML=hits.join('')||'<p>Kein passendes Thema. '+jump('belege','In den Originalquellen suchen')+'</p>'
  return
 }
 const results=buildIndex().filter(r=>searchMatch(q,r.text)).sort((a,b)=>score(b)-score(a)).filter((r,i,rows)=>rows.findIndex(t=>t.url===r.url)===i)
 function score(r){
  if(r.group==='Nährstoff'&&searchMatch(q,r.text))return r.name===q?15:r.name.startsWith(q)?12:9
  return (r.name===q?10:r.name.startsWith(q)?6:searchMatch(q,r.name)?4:0)+(r.group==='Nährstoff'?2:0)}
 out.innerHTML=results.length?results.map(r=>jump(r.url,'<span>'+safe(r.title)+'</span><small>'+r.group+'</small>','foundLink')).join(''):`<p>Kein Treffer. Probiere einen kürzeren Begriff oder ${jump('frage-stellen','schreib mir')}.</p>`
}
function openFinder(value=''){
 showDialog(`<h2>Im Atlas suchen</h2>${searchBox('atlasFind','Nährstoff, Frage oder Beispiel')}<div class="atlasLinks">${jump('themen','Alle Nährstoffe')}${jump('fragen','Fragen & Antworten')}${jump('erfassen','Lebensmittel erfassen')}</div>`)
 $('atlasFind').value=value;showHits($('atlasFind'));$('atlasFind').focus()
}
const samplePortion={38192:150,38917:75,38618:30,38437:30,43318:50,38606:150,38587:200,42409:150,45370:150,42704:150,38285:150,38211:100,37929:150,38746:10,37919:75,38581:250,38433:150,37935:150,37922:75,38435:30,90001:1}
function portionFoods(i,per100=false){
 if(!i)return []
 return Object.values(quick).map(([k,title])=>{
  const grams=per100?100:sizeHint[k]?.[1]??samplePortion[k],n=ensureFood(k)[i]
  return {k,title,grams,n:Number.isFinite(n)?Materia.contribution(grams,n):null}
 }).filter(x=>x.n!==null).sort((a,b)=>b.n-a.n)
}
function foodRanking(i,per100=false){
 const items=portionFoods(i,per100)
 if(!items.length)return '<p>Für diesen Vergleich fehlen hier passende Lebensmitteldaten.</p>'
 return `<div class="atlasLinks">${[false,true].map(x=>`<button class="pill" data-rank="${i}" data-hundred="${+x}" aria-pressed="${x===per100}">${x?'Je 100 g':'Beispielportion'}</button>`).join('')}</div>
 <p class="small">${items.length} von ${Object.keys(quick).length} häufigen Lebensmitteln mit Mengenangabe · ${jump('materia','Materia und Bundeslebensmittelschlüssel')}. Die Portionen sind Beispiele.</p>
 <ol class="ranking">${items.map(({title,n,grams})=>`<li><span>${title} · ${grams} g</span><strong>${estimate(n,i)}</strong></li>`).join('')}</ol>`
}
function topicPage(id){
 const t=knowledgeTopics[id],numbers=topicNumber(id)
 const i=numbers[0]||({sat:13,ala:16,starch:32})[id]
 const parent=({sat:6,ala:6,starch:5,fiberTypes:7,proteinPct:4})[id]
 const compare=Object.keys(materiaIndex.rows).filter(k=>knowledgeId(k)===id)
 const card=(url,label,sub,ico)=>jump(url,icon(ico)+'<span><b>'+label+'</b><small>'+sub+'</small></span>','topicCard')
 return `<article class="read article hub"><h1>${t.title}</h1>
 ${shortFacts[i]?'<p>'+shortFacts[i]+'</p>':''}<div class="categoryGrid">
 ${(parent?[parent]:numbers).map(j=>card('analyse-'+j,'Meine Zufuhr',rowName(j)+' in der Analyse','bars')).join('')}
 ${i&&portionFoods(i).length?`<button class="topicCard" data-show-foods="1">${icon('food')}<span><b>Lebensmittel</b><small>Menge je Portion</small></span></button>`:''}
 ${card('wissen-'+id,'Einfach erklärt','Wissen und Beispiele','book')}
 ${compare.map(k=>card('vergleich-'+k,'Empfehlungen',materiaIndex.rows[k].label+' · 40 Jahre','need')).join('')}
 ${card('zeit-'+id,'Zeitvergleich','Frühere und heutige Werte','clock')}
 ${card('belege-'+id,'Wissenschaft','Fünf Fragen und ihre Belege','search')}
 ${card('risiken-'+id,'Risiken & Präparate','Einordnung höherer Mengen','ca')}
 </div><div class="atlasLinks">${jump('themen','Alle Nährstoffe')}${jump('praeparate-wechselwirkungen','Wechselwirkungen')}</div>
 ${!numbers.length&&!parent?'<p>Für dieses Thema gibt es keine eigene Analysezeile.</p>':''}
 <h2 id="foodListTitle">Lebensmittel im Vergleich${i?' · '+name(i):''}</h2><div id="ranking">${foodRanking(i)}</div></article>`
}

// Pro Verlaufseintrag nur eine Nummer im Browser. Suchtexte und Positionen bleiben im Arbeitsspeicher.
const visitBook=new Map()
let visitNo=0,visit=null
function savePlace(){
 if(!visit)return
 visit.y=window.scrollY
 visit.faqFocus=null
 const exampleFields=document.querySelectorAll('.faqPage [data-supplement]')
 if(exampleFields.length)visit.exampleFields=Array.from(exampleFields,el=>el.checked)
 saveTimePlace(visit)
 // Beim Rückweg von der Erklärung die Auswahl im Beispiel erhalten.
 if($('fatOutput'))visit.swap=swapControls.map(choice)
 const amino=document.querySelector('#proteinBausteine:not([hidden]) [data-amino][aria-pressed=true]')
 if(amino)visit.amino=amino.dataset.amino
 const rank=document.querySelector('[data-rank][aria-pressed=true]')
 visit.rank=rank?[+rank.dataset.rank,!!+rank.dataset.hundred]:null
 if($('bars')){visit.rows=Array.from(document.querySelectorAll('#bars .row[data-open]'),row=>row.id);visit.filter=rowFilter;visit.brief=briefOpen}
 visit.details=Array.from(document.querySelectorAll('#page details[open][id]'),d=>d.id)
 visit.query=$('sourceFind')?.value||$('directoryQuery')?.value||$('evidenceSearch')?.value||$('ddgSearch')?.value||$('faqFind')?.value||$('nutrientFilter')?.value||$('mapSearch')?.value||''
 visit.find=$('overlay').open?$('atlasFind')?.value:null
}
function visitPage(path){
 const previous=visit
 const key=history.state?.atlasVisit
 const known=visitBook.get(key)
 if(known&&known.hash===location.hash)visit=known
 else{
  visit={hash:location.hash,title:document.querySelector('#page h1')?.textContent||navs[path],parent:previous}
  try{
   history.replaceState({atlasVisit:++visitNo},'')
   visitBook.set(visitNo,visit)
  }catch(e){
   // WebKit begrenzt schnelle Wechsel. Die Seite bleibt auch ohne Verlaufsnummer nutzbar.
   if(e.name!=='SecurityError')throw e
  }
 }
 if(visit.parent&&path!=='start'){
  const back=document.createElement('button')
  back.className='none backAtlas';back.textContent='← Zurück'
  back.title='Zurück zu '+visit.parent.title
  back.onclick=()=>history.back()
  $('headTools').prepend(back)
 }
 if(!known||previous===visit||visit.y==null)return
 restoreTimePlace(visit)
 if(visit.swap&&$('fatOutput')){
  swapControls.forEach((key,i)=>$(key).querySelector('input[value="'+visit.swap[i]+'"]').checked=true)
  updateSwap()
 }
 if(visit.amino&&$('aminoRead'))selectAmino(document.querySelector('[data-amino="'+visit.amino+'"]'),false)
 if(visit.rank&&$('ranking'))$('ranking').innerHTML=foodRanking(...visit.rank)
 if(visit.filter&&$('bars')){rowFilter=visit.filter;briefOpen=visit.brief;openRows=visit.rows.map(id=>+id.slice(3));redraw()
  for(const row of document.querySelectorAll('#bars .row'))setAnalysisRow(+row.id.slice(3),visit.rows.includes(row.id))}
 if(visit.query){
  if($('sourceFind')){$('sourceFind').value=visit.query;showHits($('sourceFind'))}
  if($('directoryQuery')){$('directoryQuery').value=visit.query;filterDirectory()}
  if($('evidenceSearch')){$('evidenceSearch').value=visit.query;filterEvidence(visit.query)}
  if($('ddgSearch')){$('ddgSearch').value=visit.query;filterDdg(visit.query)}
  if($('faqFind')){$('faqFind').value=visit.query;showHits($('faqFind'))}
  if($('nutrientFilter')){$('nutrientFilter').value=visit.query;filterNutrients($('nutrientFilter'))}
  if($('mapSearch')){$('mapSearch').value=visit.query;filterMap(visit.query)}
 }
 if(visit.exampleFields)document.querySelectorAll('.faqPage [data-supplement]').forEach((el,i)=>{
  if(el.checked!==visit.exampleFields[i]){
   el.checked=visit.exampleFields[i]
   el.dispatchEvent(new Event('change',{bubbles:true}))
  }
 })
 for(const id of visit.details)if($(id))$(id).open=true
 if(visit.faqFocus){
  const {field,href,index}=visit.faqFocus
  const el=field?$(field):[...document.querySelectorAll('.faqPage a')].filter(link=>link.hash===href)[index]
  el?.focus({preventScroll:true})
 }
 window.scrollTo(0,visit.y)
 if(visit.find!=null)openFinder(visit.find)
}
function atlasHeader(){
 $('headTools').innerHTML=`<button class="none" id="openFinder" aria-label="Suche im Atlas">${icon('search')}<span>Suche</span></button>`
 const mobile={start:['home','Start'],erfassen:['food','Erfassen'],analyse:['bars','Analyse'],fragen:['book','Fragen'],quellen:['source','Quellen'],sitemap:['directory','Übersicht']}
 for(const a of $('nav').children){
  const [ico,label]=mobile[a.hash.slice(1)]
  // Der sichtbare Text liefert auch den zugänglichen Namen, je nach Bildschirmbreite.
  a.innerHTML=`<span class="desktopName">${a.innerHTML}</span><span class="mobileName">${icon(ico)}${label}</span>`
 }
}

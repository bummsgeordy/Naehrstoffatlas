// Suchbegriffe, Lesepositionen und Verlauf bleiben im Tab.
const searchNorm=text=>String(text).toLowerCase().replaceAll('ß','ss').normalize('NFD').replace(/\p{M}/gu,'').replace(/[^a-z0-9]+/g,' ').trim()
const topicAliases={protein:'Eiweiß Proteine Aminosäuren',epa:'Omega 3 Fischöl Algenöl',ala:'Omega 3 Leinöl',fiber:'Fasern',carb:'Kohlenhydrate Zucker Stärke',vitd:'Sonne',b12:'Cobalamin vegan',b6:'Pyridoxin',calcium:'Kalzium',iodine:'Iod',folate:'Folsäure',sodium:'Salz',salt:'Natrium',sugar:'Zucker zugesetzt',iron:'Ferritin',water:'Trinken',fat:'Fett Fettsäuren'}
const searchMatch=(q,t)=>q.split(' ').every(w=>w==='eisen'?/(^| )eisen|eisenzufuhr|haemeisen|hameisen/.test(t):t.includes(w))
const topicWords=id=>searchNorm(knowledgeTopics[id].title+' '+(topicAliases[id]||''))
const topicNumber=id=>mainIds.filter(i=>(i===3?'energy':atlasRows[i])===id)
const guideCards=[
 ['faq-essen','Ernährung verstehen','food','Lebensmittel und Verdauung'],
 ['wissen','Nährstoffe entdecken','fiber','45 Themen von A bis Z'],
 ['faq-protein','Eiweiß & Aminosäuren','protein','Bedarf und Qualität'],
 ['wissen-praeparate','Präparate & Wechselwirkungen','ca','Packung, Menge und Risiken'],
 ['faq-situationen','Besondere Situationen','need','Schwangerschaft und Erkrankungen'],
 ['faq-analyse','Meine Analyse verstehen','bars','Marker und fehlende Angaben']
]
const searchBox=(id,label)=>`<label class="findInput">${icon('search')}<input type="search" id="${id}" aria-label="${label}" autocomplete="off" placeholder="${label}"></label><div class="findResults" id="${id}Hits" aria-live="polite"></div>`
const faqStart=()=>`<div class="faqStart">${searchBox('faqFind','Was möchtest du wissen?')}<div class="categoryGrid">${guideCards.map(([route,label,ico,hint])=>jump(route,icon(ico)+'<span><b>'+label+'</b><small>'+hint+'</small></span>','topicCard')).join('')}</div>
 <div class="atlasLinks">${jump(...faqOrigins.faqSweet)}${jump(...faqOrigins.faqMeat)}${jump(...faqOrigins.faqCreatine)}${jump('frage-stellen','Frage stellen oder Fehler melden')}${jump('haeufige-fragen','Alle Fragen')}</div></div>`
const categories={
 'faq-essen':['faqDaily','faqDensity','faqOils','faqSweet','faqMeat','faqCreatine','faqDigestion','faqGut','faqB12','faqCalcium','faqMagnesium'],
 'faq-situationen':['faqPregnancy','faqWeight','faqStomach','faqAllergy','faqLabor'],
 'faq-analyse':['faqHundred','faqZiele','faqLuecken']
}
const supplementTopics=[...knowledgePrecautions,...knowledgeStudies]
const questionTargets={faqHundred:'faq-hundert',faqLabor:'faq-labor',faqQuality:'faq-qualitaet',faqProtein:'faq-protein',...Object.fromEntries(Object.entries(faqOrigins).map(([k,v])=>[k,v[0]]))}
let publicIndex
function buildIndex(){
 if(publicIndex)return publicIndex
 const list=[]
 const add=(url,title,group,extra='')=>list.push({url,title,group,name:searchNorm(title),text:searchNorm(title+' '+extra)})
 add('zeitvergleich','Empfehlungen im Zeitvergleich','Quellen','Geschichte Lebensmitteldaten frühere Referenzwerte')
 add('zeitdaten','Korrekturen bei Lebensmitteln','Quellen','BLS Korrekturliste Errata Jod Milch Energie Mandeln Sardellen')
 for(const [id,t] of Object.entries(knowledgeTopics))add('thema-'+id,t.title,'Nährstoff',topicAliases[id]||'')
 for(const [id,t] of Object.entries(knowledgeTopics)){
  add('risiken-'+id,t.title+' · Risiken und Präparate','Wissen',t.risk)
  add('zeit-'+id,t.title+' · früher und heute','Zeitvergleich','historische Referenzwerte Geschichte Empfehlungen '+topicWords(id))
  add('belege-'+id,t.title+' · Studien und Evidenz','Wissen',knowledgeQuestions.join(' '))
 }
 for(const [route,title,terms] of podcastRoutes)add(route,title,'Frage',terms)
 add('protein-aminosaeuren','Aminosäuren im Vergleich','Bereich',knowledgeAminos.map(row=>row[0]).join(' '))
 supplementTopics.forEach((entry,n)=>add('praeparat-'+n,entry.title,'Präparate',entry.note||entry.design))
 for(const [url,t] of lessonLinks())add(url,t,'Lehrbeispiel')
 const fragment=document.createElement('template')
 fragment.innerHTML=basicAnswers()+basicAnswers('','',true)
 for(const el of fragment.content.querySelectorAll('.proseBlock')){
  const title=el.querySelector('h3').textContent
  if(el.id!=='faqOils')add(questionTargets[el.id]||'faq-protein',title,'Frage',el.textContent)
 }
 for(const [url,t] of [...sourcePaths,...sourceFolders,...guideCards,...Object.entries(navs),...faqTopics,['themen','Nährstoffverzeichnis'],['evidenz','Evidenz und Studien'],['vergleich','Internationaler Vergleich'],['protein-sport','Sport und Krafttraining'],['protein-operation','Magenoperation und Eiweiß'],['protein-inkretine','Inkretine und Eiweiß'],['ddg','Diabetes Typ 2'],['naehrwerte','Nährwerte aus einer App eingeben'],['deutschland','Deutschland im Vergleich'],['materia','Materia und Mako'],['app','App installieren'],['info','Über den Atlas und Datenschutz']])add(url,t,'Bereich')
 publicIndex=list
 return list
}
function showHits(input){
 const q=searchNorm(input.value),out=$(input.id+'Hits')
 if(!q){out.replaceChildren();return}
 if(input.id==='sourceFind'){
  const topics=Object.keys(knowledgeTopics).filter(id=>searchMatch(q,topicWords(id)))
  const questions=podcastRoutes.filter(([,title,terms])=>searchMatch(q,searchNorm(title+' '+terms)))
  const hits=topics.map(id=>jump('belege-'+id,'<span>'+knowledgeTopics[id].title+'</span><small>Einordnung und Belege →</small>','foundLink'))
  for(const [route,title] of questions)hits.push(jump(route,'<span>'+title+'</span><small>Frage und Studien →</small>','foundLink'))
  out.innerHTML=hits.join('')||'<p>Kein passendes Thema. '+jump('belege','In den Originalquellen suchen')+'</p>'
  return
 }
 const results=buildIndex().filter(r=>searchMatch(q,r.text)).sort((a,b)=>score(b)-score(a))
 function score(r){
  if(r.group==='Nährstoff'&&searchMatch(q,r.text))return r.name===q?15:r.name.startsWith(q)?12:9
  return (r.name===q?10:r.name.startsWith(q)?6:searchMatch(q,r.name)?4:0)+(r.group==='Nährstoff'?2:0)}
 out.innerHTML=results.length?results.map(r=>jump(r.url,'<span>'+safe(r.title)+'</span><small>'+r.group+'</small>','foundLink')).join(''):`<p>Kein Treffer. Probiere einen kürzeren Begriff oder ${jump('frage-stellen','schreib mir')}.</p>`
}
function openFinder(value=''){
 showDialog(`<h2>Im Atlas suchen</h2>${searchBox('atlasFind','Nährstoff, Frage oder Beispiel')}<div class="atlasLinks">${jump('themen','Alle Nährstoffe')}${jump('fragen','Fragen & Antworten')}${jump('erfassen','Lebensmittel erfassen')}</div>`)
 $('atlasFind').value=value;showHits($('atlasFind'));$('atlasFind').focus()
}
// Nur die gewählte Kategorie anzeigen. Alte Detail-Links führen weiterhin zur konkreten Antwort.
function arrangeFAQ(hash,target){
 const root=document.querySelector('.faqPage')
 if(!root)return
 const home=!hash||hash==='fragen'
 const group=Object.keys(categories).find(k=>hash===k||categories[k].includes(target))
 const protein=['protein','qualitaet'].includes(active)||['faqProtein','faqQuality','proteinBausteine','faqBcaa'].includes(target)
 const keep=hash.startsWith('praeparat-')?'faqSupplements':home||group||['faqBasics','faqHundred','faqLuecken'].includes(target)?'faqBasics':protein?'faqProtein':target
 for(const el of root.querySelectorAll(':scope>section,:scope>.faqBasics,:scope>#askQuestion'))el.hidden=el.id!==keep&&!(protein&&el.id==='proteinBausteine')
 if(keep==='faqSupplements'){
  for(const section of $('faqSupplements').querySelectorAll('.proseBlock')){
   const n=supplementTopics.findIndex(entry=>entry.title===section.querySelector('h3')?.textContent)
   if(n>=0)section.id='preparation'+n
  }
 }
 const basics=$('faqBasics'),label=guideCards.find(a=>a[0]===group)?.[1]
 const single=group==='faq-essen'&&['faqSweet','faqMeat','faqCreatine'].includes(target)
 const visible=home?['faqHundred','faqDaily','faqB12']:single?[target]:categories[group]
 if(visible)for(const el of basics.querySelectorAll('.proseBlock'))el.hidden=!visible.includes(el.id)
 const links=basics.querySelector('.detailLinks')
 if(links){
  links.hidden=!!visible
  if(group==='faq-essen'){
   links.hidden=false
   links.innerHTML=single?jump('faq-essen','← Alle Fragen zur Ernährung'):inlineLinks(categories[group].map(id=>faqOrigins[id]))
   if(single)$(target).insertAdjacentHTML('beforeend','<div class="detailLinks">'+jump('faq-essen','Weitere Fragen zur Ernährung')+jump('fragen','Fragen & Antworten')+'</div>')
  }
 }
 if(label)basics.querySelector('.faqHeading').textContent=label
 root.querySelector('.faqStart').hidden=!home
 root.querySelector(':scope>.shortcuts').hidden=true
 if(!home){
  root.querySelector('h1').innerHTML=jump('fragen','← Fragen & Antworten')
  root.querySelector('h1').className='backHeading'
 }
 if(protein)$('faqProtein').querySelector('.faqHeading').insertAdjacentHTML('afterend','<div class="detailLinks">'+jump('protein-aminosaeuren','Zur Grafik der Aminosäuren ↓')+bcaaLink()+'</div>')
 if(keep==='faqKnowledge'){
  const group=$('faqKnowledge')
  group.querySelector('p').textContent='Wähle einen Nährstoff für deine Analyse, Lebensmittel, Erklärungen und Belege.'
  for(const a of group.querySelectorAll('.topicLinks a[href^="#wissen-"]'))a.setAttribute('href','#thema-'+a.hash.slice(8))
 }
 if(keep==='faqTopic'){
  const id=hash.slice(7)
  const safety=root.querySelector('#faqTopic .kSafety')
  if(safety)safety.id='safetyTopic'
  const science=root.querySelector('#faqTopic .kAnswers')?.previousElementSibling
  if(science)science.id='scienceTopic'
  if(knowledgeTopics[id])$('faqTopic').querySelector('.faqTrail')?.insertAdjacentHTML('afterend',jump('thema-'+id,'Alle Wege zu '+knowledgeTopics[id].title+' →'))
 }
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
 </div><div class="atlasLinks">${jump('themen','Alle Nährstoffe')}${jump('wissen-praeparate','Wechselwirkungen')}</div>
 ${!numbers.length&&!parent?'<p>Für dieses Thema gibt es keine eigene Analysezeile.</p>':''}
 <h2 id="foodListTitle">Lebensmittel im Vergleich${i?' · '+name(i):''}</h2><div id="ranking">${foodRanking(i)}</div></article>`
}

// Pro Verlaufseintrag nur eine Nummer im Browser. Suchtexte und Positionen bleiben im Arbeitsspeicher.
const visitBook=new Map()
let visitNo=0,visit=null
function savePlace(){
 if(!visit)return
 visit.y=window.scrollY
 saveTimePlace(visit)
 // Beim Rückweg von der Erklärung die Auswahl im Beispiel erhalten.
 if($('fatOutput'))visit.swap=swapControls.map(choice)
 const amino=document.querySelector('#proteinBausteine:not([hidden]) [data-amino][aria-pressed=true]')
 if(amino)visit.amino=amino.dataset.amino
 const rank=document.querySelector('[data-rank][aria-pressed=true]')
 visit.rank=rank?[+rank.dataset.rank,!!+rank.dataset.hundred]:null
 if($('bars')){visit.rows=Array.from(document.querySelectorAll('#bars .row[data-open]'),row=>row.id);visit.filter=rowFilter;visit.brief=briefOpen}
 visit.details=Array.from(document.querySelectorAll('#page details[open][id]'),d=>d.id)
 visit.query=$('sourceFind')?.value||$('directoryQuery')?.value||$('evidenceSearch')?.value||$('ddgSearch')?.value||$('faqFind')?.value||$('mapSearch')?.value||''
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
  if($('mapSearch')){$('mapSearch').value=visit.query;filterMap(visit.query)}
 }
 for(const id of visit.details)if($(id))$(id).open=true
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

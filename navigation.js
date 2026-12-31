// Öffentliche Navigation. Kein individuelles Profil in URLs, Themen und Links aus den Fachverzeichnissen.
const lessonLinks=()=>Object.entries(lessonRoutes).map(([route,i])=>[route,titles[i]]).concat([...Object.values(macroExamples),...Object.values(qualityExamples),omegaRoute,['beispiel-b12','Vitamin B12'],['beispiel-folat','Folat und Folsäure'],['beispiel-b2','Vitamin B2'],['beispiel-jod','Jod und Jodsalz'],['beispiel-zink','Zink und Phytat'],['beispiel-selen','Selen'],['calcium','Calcium · Getränke'],['magnesium','Magnesium · Essen und Präparate'],['kalium','Kalium · Obst tauschen'],['phosphor','Phosphor · Käse vergleichen'],['natrium','Natrium und Salz'],['wasser','Wasser in Getränken und Speisen'],['vitamin-c','Vitamin C · Obst und Gemüse'],['vitamin-b1','Vitamin B1 · Energiebedarf'],['vitamin-b6','Vitamin B6 · Bedarf und Obergrenze'],['vitamin-b3','Niacin · Vitamin B3'],['vitamin-b5','Pantothensäure · Vitamin B5'],['vitamin-b7','Biotin · Vitamin B7'],['vitamin-a','Vitamin A · RAE und RE'],['vitamin-e','Vitamin E · Schätzwerte'],['vitamin-k','Vitamin K und K1'],['cholin','Cholin · Beispielportionen'],['kupfer','Kupfer · Cashews und Walnüsse'],['mangan','Mangan · Hafer und Reis'],...Object.values(elementExamples)])
const inlineLinks=items=>items.map(([id,label])=>jump(id,label)).join('')
const compareGroups=['Makronährstoffe und Wasser','Vitamine und Cholin','Salz und Mineralstoffe','Spurenelemente']
const referenceMenu=(current='')=>compareGroups.map((label,j)=>`<div><h3>${label}</h3><div class="topicLinks">${Object.entries(materiaIndex.rows).filter(([,r])=>r.section===j).map(([id,r])=>`<a href="#vergleich-${id}" ${id===current?'aria-current="true"':''}>${r.label}</a>`).join('')}</div></div>`).join('')
function knowledgeMenu(){
 const alpha=s=>s.replace(/^α/,'Alpha')
 const entries=Object.entries(knowledgeTopics).sort(([,a],[,b])=>alpha(a.title).localeCompare(alpha(b.title),'de',{numeric:true}))
 return [['A bis G','A','G'],['H bis S','H','S'],['T bis Z','T','Z']].map(([label,from,to])=>{
  const topics=entries.filter(([,t])=>{const c=alpha(t.title)[0];return c>=from&&c<=to})
  return `<section><h2>${label}</h2>${faqNavigation('Nährstoffe '+label,topics.map(([id,t])=>faqRow('wissen-'+id,t.title)).join(''))}</section>`
 }).join('')
}
const faqTopics=[
 ['haeufige-fragen','Alle Fragen nach Thema','faqBasics'],['faq-protein','Eiweiß & Aminosäuren','faqProtein'],
 ['protein-aminosaeuren','Aminosäuren','proteinBausteine'],['wissen','Nährstoffe von A bis Z','faqKnowledge'],
 ['wissen-praeparate','Nahrungsergänzungsmittel','faqSupplements'],['frage-stellen','Hast du einen Fehler gefunden oder fehlt eine Frage?','askQuestion']
]
const faqHeading=i=>`<h2 class="faqHeading">${faqTopics[i][1]}</h2>`
const faqSections=()=>`<div class="shortcuts" role="navigation" aria-label="Abschnitte der Fragen und Antworten">${inlineLinks(faqTopics)}</div>`
const textBlock=(heading,html,id)=>`<section class="proseBlock"${id?` id="${id}"`:''}><h3>${heading}</h3>${html}</section>`
function faq(topic='',proteinDetail=''){
 const section=proteinDetail?(proteinDetail==='protein'?protein:quality)():''
 const detail=proteinDetail?`<section class="faqArea" id="faqProteinDetail">
 <div class="faqTrail">${jump('fragen','Fragen & Antworten')} › ${proteinDetail==='protein'?jump('faq-protein','Protein')+' › Bedarf':jump('faq-qualitaet','Protein')+' › Qualität'}</div>
 ${section}<div class="shortcuts">${proteinDetail==='qualitaet'?jump('faq-qualitaet','↑ Zur Frage zur Proteinqualität'):jump('faq-protein','↑ Zur Proteinfrage')}${jump('protein-aminosaeuren','Zur Grafik der Aminosäuren')}${jump('analyse-4','Analyse · Protein')}</div></section>`:''
 const activeTopic=Object.hasOwn(knowledgeTopics,topic)
 const article=activeTopic?knowledgePage(topic):''
 return `<article class="read article kPage faqPage"><h1>Fragen &amp; Antworten</h1>${faqStart()}${faqSections()}
 <section id="faqBasics" class="faqBasics">${faqHeading(0)}<div class="detailLinks" role="navigation" aria-label="Alltag und Gesundheit">${inlineLinks(['faqZiele','faqLuecken','faqDaily','faqDensity','faqOils','faqSweet','faqMeat','faqCreatine','faqDigestion','faqGut','faqWeight','faqStomach','faqAllergy','faqPregnancy','faqCalcium','faqMagnesium'].map(id=>faqOrigins[id]))}</div>${basicAnswers(proteinDetail,detail,false)}</section>
 <section id="faqProtein" class="faqBasics">${faqHeading(1)}${basicAnswers(proteinDetail,detail,true)}</section>
 <section id="proteinBausteine">${faqHeading(2)}${knowledgeAminoPage()}</section>
 <section class="faqArea" id="faqKnowledge">${faqHeading(3)}
 <p>Wähle eines von ${Object.keys(knowledgeTopics).length} Themen. Du findest jeweils ein Beispiel, mögliche Risiken und die Belege.</p>
 ${faqSearchBox('nutrientFilter','Nährstoff suchen, etwa Eisen oder B12')}
 <div class="faqAlphabet">${knowledgeMenu()}</div>
 <h2>Wie gut sind die Antworten belegt?</h2>
 <p class="small">Für jedes Thema prüfe ich fünf Fragen zu Mangel, Bedarf, Vorbeugung, zusätzlichem Nutzen und Risiken. ${jump('evidenz','So bewerte ich die Belege')}. Wähle eine Zahl, um die einzelnen Begründungen und Quellen zu lesen.</p>
 <div class="evSummary">${evidenceSummary(-1)}</div>

 </section>
 ${activeTopic?`<section class="faqArea" id="faqTopic"><div class="faqTrail">${jump("fragen","Fragen & Antworten")} › ${jump("wissen","Wissen")} › ${knowledgeTopics[topic].title}</div>${article}<div class="shortcuts">${jump("wissen","↑ Zur Themenauswahl")}${jump("fragen","Zu den häufigen Fragen")}</div></section>`:''}
 <section class="faqArea" id="faqSupplements">${faqHeading(4)}${knowledgeSupplementPage(false)}</section>
 ${questionBox()}
 <div class="shortcuts">${inlineLinks([['fragen','Zu den Fragen'],['wissen','Zum Themenverzeichnis'],['sitemap','Seitenübersicht']])}</div></article>`
}
const sourceIndex=()=>`<section class="directory"><h2>Empfehlungen und Leitlinien</h2><div class="topicLinks">${inlineLinks([['vergleich','Internationaler Vergleich'],['zeitvergleich','Frühere und heutige Werte'],['beispiele','Beispiele zum Ausprobieren'],['iom','IOM und Referenzwerte für die USA und Kanada'],['materia','Materia · gemeinsame Datenbasis mit Foodie'],weightRoute,usRoute,['ddg','Typ-2-Diabetes · DDG'],['vitamin-d','Vitamin D und Risikogruppen'],folPregnancyRoute,iodinePregnancyRoute,['deutschland','Verzehr in Deutschland'],['evidenz','Evidenz · Wie viele Fragen lassen sich beantworten?']])}<button type="button" class="none" data-method="all">Marker und Datenqualität</button></div></section>`
function sitemap(){
 const branch=(title,links)=>`<section class="mapBranch"><h2>${title}</h2><div class="mapLinks">${inlineLinks(links)}</div></section>`
 return `<div class="wrap atlasMap"><h1>Seitenübersicht</h1>
 <p>Von der Eingabe bis zur Originalquelle. ${jump('themen','Direkt zum Nährstoffverzeichnis ↓')}</p>
 <div class="mapRoot">${jump('start','Nährstoffatlas · Startseite')}</div>
 <div class="mapBranches">
 ${branch('Erfassen und auswerten',[['erfassen','Ernährung erfassen'],['naehrwerte','Nährwerte aus einer App eingeben'],['kalium-liste','Kalium und Phosphor · Lebensmittel nach Portion'],['deutschland','Deutschland im Vergleich'],['analyse','Nährstoffanalyse'],['protein','Proteingrundlagen im Atlas'],weightRoute,['qualitaet','Proteinqualität']])}
 ${branch('Lehrbeispiele',lessonLinks())}
 <section class="mapBranch mapFaq"><h2>Fragen &amp; Antworten</h2>
 <div class="mapLinks">${inlineLinks([['fragen','Frage suchen'],guideFor('haeufige-fragen'),guideFor('wissen'),guideFor('frage-stellen')])}</div>
 <h3>${jump('wissen-praeparate','Nahrungsergänzungsmittel')}</h3>
 <div class="mapLinks">${inlineLinks([...commonSupplements,faqOrigins.faqCreatine,...packChapters])}</div>
 <h3>${jump('faq-suessstoffe','Süßstoffe')}</h3>
 <div class="mapLinks">${inlineLinks(sweetChapters)}</div>
 <h3>${jump('faq-fleischersatz','Fleischersatz')}</h3>
 <div class="mapLinks">${inlineLinks(meatChapters)}</div>
 <h3>${jump('faq-essen','Lebensmittel & Verdauung')}</h3>
 <div class="mapLinks">${inlineLinks(categories['faq-essen'].filter(id=>!['faqSweet','faqMeat'].includes(id)).map(id=>faqOrigins[id]))}</div>
 <h3>${jump('faq-protein','Eiweiß & Aminosäuren')}</h3>
 <div class="mapLinks">${inlineLinks(proteinQuestions.slice(1))}</div>
 <h3>${jump('faq-situationen','Besondere Situationen')}</h3>
 <div class="mapLinks">${inlineLinks(categories['faq-situationen'].map(id=>faqOrigins[id]||['faq-labor','Bluttests']))}</div>
 <h3>${jump('faq-analyse','Meine Analyse verstehen')}</h3>
 <div class="mapLinks">${inlineLinks([['faq-hundert','Zufuhr unter 100 %'],faqOrigins.faqZiele,faqOrigins.faqLuecken,['wissen-b6','B6 zusammenzählen'],['wissen-magnesium','Magnesium ausprobieren']])}</div>
 </section>
 ${branch('Quellen und Projekt',[['quellen','Quellen und Rechenwege'],['herleitung','Wie entsteht mein Ziel?'],['zeitvergleich','Zeitvergleich · gleiche Portionen, frühere und heutige Werte'],['zeitdaten','Korrekturen bei Lebensmitteln'],['leitlinien','Empfehlungen und Leitlinien'],['belege','Originalquellen'],['technik','Daten und Technik'],['evidenz','Wie viele Fragen lassen sich beantworten?'],['vergleich','Internationaler Vergleich'],['beispiele','Beispiele zum Ausprobieren'],['iom','IOM und Referenzwerte für die USA und Kanada'],['materia','Materia · gemeinsame Datenbasis mit Foodie'],weightRoute,usRoute,['ddg','DDG · 35 Themen'],['vitamin-d','Vitamin D und Risikogruppen'],folPregnancyRoute,iodinePregnancyRoute,['app','App installieren und offline nutzen'],['info','Über den Nährstoffatlas und Datenschutz']])}
 </div>
 ${topicMap()}</div>`
}
const sectionFocus=el=>el.querySelector(':scope > .faqHeading, :scope.proseBlock > h3')||el
function jumpWithin(id,focus){
 const el=$(id)
 if(!el)return
 const target=focus||el
 target.setAttribute('tabindex','-1')
 target.focus({preventScroll:true})
 const header=document.querySelector('header')
 const top=(getComputedStyle(header).position==='sticky'?header.getBoundingClientRect().height:0)+12
 window.scrollBy(0,el.getBoundingClientRect().top-top)
}
// Beiträge pro Lebensmittel öffnet ausschließlich die einzelne Auswahl.
const bulkDetails='.overview details:not([id^="parts"]):not(#panel[hidden] details)'
function setAnalysisRow(i,open){
 const row=$('nut'+i)
 if(!row)return
 row.toggleAttribute('data-open',open)
 row.querySelector('.nm').setAttribute('aria-expanded',String(open))
 $('nutBody'+i).hidden=!open
}
function canExpand(){
 return !!document.querySelector(bulkDetails+':not([open]), #bars .row:not([data-open]), #bars [data-more][aria-expanded="false"]')
}
function toggleAnalysis(){
 const expand=canExpand()
 allSources=expert&&expand
 moreRows.clear()
 if(expand)hiddenSources.clear()
 redraw()
 for(const row of document.querySelectorAll('#bars .row'))setAnalysisRow(+row.id.slice(3),expand)
 document.querySelectorAll(expand?bulkDetails:'.overview details:not(#panel[hidden] details)').forEach(el=>el.open=expand)
 remember()
 updateBulkLabel()
 $('allRows').focus({preventScroll:true})
}
function updateBulkLabel(){
 const b=$('allRows')
 if(!b)return
 const closed=canExpand()
 b.innerHTML=bulkCaption(closed)
 b.setAttribute('aria-expanded',String(!closed))
}

// Beim Wechsel aus einer Antwort bleibt der direkte Rückweg sichtbar.
// Die Zuordnung lebt nur bis zum nächsten Seitenwechsel und enthält keine Eingaben.
const faqOrigins={
 faqDaily:['faq-alltag','Lebensmittelauswahl'],
 faqOils:['faq-samenoele','Samenöle'],
 faqSweet:['faq-suessstoffe','Süßstoffe'],faqMeat:['faq-fleischersatz','Fleischersatz'],faqCreatine:['faq-kreatin','Kreatin'],
 faqDensity:['faq-dichte','Nährstoffdichte'],
 faqGut:['faq-darm','Darmbakterien'],
 faqZiele:['faq-ziele','Unterschiedliche Empfehlungen'],faqLuecken:['faq-luecken','Fehlende Angaben'],faqWeight:['faq-gewicht','Mangelernährung'],faqStomach:['faq-magenoperation','Magenoperationen'],
 faqAllergy:['faq-allergie','Allergie und Unverträglichkeit'],
 faqDigestion:['faq-aufnahme','Verdauung und Aufnahmestörungen'],faqPregnancy:['faq-schwangerschaft','Schwangerschaft und Stillzeit'],
 faqB12:['faq-b12','Vitamin B12'],faqCalcium:['faq-calcium','Calcium'],faqMagnesium:['faq-magnesium','Magnesium'],
 faqProteinDetail:['protein','Proteinbedarf'],faqKnowledge:['wissen','Nährstoffe von A bis Z'],faqSupplements:['wissen-praeparate','Nahrungsergänzungsmittel']
}
let faqReturn=null
function connectFAQ(topic){
 const article=document.querySelector('.faqPage')
 if(!article)return
 const lessonsHere=new Set(lessonLinks().map(([route])=>route))
 for(const a of article.querySelectorAll('a[href^="#"]')){
  const to=a.hash.slice(1)
  if(!lessonsHere.has(to)&&![folPregnancyRoute[0],iodinePregnancyRoute[0]].includes(to)&&!/^(?:beispiel-|vergleich-|evidenz-|vitamin-(?:a|d|e|k|c|b1|b3|b5|b6|b7)$|usa$|cholin$|calcium$|magnesium$|kalium(?:-liste)?$|phosphor(?:-liste)?$|natrium$|wasser$|iom$|materia$)/.test(to))continue
  const area=a.closest('#faqTopic,#faqZiele,#faqLuecken,#faqDaily,#faqDensity,#faqOils,#faqSweet,#faqMeat,#faqCreatine,#faqGut,#faqWeight,#faqStomach,#faqAllergy,#faqDigestion,#faqPregnancy,#faqB12,#faqCalcium,#faqMagnesium,#faqProteinDetail,#faqKnowledge,#faqSupplements')
  const origin=article.dataset.origin?[article.dataset.origin,article.querySelector('h1').textContent]:area?.id==='faqTopic'&&knowledgeTopics[topic]?['wissen-'+topic,knowledgeTopics[topic].title]:faqOrigins[area?.id]
  if(!origin)continue
  if(a.matches('.faqRow')){
   a.querySelector('b')?.insertAdjacentHTML('beforeend','<span class="faqDest">Lehrbeispiel</span>')
  }else if(!a.closest('.evLine')&&!a.textContent.startsWith('Quellen'))a.prepend('Quellen › ')
  a.addEventListener('click',e=>{
   if(!e.ctrlKey&&!e.metaKey&&!e.shiftKey&&!e.altKey)faqReturn={to,origin}
  })
 }
}
function returnToFAQ(route,section){
 const backTo=faqReturn
 faqReturn=null
 if(backTo?.to!==route)return
 const [hash,label]=backTo.origin
 const target=(section&&$(section[1]))||$('evidenceResult')||$('page').querySelector('h1')
 if(!target)return
 const item=document.createElement('a')
 item.href='#'+hash
 item.className='faqReturn'
 item.textContent='← Fragen & Antworten · '+label
 if(target.id==='evidenceResult')target.prepend(item)
 else target.before(item)
 return section?item:null
}

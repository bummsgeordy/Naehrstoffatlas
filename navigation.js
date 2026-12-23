// Öffentliche Navigation. Kein individuelles Profil in URLs, Themen und Links aus den Fachverzeichnissen.
const lessonLinks=()=>Object.entries(lessonRoutes).map(([route,i])=>[route,titles[i]]).concat([['beispiel-b12','Vitamin B12'],['beispiel-folat','Folat und Folsäure'],['beispiel-b2','Vitamin B2'],['beispiel-jod','Jod und Jodsalz'],['beispiel-zink','Zink und Phytat'],['beispiel-selen','Selen']])
const inlineLinks=items=>items.map(([id,label])=>jump(id,label)).join('')
const compareGroups=['Makronährstoffe und Wasser','Vitamine und Cholin','Salz und Mineralstoffe','Spurenelemente']
const referenceMenu=(current='')=>compareGroups.map((label,j)=>`<div><h3>${label}</h3><div class="topicLinks">${Object.entries(materiaIndex.rows).filter(([,r])=>r.section===j).map(([id,r])=>`<a href="#vergleich-${id}" ${id===current?'aria-current="true"':''}>${r.label}</a>`).join('')}</div></div>`).join('')
const knowledgeMenu=(current='')=>knowledgeGroups.map((label,j)=>`<div><h3>${label}</h3><div class="topicLinks">${Object.entries(knowledgeTopics).filter(([,r])=>r.group===j).map(([id,r])=>`<a href="#wissen-${id}" ${id===current?'aria-current="true"':''}>${r.title}</a>`).join('')}</div></div>`).join('')
const faqSections=()=>`<div class="shortcuts" role="navigation" aria-label="Abschnitte der Fragen und Antworten">${inlineLinks([['fragen','Häufige Fragen'],['wissen','Wissen zu 45 Nährstoffen und Themen'],['wissen-praeparate','Präparate und Wechselwirkungen']])}</div>`
const textBlock=(heading,html)=>`<section class="proseBlock"><h3>${heading}</h3>${html}</section>`
function faq(topic=''){
 const activeTopic=Object.hasOwn(knowledgeTopics,topic)||topic==='aminosaeuren'
 const article=activeTopic?knowledgePage(topic):''
 return `<article class="read article kPage faqPage"><h1>Fragen &amp; Antworten</h1>${faqSections()}
 <section id="faqBasics" class="faqBasics">${basicAnswers()}</section>
 <section class="faqArea" id="faqKnowledge"><h2>Wissen zu 45 Nährstoffen und Themen</h2>
 <p>Wähle ein Thema. Die Antworten zu Nutzen, Mengen und Risiken erscheinen hier auf der Seite.</p>
 <div class="topicGroup">${knowledgeMenu(topic)}</div>

 </section>
 ${activeTopic?`<section class="faqArea" id="faqTopic">${faqSections()}${article}</section>`:''}
 <section class="faqArea" id="faqSupplements">${faqSections()}${knowledgeSupplementPage().replace('<h1>','<h2>').replace('</h1>','</h2>')}</section>
 <div class="shortcuts">${inlineLinks([['fragen','Zu den Fragen'],['wissen','Zum Themenverzeichnis'],['sitemap','Seitenübersicht']])}</div></article>`
}
const sourceIndex=()=>`<section class="directory"><h2>Elf Beispiele zum Ausprobieren</h2><div class="topicLinks">${inlineLinks(lessonLinks())}</div>
 <h2>Empfehlungen und Leitlinien</h2><div class="topicLinks">${inlineLinks([['vergleich','Internationaler Vergleich'],usRoute,['ddg','Typ-2-Diabetes · DDG'],['vitamin-d','Vitamin D und Risikogruppen'],folPregnancyRoute,iodinePregnancyRoute,['deutschland','Verzehr in Deutschland'],['evidenz','Evidenz · Wie viele Fragen lassen sich beantworten?']])}<button type="button" class="none" data-method="all">Marker und Datenqualität</button></div></section>`
function sitemap(){
 const branch=(title,links)=>`<section class="mapBranch"><h2>${title}</h2><div class="mapLinks">${inlineLinks(links)}</div></section>`
 return `<div class="wrap atlasMap"><h1>Seitenübersicht</h1>
 <p>Von der Eingabe bis zur Originalquelle. Alle Links öffnen den jeweiligen Inhalt direkt.</p>
 <div class="mapRoot">${jump('start','Nährstoffatlas · Startseite')}</div>
 <div class="mapBranches">
 ${branch('Erfassen und auswerten',[['erfassen','Ernährung erfassen'],['naehrwerte','Nährwerte aus einer App eingeben'],['deutschland','Deutschland im Vergleich'],['analyse','Nährstoffanalyse'],['protein','Proteingrundlagen im Atlas'],['qualitaet','Proteinqualität'],['calcium','Calcium im Glas']])}
 ${branch('Lehrbeispiele',lessonLinks())}
 ${branch('Fragen &amp; Antworten',[['fragen','Häufige Fragen'],['protein-aminosaeuren','Protein und Aminosäuren'],['wissen','Wissen zu 45 Themen'],['wissen-praeparate','Präparate und Wechselwirkungen'],['wissen-b6','B6 zusammenzählen'],['wissen-magnesium','Magnesium ausprobieren']])}
 ${branch('Quellen und Projekt',[['quellen','Quellen und Rechenwege'],['evidenz','Wie viele Fragen lassen sich beantworten?'],['vergleich','Internationaler Vergleich'],usRoute,['ddg','DDG · 35 Themen'],['vitamin-d','Vitamin D und Risikogruppen'],folPregnancyRoute,iodinePregnancyRoute,['app','App installieren und offline nutzen'],['info','Über den Atlas und Datenschutz']])}
 </div>
 <section class="directory"><h2>Alle 45 Wissensthemen</h2><div class="topicGroup">${knowledgeMenu()}</div></section>
 <section class="directory"><h2>Alle 40 Vergleiche der Referenzwerte</h2><div class="topicGroup">${referenceMenu()}</div></section>
 <section class="directory"><h2>Alle Analysezeilen</h2><div class="topicGroup">${sections.map(([title,ids])=>`<div><h3>${title}</h3><div class="topicLinks">${inlineLinks(ids.map(i=>['analyse-'+i,name(i)]))}</div></div>`).join('')}</div></section></div>`
}
function jumpWithin(id){
 const el=$(id)
 if(!el)return
 el.setAttribute('tabindex','-1')
 el.focus({preventScroll:true})
 const header=document.querySelector('header')
 const top=(getComputedStyle(header).position==='sticky'?header.getBoundingClientRect().height:0)+12
 window.scrollBy(0,el.getBoundingClientRect().top-top)
}
// Beiträge pro Lebensmittel öffnet ausschließlich die einzelne Auswahl.
const bulkDetails='.overview details:not([id^="parts"]):not(#panel[hidden] details)'
function canExpand(){
 return !!document.querySelector(bulkDetails+':not([open]), #bars [data-more][aria-expanded="false"]')
}
function toggleAnalysis(){
 const expand=canExpand()
 allSources=expand
 moreRows.clear()
 if(expand)hiddenSources.clear()
 redraw()
 document.querySelectorAll(expand?bulkDetails:'.overview details:not(#panel[hidden] details)').forEach(el=>el.open=expand)
 remember()
 updateBulkLabel()
 $('allRows').focus({preventScroll:true})
}
function updateBulkLabel(){
 const b=$('allRows')
 if(!b)return
 const closed=canExpand()
 b.textContent=closed?'Alles ausklappen':'Alles einklappen'
 b.setAttribute('aria-expanded',String(!closed))
}

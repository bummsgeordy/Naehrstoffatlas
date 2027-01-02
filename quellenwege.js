// Gleiche Einträge für die Startseite der Quellen und die globale Suche.
const comparisonReadings=[['Fettsäuren · Lebensmittelmatrix',foodMatrixSources],['Materia · Grenzen von Umweltvergleichen',systemSources]]
const sourcePaths=[
 ['herleitung','Wie entsteht mein Ziel?','need','Bezugsgruppe und Rechenweg'],
 ['vergleich','Warum unterscheiden sich die Werte?','swap','Internationale Empfehlungen vergleichen'],
 ['zeitvergleich','Was hat sich geändert?','clock','Frühere und heutige Werte vergleichen'],
 ['evidenz','Wie sicher ist das Wissen?','bars','Studien, offene Fragen und Grenzen']
]
const sourceFolders=[
 ['beispiele','Beispiele zum Ausprobieren','book'],
 ['leitlinien','Leitlinien und Referenzwerte','directory'],
 ['belege','Originalquellen durchsuchen','source'],
 ['technik','Daten und Technik · Materia und Mako','copy']
]
function sourceHome(){
 return `<h1>Quellen und Rechenwege</h1>
 <div class="categoryGrid sourcePaths">${sourcePaths.map(([id,label,ico,hint])=>jump(id,icon(ico)+'<span><b>'+label+'</b><small>'+hint+'</small></span>'+icon('go'),'topicCard')).join('')}</div>
 <h2>Welcher Nährstoff interessiert dich?</h2>
 ${searchBox('sourceFind','Zum Beispiel Eisen oder Vitamin B12')}
 <div class="atlasLinks">${inlineLinks([['belege-protein','Eiweiß'],['belege-iron','Eisen'],['belege-b12','Vitamin B12']])}</div>
 <div class="sourceFolders">${sourceFolders.map(([id,label,ico])=>jump(id,icon(ico)+label+icon('go'))).join('')}</div>`
}
// Doppelte URLs erscheinen einmal. Alle zugeordneten Themen und Titel bleiben suchbar.
function sourceLibrary(){
 const items=new Map()
 function add(label,url,words=''){
  if(!label||!/^https:\/\//.test(url))return
  const item=items.get(url)||{label,url,terms:new Set()}
  item.terms.add(searchNorm(label+' '+words))
  items.set(url,item)
 }
 for(const {label,url} of Object.values(knowledgeSources))add(label,url)
 for(const {id,answer} of evidenceRows)for(const ref of answer.refs){
  const entry=knowledgeSources[ref]
  add(entry.label,entry.url,topicWords(id))
 }
 for(const [label,url] of Object.values(src))add(label,url)
 for(const [topic,group] of [...questionSources,...comparisonReadings])for(const [label,url] of Object.values(group))add(label,url,topic)
 for(const {title,url,id,at} of timeLibrary())add(title,url,'Zeitvergleich '+(id?topicWords(id):'')+' '+at)
 return [...items.values()].sort((a,b)=>a.label.localeCompare(b.label,'de'))
}
let directoryTerms=[]
function sourceDirectory(kind){
 const examples=kind==='beispiele'
 const entries=examples?lessonLinks().map(([route,label])=>({route,label,terms:[searchNorm(label)]})):sourceLibrary()
 directoryTerms=entries.map(item=>[...item.terms].join(' '))
 return `<h1>${examples?'Beispiele zum Ausprobieren':'Originalquellen'}</h1>
 ${examples?'<p>'+renalLink()+'</p>':'<p>Hier findest du Studien, Leitlinien und Datensätze. Die Einordnung zu einer konkreten Frage findest du unter '+jump('evidenz','Evidenz')+'.</p>'}
 <div class="directorySearch"><label for="directoryQuery">${examples?'Beispiel suchen':'Nach Thema, Titel oder Herausgeber suchen'}</label>
 <div><input id="directoryQuery" type="search" autocomplete="off" placeholder="z. B. Vitamin D"><button class="none" id="clearDirectory" type="button">Alle zeigen</button></div></div>
 <p class="small" role="status" id="directoryCount">${entries.length} Einträge</p>
 <ul class="sourceList ${examples?'examples':''}">${entries.map(item=>`<li>${examples?jump(item.route,item.label):link(item.url,item.label)+sourceReportButton(item.url,item.label)}</li>`).join('')}</ul>`
}
function filterDirectory(){
 const query=searchNorm($('directoryQuery').value)
 let found=0
 const entries=document.querySelectorAll('.sourceList li')
 for(const [i,item] of entries.entries()){
  item.hidden=!!query&&!searchMatch(query,directoryTerms[i])
  if(!item.hidden)found++
 }
 $('directoryCount').textContent=found?found+' von '+entries.length+' Einträgen':'Keine Treffer. Versuche einen kürzeren Suchbegriff.'
}
function sources(selection=null,route='quellen'){
 if(timePages().includes(route))return timePage(route)
 const key=['materia','mako'].includes(route)?'technik':route==='iom'?'leitlinien':selection?'evidenz':route
 const page={
  herleitung:sourceMethod,
  beispiele:()=>sourceDirectory('beispiele'),
  belege:()=>sourceDirectory('belege'),
  technik:()=>'<h1>Daten und Technik</h1>'+materiaProfile(),
  leitlinien:()=>`<h1>Leitlinien und Referenzwerte</h1>${sourceIndex()}
    <section class="directory"><h2>Referenzwerte nach Nährstoff</h2><div class="topicGroup">${referenceMenu()}</div></section>${iomProfile()}`,
  evidenz:()=>`<section id="sourceEvidence"><h1>${selection?'Einordnungen und Belege':'Wie sicher ist das Wissen?'}</h1>${selection?evidenceList(selection):knowledgeIndex()}</section>`
 }
 const sub=Object.hasOwn(page,key)
 return `<div class="read article sources">${sub?jump('quellen','← Quellen und Rechenwege','sourceBack')+page[key]():sourceHome()}</div>`
}
function sourceMethod(){
 return `<h1>Wie entsteht mein Ziel?</h1>
 <ol class="methodSteps"><li><b>Deine Angaben</b> bestimmen, welche Vergleichsgruppe zu dir passt, etwa nach Alter und Lebensphase.</li>
 <li><b>Dein Essen</b> rechne ich von 100 Gramm auf deine Portion um. Enthält ein Lebensmittel 8 Gramm Eiweiß pro 100 Gramm, liefern 150 Gramm rund 12 Gramm.</li>
 <li><b>Deine Analyse</b> zeigt die Summe neben dem passenden Ziel. Wähle in der ${jump('analyse','Analyse')} die Fachansicht und öffne einen Referenzwert für Rechenweg und Fundstelle.</li></ol>
 <p class="atlasLinks">${jump('beispiele','Rechenbeispiele')}${jump('leitlinien','Empfehlungen und Leitlinien')}${jump('belege','Originalquellen')}</p>
 <section class="gap"><h2>Welche Empfehlung passt?</h2><p>${jump('vergleich','40 Einträge aus sechs Referenzwerken vergleichen '+icon('go'),'btn')}</p><p>Für gesunde Erwachsene orientiere ich mich an DGE/ÖGE. Die Fachansicht zeigt auch die Werte der EFSA, wenn sie zu deiner Gruppe passen. Weitere Empfehlungen kannst du dort direkt in der Zeile öffnen. Im getrennten Proteinbeispiel zeige ich ab 65 Jahren zusätzlich die geriatrische Empfehlung der ESPEN. WHO und US-Referenzwerte ergänzen einzelne Fragen.</p><p>Bei Typ-2-Diabetes vergleiche ich DNSG/EASD, ADA und die Deutsche Diabetes Gesellschaft (DDG). Einzelne Studien dienen der Einordnung. Wenn Angaben zur Anwendbarkeit fehlen, bleibt der Marker offen. Die Beurteilung einer einzelnen Aussage lässt sich nicht auf alle Aussagen einer Fachgesellschaft übertragen.</p></section>
<section><h2>Wie typisch sind die Beispielpläne?</h2><p>Die drei Menüs sind selbst zusammengestellt. Die Mengen stammen aus keinem deutschen Verzehrsdurchschnitt. Der BLS beschreibt die Zusammensetzung der Lebensmittel. Wie viel Menschen davon essen, untersuchen Verzehrsstudien.</p><p>Die ${cite('nvs')} erfasste den Verzehr 2005 bis 2007. Die kleine Berliner ${cite('rbvd')} verglich vegane Ernährung und Mischkost. ${cite('coplant')} untersucht mehrere Ernährungsformen. Die ${jump('deutschland','22 historischen Vergleichswerte')} stammen aus den Tabellen der NVS II. Aus ihnen leite ich keine Tagespläne ab.</p><p>${cite('vegan')} · ${cite('eisenInfo')}</p></section>
 <section><h2>Wie berechne ich die Nährwerte?</h2><p>${jump('materia','Materia und der Bundeslebensmittelschlüssel')} bilden die Grundlage. Im Atlas kannst du 7.140 Einträge mit je 138 Komponenten durchsuchen. Unter „Daten“ steht die Herkunft je Komponente. Die kurze Vorauswahl übernimmt gekürzte Namen aus Foodie und ergänzt Speisesalz. Die Portionsgewichte sind veränderbare Beispiele.</p><p>${cite('bls')} · ${cite('foodie')}</p><p>Je Lebensmittel rechne ich Menge in Gramm × Gehalt je 100 g ÷ 100. Für das Wochenmittel zähle ich nur Tage mit Einträgen. Du kannst es auf vollständig erfasste Tage begrenzen. Fehlende Werte bleiben offen. Bei 43 Lebensmitteln liegt für Natrium keine Zahl vor. Materia lässt dort auch den daraus berechneten Salzbeitrag offen. Für die Energieanteile zählen 4 kcal je Gramm verfügbare Kohlenhydrate und 9 kcal je Gramm Fett, bezogen auf die summierte Energie.</p><p>Trocken- und Rohgewichte gelten wie angegeben. Zusätzliche Garverluste und die individuelle Aufnahme im Darm kann ich damit nicht berechnen.</p></section>`
}

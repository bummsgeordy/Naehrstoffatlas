// Übersicht und einzelne Leseseiten haben feste Adressen. Nur redaktionelle Begriffe kommen in den Link.
const faqExtras=[...sweetChapters,...meatChapters,...commonSupplements,...packChapters]
const guideFor=route=>guideCards.find(entry=>entry[0]===route)
const sideFor=slug=>slug.startsWith('suessstoffe-')?'faq-suessstoffe':slug.startsWith('fleischersatz-')?'faq-fleischersatz':'wissen-praeparate'
const faqRow=(route,title,note='',ico='',cls='')=>jump(route,`${ico?icon(ico):''}<span><b>${title}</b>${note?`<small>${note}</small>`:''}</span>${icon('go')}`,'faqRow '+cls)
const faqNavigation=(name,body,cls='')=>`<div role="navigation" aria-label="${name}" class="faqList ${cls}">${body}</div>`
const faqGuides=(slugs,name,cls='')=>faqNavigation(name,slugs.map(slug=>{
 const [route,title,ico,description]=guideFor(slug)
 return faqRow(route,title,description,ico)
}).join(''),cls)
function faqChapters(name,list,cls=''){
 return faqNavigation(name,list.map(([url,label,hint])=>faqRow(url,label,hint)).join(''),cls)
}
const faqSearchBox=(id,label)=>`<div role="search" aria-label="${label}" class="faqSearch">
 <label class="findInput">${icon('search')}<input type="search" id="${id}" aria-label="${label}" autocomplete="off" placeholder="${label}"></label>
 <div class="faqSearchHead"><span id="${id}Count" class="faqCount" role="status" aria-atomic="true"></span><button class="none" type="button" data-faq-clear="${id}" hidden>Suche löschen</button></div>
 ${id==='faqFind'?'<div class="findResults" id="faqFindHits"></div>':''}</div>`
function filterNutrients(input){
 const q=faqNorm(input.value)
 const root=input.closest('#faqKnowledge')
 const rows=[...root.querySelectorAll('.faqAlphabet a')]
 let n=0
 for(const a of rows){
  const key=a.hash.slice(8)
  const match=searchMatch(q,faqNorm(a.textContent+' '+(topicAliases[key]||'')))
  a.hidden=!match
  if(match)n++
 }
 for(const s of root.querySelectorAll('.faqAlphabet section'))s.hidden=!s.querySelector('a:not([hidden])')
 root.querySelector('.faqAlphabet').hidden=!n
 root.querySelector('[data-faq-clear]').hidden=!input.value
 $('nutrientFilterCount').textContent=!q?'':n?n+' von '+rows.length+' Themen':'Kein Treffer. Versuche ein kürzeres Wort.'
}
function faqStart(){
 const direct=[
  ['faq-kreatin','Was bringt Kreatin beim Krafttraining?'],
  ['fleischersatz-verarbeitung','Ist hochverarbeitet immer ungesund?'],
  ['faq-schwangerschaft','Was ändert sich in Schwangerschaft und Stillzeit?'],
  ['faq-hundert','Bedeutet weniger als 100 % einen Mangel?'],
  ['faq-labor','Was verrät ein Bluttest über meine Versorgung?'],
  ['faq-samenoele','Wie gesund sind Samenöle?']
 ]
 return `<div class="faqStart">
 ${faqSearchBox('faqFind','Frage oder Stichwort eingeben')}
 ${faqGuides(['wissen-praeparate','faq-suessstoffe','faq-fleischersatz'],'Im Fokus','faqFeatures')}
 <div class="faqColumns">
 <section><h2>Weitere Themen</h2>${faqGuides(['faq-essen','faq-protein','faq-situationen','praeparate-wechselwirkungen','faq-analyse','wissen'],'Weitere Themen','faqDirectory')}</section>
 <section><h2>Direkt zur Frage</h2>${faqChapters('Direkt zur Frage',direct)}
 ${jump('haeufige-fragen','Alle Fragen nach Thema '+icon('go'),'faqMore')}</section>
 </div>
 <div class="faqFoot">${faqRow('frage-stellen','Fehlt eine Frage oder hast du einen Fehler gefunden?','Hier kannst du mir schreiben.','edit')}</div></div>`
}
const faqHome=()=>`<article class="read article kPage faqPage faqHome"><h1>Fragen &amp; Antworten</h1>${faqStart()}</article>`

// Auch auf der Übersicht ist sichtbar, was sich hinter der Frage verbirgt.
const faqHints={
 faqDaily:'Getränke, Gemüse und Hülsenfrüchte im Tages- und Wochenverlauf.',
 faqDensity:'Kartoffeln, Pommes und Linsen bei gleicher Energie vergleichen.',
 faqOils:'Welche Öle sich für die Pfanne eignen und was beim Austausch zählt.',
 faqMeat:'Sieh, was sich bei Aufschnitt und Steak ändert und worauf es für dich ankommt.',
 faqSweet:'Limo, Zero und Wasser vergleichen und Zutaten einordnen.',
 faqDigestion:'Was Magen, Dünndarm und Bauchspeicheldrüse leisten.',
 faqGut:'Wie sich Bakterien und ihr Futter unterscheiden.',
 faqB12:'Bei veganer Ernährung ist ein zuverlässiges Präparat wichtig.',
 faqCalcium:'Der Calciumgehalt hängt auch von der Anreicherung ab.',
 faqMagnesium:'Natürliches Magnesium in Lebensmitteln zählt hier nicht mit.',
 faqHundred:'Eine niedrige Zufuhr an einem Tag belegt keinen Mangel.',
 faqZiele:'Warum Empfehlungen voneinander abweichen und wann sie sich widersprechen.',
 faqLuecken:'Was ich bei fehlenden Mengen und unvollständigen Tagen mitzähle.',
 faqWeight:'Auch bei höherem Gewicht kann ungewollter Gewichtsverlust ein Warnzeichen sein.',
 faqStomach:'Mahlzeiten, Nachsorge und Warnzeichen nach einer Magenverkleinerung.',
 faqAllergy:'Wann die Immunabwehr reagiert und was vor einem Verzicht wichtig ist.',
 faqPregnancy:'Welche Mengen aus dem Essen und welche aus Präparaten stammen.',
 faqLabor:'Was sich bei Eisen, Vitamin B12 und Vitamin D abschätzen lässt.'
}
function faqDirectory(root,group){
 const all=group==='haeufige-fragen'
 const list=key=>faqChapters(guideFor(key)[1],categories[key].filter(id=>!all||!['faqSweet','faqMeat'].includes(id)).map(id=>[questionTargets[id],root.querySelector('#'+id+'>h3').textContent,faqHints[id]]))
 if(!all)return list(group)
 const block=(title,body)=>`<section><h2>${title}</h2>${body}</section>`
 return [
  block('Nahrungsergänzungsmittel',faqChapters('Nahrungsergänzungsmittel',[['wissen-praeparate','Was bringt mir eine Ergänzung?'],['faq-kreatin','Wann hilft Kreatin beim Training?'],...commonSupplements,...packChapters.map(([url,label])=>[url,label])])),
  block('Süßstoffe',faqChapters('Süßstoffe',[['faq-suessstoffe','Was bringt der Wechsel von Limo zu Zero?'],...sweetChapters.map(([url,label])=>[url,label])])),
  block('Fleischersatz',faqChapters('Fleischersatz',[['faq-fleischersatz','Ist Fleischersatz gesünder als Fleisch?'],...meatChapters.map(([url,label])=>[url,label])])),
  block('Eiweiß & Aminosäuren',faqChapters('Eiweiß und Aminosäuren',proteinQuestions)),
  ...Object.keys(categories).map(key=>block(guideFor(key)[1],list(key)))
 ].join('')
}
const proteinQuestions=[
 ['protein','Wie viel Eiweiß brauche ich?','Bedarf nach Alter, Gewicht, Sport und Erkrankungen.'],
 ['faq-qualitaet','Was bedeutet Eiweißqualität?','Wie sich unterschiedliche Quellen ergänzen.'],
 ['protein-aminosaeuren','Welche Aminosäuren stecken in Eiweiß?','Neun Bausteine in der interaktiven Grafik vergleichen.'],
 ['faq-bcaa','Erhöhen bestimmte Aminosäuren das Diabetesrisiko?','Leucin, Isoleucin und Valin im Blut, in Lebensmitteln und als Pulver.']
]
function prepReading(t){
 if(t.id==='bproof')return `<p>Untersucht wurden Folsäure und Vitamin B12 zusammen. Ob Vitamin B12 allein das Risiko beeinflusst, bleibt offen. Eine notwendige Ergänzung bleibt wichtig.</p>
 ${knowledgeReading(t.refs,'Fachbeleg zur Kombination aus Folsäure und Vitamin B12',{study:t.id})}
 <div class="detailLinks">${knowledgeLink('b12','Vitamin B12')}${knowledgeLink('folate','Folat und Folsäure')}</div>`
 const intro=t.note?`<p>${t.note}</p>${t.id==='biotin-labor'?biotinNote(true):''}`:`<p><b>${t.hint}</b> ${t.scope}</p><h2>Was wurde untersucht?</h2>
 <p>${t.design}</p><h2>Was kam heraus?</h2><p>${t.result}</p>
 <p class="small">Die Mengen stammen aus der jeweiligen Untersuchung.${/\b(?:HR|KI)\b/.test(t.result)?' HR bezeichnet das Verhältnis der Ereignisraten über die Zeit, KI das Konfidenzintervall.':''}</p>`
 return intro+knowledgeReading(t.refs,'Quellen')+`<div class="detailLinks">${t.ids.map(id=>knowledgeLink(id,knowledgeTopics[id].title+' im Überblick')).join('')}</div>`
}
function faqBackbar(group){
 const parent=guideFor(group)||faqExtras.find(part=>part[0]===group)
 return `<div class="faqPath" role="navigation" aria-label="Zurück zur Übersicht">${jump('fragen','Fragen & Antworten')}${parent?`<span aria-hidden="true">›</span>${jump(group,parent[1])}`:''}</div>`
}
function faqNext(hash,group){
 const links=group?[group]:[]
 const more=group?[]:['haeufige-fragen']
 return `<div class="faqBottom">${[...new Set([...links,...more,'fragen'])].filter(k=>k!==hash).map(k=>jump(k,k==='fragen'?'Fragen & Antworten':guideFor(k)?.[1]||faqExtras.find(r=>r[0]===k)?.[1])).join('')}</div>`
}

// Unterseiten erhalten einen eigenen Seitentitel. Die Hauptantwort bleibt immer geöffnet.
function openFaqPart(route){
 if(route==='fragen')return faqHome()
 const extra=faqExtras.find(part=>part[0]===route)
 const prepIndex=route.startsWith('praeparat-')?Number(route.slice(10)):-1
 const item=supplementTopics[prepIndex]
 if(!extra&&!item)return ''
 const id=extra?'faqExtra':'preparation'+prepIndex
 const body=extra?extra[4]():prepReading(item)
 return `<article class="read article kPage faqPage"><section id="${id}" class="faqPart"><h1>${extra?extra[1]:item.title}</h1>${body}</section></article>`
}
function faqTitle(block,custom){
 const original=block.querySelector(':scope > h1, :scope > h2, :scope > h3, :scope > .kPage > h2, :scope > .faqInline > h2, :scope > .faqInline > section:first-child > h2')
 if(!original&&!custom)throw new Error('Überschrift fehlt für '+block.id)
 const h=document.createElement('h1')
 h.textContent=custom||original.textContent
 if(original)original.replaceWith(h)
 else block.prepend(h)
 return h
}
function topicRail(hash,group){
 const sweet=group==='faq-suessstoffe',pack=group==='wissen-praeparate'
 const section=group==='praeparate-wechselwirkungen'?knowledgePrecautions:group==='praeparate-studien'?knowledgeStudies:null
 const options=section?section.map(t=>['praeparat-'+supplementTopics.indexOf(t),t.title]):group==='faq-fleischersatz'?relatedMeatChapters(hash):sweet?sweetChapters:pack?[...commonSupplements,['faq-kreatin','Kreatin'],...packChapters]:group==='faq-protein'?proteinQuestions:
   group&&categories[group]?categories[group].map(id=>[questionTargets[id],faqOrigins[id]?.[1]||({faqHundred:'Zufuhr unter 100 %',faqLabor:'Bluttests'})[id]]):[]
 const links=options.filter(([key])=>key!==hash&&key!==group).map(([key,title])=>faqRow(key,title)).join('')
 return links?`<aside class="faqRail"><h2>Zum selben Thema</h2>${faqNavigation('Zum selben Thema',links)}</aside>`:''
}
function arrangeFAQ(hash,target){
 const root=document.querySelector('.faqPage')
 if(!root||root.classList.contains('faqHome'))return
 const extra=faqExtras.find(part=>part[0]===hash)
 const item=hash.startsWith('praeparat-')?supplementTopics[Number(hash.slice(10))]:null
 const parent=Object.keys(categories).find(key=>categories[key].includes(target))
 let group='',block=$(target),wide=false
 if(extra){
  group=sideFor(hash)
  wide=['praeparate-mengen','suessstoffe-liste'].includes(hash)
 }else if(item){
  group=item.note?'praeparate-wechselwirkungen':'praeparate-studien'
 }else if(Object.hasOwn(categories,hash)||hash==='haeufige-fragen'){
  block=$('faqBasics')
  block.innerHTML=`<h1>${guideFor(hash)[1]}</h1>${faqDirectory(root,hash)}`
  if(hash==='haeufige-fragen')block.classList.add('faqAll')
  wide=true
 }else if(target==='faqKnowledge'){
  wide=true
 }else if(target==='faqTopic'){
  const id=hash.slice(7)
  group='wissen'
  block.querySelector('.faqTrail')?.remove()
  block.querySelector('.shortcuts')?.remove()
  const safety=block.querySelector('.kSafety')
  if(safety)safety.id='safetyTopic'
  const science=block.querySelector('.kQuestionsTitle')
  if(science)science.id='scienceTopic'
  if(knowledgeTopics[id])block.insertAdjacentHTML('beforeend',jump('thema-'+id,'Alle Wege zu '+knowledgeTopics[id].title+' →'))
 }else if(target==='faqSupplements'){
  wide=true
 }else if(target==='faqProtein'){
  const first=block.querySelector('.proseBlock')
  block.querySelector('#faqQuality')?.remove()
  if(first){
   first.querySelector('h3').outerHTML=`<h2>${first.querySelector('h3').textContent}</h2>`
   first.querySelector('a[href="#protein"]')?.remove()
  }
  block.insertAdjacentHTML('beforeend',faqChapters('Eiweiß und Aminosäuren',proteinQuestions))
 }else if(['protein','qualitaet'].includes(active)){
  group='faq-protein'
  block=$('faqProteinDetail')
  block.querySelector('.faqTrail')?.remove()
  wide=true
 }else if(target==='proteinBausteine'){
  block.querySelector('#faqBcaa')?.replaceWith(faqInlineLink('faq-bcaa','Erhöhen bestimmte Aminosäuren das Diabetesrisiko?'))
  group='faq-protein'
  wide=true
 }else if(['faqQuality','faqBcaa'].includes(target))group='faq-protein'
 else if(target==='faqCreatine')group='wissen-praeparate'
 else if(['faqSweet','faqMeat'].includes(target)){wide=true}
 else if(parent)group=parent
 if(!block)return
 faqTitle(block,target==='faqSweet'?'Süßstoffe':target==='faqMeat'?'Fleischersatz':'')
 block.classList.add('faqBody')
 if(['faq-suessstoffe','faq-fleischersatz','wissen-praeparate'].includes(hash))block.classList.add('faqFeaturePage')
 // Einfache Frageebene nach der Seitenüberschrift, danach ggf. Unterpunkte.
 for(const el of block.querySelectorAll(':scope>h3, :scope>h4, :scope>.tryPair>.kTry>h3, :scope>aside>h4, :scope>.aaChart>h3')){
  const heading=document.createElement('h2')
  heading.className=el.className
  if(el.id)heading.id=el.id
  heading.innerHTML=el.innerHTML
  el.replaceWith(heading)
 }
 const aside=!wide?topicRail(hash,group):''
 root.dataset.origin=hash
 root.classList.toggle('faqWide',wide||!!aside)
 root.replaceChildren()
 root.innerHTML=faqBackbar(group)+'<div class="faqLayout">'+aside+'</div>'+faqNext(hash,group)
 root.querySelector('.faqLayout').prepend(block)
 enhanceFaqReadings(root)
}
function faqInlineLink(url,title){
 const a=document.createElement('a')
 a.className='faqMore';a.href='#'+url;a.textContent=title
 return a
}
function syncFaqReadings(root){
 const boxes=[...root.querySelectorAll('.faqBody details')]
 const button=root.querySelector('.faqToggle')
 if(!button)return
 boxes.forEach((box,i)=>{if(!box.id||box.id.startsWith('faqQuelle'))box.id='faqQuelle'+i})
 const all=boxes.every(box=>box.open)
 button.textContent=all?'Alle Fachdetails schließen':'Alle Fachdetails öffnen'
 button.setAttribute('aria-expanded',String(all))
 button.setAttribute('aria-controls',boxes.map(el=>el.id).join(' '))
}
function enhanceFaqReadings(root){
 if(root.querySelectorAll('.faqBody details').length<2)return
 const btn=document.createElement('button')
 btn.type='button';btn.className='faqToggle'
 btn.onclick=()=>{
  const boxes=[...root.querySelectorAll('.faqBody details')]
  const open=boxes.some(box=>!box.open)
  for(const box of boxes)box.open=open
  syncFaqReadings(root)
 }
 root.addEventListener('toggle',()=>syncFaqReadings(root),true)
 root.querySelector('.faqPath').append(btn)
 syncFaqReadings(root)
}

function faqIntro(hash){
 if(hash==='fragen')return 'Wähle ein Thema oder suche direkt nach deiner Frage.'
 if(hash==='faq-suessstoffe')return 'Vergleiche Getränke und prüfe, welche Süßungsmittel du auf der Packung findest.'
 if(hash==='wissen-praeparate')return 'Hier erfährst du, wann Ergänzungen helfen und welche Mengen zusammenzählen.'
 if(hash.startsWith('suessstoffe-'))return 'Süßstoffe · Was die Studien für deinen Alltag bedeuten.'
 if(hash.startsWith('praeparat-')||hash.startsWith('praeparate-'))return 'Nahrungsergänzungsmittel · So ordnest du Angaben und Risiken ein.'
 if(hash==='faq-kreatin')return 'Krafttraining, Kreatinmenge und Vorsicht bei bestimmten Erkrankungen.'
 if(hash==='faq-fleischersatz')return 'Hier vergleichst du Produkte, die Fleisch oder Wurst direkt ersetzen sollen.'
 if(hash.startsWith('fleischersatz-'))return 'Fleischersatz · Was beim Tausch für dich wichtig ist.'
 if(hash==='frage-stellen')return 'Hier erreichst du mich mit Fragen, Hinweisen und Korrekturen.'
 if(hash==='wissen')return 'Vom einzelnen Nährstoff zu Mengen, Wirkungen und Risiken.'
 if(hash.startsWith('belege-')||hash.startsWith('risiken-')||hash.startsWith('wissen-'))return 'Hier findest du Bewertungen, Risiken und die zugehörigen Quellen.'
 if(['protein','protein-sport','protein-operation','protein-inkretine'].includes(hash))return 'Hier erfährst du, wann der Eiweißbedarf von der üblichen Empfehlung abweicht.'
 if(['qualitaet','faq-qualitaet'].includes(hash))return 'Wie sich Eiweißquellen in einer Mahlzeit ergänzen.'
 if(['protein-aminosaeuren','wissen-aminosaeuren'].includes(hash))return 'Wähle eine Aminosäure in der Grafik, um die Mengen zu vergleichen.'
 if(hash==='faq-bcaa')return 'Warum ein hoher Wert im Blut wenig über deine Eiweißquellen aussagt.'
 if(hash==='faq-labor')return 'Was Bluttests zeigen können und wo ihre Grenzen liegen.'
 if(hash==='faq-hundert')return faqHints.faqHundred
 const entry=Object.keys(faqOrigins).find(k=>faqOrigins[k][0]===hash)
 return guideFor(hash)?.[3]||faqHints[entry]||''
}
// Fachwörter stärker gewichten als Fragewörter, auch bei Treffern in langen Texten.
// Kein Tausch von Stoffen, Mengen oder Erkrankungen. Die Suche liefert Artikel, keine persönliche Antwort.
function faqKeywords(q){
 const filler=/^(?:ich|mir|mich|mein|meine|meinen|das|der|die|dem|den|mit|bei|in|am|auf|fur|auch|zu|als|oder|und|ein|eine|einer|einem|einen|ist|es|sind|warum|welche|welcher|welchen|welches|wie|was|wann|wo|wofur|wozu|gut|wer|viel|viele|oft|kann|konnen|darf|durfen|soll|sollte|man|brauche|verwenden|nehmen|einnehmen|trinken|essen|gibt|tun|macht|bedeutet)$/
 return q.split(' ').filter(token=>!filler.test(token)).join(' ')
}
function faqMatches(query){
 // Die globale Suche verweist beim Nährstoff auf die Seitenübersicht, hier direkt zum Lesetext.
 const pool=buildIndex().filter(r=>r.faq)
 const matches=q=>q?pool.filter(r=>searchMatch(q,r.text)):[]
 const q=faqKeywords(query)||query
 let entries=matches(q)
 entries=entries.map(r=>r.url.startsWith('thema-')?{...r,url:'wissen-'+r.url.slice(6)}:r)
 const score=r=>r.name===query?45:r.name===q?35:r.name.startsWith(q)?27:searchMatch(q,r.name)?22:['Präparate','Süßstoffe','Fleischersatz'].includes(r.group)?10:r.group==='Frage'?8:r.group==='Nährstoff'?3:7
 const results=entries.sort((a,b)=>score(b)-score(a)).filter((r,i,rows)=>rows.findIndex(t=>t.url===r.url)===i)
 return {results,partial:q!==query&&results.some(row=>!searchMatch(query,row.text))}
}
function faqResults(input,out,q){
 const {results,partial}=q?faqMatches(q):{results:[]}
 const hasQuery=!!q
 const root=input.closest('.faqStart')
 if(root)for(const child of root.children)if(!child.contains(input))child.hidden=hasQuery
 const clear=root?.querySelector('[data-faq-clear]')
 if(clear)clear.hidden=!input.value
 $('faqFindCount').textContent=!q?'':results.length?results.length+(partial?' Stichworttreffer':' Treffer')+' · Enter öffnet den ersten':'Kein Treffer'
 if(!q){out.replaceChildren();return}
 out.innerHTML=results.length?results.map(r=>jump(r.url,'<span>'+safe(r.title)+'</span><small>'+r.group+'</small>','foundLink')).join(''):
  `<p>Versuche ein kürzeres Wort oder ${jump('frage-stellen','stell mir deine Frage')}.</p>`
}

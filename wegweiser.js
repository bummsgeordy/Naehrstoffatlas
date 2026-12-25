// Ein gemeinsames Themenverzeichnis. Mehrere Formen desselben Vitamins haben getrennte Analyseziele.
const mapKinds=[
 ['Zufuhr','Deine Analyse',()=>mainIds.length+' Zeilen aus deiner Erfassung oder dem gewählten Beispiel. Du siehst Mengen und passende Marker.'],
 ['Vergleich','Internationale Referenzwerte',()=>Object.keys(materiaIndex.rows).length+' Vergleiche aus sechs Referenzwerken. Das Beispiel mit 40 Jahren ist unabhängig von deiner Erfassung.'],
 ['Wissen','Fragen und Antworten',()=>Object.keys(knowledgeTopics).length+' Themen zu Nutzen, Risiken und Belegen. Hier liest du die fachlichen Erklärungen.']
]
function mapActions(id,topic){
 const actions=[
  mainIds.filter(i=>(i===3?'energy':atlasRows[i])===id).map(i=>['analyse-'+i,name(i)]),
  Object.entries(materiaIndex.rows).filter(([key])=>knowledgeId(key)===id).map(([key,row])=>['vergleich-'+key,row.label]),
  [['wissen-'+id,topic.title]]
 ]
 return actions.map((links,n)=>`<div class="mapChoice goal${n}">${links.map(([ref,title])=>{
  const label=mapKinds[n][0],detail=links.length>1?' · '+title.replace(/^Vitamin A · |^Natrium · /,''):''
  return `<a href="#${ref}" aria-label="${label}${detail} – ${mapKinds[n][1]} für ${title}">${label}${detail} <span aria-hidden="true">→</span></a>`
 }).join('')}</div>`).join('')
}
function topicMap(){
 return `<section class="directory mapDirectory" id="topicMap">
 <h2>Nährstoffverzeichnis</h2>
 <p>Tippe auf einen Namen für die Übersicht mit Lebensmitteln. Über die Links daneben kommst du direkt zum Ziel.</p>
 <label class="evSearch">Thema suchen<input id="mapSearch" type="search" placeholder="z. B. Kochsalz" autocomplete="off"></label>
 <div class="mapGuide">${mapKinds.map(([action,title,description],n)=>`<div class="goal${n}"><b>${action} · ${title}</b><p>${description()}</p></div>`).join('')}</div>
 <p class="small" id="mapFound" role="status"></p>
 ${knowledgeGroups.map((label,j)=>`<section class="mapGroup"><h3>${label}</h3>
 ${Object.entries(knowledgeTopics).filter(([,t])=>t.group===j).map(([id,t])=>`<div class="mapTopic" data-topic="${id}"><b>${jump("thema-"+id,t.title+" →")}</b>${mapActions(id,t)}</div>`).join('')}</section>`).join('')}</section>`
}
function filterMap(value){
 const query=value.trim().toLocaleLowerCase('de')
 let count=0
 for(const group of document.querySelectorAll('.mapGroup')){
  let hits=0
  for(const row of group.querySelectorAll('.mapTopic')){
   const names=Array.from(row.querySelectorAll('a[aria-label]'),a=>a.getAttribute('aria-label').split(' für ').pop())
   row.hidden=!searchMatch(searchNorm(query),topicWords(row.dataset.topic))&&!names.some(title=>title.toLocaleLowerCase('de').includes(query))
   if(!row.hidden)hits++
  }
  group.hidden=hits===0
  count+=hits
 }
 $('mapFound').textContent=!query?'':count===0?'Kein passendes Thema.':count===1?'1 Thema':count+' Themen'
}

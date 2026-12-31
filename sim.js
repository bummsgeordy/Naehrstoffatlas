
let stack=[]
function runOne(list,a){
 if(!a)return list
 const fresh=list.filter(([id])=>id!==a.from).map(x=>x.slice())
 if(a.g>0){
  let existing=fresh.find(([k])=>k===a.to)
  if(existing)existing[1]+=a.g
  else fresh.push([a.to,a.g])
 }
 return fresh
}
const pending=()=>stack.reduce(runOne,totals())
const altered=(action=sim)=>runOne(pending(),action)
const steps=()=>[...stack,...(sim?[sim]:[])]
function scenarios(all=pending()){
 const find=k=>all.find(([id])=>id===k)?.[1]||0,out=[]
 const oat=all.find(([id])=>b12Base(id)===38136)?.[0]
 if(oat)out.push({from:oat,to:38969,g:find(oat),title:'Haferdrink gegen angereicherten Sojadrink tauschen',n:10})
 if(find(90001))out.push({from:90001,to:90001,g:find(90001)/2,title:'Zugegebenes Speisesalz halbieren',n:28})
 if(find(37919))out.push({from:37919,to:38917,g:find(37919),title:'Reis durch Bulgur ersetzen',n:7})
 if(find(37914))out.push({from:37914,to:37914,g:find(37914)+20,title:'20 g mehr Haferflocken',n:7})
 out.push({from:0,to:41008,g:100,title:'100 g gekochte Linsen ergänzen',n:4})
 return out.slice(0,3)
}
function describeOne(a,list){
 let {from,to,g}=a,old=list.find(([k])=>k===from)?.[1]
 return (from?portion(old)+' '+food[from][0]+' → ':'+ ')+(g?portion(g)+' '+food[to][0]:'entfällt')
}
function descriptions(){
 let list=totals()
 return steps().map(a=>{let t=describeOne(a,list);list=runOne(list,a);return t})
}
const description=()=>descriptions().join(' · ')

// Die Vorschau arbeitet in g/Tag. Erst beim Übernehmen auf die einzelnen Tage zurückverteilen.
// Bei einem Tausch bleiben Mahlzeit und Verteilung der ursprünglichen Portionen erhalten.
function draftPlan(actions=steps()){
 let list=dayList().map(d=>d.map(r=>r.slice()))
 const active=includedDays(),n=active.filter(Boolean).length
 if(!n)return null
 for(const {from,to,g} of actions){
  if(!food[to]||!Number.isFinite(g)||g<0||g>(isSalt(to)?100:5000)||!from&&!g)return null
  if(!from){
   list.forEach((d,j)=>active[j]&&d.push([to,g,3,null,true]))
   continue
  }
  const total=list.filter((_,j)=>active[j]).flat().reduce((n,[k,w])=>n+(k===from?w:0),0)
  if(!total)return null
  list=list.map((d,j)=>!active[j]?d:d.filter(([k,w])=>k!==from||w===0||g>0).map(row=>{
   if(row[0]!==from||!row[1])return row
   const next=Number((row[1]*(g*n/total)).toPrecision(14))
   if(to!==from)return [to,next,row[2],null,true]
   row[1]=next
   return row
  }))
 }
 return list.every((d,j)=>(!active[j]||hasFood(d)||suppOnly(j))&&d.every(([k,g])=>g<=(isSalt(k)?100:5000)))?list:null
}
function commitPlan(){
 if(manual||!steps().length)return false
 const plan=draftPlan()
 if(!plan)return false
 lastRemoval=null;const list=current(),old=entries().map(r=>r[0])
 plan.forEach((rows,i)=>list[i]=rows)
 for(const k of old)if(k<0&&!list.flat().some(([id])=>id===k))b12Remove(k)
 edited.add(customKey())
 sim=null;stack=[]
 return true
}
function stepsUI(){
 if(!sim)return ''
 return `<section class="draft"><strong>Vorläufig · ${steps().length} ${stack.length?'Änderungen':'Änderung'}</strong>
 <ol>${descriptions().map(x=>`<li>${x}</li>`).join('')}</ol>
 <button class="none" data-act="backstep">Letzte zurücknehmen</button>
 <div class="draftActions"><button class="btn main" data-act="commit">In Erfassung übernehmen</button><button class="none" data-act="undo">Alle verwerfen</button></div>
 <button class="none" data-act="nextFood">+ Weiteres Lebensmittel</button>
 <button class="none toBars" data-act="showChanges">Änderungen ansehen ↓</button></section>`
}
const originalList=()=>totals().map(([id,g])=>{
 const found=altered().find(([k])=>id===k)
 return `<div class="originalFood"><button type="button" class="none" data-original="${id}" ${!found?'disabled':''}>${food[id][0]}<small>${portion(g)}${!found?' · entfällt vorläufig':Math.abs(found[1]-g)>1e-8?' → '+portion(found[1]):''}</small></button>
 ${removeFoodButton(id,null,!found)}</div>`
}).join('')
function proposals(){
 if(special()||clinicalPairs.some(pair=>incompatible(pair,p)))return '<p class="hint note little">Nur Rechenbeispiele. Bei deinen Angaben gibt es hier keine persönlichen Vorschläge.</p>'
 const list=altered(),base=sum(list,1)
 return `<div class="ideas">${scenarios(list).map((a,i)=>`<button data-idea="${i}">${a.title}<small>${changeText(sum(runOne(list,a),1),base,a.n)} ${name(a.n)}</small></button>`).join('')}</div>`
}
function changeText(s,b,i){
 if(s.gaps[i].size||b.gaps[i].size)return 'Vergleich unvollständig'
 const x=s.t[i]-b.t[i]
 return Math.abs(x)<1e-8?'±0 '+unit(i):(x>0?'↑ ':'↓ ')+estimate(Math.abs(x),i)
}
function side(){
 const edit=sim&&sim.g>0,salt=edit&&isSalt(sim.to)
 return `<div class="spread"><h2>Was wäre, wenn …?</h2><button aria-label="Seitenbereich schließen" class="none" data-act="pane">${icon('close')}</button></div>
 <p class="small little">Kombiniere beliebig viele Lebensmittel. Erst „Übernehmen“ ändert deine Erfassung. Wenn du zur Erfassung wechselst, endet die Vorschau. ${week?(onlyComplete()?'Deine Änderungen gelten nur für die vollständig erfassten Tage.':'Deine Änderungen gelten für alle Tage mit Einträgen.')+' Mengen pro Tag.':'Alle Mengen gelten für diesen Tag.'}</p>
 <div id="trialBox">${trialBox()}</div><div id="proposals">${proposals()}</div>
 <label for="simSearch" class="label">+ Lebensmittel suchen</label>
 <input id="simSearch" type="search" autocomplete="off" placeholder="Name oder BLS-Code" aria-controls="simHits">
 <div id="simHits"></div><p class="small" role="status" id="response"></p>
 ${edit?`<div class="editDraft"><label class="amount" for="grams">${food[sim.to][0]} · g/Tag<input id="grams" type="number" step="any" min="0" max="${salt?100:5000}" value="${+sim.g.toFixed(5)}" inputmode="decimal" autocomplete="off"></label>
 <input type="range" min="${salt?0.1:1}" step="${salt?0.1:1}" max="${Math.max(salt?10:500,sim.g)}" id="portion" aria-label="Portion in Gramm" value="${sim.g}">
 ${sim.from?'<button class="none" data-act="swap">Anderes Lebensmittel einsetzen</button>':''}</div>`:''}
 <div id="stepList" aria-live="polite">${stepsUI()}</div>
 <details id="original" class="fold" open><summary>Angegebene Nahrungsmittel (${totals().length})</summary>
 <p class="small">Tippe zum Ändern auf den Namen. Der Papierkorb entfernt das Lebensmittel zunächst nur aus der Vorschau. ${week?'Die Erfassung zeigt danach die geänderten Tagesmengen.':''}</p>
 <div id="originalRows" class="small">${originalList()}</div></details>`
}
function simSearch(limit=8){
 const input=$('simSearch'),term=input.value.trim(),keys=term?catalog.search(term):[]
 const swapping=input.dataset.swap
 $('simHits').innerHTML=(swapping?`<p class="small">Ersatz für ${food[sim.from][0]} <button class="none" data-act="nextFood">Abbrechen</button></p>`:'')+
 (term?`<small role="status">${keys.length} Treffer</small>`+keys.slice(0,limit).map(id=>`<button class="hit" data-preview="${id}">${swapping?'↔':'+'} ${food[id][0]}<small>${food[id][1]} · ${portion(swapping?sim.g:isSalt(id)?1:sizeHint[id]?.[1]||100)}</small></button>`).join('')+(keys.length>limit?`<button class="none" data-next-hits="${limit+12}">Weitere Treffer</button>`:''):'')
}
function resetPreview(message='',focus=false){
 const open=$('original')?.open
 redraw(true)
 if(open===false)$('original').open=false
 $('response').textContent=message
 const target=!panelOpen?$('paneButton'):focus&&$('grams')||$('stepList').querySelector('button')||$('simSearch')
 target.focus({preventScroll:true})
 if(focus&&$('grams'))target.select()
 if(target.getBoundingClientRect().top<100||target.getBoundingClientRect().bottom>innerHeight-60||$('panel').scrollHeight>$('panel').clientHeight)target.scrollIntoView({block:'nearest'})
}
function tryAction(action,swap=false){
 if(!action||!validPreview())return
 const before=swap?stack:steps()
 if(!draftPlan([...before,action])){
  $('response').textContent='Bitte prüfe die Menge. Das letzte Lebensmittel eines Tages kannst du unter „Ernährung erfassen“ entfernen.'
  $('response').scrollIntoView({block:'nearest'})
  return
 }
 stack=before;sim=action
 resetPreview('',action.g>0)
}
function validPreview(){
 if(!$('grams')||$('grams').getAttribute('aria-invalid')!=='true')return true
 $('grams').focus()
 return false
}
function adjust(id){
 const g=$('grams'),range=$('portion')
 if(id==='portion')g.value=range.value
 const action={...sim,g:+g.value}
 const ok=g.value!==''&&g.validity.valid&&action.g>0&&draftPlan([...stack,action])
 g.setAttribute('aria-invalid',String(!ok))
 $('response').textContent=ok?'':'Bitte eine positive Menge bis '+g.max+' g eintragen. Prüfe bei Wochenwerten auch die Tagesportionen. Die letzte gültige Vorschau bleibt sichtbar.'
 if(ok){
  range.max=Math.max(isSalt(sim.to)?10:500,action.g)
  range.value=g.value
  sim=action
  redraw()
  $('proposals').innerHTML=proposals()
  $('originalRows').innerHTML=originalList()
 }
 document.querySelectorAll('[data-act="commit"]').forEach(b=>b.disabled=!ok)
}
function previewClick(d){
 if('idea'in d)tryAction(scenarios(altered())[+d.idea])
 if('nextHits'in d)simSearch(+d.nextHits)
 if(d.act==='swap'||d.act==='nextFood'){
  const input=$('simSearch')
  input.dataset.swap=d.act==='swap'?'1':''
  input.value=''
  input.focus()
  simSearch()
 }
 if('preview'in d){
  const k=+d.preview
  if($('simSearch').dataset.swap)tryAction({...sim,to:k,g:isSalt(k)?1:sim.g},true)
  else tryAction({from:0,to:k,g:isSalt(k)?1:sizeHint[k]?.[1]||100})
 }
 if('original'in d||'previewRemove'in d){
  const id=+(d.original??d.previewRemove),row=altered().find(([k])=>k===id)
  if(row)tryAction({from:id,to:id,g:'previewRemove'in d?0:row[1]})
 }
 if(d.act==='backstep'){sim=stack.pop()||null;resetPreview()}
 if(d.act==='undo'){stack=[];sim=null;resetPreview('Vorschau verworfen.')}
 if(d.act==='showChanges')jumpWithin('bars')
 if(d.act==='toPreview')jumpWithin('panel')
 if(d.act==='commit'&&validPreview()&&commitPlan()){
  const nearChart=$('bars').getBoundingClientRect().top<innerHeight/2
  render()
  if(nearChart&&matchMedia('(max-width:1090px)').matches)jumpWithin('bars')
  $('response').textContent='Übernommen. Die Erfassung und die Analyse sind aktualisiert.'
  const destination=panelOpen?$('simSearch'):$('paneButton')
  if(!nearChart||!matchMedia('(max-width:1090px)').matches)destination.focus({preventScroll:true})
 }
}

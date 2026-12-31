
document.addEventListener('click',event=>{
 let b=event.target.closest('button')
 if(!b)return
 const d=b.dataset
 if('suppEdit'in d)return showSupplement(d.suppEdit==='new'?-1:+d.suppEdit)
 if('suppDelete'in d)return removeSupplement(+d.suppDelete)
 entryAction(b)
 overviewAction(b,event)
 if(d.profileJump)jumpWithin(d.profileJump)
 if(active==='kalium-liste'||active==='phosphor-liste')renalAction(d)
 if('aaBack' in d)document.querySelector('[data-amino][aria-pressed="true"]').focus()
 if('amino' in d)selectAmino(b)
 if('aaGrade' in d){
  document.querySelectorAll('[data-aa-grade]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)))
  $('aaEvidence').innerHTML=aminoEvidence(d.aaGrade)
 }
 if(d.question)questionAction(d.question)
 if('bEdit'in d)b12Dialog(+d.bEdit)
 if('bSave'in d)b12Commit(+d.bSave)
 if(b.id==='compareExpand')updateComparison(true)
 if(d.catalog)jumpWithin('compareIndex')
 if(d.focusGoal||d.goalCompare){
  if(d.focusGoal)focusGoal=d.focusGoal
  else compareGoals=!compareGoals
  redraw()
  document.querySelector(d.focusGoal?'[data-focus-goal="'+focusGoal+'"]':'[data-goal-compare]')?.focus({preventScroll:true})
 }
 if(d.average&&!sim){
  completeRequested=d.average==='full'
  redraw(true)
  document.querySelector('.overview .flag').textContent=headline()
  document.querySelector('[data-average="'+d.average+'"]')?.focus({preventScroll:true})
 }
 if(d.jumpGroup)jumpWithin(d.jumpGroup)
 if(b.id==='allRows')toggleAnalysis()
 if(d.opinion==='60'){
  event.preventDefault()
  showDialog(`<h2>Omega-3 im Alltag</h2>${omegaVoice()}<p>Der Daumen markiert dieselbe Menge wie DGE/ÖGE und EFSA. Die drei Marker liegen auf einer Linie.</p>${jump('omega-3','Fisch, Pflanzen und Präparate vergleichen','btn')}`)
 }
 if(d.opinion==='strength'&&strengthGuide()){event.preventDefault();showDialog(strengthInfo())}
 if(d.opinion==='1'){
  event.preventDefault()
  if(!expert)showDialog(`<h2>Meine Einschätzung zu Eiweiß</h2><p>Ich orientiere mich bei gesunden Erwachsenen unter 65 Jahren mit Normalgewicht an rund 1,2 g pro Kilogramm Körpergewicht. Bei ${fmt(p.kg)} kg sind das etwa ${fmt(1.2*p.kg,0)} g am Tag.</p><p>Welche Menge für dich optimal ist, lässt sich daraus allein nicht sagen.</p><button class="btn" data-expert-ref="4" data-ref="protein">Fachansicht mit Quellen öffnen</button>`)
  else showDialog(`<h2>Meine Proteinempfehlung</h2><p>${fmt(p.kg,3)} kg × 1,2 g/kg = <strong>${show(1.2*p.kg,4)} am Tag</strong></p>${proteinVoice()}${jump('protein','Zum Proteinvergleich →','btn')}`)}
 if(d.extra){event.preventDefault();extraDialog(+d.extra,d.ref)}
 if(d.more){
  event.preventDefault()
  const i=+d.more,top=b.getBoundingClientRect().top
  if(moreRows.has(i))moreRows.delete(i);else moreRows.add(i)
  redraw()
  const next=document.querySelector('[data-more="'+i+'"]')
  next.focus({preventScroll:true})
  const target=$('nut'+i).getBoundingClientRect().top
  if(target<110)window.scrollBy(0,target-115)
  else if(next.getBoundingClientRect().top>innerHeight-35)window.scrollBy(0,next.getBoundingClientRect().top-top)
 }
 if(d.ddgRead&&p.diabetes&&!unavailable()&&ddgRows[+d.ddgRead])showDialog(ddgReading(+d.ddgRead))
 if('evidenceClear'in d){$('evidenceSearch').value='';filterEvidence('');$('evidenceSearch').focus()}
 if('ddgClear'in d){$('ddgSearch').value='';filterDdg('');$('ddgSearch').focus()}
 if('lesson'in d)explore(+d.lesson)
 if('saltExtra'in d||'vitD'in d){
  const input=$('exampleInput')
  input.value=d.saltExtra??d.vitD
  refreshLesson(+input.dataset.id,+input.value)
 }
 if(d.limit){event.preventDefault();explainLimit(+d.limit)}
 if(d.evidence){
  event.preventDefault()
  const i=+d.evidence
  const o=!expert&&b.classList.contains('refline')&&refs(i,completeEnergy(currentTotals())).find(r=>r.k===d.ref)
  if(o&&o.t!=='ul')showDialog(`<h2>${name(i)} · ${fmtRef(o,i)}</h2><p>${badge(o.a,o.agency)} · ${kind[o.t]}</p><p>${why(i)||o.note||''}</p><button class="btn little" data-expert-ref="${i}" data-ref="${o.k}">Fachansicht mit Quellen öffnen</button>`)
  else openEvidence(i,d.ref)
 }
 if(d.expertRef){
  const i=+d.expertRef
  expert=true;allSources=true;moreRows.clear();redraw()
  openEvidence(i,d.ref)
  $('overlay').addEventListener('close',()=>document.querySelector('#nut'+i+' .refline')?.focus({preventScroll:true}),{once:true})
 }
 if('reading' in d){expert=d.reading==='1';allSources=expert;hiddenSources.clear();moreRows.clear();redraw();document.querySelector('#bars [data-reading]').focus({preventScroll:true})}
 if(d.clinical)showDialog(clinical())
 if(d.modeSources){allSources=!allSources;moreRows.clear();hiddenSources.clear();redraw();document.querySelector('[data-mode-sources]').focus({preventScroll:true})}
 if(d.method)explain(d.method)
 if('choose'in d)pickFood(+d.choose)
 if(d.use)useFood(+d.use)
 if(d.db)detailsFood(+d.db)
 if(d.act==='more'){pageLimit+=50;matches()}
 if(d.act==='results'){$('lookup').parentElement.hidden=false;matches();$('lookup').focus()}
 if(d.act==='close')$('overlay').close()
 if('size'in d)portionDialog(+d.size)
 if(d.count){$('units').value=d.count;unitUpdate()}
 if('portion'in d){
   const row=current()[day][+d.portion];row[1]=unitUpdate();row[3]=+$('weight').value
   edited.add(customKey());$('overlay').close();updateMeal()
 }

})
document.addEventListener('input',e=>{
 if(e.target.id==='renalQuery')updateRenal()
 if(e.target.id==='renalGrams')updateRenalDetails()
 if(e.target.id==='mapSearch')filterMap(e.target.value)
 if(e.target.id==='evidenceSearch')filterEvidence(e.target.value)
 if(e.target.id==='readerQuestion'){
  questionDraft=e.target.value
  $('questionFeedback').textContent=''
  e.target.removeAttribute('aria-invalid')
 }
 if(e.target.id==='bGrams')updateB12Demo()
 if(['bValue','bWeight'].includes(e.target.id))b12Preview()
 if(e.target.id==='ddgSearch')filterDdg(e.target.value)
 if(e.target.id==='exampleInput')refreshLesson(+e.target.dataset.id,+e.target.value)
 if(e.target.id==='lookup'){pageLimit=36;matches()}
 if(['units','weight'].includes(e.target.id))unitUpdate()
})
document.addEventListener('change',e=>{
 const k=e.target.dataset.choice||e.target.id
 if(['minPlan','minSex','minAge','minDrink','minGrams','minDose'].includes(k))updateMinerals()
 if(['renalUnit','renalGroup'].includes(k))updateRenal()
 if(k==='omegaPlant'||k==='omegaEnergy')$('plantOutput').innerHTML=plantReading(+choice('omegaPlant'),+choice('omegaEnergy'))
 if(['omegaFish','omegaTimes','fishGrams'].includes(k)){
  const fish=+choice('omegaFish'),grams=+choice('fishGrams')
  $('fishOutput').innerHTML=fishReading(fish,+choice('omegaTimes'),grams)
  if(k!=='omegaTimes')$('fishComparison').innerHTML=fishTable(fish,grams)
 }
 if(k==='sugarFruit'||k==='sugarAdded'||k==='sugarEnergy')$('sugarOutput').innerHTML=sugarReading(+choice('sugarFruit'),+choice('sugarAdded'),+choice('sugarEnergy'))
 if(swapControls.includes(k))updateSwap()
 if(k==='macroCal'||k==='macroPct')$('macroDay').innerHTML=macroDay(+$('macroDay').dataset.focus,+choice('macroCal'),+choice('macroPct'))
 if(k==='macroPair'||k==='macroAmount')$('macroTable').innerHTML=macroTable(+$('macroTable').dataset.focus,+choice('macroPair'),+choice('macroAmount'))
 if(['vitFood','vitPortion','vitSex','vitAge','vitActivity','vitSmoking'].includes(k))refreshVitaminLesson()
 if(['naSlices','naFood'].includes(k))$('naOutput').innerHTML=breadReading(+choice('naSlices'),+choice('naFood'))
 if(['waterSex','waterAge','waterCount'].includes(k))$('waterOutput').innerHTML=waterReading(+choice('waterAge'),+choice('waterSex'),+choice('waterCount'))
 if(['kpSex','kpFood','kpGrams'].includes(k))updateKP()
 updateMicro(k)
 if(['iodPlan','iodGrams','iodDrink'].includes(k))updateIodine()
 if(['znPlan','znSex','znPhy','znIom'].includes(k))updateZinc()
 if(['seSex','seMeal','seDose','seIom'].includes(k))updateSelenium()
 if(k==='bUnit'){
  $('bWeight').value='';$('bValue').value=''
  b12Preview()
 }
 if(['bPlan','bDrink','bIom'].includes(k))updateB12Demo()
 if(e.target.dataset.supplement){
  const id=e.target.dataset.supplement
  const selected=[...e.target.closest('fieldset').querySelectorAll('input')].map(el=>el.checked)
  e.target.closest('.kTry').querySelector('.supplementResult').innerHTML=supplementResult(id,selected)
  return
 }
 if(k==='showIom'||k==='ironExample')refreshLesson(36,+choice('ironExample'))
 if(k==='compareSex'){compareGender=+choice(k);updateComparison(false)}
 if(k==='visibleSource'){
  if(e.target.checked)hiddenSources.delete(e.target.value)
  else hiddenSources.add(e.target.value)
  if(active==='analyse')redraw()
 }
 if(active==='analyse'&&['iron','phytate'].includes(k)){
   p[k]=+e.target.value;profileChanged=true;redraw()
   refocusChoice(k)
   document.querySelector('.flag').textContent=headline()
 }
})


document.addEventListener('toggle',e=>{if(e.target.closest?.('.overview'))updateBulkLabel()},true)

function setupQuickHelp(){
 let shown=null,pinned=false
 function close(){
  if(!shown)return
  shown.setAttribute('aria-expanded','false')
  shown.nextElementSibling.hidden=true
  shown=null
  pinned=false
 }
 function show(b){
  if(shown===b)return
  close()
  shown=b
  const tip=b.nextElementSibling
  b.setAttribute('aria-expanded','true')
  tip.hidden=false
  const r=b.getBoundingClientRect(),width=document.documentElement.clientWidth,h=window.innerHeight
  const left=Math.max(8,Math.min(width-tip.offsetWidth-8,r.right-tip.offsetWidth+8))
  tip.style.left=left+'px'
  const above=r.top-tip.offsetHeight-5
  tip.style.top=Math.max(8,r.bottom+tip.offsetHeight+6>h&&above>0?above:Math.min(h-tip.offsetHeight-8,r.bottom+5))+'px'
 }
 document.addEventListener('pointerover',e=>{
  const b=e.target.closest('[data-help]')
  if(b&&e.pointerType==='mouse'&&!pinned)show(b)
 })
 document.addEventListener('pointerout',e=>{
  if(!shown||pinned||e.pointerType!=='mouse')return
  const wrap=shown.parentElement
  if(wrap.contains(e.target)&&!wrap.contains(e.relatedTarget)&&!shown.matches(':focus-visible'))close()
 })
 document.addEventListener('focusin',e=>{
  if(e.target.matches('[data-help]:focus-visible'))show(e.target)
  else if(e.target!==shown)close()
 })
 document.addEventListener('click',e=>{
  const b=e.target.closest('[data-help]')
  if(b&&!(b===shown&&pinned)){show(b);pinned=true}
  else if(!e.target.closest('.helpText'))close()
 })
 document.addEventListener('keydown',e=>{if(e.key==='Escape')close()})
 window.addEventListener('resize',close)
 window.addEventListener('scroll',close)
 window.addEventListener('hashchange',close)
}
setupQuickHelp()

document.addEventListener('click',event=>{
 const summary=event.target.closest('.row > .nutHead')
 if(!summary||event.target.closest('button:not(.nm),a'))return
 infoRow=+summary.parentElement.id.slice(3)
 setAnalysisRow(infoRow,!summary.parentElement.hasAttribute('data-open'))
 updateBulkLabel()
 updateRowInfo()
})

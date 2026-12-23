
document.addEventListener('click',event=>{
 let b=event.target.closest('button')
 if(!b)return
 const d=b.dataset
 if('bEdit'in d)b12Dialog(+d.bEdit)
 if('bSave'in d)b12Commit(+d.bSave)
 if(b.id==='compareExpand')updateComparison(true)
 if(d.more){
  event.preventDefault()
  const card=$('more'+d.more)
  card.hidden=!card.hidden
  b.setAttribute('aria-expanded',String(!card.hidden))
 }

 if(d.ddgRead&&p.diabetes&&!unavailable()&&ddgRows[+d.ddgRead])showDialog(ddgReading(+d.ddgRead))
 if('ddgClear'in d){$('ddgSearch').value='';filterDdg('');$('ddgSearch').focus()}
 if('lesson'in d)explore(+d.lesson)
 if('saltExtra'in d||'vitD'in d){
  const input=$('exampleInput')
  input.value=d.saltExtra??d.vitD
  refreshLesson(+input.dataset.id,+input.value)
 }
 if(d.evidence){event.preventDefault();openEvidence(+d.evidence,d.ref)}
 if('reading' in d){expert=d.reading==='1';redraw();document.querySelector('[data-reading="'+d.reading+'"]').focus({preventScroll:true})}
 if(d.clinical)showDialog(clinical())
 if(d.modeSources){allSources=!allSources;hiddenSources.clear();redraw();document.querySelector('[data-mode-sources]').focus({preventScroll:true})}
 if(d.method)explain(d.method)
 if('choose'in d)pickFood(d.choose==='sim'?'sim':+d.choose)
 if(d.use)useFood(+d.use)
 if(d.db)detailsFood(+d.db)
 if(d.act==='more'){pageLimit+=50;matches()}
 if(d.act==='results'){$('lookup').parentElement.hidden=false;matches();$('lookup').focus()}
 if(d.act==='close')$('overlay').close()
 if('size'in d)portionDialog(+d.size)
 if(d.count){$('units').value=d.count;unitUpdate()}
 if('portion'in d){
   current()[day][+d.portion][1]=unitUpdate()
   edited.add(customKey());$('overlay').close();updateMeal()
 }
 if(d.act==='keep'&&sim&&!sim.placeholder){stack.push(sim);sim={placeholder:true};redraw(true);$('panel').scrollTop=0}
 if(d.act==='backstep'){
  if(!sim?.placeholder)sim=stack.pop()||null
  else{stack.pop();sim=stack.pop()||null}
  redraw(true)
 }
})
document.addEventListener('input',e=>{
 if(e.target.id==='bGrams')updateB12Demo()
 if(['bValue','bWeight'].includes(e.target.id))b12Preview()
 if(e.target.id==='ddgSearch')filterDdg(e.target.value)
 if(e.target.id==='exampleInput')refreshLesson(+e.target.dataset.id,+e.target.value)
 if(e.target.id==='lookup'){pageLimit=36;matches()}
 if(['units','weight'].includes(e.target.id))unitUpdate()
})
document.addEventListener('change',e=>{
 const k=e.target.id
 if(k==='bUnit'){
  $('bWeight').value='';$('bValue').value=''
  b12Preview()
 }
 if(['bPlan','bDrink','bIom'].includes(k))updateB12Demo()
 if(k==='knowledgeSelect'){
  const id=e.target.value
  location.hash=knowledgeRoute(id)?'wissen-'+id:'wissen'
  return
 }
 if(e.target.dataset.supplement){
  const id=e.target.dataset.supplement
  const selected=[...e.target.closest('fieldset').querySelectorAll('input')].map(el=>el.checked)
  $('supplementResult').innerHTML=supplementResult(id,selected)
  return
 }
 if(k==='showIom')refreshLesson(36,+$('exampleInput').value)
 if(k==='compareNutrient'||k==='compareSex'){
  updateComparison(false)
  // Nur öffentliche Artikelnamen im Link. Der Vergleich funktioniert auch lokal über file://.
  if(k==='compareNutrient'&&location.protocol!=='file:')history.replaceState(null,'','#vergleich-'+e.target.value)
 }
 if(k==='visibleSource'){
  if(e.target.checked)hiddenSources.delete(e.target.value)
  else hiddenSources.add(e.target.value)
  if(active==='analyse')redraw()
 }
 if(['iron','phytate'].includes(k)){
   p[k]=+e.target.value;profileChanged=true;redraw()
   $(k)?.focus({preventScroll:true})
   document.querySelector('.flag').textContent=headline()
 }
})


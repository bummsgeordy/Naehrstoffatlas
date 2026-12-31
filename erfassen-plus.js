let recentFood=[],basket=new Set(),multiPick=false,lastRemoval=null
function clearEntryTools(){
 recentFood=[];basket.clear();lastRemoval=null;multiPick=false
 clearOverview()
}
function rememberFood(k){recentFood=[k,...recentFood.filter(id=>id!==k)].slice(0,8)}
const initialGrams=k=>isSalt(k)?1:sizeHint[k]?.[1]??100
const newFoodRow=(k,m)=>[k,initialGrams(k),m,null,true]
function basketBar(){
 const el=$('basket')
 if(!el)return
 el.innerHTML=multiPick?`<button class="btn main" data-food-action="insert" ${basket.size?'':'disabled'}>${basket.size} hinzufügen</button><button class="none" data-food-action="multi">Abbrechen</button><div class="chips">${[...basket].map(k=>`<button class="none" data-basket="${k}" aria-pressed="true">${food[k][0]} ×</button>`).join('')}</div>`:'<button class="none" data-food-action="multi">+ Mehrere auswählen</button>'
}
function searchFoods(){
 const t=$('lookup').value.trim(),keys=catalog.search(t)
 function result(k){
  const [title,code,,kcal]=food[k]
  const g=initialGrams(k),portionName=sizeHint[k]?.[0]
  const quantity=portionName?'1 '+portionName+' ≈ '+g+' g':g+' g'
  return `<div class="foundItem"><button ${multiPick?'data-basket="'+k+'" aria-pressed="'+basket.has(k)+'"':'data-use="'+k+'"'}><b>${multiPick?(basket.has(k)?'✓ ':'+ '):''}${title}</b><small>${quantity}${Number.isFinite(kcal)?' · ≈ '+fmt(Materia.contribution(g,kcal),0)+' kcal':''}${expert?' · '+code:''}</small></button><button class="none" data-db="${k}">Daten</button></div>`
 }
 const recent=!t&&recentFood.length?'<b>Zuletzt verwendet</b>'+recentFood.map(result).join(''):''
 $('found').innerHTML=recent+`<div class="spread little"><b>${t?'Suchergebnisse':'Häufige Lebensmittel'}</b><span role="status">${keys.length} Treffer</span></div>`+keys.slice(0,pageLimit).map(result).join('')+(keys.length>pageLimit?'<button class="btn top" data-act="more">Weitere Treffer</button>':!keys.length?'<p>Versuche einen kürzeren Suchbegriff, etwa „Roggen“.</p>':'')
 basketBar()
}
function copyRow(row){
 const clone=row.slice(),label=b12Products.get(row[0])
 if(label){clone[0]=label.base;b12Set(clone,label)}
 return clone
}
function adoptSample(){
 const n=week?7:1
 const replaced=menus[3]?.slice(0,n).some(d=>d.length)||supplementBook.get(3)?.slice(0,n).some(d=>d.length)
 showDialog(`<h2>Als eigenes Essen übernehmen?</h2><p>Ich kopiere ${week?'alle sieben Tage':'diesen Tag'} mit Mengen, Etikettangaben und eingetragenen Präparaten. Das Beispiel bleibt erhalten.</p>
 ${replaced?'<p class="hint">Achtung, das ersetzt deine bisherigen eigenen Einträge für '+(week?'alle sieben Tage':'Montag (Ein Tag)')+'.</p>':''}
 <button class="btn main" data-food-action="adopt">${replaced?'Eigene Einträge ersetzen':'Kopie erstellen'}</button> <button class="none" data-act="close">Abbrechen</button>`)
}
function copySample(){
 const source=dayList(),flags=source.map((_,n)=>partialAt(n)),supps=source.map((_,n)=>structuredClone(suppFor(n)))
 example=false
 source.forEach((items,n)=>{
  for(const [k] of current()[n])b12Remove(k)
  current()[n]=items.map(copyRow)
  putSupp(n,supps[n])
  if(flags[n])partlyRecorded.add(partialKey(n));else partlyRecorded.delete(partialKey(n))
 })
 edited.add(customKey());lastRemoval=null;completeRequested=false
}
function askCopy(m){
 showDialog(`<h2>${mealNames[m]} von ${days[day]} kopieren</h2><p>Ich füge die Lebensmittel hinzu. Was dort schon steht, bleibt erhalten.</p>
 <div class="chips">${days.map((title,n)=>n===day?'':`<label class="check"><input type="checkbox" data-copy-day="${n}">${title}</label>`).join('')}</div>
 <button class="btn main" disabled data-copy-to="${m}">Hinzufügen</button>`)
}
function copyMeal(m,targets){
 const rows=current()[day].filter(row=>row[2]===m)
 for(const n of targets)if(n!==day)current()[n].push(...rows.map(copyRow))
 edited.add(customKey());completeRequested=false
}
function removeEntry(i){
 const list=current()[day],row=list.splice(i,1)[0]
 lastRemoval={list,row,index:i,label:b12Products.get(row[0]),title:food[row[0]][0],key:customKey(),n:day}
 b12Remove(row[0]);edited.add(customKey())
}
function undoRemoval(){
 const {list,row,index,label}=lastRemoval
 if(label){row[0]=label.base;b12Set(row,label)}
 list.splice(index,0,row)
 lastRemoval=null
}
function showUndo(){
 const item=lastRemoval
 $('undoRow').innerHTML=item&&item.key===customKey()&&item.n===day&&!manual?`<span>${item.title} entfernt</span><button class="none" data-food-action="undo">Rückgängig</button>`:''
}
function entryError(el){
 const {g,manual:i}=el.dataset
 if(i!==undefined)return Number.isNaN(parsedManual(+i))?'Bitte eine Zahl ab 0 ohne Einheit eingeben.':''
 if(g!==undefined)return el.value===''||!el.validity.valid?'Bitte 0 bis '+fmt(+el.max,0)+' g eintragen.':''
 if(['age','kg','atlasHeightCm','netWeek'].includes(el.id)&&!el.closest('[hidden]')&&!el.disabled&&!el.validity.valid)return el.id==='netWeek'?'Ganze Zahl ab 1 oder leer lassen.':'Bitte '+(el.id==='age'?'ganze Jahre von ':'einen Wert von ')+el.min+' bis '+el.max+' eingeben.'
 return ''
}
function markError(el){
 const msg=entryError(el)
 const key='issue'+(el.id||('g'in el.dataset?'food'+el.dataset.g:'manual'+el.dataset.manual))
 let note=$(key)
 if(!msg){note?.remove();el.removeAttribute('aria-errormessage');el.setAttribute('aria-invalid','false');return false}
 if(!note){
  note=document.createElement('span');note.className='inputIssue';note.id=key
  if('g'in el.dataset)el.closest('tr').cells[0].append(note)
  else el.closest('label').append(note)
 }
 note.textContent=msg;el.setAttribute('aria-invalid','true');el.setAttribute('aria-errormessage',key)
 return true
}
function validateEntry(focus){
 if(!$('entryPage'))return true
 if(focus&&!manual&&week){
  const bad=current().findIndex(rows=>rows.some(([k,g])=>g==null||g<0||g>(isSalt(k)?100:5000)))
  if(bad>=0&&bad!==day){day=bad;updateMeal()}
 }
 const errors=[...document.querySelectorAll('#entryPage input:is([data-g],[data-manual],#age,#kg,#atlasHeightCm,#netWeek)')].filter(markError)
 if(focus&&errors.length){errors[0].focus({preventScroll:true});errors[0].scrollIntoView({block:'center'})}
 return !errors.length
}
function entryAction(b){
 const d=b.dataset,act=d.foodAction
 if(act==='multi'){
  multiPick=!multiPick;basket.clear()
  $('lookup').parentElement.hidden=false;matches();$('lookup').focus()
 }
 if(d.basket){
  const k=+d.basket
  if(basket.has(k))basket.delete(k);else basket.add(k)
  basketBar()
  document.querySelectorAll('#found [data-basket]').forEach(button=>{
   const selected=basket.has(+button.dataset.basket)
   button.setAttribute('aria-pressed',String(selected))
   button.querySelector('b').innerHTML=(selected?'✓ ':'+ ')+food[button.dataset.basket][0]
  })
 }
 if(act==='insert'&&basket.size&&String(dialogOrigin).startsWith('add')){
  const index=current()[day].length
  for(const k of basket){rememberFood(k);current()[day].push(newFoodRow(k,+dialogOrigin.slice(3)))}
  edited.add(customKey());basket.clear();$('overlay').close();updateMeal()
  document.querySelector('[data-g="'+index+'"]').focus()
 }
 if(act==='sample')adoptSample()
 if(act==='adopt'){copySample();$('overlay').close();updateMeal();$('fileResult').textContent='Beispiel kopiert. Du bearbeitest jetzt dein eigenes Essen.'}
 if(d.copyMeal)askCopy(+d.copyMeal)
 if(d.copyTo){
  const targets=Array.from(document.querySelectorAll('[data-copy-day]:checked'),x=>+x.dataset.copyDay)
  copyMeal(+d.copyTo,targets);$('overlay').close();updateMeal()
  $('undoRow').textContent=mealNames[d.copyTo]+' hinzugefügt · '+targets.map(n=>days[n]).join(', ')
 }
 if(act==='undo'&&lastRemoval){undoRemoval();updateMeal()}
}

// Pro Tag kann jede Vorlagenportion höchstens einmal passen. Eine zweite, identische
// Portion aus der Suche bleibt damit als Ergänzung erkennbar. Keine automatische Auffüllung.
function modelParts(today=false){
 if(!example||manual)return null
 const plan=!today&&sim?draftPlan():dayList()
 if(!plan)return null
 const include=today?plan.map((_,n)=>n===day):includedDays()
 const preset=[],changed=[]
 let altered=false
 plan.forEach((list,n)=>{
  if(!include[n])return
  const rest=menu(n,diet)
  for(const row of list){
   const [key,g,,,added]=row
   if(!Number.isFinite(g)||g<=0){altered=true;continue}
   const found=!added&&!b12Products.has(key)?rest.findIndex(([k,grams])=>k===key&&g===grams):-1
   if(found<0)changed.push(row)
   else{preset.push(row);rest.splice(found,1)}
  }
  if(rest.length)altered=true
 })
 if(!altered&&!changed.length||!preset.length&&!changed.length)return null
 const daysCount=today?1:dayDivisor()
 const fromExample=sum(preset,daysCount),own=sum(changed,daysCount)
 const total=fromExample.t[3]+own.t[3]
 const available=!fromExample.gaps[3].size&&!own.gaps[3].size&&total>0&&plan.every((rows,n)=>!include[n]||rows.every(([k,g])=>Number.isFinite(g)&&g>=0&&g<=(isSalt(k)?100:5000)))
 return {preset,changed,fromExample,own,share:available?fromExample.t[3]/total:null}
}
function modelLabel(parts){
 const {preset,changed,share}=parts
 const n=preset.length,m=changed.length
 const energy=share==null?'Energieanteil offen':share===0?'0 % der Energie':share>0&&share<.01?'unter 1 % der Energie':share>.99&&share<1?'über 99 % der Energie':'≈ '+fmt(100*share,0)+' % der Energie'
 return `Schätzung · ${n} von ${n+m} Portionen wie im Beispiel (${energy}).${m?' '+m+' ergänzt oder geändert.':''}`
}
function modelSummary(today=false){
 const parts=modelParts(today)
 if(!parts)return ''
 return `<p class="small modelShare">${!today&&sim?'Vorschau · ':''}${modelLabel(parts)}</p>`
}
function modelContribution(i,parts){
 if(!parts||!parts.preset.length||!parts.changed.length)return ''
 const text=u=>amount(u,i).status==='Offen'?'offen':amountText(u,i)
 return `<p class="small">Wie im Beispiel · <b>${text(parts.fromExample)}</b> · Ergänzt oder geändert · <b>${text(parts.own)}</b></p>`
}

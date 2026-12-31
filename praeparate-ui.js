// Entwürfe im Dialog werden erst beim Bestätigen übernommen.
function supplementPanel(){
 const rows=suppFor(suppIndex())
 const heading=`<h2>Präparate und Zusätze${!manual&&week?' · '+days[day]:''}</h2>`
 if(manual&&manualPeriod)return `<section class="supPanel">${heading}<p class="small">Für einzelne Einnahmen wähle „Einen Tag“. Beim Tagesmittel lasse ich sie getrennt.${supplementBook.get('manual')?.[0]?.length?' Dein Tagesentwurf bleibt hier im Tab, aber außerhalb von Analyse und Datei.':''}</p></section>`
 return `<section class="supPanel"><div class="spread">${heading}<button type="button" class="none" id="addSupplement" data-supp-edit="new">+ ${rows.length?'Weiterer Eintrag':'Eintragen'}</button></div>
 ${rows.map((row,j)=>`<div class="supItem"><button type="button" class="none" data-supp-edit="${j}">Eintrag ${j+1} ändern · ${suppModes[row.overlap]}<small>${suppSummary(row)}</small></button>
 <button type="button" class="removeFood" data-supp-delete="${j}" aria-label="Eintrag ${j+1} entfernen">${icon('trash')}</button></div>`).join('')}
 ${rows.length?`<p class="small">Mengen für diesen Tag${suppOnly(day)?' · Ohne Mahlzeiten bleibt er unvollständig.':'.'} ${jump('wissen-praeparate','Packung richtig lesen')}</p>`:''}</section>`
}
const suppCaption=g=>g.title==='Omega-3'?'Öl, EPA und DHA in mg':g.title
function suppGroupUI(g,n,values){
 const keys=Object.keys(g.fields),chosen=keys.find(k=>k in values),id='supGroup'+n
 const trigger=`<button type="button" class="pill" data-supp-group="${n}" aria-controls="${id}" aria-expanded="${!!chosen}">${g.title}</button>`
 const amount=(k,key,val,label)=>`<label class="supQuantity">${label}<span><input type="text" inputmode="decimal" autocomplete="off" maxlength="14" data-supp-amount="${key}" value="${val===undefined?'':String(val).replace('.',',')}"><span data-supp-unit>${g.fields[k][1]}</span></span></label>`
 const key=chosen||keys[0]
 const controls=g.choose?`<div class="supRadios">${keys.map(k=>`<label class="check"><input type="radio" name="${id}" value="${k}" ${k===key?'checked':''}>${g.fields[k][0]}${n===1?' · '+g.fields[k][1]:''}</label>`).join('')}</div>
 ${amount(key,'choice',values[key],g.title+' je Einheit')}`:
 keys.map(k=>amount(k,k,values[k],g.fields[k][0]+(k==='aRE'?' in RE':k==='aRAE'?' in RAE':''))).join('')
 return [trigger,`<fieldset id="${id}" data-supp-section="${n}" ${chosen?'':'hidden disabled'}><legend>${suppCaption(g)}</legend>
 ${g.hint?'<p class="small">'+g.hint+'</p>':''}${controls}<button type="button" class="none" data-supp-off="${n}">${g.title} weglassen</button></fieldset>`]
}
function suppParse(input){
 const value=input.value.trim()
 return /^(?:\d{1,7}(?:[.,]\d{1,6})?|[.,]\d{1,6})$/.test(value)?Number(value.replace(',','.')):NaN
}
function suppDraft(form){
 const values={}
 for(const group of form.querySelectorAll('[data-supp-section]:not([disabled])')){
  for(const el of group.querySelectorAll('[data-supp-amount]')){
   if(!el.value.trim())continue
   const k=el.dataset.suppAmount
   values[k==='choice'?group.querySelector('input:checked').value:k]=suppParse(el)
  }
 }
 return {values,count:suppParse($('suppCount')),overlap:form.querySelector('[name=suppOverlap]:checked')?.value}
}
function refreshSupplement(){
 const form=$('suppEditor'),draft=suppDraft(form)
 const error=suppError(draft)
 $('suppOutput').textContent=error||'An diesem Tag · '+suppSummary(draft)
 $('suppOutput').classList.toggle('hasError',!!error&&Object.keys(draft.values).length>0)
 $('suppFormError').textContent=''
}
function showSupplement(index){
 const rows=suppFor(suppIndex()),item=rows[index],existing=!!item
 if(!existing&&rows.length>=50)return showDialog('<h2>Viele Einträge</h2><p>Pro Tag sind bis zu 50 Einträge für Zusätze vorgesehen. Prüfe bitte zuerst die vorhandenen Mengen.</p>')
 const groups=supplementGroups.map((g,n)=>suppGroupUI(g,n,item?.values||{}))
 const overlap=item?.overlap??(manual?'unknown':'add')
 showDialog(`<h2>${existing?'Eintrag '+(index+1)+' ändern':'Präparat eintragen'}${!manual&&week?' · '+days[day]:''}</h2>
 <form id="suppEditor" autocomplete="off" novalidate>
 <p class="small">Mengen <b>je Kapsel oder Portion</b> eingeben. Steht die ganze Tagesmenge auf der Packung, lass die Anzahl bei 1.</p>
 <label class="supQuantity">Anzahl an diesem Tag<input type="text" id="suppCount" maxlength="10" inputmode="decimal" value="${String(item?.count??1).replace('.',',')}"></label>
 <fieldset><legend>Schon ${manual?'in den Nährwerten der App':'in deinen Lebensmittelwerten'} enthalten?</legend>
 ${[['add','Nein, dazurechnen'],['included','Ja, nur gesondert zeigen'],['unknown','Unklar, getrennt lassen']].map(([value,label])=>`<label class="check"><input type="radio" name="suppOverlap" value="${value}" ${value===overlap?'checked':''}>${label}</label>`).join('')}</fieldset>
 <p class="small">Erfasse zusätzliche und bereits enthaltene Stoffe getrennt. Nur ausgewählte Inhaltsstoffe zählen, Kalorien und Fett aus Öl bleiben offen.</p>
 <fieldset><legend>Was steht auf der Packung?</legend><div class="supChoices">${groups.map(g=>g[0]).join('')}</div></fieldset>
 ${groups.map(g=>g[1]).join('')}
 <p id="suppOutput" class="small" role="status" aria-atomic="true"></p><p id="suppFormError" role="alert" tabindex="-1"></p>
 <div class="flex"><button type="submit" class="btn main">${existing?'Änderung übernehmen':'Eintrag übernehmen'}</button><button type="button" class="none" data-act="close">Abbrechen</button></div>
 </form>`)
 const form=$('suppEditor')
 form.onclick=e=>{
  const b=e.target.closest('button')
  if(!b)return
  const n=b.dataset.suppGroup??b.dataset.suppOff
  if(n==null)return
  const group=$('supGroup'+n),trigger=form.querySelector(`[data-supp-group="${n}"]`)
  group.disabled=group.hidden=!group.hidden
  trigger.setAttribute('aria-expanded',String(!group.hidden))
  if(group.hidden)trigger.focus()
  else{
   const first=group.querySelector('input:checked,input[type=text]')
   first.focus({preventScroll:true})
   const dialog=$('overlay').getBoundingClientRect(),box=group.getBoundingClientRect()
   if(box.bottom>dialog.bottom-8||box.top<dialog.top+8)group.scrollIntoView({block:'start',inline:'nearest'})
   const at=first.getBoundingClientRect()
   if(at.top<dialog.top||at.bottom>dialog.bottom)first.scrollIntoView({block:'center',inline:'nearest'})
  }
  refreshSupplement()
 }
 form.oninput=e=>{
  const el=e.target
  if(el.name.startsWith('supGroup')){
   const group=el.closest('fieldset'),g=supplementGroups[group.dataset.suppSection]
   const display=group.querySelector('[data-supp-unit]'),input=group.querySelector('[data-supp-amount]')
   const units=g.fields[el.value][1]
   if(display.textContent!==units){
    // Ein Wechsel der deklarierten Einheit darf den Zahlenwert nicht still umdeuten.
    const n=suppParse(input)
    const x=units==='µg'?n/Materia.vitaminDIU(1):Materia.vitaminDIU(n)
    if(input.value.trim()&&(!Number.isFinite(x)||x>1000000||Math.abs(x-Number(x.toFixed(6)))>1e-10)){
     const prior=group.querySelector('input[value="'+(units==='µg'?'iu':'d')+'"]')
     prior.checked=true
     prior.focus()
     $('suppFormError').textContent='Die Menge lässt sich in dieser Einheit nicht genau eintragen. Prüfe den Wert oder bleibe bei der bisherigen Einheit.'
     return
    }
    input.value=input.value.trim()?String(Number(x.toFixed(6))).replace('.',','):''
    display.textContent=units
   }
  }
  refreshSupplement()
 }
 form.onsubmit=e=>{
  e.preventDefault()
  const draft=suppDraft(form)
  const blank=Array.from(form.querySelectorAll('[data-supp-section]:not([disabled])')).find(f=>![...f.querySelectorAll('[data-supp-amount]')].some(i=>i.value.trim()))
  const error=suppError(draft)||(blank?'Bei '+supplementGroups[blank.dataset.suppSection].title+' fehlt die Menge. Ergänze sie oder wähle „weglassen“.':'')
  if(error){$('suppFormError').textContent=error;$('suppFormError').focus();return}
  const updated=rows.slice()
  if(existing)updated[index]=draft
  else updated.push(draft)
  putSupp(suppIndex(),updated)
  $('overlay').close()
  updateMeal()
  const action=existing?formIndex(index):$('addSupplement')
  action.focus()
  $('fileResult').textContent='Präparat übernommen.'
 }
 refreshSupplement()
}
const formIndex=index=>$('meal').querySelector(`[data-supp-edit="${index}"]`)
function removeSupplement(index){
 const rows=suppFor(suppIndex()).slice()
 rows.splice(index,1)
 putSupp(suppIndex(),rows)
 updateMeal()
 ;(formIndex(index)||formIndex(index-1)||$('addSupplement')).focus()
 $('fileResult').textContent='Eintrag entfernt.'
}

const suppHighTitle=()=>manual&&manualPeriod?'Hoher Tagesdurchschnitt':'Hohe Tagesmenge'
function suppPanelAnalysis(s){
 if(!s.supp)return ''
 const list=s.supp.records.filter(d=>d.rows.length||d.alerts.length)
 if(!list.length)return ''
 const title=d=>suppDayName(d.n)+(d.selected?'':' · außerhalb des gewählten Mittels')
 const count=list.reduce((n,d)=>n+d.rows.length,0)
 const highs=new Map()
 for(const d of list)for(const text of d.alerts){
  const short=text.split(' Für diese Obergrenze')[0].replace('Magnesium aus den ausgewiesenen Verbindungen','Magnesium aus Zusätzen')
  if(!highs.has(short))highs.set(short,[])
  highs.get(short).push(title(d))
 }
 const alerts=[...highs].map(([message,when])=>`<li>${week&&!manual?'<b>'+when.join(', ')+'</b> · ':''}${message}</li>`).join('')
 const selected=list.filter(d=>d.rows.length).map(d=>`<div>${week&&!manual?'<b>'+title(d)+'</b>':''}
 ${d.rows.map((item,j)=>`<p>${j+1} · ${suppSummary(item)} · <b>${suppModes[item.overlap]}</b></p>`).join('')}
 ${d.notes.map(text=>`<p>${text}</p>`).join('')}</div>`).join('')
 const uncertain=list.some(d=>d.rows.some(r=>r.overlap==='unknown'))
 const unresolved=list.some(d=>d.notes.some(t=>/unklar|offen/.test(t)))
 return `<section class="suppResult small" aria-label="Präparate und hohe Tagesmengen">
 ${s.supp.invalidPreview?'<p class="hint">Diese Änderung lässt sich nicht auf die Tage verteilen. Tageshinweise beziehen sich auf das erfasste Essen.</p>':''}
 ${alerts?`<div class="clinical"><strong>${suppHighTitle()}${s.supp.preview&&!s.supp.invalidPreview?' in der Vorschau':''}</strong>
 <ul>${alerts}</ul>${manual&&manualPeriod?'Aus dem Durchschnitt lassen sich einzelne Tage mit höheren Mengen nicht erkennen.':'Ein Tag belegt keinen Schaden.'} Regelmäßig hohe Mengen bitte ärztlich oder in der Apotheke abklären.</div>`:''}
 ${selected?`<details class="suppDays"><summary>Präparate und Zusätze · ${count} ${count===1?'Eintrag':'Einträge'}${uncertain?' · Unklare Mengen getrennt':unresolved?' · Angaben offen':''}</summary>
 ${selected}<p>Ich berücksichtige nur die eingetragenen Inhaltsstoffe. Weitere Quellen können fehlen. Aus einem Abstand zu einer Obergrenze lässt sich keine Einnahmemenge ableiten.</p>${jump('erfassen','Einträge ändern')} · ${jump('wissen-praeparate','Was zählt für welche Grenze?')}${expert?' · '+suppSources():''}</details>${!limitsAllowed()?'<p>Persönliche Grenzvergleiche bleiben ausgesetzt.</p>':''}`:jump('wissen-praeparate','Was zählt für welche Grenze?')}</section>`
}
function suppCsv(s,preview=false){
 if(!s.supp)return []
 const blanks=sim?['','','']:[]
 const result=[]
 for(const d of s.supp.records){
  const prefix=(preview?'Vorschau · ':'')+suppDayName(d.n)+(d.selected?'':' · außerhalb des gewählten Mittels')
  if(!preview)d.rows.forEach((v,j)=>result.push([prefix+' · Präparat '+(j+1),suppSummary(v),suppModes[v.overlap],suppFmt(v.count)+' Einheiten am Tag',...blanks]))
  for(const alert of d.alerts)result.push([prefix+' · '+suppHighTitle(),alert,'Kein Einnahmeziel','Regelmäßige hohe Mengen abklären',...blanks])
  for(const note of d.notes)if(!d.alerts.includes(note))result.push([prefix+' · Einordnung',note,'Nur erfasste Quellen','Keine Dosisempfehlung',...blanks])
 }
 return result
}
function suppRowDetail(s,i){
 const list=suppRowText(s,i)
 const high=excessNotes(s,i).map(note=>'<p class="clinical small">'+note+'</p>').join('')
 return high+(list?`<p class="supLine small"><b>Präparate und Zusätze</b> · ${list}${suppInTotals(s,i)?' · Dazugerechnet pro Tag '+suppNumber(s.supp.added[i],i):''}</p>`:'')
}

function suppSources(){
 return praxisReading('sMgEU02 mgB mgCit mgCitDE vitB6 addB6.0 scfNi scfFol scfA dEfA.0 obfr d13.0','Fachbelege zu Stoffformen und Obergrenzen')
}

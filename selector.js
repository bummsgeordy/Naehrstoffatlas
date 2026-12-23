
const catalog=BLSIndex(BLS,quick),food={...catalog.food},safe=catalog.safe
let pageLimit=36,dialogOrigin=null
const sizeHint={38147:['Apfel',150],38110:['Scheibe',60],38141:['Ei ohne Schale',60],38277:['Scheibe',30],38205:['Tomate',110],39608:['Brötchen',65],38136:['Glas',250],38969:['Glas',250],38263:['Glas',250],37914:['Portion',60],38563:['Portion',30],41008:['Portion',125]}
function showDialog(html){
 let d=$('overlay')
 $('dialogContent').innerHTML=html
 if(!d.open)d.showModal()
 d.scrollTop=0
}
function pickFood(i){
 dialogOrigin=i;pageLimit=36
 showDialog(`<h2>Lebensmittel wählen</h2><p class="small">7.140 Einträge · BLS 4.0 · Werte pro 100 g essbarer Anteil</p><label><span class="label top">Name oder BLS-Code</span><input id="lookup" autocomplete="off" type="search" placeholder="z. B. Roggenbrot, Linsen, Tofu …"></label><div id="found"></div>`)
 $('lookup').focus();matches()
}
function matches(){
 const t=$('lookup').value.trim(),keys=catalog.search(t)
 $('found').innerHTML=`<div class="spread little"><b>${t?'Suchergebnisse':'Häufige Lebensmittel'}</b><span role="status">${keys.length} Treffer</span></div>`+keys.slice(0,pageLimit).map(k=>`<div class="foundItem"><button data-use="${k}"><b>${food[k][0]}</b><small>${food[k][1]} · ${food[k][3]} kcal / 100 g${sizeHint[k]?' · 1 '+sizeHint[k][0]+' ≈ '+sizeHint[k][1]+' g':''}</small></button><button class="none" data-db="${k}">Daten</button></div>`).join('')+(keys.length>pageLimit?'<button class="btn top" data-act="more">Weitere Treffer</button>':!keys.length?'<p>Versuche einen kürzeren Suchbegriff, etwa „Roggen“.</p>':'')
}
function missingReason(code,field){
 const c=catalog.component(code,field)
 if(c?.status==='unquantified-sodium')return 'Salz offen · Natrium '+missingReason(code,c.dependency.field)
 if(c?.status==='trace')return 'in Spuren (TR)'
 if(c?.status==='below-limit')return ({'<LOD':'unter der Nachweisgrenze','<LOQ':'unter der Bestimmungsgrenze'})[c.raw]||'unter der Nachweis- oder Bestimmungsgrenze'
 return 'ohne Mengenangabe'
}
function detailsFood(k){
 const [id,n,en,vals,pairs]=catalog.full[k]
 const uncertain=catalog.component(id,'NACL').status==='unquantified-sodium'
 const block=BLS.headers.map((h,j)=>{
  let [source,ref]=BLS.provenance[pairs[j]]
  return `<div class="foundItem"><span>${safe(h)}${uncertain&&h.startsWith('NACL ')?'<small>Rohwert · Salzbeitrag in der Auswertung offen</small>':''}<small>${safe(String(source||'Herkunft offen'))}${ref&&ref!=='-'?' · '+safe(String(ref)):''}</small></span><b>${Number.isFinite(vals[j])?fmt(vals[j],7)+(/^(VITD|ERGCAL|CHOCAL) /.test(h)?`<small>${fmt(Materia.vitaminDIU(vals[j]),7)} I.E./100 g</small>`:''):safe(String(vals[j]??'–'))}</b></div>`
 }).join('')
 $('lookup').parentElement.hidden=true
 $('found').innerHTML=`<button class="none little" data-act="results">← Trefferliste</button><h3 class="top">${safe(n)}</h3><p>${id} · 138 Komponenten</p><p class="small">„–“ steht für fehlende Angaben, TR für Spuren, LOD und LOQ für Nachweis- und Bestimmungsgrenzen.</p>${uncertain?`<p class="hint note">${missingReason(id,'NACL')}. Die Tabelle zeigt den BLS-Rohwert. Er geht nicht in die Salzsumme ein.</p>`:''}<button class="btn main little" data-use="${k}">Übernehmen</button>${block}`
 $('found').querySelector('[data-act="results"]').focus({preventScroll:true})
 $('overlay').scrollTop=0
}
const isSalt=k=>['R111000','R113000','R113100','R114000','R111100','R112000','R115000','R118000','R118100'].includes(food[k]?.[1])
function useFood(k){
 $('overlay').close()
 if(dialogOrigin==='sim'){
  $('to').innerHTML=foodOptions(k)
  $('grams').value=isSalt(k)?1:(sizeHint[k]?.[1]||100)
  adjust('to');return
 }
 if(String(dialogOrigin).startsWith('add')){dialogOrigin=current()[day].push([k,isSalt(k)?1:(sizeHint[k]?.[1]||100),+dialogOrigin.slice(3)])-1;edited.add(customKey());updateMeal()}
 const row=current()[day][dialogOrigin]
 if(k!==row[0]){
  const same=b12Base(row[0])===k
  b12Remove(row[0]);row[0]=k
  if(!same){row.length=3;row[1]=isSalt(k)?1:(sizeHint[k]?.[1]||100)}
  edited.add(customKey());updateMeal()
 }
 $('meal').querySelector('[data-g="'+dialogOrigin+'"]').focus({preventScroll:true})
}
function portionLabel(i){
 const [id,g,,custom]=current()[day][i],[title,w]=sizeHint[b12Base(id)]
 const grams=custom??w,count=g/grams
 if(g==null||g<0)return 'Portion wählen'
 if(count===1)return '1 '+title+' · '+fmt(g,4)+' g'
 if(Number.isInteger(count*100))return fmt(count,2)+' × '+fmt(grams,4)+' g'
 return fmt(g,4)+' g · Portion ändern'
}
function portionFields(k,i){
 k=b12Base(k)
 if(!sizeHint[k])return ''
 return `<button type="button" class="unitlink" data-size="${i}">${portionLabel(i)}</button>`
}
function portionDialog(i){
 let [k,g,,custom]=current()[day][i],[t,w]=sizeHint[b12Base(k)]
 w=custom??w
 showDialog(`<h2>${food[k][0]}</h2><p>Beispielportion · 1 ${t} ≈ ${fmt(w,4)} g. Die Anzahl entspricht der eingetragenen Grammmenge.</p><div class="inline top">${[.5,1,1.5,2,3].map(q=>`<button class="pill" data-count="${q}">${fmt(q)} ×</button>`).join('')}</div><label class="top label"><span>Anzahl</span><input type="number" step="any" min="0" max="${5000/w}" value="${g==null?1:g/w}" id="units"></label><label class="label"><span>Gramm pro ${t}</span><input id="weight" type="number" value="${w}" min="0.1" max="5000" step="any"></label><p class="little">Bisher eingetragen · ${g==null?'offen':portion(g)}</p><button data-portion="${i}" id="commit" class="btn main top">${portion(g??w)} übernehmen</button><p class="small top">Portionsgrößen sind veränderbare Beispiele. Berechnung und Export verwenden Gramm.</p>`)
 unitUpdate()
}
function unitUpdate(){
 $('units').max=String(5000/(+$('weight').value||1))
 const g=Math.round(+$('units').value*+$('weight').value*100)/100
 $('commit').disabled=!$('weight').validity.valid||!$('units').validity.valid||!$('weight').value||!$('units').value||g<0||g>5000||+$('weight').value<=0||+$('units').value<0
 $('commit').textContent=$('commit').disabled?'Mengen prüfen':portion(g)+' übernehmen'
 return g
}


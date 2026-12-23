// Jede bearbeitete Protokollzeile hat eine eigene ID in der Ansicht. BLS-Code und BLS-Rohwerte bleiben erhalten.
// Negative IDs werden weder in Materia noch für die Suche oder Links verwendet.
const b12Products=new Map()
let b12Next=-1
const b12Base=id=>b12Products.get(+id)?.base??+id
const hasDrinkLabel=id=>/^(Hafer|Reis|Soja|Mandel)drink\b/i.test(food[b12Base(id)][0])
const b12Basis={g:'je 100 g',ml:'je 100 ml',portion:'je Portion'}
function b12Number(value){
 const t=String(value??'').trim()
 if(!/^(?:\d+(?:[,.]\d+)?|[,.]\d+)$/.test(t)||t.length>12)return null
 const n=Number(t.replace(',','.'))
 return Number.isFinite(n)?n:null
}
function b12Entry(mode,declared,weight){
 if(mode==='bls'||mode==='unknown')return {mode}
 if(!Object.hasOwn(b12Basis,mode))return null
 const micrograms=b12Number(declared),grams=mode==='g'?100:b12Number(weight)
 if(micrograms==null||!grams)return null
 const per100=micrograms*100/grams
 return Number.isFinite(per100)?{mode,micrograms,grams,per100}:null
}
function b12Description(entry){
 if(entry.mode==='unknown')return 'B12 unbekannt'
 return `${fmt(entry.micrograms,10)} µg ${b12Basis[entry.mode]}${entry.mode==='g'?'':' ('+fmt(entry.grams,10)+' g)'}`
}
function b12Remove(key){
 if(b12Products.delete(+key))delete food[key]
}
function b12Clear(){
 for(const id of b12Products.keys())b12Remove(id)
 b12Next=-1
}
function b12Set(row,entry){
 if(!entry||!hasDrinkLabel(row[0]))return false
 const base=b12Base(row[0])
 b12Remove(row[0])
 if(entry.mode==='bls'){row[0]=base;return true}
 const key=b12Next--
 b12Products.set(key,{...entry,base})
 const copy=catalog.food[base].slice()
 copy[0]+=' · '+(entry.mode==='unknown'?'B12 offen':'B12 laut Etikett '+b12Description(entry))
 copy[8]=entry.mode==='unknown'?null:entry.per100
 food[key]=copy
 row[0]=key
 return true
}
function b12Origin(key){
 const entry=b12Products.get(+key)
 return entry?(entry.mode==='unknown'?'Produktangabe offen':'Etikett · '+b12Description(entry)):''
}
function b12CsvNote(state){
 const sources=new Set(state.items.filter(([,g])=>g>0).map(([k])=>b12Origin(k)).filter(Boolean))
 return sources.size?' · '+[...sources].join(' · '):''
}
function b12Field(id,i){
 if(!hasDrinkLabel(id))return ''
 const title=b12Products.has(id)?'B12-Angabe ändern':'B12 laut Etikett'
 return `<button type="button" class="bEdit" data-b-edit="${i}" aria-label="${title} für ${food[b12Base(id)][0]}, Zeile ${i+1}">${title}</button>`
}
function b12Dialog(i){
 const [id]=current()[day][i],entry=b12Products.get(id),item=catalog.food[b12Base(id)]
 const original=item[8]==null?missingReason(item[1],'VITB12'):fmt(item[8],5)+' µg je 100 g'
 const modes={ml:'Etikett je 100 ml',g:'Etikett je 100 g',portion:'Etikett je Portion',unknown:'B12-Gehalt unbekannt',bls:'BLS-Wert wiederherstellen'}
 showDialog(`<div class="bEditDialog">
 <div class="overline">${item[0]} · Zeile ${i+1}</div><h2>Vitamin B12 laut Etikett</h2>
 <p>Nur der B12-Wert dieser Zeile ändert sich. Alle übrigen Werte stammen weiter aus dem BLS.</p>
 <p class="small">BLS 4.0 · ${item[1]} · ${original}</p>
 <label>Bezugsmenge<select id="bUnit" autocomplete="off">${Object.entries(modes).map(([m,t])=>`<option value="${m}" ${m===(entry?.mode||'ml')?'selected':''}>${t}</option>`).join('')}</select></label>
 <div id="bInputs">
 <label>B12 in µg<input id="bValue" type="text" inputmode="decimal" maxlength="12" placeholder="z. B. 0,38" autocomplete="off" value="${entry?.micrograms??''}"></label>
 <label id="bWeightLabel"><span id="bWeightText"></span><input id="bWeight" type="text" inputmode="decimal" maxlength="12" autocomplete="off" value="${entry&&['ml','portion'].includes(entry.mode)?entry.grams:''}"></label>
 </div>
 <p class="small" id="bHelp"></p>
 <p id="bSample" class="info" role="status"></p>
 <div class="links top"><button type="button" class="btn main" id="bSave" data-b-save="${i}" disabled>Für diese Zeile übernehmen</button><button type="button" class="btn" data-act="close">Abbrechen</button></div>
 </div>`)
 b12Preview()
 $('bUnit').focus()
}
function b12Preview(){
 const mode=$('bUnit').value,isLabel=Object.hasOwn(b12Basis,mode)
 $('bInputs').hidden=!isLabel
 $('bWeightLabel').hidden=mode==='g'
 $('bWeightText').textContent=mode==='ml'?'Gewicht von 100 ml in g':'Gewicht einer Portion in g'
 $('bHelp').textContent={
  ml:'Der Atlas rechnet in Gramm. Wiege 100 ml ohne Gefäß oder nutze eine belegte Gewichtsangabe. Milliliter und Gramm sind nicht automatisch gleich.',
  g:'Übernimm den Wert in Mikrogramm je 100 Gramm. Verwende keine Prozentangabe.',
  portion:'Trage B12-Menge und Gewicht derselben Etikettportion ein. Der Atlas rechnet auf die erfasste Grammmenge um.',
  unknown:'Eine fehlende Angabe auf der Packung bedeutet nicht null. Andere bekannte Beiträge ergeben dann eine Teilsumme.',
  bls:'Die eigene Angabe wird für diese Zeile entfernt. Der ursprüngliche BLS-Eintrag gilt wieder.'
 }[mode]
 const save=$('bSave'),[key,grams]=current()[day][+save.dataset.bSave]
 const entry=b12Entry(mode,$('bValue').value,$('bWeight').value)
 save.disabled=!entry
 const value=mode==='bls'?catalog.food[b12Base(key)][8]:entry?.per100
 const contribution=Materia.contribution(grams,value)
 $('bSample').textContent=!entry?'Bitte die Mengen als Zahlen eintragen. Das Bezugsgewicht muss größer als null sein.':value==null?'Der B12-Beitrag bleibt offen.':contribution==null?'Bitte anschließend eine gültige Grammmenge erfassen.':`${fmt(grams,3)} g liefern ${show(contribution,8)} Vitamin B12.`
 return entry
}
function b12Commit(i){
 if(!b12Set(current()[day][i],b12Preview()))return
 edited.add(customKey())
 $('overlay').close()
 $('dialogContent').replaceChildren()
 updateMeal()
 $('meal').querySelector('[data-b-edit="'+i+'"]').focus({preventScroll:true})
}

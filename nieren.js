// Redaktionelle Portionen. Nährwerte und Quellen kommen ausschließlich aus Materia.
// Bereits in der Erfassung vorhandene Stückgewichte haben Vorrang.
const renalGroups=['Alle','Obst','Gemüse','Beilagen & Brot','Hülsenfrüchte','Milch & Käse','Fleisch, Fisch & Ei','Nüsse & Snacks','Getränke']
const portionGroups=[
 [
  ['F110100','Apfel'],['F503100','Banane',120,'Banane ohne Schale'],['F130100','Birne',150,'Birne'],['F603100','Orange',150,'Orange ohne Schale'],
  ['F310100','Weintrauben',110],['F301100','Erdbeeren',110],['F304100','Heidelbeeren',110],['F514100','Kiwi',80,'Kiwi ohne Schale'],['F535100','Wassermelone',150],
  ['F201400','Aprikosen, getrocknet',30],['F504400','Datteln, getrocknet',30],['F840100','Rosinen',30]
 ],[
  ['G561100','Tomate'],['R161200','Tomaten, passiert',150],['R160000','Tomatenmark',15,'Esslöffel'],['F502100','Avocado',80],
  ['G520100','Gurke',110],['G620100','Möhre',110],['G543100','Paprika, rot',110],['K701100','Champignons, roh',110],
  ['G104100','Feldsalat',50],['G211100','Spinat, roh',50],['G210132','Spinat, gekocht',150],['G312100','Brokkoli, roh',110],
  ['G311132','Blumenkohl, gekocht',150],['G332132','Rosenkohl, gekocht',150],['G582100','Zucchini, roh',110]
 ],[
  ['K110132','Kartoffeln, geschält und gekocht',250],['K120134','Kartoffeln, mit Schale gekocht',250],['K420132','Süßkartoffeln, gekocht',250],
  ['X654042','Pommes frites',150],['C352032','Reis, gekocht',180],['E401032','Nudeln, gekocht',180],
  ['B121000','Roggenvollkornbrot'],['B511000','Weizenbrötchen',60,'Brötchen'],['B491000','Dinkelvollkornbrötchen'],['C133000','Haferflocken'],['X914133','Pizza Salami',300,'Pizza']
 ],[
  ['H730032','Rote Linsen, gekocht'],['G770432','Kichererbsen, gekocht',125],['G760132','Grüne Erbsen, gekocht',125],
  ['H742902','Kidneybohnen, Dose, abgetropft',125],['H861000','Tofu natur',125],['H960000','Hummus',40]
 ],[
  ['M111300','Vollmilch, 3,5 %'],['M1E3300','Joghurt, laktosefrei',150,'Becher'],['M713100','Magerquark',150],
  ['M402600','Gouda'],['M304600','Emmentaler',30,'Scheibe'],['M306400','Parmesan',15],['M032100','Mozzarella',60],
  ['M810600','Schmelzkäsezubereitung',30],['M710700','Frischkäsezubereitung',30]
 ],[
  ['V416162','Hähnchenbrust, aus dem Ofen',120],['Y332212','Schweineschnitzel, natur',120],['U010182','Rinderhack, gebraten',120],
  ['W140000','Salami',30],['W234000','Fleischwurst',30],['W211100','Bockwurst',100,'Wurst'],
  ['T410052','Lachs, gedünstet',120],['T121702','Thunfisch in Öl, abgetropft',120],['E111132','Ei, gekocht',60,'Ei ohne Schale']
 ],[
  ['H210100','Mandeln'],['H120100','Walnusskerne',25],['H250100','Pistazienkerne',25],['H110600','Erdnüsse, geröstet',25],
  ['H310100','Kürbiskerne',25],['H430100','Sonnenblumenkerne',25],['S570000','Bitterschokolade',25],['K280100','Kartoffelchips',30]
 ],[
  ['N110000','Trinkwasser',250,'Glas'],['N128000','Mineralwasser, still',250,'Glas'],['N410100','Kaffee, schwarz',200,'Tasse'],
  ['N630000','Schwarztee',200,'Tasse'],['F603600','Orangensaft',200,'Glas'],['F110600','Apfelsaft',200,'Glas'],['N330000','Cola',330,'Dose'],
  ['C660000','Haferdrink, ungesüßt'],['H841400','Sojadrink, angereichert'],['M2H7300','Milchshake mit Kakao',250,'Glas']
 ]
]
const renalFoods=portionGroups.flatMap((rows,j)=>rows.map(([code,label,grams,unit='Portion'])=>{
 const key=catalog.codes[code]
 if(!key||!(sizeHint[key]?.[1]||grams))throw Error('Portionsangabe prüfen · '+code)
 sizeHint[key]??=[unit,grams]
 return {code,key,label,group:j+1,g:sizeHint[key][1]}
}))
const renalSources={
 renalCooking:['National Kidney Foundation · Kalium und Zubereitung','https://www.kidney.org/kidney-topics/potassium-your-ckd-diet'],
 renalDgfn:['Deutsche Gesellschaft für Nephrologie · Hämodialyse, Ernährung und Trinkmenge','https://www.dgfn.eu/haemodialyse.html'],
 renalEra:['European Renal Association · Kalium in der Ernährung','https://www.era-online.org/wp-content/uploads/2026/07/ERN-handouts_potassium_enupdated-July-2026.pdf'],
 renalNkf:['National Kidney Foundation · Phosphor in Lebensmitteln','https://www.kidney.org/kidney-topics/phosphorus-and-your-ckd-diet'],
 renalPortion:['DGE · Ernährungskreis, Orientierungswerte für Portionen','https://www.dge.de/gesunde-ernaehrung/gut-essen-und-trinken/dge-ernaehrungskreis/']
}
Object.assign(src,renalSources)
const renalPortions=new Map()
const renalNames={30:'Kalium',53:'Phosphor'}
const renalLink=(i=30)=>jump(i===53?'phosphor-liste':'kalium-liste','Kalium und Phosphor · Lebensmittel nach Portion vergleichen')
function renalValues(item,g){
 const f=ensureFood(item.key)
 const amount=i=>f[i]==null?null:Materia.contribution(g,f[i])
 return {...item,grams:g,30:amount(30),53:amount(53)}
}
function renalList(order=30,per100=false,group=0,search='',edits=renalPortions){
 const text=search.trim().toLowerCase().replaceAll('kaese','käse')
 const hits=text?new Set(catalog.search(text)) : null
 const rows=renalFoods.filter(o=>(!group||o.group===group)&&(!hits||hits.has(o.key)||o.label.toLowerCase().includes(text)))
  .map(o=>renalValues(o,per100?100:edits.get(o.code)??o.g))
 const alpha=(a,b)=>a.label.localeCompare(b.label,'de')
 return rows.sort((a,b)=>order===0?alpha(a,b):Number(a[Math.abs(order)]==null)-Number(b[Math.abs(order)]==null)||Math.sign(order)*(b[Math.abs(order)]-a[Math.abs(order)])||alpha(a,b))
}
function renalMg(x,i){
 const n=x[i]
 return n===null?fieldGap(x.key,i):n===0?'0 mg':n<1?'&lt; 1 mg':'≈ '+fmt(n,0)+' mg'
}
function renalPreview(i){
 const list=renalList(i,false,0,'',new Map()).slice(0,3)
 return `<section class="renalMini"><h2>Welche Portionen liefern viel ${renalNames[i]}?</h2>
 <p class="small">Drei Beispiele aus meiner Auswahl. Die Menge bezieht sich auf den essbaren Anteil.</p>
 ${list.map(x=>`<div><span>${x.label} · ${x.g} g</span><strong>${renalMg(x,i)}</strong></div>`).join('')}
 <p>${renalLink(i)}</p></section>`
}
const renalGuidance=()=>`<section class="clinicalNote" id="renalGuide"><h2>Was gilt bei einer Nierenkrankheit?</h2>
 <p>Die Höhe des Balkens zeigt den Gehalt im Essen. Ob du deine Zufuhr ändern solltest, hängt von deiner Erkrankung und deiner Behandlung ab.</p>
 <p><b>Kalium.</b> Bei einer chronischen Nierenkrankheit (Stadien G3–G5) und früherer Hyperkaliämie oder erhöhtem Risiko empfiehlt KDIGO, besonders auf gut verfügbares Kalium zu achten. Das betrifft zum Beispiel Kaliumzusätze in verarbeiteten Produkten. Ein pauschales Obst- oder Gemüseverbot folgt daraus nicht. Besprich kaliumhaltigen Salzersatz vorher mit deinem Behandlungsteam.</p>
 <p><b>Zubereitung.</b> Beim Wässern und Kochen in reichlich Wasser kann ein Teil des Kaliums ins Wasser übergehen. Wenn du das Wasser anschließend weggießt, isst du diesen Anteil nicht mit. Die genaue Menge hängt von der Zubereitung ab. Ich ziehe deshalb keinen festen Prozentsatz ab.</p>
 <p><b>Phosphat.</b> Bei chronischer Nierenkrankheit und erhöhtem Phosphat kann eine Begrenzung sinnvoll sein. Die Evidenz dafür ist sehr unsicher. Phosphor aus Zusätzen wird meist leichter aufgenommen als aus Pflanzen. Achte etwa auf „Phosphat“ oder „Phosphorsäure“ in der Zutatenliste. Die Tabelle zeigt den gesamten Phosphor. Aus dem Wert lässt sich die zugesetzte oder aufgenommene Menge nicht ablesen.</p>
 <p><b>Bei Hämodialyse</b> hängen die Empfehlungen auch von der Behandlung und der verbliebenen Nierenfunktion ab. Lass dir erklären, welche Mengen für dich passen, bevor du Lebensmittelgruppen streichst.</p>
 ${kpRefs('kpKKidney','kpPKidney','renalDgfn','renalEra','renalCooking','renalNkf')}</section>`
function renalPage(order){
 return `<article class="read article renalPage"><h1>Kalium und Phosphor</h1>
 <p class="small">Die Tabelle zeigt Kalium und den Phosphatgehalt als Phosphor (P) in mg. Ob du etwas begrenzen solltest, hängt von deiner Nierenfunktion und Behandlung ab. ${cite('kpKKidney')} <button class="none" data-renav="renalGuide">Bei Nierenkrankheit ↓</button></p>
 <section class="renalTools" id="renalTools">
 <input id="renalQuery" type="search" aria-label="Lebensmittel suchen" autocomplete="off" placeholder="${renalFoods.length} Lebensmittel durchsuchen …">
 ${pick('Lebensmittelgruppe','renalGroup',renalGroups,0,true)}
 ${choices('Mengen vergleichen','renalUnit',[[0,'Pro Portion'],[1,'Pro 100 g']],0)}
 <p class="small">Tippe zum Sortieren auf die Spalte, für deine Portion auf den Namen.</p>
 <div class="spread small"><span id="renalStatus" role="status"></span><button class="none" data-renal-reset>Zurücksetzen</button></div></section>
 <div id="renalTable" data-order="${order}"></div>
 <button class="none" data-renav="renalTools">↑ Zur Suche und Sortierung</button>
 <h2>Welche Portion ist gemeint?</h2>
 <p>Deine Änderungen gelten nur für diese Liste. Ich verwende alltagsübliche Beispielmengen, etwa 30 g Gouda, 125 g gekochte Hülsenfrüchte und 250 g Kartoffeln. Als Orientierung nutze ich den DGE-Ernährungskreis und die Portionsangaben aus der Erfassung. Stückgrößen und Rezepturen variieren. Getränke sind hier gewogen. Die Auswahl ist keine Rangliste des Verzehrs in Deutschland.</p>
 <p>Zum Beispiel liefern 100 g getrocknete Aprikosen ${renalMg(renalValues(renalFoods.find(x=>x.code==='F201400'),100),30)} Kalium. Eine kleine Portion von 30 g enthält ${renalMg(renalValues(renalFoods.find(x=>x.code==='F201400'),30),30)}.</p>
 <p>${cite('renalPortion')} · ${jump('materia','Materia und der Bundeslebensmittelschlüssel 4.0')}</p>
 ${renalGuidance()}<div class="detailLinks">${kpLink(30)}${kpLink(53)}${jump('natrium','Natrium und Salz')}${jump('wasser','Wasser in Getränken und Speisen')}</div></article>`
}
function renalTable(rows,order,per100){
 if(!rows.length)return '<p class="hint">Kein Treffer in dieser Auswahl. Ändere die Gruppe oder kürze den Suchbegriff.</p>'
 const max=niceEnd(Math.max(1,...rows.flatMap(x=>[x[30],x[53]])))
 const heading=(i,label)=>{
  const current=Math.abs(order)===i,dir=i===0?'ascending':order>0?'descending':'ascending'
  return `<th scope="col" ${current?'aria-sort="'+dir+'"':''}><button data-renal-sort="${i}">${label} ${current?(dir==='descending'?'↓':'↑'):'↕'}</button></th>`
 }
 const cell=(x,i)=>`<td>${renalMg(x,i)}${x[i]==null?'':`<span class="renalBar r${i}" aria-hidden="true"><i style="width:${pct(100*x[i]/max)}"></i></span>`}</td>`
 return `<table class="renalFood"><caption>${per100?'Pro 100 g':'Pro Portion'} · Balken von 0 bis ${fmt(max,0)} mg</caption>
 <thead><tr>${heading(0,'Lebensmittel')}${heading(30,'Kalium')}${heading(53,'Phosphor')}</tr></thead>
 <tbody>${rows.map(x=>`<tr><th scope="row"><button data-renal-food="${x.code}">${x.label}<small>${!per100&&x.grams!==x.g?'Eigene Menge · ':''}${x.grams} g</small></button></th>${cell(x,30)}${cell(x,53)}</tr>`).join('')}</tbody></table>`
}
function positionRenalHeader(){
 const el=$('renalTable')
 if(!el)return
 const header=document.querySelector('header')
 const offset=window.getComputedStyle(header).position==='sticky'?header.getBoundingClientRect().height:0
 el.style.setProperty('--nav-height',offset+'px')
}
function updateRenal(order=Number($('renalTable').dataset.order)){
 const per100=+choice('renalUnit')===1
 const list=renalList(order,per100,+choice('renalGroup'),$('renalQuery').value)
 positionRenalHeader()
 $('renalTable').dataset.order=order
 $('renalTable').innerHTML=renalTable(list,order,per100)
 $('renalStatus').innerHTML=list.length+' von '+renalFoods.length+' · '+(order===0?'A bis Z':renalNames[Math.abs(order)]+'<span aria-hidden="true">'+(order<0?' ↑':' ↓')+'</span><span class="sortVoice">'+(order<0?' aufsteigend':' absteigend')+'</span>')
}
function renalDetails(code){
 const item=renalFoods.find(x=>x.code===code),g=renalPortions.get(code)??item.g
 showDialog(`<h2>${item.label}</h2><p>${safe(catalog.full[item.key][1])} · BLS 4.0 · ${code}</p>
 <label for="renalGrams">Deine Portion in Gramm</label><input id="renalGrams" type="number" min="1" max="5000" step="1" value="${g}" data-code="${code}">
 <p id="renalRead" aria-live="polite"></p><div class="detailLinks"><button class="btn main" id="renalSave" data-renal-save>In der Liste vergleichen</button><button class="none" data-renal-default="${item.g}">Beispielportion · ${item.g} g</button></div>
 <p class="small">Pro 100 g · Kalium ${renalMg(renalValues(item,100),30)} · Phosphor ${renalMg(renalValues(item,100),53)}. Ich rechne mit den ungerundeten Werten.</p>
 ${['K','P'].map(k=>`<p class="small">${k} · ${safe(catalog.component(code,k).source||'Herkunft offen')}</p>`).join('')}`)
 updateRenalDetails()
 $('renalGrams').focus()
}
function updateRenalDetails(){
 const el=$('renalGrams'),g=el.valueAsNumber,ok=Number.isInteger(g)&&g>=1&&g<=5000
 $('renalSave').disabled=!ok
 if(!ok){$('renalRead').textContent='Gib eine ganze Zahl zwischen 1 und 5.000 g ein.';return}
 const x=renalValues(renalFoods.find(r=>r.code===el.dataset.code),g)
 $('renalRead').innerHTML=`<b>Kalium ${renalMg(x,30)} · Phosphor ${renalMg(x,53)}</b>`
}
function renalAction(d){
 if(d.renav)jumpWithin(d.renav)
 if(d.renalSort!==undefined){
  const n=+d.renalSort
  updateRenal(n&&+$('renalTable').dataset.order===n?-n:n)
  if($('renalTable').getBoundingClientRect().top<0)jumpWithin('renalTable')
  $('renalTable').querySelector('[data-renal-sort="'+n+'"]').focus({preventScroll:true})
 }
 if(d.renalFood)renalDetails(d.renalFood)
 if(d.renalDefault){$('renalGrams').value=d.renalDefault;updateRenalDetails()}
 if('renalSave' in d){
  const el=$('renalGrams'),code=el.dataset.code
  renalPortions.set(code,el.valueAsNumber)
  $('overlay').close()
  $('renalUnit').querySelector('input[value="0"]').checked=true
  updateRenal()
  $('renalTable').querySelector('[data-renal-food="'+code+'"]').focus()
 }
 if('renalReset' in d){
  renalPortions.clear()
  $('renalQuery').value=''
  for(const id of ['renalUnit','renalGroup'])$(id).querySelector('input[value="0"]').checked=true
  updateRenal(active==='phosphor-liste'?53:30)
 }
}

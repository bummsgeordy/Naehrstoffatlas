// Optionaler Integrationstest. Liest zwei bereits erzeugte Websites, ohne Import oder Netz.
'use strict'
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const args=process.argv.slice(2),staged=args.includes('--uebergang')
const atlas=__dirname,foodie=path.resolve(args.find(v=>v!=='--uebergang')||path.join(atlas,'../Foodie'))
const read=(dir,file)=>fs.readFileSync(path.join(dir,file),'utf8')
const {JSDOM}=require(require.resolve('jsdom',{paths:[foodie]}))
const sha=data=>require('node:crypto').createHash('sha256').update(data).digest('hex')
const {quelle,lebensmittel,spalten}=require(path.join(foodie,'src/materia/daten.cjs'))
const rows=lebensmittel().filter(f=>f.code),{index,manifest}=quelle()
// Der strikte Abgleich bleibt unverändert. Im Übergang nur den bekannten, gepinnten Altstand zulassen.
// Der 97er-Rohdatenauszug wird zusätzlich mit dem neuen Reader im Speicher ausgewertet.
const changed=[],target=JSON.parse(read(atlas,'materia/manifest.json'))
const stand=read(foodie,'src/materia/stand/manifest.json')
for(const [file,hash] of Object.entries(target.sha256))assert.equal(sha(read(atlas,'materia/'+file)),hash,file)
assert.equal(target.references,'2026-12-28.1')
assert.equal(target.version,'0.9.1-local')
const stagedIndex=staged?require('node:vm').runInNewContext(read(atlas,'materia/lebensmittel.js')+'\n;BLSIndex(raw)',{raw:JSON.parse(read(foodie,'src/materia/stand/bls.json'))}):null
if(staged){
 assert.equal(manifest.version,'0.8.0-local')
 assert.equal(sha(stand),'82eab6887f9282c4a00245a8adef057cf258cc1f251edb7c35f036272ad15d16')
 assert.equal(sha(read(foodie,'src/materia/stand/rechner.js')),manifest.sha256['rechner.js'])
 assert.equal(manifest.rules,'2026-12-23-prototyp-r6')
 assert.equal(target.rules,'2026-12-28-prototyp-r7')
 // Die Katalogversion ist inzwischen separat. Geprüfte Übergangsstände fest binden.
 assert.equal(sha(read(atlas,'materia/manifest.json')),'7709372e77b35f3d50543ba62a3c1de16b35d85afe063a37e1731bcbe562606f')
 for(const name of ['bls.js'])assert.equal(manifest.sha256[name],target.sha256[name],name)
}else for(const file of ['manifest.json','rechner.js','lebensmittel.js','umwelt.cjs','bereiche.cjs','agribalyse.js','agribalyse.json','zuordnung-fr.json'])
 assert.equal(read(atlas,'materia/'+file)===read(foodie,'src/materia/stand/'+file),true,file)
if(!staged){
 const {umwelt,auswahl}=require(path.join(foodie,'src/materia/daten.cjs'))
 const env=umwelt(auswahl())
 assert.equal(lebensmittel().filter(f=>env.lookup(f.id)).length,65)
 assert.equal(lebensmittel().filter(f=>env.lookup(f.id)?.table7).length,27)
 assert.ok(!read(atlas,'index.html').includes('ifeu-2020-foodie'),'Foodie-Datensatz gehört nicht in die Atlas-App')
}
const errors=[]
function fixture(html,url,script,marker,probe){
 const page=new JSDOM(html,{url,runScripts:'outside-only',pretendToBeVisual:true})
 const w=page.window
 w.HTMLElement.prototype.scrollIntoView=w.scrollTo=w.scrollBy=()=>{}
 w.matchMedia=()=>({matches:false,addEventListener(){}})
 w.addEventListener('error',e=>errors.push(e.message))
 assert.ok(script.includes(marker),'Testanschluss prüfen · '+marker)
 w.eval(script.replace(marker,';window.probe={'+probe+'};'+marker))
 return w
}
const html=read(atlas,'index.html')
const a=fixture(html,'https://atlas.invalid/#erfassen',html.split('<script>')[1].split('</script>')[0],
 '\nrender()\n','Materia,materiaCell,materiaIndex,environmentExample,trainingModel,catalog,BLS,refs,defaults,sum,amount,analysis,csvRows,suppComponents,packAdvice,meatAnswer,meatChapters,sweetenerAnswer,kreatinAnswer,profile:()=>p,plan(list,pro){example=false;manual=false;week=false;expert=pro;current()[0]=list.map(([code,g])=>[catalog.codes[code],g,0])}')
const f=fixture(read(foodie,'grundlagen-eiweiss.html'),'https://foodie.invalid/grundlagen-eiweiss.html',
 read(foodie,'foodie.js'),'function dailyEnergy(profile){','Materia,dailyEnergy,totalFx,find'+(staged?'':',agFR,foodDomains,pfData'))
const A=a.probe,F=f.probe
if(!staged){
 // Lokaler Abgleich. Keine Markenangaben, Rezepturen oder Nutzereingaben in die andere App kopieren.
 const packets=JSON.parse(read(foodie,'src/etikett/alltag.json'))
 const labels=require(path.join(foodie,'src/etikett/rechnen.cjs'))(F.Materia)
 const generated=read(foodie,'alltag-etikett.html')
 const portion=(id,option=0)=>packets.supplements.find(x=>x.id===id).portions[option][1]
 const asEntry=(values,count=1)=>A.suppComponents({count,values,overlap:'add'}).qty
 const oil=portion('fish'),mg=portion('depot',1),oilEntry=asEntry({oil:oil.oil,epa:oil.epa,dha:oil.dha,b6:oil.b6,folAcid:oil.folic})
 assert.equal(oilEntry[60],labels.daily([oil]).long)
 assert.equal(asEntry({oil:oil.oil})[60],undefined)
 assert.equal(oilEntry[49]*2+asEntry({b6:mg.b6})[49],labels.daily([portion('fish',1),mg]).b6)
 const combo=labels.daily([portion('liquid',1),portion('d')])
 const d=asEntry({d:portion('liquid',1).d})[31]+asEntry({iu:1000})[31]
 assert.equal(d,combo.d)
 assert.equal(A.Materia.vitaminDIU(d),combo.iu)
 const examples=[[A.packAdvice(),'praeparate','wissen-praeparate'],[A.kreatinAnswer(),'kreatin','faq-kreatin'],[A.sweetenerAnswer(),'getraenke','faq-suessstoffe'],[A.meatAnswer(),'aufschnitt','faq-fleischersatz']]
 for(const [text,anchor,back] of examples){
  assert.ok(text.includes('https://foodie.engert.me/alltag-etikett.html#'+anchor))
  assert.ok(generated.includes('id="'+anchor+'"'))
  if(back==='faq-kreatin')assert.ok(read(foodie,'foodie.js').includes("link('faq-kreatin'"))
  else assert.ok(generated.includes('https://naehrstoffatlas.engert.me/#'+back))
  assert.ok(html.includes("'"+back+"'"))
  for(const entry of packets.supplements)assert.ok(!text.includes(entry.name))
 }
 const drink=packets.drinks.find(row=>row.id==='cola')
 assert.ok(A.sweetenerAnswer().includes(labels.scale({sugar:drink.sugar},500).sugar+' g Zucker'))
 const snack=A.meatAnswer()
 const foodJs=read(foodie,'foodie.js')
 const foodGroup=group=>packets.meat.find(item=>item.group===group)
 const salt=[...foodGroup('Aufschnitt').products].map(row=>row.per100.salt)
 assert.equal(salt[0],salt[1])
 for(const name of ['Aufschnitt','Steak']){
  const {portion,products}=foodGroup(name)
  const [plant,animal]=products.map(row=>labels.scale(row.per100,portion))
  const table=snack.split('<h2>'+name+' ·')[1].split('</table>')[0]
  assert.ok(table.includes('Je '+portion+' g'))
  for(const [key,title] of [['sat','Gesättigtes Fett'],['salt','Salz'],['protein','Eiweiß']]){
   const rounded=value=>value.toFixed(value>=10?0:value<.5&&name==='Steak'?2:1).replace('.',',')
   assert.ok(table.includes('>'+title+'</th><td>'+rounded(plant[key])+' g</td><td>'+rounded(animal[key])+' g</td>'),name+' · '+title)
  }
 }
 assert.equal(packets.meat.length,7)
 assert.equal(new Set(packets.meat.map(x=>x.anchor)).size,7)
 const meatText=[snack,...A.meatChapters.map(row=>row[4]())].join(' ')
 for(const {group,anchor,products,atlas:[route,question]} of packets.meat){
  const chapter=A.meatChapters.find(([key])=>key===route)
  assert.ok(chapter&&chapter[1]===question,group+' · Frage')
  assert.ok(chapter[4]().includes('https://foodie.engert.me/alltag-etikett.html#'+anchor+'"'),group+' · Direktlink')
  assert.ok(foodJs.includes(anchor)&&foodJs.includes(route),group+' · Rückweg')
  for(const {name,url} of products){
   assert.ok(!meatText.includes(name.split(' · ')[0]+' · ')&&!meatText.includes(url),group+' · Markentrennung')
  }
 }
 const schnitzel=foodGroup('Schnitzel')
 const carbs=labels.scale(schnitzel.products[0].per100,schnitzel.portion).carbs
 assert.ok(meatText.includes(Math.round(carbs)+' g Kohlenhydrate</b>'))
 for(const {per100:p} of foodGroup('Hack').products.slice(0,2)){
  const show=x=>x.toLocaleString('de-DE')
  assert.ok(meatText.includes(show(p.protein)+' g Eiweiß, '+show(p.sat)+' g gesättigtes Fett und '+show(p.salt)+' g Salz'))
 }
 console.log('Etiketten · Präparate, Zucker, Aufschnitt und Steak, Hack und Panade, sieben direkte Hin- und Rückwege geprüft')
 const e=A.environmentExample
 assert.ok(!html.includes('agribalyse-4-synthese/raw'),'Vollständiger Auszug ist nur für Foodie nötig')
 assert.deepEqual({...e.versions},{...F.foodDomains})
 const fr=F.agFR,pair=fr.compare(38205,e.grams,'carbon')
 assert.equal(fr.get(38205).bls,'G561100')
 assert.equal(fr.current,target.domains.environment.active)
 assert.equal(pair.newer.total,e.total)
 assert.equal(pair.older.total,e.previous)
 assert.equal(pair.newer.shares[0],e.farming)
 const mapping=JSON.parse(read(atlas,'materia/zuordnung-fr.json'))
 for(const {food:id,status} of mapping.links){
  const r=F.pfData(id,100)
  assert.equal(fr.get(id).status,status)
  for(const key of ['carbon','water','mj','eut','marine']){
   assert.equal(r[key],status==='detail'?null:fr.portion(id,100,key,'4.0').total)
   assert.equal(fr.compare(id,100,key)===null,status==='detail')
  }
 }
 for(const {food:id,note} of mapping.withoutModel){
  assert.equal(fr.reason(id),note)
  assert.equal(fr.portion(id,100,'carbon'),null)
 }
 assert.equal(mapping.links.length,70)
 assert.equal(mapping.withoutModel.length,27)
 console.log('Umwelt · drei identische Bereichsstände, Tomaten in beiden Ausgaben, 70 Zuordnungen, 350 Portionsfelder und 27 begründete französische Lücken')
}
const send=(w,el,v)=>{
 assert.ok(el)
 if(el.type==='radio')el.checked=true
 else if(el.type==='checkbox')el.checked=v
 else el.value=v
 for(const event of ['input','change'])el.dispatchEvent(new w.Event(event,{bubbles:true}))
}
const setA=(k,v)=>send(a,a.document.querySelector('input[name="'+k+'"][value="'+v+'"]')||a.document.getElementById(k),v)
const setF=(k,v)=>send(f,f.document.getElementById('fx'+k),v)
const output=(w,id)=>w.document.getElementById(id)?.textContent||''
const digits=str=>Number(str.replace(/\D/g,''))
const shownF=()=>{
 const kcal=digits(output(f,'prDaily'))
 // Seit Foodie 97beca4 wird die Schätzung innerhalb derselben Seite weitergereicht.
 if(f.foodieDay){
  const day=f.foodieDay.get()
  assert.equal(day.valid,kcal>0)
  assert.equal(day.kcal,kcal||null)
  if(!day.valid)assert.equal(day.lo,null)
 }
 return kcal
}
const shownA=()=>digits(output(a,'calc').match(/[\d.]+\s*kcal/)?.[0]||'')
const near=(x,y)=>assert.ok(Number.isFinite(x)&&Number.isFinite(y)&&Math.abs(x-y)<1e-8,`${x} ≠ ${y}`)
// Lokale Gegenprobe der in Foodie gebauten Rezepte. Nur BLS-Anteile vergleichen.
// Andere Zutaten bleiben in Foodie und begründen niemals eine vollständige Atlas-Summe.
function checkRecipes(){
 const {index:extra}=require(path.join(foodie,'src/materia/daten.cjs')).rezeptQuelle()
 const codes=new Map(rows.map(r=>[String(r.id),r.code]))
 const book=fixture(read(foodie,'alltag-kochbuch.html'),'https://foodie.invalid/alltag-kochbuch.html',
  read(foodie,'foodie.js'),'window.cookBalance=','recipes,foods,more,balancePortion')
 try{
  const {recipes,foods,more,balancePortion}=book.probe
  const fields={kcal:['ENERCC',3],protein:['PROT625',4],carbs:['CHO',5],fat:['FAT',6],
   fiber:['FIBT',7],sugar:['SUGAR',12],sat:['FASAT',13],salt:['NACL',28]}
  const ingredients=Object.entries(more).filter(([,v])=>v.code)
  assert.equal(ingredients.length,18)
  for(const [id,item] of ingredients){
   const c=item.code
   assert.ok(!codes.has(id)&&!Object.hasOwn(index.codes,c),id)
   codes.set(id,c)
   for(const header of A.BLS.headers){
    const key=header.split(' ')[0]
    assert.equal(JSON.stringify(A.catalog.component(c,key)),JSON.stringify(extra.component(c,key)),c+' '+key)
   }
   for(const [field,[key]] of Object.entries(fields))
    assert.equal(item[field],A.catalog.component(c,key).value,c+' '+key)
  }
  assert.equal(recipes.length,35)
  let full=0,known=0,other=0,partial=0
  for(const r of recipes){
   const lines=r.nodes.flatMap(n=>n.add)
   const part=lines.filter(([id])=>codes.has(id))
   known+=part.length
   other+=lines.length-part.length
   if(lines.length===part.length)full++
   for(const factor of [.5,1,2]){
    const scaled=part.map(([id,g,...rest])=>[id,g*factor,...rest])
    const food=balancePortion({...r,nodes:[{add:scaled}]})
    const atlasSum=A.sum(scaled.map(([id,q])=>{
     assert.equal(foods[id].unit,['whipping','lemonjuice'].includes(id)?'ml':'g')
     return [A.catalog.codes[codes.get(id)],q,0]
    }),1)
    for(const [key,[,column]] of Object.entries(fields)){
     const gap=atlasSum.gaps[column].size>0
     assert.equal(gap,food[key]===null,r.id+' '+key)
     if(gap)partial++
     near(atlasSum.t[column],gap?food[key+'Part']:food[key])
    }
   }
  }
  assert.deepEqual({full,known,other,partial},{full:18,known:306,other:37,partial:30})
  console.log('Kochbuch · 18 × 138 Komponenten, 144 Felder, 306 von 343 Zutatenzeilen. 35 Rezepte × 3 Größen × 8 Werte für die BLS-Anteile, davon',partial,'Teilsummen.')
 }finally{book.close()}
}
const profile={age:40,kg:70,cm:175}
try{
 assert.equal(A.Materia.version,staged?target.version:manifest.version)
 assert.equal(F.Materia.version,manifest.version)
 assert.equal(A.BLS.version,manifest.dataVersion)
 assert.equal(rows.length,97)
 assert.equal(A.BLS.headers.length,138)
 assert.equal(A.catalog.revision,target.corrections.id)
 assert.equal(A.materiaIndex.version,target.references)
 for(const sex of [0,1]){
  for(const [id,org,type,v] of [['sodium','R','AI',1500],['sodiumPrevent','R','CDRR',2300],
    ['manganese','F','AS',sex?2.8:2.5],['chromium','R','Hinweis',undefined],['chloride','R','offen',undefined]]){
   const cell=A.materiaCell(id,org,sex)
   assert.equal(cell.type,type)
   assert.equal(cell.value,v)
  }
 }
 if(!staged){
  assert.equal(Object.keys(spalten).length,38)
  assert.equal(index.revision,A.catalog.revision)
  assert.equal(manifest.references,A.materiaIndex.version)
  checkRecipes()
 }
 const height=a.document.getElementById('atlasHeightCm')
 assert.ok(height&&height.closest('label').textContent.includes('Körpergröße in cm'))
 for(const cm of [160,150,129,'',221,175]){
  setA(height.id,cm)
  assert.equal(A.profile().cm,cm===''?null:cm)
  if(cm>=130&&cm<=220){
   near(A.Materia.calc(A.profile()).bmi,700000/(cm*cm))
   assert.ok(output(a,'calc').includes((700000/(cm*cm)).toLocaleString('de-DE',{maximumFractionDigits:1})+' kg/m²'))
  }else assert.match(output(a,'calc'),/Größe/)
 }
 for(const group of ['female','male']){
  const sex=Number(group==='female')
  setA('sex',1-sex);setF('Sex',sex)
  for(const activity of [0,1,2,3]){
   setA('activity',activity);setF('Activity',activity)
   const left=A.Materia.calc(A.profile())
   assert.equal(shownA(),left.kcal)
   assert.equal(A.Materia.normalized(A.profile()).referenceGroup,group)
   // Foodie erfasst Sport seit af8b1d9 über ein Kontrollkästchen. Der PAL enthält ihn bereits.
   assert.equal(f.document.getElementById('fxTraining').type,'checkbox')
   assert.equal(F.dailyEnergy({...profile,sex,activity,training:2}),null)
   for(const training of [0,1]){
    setF('Training',training)
    setA('training',training===1)
    if(training===1){
     assert.equal(shownA(),left.kcal)
     assert.deepEqual(Array.from(A.refs(4)[0].x),[84,140])
     setA('splitSport',true)
    }
    const right=F.dailyEnergy({...profile,sex,activity,training})
    const atlasDay=A.trainingModel(A.profile())
    near(atlasDay.raw,right.raw)
    assert.equal(shownA(),shownF())
    assert.equal(atlasDay.open,training===1)
    if(training===1){
     assert.deepEqual(Array.from(A.refs(4)[0].x),[84,140])
     setA('netWeek',2100)
     assert.equal(shownA(),shownF()+300)
     setA('netWeek','')
    }
    near(left.rest,right.rest)
    assert.equal(shownF(),right.kcal)
    assert.equal(left.raw,right.raw)
    if(f.foodieDay){
     assert.equal(f.foodieDay.get().lo,training===1?84:56)
     assert.equal(f.foodieDay.get().hi,training===1?140:56)
    }
   }
  }
  setA('training',0);setA('activity',2);setF('Activity',2);setF('Training',1)
  near(A.Materia.calc(A.profile()).raw,F.dailyEnergy({...profile,sex,activity:2,training:1}).raw)
  assert.equal(shownA(),shownF())
  if(group==='female')assert.equal(shownF(),2550)
  setF('Training',0);setF('Activity',0);setA('activity',0)
  for(const age of [64,65,95,96,'',40]){
   setA('age',age);setF('Age',age)
   if(!age||age>95)assert.equal(shownA(),0)
   if(!age){assert.equal(shownF(),0);continue}
   assert.equal(output(f,'fxProtein').includes(staged?'bisherigen Foodie':'außerhalb des Eingabebereichs des Nährstoffatlas'),age===96)
   if(age===96){assert.ok(shownF()>0);continue}
   assert.equal(shownA(),shownF())
   if(age===40)assert.equal(shownA(),sex?1980:2320)
   const [D,E]=A.refs(4,2000),prot=F.Materia.protein(70,age)
   assert.equal(D.x,age<65?56:70);near(E.x,58.1)
   assert.equal(prot.dge,D.x);assert.equal(prot.efsa,E.x)
   const visible=[...f.document.querySelectorAll('#fxProtein .prLine b')].map(e=>digits(e.textContent))
   assert.deepEqual(visible.slice(0,2),[D.x,Math.round(E.x)])
   if(f.foodieDay)assert.equal(f.foodieDay.get().lo,D.x)
  }
 }
 if(!staged){
  for(const [age,cm,kg,training] of [[40,175,45,0],[65,175,60,0],[40,130,220,0],[65,180,64.8,0],[65,175,70,1],[40,160,64,0],[40,160,76.8,0],[65,165,92,0]]){
   for(const sex of [0,1]){
    setA('sex',sex);setF('Sex',1-sex)
    setA('age',age);setF('Age',age)
    setA(height.id,cm);setF('Height',cm)
    setA('kg',kg);setF('Mass',kg)
    setA('training',!!training);setF('Training',!!training)
    const protein=A.refs(4,2000),text=output(f,'fxProtein')
    const bmi=kg*10000/(cm*cm)
    if(bmi<18.5||bmi>60||age>=65&&bmi<20){
     assert.equal(protein.length,0);assert.equal(shownA(),0);assert.equal(shownF(),0)
     if(bmi<16)assert.match(text,/zeitnah ärztlich/)
    }else if(bmi>=30){
     assert.equal(protein[0].t,'adjusted')
     assert.ok(text.includes('Atlas-Modell'))
     for(const r of protein.slice(0,2))assert.ok(text.includes(Math.round(r.x)+' g'),text)
     assert.equal(shownF(),0)
    }else if(bmi>=25){
     assert.equal(protein.length,0);assert.match(text,/kein pauschales/)
    }else{
     assert.equal(shownA(),shownF());assert.equal(f.foodieDay.get().lo,Math.round(protein[0].x))
     assert.equal(f.foodieDay.get().hi,f.foodieDay.get().lo)
    }
   }
  }
  setA('age',40);setF('Age',40);setA('kg',70);setF('Mass',70);setA(height.id,175);setF('Height',175)
 }
 setF('Risk',true);assert.equal(shownF(),0);setF('Risk',false)
 setA('kidney',true);setA('sarc',true)
 assert.equal(A.refs(4,2000).length,0)
 assert.match(A.csvRows().find(r=>r[0]==='Protein')[2],/KDIGO.*ESPEN/)
 setA('sarc',false);setA('kidney',false)
 const byCode=Object.fromEntries(rows.map(r=>[r.code,r.id]))
 const total=(list,k)=>F.totalFx(list.map(([c,g])=>[byCode[c],g]),k)
 for(const row of rows){
  const c=row.code
  assert.equal(F.find(row.id).code,c)
  for(const header of A.BLS.headers){
   const key=header.split(' ')[0],left=A.catalog.component(c,key),right=index.component(c,key)
   assert.ok(left&&right)
   assert.equal(JSON.stringify(left),JSON.stringify(staged?stagedIndex.component(c,key):right),c+' '+key)
   if(left.revision)changed.push(c+' '+key)
   if(left.limitedSum){
    assert.equal(c+' '+key,'R258100 AAE9')
    assert.equal(left.value,left.raw)
    if(staged)assert.deepEqual(JSON.parse(JSON.stringify({...right,limitedSum:true})),JSON.parse(JSON.stringify(left)))
   }else if(staged&&JSON.stringify(left)!==JSON.stringify(right)){
    assert.equal(left.raw,right.raw,c+' '+key)
    assert.ok(left.revision,c+' '+key)
    assert.notEqual(left.value,right.value,c+' '+key)
   }
  }
  for(const [name,i] of [['b2',9],['fol',29]]){
   const value=A.catalog.food[A.catalog.codes[c]][i],v=total([[c,150]],name)
   if(value===null)assert.equal(v,null,c+' '+name)
   else near(v,A.Materia.contribution(150,value))
  }
  for(const [k,[field]] of Object.entries(spalten)){
   const cell=(staged?index:A.catalog).component(c,field)
   // Die beiden langkettigen Fettsäuren gibt Foodie in Milligramm aus.
   const omega=['F20:5CN3','F22:6CN3'].includes(field)
   const value=omega&&cell.value!==null?Number((cell.value*1000).toFixed(6)):cell.value
   if(!staged&&cell.revision)assert.equal(F.find(row.id).revision[k],cell.revision.chapter)
   assert.equal(F.find(row.id)[k],value,c+' '+k)
   assert.equal(total([[c,150]],k),A.Materia.contribution(150,value))
  }
 }
 const apple=[['F110100',150]],salt=['R114000',1]
 assert.equal(total(apple,'e'),87)
 assert.equal(total([salt],'fe'),null);assert.equal(total([salt],'e'),0)
 function verify(list,status,reason){
  let base
  for(const pro of [false,true]){
   A.plan(list,pro)
   const s=A.sum(),html=A.analysis(),csv=A.csvRows()
   assert.doesNotMatch(html,/NaN|undefined|Infinity/)
   if(base)assert.deepEqual(csv,base)
   base=csv
   if(reason)assert.ok(html.includes(reason))
   for(const [i,k,label] of [[3,'e','Energie'],[4,'p','Protein'],[28,'s','Kochsalz'],[36,'fe','Eisen'],[10,'ca','Calcium'],[9,'b2','Vitamin B2'],[29,'fol','Folat']]){
    const live=total(list,k)
    // Nur der Eintrag H742132 aus den Salztests hat eine berichtigte Energie.
    const delta=staged&&k==='e'?list.reduce((d,[code,g])=>d+(code==='H742132'?g/100*(126.4-129):0),0):0
    const v=live===null?null:live+delta,r=csv.find(x=>x[0]===label)
    if(v===null){assert.ok(s.gaps[i].size);assert.match(r[3],/Offen|Teilsumme/)}
    else{near(s.t[i],v);assert.equal(s.gaps[i].size,0)}
    if(i===28&&status)assert.equal(r[3],status)
   }
  }
 }
 verify(apple);verify([salt])
 for(const code of ['H130100','H430100','H120100','H742132']){
  const cell=index.component(code,'NACL')
  assert.equal(cell.status,'unquantified-sodium')
  const bean=code==='H742132',reason=bean?'Bestimmungsgrenze':'Nachweisgrenze'
  assert.equal(cell.dependency.raw,bean?'<LOQ':'<LOD')
  if(bean)assert.equal(cell.raw,.0012)
  verify([[code,100]],'Offen',reason)
  verify([salt,[code,30]],'Teilsumme',reason)
  near(A.sum().t[28],total([salt],'s'))
  verify([salt,[code,0]])
  assert.equal(total([salt,[code,0]],'s'),total([salt],'s'))
 }
 if(!staged){
  const almonds=['H210100',25],lettuce=['G103100',110]
  assert.equal(total([almonds],'ca'),63.5)
  assert.equal(total([lettuce],'phe'),null)
  assert.equal(A.catalog.component(lettuce[0],'PHE').status,'pending')
  assert.equal(F.find(byCode[lettuce[0]]).flags.phe,'pending')
  verify([almonds])
  verify([lettuce])
  for(const [code,field] of [['H960000','vln'],['M711100','cys']]){
   assert.equal(total([[code,100]],field),null)
   assert.equal(F.find(byCode[code]).flags[field],'pending')
   verify([[code,100]])
  }
  for(const code of ['B491000','H742100','H742132','H742902','H750100']){
   verify([[code,150],almonds,lettuce])
  }
 }
 assert.deepEqual(errors,[])
 const expected=['H210100 CA','G103100 PHE','G103100 AAE9','H960000 VAL','H960000 AAE9','M711100 CYSTE',...['B491000','H742100','H742132','H742902','H750100'].flatMap(c=>[c+' ENERCJ',c+' ENERCC'])]
 assert.deepEqual(changed.sort(),expected.sort())
 if(staged){
  console.log('Übergangsprüfung · Foodie verwendet noch Materia '+manifest.version+'. Bestätigte Abweichungen vor Übernahme:',changed.join(', '))
  console.log('Nur im Speicher · nach Projektion mit '+target.version+' sind 97 × 138 Komponenten gleich.')
 }else console.log('OK · zwei Formularmodule, 8 Grundprofile, 16 Kombinationen mit und ohne Sport, 8 gesperrte Altwerte, 2 PAL-Gleichwerte, Alter, Sperren, 97 × 138 Komponenten, 3.686 Foodie-Felder mit Portion, 194 B2-/Folatportionen, 12 frühere Korrekturen, 4 zusätzliche Aussetzungen, Pfeffer-Hinweis und 21 Lebensmittelprüfungen in beiden Ansichten und CSV.')
}finally{a.close();f.close()}

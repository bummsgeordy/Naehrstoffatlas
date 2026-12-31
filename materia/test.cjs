const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm')
const assert=require('node:assert/strict')
const files=['rechner.js','referenzen.js','vergleich.js','regeln.js','bls.js','auswahl.js','lebensmittel.js']
const script=files.map(f=>fs.readFileSync(path.join(__dirname,f),'utf8')).join('\n')
const {Materia:M, rules,lesson,db,BLS,BLSIndex,index,more,cell}=vm.runInNewContext(script+'\n;({Materia,rules:materiaRules,lesson:materiaLessonRules,index:materiaIndex,more:materiaMore,cell:materiaCell,db:BLSIndex(BLS,quick),BLS,BLSIndex})')
const manifest=require('./manifest.json')
require('./test-umwelt.cjs')
assert.equal(M.version,manifest.version)
assert.equal(index.version,manifest.references)
assert.equal(index.version,'2026-12-28.1')
assert.equal(BLS.version,manifest.dataVersion)
assert.equal(db.component('F110100','ENERCC').unit,'kcal')
assert.equal(db.component('F110100','VITD').unit,'µg')
assert.equal(db.component('F556100','NACL').title,'Kaktusfeige roh')
const base={age:40,kg:70,cm:175,sex:0,activity:0,iron:0,phytate:0}
for(let sex of [0,1]) for (let activity of [0,1,2,3]){
 let p={...base,sex,activity}
 const atlas=M.calculate(M.normalized(p))
 const food=M.calculate(M.normalized({...p,sex:1-sex,training:0},'foodie'))
 assert(atlas.ok&&food.ok)
 assert.equal(atlas.raw,food.raw)
 assert.equal(atlas.kcal,food.kcal)
 for(const training of [0,1]){
  const day=M.foodieEnergy({...p,sex:1-sex,training})
  assert.equal(day.raw,atlas.raw)
  assert.equal(day.kcal,atlas.kcal)
  assert.equal(day.foodie,undefined)
 }
 if(!activity)assert.equal(atlas.kcal,[1980,2320][sex])
 assert.equal(atlas.bmi.toFixed(1),'22.9')
}
// Foodie darf nur die Eingabegrenzen seines Rechners erweitern, nie den Bereich des Atlas.
const foodie={...base,sex:0,training:0}
for(const [age,cm,kg,kcal] of [[96,175,70,2050],[110,120,30,1350],[40,221,105,2870],[40,129,34,1750],[40,210,221,4690],[40,230,300,5940]]){
 const p={...foodie,age,cm,kg}
 const result=M.foodieEnergy(p)
 assert.equal(result.foodie,true)
 assert.equal(result.kcal,kcal)
 assert.equal(M.foodieEnergy({...p,training:1}).raw,result.raw)
 assert.equal(M.calculate({...M.normalized(p),foodie:true},M.foodieBounds).ok,false)
 assert.equal(M.calc(p),null)
 assert.equal(M.adjustedProteinWeight(p),null)
}
for(const change of [{age:18},{age:111},{age:96.5},{kg:29.9},{kg:300.1},{cm:119},{cm:231},{age:'96'},{sex:''},{activity:'0'},{activity:4},{training:2}]){
 assert.equal(M.foodieEnergy({...foodie,...change}),null)
}
assert.ok(Object.isFrozen(M.foodieBounds)&&Object.values(M.foodieBounds).every(Object.isFrozen))
assert.ok(Object.isFrozen(M.activityFactors))
assert.equal(M.restingEnergy({ageYears:40,weightKg:70,referenceGroup:'female'}),M.calc(base).rest)
assert.equal(M.restingEnergy({ageYears:40,weightKg:70}),null)
assert.equal(M.calculate({...M.normalized(base),training:'example'}).ok,false)
assert.equal(M.calculate(M.normalized({...base,training:1},'foodie')).scope,'Alltag ohne Training')
assert.equal(M.valid({...base,age:18}),false)
assert.equal(M.valid({...base,kg:null}),false)
assert.equal(M.contribution(150,db.food[db.codes.F110100][3]),87)
assert.equal(M.contribution(50,null),null)
assert.equal(M.contribution(50,0),0)
assert.equal(M.protein(70,64).dge,56)
assert.equal(M.protein(70,65).dge,70)
assert.equal(M.protein(70,65).type,'est')
assert.equal(rules(7,2000,{...base,diabetes:true})[1].x,28)
assert.equal(rules(7,2500,{...base,diabetes:true})[1].x,35)
const type2={...base,diabetes:true}
for(const [energy,density] of [[1200,18],[2000,30],[2500,37.5],[3200,48],[0,null],[NaN,null],[-50,null],[Infinity,null]]){
 const rs=rules(7,energy,type2),ddg=rs.find(o=>o.k==='ddg')
 assert.equal(rs.length,density===null?2:3)
 assert.equal(ddg.t,'advice')
 assert.equal(ddg.x,30)
 assert.equal(ddg.per1000,15)
 assert.equal(ddg.densityAmount,density)
 assert.deepEqual(lesson(7,energy,type2),rs)
}
assert.equal(rules(7,2000,base).some(o=>o.k==='ddg'),false)
for(const flag of ['kidney','sarc','stage','absorb'])assert.equal(rules(7,2000,{...type2,[flag]:true}).length,0)
assert.equal(rules(7,2000,{...type2,age:18}).length,0)
const saltExample=lesson(28,2000,base)
assert.equal(saltExample.length,3)
assert.deepEqual(saltExample.slice(0,2),rules(28,2000,base).filter(o=>o.k!=='efSalt'))
assert.deepEqual(saltExample.slice(2),rules(28,2000,type2))
assert.deepEqual(lesson(28,2000,type2),rules(28,2000,type2))
assert.equal(saltExample[2].t,'lt')
assert.equal(saltExample[2].x,5.75)
assert.equal(saltExample[2].sodiumMg,2300)
assert.equal(saltExample[2].saltFactor,2.5)
assert.equal(saltExample[2].sodiumMg,rules(40,2000,type2)[0].x)
assert.equal(base.diabetes,undefined)
for(const profile of [base,type2]){
 for(const change of [{kidney:true},{sarc:true},{stage:1},{stage:2},{absorb:true},{age:18},{age:96}]){
  assert.equal(lesson(28,2000,{...profile,...change}).length,0)
 }
}
for(const [ug,iu] of [[0,0],[.125,5],[1,40],[5,200],[15,600],[20,800],[100,4000]])assert.equal(M.vitaminDIU(ug),iu)
for(const v of [null,undefined,'1',NaN,Infinity,-1,Number.MAX_VALUE])assert.equal(M.vitaminDIU(v),null)
for(const profile of [base,{...base,age:75},{...base,diabetes:true}]){
 for(const fn of [rules,lesson]){
  assert.deepEqual(Array.from(fn(31,2000,profile),o=>[o.k,o.t,o.x]),[['vd','est',20],['efVitD','ai',15],['efUL','ul',100]])
  for(const flag of ['kidney','sarc','stage','absorb'])assert.equal(fn(31,2000,{...profile,[flag]:1}).length,0)
 }
}
assert.equal(rules(4,2000,{...base,kidney:true,sarc:true}).length,0)
for(const age of [40,64,65,85]){
 const example={...base,age,kg:66}
 assert.equal(rules(4,2000,example).length,2)
 const rs=lesson(4,2000,example)
 assert.equal(rs.length,age<65?2:3)
 if(age>=65){
  const senior=rs.find(r=>r.k==='senior')
  assert.equal(senior.t,'min')
  assert.equal(senior.x,66)
  assert.equal(senior.perKg,1)
  assert.equal(rs[0].t,'est')
 }
 for(const flag of ['kidney','sarc','stage','absorb','diabetes'])assert.equal(lesson(4,2000,{...example,[flag]:true}).length,0)
}
assert.equal(lesson(4,2000,{...base,age:75,kg:150}).length,0)
assert.equal(lesson(4,2000,{...base,age:96}).length,0)
assert.equal(rules(36,2000,base).length,0)
for(const iron of [1,2,3,4])assert.equal(rules(36,2000,{...base,iron})[0]?.x,[0,16,14,11,undefined][iron])
assert.equal(Object.keys(index.rows).length,40)
for(const [id,row] of Object.entries(index.rows)){
 assert.equal(Object.keys(row.refs).join(''),'DERNFU')
 for(const code of row.bls)assert(BLS.headers.some(h=>h.startsWith(code+' ')),code)
 for(const a in row.refs)for(const sex of [0,1]){
  const r=cell(id,a,sex)
  for(const field of r.components)assert(BLS.headers.some(h=>h.startsWith(field+' ')),field)
  if(r.type!=='offen')assert(r.at&&index.urls[r.src]?.startsWith('https://'),id+a)
  assert(r.text||r.range?.length===2&&r.range[0]<r.range[1]||r.value>0,id+a)
 }
}
for(const a of ['D','E','R','N','F','U'])assert.equal(cell('vitk',a,0).components.join(','),['E','R','F'].includes(a)?'VITK1':'VITK')
for(const id of ['carb','fat','sat','la','ala','proteinPct'])assert.equal(cell(id,'F',1).energyBasis,'withoutAlcohol')
assert.equal(cell('carb','R',0).energyBasis,'includingFibre')
assert.match(cell('vite','U',0).form,/Äquivalente/)
assert.equal(cell('vita','D',0).components.join(','),'VITAA')
assert.equal(cell('vita','E',1).components.join(','),'VITA')
assert.equal(cell('epa','U',1).components.length,3)
assert.equal(cell('la','R',1).components.length,2)
assert.equal(cell('choline','E',1).components.length,0)
const cells=Object.values(index.rows).flatMap(row=>Object.values(row.refs))
assert.equal(cells.filter(v=>!v.text).length,226)
assert.equal(cells.filter(v=>v.type==='Hinweis').length,12)
assert.equal(cells.filter(v=>v.type==='offen').length,2)
for(const sex of [0,1]){
 assert.equal(cell('sodium','R',sex).value,1500)
 assert.equal(cell('sodium','R',sex).type,'AI')
 assert.equal(cell('sodiumPrevent','R',sex).value,2300)
 assert.equal(cell('sodiumPrevent','R',sex).type,'CDRR')
 assert.equal(cell('manganese','F',sex).value,[2.5,2.8][sex])
 assert.equal(cell('manganese','F',sex).type,'AS')
 for(const [id,a] of [['water','F'],['proteinPct','D'],['proteinPct','E'],['choline','D'],['epa','N'],['sat','U'],['chromium','R'],['chloride','R'],['chloride','U']]){
  const item=cell(id,a,sex)
  assert.equal(item.value,undefined)
  assert.equal(item.type,id==='chloride'?'offen':'Hinweis')
 }
}
assert.equal(cell('sodiumPrevent','D',0).value,2400)
assert.equal(cell('salt','E',1).value,5)
assert.equal(cell('salt','N',0).value,5.75)
assert.equal(cell('sodiumPrevent','U',0).type,'CDRR')
assert.equal(cell('b12','N',0).value,2.4)
assert.equal(cell('vita','D',0).unit,'µg RAE')
assert.equal(cell('vita','E',0).unit,'µg RE')
for(const age of [19,24,25,30,31,40,50,51,64,65,70,71,74,75,79,80,95])for(const sex of [0,1]){
 const person={...base,age,sex,iron:1,phytate:2}
 const extra=(i,a)=>more(i,person).find(r=>r.a===a)?.value
 assert.equal(rules(10,2000,person)[1].x,age<25?1000:950)
 assert.equal(extra(40,'R'),1500)
 assert.equal(extra(31,'R'),age<75?10:20)
 assert.equal(extra(31,'N'),age<71?15:20)
 assert.equal(extra(31,'U'),age<51?5:age<71?10:15)
 assert.equal(extra(10,'U'),age>(sex?70:50)?1300:1000)
 assert.equal(extra(10,'N'),age>(sex?70:50)?1200:1000)
 assert.equal(extra(11,'N'),(age<31?[310,400]:[320,420])[sex])
 assert.equal(extra(4,'U'),(age<71?[.75,.84]:[.94,1.07])[sex])
 assert.equal(rules(3,0,person).length,age>=80?1:2)
 for(const i of [3,4,5,6,7,8,9,10,11,28,29,30,31,36,37,38,39,40]){
  for(const r of more(i,person))assert((r.range||r.value>0)&&index.urls[r.src]&&r.at)
  for(const flag of ['sarc','stage','absorb','kidney'])assert.equal(more(i,{...person,[flag]:true}).length,0)
 }
}
assert.equal(more(4,{...base,kg:110}).length,0)
assert.equal(more(4,{...base,diabetes:true}).length,0)
assert.equal(more(36,{...base,iron:3}).length,0)
assert.equal(more(39,base).length,0)
assert(M.form(base,'z-').includes('id="z-kg"'))
// Vergleiche die Atlas-Projektion und die benannte Abfrage mit den Originalspalten.
const NA=BLS.headers.findIndex(h=>h.startsWith('NA ')),NACL=BLS.headers.findIndex(h=>h.startsWith('NACL '))
let unknown=0,zeros=0
for(const [code,,,values] of BLS.rows){
 const na=db.component(code,'NA'),salt=db.component(code,'NACL')
 assert.equal(salt.source,'Formelberechnung')
 assert.equal(salt.unit,'g')
 assert.equal(na.unit,'mg')
 assert.equal(salt.basisGrams,100)
 assert.equal(salt.raw,values[NACL])
 assert.equal(salt.dependency.raw,values[NA])
 assert.equal(na.value,Number.isFinite(values[NA])?values[NA]:null)
 if(na.value===null){
  unknown++;if(salt.raw===0)zeros++
  assert.equal(salt.status,'unquantified-sodium')
  assert.equal(salt.value,null)
 }else assert.equal(salt.value,values[NACL])
 assert.equal(db.food[db.codes[code]][40],na.value)
 assert.equal(db.food[db.codes[code]][28],salt.value)
}
assert.equal(BLS.rows.length,7140)
assert.deepEqual([unknown,zeros],[43,33])
assert.equal(db.component('Q140000','NACL').status,'zero')
assert.equal(db.component('N630000','PROT625').status,'trace')
assert.equal(db.component('F556100','NA').status,'missing')
assert.equal(db.component('F302100','NA').status,'below-limit')
assert.equal(db.component('F110100','NACL').value,0.002)
assert.equal(db.component('F110100','UNKNOWN'),null)
assert.equal(db.component('UNKNOWN','NA'),null)
const codes=['R111000','F556100','F302100','N630000','Q140000','F110100']
const rows=codes.map(code=>db.full[db.codes[code]])
const subset=BLSIndex({...BLS,rows})
for(const code of codes)for(const field of ['ENERCC','PROT625','NA','NACL']){
 const c=subset.component(code,field)
 assert.equal(c.version,BLS.version)
 assert.deepEqual(c,db.component(code,field))
 assert.equal(M.contribution(150,c.value),M.contribution(150,db.food[db.codes[code]][3+db.fields.indexOf(field)]))
}
const traceRow=rows[0].slice()
traceRow[3]=traceRow[3].slice()
traceRow[3][NA]='TR'
const traces=BLSIndex({...BLS,rows:[traceRow]})
assert.equal(traces.component('R111000','NA').status,'trace')
assert.equal(traces.component('R111000','NACL').value,null)
console.log('Materia '+M.version+' · 8 Profilvergleiche, 7.140 BLS-Zeilen, 43 offene Salzbeiträge, Teilauszug und Referenzen geprüft.')


// Jeder Vergleich bezieht sich auf den unveränderten BLS-Schlüssel und dieselbe Rohdatei.
const get=(code,key)=>db.component(code,key)
assert.equal(db.revision,manifest.corrections.id)
assert.throws(()=>BLSIndex({...BLS,version:'BLS 4.1'}),/BLS-Ausgabe/)
assert.throws(()=>BLSIndex({...BLS,sha256:'fremd'}),/BLS-Ausgabe/)
for(const [code,key,raw,value] of [
 ['M111100','RETOL',414,2.4],['M111100','VITA',415,3.1],['M111100','VITAA',414,2.7],
 ['M111200','ID',2.8,9.5],['M113200','ID',8.3,11.6],['M1A5200','ID',8.3,11.6],
 ['H210100','CA',84.864,254],['H210200','CA',84.864,236]
]){
 const c=get(code,key)
 assert.equal(c.raw,raw)
 assert.equal(c.value,value)
 assert.equal(db.full[db.codes[code]][3][BLS.headers.indexOf(c.header)],raw)
 assert.ok(c.revision?.chapter)
 const i=db.fields.indexOf(key)
 if(i>=0)assert.equal(db.food[db.codes[code]][i+3],value)
}
for(const [age,bmi,hold] of [[64,18.499,true],[64,18.5,false],[65,19.999,true],[65,20,false],[40,60,false],[40,60.001,true]]){
 const profile={...base,age,cm:160,kg:bmi*2.56}
 assert.equal(!!M.weightHold(profile),hold)
 if(hold)for(const i of [3,4,10])assert.equal(rules(i,2000,profile).length,0)
}
assert.match(M.weightHold({...base,kg:45}),/ärztlich/)
for(const flag of ['lowIntake','gdm'])assert.equal(rules(4,2000,{...base,[flag]:true}).length,0)
for(const [code,key] of [['H960000','VAL'],['M711100','CYSTE']]){
 assert.equal(get(code,key).raw,0)
 assert.equal(get(code,key).value,null)
}
assert.ok(Number.isFinite(get('M711100','AAE9').value))
assert.equal(get('H960000','AAE9').value,null)
assert.equal(get('W161000','FAT').value,26.3)
assert.equal(get('P560100','ENERCC').value,150)
for(const sex of [0,1]){
 const model={...base,sex,cm:160,kg:76.8}
 const m=M.adjustedProteinWeight(model)
 assert.ok(Math.abs(m.adjusted-(.6*((sex?52:49)+(sex?1.9:1.7)*7.6/2.54)+.4*76.8))<1e-8)
 for(const flag of ['lowIntake','gdm','kidney','sarc','stage','absorb','skipModel','diabetes'])assert.equal(M.adjustedProteinWeight({...model,[flag]:true}),null)
 assert.equal(M.adjustedProteinWeight({...model,kg:76.79}),null)
}
const affected=(field,select)=>BLS.rows.map(row=>get(row[0],field)).filter(select)
for(const field of ['FIBSOL','FIBINS']){
 const parts=affected(field,c=>c.status==='pending')
 assert.equal(parts.length,16)
 assert.ok(parts.every(c=>Number.isFinite(c.raw)&&c.value===null))
}
assert.equal(get('G650100','FIBT').value,5)
assert.equal(get('G650100','FIBSOL').raw,2)
assert.equal(get('G650100','FIBINS').raw,6.3)
const limited=affected('AAE9',c=>c.limitedSum)
assert.equal(limited.length,128)
assert.equal(limited.filter(c=>c.value===0).length,22)
assert.ok(limited.every(c=>c.raw===c.value&&Number.isFinite(c.value)&&!c.revision))
assert.ok(get('R258100','AAE9').limitedSum)
for(const [chapter,field,count] of [['7.1','VITA',6],['7.1','VITAA',6],['7.1','RETOL',6],
 ['','AAE9',151],['','FASAT',13],['','FAMS',13],['','FAPU',13],['7.2','ID',19],['7.3','CA',132],['7.6','PHE',118],['','PHE',32],
 ['6.4','FAT',17],['6.4','F20:5CN3',17],['6.4','F18:3CN3',17],['6.4','ENERCC',17]]){
 const uncertain=affected(field,c=>c.revision?.chapter===chapter)
 assert.equal(uncertain.length,count)
 assert.ok(uncertain.every(c=>c.value===null&&c.status==='pending'))
}
assert.equal(get('T104100','PROT625').value,20.1)
assert.ok(get('T104100','FAT').revision.note.includes('2,3 bis 6,3'))
assert.equal(get('G322132','ZN').revision.flag,'<LOQ')
assert.equal(get('M715800','ZN').revision.flag,'<LOD')
const zinc=affected('ZN',c=>c.revision)
assert.equal(zinc.filter(c=>c.revision.flag==='-').length,53)
assert.equal(zinc.filter(c=>c.status==='below-limit').length,6)
assert.ok(zinc.every(c=>c.value===null&&c.raw===null))
for(const [key,factor] of [['ENERCC',2],['ENERCJ',8]]){
 const energy=affected(key,c=>c.revision?.chapter==='3.5')
 assert.equal(energy.length,411)
 for(const c of energy){
  const ols=get(c.code,'OLSAC').value
  assert.ok(c.value>0&&c.value<c.raw&&c.revision.approx)
  assert.ok(Math.abs((c.raw-c.value)-ols*factor)<1e-8)
  if(key==='ENERCC')assert.equal(db.food[db.codes[c.code]][3],c.value)
 }
}
assert.equal(get('S151000','ENERCC').value,317.6)
assert.equal(get('S151000','ENERCJ').value,1351.4)
assert.equal(get('F110100','ENERCC').revision,undefined)
const mini=BLSIndex({...BLS,rows:BLS.rows.filter(r=>['H210100','G322132','T104100','S151000'].includes(r[0]))})
for(const code of Object.keys(mini.codes))for(const h of BLS.headers){
 const field=h.split(' ')[0]
 assert.deepEqual(mini.component(code,field),get(code,field))
}
console.log('MRI-Korrekturen · Einzelwerte, Rezepturen, beide Energieeinheiten, offene Beiträge und Teilauszug geprüft.')

// Das Umweltmodul wird mit fiktiven Daten geprüft. Keine ifeu-Tabelle in der Atlas-App.
{
 const {environment,version}=require('./umwelt.cjs')
 assert.equal(manifest.environment.version,version)
 const food=[{id:101,n:'Test',unit:'g'},{id:102,n:'Ohne Messwert',unit:'g'},{id:103,n:'Mischung',unit:'g'}]
 const d={id:'test',year:2000,foods:{
  101:{name:'Test',code:null,reference:'a',table7:1,proxy:''},
  103:{name:'Mischung',code:null,reference:'mix',table7:null,proxy:'Eigene Mischung'}
 },climate:{a:{name:'A',page:1,kgCO2e:0},b:{name:'B',page:2,kgCO2e:8},
  mix:{name:'Beispiel',page:3,kgCO2e:2,shares:{a:.75,b:.25}}},
  resources:{1:{land:0,water:200,rock:1,prim:4}}}
 const env=environment(d,food)
 assert.equal(env.portion(101,50),0)
 assert.equal(env.portion(101,50,'water'),10)
 assert.equal(env.lookup(102),null)
 assert.equal(env.portion(102,50),null)
 assert.equal(env.lookup(103).status,'proxy')
 assert.equal(env.portion(103,125),.25)
 assert.equal(env.portion(103,125,'land'),null)
 assert.throws(()=>env.portion(101,-1))
 assert.throws(()=>env.portion(101,100,'protein'))
 assert.throws(()=>environment(d,food.slice(1)))
 assert.throws(()=>environment(d,[...food,{...food[0]}]))
 assert.throws(()=>environment(d,[{...food[0],unit:'ml'},...food.slice(1)]))
 d.climate.mix.shares.b=.5
 assert.throws(()=>environment(d,food))
}

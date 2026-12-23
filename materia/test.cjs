const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm')
const assert=require('node:assert/strict')
const files=['rechner.js','regeln.js','bls.js','auswahl.js','lebensmittel.js']
const script=files.map(f=>fs.readFileSync(path.join(__dirname,f),'utf8')).join('\n')
const {Materia:M, rules,lesson,db,BLS,BLSIndex}=vm.runInNewContext(script+'\n;({Materia,rules:materiaRules,lesson:materiaLessonRules,db:BLSIndex(BLS,quick),BLS,BLSIndex})')
const manifest=require('./manifest.json')
assert.equal(M.version,manifest.version)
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
 if(!activity)assert.equal(atlas.kcal,[1980,2320][sex])
 assert.equal(atlas.bmi.toFixed(1),'22.9')
}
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
assert.deepEqual(saltExample.slice(0,2),rules(28,2000,base))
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
for(const iron of [1,2,3,4])assert.equal(rules(36,2000,{...base,iron})[0].x,[0,16,14,11,16][iron])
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


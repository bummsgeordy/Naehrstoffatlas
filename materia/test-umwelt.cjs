'use strict';
const assert=require('node:assert/strict');
const {verify,domains}=require('./bereiche.cjs');
const manifest=require('./manifest.json');
const data=require('./agribalyse.json'), bindings=require('./zuordnung-fr.json');
const create=require('./agribalyse.js');
const records=[...bindings.links,...bindings.withoutModel];
const inputs=records.map(x=>({id:x.food,code:x.bls,n:x.identity,unit:x.unit||'g'}));
verify(manifest);
const defs=manifest.domains;
for(const [domain,{files}] of Object.entries(defs)){
 for(const file of files){
  const copy=structuredClone(manifest);
  copy.sha256[file]='0'.repeat(64);
  const next=domains(copy);
  for(const name of Object.keys(defs))assert.equal(next[name].sha256===defs[name].sha256,name!==domain);
  assert.throws(()=>verify(copy));
 }
}
const alternate=structuredClone(manifest);
alternate.environment.ifeu.sha256='a'.repeat(64);
const hypothetical=domains(alternate);
assert.notEqual(hypothetical.environment.sha256,defs.environment.sha256);
for(const key of ['nutrition','references'])assert.deepEqual(hypothetical[key],defs[key]);
const fr=create(data,bindings,inputs);
assert.throws(()=>create(data,bindings,inputs.map(f=>f.id===1?{...f,n:'Fremdes Produkt'}:f)));
assert.throws(()=>create(data,bindings,inputs.map(f=>f.id===38205?{...f,unit:'ml'}:f)));
assert.throws(()=>create(data,bindings,inputs.map(f=>f.id===38205?{...f,code:'G000000'}:f)));
assert.equal(fr.get(38606).bls,'M1E3300');
assert.equal(fr.current,defs.environment.active);
assert.deepEqual(fr.releases,defs.environment.editions);
assert.equal(bindings.version,defs.environment.mapping);
assert.equal(bindings.links.length,70);
assert.equal(new Set(bindings.links.map(x=>x.agb)).size,67);
assert.equal(fr.keys.length,16);
assert.equal(fr.list.length,66);
assert.deepEqual(bindings.links.filter(x=>x.status==='detail').map(x=>x.food).sort((a,b)=>a-b),[14,38240,38285,42704,46106]);
assert.deepEqual(bindings.links.map(x=>x.decision).filter(Boolean).sort((a,b)=>a-b),Array.from({length:16},(_,i)=>i+1));
const near=(x,y)=>assert.ok(Math.abs(x-y)<Math.max(Math.abs(y),1e-20)*1e-10,[x,y]);
assert.deepEqual(records.map(x=>x.reviewCase).filter(Boolean).sort((a,b)=>a-b),Array.from({length:19},(_,i)=>i+1));
assert.equal(bindings.withoutModel.length,27);
for(const {food:id,note} of bindings.withoutModel){
 assert.equal(fr.reason(id),note);
 assert.equal(fr.get(id),null);
 assert.equal(fr.overview(id),null);
 assert.equal(fr.detail(id),null);
 for(const key of fr.keys)assert.equal(fr.compare(id,100,key),null);
}
assert.equal(fr.reason(41493),null);
assert.throws(()=>create(data,bindings,inputs.map(f=>f.id===13?{...f,unit:'g'}:f)));
const conflict=structuredClone(bindings);
conflict.withoutModel.push({...conflict.withoutModel[0],food:22});
assert.throws(()=>create(data,conflict,inputs));
for(const [id,code] of [[38178,'11033'],[38957,'11074'],[41493,'36018']]){
 assert.equal(fr.get(id).status,'model');
 assert.equal(fr.get(id).agb,code);
}
for(const [id,code] of [[21,'20511'],[22,'11005'],[38324,'11015'],[38318,'11013'],[42020,'36004'],[42372,'36306'],[41398,'26230'],[45117,'6255'],[41307,'6110'],[42627,'6105'],[38763,'11058']]){
 assert.equal(fr.get(id).status,'example');
 assert.equal(fr.get(id).agb,code);
}
assert.equal(fr.get(42704).agb,'26038');
assert.equal(fr.get(14).agb,'19693');
for(const id of [14,38240,38285,42704,46106]){
 assert.ok(fr.detail(id));
 assert.equal(fr.overview(id).code,null);
 assert.equal(fr.overview(id).c,undefined);
 assert.ok(!fr.list.some(r=>r.id===id));
 for(const k of fr.keys)assert.equal(fr.compare(id,100,k),null);
}
for(const id of [38681,38683,'38205',0,null])assert.equal(fr.portion(id,100,'carbon'),null);
for(const m of [-1,0,Infinity,NaN,'100',null,100001])assert.equal(fr.portion(38205,m,'carbon'),null);
assert.equal(fr.portion(38205,100,'ef'),null);
assert.equal(fr.portion(38205,100,'carbon','3.1'),null);
const negative=[0,0];
for(const [j,v] of fr.releases.entries()){
 const rows=Object.values(data.releases[v].models);
 assert.equal(rows.length,68);
 for(const row of rows)for(const vals of Object.values(row.impacts)){
  assert.equal(vals.length,7);
  if(vals[0]<0)negative[j]++;
  assert.ok(Math.abs(vals.slice(1).reduce((a,b)=>a+b)/vals[0]-1)<(j?.005:.035));
 }
}
assert.deepEqual(negative,[6,10]);
for(const {id} of fr.list)for(const key of fr.keys){
 const {older,newer,change}=fr.compare(id,100,key);
 near(newer.total-older.total,change);
 assert.equal(older.unit,newer.unit);
 for(const row of [older,newer]){
  const twice=fr.portion(id,200,key,row.edition);
  near(twice.total,row.total*2);
  row.phases.forEach((v,i)=>near(2*v,twice.phases[i]));
  if(row.signed)assert.equal(row.shares,null);
  else near(row.shares.reduce((a,b)=>a+b),1);
 }
}
near(fr.portion(38324,.5,'carbon').total,3.7264205);
near(fr.portion(38763,1,'carbon').total,.62295201);
near(fr.portion(41493,110,'carbon').total,740.196138);
near(fr.portion(21,125,'carbon').total,133.048425);
assert.equal(fr.get(41493).cooked,true);
assert.equal(fr.get(45117).preparation,'Poêle');
assert.equal(fr.get(42627).preparation,'Four');
assert.equal(fr.get(41307).preparation,'Poêle');
assert.equal(fr.get(21).preparation,'Micro-onde');
assert.equal(fr.get(42704).preparation,'Four');
const tomato=fr.compare(38205,150,'carbon');
near(tomato.newer.total,339.43566);
near(tomato.older.total,112.5);
near(tomato.newer.phases[3],44.00601);
near(tomato.newer.phases[2],.01167615765);
near(fr.portion(43318,30,'water').total,95.241318);
near(fr.portion(37935,100,'land').total,-1.780708);
assert.ok(fr.portion(37935,100,'land').shares===null);
assert.equal(fr.get(38605).agb,fr.get(38606).agb);
assert.equal(fr.get(38263).agb,fr.get(38596).agb);
assert.notEqual(fr.model(38263,'3.2').delivery,fr.model(38263).delivery);
assert.throws(()=>create(data,bindings,inputs.slice(1)));
assert.throws(()=>create(data,bindings,[...inputs,inputs[0]]));
for(const mutate of [
 x=>x.releases['4.0'].models['20587'].ciqual='0000',
 x=>x.releases['3.2'].models['20047_1'].impacts.water[2]=null,
 x=>x.releases['4.0'].models['20904'].impacts.eut.pop(),
 x=>x.releases['4.0'].models['6110'].prep='Four',
 x=>x.releases['3.2'].models['36018'].prep='Poêle',
 x=>x.phases.reverse()
]){
 const copy=structuredClone(data);mutate(copy);assert.throws(()=>create(copy,bindings,inputs));
}
console.log('Materia · drei unabhängige Bereiche, 68 Modelle, 16 Wirkungen, sechs Phasen und zwei Ausgaben geprüft.');

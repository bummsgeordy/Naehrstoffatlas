
// Build step only. Use fixed, synthetic fixtures to discover all rule-source pairs.
const register=new Map()
for(const x of [defaults(),{...defaults(),iron:1,phytate:1},{...defaults(),sex:1,age:75,phytate:2},{...defaults(),diabetes:true}]){
 for(const i of mainIds)for(const o of tagged(i,2000,x)){
  const id=o.k
  if(!register.has(id))register.set(id,{id,titel:src[id][0],url:src[id][1],zeilen:[]})
  const z=register.get(id).zeilen
  if(!z.includes(name(i)))z.push(name(i))
 }
}
for(const id of [...Object.keys(vitDSources),'ddgUpdate','dgeMeat','dgeAlcohol','nvs','rbvd','coplant','method','vegan','eisenInfo','ckd','senior','sport','diaas','who','bls','blsdoc','study']){
 register.set(id,{id,titel:src[id][0],url:src[id][1],zeilen:Object.hasOwn(vitDSources,id)?['Vitamin D · Besondere Risiken']:id==='senior'?['Protein · Lehrbeispiel und klinische Einordnung']:[]})
}
process.stdout.write(JSON.stringify({zweck:'Öffentliche Startliste für die Quellenbeobachtung. Keine fachliche Freigabe.',quellen:[...register.values()]},null,2))


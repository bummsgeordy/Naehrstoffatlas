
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
for(const [id,[titel,url]] of Object.entries(editorialSources)){
 if(!register.has(id))register.set(id,{id,titel,url,zeilen:['Vergleich und Hintergrund']})
}
for(const row of Object.values(materiaIndex.rows))for(const [a,r] of Object.entries(row.refs)){
 if(!r.src)continue
 const url=materiaIndex.urls[r.src]
 let entry=[...register.values()].find(x=>x.url===url)
 if(!entry){
  entry={id:'atlas_'+r.src,titel:materiaIndex.systems[a]+' · '+row.label,url,zeilen:[]}
  register.set(entry.id,entry)
 }
 if(!entry.zeilen.includes(row.label))entry.zeilen.push(row.label)
}
process.stdout.write(JSON.stringify({zweck:'Öffentliche Startliste für die Quellenbeobachtung. Keine fachliche Freigabe.',quellen:[...register.values()]},null,2))


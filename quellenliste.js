
// Build step only. Use fixed, synthetic fixtures to discover all rule-source pairs.
const register=new Map()
for(const x of [defaults(),{...defaults(),training:1},{...defaults(),iron:1,phytate:1},{...defaults(),sex:1,age:75,phytate:2},{...defaults(),diabetes:true}]){
 for(const i of mainIds)for(const o of tagged(i,2000,x)){
  const id=o.k
  if(!register.has(id))register.set(id,{id,titel:src[id][0],url:src[id][1],zeilen:[]})
  const z=register.get(id).zeilen
  if(!z.includes(name(i)))z.push(name(i))
 }
}
for(const id of [...Object.keys(vitDSources),'ddg2025','dhsAlcohol','ddgMuscle','ddgType1Print','ddgType2Print','dgeMeat','dgeAlcohol','nvs','nvsRecall','rbvd','coplant','method','vegan','eisenInfo','ckd','senior','diaas','who','bls','blsdoc','study']){
 register.set(id,{id,titel:src[id][0],url:src[id][1],zeilen:Object.hasOwn(vitDSources,id)?['Vitamin D · Besondere Risiken']:id==='senior'?['Protein · Lehrbeispiel und klinische Einordnung']:[]})
}
for(const [id,[titel,url]] of Object.entries(modelSources)){
 register.set(id,{id,titel,url,zeilen:['Protein · korrigiertes Gewicht']})
}
for(const [id,[titel,url]] of Object.entries(lessonSources)){
 const bereich=['folStart','folPreg','folBfr'].includes(id)?'Folsäure · Kinderwunsch und Schwangerschaft':id.startsWith('fol')?'Folat · Lehrbeispiel':'Vitamin B2 · Lehrbeispiel'
 register.set(id,{id,titel,url,zeilen:[bereich]})
}
for(const [id,[titel,url]] of Object.entries(iodineSources)){
 register.set(id,{id,titel,url,zeilen:['Jod · Lehrbeispiel']})
}
for(const [id,[titel,url]] of Object.entries(zincSources)){
 register.set(id,{id,titel,url,zeilen:['Zink · Lehrbeispiel']})
}
for(const [id,[titel,url]] of Object.entries(proteinSources))register.set(id,{id,titel,url,zeilen:['Protein, Training und US-Empfehlungen']})
for(const [id,[titel,url]] of Object.entries(renalSources))register.set(id,{id,titel,url,zeilen:id==='renalDgfn'?['Kalium','Phosphor','Wasser']:id==='renalEra'||id==='renalCooking'?['Kalium']:id==='renalNkf'?['Phosphor']:['Portionsbeispiele']})
for(const id of ['energy','macroWHO','whoDiet']){
 const item=register.get(id)??{id,titel:src[id][0],url:src[id][1],zeilen:[]}
 if(id==='whoDiet')item.zeilen.push('Vergleich und Hintergrund')
 item.zeilen.push(name(5),name(6))
 register.set(id,item)
}
for(const [suffix,[titel,url]] of Object.entries(phaseSources)){
 const id='phase_'+suffix
 const rows=suffix.startsWith('D')?phaseD:phaseE
 const zeilen=Object.keys(rows).filter(i=>String(rows[i][0])===suffix.slice(1)).map(i=>'Schwangerschaft und Stillzeit · '+name(+i))
 register.set(id,{id,titel,url,zeilen})
}
for(const [id,[titel,url,topic]] of Object.entries(kitchenSources))register.set(id,{id,titel,url,zeilen:[topic]})
for(const [topic,group] of [...questionSources,...comparisonReadings]){
 for(const [id,[titel,url]] of Object.entries(group))register.set(id,{id,titel,url,zeilen:[topic]})
}
for(const [id,[titel,url]] of Object.entries(contextSources)){
 const topic=id.startsWith('preg')?'Schwangerschaft und Stillzeit':id.startsWith('plant')?'Fettsäuren':({digestion:'Verdauung',restartFood:'Gesundheitliche Besonderheiten',drinkDge:'Calcium',labelEnergy:'Ballaststoffe'})[id]
 register.set(id,{id,titel,url,zeilen:[topic]})
}
for(const [topic,keys] of Object.entries({...qualitySources,Kohlenhydrate:carbReading,'Omega-3':Object.keys(omegaSources)}))for(const id of keys){
 const item=register.get(id)??{id,titel:src[id][0],url:src[id][1],zeilen:[]}
 if(!item.zeilen.includes(topic))item.zeilen.push(topic)
 register.set(id,item)
}
for(const [id,[titel,url]] of Object.entries(elementSources))register.set(id,{id,titel,url,zeilen:[name(id.startsWith('cl')?52:id.startsWith('mo')?57:58)]})
for(const [id,[titel,url]] of Object.entries(traceSources))register.set(id,{id,titel,url,zeilen:[id.startsWith('cu')?'Kupfer':'Mangan']})
for(const [id,[titel,url]] of Object.entries(kcSources))register.set(id,{id,titel,url,zeilen:[id.startsWith('k')?'Vitamin K':'Cholin']})
for(const [id,[titel,url]] of Object.entries(aeSources))register.set(id,{id,titel,url,zeilen:[id.startsWith('a')?'Vitamin A':'Vitamin E']})
for(const [id,[titel,url]] of Object.entries(vitaminSources))register.set(id,{id,titel,url,zeilen:[id.startsWith('b')?'Vitamin B'+id[1]:'Vitamin C']})
for(const [id,[titel,url]] of Object.entries(fluidSources))register.set(id,{id,titel,url,zeilen:id.startsWith('sodium')?['Natrium']:['Wasser']})
for(const [id,[titel,url]] of Object.entries(kpSources))register.set(id,{id,titel,url,zeilen:id==='iomHistory'?['Referenzwerte USA und Kanada']:id.startsWith('kpK')?['Kalium']:['Phosphor']})
for(const [id,[titel,url]] of Object.entries(mineralSources))register.set(id,{id,titel,url,zeilen:id==='mineralLimits'?['Calcium','Magnesium']:id.startsWith('ca')?['Calcium']:['Magnesium']})
for(const [id,[titel,url]] of Object.entries(seleniumSources))register.set(id,{id,titel,url,zeilen:id==='iomElements'?['Zink','Selen','Calcium','Magnesium','Kalium','Phosphor']:id==='znNIH'?['Zink']:['Selen']})
for(const [id,[titel,url]] of Object.entries(editorialSources)){
 if(!register.has(id))register.set(id,{id,titel,url,zeilen:id==='whoSodiumGuide'?['Natrium','Kochsalz']:id==='auNutrients'?['Chlorid · geprüftes Verzeichnis']:['Vergleich und Hintergrund']})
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
// Die Literaturliste der Wissensseiten schließt Quellennachweise der FAQ ein.
for(const [key,{label:titel,url}] of Object.entries(knowledgeSources)){
 const id='wissen_'+key
 let entry=[...register.values()].find(x=>x.url===url)
 if(!entry){
  entry={id,titel,url,zeilen:[]}
  register.set(id,entry)
 }
 if(+key===219)entry.zeilen.push('Magenoperationen')
 if(+key===5)entry.zeilen.push(...Object.keys(fullLimits).map(i=>name(+i)+' · Einordnung der Gesamtzufuhr'))
 const areas=Object.values(knowledgeTopics).filter(t=>t.refs.includes(+key)||t.answers.some(a=>a.refs.includes(+key))).map(t=>t.title)
 const label=+key>=209&&+key<=217?'Aminosäuren':+key>=218&&+key<=220?'FAQ · Nährstoffversorgung':'Evidenz und Risiken'
 for(const z of [label,...areas])if(!entry.zeilen.includes(z))entry.zeilen.push(z)
}
// Gleiches Ziel mit gleicher Fundstelle einmal registrieren. Bestehende Regel-IDs bleiben stabil.
for(const {title,url,id,sourceKey} of timeLibrary()){
 let r=[...register.values()].find(x=>x.url===url)
 if(!r){
  r={id:'zeit_'+sourceKey,titel:title,url,zeilen:[]}
  if(register.has(r.id))throw Error('Doppelte Quelle · '+r.id)
  register.set(r.id,r)
 }
 const topic='Zeitvergleich · '+(id?knowledgeTopics[id].title:'Basis und Lizenz')
 if(!r.zeilen.includes(topic))r.zeilen.push(topic)
}
process.stdout.write(JSON.stringify({zweck:'Öffentliche Startliste für die Quellenbeobachtung. Keine fachliche Freigabe.',quellen:[...register.values()]},null,2))


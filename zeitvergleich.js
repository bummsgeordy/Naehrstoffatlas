// Ein reiner Leseweg. Zeitstände werden nie an refs(), Simulation oder CSV übergeben.
const timeArchive=%%zeitarchiv%%
const timeBuild=%%zeitstand%%
const timeHashURL='https://github.com/bummsgeordy/Naehrstoffatlas/'
const timeFruit=[['F110100',100],['F302100',100]]
const timeBreakfast=[['C133000',60],['M141200',150],['H210100',25]]
const timeChoices={
 b12:[['M111200',150],['M141200',150],['E111132',60],['M602400',60]],
 iodine:[['T204100',65],['E111132',60],['M111200',200]],
 salt:timeFruit,calcium:[['H210100',25]],energy:[['G650132',150]],
 vita:[['G620100',50],['E111132',60]],vitc:[['G543100',60],['F110100',100]],
 b5:timeBreakfast,b6:[['T410052',150],['G543100',100]],biotin:timeBreakfast,
 water:timeFruit,chloride:timeBreakfast,molybdenum:timeBreakfast,chromium:timeBreakfast
}
// Bei Vitamin A und K tragen zwei Zeilen denselben Themenschlüssel. DGE-Bezug explizit festlegen.
const timeRows={...Object.fromEntries(mainIds.filter(i=>atlasRows[i]).map(i=>[atlasRows[i],i])),
 energy:3,vita:41,vitk:44,sat:3+catalog.fields.indexOf('FASAT'),ala:3+catalog.fields.indexOf('F18:3CN3')}
const timePages=()=>['zeitvergleich','zeitdaten',...Object.keys(timeExamples).map(id=>'zeit-'+id)]
const timeFields={energy:'ENERCC',iodine:'ID',calcium:'CA'}
const timeHasLabel=items=>items.some(([k])=>b12Products.has(k)&&b12Products.get(k).mode!=='unknown')
const timeOf=(val,sex)=>Array.isArray(val)?val[sex]:val
const timeSource=({key,at,page})=>{
 const [title,base]=timeStudies[key]||[materiaIndex.systems.D+' · Referenztabelle',materiaIndex.urls[key]]
 return {title,sourceKey:key+(page?'_'+page:''),url:page?base.split('#')[0]+'#page='+page:base,at:at+(page?' · Seite '+page:'')}
}
function timeRules(id,sex=0,age=40,weight=70){
 if(!Object.hasOwn(timeExamples,id)||![0,1].includes(sex)||!Number.isFinite(weight)||weight<35||weight>220||
    !Number.isInteger(age)||!((age>=25&&age<51)||(id==='protein'&&age>=65&&age<=95)))return null
 const entry=timeExamples[id],old=entry.old
 const c=materiaCell(id,'D',sex)
 let now=entry.latest?{...entry.latest,value:timeOf(entry.latest.value,sex)}:c?.src&&!c.text&&(c.range||Number.isFinite(c.value))?{
  type:c.type,value:c.range?{range:c.range}:c.value,op:c.op||'',unit:id==='folate'?'µg FÄ':c.unit,source:timeCite(c.src,c.at)
 }:null
 if(id==='protein'&&age>=65)now={...now,value:Materia.protein(1,age).dge,type:'Schätzwert',source:timeCite('D_protein','Ab 65 Jahren')}
 if(id==='vite')now.unit='mg α-Tocopherol'
 if(id==='epa')now.type='Tabellenwert für EPA und DHA'
 const then=old?{...old,value:timeOf(old.value,sex)}:null
 if(id==='vitd'){now.iu=true;then.iu=true}
 // Ein Faktor pro Kilogramm gehört in beiden Spalten zu demselben Gewicht.
 if(id==='protein')for(const r of [then,now]){
  if(r.unit!=='g/kg')throw Error('Bezugsgewicht im Zeitvergleich prüfen')
  r.factor=r.value
  r.value*=weight
  r.unit='g'
 }
 const kind=id==='protein'&&age>=65?'method':entry.kind==='change'&&then.value===now.value?'steady':entry.kind
 return {id,then,now,kind,sex,age,weight,entry}
}
function timeSources(id,sex=0,age=40){
 const {then,now,entry}=timeRules(id,sex,age)
 const cite=[then?.source,now?.source,...(entry.proof||[])]
 if(['vita','iodine','calcium','energy','zinc','protein','fat'].includes(id))
  cite.push(timeCite('errBLS','Errata vom August 2026 · Abschnitt '+({vita:'1.2',iodine:'1.3',calcium:'2',energy:'3.5',zinc:'4.3',protein:'5',fat:'6.4'})[id]))
 if(entry.international)cite.push(timeCite(entry.international[0],entry.international[2]))
 if(timeEurope[id]){
  const [before,after]=timeEurope[id],title=knowledgeTopics[id].title
  cite.push(timeCite('eu93',title+' · '+(before===154?'Kapitel 18 · abschließende Einordnung':'Tabelle 37.1 · Erwachsene'),before))
  cite.push(timeCite('eu17',title+' · '+timeEuropeTables[after],after))
  if([45,72].includes(after))cite.push(timeCite('eu17',title+' · '+(after===45?'Tabelle 7':'Tabelle 11')+' · Frauen',after+2))
  if(id==='b12')cite.push(timeCite('eu17','Herleitung des Schätzwerts für Vitamin B12',51))
 }
 if(!cite.some(x=>x?.key==='chronik'))cite.push(timeCite('chronik','Ausgabe und Jahre der fachlichen Ableitung',2))
 return cite.filter(Boolean).map(source=>{const r=timeSource(source);if(source.key.startsWith('D_'))r.title='DGE/ÖGE · '+knowledgeTopics[id].title;return r})
}
function timeLibrary(){
 const entries=Object.entries(timeExamples).flatMap(([id])=>timeSources(id).map(v=>({...v,id})))
 for(const ref of timeSources('protein',0,70))if(!entries.some(x=>x.url===ref.url&&x.at===ref.at))entries.push({...ref,id:'protein'})
 for(const key of ['errata','bls','alt'])entries.push({...timeSource(timeCite(key,'Daten und Fassungen')),id:''})
 return entries
}
function timeReason(id){
 if(!Object.hasOwn(timeExamples,id)||!timeExamples[id].old)return 'Für dieses Thema gibt es kein belegtes Wertepaar mit einer passenden Zufuhr.'
 const i=timeRows[id],parent=['ala','la','sat'].includes(id)?6:i
 if(conflictFor(parent))return 'Für deine Angaben gibt es widersprüchliche Vorgaben. Die persönliche Einordnung bleibt offen.'
 if(!suitable()||highTraining(p)||p.skipModel||regularStrength||focusGoal!=='bedarf'||compareGoals)
  return 'Der Zeitvergleich ist auf gesunde Erwachsene mit Normalgewicht ohne besondere Ziele beschränkt. Deine persönliche Planung bleibt in der Analyse.'
 if(!timeRules(id,p.sex,p.age,p.kg))return id==='protein'?'Hier sind die Altersgruppen 25 bis 50 und ab 65 Jahren belegt.':'Das Wertepaar gilt im Atlas nur für 25- bis 50-Jährige.'
 if(!manual&&id==='selenium')return 'Der BLS enthält keine Selenwerte. Ein manuell erfasster Tageswert kann verglichen werden.'
 if(id==='energy')return 'Die Energietabelle gilt für feste Vergleichspersonen. Die persönliche Rechnung verwendet deine eigenen Angaben.'
 if(['fluoride','trans'].includes(id))return 'Die vorhandenen Lebensmittelangaben decken die Bezugsgröße nicht vollständig ab.'
 if(id==='iron'&&p.sex===0&&p.iron!==1)return 'Für diesen Vergleich muss eine übliche Menstruation angegeben sein.'
 if(id==='zinc'&&p.phytate!==2)return 'Dieser Vergleich ist nur für eine angegebene mittlere Phytatzufuhr belegt.'
 if((manual?[0]:days.map((_,n)=>n).filter(n=>includedDays()[n])).some(n=>suppFor(n).some(item=>{
  const {qty,issues}=suppComponents(item)
  return [parent,...(id==='vita'?[42]:[])].some(id=>id in qty||id in issues)
 })))return 'In dieser Zeile gibt es separate Präparate oder Zusätze. Ihre Einordnung findest du in der Analyse. Für den Zeitvergleich kannst du das feste Beispiel verwenden.'
 if(sim)return 'Während einer Vorschau bleibt dein Protokoll getrennt. Beende die Vorschau zuerst in der Analyse.'
 if(!manual&&!hasData())return 'Erfasse zuerst Lebensmittel mit vollständigen Mengenangaben.'
 if(manual&&(invalidManual().length||!mainIds.includes(i)||!Number.isFinite(parsedManual(i))))return 'Für diesen Vergleich fehlen passende manuelle Tageswerte.'
 if(manual&&[5,6].includes(i)&&!(parsedManual(3)>0))return 'Ohne vollständige Energieangabe bleibt der Energieanteil offen.'
 if(mainIds.includes(i)){
  const r=timeRules(id,p.sex,p.age,p.kg).now
  const allowed=refs(i).some(o=>o.a==='D'&&(r.value?.range?r.value.range.every((v,n)=>v===o.x?.[n]):Math.abs(o.x-r.value)<1e-8))
  if(!allowed)return 'Es gibt für deine Angaben kein passendes, freigegebenes Vergleichspaar.'
 }
 return ''
}
function timeInput(id,record){
 if(record){
  const reason=timeReason(id)
  if(reason)return {reason}
  return {record:true,manual,items:manual?[]:entries(),days:manual?1:dayDivisor(),partial:incompleteLog(),title:headline()}
 }
 const example=Object.hasOwn(timeChoices,id)?timeChoices[id]:null
 return {record:false,manual:false,partial:false,days:1,
  items:example?example.map(([code,g])=>[catalog.codes[code],g]):menu(0,0),
  title:example?'Feste Portionen · kein ganzer Tag':'Beispieltag mit Mischkost'}
}
// Reihen, Lücken und die Energie für Anteilswerte stammen aus derselben Auswahl wie in der Analyse.
function timeAmount(id,input,variant='current'){
 const {items,days,partial}=input
 const i=variant==='re'?42:timeRows[id],fatty=['sat','la','ala'].includes(id),energyPct=fatty||['carb','fat'].includes(id)
 if(input.reason||!Number.isInteger(days)||days<1||(!i&&id!=='la')||!['current','rawSalt','base','initial','re'].includes(variant))return null
 if(variant==='rawSalt'&&(id!=='salt'||input.record)||variant==='base'&&(id!=='b12'||!input.record||!timeHasLabel(items)))return null
 if(variant==='initial'&&!Object.hasOwn(timeFields,id)||variant==='re'&&id!=='vita')return null
 if(input.manual){
  if(!['current','re'].includes(variant)||!mainIds.includes(i))return null
  const value=parsedManual(i),energy=parsedManual(3)
  if(!Number.isFinite(value)||energyPct&&!(energy>0))return null
  return {amount:energyPct?share(value,i,energy):value,energy:energyPct?energy:null,complete:!partial,contributions:[],label:variant==='re'?'Eingabe in RE':'Manuelle Angabe',variant}
 }
 if(!items.length||items.some(([k,g])=>!Object.hasOwn(food,k)||!Number.isFinite(g)||g<=0))return null
 const rows=variant==='base'?items.map(([k,g])=>[b12Products.get(k)?.mode==='unknown'?k:b12Base(k),g]):items
 const total=sum(rows,days)
 let known=0,rawAmount=0,adjusted=false
 const contributions=rows.map(([key,g])=>{
  const foodItem=ensureFood(key),code=foodItem[1]
  const field=id==='la'?'F18:2CN6':id==='salt'?'NACL':timeFields[id]
  const source=field?catalog.component(code,field):null
  // Nur berichtigte Zahlen in derselben Einheit vergleichen. Aus ausgesetzten Werten keine frühere Summe bilden.
  const changed=source?.revision&&Number.isFinite(source.raw)&&Number.isFinite(source.value)
  if(changed)adjusted=true
  const n=variant==='rawSalt'||variant==='initial'&&changed?source.raw:id==='la'?source?.value:foodItem[i]
  const valid=Number.isFinite(n)
  const amount=valid?Materia.contribution(g,n)/days:null
  if(valid){known++;rawAmount+=amount}
  const origin=id==='b12'?b12Origin(key):''
  const component=field||wider[i]?.[3][0]||catalog.fields[i-3]
  return {code,title:foodItem[0],grams:g,amount,per100:n,origin,component,reason:valid?'':field?missingReason(code,field):fieldGap(key,i)}
 })
 if(variant==='initial'&&!adjusted)return null
 const quantity=known===0?null:id==='la'||['initial','rawSalt'].includes(variant)?rawAmount:total.t[i]
 const energy=energyPct?total.t[3]:null
 const complete=known===rows.length&&!partial&&variant!=='rawSalt'&&(!energyPct||energy>0&&!total.gaps[3].size)
 const amount=energyPct?(complete?share(quantity,id==='carb'?5:6,energy,total):null):quantity
 const label=variant==='initial'?'BLS vor Korrektur':variant==='re'?'In RE':id==='vita'?'In RAE':adjusted?'BLS berichtigt':
  variant==='rawSalt'?'Frühere Rechnung':variant==='base'?'Nur BLS 4.0':
  id==='b12'&&rows.some(([k])=>b12Products.has(k))?'Mit Produktangaben':id==='salt'&&!input.record?'Heutige Rechnung':'BLS 4.0'
 return {amount,complete,quantity,energy,contributions,label,variant}
}
function timeCompare(id,{sex=0,age=40,record=false}={}){
 const input=timeInput(id,record)
 if(input.reason)return input
 const rules=record?timeRules(id,p.sex,p.age,p.kg):timeRules(id,sex,age)
 if(!rules)return {reason:'Dieser Vergleich ist nicht belegt.'}
 const {then,now}=rules
 const foods=[]
 if(!then||['trans','fluoride'].includes(id)||id==='selenium'&&!input.manual)return {...rules,input,foods}
 // Ein einziger veröffentlichter Summenwert gilt nur für die vier genannten Portionen.
 if(id==='b12'&&!record)foods.push({label:'DGE-Beispiel 2018',amount:4.2,complete:true,variant:'published',contributions:[]})
 if(id==='salt'&&!record)foods.push(timeAmount(id,input,'rawSalt'))
 if(id==='b12'&&record&&timeHasLabel(input.items))foods.push(timeAmount(id,input,'base'))
 if(id==='vita'||Object.hasOwn(timeFields,id)){
  const earlier=timeAmount(id,input,id==='vita'?'re':'initial')
  if(earlier)foods.push(earlier)
 }
 const current=timeAmount(id,input)
 if(!current)return {reason:'Die Zufuhr lässt sich für diese Angaben nicht berechnen.'}
 foods.push(current)
 for(const basis of foods)basis.ratios=[then,now].map(r=>{
  // Verschiedene Stoffformen, Grenzen, Spannen und andere Fragestellungen bleiben getrennt.
  if((r===then&&rules.entry.oldGroup)||!basis.complete||!Number.isFinite(basis.amount)||![then,now].every(v=>Number.isFinite(v.value)&&v.value>0&&!v.op)||
     then.unit!==now.unit||['sodium','chloride','potassium','vitd','energy','zinc'].includes(id))return null
  return basis.amount/r.value
 })
 return {...rules,input,foods}
}

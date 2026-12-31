// Das Protokoll hat zwei Ebenen. Ein Tagesbefund ist auch dann sichtbar, wenn der
// Tag aus dem Mittel genommen wurde. Für die Balken gelten genau die gewählten Tage.
const hasSuppAt=n=>suppFor(n).length>0
const suppOnly=n=>!manual&&hasSuppAt(n)&&!hasFood(dayList()[n]||[])
const suppRecorded=(rows,n)=>hasFood(rows)||hasSuppAt(n)
const suppDayName=n=>manual&&manualPeriod?'Tagesdurchschnitt':manual||!week?'Ein Tag':['Montag','Dienstag','Mittwoch','Donnerstag','Freitag','Samstag','Sonntag'][n]
const suppDaySource=(base,i)=>base.manual?base.provided.has(i):base.items.some(([k,g])=>g>0&&ensureFood(k)[i]!=null)
const suppNumber=(v,i)=>i===31?vitDUnits(v):suppFmt(v)+' '+(i===29?'µg FÄ':unit(i))
function suppDay(n,foodTotals,selected){
 const rows=suppFor(n),fields={},notes=[],alerts=[],sums={},contributions=[],over={}
 // Am Grenzwert informieren. In „Über Obergrenze“ gehören nur höhere Mengen
 // und nur festgelegte Obergrenzen, keine Vorsorge- oder Sicherheitswerte.
 const warn=(i,amount,limit,message)=>{
  if(amount+1e-9<limit)return
  alerts.push(message)
  if(amount>limit+1e-9&&![36,56,60].includes(i))(over[i]??=[]).push(message)
 }
 const prop=i=>fields[i]??={extra:0,included:0,open:0,add:false,issues:new Set(),labels:[]}
 const mayCompare=i=>limitsAllowed()&&!conflictFor(i)
 let onlyDha=0
 for(const [j,row] of rows.entries()){
  const {qty,issues,v}=suppComponents(row)
  contributions.push({qty,issues,v})
  for(const [key,value] of Object.entries(v))sums[key]=(sums[key]||0)+value
  // Die Quelle (das einzelne Präparat) entscheidet, ob die DHA-Einordnung passt.
  if(v.dha>0&&Number.isFinite(v.epa)&&v.epa/v.dha<.3)onlyDha+=v.dha
  for(const [i,value] of Object.entries(qty)){
   const r=prop(i)
   if(row.overlap==='add'){r.add=true;r.extra+=value}
   else if(row.overlap==='included')r.included+=value
   else{r.open+=value;r.issues.add('Überschneidung unklar. Ich habe diese Menge nicht addiert.')}
   r.labels.push('Eintrag '+(j+1)+' · '+suppNumber(value,+i)+' · '+suppModes[row.overlap])
  }
  for(const [i,note] of Object.entries(issues))prop(i).issues.add(note)
 }
 for(const [id,r] of Object.entries(fields)){
  const i=+id,base=foodTotals.t[i]
  r.base=suppDaySource(foodTotals,i)?base:null
  if(r.base==null)r.issues.add('Die Menge aus deiner Ernährung fehlt.')
  if(r.included>base+1e-8)r.issues.add('Die als enthalten markierte Menge ist höher als die Eingabe. Bitte prüfe beide Werte.')
 }
 // Bei unbekannter Überschneidung werden keine Werte verrechnet. Ist bereits
 // eine der beiden Mengen hoch, bleibt der Hinweis auch ohne bekannte Gesamtsumme.
 function check(i,high,text){
  if(!mayCompare(i))return
  const r=fields[i],sum=foodTotals.t[i]+(r?.extra||0),products=r?r.extra+r.open+r.included:0
  if(Math.max(sum,products)+1e-9<high)return
  const measured=products>sum+1e-9?'allein aus den Einträgen für Präparate '+suppNumber(products,i):'erfasst '+suppNumber(sum,i)
  warn(i,Math.max(sum,products),high,name(i)+' · '+measured+'. '+text)
 }
 for(const [i,high] of Object.entries(fullLimits)){
  check(+i,high,limitTitle(+i)+' · '+suppNumber(high,+i)+' pro Tag aus allen Quellen.')
 }
 check(60,1500,'Das BfR rät vorsorglich zu höchstens 1.500 mg EPA und DHA pro Tag aus allen Quellen. Ein Fischessen allein belegt kein Risiko. Kläre regelmäßig hohe Mengen, besonders bei Herzerkrankungen, ärztlich.')
 if(onlyDha>=1000&&mayCompare(60))alerts.push('DHA · '+suppFmt(onlyDha)+' mg aus Präparaten mit fast nur DHA. Für diese Quellen bewertet die EFSA 1.000 mg täglich als sicher. Darüber ist das Risiko offen. Dies ist keine Obergrenze.')
 const form=(key,title,i,high,scope,ok=true)=>{
  if(key==null)return
  let line=title+' · '+suppNumber(key,i)
  if(ok&&mayCompare(i)){
   line+='. Obergrenze · '+suppNumber(high,i)+' pro Tag. '+scope
   warn(i,key,high,line)
  }
  notes.push(line)
 }
 const magnesium=['mgSalt','mgOx','mgCit','mgMix'].filter(k=>k in sums)
 if(magnesium.length||'mg'in sums){
  if(magnesium.length)form(magnesium.reduce((total,k)=>total+sums[k],0),'Magnesium aus den ausgewiesenen Verbindungen',11,250,'Für diese Obergrenze zählen bestimmte Verbindungen aus Präparaten, Wasser und Zusätzen. Natürliches Magnesium im Essen zählt nicht mit.')
  if('mg'in sums)notes.push('Magnesium · '+suppFmt(sums.mg)+' mg mit unklarer Verbindung. Der Anteil für die Obergrenze bleibt offen.')
 }
 for(const [key,title,high] of [['acid','Freie Nicotinsäure',10],['amide','Nicotinamid',900]]){
  if(!(key in sums))continue
  // mg der Verbindung, keine Niacinäquivalente.
  const allowed=mayCompare(47)&&!p.stage
  const line=title+' · '+suppFmt(sums[key])+' mg'+(allowed?' aus den Präparaten. Obergrenze · '+fmt(high)+' mg pro Tag.':' · kein persönlicher Grenzvergleich.')
  notes.push(line)
  if(allowed)warn(47,sums[key],high,line)
 }
 if('niacin'in sums)notes.push('Niacin · '+suppFmt(sums.niacin)+' mg mit unklarer Form. Die Obergrenzen für Nicotinsäure und Nicotinamid lassen sich damit nicht prüfen.')
 if('aRE'in sums||'aRAE'in sums)notes.push('Vitamin A · Der Anteil an vorgebildetem Vitamin A bleibt offen.')
 if('folUnknown'in sums)notes.push('Folat · Welche Form für die Obergrenze zählt, bleibt offen.')
 const forms={}
 for(const [i,keys] of [[41,['ret']],[29,['folMeal','folFast','folAcid','folMethyl']]]){
  const spec=formLimits[i]
  if(!fields[i]&&(!usable()||foodTotals.manual||foodTotals.t[i]<spec.high))continue
  const labelled=keys.filter(k=>k in sums)
  const labelledQty=labelled.reduce((a,k)=>a+sums[k],0)
  const additional=contributions.reduce((a,c,j)=>a+(rows[j].overlap==='add'?keys.reduce((b,k)=>b+(c.v[k]||0),0):0),0)
  const natural=foodForm(i,foodTotals)
  forms[i]={labelledQty,additional,known:labelled.length>0}
  if(!labelled.length){
   // Auch eine eindeutig bestimmte Teilmenge aus dem Essen kann die Grenze erreichen.
   if(usable()&&mayCompare(i)&&natural.amount!=null)warn(i,natural.amount,spec.high,spec.label+' · '+suppFmt(natural.amount)+' µg aus erfassten Lebensmitteln. Obergrenze · '+fmt(spec.high)+' µg pro Tag.')
   continue
  }
  const value=(natural.amount||0)+additional
  const line=spec.label+' · '+suppFmt(labelledQty)+' µg als Präparat oder Zusatz dokumentiert.'+
   (natural.amount!=null?' Mit eindeutig zugeordneten Lebensmittelangaben · '+suppFmt(value)+' µg.':' Der Anteil aus Lebensmitteln bleibt offen.')+
   (mayCompare(i)?' Obergrenze · '+fmt(spec.high)+' µg am Tag.':'')
  notes.push(line)
  if(mayCompare(i))warn(i,Math.max(value,labelledQty),spec.high,line)
 }
 if(fields[60]&&(!('epa'in sums)||!('dha'in sums)||fields[60].issues.size))notes.push('EPA und DHA · '+[...fields[60].issues].join(' '))
 if(rows.some(r=>r.overlap==='unknown'))notes.push('Bei unklarer Überschneidung bleibt der Eintrag getrennt. Bitte prüfe, ob er schon enthalten ist.')
 if(Object.values(fields).some(r=>r.issues.size))notes.push('Einzelne Beiträge bleiben offen. Die betroffenen Zeilen erklären den Grund.')
 return {n,selected,rows,fields,forms,notes,alerts,over}
}

function withSupplements(base,preview=false){
 const active=manual?[true]:includedDays()
 const plan=manual?[[]]:preview?draftPlan():dayList()
 const hasLabels=active.some((_,n)=>hasSuppAt(n))
 // Im Einzeltag auch auffällige Mengen aus der Ernährung allein berücksichtigen.
 if(!hasLabels&&(manual||!week)&&base.t[60]<1500&&base.t[41]<formLimits[41].high&&base.t[29]<formLimits[29].high&&Object.entries(fullLimits).every(([i,max])=>base.t[i]<max))return base
 const records=active.map((included,n)=>{
  if(!included&&!hasSuppAt(n)&&!hasFood(dayList()[n]||[]))return null
  const totals=manual||!week?base:plan?sum(plan[n],1):sum(dayList()[n],1)
  const record=suppDay(n,totals,included)
  return included||record.rows.length||record.alerts.length?record:null
 }).filter(Boolean)
 if(!hasLabels&&!records.some(d=>d.alerts.length))return base
 const s={...base,t:base.t.slice(),gaps:base.gaps.map(set=>new Set(set)),supp:{records,issues:{},added:{},preview,invalidPreview:preview&&!plan}}
 if(base.manual)s.provided=new Set(base.provided)
 for(const d of records){
  if(!d.selected)continue
  for(const [id,r] of Object.entries(d.fields)){
   const i=+id
   if(r.add){
    const value=r.extra/(manual?1:dayDivisor())
    s.t[i]+=value
    s.supp.added[i]=(s.supp.added[i]||0)+value
    if(s.manual)s.provided.add(i)
   }
   for(const issue of r.issues){
    s.gaps[i].add('Präparate')
    ;(s.supp.issues[i]??=new Set()).add(issue)
   }
  }
 }
 if(!manual&&records.some(d=>d.selected&&d.rows.length&&!hasFood((plan||dayList())[d.n])))for(const i of phaseIds(p)){
  if(!base.items.length||base.items.some(([k,g])=>g>0&&ensureFood(k)[i]!=null))s.gaps[i].add('Tag ohne Essen')
 }
 return s
}
const previewTotals=()=>withSupplements(sum(altered(),1),true)
function excessNotes(s,i){
 if(!s.supp||!limitsAllowed()||conflictFor(i))return []
 return s.supp.records.flatMap(d=>(d.over[i]||[]).map(line=>(week&&!manual?suppDayName(d.n)+(d.selected?'':' · außerhalb des gewählten Mittels')+' · ':'')+line))
}
const suppInTotals=(s,i)=>s.supp&&Object.hasOwn(s.supp.added,i)
const suppNotesFor=(s,i)=>[...(s.supp?.issues[i]||[])].join(' ')
function suppRowText(s,i){
 const list=[]
 for(const d of s.supp?.records||[]){
  const field=d.fields[i]
  if(field&&d.selected&&field.labels.length)list.push((week&&!manual?days[d.n]+' · ':'')+field.labels.join(' / '))
 }
 return list.join(' | ')
}

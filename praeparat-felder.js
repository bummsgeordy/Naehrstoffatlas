// Je Entwurf und Tag die Originaleinheit und die tatsächlich verwendete Anzahl erhalten.
// Keine Produktnamen oder automatisch angenommenen Einnahmen im persönlichen Protokoll.
const supplementBook=new Map()
const suppKey=()=>manual?'manual':customKey()
const suppIndex=()=>manual?0:day
const suppFor=n=>manual&&manualPeriod?[]:supplementBook.get(suppKey())?.[n]||[]
function putSupp(n,items){
 if(!supplementBook.has(suppKey()))supplementBook.set(suppKey(),days.map(()=>[]))
 supplementBook.get(suppKey())[n]=items
}
const suppModes={add:'Zusätzlich',included:'Schon enthalten',unknown:'Überschneidung unklar'}
const supplementGroups=[
 {title:'Omega-3',hint:'EPA steht für Eicosapentaensäure, DHA für Docosahexaensäure. Nur einzeln ausgewiesene Mengen eintragen. 0 bedeutet ausdrücklich null, ein leeres Feld bleibt offen.',fields:{oil:['Fisch- oder Algenöl','mg'],epa:['EPA','mg'],dha:['DHA','mg']}},
 {title:'Vitamin D',hint:'Nur D₂ oder D₃. Wähle eine Angabe der Packung. 1 µg entspricht 40 Internationalen Einheiten (I.E.).',choose:true,fields:{d:['Vitamin D₂ oder D₃','µg'],iu:['Vitamin D₂ oder D₃','I.E.']}},
 {title:'Magnesium',hint:'Gib die Menge reinen Magnesiums ein. Die Verbindung findest du oft in der Zutatenliste. Bei einer Mischung müssen alle Verbindungen unten genannt sein. Bei weiteren oder unklaren Formen bleibt der Vergleich offen.',choose:true,fields:{mg:['Verbindung unklar oder andere','mg'],mgOx:['Als Magnesiumoxid','mg'],mgCit:['Als Magnesiumcitrat','mg'],mgSalt:['Als Chlorid, Sulfat, Aspartat oder Lactat','mg'],mgMix:['Mischung nur aus den genannten Verbindungen','mg']}},
 {title:'Vitamin B6',fields:{b6:['Vitamin B6','mg']}},
 {title:'Niacin · B3',hint:'Die Form entscheidet über die Obergrenze. Auch bei einer Mischung ohne Einzelmengen wähle „Form unklar“.',choose:true,fields:{niacin:['Form unklar','mg'],acid:['Freie Nicotinsäure','mg'],amide:['Nicotinamid','mg']}},
 {title:'Folsäure und Folat',hint:'Die Einnahmezeit beeinflusst die Umrechnung in Folatäquivalente (FÄ). Bei den Salzen trage die Folatmenge ein, nicht das Gewicht des Salzes.',choose:true,fields:{folUnknown:['Form unklar','µg'],folAcid:['Folsäure · Zeitpunkt unklar','µg'],folMeal:['Folsäure zum Essen','µg'],folFast:['Folsäure nüchtern','µg'],folMethyl:['5-Methyltetrahydrofolat als Calcium- oder Glucosaminsalz','µg']}},
 {title:'Vitamin A',hint:'Entweder die einzelnen Bestandteile oder den Gesamtwert eintragen. RE sind Retinoläquivalente, RAE Retinolaktivitätsäquivalente. Aus reinem β-Carotin in Präparaten schätze ich die Aufnahme nicht.',fields:{ret:['Vorgebildetes Vitamin A als Retinol','µg'],beta:['β-Carotin als Stoffmenge','µg'],aRE:['Nur Gesamtwert','µg RE'],aRAE:['Nur Gesamtwert','µg RAE']}},
 {title:'Kreatin',hint:'Gib nur ausdrücklich angegebenes Kreatin an. Es ist kein Tagesziel im Atlas. Pulvergewicht und Kreatinmenge können sich unterscheiden.',fields:{creatine:['Kreatin','g']}},
 {title:'Weitere Vitamine',fields:{b12:['Vitamin B12','µg'],b1:['Vitamin B1','mg'],b2:['Vitamin B2','mg'],b5:['Pantothensäure · B5','mg'],biotin:['Biotin · B7','µg'],vitC:['Vitamin C','mg']}},
 {title:'Weitere Mineralstoffe',fields:{ca:['Calcium','mg'],iodine:['Jod','µg'],iron:['Eisen','mg'],zinc:['Zink','mg'],selenium:['Selen','µg']}}
]
const supplementFields=Object.assign({},...supplementGroups.map(g=>g.fields))
const suppDaily=(item,key)=>item.values[key]*item.count
const suppFmt=v=>v>0&&v<.000001?'< 0,000001':fmt(v,6)
const suppUnit=(key,v)=>key==='iu'||key==='d'?vitDUnits(key==='iu'?v/Materia.vitaminDIU(1):v):suppFmt(v)+' '+supplementFields[key][1]
function suppError({count,overlap,values:v}){
 const valid=x=>Number.isFinite(x)&&x>=0&&Math.round(x*1e6)/1e6===x
 if(!valid(count)||count<=0||count>100)return 'Prüfe die Anzahl. Möglich sind mehr als 0 und höchstens 100 Einheiten pro Tag.'
 if(typeof overlap!=='string'||!Object.hasOwn(suppModes,overlap))return 'Wähle, ob die Menge bereits enthalten ist.'
 if(!v||typeof v!=='object'||Array.isArray(v)||!Object.keys(v).length)return 'Wähle mindestens einen Inhaltsstoff und trage die Menge ein.'
 if(!Object.entries(v).every(([k,n])=>Object.hasOwn(supplementFields,k)&&valid(n)&&n<=1000000))return 'Bitte prüfe Mengen und Einheiten. Nur Zahlen von 0 bis 1.000.000 mit bis zu sechs Nachkommastellen sind möglich.'
 if(supplementGroups.some(g=>g.choose&&Object.keys(g.fields).filter(k=>k in v).length>1))return 'Wähle nur eine Form pro Mengenangabe.'
 if(('aRE'in v||'aRAE'in v)&&('ret'in v||'beta'in v||'aRE'in v&&'aRAE'in v))return 'Vitamin A nur einmal erfassen. Wähle die Bestandteile oder eine Einheit für den Gesamtwert.'
 if('oil'in v&&(v.epa||0)+(v.dha||0)>v.oil+1e-8)return 'EPA und DHA zusammen sind höher als die Ölmenge. Prüfe, ob die Angaben für dieselbe Portion gelten.'
 return ''
}
function suppFileCheck(list,n,entry){
 fileCheck(Array.isArray(list)&&list.length===n&&!(entry.mode==='values'&&entry.period===1))
 fileCheck(list.some(rows=>Array.isArray(rows)&&rows.length))
 for(const rows of list){
  fileCheck(Array.isArray(rows)&&rows.length<=50,'Höchstens 50 Einträge für Präparate pro Tag sind möglich.')
  for(const item of rows){
   fileKeys(item,['count','overlap','values'])
   const error=suppError(item)
   fileCheck(!error,error)
  }
 }
}
function suppSnapshot(){
 const list=Array.from({length:manual?1:dayList().length},(_,i)=>suppFor(i))
 return list.some(rows=>rows.length)?{supplements:structuredClone(list)}:{}
}
function suppSummary(item){
 return Object.keys(item.values).map(key=>{
  const group=supplementGroups.find(g=>Object.hasOwn(g.fields,key))
  const title=group.choose&&!['d','iu'].includes(key)||['aRE','aRAE'].includes(key)?group.title+' · ':''
  return title+supplementFields[key][0]+' '+suppUnit(key,suppDaily(item,key))
 }).join(' · ')
}

// Das Etikett wird auf die vorhandenen Analysezeilen abgebildet. Für spezielle
// Sicherheitsfragen bleiben die einzelnen Mengen in der Originalform erhalten.
function suppComponents(item){
 const qty={},issues={},v=Object.fromEntries(Object.keys(item.values).map(k=>[k,suppDaily(item,k)]))
 const add=(i,n)=>qty[i]=(qty[i]??0)+n
 const issue=(i,note)=>issues[i]=note
 for(const [k,i] of Object.entries({d:31,b6:49,b12:8,b1:46,b2:9,b5:48,biotin:50,vitC:38,ca:10,iodine:37,iron:36,zinc:39,selenium:54,mg:11,mgOx:11,mgSalt:11,mgCit:11,mgMix:11,niacin:47,acid:47,amide:47,aRAE:41,aRE:42})){
  if(k in v)add(i,v[k])
 }
 if('iu'in v)add(31,v.iu/Materia.vitaminDIU(1))
 if('ret'in v){add(41,v.ret);add(42,v.ret)}
 if('aRE'in v||'aRAE'in v)issue('aRE'in v?41:42,'Ohne Aufteilung kann ich den Gesamtwert nicht in die andere Einheit umrechnen.')
 if('beta'in v)for(const i of [41,42])issue(i,'β-Carotin aus dem Präparat bleibt separat. Der Umrechnungsfaktor für Gemüse passt hier nicht.')
 if('folMeal'in v||'folFast'in v)add(29,folicEquivalent(v.folMeal??v.folFast,'folFast'in v))
 if('folUnknown'in v||'folAcid'in v||'folMethyl'in v)issue(29,'Form oder Einnahmezeit erlauben hier keine verlässliche Umrechnung in Folatäquivalente.')
 if('epa'in v||'dha'in v||'oil'in v){
  if('epa'in v||'dha'in v)add(60,(v.epa??0)+(v.dha??0))
  if('dha'in v)add(61,v.dha)
  else issue(61,'Der DHA-Anteil fehlt.')
  if(!('epa'in v&&'dha'in v))issue(60,'Nur ausgewiesene Fettsäuren zählen. Fehlende Anteile bleiben offen, auch wenn die Ölmenge bekannt ist.')
 }
 return {qty,issues,v}
}

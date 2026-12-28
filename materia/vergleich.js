// Zuordnung zur kompakten Atlas-Projektion. Foodie kann die Stoffschlüssel direkt verwenden.
const materiaRows={4:'protein',5:'carb',6:'fat',7:'fiber',8:'b12',9:'b2',10:'calcium',11:'magnesium',28:'salt',29:'folate',30:'potassium',31:'vitd',36:'iron',37:'iodine',38:'vitc',39:'zinc',40:'sodium'}
function materiaCell(id,a,sex){
 const row=materiaIndex.rows[id],r=row?.refs[a]
 if(!r||![0,1].includes(sex))return null
 const out={id,a,unit:row.unit,...r,value:r.value??(sex?r.male:r.female)}
 out.components=r.components?[...r.components]:row.forms?[row.forms[out.unit]]:[...row.bls,...(row.additional?.[a]||[])]
 if(r.fromId||r.sameAs){
  const base=materiaCell(r.fromId||r.sameAs,a,sex)
  out.value=r.sameAs?base.value:id==='salt'?base.value*2.5/1000:base.value*1000/2.5
  out.op=base.op
  out.form=r.sameAs?'Dieselbe Bewertung wie bei Natrium':base.type+' · Faktor 2,5'
 }
 if(id==='iron'&&a==='F'&&sex)delete out.form
 return out
}

// Mittlerer Gruppenbedarf in MJ/Tag. EFSA DRV Summary, Tabelle 1, PAL 1,4 / 1,6 / 1,8.
// Ab 80 und für PAL 2,1 gibt es hier keine passende Zeile. Keine Interpolation.
function materiaEnergyGroup({age,sex,activity}){
 if(age<19||age>=80||![0,1,2].includes(activity)||![0,1].includes(sex))return null
 const table=[
  [[7.9,9,10.1],[9.8,11.2,12.6]],[[7.6,8.7,9.8],[9.5,10.8,12.2]],
  [[7.5,8.6,9.7],[9.3,10.7,12]],[[7.5,8.5,9.6],[9.2,10.5,11.9]],
  [[6.8,7.8,8.8],[8.4,9.6,10.9]],[[6.8,7.7,8.7],[8.3,9.5,10.7]]
 ]
 const j=Math.max(0,Math.floor(age/10)-2)
 return {mj:table[j][sex][activity],ageBand:j?`${20+j*10}–${29+j*10}`:'18–29',pal:[1.4,1.6,1.8][activity]}
}

// Zusätzliche Lesewerte. Ausgeschlossen von Bewertung, Simulation und Export.
// Der Geltungsbereich der persönlichen Marker wird nie erweitert.
function materiaMore(i,p){
 if(!materiaRules(i,0,p).some(o=>o.a==='D'))return []
 const {age,sex,iron,phytate,activity}=p
 if(i===3){
  if(activity>2)return []
  const j=age<25?0:age<=50?1:age<=70?2:3
  const mj=[[[8.3,9.4,10.6],[10.4,11.8,13.2]],[[8,9,10.2],[9.9,11.3,12.7]],[[7.2,8.3,9.3],[9,10.3,11.6]],[[7.1,8.2,9.2],[8.8,10.1,11.3]]][j][sex][activity]
  return [{id:'energy',a:'R',value:mj,unit:'MJ',type:'Gruppenwert',form:'PAL '+['1,4','1,6','1,8'][activity],src:'R_protein',at:'Tabelle 8 · '+['18–24','25–50','51–70','ab 71'][j]+' Jahre'}]
 }
 const id=materiaRows[i]
 if(!id||i===36&&!sex&&(age>=65||iron===3))return []
 const result=[]
 for(const a of ['R','N','F','U']){
  // N = DRI. B12 und Eisen sind schon in den ausführlichen Quellen der jeweiligen Zeile enthalten.
  if(a==='N'&&[8,36].includes(i))continue
  const r=materiaCell(id,a,sex)
  if(!r||r.text)continue
  const band=age<31?'19–30':age<=50?'31–50':age<=70?'51–70':'ab 71'
  if(a==='R'){
   if([11,30,31,37,8,9,10,29,38,39,36,4,28].includes(i)){
    r.at=r.at.split(' · ')[0]+' · '+(age<25?'18–24':age<=50?'25–50':age<=70?'51–70':'ab 71')+' Jahre'
   }
   if(i===7)r.form='mindestens 3 g/MJ, typische Tagesmenge'
   if(i===10&&age<25)r.value=1000
   if(i===31){
    if(age>=75){r.value=20;r.form='ab 75 Jahren'}
    else r.form='mit sommerlicher Eigenbildung'
   }
   if(i===39){
    if(phytate!==2)continue
    if(age>50)r.value=age>70?[9.3,12.1][sex]:[9.5,12.4][sex]
   }
   if(i===36){
    if(!sex&&iron===2&&age<=50)continue
    if(age>50&&!sex)r.value=iron===1?15:8
   }
  }
  if(a==='N'||a==='U'){
   if(![5,6].includes(i))r.at=band+' Jahre'
   if(a==='U'&&[37,40].includes(i))r.at=age<30?'18 bis unter 30 Jahre':age<50?'30 bis unter 50 Jahre':age<65?'50 bis unter 65 Jahre':age<75?'65 bis unter 75 Jahre':'ab 75 Jahren'
   if(a==='U'&&i===28)r.at='ab 18 Jahren'
   if(i===4&&a==='U'&&age>70)r.value=[.94,1.07][sex]
   if(i===7&&a==='N'&&age>50)r.value=[21,30][sex]
   if(i===9&&a==='U'&&age>70)r.value=[1.3,1.6][sex]
   if(i===10&&(age>70||!sex&&age>50))r.value=a==='U'?1300:1200
   if(i===11&&age<=30)r.value=[310,400][sex]
   if(i===31){
    if(a==='N'&&age>70)r.value=20
    if(a==='U'){r.value=age>70?15:age>50?10:5;r.form=band+' Jahre'}
   }
   if(i===36){
    if(!sex&&((age<=50)!==(iron===1)))continue
    if(age>50)r.value=8
    r.form='nach Altersgruppe'
   }
  }
  if(a==='F'){
   if(i===4&&age>=65)continue
   if(i===10&&age<25){r.value=1000;r.at='18–24 Jahre'}
   if(i===39&&phytate!==2)continue
   if(i===36&&!sex)r.form=iron===2?'nach der Menopause':'bei üblichen Verlusten, bei hohen Verlusten 16 mg'
  }
  result.push(r)
 }
 return result
}

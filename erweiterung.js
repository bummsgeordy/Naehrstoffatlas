// Projektion auf die unveränderte Materia-Fassung. Je Zeile nur eine gemeinsame Bezugsgröße.
// Name, Schlüssel, Anzeigeeinheit, BLS-Felder, Roh-Einheit, Umrechnung, passende Referenzwerke.
const wider={
 41:['Vitamin A · RAE','vita','µg RAE',['VITAA'],'µg',1,'D'],
 42:['Vitamin A · RE','vita','µg RE',['VITA'],'µg',1,'E'],
 43:['Vitamin E','vite','mg',['VITE'],'mg',1,'DE'],
 44:['Vitamin K','vitk','µg',['VITK'],'µg',1,'D'],
 45:['Vitamin K1','vitk','µg',['VITK1'],'µg',1,'E'],
 46:['Vitamin B1','b1','mg',['THIA'],'mg',1,'DE'],
 47:['Niacin · B3','b3','mg NE',['NIAEQ'],'mg',1,'DE'],
 48:['Pantothensäure · B5','b5','mg',['PANTAC'],'mg',1,'DE'],
 49:['Vitamin B6','b6','mg',['VITB6'],'µg',.001,'DE'],
 50:['Biotin · B7','biotin','µg',['BIOT'],'µg',1,'DE'],
 51:['Cholin','choline','mg',[],'mg',1,'E'],
 52:['Chlorid','chloride','mg',['CLD'],'mg',1,'DE'],
 53:['Phosphor','phosphorus','mg',['P'],'mg',1,'DE'],
 54:['Selen','selenium','µg',[],'µg',1,'DE'],
 55:['Kupfer','copper','mg',['CU'],'µg',.001,'DE'],
 56:['Mangan','manganese','mg',['MN'],'µg',.001,'DE'],
 57:['Molybdän','molybdenum','µg',['MO'],'µg',1,'DE'],
 58:['Chrom','chromium','µg',['CR'],'µg',1,'D'],
 59:['Wasser insgesamt','water','l',['WATER'],'g',.001,'DE'],
 60:['EPA und DHA','epa','mg',['F20:5CN3','F22:6CN3'],'g',1000,'DE'],
 61:['DHA','epa','mg',['F22:6CN3'],'g',1000,''],
 62:['Koffein',null,'mg',[],'mg',1,'']
}
const fieldCount=1+Math.max(...Object.keys(wider).map(Number))
const atlasRows={...materiaRows,...Object.fromEntries(Object.entries(wider).map(([i,x])=>[i,x[1]]))}
const sections=[
 ['Energie und Makronährstoffe',[3,4,5,6,7,60,59]],
 ['Vitamine und Cholin',[8,29,31,38,9,41,42,43,44,45,46,47,48,49,50,51]],
 ['Mineralstoffe und Salz',[28,10,30,11,40,52,53]],
 ['Spurenelemente',[36,37,39,54,55,56,57,58]]
]
const mainIds=sections.flatMap(([,ids])=>ids)
const fieldHint={
 41:'Retinolaktivitätsäquivalente (RAE) gewichten die Vorstufen anders als Retinoläquivalente (RE). Beide Zeilen beschreiben dasselbe Vitamin. Bitte nicht addieren.',
 42:'Retinoläquivalente (RE) sind die Bezugsgröße der EFSA. Eine Umrechnung aus Retinolaktivitätsäquivalenten (RAE) allein ist ohne die Zusammensetzung nicht möglich.',
 43:'Verglichen wird α-Tocopherol. Ältere Angaben in Tocopheroläquivalenten sind nicht direkt vergleichbar.',
 44:'Gesamtgehalt an Vitamin K. Die nächste Zeile zeigt die Teilmenge K1 separat.',
 45:'Die EFSA leitet ihre Empfehlung für Phyllochinon (Vitamin K1) ab. K1 ist im Gesamtwert bereits enthalten.',
 47:'NE steht für Niacinäquivalente. Sie berücksichtigen auch die Bildung aus Tryptophan.',
 51:'Die EFSA gibt eine angemessene Zufuhr an. Für Cholin enthält der BLS 4.0 keine eigene Spalte.',
 54:'Im BLS 4.0 fehlt eine eigene Spalte für Selen. Ein Tageswert kann manuell eingetragen werden.',
 58:'Die DGE veröffentlicht einen Schätzbereich. Ob Gesunde Chrom über das Essen brauchen, ist offen. Die EFSA hat keinen Referenzwert abgeleitet. Aus dem Schätzbereich lässt sich keine Bedarfsdeckung ablesen.',
 59:'Hier zählt Wasser aus Getränken und Speisen. Wenn du gesund bist, regulieren Durst und Nieren die Flüssigkeitsbilanz. Eine exakte Trinkmenge musst du meist nicht erreichen.',
 60:'Summe der langkettigen Omega-3-Fettsäuren EPA und DHA. Bei fehlendem Einzelwert ist der Beitrag des Lebensmittels offen.'
}
function projectedFood(original){
 const copy=original.slice()
 for(const [i,[,,u,fields,raw,factor]] of Object.entries(wider)){
  const cells=fields.map(f=>catalog.component(copy[1],f))
  if(cells.some(c=>!c||c.unit!==raw||c.basisGrams!==100))throw Error('BLS-Einheit prüfen · '+u)
  copy[i]=!cells.length||cells.some(c=>c.value==null)?null:cells.reduce((v,c)=>v+c.value,0)*factor
 }
 return copy
}
// Nur ausgewählte Lebensmittel erweitern. Der gemeinsame Katalog bleibt unverändert.
function ensureFood(id){
 if(food[id].length<fieldCount)food[id]=projectedFood(food[id])
 return food[id]
}
function fieldGap(k,i){
 if(i===8&&b12Origin(k))return 'offen'
 if(!wider[i])return missingReason(food[k][1],catalog.fields[i-3])
 const fields=wider[i][3]
 return fields.length?fields.filter(f=>catalog.component(food[k][1],f).value==null).map(f=>missingReason(food[k][1],f)).join(' · '):'keine BLS-Spalte'
}
const widerKey=(i,a)=>'atlas_'+i+'_'+a
for(const [i,[title,id,,,,,systems]] of Object.entries(wider)){
 for(const a of systems){
  const cell=materiaIndex.rows[id].refs[a]
  src[widerKey(i,a)]=[materiaIndex.systems[a]+' · '+title,materiaIndex.urls[cell.src]]
 }
}
// Wasser aus Getränken und Speisen in ml. Die dritte Spalte der DGE (Oxidationswasser) entfällt.
const waterSplit=age=>[[1470,890],[1410,860],[1230,740],[1310,680]][age<25?0:age<51?1:age<65?2:3]
function additionalRules(i,person){
 const model=trainingModel(person)
 if(!model||person.stage||clinicalHold(person))return []
 const {age,sex}=person
 const [title,id,,,,,systems]=wider[i]
 const band=age<25?0:age<51?1:age<65?2:3
 return [...systems].filter(a=>!(a==='E'&&[46,47].includes(i)&&model.open)).map(a=>{
  const r=materiaCell(id,a,sex)
  let x=r.range?.slice()??r.value
  let t=r.range?'interval':({PRI:'pri',AI:'ai','Sicher und angemessen':'safe','Empfohlene Zufuhr':'point','Schätzwert':'est'})[r.type]||'guide'
  let basisText=sexes[sex]+' · '+(a==='D'?ageLine(age):'Erwachsene')
  if(a==='D'){
   if(i===41&&sex&&age>=65)x=800
   if(i===44&&age>=51)x=sex?80:65
   if(i===46&&sex&&band!==1)x=[1.3,1.2,1.2,1.1][band]
   if(i===47&&band!==1)x=(sex?[16,15,15,14]:[13,12,11,11])[band]
   if(i===59){
    const [drink,meals]=waterSplit(age)
    basisText=ageLine(age)+' · '+drink+' ml Getränke + '+meals+' ml aus Speisen'
    x=(drink+meals)/1000
   }
  }else if(i===46||i===47){
   // Referenzenergie aus dem Profil, unabhängig von der erfassten Kalorienmenge.
   const mj=model.kcal*.004184
   basisText=fmt(x,2)+' '+r.unit+' × '+fmt(mj,3)+' MJ aus dem geschätzten Verbrauch ('+fmt(model.kcal,0)+' kcal)'
   x*=mj
  }
  const where=a==='D'?(i>=55&&i<=58?r.at:ageLine(age)):r.at
  return {a,t,x,k:widerKey(i,a),basisText,at:materiaIndex.systems[a]+' · '+title+' · '+where,
    note:[fieldHint[i],a==='E'&&[46,47].includes(i)?'Der Atlas rechnet die EFSA-Nährstoffdichte anhand des geschätzten Energiebedarfs in eine Tagesmenge um.':'',t==='interval'?'Beide Ränder zeigen einen Schätzbereich, keine Sicherheitsgrenzen.':''].filter(Boolean).join(' ')||r.type+' für Erwachsene.'}
 })
}

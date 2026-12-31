
// Only public reference material. Profile and intake stay in memory.
src.efsa=['Protein · EFSA Journal 2012, 2557','https://doi.org/10.2903/j.efsa.2012.2557']
src.eisenInfo=['Eisenpräparate · BfR','https://www.bfr.bund.de/veroeffentlichung/fragen-und-antworten-zu-eisen-in-lebensmitteln/']
let expert=false
function tagged(i,cal,person,rules=materiaRules){
 if(person.lowIntake||person.gdm||Materia.weightHold(person))return []
 const {age,kg,activity,sex,iron,phytate}=person
 const items=wider[i]&&rules===materiaRules?additionalRules(i,person):rules(i,cal,person)
 const weight=i===4&&rules===materiaRules?proteinWeight(person):null
 const result=weight?adjustedRules(person,weight):rules===materiaRules?trainingRules(i,person,items):items
 return result.map(o=>({...o,basis:{cal,age,kg,activity,sex,iron,phytate}}))
}
function ageLine(a){
 return a<25?'19 bis unter 25 Jahre':a<51?'25 bis unter 51 Jahre':a<65?'51 bis unter 65 Jahre':'65 Jahre und älter'
}
const dgePhytateMg=[0,330,660,990]
function originText(i,o){
 if(o.basisText)return o.basisText
 const {kg,cal,age,activity,sex,phytate,iron}=o.basis
 const kcal=cal>0?`${fmt(cal,1)} kcal`:''
 switch(o.k){
 case 'protein':case 'efsa':{
  const factor=Materia.protein(1,age)[o.k==='efsa'?'efsa':'dge']
  return `${factor.toLocaleString('de-DE',{minimumFractionDigits:1,maximumFractionDigits:2})} g/kg Körpergewicht × ${fmt(kg,3)} kg`
 }
 case 'senior':return `mindestens ${fmt(o.perKg)} g/kg Körpergewicht × ${fmt(kg,3)} kg`
 case 'energy':return `${fmt(kg,3)} kg · ${age} Jahre · ${sexes[sex].toLowerCase()} · ${['überwiegend sitzend','sitzend mit Gehpausen','stehend oder gehend','körperlich schwere Arbeit'][activity]}`
 case 'efEnergy':return `${fmt(o.mj)} MJ · ${o.ageBand} Jahre · PAL ${fmt(o.pal)}`
 case 'efSalt':return 'aus 2.000 mg Natrium · keine Grenze'
 case 'efZn':return fmt(o.mg)+' mg Phytat'
 case 'efC':return 'für Nichtrauchende'
 case 'efCa':return age<25?'bis 24 Jahre':'ab 25 Jahren'
 case 'dgeFat':case 'dgeCarb':case 'carb':case 'fat':return kcal?`Anteil an ${kcal} aus der Nahrung`:'Anteil an der Energiezufuhr'
 case 'ada':return i===7?`14 g je 1.000 kcal · ${kcal} Zufuhr`:i===28?`Natrium unter ${fmt(o.sodiumMg,0)} mg · Salzfaktor ${fmt(o.saltFactor)} · bei klinischer Eignung`:'bei klinischer Eignung'
 case 'ddg':return `Dichte ${o.per1000} g je 1.000 kcal${o.densityAmount==null?' · Umrechnung offen':` · bei ${kcal} rechnerisch ${fmt(o.densityAmount,2)} g`} · kein zweites Ziel`
 case 'easd':return 'Tagesangabe · Dichte in der Quelle 4 g je 1.000 kJ'
 case 'vd':return 'bei fehlender Eigenbildung'
 case 'efVitD':return 'bei minimaler Eigenbildung'
 case 'efUL':return 'Vitamin-D-Äquivalente · langfristige orale Gesamtzufuhr einschließlich Präparaten'
 case 'zinc':return [null,'niedrige','mittlere','hohe'][phytate]+' Phytatzufuhr · ca. '+dgePhytateMg[phytate]+' mg'
 case 'iomFe':if(!sex&&iron===1)return 'Menstruation ohne orale Kontrazeptiva'
 case 'efFe':case 'fe':return sex?'männliche Referenzgruppe':age>=65?'weiblich · ab 65 Jahren':ironLabels[iron]
 default:return ''
 }
}
// Im EFSA-Bericht liegen die Tabellen für Frauen jeweils zwei Seiten weiter.
// Nur die beiden expliziten Anker ändern, nie andere Berichte mit derselben Seitenzahl.
function referenceUrl(url,sex){
 if(sex!==0)return url
 if(url===materiaIndex.urls.E_potassium)return url.replace('#page=45','#page=47')
 if(url===materiaIndex.urls.E_vita)return url.replace('#page=72','#page=74')
 return url
}
function referenceAt(at,sex){
 if(sex!==0&&sex!==1)return at
 return at.replace('Tabellen 5 und 7',sex?'Tabelle 5, S. 45':'Tabelle 7, S. 47')
          .replace('Tabellen 9 und 11',sex?'Tabelle 9, S. 72':'Tabelle 11, S. 74')
}
function locator(i,o){
 if(o.at)return referenceAt(o.at,o.basis?.sex)
 const {age,sex}=o.basis
 const a=ageLine(age)
 const table=title=>`Tabelle „${title}“ · Erwachsene · ${a} · ${sexes[sex].toLowerCase()}`
 if(atlasCells[o.k]){
  const [n,a]=atlasCells[o.k],row=materiaIndex.rows[materiaRows[n]]
  const at=({dgeFat:'Tabelle Fett · Erwachsene, Aktivität beachten',efZn:(sex?'Tabelle 5, S. 45':'Tabelle 7, S. 47')+' · '+originText(i,o),efFe:'Abstract · PRI · '+originText(i,o)})[o.k]||row.refs[a].at
  return materiaIndex.systems[a]+' · '+row.label+' · '+referenceAt(at,sex)
 }
 return ({
 efEnergy:'EFSA · DRV Summary Report · Tabelle 1 · '+originText(i,o),
 iomFe:'IOM 2001 · Iron · Summary und Adults · '+originText(i,o),
 protein:`${table('Protein')} · Spalte g/kg Körpergewicht pro Tag · Fußnoten a, b${age>=65?', d':''}`,
 efsa:'Scientific Opinion on Dietary Reference Values for protein · Abstract · healthy adults · PRI · alle Altersgruppen',
 senior:'ESPEN 2022 · Clinical nutrition and hydration in geriatrics · S. 959–960 · Einführung und Empfehlung 2 (R2)',
 energy:'FAQ Energiezufuhr · Fragen 6 und 7 · Ruheenergieverbrauch und körperliche Aktivität',
 carb:'EFSA Journal 2010, 1462 · Abstract · Reference Intake range for carbohydrates',
 fat:'EFSA Journal 2010, 1461 · Abstract · total fat, adults',
 fiber:'FAQ Ballaststoffe · Frage 5 · Richtwert für Erwachsene',
 efFiber:'EFSA Journal 2010, 1462 · Abstract · dietary fibre, normal laxation in adults',
 ddg:'DDG 2026 · Typ-2-Diabetes · PDF-S. 8 · Ballaststoffe allgemein · geringe Evidenz für die Menge',
 easd:'DNSG/EASD 2023 · Carbohydrates · Empfehlung zur Ballaststoffzufuhr bei Diabetes',
 ada:`Standards of Care 2027 · Kapitel 5 · Tabelle 5.1 · ${i===7?'Empfehlung 5.23 zu Ballaststoffen':'Empfehlung 5.19 zu Natrium'}`,
 salt:'FAQ Speisesalz · Frage 5 · Orientierungswert für die Speisesalzzufuhr',
 whosalt:'Sodium reduction · WHO recommendations · Adults · Natrium und Salzäquivalent',
 b12:'Tabelle „Vitamin B12“ · Schätzwert für Erwachsene · '+a,usb12:'Vitamin B12 · Health Professional Fact Sheet · Tabelle 1 · 19+ years',
 b2:table('Riboflavin'),ca:table('Calcium'),mg:table('Magnesium'),pot:table('Kalium'),fol:table('Folat')+' · Folatäquivalente',
 sodium:table('Natrium'),iod:table('Jod'),vitc:table('Vitamin C')+' · Nichtrauchende',
 vd:`Tabelle „Vitamin D“ · ${age<65?'Jugendliche und Erwachsene (15 bis unter 65 Jahre)':'Erwachsene (ab 65 Jahre)'} · fehlende endogene Synthese · Fußnote c`,
 efVitD:'EFSA Journal 2016, 4547 · Abschnitte 5.3.2 und 6.1 · Erwachsene',
 efUL:'EFSA Journal 2023, 8145 · Abstract · Obergrenze für Erwachsene, Gesamtzufuhr',
 fe:table('Eisen')+' · '+originText(i,o)+' · Zuordnung und Fußnoten beachten',
 zinc:table('Zink')+' · '+originText(i,o)
 })[o.k]
}
function smallBasis(i,o){
 const t=originText(i,o)
 return t?`<small class="basis">(${t})</small>`:''
}
function sourceLink(i,o){
 const [title,url]=src[o.k]
 // Text fragments contain only published table labels. All links work without fragment support.
 const fragment=o.k==='protein'?ageLine(o.basis.age):o.k==='fiber'?'Wie hoch ist der Richtwert für die Zufuhr von Ballaststoffen':o.k==='salt'?'Gibt es einen Orientierungswert für die Speisesalzzufuhr':''
 const target=fragment?url+'#:~:text='+encodeURIComponent(fragment):referenceUrl(url,o.basis?.sex)
 return `<div class="location"><strong>Fundstelle</strong><br>${locator(i,o)}<br>${link(target,title)}<small>Quellenabgleich am ${o.k==='ddg'?'27.12.2026':o.phase?'25.12.2026':'23.12.2026'}</small></div>`
}
function modelNotice(){
 if(!example||manual)return ''
 return `<div class="small modelnote">Meine Beispielpläne starten ohne Präparate. Eigene Ergänzungen zählen gemäß deiner Auswahl. Sie bilden keinen deutschen Durchschnitt ab.${diet===2?` Bei veganer Ernährung empfiehlt die DGE ein Vitamin-B12-Präparat. ${cite('vegan')}`:''}${diet>0?` Eisenpräparate nur bei festgestellter Unterversorgung und nach ärztlicher Rücksprache. ${cite('eisenInfo')}`:''}</div>`
}

src.nvs=['Nationale Verzehrsstudie II','https://www.mri.bund.de/de/institute/ernaehrungsverhalten/forschungsprojekte/nvsii/']
src.rbvd=['RBVD-Studie','https://www.bfr.bund.de/presseinformation/veganismus-vitamin-b12-wird-gut-ergaenzt-jod-ist-das-sorgenkind']
src.coplant=['COPLANT','https://www.bfr.bund.de/forschung/forschungsfelder/forschung-zu-expositionsschaetzung/coplant-studie/']

// Geprüfte Gruppenwerte ab 19 Jahren. Keine Übernahme aus der Erwachsenenmatrix.
// Nummern folgen den Analysezeilen. Je Eintrag Schlüssel, Typ, Schwangerschaft, Stillzeit.
// Drei Werte in einem Feld stehen für die Drittel. null bedeutet keine eigene Ableitung.
const phaseD={
 6:['fat','band',[null,[30,35],[30,35]],[30,35]],
 8:['b12','est',4.5,5.5],9:['b2','point',[null,1.3,1.4],1.4],
 10:['calcium','point',1000,1000],11:['magnesium','est',300,300],
 29:['folate','point',550,450],30:['potassium','est',4000,4400],
 31:['vitd','est',20,20],36:['iron','point',27,16],37:['iodine','point',220,230],
 38:['vitc','point',[null,105,105],125],39:['zinc','point',[[7,9,11],[9,11,13],[9,11,13]],[11,13,14]],
 40:['sodium','est',1500,1500],41:['vita','point',800,1300],43:['vite','est',8,13],
 44:['vitk','est',60,60],46:['b1','point',[null,1.2,1.3],1.3],
 47:['b3','point',[null,14,16],16],48:['b5','est',5,7],49:['b6','point',[1.5,1.8,1.8],1.6],
 50:['biotin','est',40,45],52:['chloride','est',2300,2300],53:['phosphorus','est',550,550],
 54:['selenium','est',60,75],59:['water','guide',2.36,2.71],61:['fat','min',200,200]
}
// EFSA Summary Report, Tabellen 2, 7 und 11. Natrium und Chlorid aus 2019.
const phaseE={
 6:[23,'band',[20,35],[20,35]],8:[74,'ai',4.5,5],9:[74,'pri',1.9,2],
 10:[47,'pri',950,950],11:[47,'ai',300,300],29:[74,'ai',600,500],
 30:[47,'ai',3500,4000],31:[74,'ai',15,15],36:[47,'pri',16,16],
 37:[47,'ai',200,200],38:[74,'pri',105,155],40:['sodium','safe',2000,2000],
 42:[74,'pri',700,1300],43:[74,'ai',11,11],45:[74,'ai',70,70],48:[74,'ai',5,7],
 49:[74,'pri',1.8,1.7],50:[74,'ai',40,45],51:[74,'ai',480,520],
 52:['chloride','safe',3100,3100],53:[47,'ai',550,550],54:[47,'ai',70,85],
 55:[47,'ai',1.5,1.5],56:[47,'ai',3,3],57:[47,'ai',65,65],59:[23,'ai',2.3,2.7],
 62:['caffeine','max',200,200]
}
const phaseSources={
 E23:['EFSA · Tabelle 2, Fett und Wasser',src.efAcids[1]],
 E47:['EFSA · Tabelle 7, Mineralstoffe',src.efAcids[1].split('#')[0]+'#page=47'],
 E74:['EFSA · Tabelle 11, Vitamine und Cholin',src.efAcids[1].split('#')[0]+'#page=74'],
 Esodium:['EFSA · Natrium 2019','https://doi.org/10.2903/j.efsa.2019.5778'],
 Echloride:['EFSA · Chlorid 2019','https://doi.org/10.2903/j.efsa.2019.5779'],
 Ecaffeine:['EFSA · Koffein','https://doi.org/10.2903/j.efsa.2015.4102']
}
for(const [id] of Object.values(phaseD))phaseSources['D'+id]=['DGE/ÖGE · '+(id==='fat'?'Fett und essenzielle Fettsäuren':name(+Object.keys(phaseD).find(k=>phaseD[k][0]===id))),materiaIndex.urls['D_'+id]]
for(const [key,pair] of Object.entries(phaseSources))src['phase_'+key]=pair
const phaseLabel=x=>x.stage===1?'Schwangerschaft'+(x.trimester?' · '+x.trimester+'. Drittel':''):x.stage===2?'Stillzeit'+(x.exclusive?' · ausschließlich, erste 4–6 Monate':''):''
const phaseAllowed=x=>[1,2].includes(x.stage)&&x.sex===0&&Materia.valid(x)&&!x.diabetes&&!clinicalHold(x)&&!x.gdm
const phaseIds=x=>x.stage?[...mainIds,61,62]:mainIds
const phaseGroup=ids=>p.stage&&ids.includes(60)?ids.flatMap(i=>i===60?[60,61]:i===59?[59,62]:[i]):ids
function stageFields(){
 return `<div id="pregnancyFields" ${p.stage===1?'':'hidden'}>
 ${pick('Schwangerschaftsdrittel','trimester',['Keine Angabe','1. Drittel','2. Drittel','3. Drittel'],p.trimester,true)}
 ${check('gdm','Aktueller Schwangerschaftsdiabetes')}</div>
 <div id="lactationFields" ${p.stage===2?'':'hidden'}>${check('exclusive','Ich stille ausschließlich in den ersten vier bis sechs Monaten.')}
 <p class="small">Diese Angabe beeinflusst die deutschen Vergleichswerte für B1, B2 und Niacin.</p></div>`
}
function syncStage(){
 if(p.stage!==1){
  p.gdm=false;p.trimester=0
  $('gdm').checked=false
  $('trimester').querySelector('input[value="0"]').checked=true
 }
 if(p.stage!==2){p.exclusive=false;$('exclusive').checked=false}
 $('pregnancyFields').hidden=p.stage!==1
 $('lactationFields').hidden=p.stage!==2
 if(manual)updateMeal()
}
function stageMessage(x){
 if(x.sex!==0)return 'Die Referenzgruppe passt nicht zur gewählten Lebensphase. Prüfe bitte beide Angaben. Bis dahin siehst du nur die Zufuhr.'
 if(!Materia.valid(x))return 'Bitte prüfe Alter, Körpergröße, Gewicht und Aktivität.'
 if(!phaseAllowed(x))return 'Bei '+(x.gdm?'Schwangerschaftsdiabetes':'dieser Kombination')+' ist eine individuelle Planung wichtig. Hier siehst du nur die Zufuhr. Besprich deine Ziele mit deinem Behandlungsteam.'
 const detail=x.stage===1&&!x.trimester?' Gib das Schwangerschaftsdrittel für weitere Vergleiche an.':''
 return 'Die Marker gelten für '+(x.stage===1?'die Schwangerschaft':'die Stillzeit')+'. Energie und Protein bleiben individuell. Aus den Balken lässt sich keine Präparatdosis ableiten.'+detail
}
function phaseHint(i,x){
 if(!phaseAllowed(x))return ''
 if(i===39&&![1,2,3].includes(x.phytate))return 'Für den Zinkvergleich fehlt die Phytatzufuhr.'+(x.stage===1&&!x.trimester?' Wähle auch das Schwangerschaftsdrittel.':'')
 if(x.stage===1&&Array.isArray(phaseD[i]?.[2])&&!x.trimester)return 'Für die Zuordnung der DGE/ÖGE fehlt das Schwangerschaftsdrittel.'
 if(x.stage===1&&x.trimester===1&&phaseD[i]?.[2]?.[0]===null)return 'Die DGE/ÖGE nennt hier erst ab dem zweiten Drittel einen eigenen Wert.'
 if(x.stage===2&&!x.exclusive&&[9,46,47].includes(i))return 'Die Ableitung der DGE/ÖGE setzt ausschließliches Stillen in den ersten vier bis sechs Monaten voraus.'
 return ''
}
function phaseReason(i,x){
 if(!phaseAllowed(x))return 'Individuelle Einordnung offen'
 return phaseHint(i,x)||({
  3:'Energie individuell planen',4:'Kein Proteinmodell für diese Phase',5:'Keine eigene Verteilung hinterlegt',
  7:'Kein eigener Vergleich in dieser Phase',28:'Siehe Natrium und Chlorid',
  58:'Kein eigener Vergleich in dieser Phase',60:'DHA separat vergleichen'
 })[i]||'Keine passende Gruppenreferenz'
}
function phaseNote(i,x){
 const help=phaseHint(i,x)
 const info={
  3:'Die zusätzlichen Kilokalorien hängen von der Lebensphase und deinen Umständen ab. Ich rechne sie hier nicht pauschal hinzu.',
  4:'Das aktuelle Gewicht allein reicht für diesen Vergleich nicht aus. Die Proteinmodelle für Sport und korrigiertes Körpergewicht gelten hier nicht.',
  8:'Bei veganer Ernährung ist ein Vitamin-B12-Präparat wichtig. Lass dich fachkundig begleiten.',
  29:'Der Marker zeigt Folatäquivalente. Die vorbeugende Folsäureempfehlung ab Kinderwunsch gilt unabhängig von der erfassten Ernährung. Die Fachgesellschaften gewichten zugesetzte Folsäure unterschiedlich.',
  31:'Die Werte setzen fehlende oder geringe Bildung in der Haut voraus. In der Zeile zählt nur die erfasste Zufuhr.',
  36:x.stage===1?'Die DGE/ÖGE berücksichtigt einen Mehrbedarf. Die EFSA geht von einer erhöhten Eisenaufnahme im Darm und vorhandenen Reserven aus. Eisen nur bei ärztlich festgestelltem Mangel ergänzen.':'Die DGE/ÖGE berücksichtigt die Verluste durch Schwangerschaft und Geburt. Das gilt auch für Frauen, die nach der Geburt nicht stillen.',
  37:'Vergleiche die Gesamtzufuhr. Auch Jod in Kombipräparaten zählt mit. Bei Schilddrüsenerkrankungen vorher ärztlich besprechen.',
  39:'Die europäische Behörde für Lebensmittelsicherheit (EFSA) nennt Zuschläge zur Zufuhr vor Schwangerschaft oder Stillzeit. Der Ausgangswert hängt von der Phytatzufuhr ab. Ich addiere die Zuschläge nicht zu den deutschen Werten. '+cite('phase_E47'),
  51:'Cholin fehlt im Bundeslebensmittelschlüssel. Du kannst einen bekannten Wert manuell eintragen.',
  54:'Selen fehlt im Bundeslebensmittelschlüssel. Du kannst einen bekannten Wert manuell eintragen.',
  59:'Die Menge umfasst Getränke und Speisen. Sie ist kein Trinkziel.',
  60:'Für die deutsche Empfehlung zählt allein die Docosahexaensäure (DHA). Aus der Summe mit Eicosapentaensäure (EPA) lässt sich ihr Anteil nicht bestimmen.',
  61:'DHA ist bereits in EPA und DHA enthalten. Die DGE/ÖGE nennt im Mittel mindestens 200 mg DHA pro Tag. Ohne regelmäßigen fettreichen Seefisch wird eine Ergänzung empfohlen.'+(expert?' Die EFSA nennt zu täglich 250 mg Eicosapentaensäure (EPA) und DHA zusammen weitere 100–200 mg DHA. Das ist eine eigene Empfehlung mit anderer Bezugsgröße. '+cite('phase_E23'):''),

  62:'Die 200 mg sind eine Sicherheitsorientierung aus allen Quellen. Berücksichtige auch Tee, Schokolade und Energydrinks. Die Lebensmitteldaten enthalten keine eigene Koffeinspalte.'
 }
 return [help,info[i]].filter(Boolean).join(' ')
}
// Ausschließlich ausdrücklich geprüfte Phasenwerte. Der Standardrechner bleibt gesperrt.
function phaseRules(i,x){
 if(!phaseAllowed(x))return []
 const out=[]
 for(const [a,table] of [['D',phaseD],['E',phaseE]]){
  if(!table[i])continue
  const [id,kind,preg,lact]=table[i]
  const t=a==='E'&&i===29&&x.stage===2?'pri':kind
  let value=x.stage===2?lact:preg
  if(a==='D'&&phaseHint(i,x))continue
  if(a==='D'&&x.stage===1&&Array.isArray(preg))value=preg[x.trimester-1]
  if(i===39)value=value?.[x.phytate-1]
  if(i===10&&a==='E'&&x.age<25)value=1000
  if(value==null)continue
  let basisText=phaseLabel(x)
  if(i===39)basisText+=' · Phytatzufuhr '+phytateOptions[x.phytate].toLowerCase()
  if(i===10&&a==='E')basisText+=x.age<25?' · unter 25 Jahren':' · ab 25 Jahren'
  if(i===59&&a==='D')basisText+=x.stage===1?' · 1.470 ml Getränke + 890 ml Speisen':' · 1.710 ml Getränke + 1.000 ml Speisen'
  const k='phase_'+a+id
  const at=src[k][0]+(src[k][0].endsWith(' · '+name(i))?'':' · '+name(i))+' · '+basisText+(i===61?' · Fußnote d':'')
  out.push({a,k,t,x:value,phase:true,at,basisText,note:i===62?'Sicherheitsorientierung, kein Zufuhrziel.':i===31?'Bei geringer oder fehlender körpereigener Produktion.':i===29&&a==='E'?'Die EFSA gewichtet zugesetzte Folsäure mit 1,7. Die DGE/ÖGE verwendet den Faktor 2. Die Schätzung passt am besten zu natürlichem Nahrungsfolat.':'Referenz für die angegebene Lebensphase. Die Vergleichsmenge ist keine Dosis für ein Präparat.'})
 }
 return out
}

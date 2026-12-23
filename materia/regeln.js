function materiaRules(i,cal,p){
 const profile=Materia.calc(p)
 const valid=()=>!!profile,unavailable=()=>!!(p.stage||p.absorb||p.kidney||p.sarc)
 const normal=()=>profile.bmi>=18.5&&profile.bmi<25,energy=()=>profile.kcal
 const key=i=>({3:'energy',4:'protein',5:'carb',6:'fat',7:'fiber',8:'b12',9:'b2',10:'ca',11:'mg',28:'salt',29:'fol',30:'pot',31:'vd',36:'fe',37:'iod',38:'vitc',39:'zinc',40:'sodium'})[i]
 const fmt=(n,d=1)=>n.toLocaleString('de-DE',{maximumFractionDigits:d})
 if(unavailable()||!valid())return []
 let list=[]
 const put=(a,t,x,k=key(i),note='')=>list.push({a,t,x,k,note})
 if(p.diabetes){
  if(i===7){
   put('G','min',35,'easd','DNSG 2023, Abschnitt Kohlenhydrate. Im Diagramm steht die Tagesangabe. In Klammern stehen 4 g je 1.000 kJ. Diese Dichte ergibt je nach Energiezufuhr eine andere Tagesmenge.')
   const withEnergy=Number.isFinite(cal)&&cal>0
   if(withEnergy){
    const amount=cal*14/1000
    put('A','min',amount,'ada',`Die ADA nennt mindestens 14 g je 1.000 kcal. Aus ${fmt(cal)} kcal in der Nahrung ergeben sich ${fmt(amount)} g. Der geschätzte Energieverbrauch spielt hier keine Rolle.`)
   }
   // DDG 2025, S265. Die Klammerangabe erläutert dieselbe Empfehlung.
   const per1000=15
   list.push({a:'B',k:'ddg',t:'advice',x:30,per1000,
    densityAmount:withEnergy?cal*per1000/1000:null,
    note:'Die DDG empfiehlt täglich unterschiedliche natürliche Ballaststoffquellen. Die Tagesmenge dient der Beratung. Die Evidenz für die genaue Zahl ist gering. Die Dichte ist keine zusätzliche Vorgabe.'})
   return list
  }
  if(i===28||i===40){
   // ADA 2027, 5.19 gibt Natrium in mg an. BLS 4.0, NACL nutzt den Faktor 2,5.
   const sodiumMg=2300,saltFactor=2.5,saltG=sodiumMg*saltFactor/1000
   list.push({a:'A',t:'lt',x:i===28?saltG:sodiumMg,k:'ada',sodiumMg,saltFactor,
    note:`ADA 5.19 nennt bei klinischer Eignung weniger als ${fmt(sodiumMg)} mg Natrium pro Tag. Das entspricht weniger als ${fmt(saltG,2)} g Salzäquivalent (Faktor ${fmt(saltFactor)}). Beide Zeilen betreffen dieselbe Zufuhr.`})
   return list
  }
  if([4,5,6].includes(i))return []
 }
 const field=materiaRows[i]
 const cell=a=>materiaCell(field,a,p.sex).value
 const ef=(k,t='ai',x=cell('E'),note='')=>put('E',t,x,k,note)
 switch(i){
 case 3:put('D','energy',energy(),'energy','Rechenbeispiel nach DGE für Erwachsene. Der Alltag einschließlich Sport wird nur einmal berücksichtigt. Gerundet auf 10 kcal.')
  const group=materiaEnergyGroup(p)
  if(group)list.push({a:'E',k:'efEnergy',t:'group',...group,x:Math.round(group.mj*100/4.184)*10,note:'Durchschnittsbedarf einer Referenzgruppe. Die EFSA verwendet eigene Referenzgewichte. Nur zum Einordnen, ohne zweite Zielmarke.'})
  break
 case 4:if(normal()){
  put('D',Materia.protein(p.kg,p.age).type,Materia.protein(p.kg,p.age).dge,'protein',p.age>=65?'Ab 65 Jahren gilt ein Schätzwert von 1,0 g/kg. Die zugrunde liegenden Daten erlauben keine gleich genaue Bedarfsableitung wie bei Jüngeren.':'0,8 g/kg bei Normalgewicht. Die Herleitung beruht unter anderem auf Stickstoffbilanzen. Ein Trainingsziel ist eine andere Fragestellung.')
  put('E','pri',Materia.protein(p.kg,p.age).efsa,'efsa','0,83 g/kg für gesunde Erwachsene einschließlich Älterer. Kleine Differenzen sind keine Grundlage für eine Mangeldiagnose.')
 }break
 case 5:case 6:
  if(i===5)put('D','gt',cell('D'),'dgeCarb','Richtwert für eine vollwertige Mischkost. Art und Qualität der Kohlenhydrate sind wichtig.')
  else put('D',p.activity<2?'guide':'context',cell('D'),'dgeFat','Richtwert bei geringer bis mittlerer Aktivität. Bei höherem Energieumsatz kann der Fettanteil höher liegen.')
  put('E','band',materiaCell(field,'E',p.sex).range.slice(),key(i),'Bereich des Energieanteils aus der Nahrung. Die Mitte des Bandes ist kein ausgewiesenes Optimum.');break
 case 7:put('D','min',30,'fiber','Richtwert für Erwachsene. Kein Nachweis einer individuellen Mindestdosis.');put('E','ai',25,'efFiber','Die EFSA beurteilt 25 g pro Tag als angemessen für die normale Darmfunktion. Die DGE berücksichtigt darüber hinaus Präventionsziele.');break
 case 8:put('D','est',4,'b12','Schätzwert für eine angemessene Zufuhr. Unsicherheiten bei Resorption oder Medikamenteneinnahme bleiben bestehen.');ef('efB12');put('N','rda',cell('N'),'usb12','US-RDA ab 19 Jahren. Die Quelle verwendet ein anderes Ableitungsverfahren als DGE/ÖGE.');break
 case 9:put('D','point',p.age>=51?[1,1.3][p.sex]:cell('D'));ef('efB2','pri');break
 case 10:put('D','point',cell('D'));ef('efCa','pri',p.age<25?1000:cell('E'),'Bis einschließlich 24 Jahre beträgt der PRI 1.000 mg, danach 950 mg.');break
 case 11:put('D','est',cell('D'));ef('efMg');break
 case 28:put('D','max',6,'salt','Orientierungswert der DGE einschließlich zugesetztem Salz. Kein toxikologischer Grenzwert.');ef('efSalt','equiv',cell('E'),'Aus 2.000 mg Natrium mit Faktor 2,5 berechnet. Die EFSA beurteilt die Zufuhr als sicher und angemessen. Das ist keine Obergrenze.');put('W','lt',5,'whosalt','Präventionsziel der WHO für Erwachsene.');break
 case 29:put('D','point',300,'fol','Folatäquivalente berücksichtigen die unterschiedliche Verfügbarkeit von Nahrungsfolat und synthetischer Folsäure.');ef('efFol','pri');break
 case 30:put('D','est',cell('D'));ef('efK');break
 case 31:
  put('D','est',20,'vd','Der Schätzwert setzt fehlende Eigenbildung voraus. Aus der Nahrung allein lässt sich der Vitamin-D-Status nicht bestimmen.')
  put('E','ai',15,'efVitD','Die EFSA nimmt eine minimale Bildung in der Haut an. Bei stärkerer Eigenbildung kann die benötigte Zufuhr geringer sein.')
  put('E','ul',100,'efUL','Die Obergrenze betrifft die langfristige orale Gesamtzufuhr einschließlich angereicherter Lebensmittel und Präparate. Die Angabe in I.E. gilt nur für D₂ und D₃.')
  break
 case 36:{
  // Die DGE ordnet ab 65 Jahren nach Alter zu. Menopause und Blutung werden nicht aus dem Alter abgeleitet.
  const man=p.sex===1,senior=!man&&p.age>=65
  if(!man&&!senior&&(![1,2,3].includes(p.iron)||p.age<25&&p.iron===2))break
  const post=!man&&p.iron===2
  put('D','point',senior||post?14:!man&&p.iron===3?11:cell('D'),'fe','Die Empfehlung berücksichtigt typische Verluste. Die Zufuhr sagt nichts über die Eisenspeicher aus.')
  if(senior||!man&&p.iron===3)break
  ef('efFe','pri',post?11:cell('E'),'Die EFSA berücksichtigt die ungleiche Verteilung der Menstruationsverluste. Nach der Menopause gilt der PRI für Männer.')
  put('N','rda',post?8:cell('N'),'iomFe',man||post?'Das IOM leitet für Männer und nach der Menopause dieselbe RDA ab.':'Die RDA bezieht sich auf menstruierende Frauen ohne orale Kontrazeptiva. Diese Voraussetzung wird hier nicht erhoben.')
  break
 }
 case 37:put('D','point',150,'iod','Aktualisierte Empfehlung von 2025 für Erwachsene. Salzmenge allein sagt nichts über die Verwendung von Jodsalz.');ef('efIod');break
 case 38:put('D','point',[95,110][p.sex],'vitc','Vergleich für Nichtrauchende. Für Rauchende gelten höhere Empfehlungen.');ef('efC','pri');break
 case 39:if([1,2,3].includes(p.phytate)){
  put('D','point',(p.sex?[11,14,16]:[7,8,10])[p.phytate-1],'zinc','Je nach Phytatzufuhr unterscheidet sich die Zinkverfügbarkeit.')
  const j=p.phytate-1
  const mg=[300,600,900][j],x=(p.sex?[9.4,11.7,14]:[7.5,9.3,11])[j]
  list.push({a:'E',k:'efZn',t:'pri',x,mg,note:'Die EFSA rechnet mit anderen Phytatmengen als die DGE. Gezeigt ist eine benachbarte Modellstufe. Bei 1.200 mg Phytat beträgt der PRI '+fmt(p.sex?16.3:12.7)+' mg.'})
  }break
 case 40:put('D','est',1500,'sodium','Schätzwert für Natrium. Das Ziel zur Salzbegrenzung beantwortet eine andere Frage.');ef('efNa','safe');break
 }
 return list
}

// Nur für unabhängige Lehrfälle. Keine zusätzliche Marke im persönlichen Profil.
function materiaLessonRules(i,cal,person){
 const rs=materiaRules(i,cal,person).filter(o=>o.k!=='efSalt')
 // Zwei getrennte Beispielsituationen. Keine Marke bei gesperrtem Ausgangsprofil.
 if(i===28&&rs.some(o=>o.k==='salt')){
  const diabetes=materiaRules(i,cal,{...person,diabetes:true})
  rs.push(...diabetes.filter(o=>o.k==='ada'))
 }
 if(i===4&&person.age>=65&&rs.some(o=>o.k==='protein')){
  const perKg=1 // ESPEN 2022, Geriatrie, R2. Menge individuell anpassen.
  rs.push({a:'S',k:'senior',t:'min',perKg,x:person.kg*perKg})
 }
 return rs
}

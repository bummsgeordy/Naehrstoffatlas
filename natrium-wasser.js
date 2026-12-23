// Unabhängige Lehrprofile. Kein Trink- oder Natriumziel aus der individuellen Erfassung.
const fluidSources={
 waterBalance:['Institute of Medicine · Durst und Wasserhaushalt','https://www.nationalacademies.org/news/report-sets-dietary-intake-levels-for-water-salt-and-potassium-to-maintain-health-and-reduce-chronic-disease-risk'],
 waterAgeing:['DGE · Durstgefühl im Alter','https://www.dge.de/gesunde-ernaehrung/gezielte-ernaehrung/aeltere-menschen/koerperzusammensetzung-und-kritische-naehrstoffe-im-alter/'],
 waterKidney:['IQWiG · Trinken bei chronischer Nierenkrankheit','https://www.gesundheitsinformation.de/ernaehrung-und-bewegung-bei-einer-chronischen-nierenkrankheit.html'],
 waterHeart:['IQWiG · Herzschwäche','https://www.gesundheitsinformation.de/herzschwaeche.html'],
 waterControl:['IQWiG · Regulation und Flüssigkeitsmangel','https://www.gesundheitsinformation.de/fluessigkeitsmangel-dehydration.html'],
 sodiumLabel:['EU-Lebensmittelinformation · Anhang I Nr. 11, Salzäquivalent','https://eur-lex.europa.eu/eli/reg/2011/1169/oj?locale=de'],
 sodiumKDIGO:['KDIGO 2024 · Natrium, Empfehlung und Praxispunkt 3.3.2.1','https://kdigo.org/wp-content/uploads/2024/03/KDIGO-2024-CKD-Guideline.pdf#page=42'],
 waterDrinks:['DGE · Getränke im Alltag','https://www.dge.de/gesunde-ernaehrung/gut-essen-und-trinken/dge-ernaehrungskreis/getraenke/'],
 waterEfsa:['EFSA · Wasser aus Speisen und Getränken, Abschnitt 3.5','https://www.efsa.europa.eu/sites/default/files/2017_09_DRVs_summary_report.pdf#page=20']
}
Object.assign(src,fluidSources)
Object.assign(findings,{
 sodium:['DGE/ÖGE · Natrium','Schätzwert für eine angemessene Zufuhr.','Der Bedarf variiert unter anderem mit den Verlusten über den Schweiß.','Orientierung für gesunde Erwachsene.','Aus einem Schätzwert leite ich keine Aufforderung zum Nachsalzen ab.'],
 efNa:['EFSA · Natrium','Bilanzstudien sowie Daten zu Blutdruck und Herz-Kreislauf-Risiko.','Der mittlere Bedarf ließ sich nicht zuverlässig bestimmen.','Sichere und angemessene Zufuhr.','Das Präventionsziel der WHO hat eine andere Bedeutung.'],
 atlas_59_D:['DGE/ÖGE · Wasser','Altersbezogene Bilanz aus Getränken, fester Nahrung und Oxidationswasser.','Der Wasserverlust hängt unter anderem von Temperatur und Aktivität ab.','Richtwert unter üblichen Bedingungen.','Ich addiere nur Wasser aus Getränken und Speisen.'],
 atlas_59_E:['EFSA · Wasser','Beobachtete Zufuhr und Überlegungen zur Wasserausscheidung.','Die Werte beziehen sich auf gemäßigte Temperaturen und moderate Aktivität.','Angemessene Zufuhr (AI).','Die Menge enthält auch das Wasser im Essen.']
})
const fluidLink=i=>i===40?jump('natrium','Natrium und Salz · Brotzeit vergleichen'):jump('wasser','Wasser in Getränken und Speisen')
const fluidLinks=i=>`<div class="detailLinks">${fluidLink(i===40?59:40)}${i===40?elementLink(52):''}${knowledgeLink(atlasRows[i],'FAQ · Evidenz und Risiken')}${jump('vergleich-'+atlasRows[i],'Internationaler Vergleich mit 40 Jahren')}${jump('analyse-'+i,'Zur Analyse · '+name(i))}</div>`
const spreadFoods=['M402600','W140000','M713100','M810600']
function breadValues(slices,which){
 const codes=['B121000',spreadFoods[which]]
 return codes.map(code=>{
  const id=catalog.codes[code],g=slices*(code==='B121000'?sizeHint[id][1]:30)
  const f=ensureFood(id)
  return {code,g,label:f[0],sodium:Materia.contribution(g,f[40]),salt:Materia.contribution(g,f[28])}
 })
}
function breadReading(slices,which){
 const parts=breadValues(slices,which)
 const sodium=parts.reduce((s,x)=>s+x.sodium,0),salt=parts.reduce((s,x)=>s+x.salt,0)
 const [d,e]=tagged(40,0,{...defaults(),age:40})
 const who=tagged(28,0,{...defaults(),age:40}).find(o=>o.k==='whosalt').x*1000/2.5
 return `${parts.map(x=>`<div class="spread small"><span>${x.g} g ${x.label}</span><b>${estimate(x.sodium,40)} Natrium</b></div>`).join('')}
 <h3>${estimate(sodium,40)} Natrium</h3>
 <p>Das entspricht etwa <b>${fmt(salt,1)} g Salz</b>. Beide Angaben beschreiben dieselbe Mahlzeit. Bitte zähle sie nicht zusammen.</p>
 ${bar(sodium,niceEnd(Math.max(sodium,who)*1.1),who,false,'intake','mg')}
 <p class="small">Die Linie zeigt ${fmt(who,0)} mg Natrium. Die WHO empfiehlt für den <b>ganzen Tag</b> weniger als diese Menge. ${sodium>=who?'Schon diese Brotzeit erreicht oder überschreitet die Linie.':'Der Balken zeigt nur die Brotzeit. Andere Mahlzeiten und Getränke kommen noch dazu.'}</p>
 <div class="kpFacts"><span>DGE/ÖGE · Schätzwert<b>${fmtRef(d,40)} pro Tag</b></span><span>EFSA · sicher und angemessen<b>${fmtRef(e,40)} pro Tag</b></span></div>
 <p class="small">${jump('materia','BLS 4.0')} · ${parts.map(x=>x.code).join(' und ')}. Rezepturen können abweichen.</p>`
}
function sodiumPage(){
 return `<article class="read article mineralLesson"><div class="faqTrail">${jump('quellen','Quellen')} › Lehrbeispiele › Natrium</div>
 <h1>Wie viel Natrium steckt schon im Brot?</h1>
 <p>Auch ohne Nachsalzen liefern Brot und Belag Natrium. Vergleiche dieselbe Menge Käse, Salami und Quark auf Roggenvollkornbrot. Dein Protokoll bleibt unverändert.</p>
 <section class="chart mineralLab"><h2>Deine Brotzeit</h2>
 ${choices('Scheiben Brot zu je 60 g','naSlices',[[1,'Eine'],[2,'Zwei'],[3,'Drei'],[4,'Vier']],2)}
 ${pick('Je 30 g Belag pro Scheibe','naFood',['Gouda','Salami','Magerquark','Schmelzkäsezubereitung'],0,true)}
 <div class="mineralOut" id="naOutput" aria-live="polite">${breadReading(2,0)}</div></section>
 <h2>Warum einmal 1.500 und zweimal 2.000 mg?</h2>
 <p>Die DGE und die ÖGE schätzen 1.500 mg Natrium pro Tag als angemessen ein. Die EFSA verbindet Bedarfsdeckung und gesundheitliches Risiko. Für gesunde Erwachsene beurteilt sie 2.000 mg als sicher und angemessen. Die WHO empfiehlt zur Vorbeugung von Bluthochdruck und Herz-Kreislauf-Erkrankungen weniger als 2.000 mg täglich. Daraus folgt kein Grund, bis zu einer bestimmten Menge nachzusalzen.</p>
 <p>In der EU-Nährwerttabelle stehen für <b>1 g Natrium rechnerisch 2,5 g Salz</b>. Das erfasst auch Natrium aus anderen Verbindungen. ${jump('beispiel-salz','Salzempfehlungen im Vergleich')}</p>
 ${kpRefs('sodium','efNa','whosalt','sodiumLabel')}
 <aside class="clinicalNote"><h2>Was gilt bei chronischer Nierenkrankheit?</h2>
 <p>KDIGO schlägt für Erwachsene mit chronischer Nierenkrankheit weniger als 2 g Natrium pro Tag vor. Die Empfehlung ist schwach, die Evidenzsicherheit gering (2C). Verliert die Niere krankheitsbedingt Salz, ist eine Einschränkung meist ungeeignet. Kläre auch kaliumhaltigen Salzersatz vorher mit deinem Behandlungsteam.</p>
 ${kpRefs('sodiumKDIGO','kpKSalt')}${renalLink()}</aside>${fluidLinks(40)}</article>`
}
function waterReading(age,sex,glasses){
 const [d,e]=tagged(59,0,{...defaults(),age,sex})
 const [drinks,meals]=waterSplit(age)
 const fromDrinks=glasses*250,total=meals+fromDrinks
 const end=niceEnd(1.05*Math.max(total,1000*d.x,1000*e.x))
 return `<h3>${fmt(fromDrinks,0)} ml Trinkwasser + rund ${meals} ml im Essen</h3>
 <p>Das ergibt <b>≈ ${fmt(total/1000,2)} l Wasser</b> an diesem Beispieltag.</p>
 <div class="scaled"><div class="track waterStack" aria-hidden="true"><i style="width:${pct(100*fromDrinks/end)}"></i><i style="width:${pct(100*meals/end)}"></i><i class="indicator" style="left:${pct(100*(1000*d.x)/end)}"></i></div>${axis(end,'ml')}</div>
 <p class="waterKey"><span>Trinkwasser</span><span>Wasser im Essen</span><span>Linie · DGE/ÖGE</span></p>
 <div class="kpFacts"><span>DGE/ÖGE · Richtwert<b>${fmt(d.x,2)} l pro Tag</b></span><span>EFSA · angemessene Zufuhr<b>${fmt(e.x,1)} l pro Tag</b></span></div>
 <p class="small">Für diese Altersgruppe rechnet die DGE mit ${fmt(drinks,0)} ml aus Getränken und ${meals} ml aus fester Nahrung. Im Beispiel bleibt nur der Anteil aus dem Essen gleich. Die EFSA unterscheidet bei Erwachsenen nach Geschlecht.</p>`
}
function waterPage(){
 return `<article class="read article mineralLesson"><div class="faqTrail">${jump('quellen','Quellen')} › Lehrbeispiele › Wasser</div>
 <h1>Wie viel Wasser esse ich mit?</h1>
 <p>Wenn du gesund bist, regulieren Durst und Nieren deinen Wasserhaushalt über einen weiten Bereich. Deine Nieren sparen Wasser oder scheiden mehr davon aus. Im Alltag reicht es meist, zu den Mahlzeiten und nach Durst zu trinken.</p>
 <p>Rund <b>1,5 Liter Getränke</b> am Tag geben dir eine Orientierung. Du musst gewöhnlich keine genaue Literzahl erreichen. Auch mit Obst, Gemüse und anderen Speisen nimmst du Wasser auf.</p>
 <section class="chart mineralLab"><h2>Ein Tag mit Wassergläsern</h2>
 <p class="small">Rechenbeispiel für gesunde Erwachsene. Für die Speisen verwende ich den geschätzten Wasseranteil der Altersgruppe. Deine eigene Erfassung bleibt unverändert.</p>
 ${choices('Beispielalter','waterAge',[21,40,60,70].map(a=>[a,a+' Jahre']),40)}
 ${pick('Referenzgruppe','waterSex',sexes,0)}
 ${choices('Gläser Trinkwasser zu je 250 ml','waterCount',[2,4,6,8,10].map(n=>[n,n+' Gläser']),6,true)}
 <div class="mineralOut" id="waterOutput" aria-live="polite">${waterReading(40,0,6)}</div></section>
 <h2>Was zählt in deiner Analyse?</h2>
 <p>Ich addiere das Wasser aus deinen erfassten Getränken und Lebensmitteln. In der DGE-Tabelle kommt in der letzten Summe noch Wasser hinzu, das dein Körper beim Stoffwechsel bildet. Dieses Oxidationswasser zähle ich in der Analyse nicht mit. Wenn du aus einer App nur die Trinkmenge kennst, lass „Wasser aus Speisen und Getränken“ in der manuellen Eingabe offen.</p>
 <p>Die EFSA-Werte gelten bei mäßigen Temperaturen und moderater Aktivität. Bei Hitze oder starkem Schwitzen kann der Bedarf steigen. Der Abstand zur Linie ist keine Aufforderung, genau diese Menge nachzutrinken.</p>
 ${kpRefs('waterBalance','waterControl','waterDrinks','atlas_59_D','waterEfsa')}
 <aside class="clinicalNote"><h2>Wann lohnt es sich, genauer hinzusehen?</h2>
 <p><b>Im höheren Alter</b> kann der Durst nachlassen. Stell dir Getränke in Sichtweite und trink regelmäßig, etwa zu jeder Mahlzeit. Bei Fieber, Erbrechen oder Durchfall kann der Körper zusätzlich Flüssigkeit verlieren.</p>
 <p><b>Bei Nierenschwäche</b> ist anfangs oft keine Begrenzung nötig. Wenn du weniger Urin ausscheidest oder eine fortgeschrittene Herzschwäche hast, kann zu viel Flüssigkeit belasten. Besprich dann mit deiner Ärztin oder deinem Arzt, welche Menge für dich passt.</p>
 <p>Bei Hämodialyse hängt die Trinkmenge unter anderem davon ab, wie viel Urin die Nieren noch bilden. Halte dich an deine individuelle Vereinbarung mit dem Behandlungsteam. Die allgemeinen Richtwerte und das Gläserbeispiel eignen sich dafür nicht.</p>${kpRefs('waterAgeing','waterKidney','waterHeart','renalDgfn')}</aside>${fluidLinks(59)}</article>`
}

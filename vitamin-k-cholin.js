const kcSources={
 kEfsa:['EFSA · Vitamin K1 (2017)','https://doi.org/10.2903/j.efsa.2017.4780'],
 kTreatment:['NIH · Vitamin K und Gerinnungshemmer','https://ods.od.nih.gov/factsheets/VitaminK-Consumer/'],
 kAntagonist:['Gesundheitsinformation.de · Vitamin-K-Antagonisten','https://www.gesundheitsinformation.de/glossar/vitamin-k-antagonist.html'],
 chEfsa:['EFSA · Cholin (2016)','https://doi.org/10.2903/j.efsa.2016.4484'],
 chFood:['NIH · Cholin, Tabelle 2 mit Portionsangaben','https://ods.od.nih.gov/factsheets/Choline-HealthProfessional/']
}
Object.assign(src,kcSources)
Object.assign(findings,{
 atlas_44_D:['DGE/ÖGE · Vitamin K','Die Schätzwerte unterscheiden sich nach Alter und Geschlecht.','Ein individueller Bedarf lässt sich daraus nicht genau ableiten.','Schätzwert für eine angemessene Zufuhr.','Ich verwende das Feld für Vitamin K gesamt.'],
 atlas_45_E:['EFSA · Vitamin K1','Ausgangspunkt ist rund 1 µg Phyllochinon pro kg Referenzgewicht.','Für die verschiedenen Formen von K2 fehlen ausreichende Daten.','Angemessene Zufuhr von Vitamin K1 für Erwachsene.','Ich zeige den gerundeten Gruppenwert der EFSA.'],
 atlas_51_E:['EFSA · Cholin','Die Schätzung berücksichtigt die beobachtete Zufuhr und Studien mit cholinarmer Ernährung.','Der Körper kann einen Teil selbst bilden. Wie viel das ist, variiert.','Angemessene Zufuhr für Erwachsene.','Der Bundeslebensmittelschlüssel enthält keinen eigenen Cholinwert. Ein Tageswert kann manuell eingetragen werden.']
})
vitaminFoods[44]=[['G210132','Spinat, gekocht'],['E111132','Ei, gekocht'],['G620100','Möhre, roh'],['Q180000','Rapsöl']]
// US-Haushaltsmaße nach Tabelle 2. Keine Zuordnung zu BLS-Codes.
const chPortions=[['Ei, hart gekocht','1 großes Ei',147],['Sojabohnen, geröstet','½ Tasse',107],['Kidneybohnen, Konserve','½ Tasse',45],['Quinoa, gekocht','1 Tasse',43]]
const kcLink=i=>i===51?jump('cholin','Cholin · Was zählt eine Portion?'):jump('vitamin-k','Vitamin K und K1 · Was ist enthalten?')
function kcReading(i,j,n,sex,age){
 const person={...defaults(),sex,age}
 if(i===51){
  const [label,portion,mg]=chPortions[j],value=n*mg,target=tagged(51,0,person)[0].x
  return `<h3>${label} · ≈ ${value} mg Cholin</h3><p>${n} × ${portion} · ≈ ${fmt(100*value/target,0)} % des Schätzwerts</p>
  ${bar(value,niceEnd(1.1*Math.max(value,target)),target,true,'intake','mg')}
  <p class="small">Gestrichelte Linie · EFSA, ${target} mg pro Tag für gesunde Erwachsene. Die Portionen sind Beispiele aus den USA. ${cite('chFood')}</p>`
 }
 const [code,label]=vitaminFoods[44][j],f=ensureFood(catalog.codes[code])
 const rows=[44,45].map(field=>({field,value:f[field]==null?null:Materia.contribution(n,f[field]),target:tagged(field,0,person)[0].x}))
 const end=niceEnd(1.1*Math.max(...rows.flatMap(r=>[r.target,r.value??0])))
 return `<h3>${n} g · ${label}</h3>
 <p class="small">Balken · deine Portion &nbsp; Gestrichelte Linie · Schätzwert pro Tag</p>
 ${rows.map(({field,value,target})=>`<div class="aePair"><b>${field===44?'Vitamin K gesamt':'davon K1'} · ${value==null?'offen':estimate(value,field)}</b><span>${field===44?'DGE/ÖGE':'EFSA'} · ${target} µg</span></div>
 ${value==null?'':bar(value,end,target,true,'intake','µg')}`).join('')}
 <p class="small">${jump('materia','Bundeslebensmittelschlüssel (BLS) 4.0')} · ${code}</p>`
}
function kcLesson(i){
 const k=i===44,route=k?'vitk':'choline'
 return `<article class="read article mineralLesson"><div class="faqTrail">${jump('quellen','Quellen')} › Lehrbeispiele › ${name(i)}</div>
 <h1>${k?'Vitamin K und K1 · Was steckt im Spinat?':'Cholin · Wie viel liefert ein Ei?'}</h1>
 <p>${shortFacts[i]}</p>
 <p>${k?'Vitamin K1 (Phyllochinon) ist ein Teil der gesamten Vitamin-K-Menge. Auch verschiedene Formen von Vitamin K2 (Menachinone) gehören dazu. <b>Addiere die Balken nicht.</b> Wechsle vom Spinat zum Ei und vergleiche die Anteile.':'Dein Körper stellt selbst Cholin her. Das reicht oft nicht aus, deshalb ist auch das Essen wichtig. Vergleiche ein großes Ei mit einer Portion Sojabohnen.'}</p>
 <section class="chart mineralLab" data-vitamin="${i}"><h2>Was trägt deine Portion bei?</h2>
 ${pick('Lebensmittel','vitFood',(k?vitaminFoods[44]:chPortions).map(a=>a[k?1:0]),0,true)}
 ${k?choices('Essbare Portion','vitPortion',[10,25,50,100].map(g=>[g,g+' g']),50)+pick('Referenzgruppe','vitSex',sexes,0)+choices('Alter','vitAge',[[50,'50 Jahre'],[51,'51 Jahre']],50):choices('Anzahl der Beispielportionen','vitPortion',[[1,'Eine'],[2,'Zwei'],[3,'Drei']],1)}
 <div class="mineralOut" id="vitOutput" aria-live="polite">${kcReading(i,0,k?50:1,0,50)}</div></section>
 ${k?`<h2>Warum zwei Schätzwerte?</h2>
 <p>DGE und ÖGE geben einen Wert für Vitamin K an. Ab 51 Jahren steigt er für Frauen von 60 auf 65 µg und für Männer von 70 auf 80 µg pro Tag. Die EFSA nennt 70 µg pro Tag speziell für K1. Für K2 fehlen ausreichende Daten für einen eigenen Wert.</p>
 <p>Identische Balken wie beim Spinat zeigen, dass der gesamte ausgewiesene Gehalt auf K1 entfällt. Aus einer Differenz berechne ich keinen verlässlichen K2-Wert.</p>
 ${kpRefs('atlas_44_D','kEfsa')}
 <aside class="clinicalNote"><h2>Wenn du Phenprocoumon oder Warfarin einnimmst</h2>
 <p>Diese Medikamente wirken als Gegenspieler von Vitamin K. Du kannst weiterhin grünes Gemüse essen. Halte die Vitamin-K-Zufuhr möglichst gleichmäßig und besprich größere Veränderungen oder Präparate vorab mit deiner Praxis. Ändere die Dosis nicht anhand der Balken.</p>
 ${kpRefs('kAntagonist','kTreatment')}</aside>`:
 `<h2>Warum bleibt meine Zufuhr in der Analyse offen?</h2>
 <p>Im Bundeslebensmittelschlüssel 4.0 fehlt Cholin. Deshalb nutze ich hier separat veröffentlichte Portionen der US-Gesundheitsinstitute (NIH). Die Tasse ist ein amerikanisches Haushaltsmaß. Ich übertrage diese Beispielwerte nicht auf deine Lebensmittel.</p>
 <p>Wenn deine Ernährungs-App einen Tageswert für Cholin ausweist, kannst du ihn unter „Ernährung erfassen“ bei den manuellen Nährwerten eintragen. Das ist eine eigene Auswertung. ${jump('naehrwerte','Tageswerte eintragen')}</p>
 <h2>Wie sicher ist der Vergleich?</h2><p>Die EFSA stützt sich auf die übliche Zufuhr und kleine Studien mit cholinarmer Ernährung. Die 400 mg pro Tag sind ein Schätzwert für gesunde Erwachsene. Ein einzelner Tag darunter zeigt keinen Mangel. In der Schwangerschaft und Stillzeit gelten eigene Werte.</p>
 ${kpRefs('chEfsa','chFood')}`}
 <div class="detailLinks">${kcLink(k?51:44)}${knowledgeLink(route,'FAQ · Evidenz und Risiken')}${jump('vergleich-'+route,'Internationaler Vergleich')}${jump('analyse-'+i,'Zur Analyse · '+name(i))}${k?jump('analyse-45','Zur Analyse · Vitamin K1'):''}</div></article>`
}

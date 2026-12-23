// Die Beispiele bleiben unabhängig vom Protokoll. Mengen und Referenzen kommen aus dem Analyseweg.
const vitaminSources={
 cBasics:['DGE · Vitamin C, Aufgaben und Lebensmittel','https://www.dge.de/gesunde-ernaehrung/faq/vitamin-c/'],
 cEfsa:['EFSA · Ableitung für Vitamin C','https://doi.org/10.2903/j.efsa.2013.3418'],
 b1Efsa:['EFSA · Thiamin und Energiebedarf','https://www.efsa.europa.eu/en/press/news/161219'],
 b1Report:['EFSA · Referenzwerte für Thiamin','https://doi.org/10.2903/j.efsa.2016.4653']
}
Object.assign(src,vitaminSources)
Object.assign(findings,{
 vitc:['DGE/ÖGE · Vitamin C','Die Referenzwerte unterscheiden sich nach Referenzgruppe und Rauchstatus.','Lagerung und Zubereitung beeinflussen den Gehalt im Essen.','Empfohlene Zufuhr.','Im persönlichen Vergleich verwende ich die Werte für Nichtrauchende.'],
 efC:['EFSA · Vitamin C','Die Ableitung berücksichtigt Stoffwechselverluste und die Aufnahme.','Für Frauen wurde der mittlere Bedarf über das Referenzgewicht abgeleitet.','Referenzzufuhr für die Bevölkerung (PRI).','Ich vergleiche hier die allgemeinen Erwachsenenwerte.'],
 atlas_46_D:['DGE/ÖGE · Thiamin','Grundlage sind die Richtwerte für die Energiezufuhr der jeweiligen Alters- und Geschlechtsgruppe.','Der Energieverbrauch kann individuell abweichen.','Empfohlene Zufuhr.','Die Tabelle ändert sich bei einer anderen Alltagsaktivität innerhalb derselben Gruppe nicht.'],
 atlas_46_E:['EFSA · Thiamin','Der Referenzwert ist an den Energiebedarf gekoppelt.','Die Tagesmenge hängt von der Schätzung des Energiebedarfs ab.','Referenzzufuhr für die Bevölkerung (PRI).','Ich rechne 0,1 mg pro Megajoule in eine Tagesmenge um.']
})
const vitaminFoods={
 38:[['G543100','Rote Paprika'],['G520100','Gurke'],['F603100','Orange'],['F110100','Apfel']],
 46:[['C133000','Haferflocken'],['B121000','Roggenvollkornbrot'],['B511000','Weizenbrötchen'],['G770432','Kichererbsen, gekocht']]
}
const vitaminLink=i=>i===38?jump('vitamin-c','Vitamin C · Obst und Gemüse vergleichen'):jump('vitamin-b1','Vitamin B1 · Wie zählt die Energie?')
function vitaminExample(i,foodIndex,grams,sex,age,activity,smoking){
 const [code,label]=vitaminFoods[i][foodIndex]
 const value=Materia.contribution(grams,ensureFood(catalog.codes[code])[i])
 const person={...defaults(),sex,age,activity}
 const [d,e]=tagged(i,0,person)
 // DGE-Tabelle Vitamin C, Fußnote b. Keine individuelle Erfassung des Rauchstatus.
 const smoker=i===38&&!!smoking
 const target=smoker?[135,155][sex]:d.x
 return {code,label,value,target,efsa:smoker?null:e.x,kcal:trainingModel(person).kcal,smoker}
}
function vitaminReading(i,...opts){
 const {code,label,value,target,efsa,kcal,smoker}=vitaminExample(i,...opts)
 const end=niceEnd(1.1*Math.max(value,target,efsa))
 return `<h3>${opts[1]} g ${label} · ${value==null?'Gehalt unbekannt':estimate(value,i)}</h3>
 ${value==null?'':bar(value,end,target,false,'intake','mg')}
 <div class="kpFacts"><span>Linie · DGE/ÖGE pro Tag<b>${fmt(target,1)} mg</b></span>
 ${efsa==null?'':`<span>EFSA pro Tag<b>${i===46?'≈ ':''}${fmt(efsa,2)} mg</b></span>`}</div>
 ${i===46?`<p>Bei einem geschätzten Bedarf von <b>≈ ${fmt(kcal,0)} kcal</b> pro Tag sind das rund ${fmt(kcal*.004184,1)} MJ. Daraus ergibt sich die EFSA-Menge oben.</p>`:smoker?'<p>Für Rauchende zeige ich die gesonderte DGE/ÖGE-Empfehlung. Mehr Vitamin C gleicht die Folgen des Rauchens nicht aus.</p>':'<p>Für Nichtrauchende stimmen beide Tageswerte überein.</p>'}
 <p class="small">Der Balken zeigt eine Portion, die Linie einen ganzen Tag. ${jump('materia','BLS 4.0')} · ${code}</p>`
}
function vitaminLesson(i){
 const c=i===38
 return `<article class="read article mineralLesson"><div class="faqTrail">${jump('quellen','Quellen')} › Lehrbeispiele › ${c?'Vitamin C':'Vitamin B1'}</div>
 <h1>${c?'Wie viel Vitamin C steckt in einer Portion?':'Warum hängt Vitamin B1 mit Energie zusammen?'}</h1>
 <p>${c?'Vitamin C hilft deinem Körper, Bindegewebe aufzubauen und Eisen aus pflanzlichen Lebensmitteln aufzunehmen. Vergleiche zum Beispiel rote Paprika und Gurke.':'Vitamin B1 heißt auch Thiamin. Du brauchst es, um Energie aus der Nahrung zu gewinnen und damit deine Nerven Signale weiterleiten können. Wechsel die Aktivität und beobachte den EFSA-Wert.'}</p>
 <section class="chart mineralLab" data-vitamin="${i}"><h2>${c?'Obst und Gemüse':'Getreide und Hülsenfrüchte'}</h2>
 ${pick('Lebensmittel','vitFood',vitaminFoods[i].map(x=>x[1]),0,true)}
 ${choices('Essbare Portion','vitPortion',(c?[50,100,150]:[30,60,120]).map(n=>[n,n+' g']),c?100:60)}
 ${pick('Referenzgruppe','vitSex',sexes,0)}
 ${c?pick('Beispiel für Erwachsene','vitSmoking',['Ich rauche nicht','Ich rauche'],0):`
 ${choices('Alter bei 70 kg und 175 cm','vitAge',[21,40,60,70].map(a=>[a,a+' Jahre']),40)}
 ${pick('Aktivität einschließlich Sport','vitActivity',['Überwiegend sitzend','Mit Gehpausen','Stehend oder gehend','Schwere Arbeit'],0,true)}`}
 <div class="mineralOut" id="vitOutput" aria-live="polite">${vitaminReading(i,0,c?100:60,0,40,0,0)}</div></section>
 ${c?`<h2>Warum kann die Menge schwanken?</h2>
 <p>Lagerung und Zubereitung verändern den Vitamin-C-Gehalt. Die Werte für frisches Obst und Gemüse sind Näherungen. Kurzes Waschen und schonendes Dünsten helfen, Verluste zu begrenzen.</p>
 <h2>Welche Empfehlung gilt?</h2>
 <p>Für Erwachsene, die nicht rauchen, empfehlen DGE und ÖGE 95 mg täglich für Frauen und 110 mg für Männer. Für Rauchende gelten 135 und 155 mg. Den Rauchstatus kannst du hier im Beispiel wechseln. Die persönliche Analyse zeigt die Werte für Nichtrauchende.</p>
 ${kpRefs('vitc','cBasics','cEfsa')}`:`<h2>Warum verändert sich nur ein Wert?</h2>
 <p>Die DGE und die ÖGE verwenden typische Energiebedarfe für Alters- und Geschlechtsgruppen. Innerhalb einer Gruppe bleibt der Tabellenwert gleich. Vergleiche zum Beispiel die männliche Referenzgruppe mit 21 und 70 Jahren.</p>
 <p>Die EFSA gibt <b>0,1 mg pro Megajoule (MJ)</b> Energiebedarf an. Ich rechne dafür mit dem geschätzten Verbrauch aus dem Profil. Wenn du nur die Portion änderst, bleibt dieser Bedarf gleich.</p>
 ${kpRefs('atlas_46_D','b1Efsa','b1Report','energy')}`}
 <p class="small">Deine Eingaben in diesem Beispiel ändern dein Protokoll nicht.</p>
 <div class="detailLinks">${vitaminLink(c?46:38)}${knowledgeLink(atlasRows[i],'FAQ · Evidenz und Risiken')}${jump('vergleich-'+atlasRows[i],'Internationaler Vergleich')}${jump('analyse-'+i,'Zur Analyse · '+name(i))}</div></article>`
}
function refreshVitaminLesson(){
 const i=+document.querySelector('[data-vitamin]').dataset.vitamin
 const read=(id,defaultValue=0)=>$(id)?+choice(id):defaultValue
 $('vitOutput').innerHTML=vitaminReading(i,read('vitFood'),read('vitPortion'),read('vitSex'),read('vitAge',40),read('vitActivity'),read('vitSmoking'))
}

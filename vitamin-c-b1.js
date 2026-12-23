// Die Beispiele bleiben unabhängig vom Protokoll. Mengen und Referenzen kommen aus dem Analyseweg.
const vitaminSources={
 b5Efsa:['EFSA · Pantothensäure, Schätzwert','https://doi.org/10.2903/j.efsa.2014.3581'],
 b5Basics:['NIH · Pantothensäure und Mangel','https://ods.od.nih.gov/factsheets/PantothenicAcid-HealthProfessional/'],
 b7Efsa:['EFSA · Biotin, Schätzwert','https://doi.org/10.2903/j.efsa.2014.3580'],
 b7Thyroid:['American Thyroid Association · Biotin vor Schilddrüsentests','https://www.thyroid.org/patient-thyroid-information/ct-for-patients/january-2022/vol-15-issue-1-p-7-8/'],
 b7Bfr:['BfR · Biotin und Laboruntersuchungen','https://www.bfr.bund.de/fragen-und-antworten/thema/biotin-supplemente-koennen-laboruntersuchungen-verfaelschen'],
 b7Study:['Zhang et al. · Testverfahren und Dauer der Messstörung','https://pubmed.ncbi.nlm.nih.gov/32118725/'],
 b6Efsa:['EFSA · Ableitung der Referenzwerte für Vitamin B6','https://www.efsa.europa.eu/en/press/news/160624'],
 b6Limit:['EFSA · Vitamin B6 und Risiko für die Nerven','https://doi.org/10.2903/j.efsa.2023.8006'],
 b3Efsa:['EFSA · Niacin und Energiebedarf','https://doi.org/10.2903/j.efsa.2014.3759'],
 b3Safety:['SCF · Nicotinsäure und Nicotinamid','https://food.ec.europa.eu/system/files/2020-12/sci-com_scf_out80j_en.pdf#page=14'],
 cBasics:['DGE · Vitamin C, Aufgaben und Lebensmittel','https://www.dge.de/gesunde-ernaehrung/faq/vitamin-c/'],
 cEfsa:['EFSA · Ableitung für Vitamin C','https://doi.org/10.2903/j.efsa.2013.3418'],
 b1Efsa:['EFSA · Thiamin und Energiebedarf','https://www.efsa.europa.eu/en/press/news/161219'],
 b1Report:['EFSA · Referenzwerte für Thiamin','https://doi.org/10.2903/j.efsa.2016.4653']
}
Object.assign(src,vitaminSources)
Object.assign(findings,{
 atlas_48_D:['DGE/ÖGE · Pantothensäure','Grundlage sind beobachtete Zufuhrmengen.','Eine genaue Bedarfsschwelle ist nicht belegt.','Schätzwert für eine angemessene Zufuhr.','Ich vergleiche die Zufuhr mit dem Schätzwert für Erwachsene.'],
 atlas_48_E:['EFSA · Pantothensäure','Die EFSA berücksichtigt die übliche Zufuhr in Europa.','Die Daten reichen für einen mittleren Bedarf nicht aus.','Angemessene Zufuhr (AI).','Beide Quellen nennen dieselbe Tagesmenge.'],
 atlas_50_D:['DGE/ÖGE · Biotin','Die Werte orientieren sich an der typischen Ernährung.','Aus der Zufuhr lässt sich kein individueller Mangel ableiten.','Schätzwert für eine angemessene Zufuhr.','Ich zeige Mikrogramm pro Tag.'],
 atlas_50_E:['EFSA · Biotin','Die EFSA stützt sich auf die Aufnahme in europäischen Bevölkerungsgruppen.','Die Daten reichen für einen mittleren Bedarf nicht aus.','Angemessene Zufuhr (AI).','Der Vergleich ist keine Empfehlung für Präparate.'],
 atlas_49_D:['DGE/ÖGE · Vitamin B6','Die Ableitung orientiert sich am Vitamin-B6-Status.','Der Bedarf einer einzelnen Person kann abweichen.','Empfohlene Zufuhr.','Ich zeige den Tabellenwert für die gewählte Referenzgruppe.'],
 atlas_49_E:['EFSA · Vitamin B6','Die EFSA nutzt einen Marker für den Versorgungszustand.','Die Daten für Männer sind begrenzt.','Referenzzufuhr für die Bevölkerung (PRI).','Die Empfehlung für Männer ist aus dem Bedarf von Frauen abgeleitet.'],
 atlas_47_D:['DGE/ÖGE · Niacin','Die Empfehlungen beruhen auf dem Energiebedarf der jeweiligen Alters- und Geschlechtsgruppe.','Wie viel Niacin dein Körper aus Tryptophan bildet, kann schwanken.','Empfohlene Zufuhr.','Ich verwende Niacin-Äquivalente aus dem BLS.'],
 atlas_47_E:['EFSA · Niacin','Der Referenzwert bezieht sich auf den Energiebedarf.','Die Tagesmenge hängt vom geschätzten Energieverbrauch ab.','Referenzzufuhr für die Bevölkerung (PRI).','Ich rechne mit 1,6 mg Niacin-Äquivalenten je Megajoule.'],
 vitc:['DGE/ÖGE · Vitamin C','Die Referenzwerte unterscheiden sich nach Referenzgruppe und Rauchstatus.','Lagerung und Zubereitung beeinflussen den Gehalt im Essen.','Empfohlene Zufuhr.','Im persönlichen Vergleich verwende ich die Werte für Nichtrauchende.'],
 efC:['EFSA · Vitamin C','Die Ableitung berücksichtigt Stoffwechselverluste und die Aufnahme.','Für Frauen wurde der mittlere Bedarf über das Referenzgewicht abgeleitet.','Referenzzufuhr für die Bevölkerung (PRI).','Ich vergleiche hier die allgemeinen Erwachsenenwerte.'],
 atlas_46_D:['DGE/ÖGE · Thiamin','Grundlage sind die Richtwerte für die Energiezufuhr der jeweiligen Alters- und Geschlechtsgruppe.','Der Energieverbrauch kann individuell abweichen.','Empfohlene Zufuhr.','Die Tabelle ändert sich bei einer anderen Alltagsaktivität innerhalb derselben Gruppe nicht.'],
 atlas_46_E:['EFSA · Thiamin','Der Referenzwert ist an den Energiebedarf gekoppelt.','Die Tagesmenge hängt von der Schätzung des Energiebedarfs ab.','Referenzzufuhr für die Bevölkerung (PRI).','Ich rechne 0,1 mg pro Megajoule in eine Tagesmenge um.']
})
const vitaminFoods={
 48:[['K701100','Champignons, roh'],['C133000','Haferflocken'],['V416162','Hähnchenbrust aus dem Ofen'],['E111132','Ei, gekocht']],
 50:[['E111132','Ei, gekocht'],['H130100','Haselnüsse'],['C133000','Haferflocken'],['K701100','Champignons, roh']],
 49:[['F503100','Banane'],['G543100','Rote Paprika'],['G770432','Kichererbsen, gekocht'],['T410052','Lachs, gedünstet']],
 47:[['H730032','Rote Linsen, gekocht'],['B121000','Roggenvollkornbrot'],['T410052','Lachs, gedünstet'],['V416162','Hähnchenbrust aus dem Ofen']],
 38:[['G543100','Rote Paprika'],['G520100','Gurke'],['F603100','Orange'],['F110100','Apfel']],
 46:[['C133000','Haferflocken'],['B121000','Roggenvollkornbrot'],['B511000','Weizenbrötchen'],['G770432','Kichererbsen, gekocht']]
}
const vitaminLink=i=>i===41||i===42?jump('vitamin-a','Vitamin A · Warum zwei Einheiten?'):i===43?jump('vitamin-e','Vitamin E · Warum zwei Schätzwerte?'):i===48?jump('vitamin-b5','Pantothensäure · B5 im Alltag'):i===50?jump('vitamin-b7','Biotin · Essen und Schilddrüsentests'):i===49?jump('vitamin-b6','Vitamin B6 · Bedarf und Obergrenze'):i===47?jump('vitamin-b3','Niacin · Was bedeutet mg NE?'):i===38?jump('vitamin-c','Vitamin C · Obst und Gemüse vergleichen'):jump('vitamin-b1','Vitamin B1 · Wie zählt die Energie?')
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
 if(i===52)return chlorideReading(...opts)
 if(i===57||i===58)return microReading(i,...opts)
 if(i===55||i===56)return traceReading(i,...opts)
 if(i===44||i===51)return kcReading(i,...opts)
 if(i===41||i===43)return aeReading(i,...opts)
 const {code,label,value,target,efsa,kcal,smoker}=vitaminExample(i,...opts)
 const energyBased=i===46||i===47
 const end=niceEnd(1.1*Math.max(value,target,efsa))
 return `<h3>${opts[1]} g ${label} · ${value==null?'Gehalt unbekannt':estimate(value,i)}</h3>
 ${value==null?'':bar(value,end,target,false,'intake',unit(i))}
 <div class="kpFacts"><span>Linie · DGE/ÖGE pro Tag<b>${fmt(target,1)} ${unit(i)}</b></span>
 ${efsa==null?'':`<span>EFSA pro Tag<b>${energyBased?'≈ ':''}${fmt(efsa,i===47?1:2)} ${unit(i)}</b></span>`}</div>
 ${[48,50].includes(i)?'':energyBased?`<p>Bei einem geschätzten Bedarf von <b>≈ ${fmt(kcal,0)} kcal</b> pro Tag sind das rund ${fmt(kcal*.004184,1)} MJ. Daraus ergibt sich die EFSA-Menge oben.</p>`:i===49?'<p>Beide Werte beziehen sich auf die tägliche Zufuhr gesunder Erwachsener.</p>':smoker?'<p>Für Rauchende zeige ich die gesonderte DGE/ÖGE-Empfehlung. Mehr Vitamin C gleicht die Folgen des Rauchens nicht aus.</p>':'<p>Für Nichtrauchende stimmen beide Tageswerte überein.</p>'}
 <p class="small">Der Balken zeigt eine Portion, die Linie einen ganzen Tag. ${jump('materia','BLS 4.0')} · ${code}</p>`
}
function vitaminLesson(i){
 if(i===48||i===50)return vitaminEstimateLesson(i)
 if(i===49||i===47)return bVitaminLesson(i)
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

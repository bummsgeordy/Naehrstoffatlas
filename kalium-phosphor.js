// Lehrbeispiele mit fester vegetarischer Modellwoche, unabhängig vom aktiven Profil.
const kpSources={
 iomHistory:['National Academy of Medicine · Wechsel vom IOM zur NAM, 2015','https://nam.edu/wp-content/uploads/2016/06/NAM-Annual-Report-2015.pdf#page=7'],
 kpKReport:['NASEM · Kalium, 2019','https://www.nationalacademies.org/read/25353/chapter/2'],
 kpPReport:['Institute of Medicine (IOM) · Phosphor, 1997','https://www.nationalacademies.org/read/5776/chapter/7'],
 kpKEfsa:['EFSA · Kalium und Blutdruck','https://www.efsa.europa.eu/en/press/news/161025'],
 kpPEfsa:['EFSA · Ableitung für Phosphor','https://www.efsa.europa.eu/en/efsajournal/pub/4185'],
 kpKKidney:['KDIGO 2024 · Praxispunkte 3.11.5.1 und 3.11.5.2','https://kdigo.org/wp-content/uploads/2024/03/KDIGO-2024-CKD-Guideline.pdf#page=46'],
 kpKDrugs:['NIH · Kalium und Arzneimittel','https://ods.od.nih.gov/factsheets/Potassium-HealthProfessional/'],
 kpKSalt:['WHO · Natriumärmerer Salzersatz, 2025','https://www.who.int/publications/i/item/9789240105591'],
 kpKProduct:['BfR · Kalium in Nahrungsergänzungsmitteln','https://www.bfr.bund.de/cm/343/hoechstmengenvorschlaege-fuer-kalium-in-lebensmitteln-inklusive-nahrungsergaenzungsmitteln.pdf'],
 kpPProduct:['BfR · Zusatz von Phosphor zu Ernährungszwecken','https://www.bfr.bund.de/cm/343/hoechstmengenvorschlaege-fuer-phosphor-phosphat-in-lebensmitteln-inklusive-nahrungsergaenzungsmittel.pdf'],
 kpPKidney:['KDIGO · Phosphat bei chronischer Nierenkrankheit, Abschnitt 4.1.8','https://kdigo.org/wp-content/uploads/2026/04/KDIGO-2017-CKD-MBD-Guideline.pdf#page=17'],
 kpPAdi:['EFSA · Gruppenbewertung der Phosphate, 2019','https://doi.org/10.2903/j.efsa.2019.5674'],
 kpPBrief:['EFSA · Geltungsbereich der Bewertung','https://www.efsa.europa.eu/en/press/news/190612']
}
Object.assign(src,kpSources)
Object.assign(findings,{
 pot:['DGE/ÖGE · Kalium','Beobachtete Zufuhr und gesundheitliche Effekte, vor allem auf den Blutdruck.','Für den individuellen Bedarf fehlt eine sichere Schwelle.','Schätzwert für eine angemessene Zufuhr.','Eine niedrigere Tagesmenge belegt keinen Mangel.'],
 efK:['EFSA · Kalium','Interventionsstudien zum Blutdruck und Beobachtungsstudien zum Schlaganfallrisiko.','Aus einem statistischen Zusammenhang lässt sich kein persönlicher Schutz ableiten.','Angemessene Zufuhr (AI).','Bei eingeschränkter Ausscheidung kann zusätzliches Kalium gefährlich sein.'],
 atlas_53_D:['DGE/ÖGE · Phosphor','Calciumzufuhr und Verhältnis der Stoffmengen von Calcium und Phosphor im Körper.','Die Ableitung ist indirekt.','Schätzwert für eine angemessene Zufuhr.','Du brauchst kein festes Verhältnis auf dem Teller.'],
 atlas_53_E:['EFSA · Phosphor','Verhältnis von Calcium und Phosphor im Körper und Calciumreferenzwerte.','Keine zuverlässige Bestimmung des mittleren Bedarfs.','Angemessene Zufuhr (AI).','Aus diesem Wert folgt keine Obergrenze für Phosphatzusätze.']
})
const kpLink=i=>i===30?jump('kalium','Kalium · Obst tauschen'):jump('phosphor','Phosphor · Käse vergleichen')
const kpFoods={30:[['F110100','Apfel'],['F503100','Banane']],53:[['M402600','Gouda'],['M810600','Schmelzkäsezubereitung']]}
function kpValues(i,selected,grams){
 const options=kpFoods[i],original=catalog.codes[options[0][0]]
 const rows=days.flatMap((_,j)=>menu(j,1)).filter(([k])=>b12Base(k)!==original)
 const base=sum(rows,days.length)
 const portion=n=>!grams?0:options[n]?Materia.contribution(grams,ensureFood(catalog.codes[options[n][0]])[i]):null
 const first=portion(0),second=portion(selected)
 return {first,second,original:base.t[i]+first,total:base.t[i]+(second??0),partial:!!base.gaps[i].size}
}
function kpReading(i,sex,selected,grams){
 const k=i===30,x=kpValues(i,selected,grams),unknown=x.partial||x.second===null
 const [d,e]=tagged(i,0,{...defaults(),sex,age:40})
 const north=materiaCell(atlasRows[i],'N',sex).value
 const max=niceEnd(1.05*Math.max(x.original,x.total,d.x,e.x,north))
 const row=(n,value,partial)=>`<div class="spread"><b>${kpFoods[i][n]?.[1]||'Unbekannter Gehalt'}</b><strong>${estimate(value,i)}${partial?' · Teilsumme':''}</strong></div>${bar(value,max,d.x,true,partial?'missing':'intake','mg')}`
 const delta=x.second===null?null:x.second-x.first
 return `<h3>${name(i)} pro Tag</h3>
 <div class="kpFacts"><span>DGE/ÖGE · Schätzwert<b>${fmtRef(d,i)}</b></span><span>EFSA · AI<b>${fmtRef(e,i)}</b></span><span>USA und Kanada · ${k?'NASEM · AI':'IOM · RDA'}<b>${fmt(north,0)} mg</b></span></div>
 <p class="small">Die gestrichelte Linie zeigt den Schätzwert der DGE/ÖGE. Die Balken zeigen den Tagesdurchschnitt der ganzen Woche.</p>
 ${row(0,x.original,x.partial)}${row(selected,x.total,unknown)}
 <p>${delta===null?'Bei unbekanntem Gehalt zeige ich nur die Teilsumme. Der Unterschied bleibt offen.':!delta?'Bei gleicher Portion und gleichem Lebensmittel bleibt die Menge gleich.':`<strong>${estimate(Math.abs(delta),i)} ${name(i)} ${delta>0?'mehr':'weniger'} pro Tag.</strong> Die beiden Portionen von je ${grams} g liefern ${estimate(x.first,i)} und ${estimate(x.second,i)}.`}</p>
 <p class="small">${jump('materia','BLS 4.0 · Datenbasis')} · ${kpFoods[i].slice(0,selected===1?2:1).map(([code])=>code).join(' und ')}</p>`
}
function kpPage(i){
 const k=i===30,g=k?160:45
 return `<article class="read article mineralLesson"><div class="faqTrail">${jump('quellen','Quellen')} › Lehrbeispiele › ${name(i)}</div>
 <h1>${k?'Wie viel Kalium liefert dein Obst?':'Wie viel Phosphor steckt im Käse?'}</h1>
 <p>${k?'Nicht nur Bananen liefern Kalium. Auch Kartoffeln, Hülsenfrüchte und Gemüse tragen zur Tagesmenge bei.':'Phosphor kommt in Lebensmitteln meist als Phosphat vor. Für den Vergleich zählt die Menge an Phosphor in Milligramm.'} In meiner vegetarischen Beispielwoche ersetze ich jeden Tag ${k?'den Apfel':'den Gouda'} durch die gleiche Menge eines zweiten Lebensmittels. Alles andere bleibt gleich.</p>
 <p>${renalLink(i)}</p>
 <section class="chart mineralLab kpDemo" data-mineral="${i}"><h2>Probier den Tausch aus</h2>
 <p class="small">Beispiel für gesunde Erwachsene mit 40 Jahren. Deine eigenen Angaben bleiben unverändert.</p>
 ${pick('Referenzgruppe','kpSex',sexes,0)}
 ${pick('Zum Vergleich','kpFood',[...kpFoods[i].map(x=>x[1]),'Gehalt unbekannt'],1,true)}
 ${choices('Je Portion am Tag','kpGrams',(k?[80,160,240]:[30,45,60]).map(n=>[n,n+' g']),g)}
 <div class="mineralOut" id="kpResult" aria-live="polite">${kpReading(i,0,1,g)}</div></section>
 ${renalPreview(i)}${k?potassiumNotes():phosphorusNotes()}
 <div class="detailLinks">${kpLink(k?53:30)}${knowledgeLink(atlasRows[i],'FAQ · Evidenz und Risiken')}${jump('vergleich-'+atlasRows[i],'Internationaler Vergleich mit 40 Jahren')}${jump('analyse-'+i,'Zur Analyse · '+name(i))}</div></article>`
}
function updateKP(){
 const i=Number(document.querySelector('.kpDemo').dataset.mineral)
 $('kpResult').innerHTML=kpReading(i,+choice('kpSex'),+choice('kpFood'),+choice('kpGrams'))
}
const kpRefs=(...keys)=>`<div class="detailLinks small">${keys.map(cite).join('')}</div>`
function potassiumNotes(){
 return `<section class="mineralText"><h2>Warum unterscheiden sich die Zahlen?</h2>
 <p>Die DGE und die ÖGE schätzen 4.000 mg täglich als angemessen ein. Die EFSA stützt ihre 3.500 mg unter anderem auf Studien zu Blutdruck und Schlaganfallrisiko. Für die USA und Kanada haben die National Academies (NASEM) 2019 eigene Schätzwerte (AI) für Frauen und Männer abgeleitet. Aus einer niedrigeren Zufuhr an einem Tag kannst du keinen Mangel ablesen.</p>
 <p>${jump('iom','Wie hängen NASEM und IOM zusammen?')}</p>${kpRefs('pot','efK','kpKEfsa','kpKReport','iomElements')}
 <h2>Soll ich die Differenz mit einem Präparat ausgleichen?</h2>
 <p>Ich würde aus dieser Rechnung keine Dosis ableiten. Das BfR schlägt höchstens 500 mg Kalium pro empfohlener Tagesportion eines Nahrungsergänzungsmittels vor. Das ist ein freiwilliger Vorschlag für das einzelne Produkt. Kalium aus dem Essen zählt hier nicht mit.</p>${kpRefs('kpKProduct')}
 <aside class="clinicalNote"><h2>Wann kann zusätzliches Kalium gefährlich sein?</h2>
 <p>Wenn deine Nieren Kalium schlechter ausscheiden, kann der Kaliumspiegel gefährlich steigen. Auch ACE-Hemmer oder kaliumsparende Entwässerungsmittel können das Risiko erhöhen. Kläre Kaliumpräparate und kaliumhaltigen Salzersatz dann vorab mit deinem Behandlungsteam ab.</p>
 <p>Bei chronischer Nierenkrankheit und erhöhtem Kalium wird die Auswahl der Lebensmittel individuell angepasst. Ein pauschaler Verzicht auf Obst und Gemüse lässt sich daraus nicht ableiten.</p>${kpRefs('kpKKidney','kpKDrugs','kpKSalt','renalEra')}</aside></section>`
}
function phosphorusNotes(){
 return `<section class="mineralText"><h2>Ist mehr als 550 mg schon zu viel?</h2>
 <p>Die 550 mg pro Tag sind ein Schätzwert für eine angemessene Zufuhr. Die DGE, die ÖGE und die EFSA berücksichtigen das Verhältnis von Calcium und Phosphor im Körper. Du musst dieses Verhältnis beim Essen nicht nachbilden. Das Institute of Medicine (IOM) empfiehlt für diese Altersgruppe 700 mg täglich (RDA). ${jump('iom','Was bedeuten IOM und RDA?')}</p>${kpRefs('atlas_53_D','atlas_53_E','kpPEfsa','kpPReport','iomElements')}
 <h2>Was ist mit Phosphatzusätzen?</h2>
 <p>Aus dem Gesamtgehalt im Käse kann ich weder die Menge zugesetzter Phosphate noch die im Darm aufgenommene Menge ermitteln. Schau auf die Zutatenliste, wenn du wissen möchtest, ob Phosphate zugesetzt sind. Das BfR sieht keinen Grund für eine zusätzliche Anreicherung zu Ernährungszwecken. Davon zu unterscheiden sind technische Funktionen wie die von Schmelzsalzen.</p>
 <p>Für Phosphate nennt die EFSA eine akzeptable tägliche Aufnahmemenge (ADI) von 40 mg Phosphor je kg Körpergewicht. Dabei zählt Phosphor aus allen Quellen, auch natürlich vorkommender. Bei 70 kg entspricht das 2.800 mg am Tag. Diese Zahl dient der langfristigen Sicherheitsbewertung. Sie ist weder ein Ernährungsziel noch eine allgemeine Nährstoffobergrenze.</p>${kpRefs('kpPProduct','kpPAdi','kpPBrief')}
 <aside class="clinicalNote"><h2>Was gilt bei einer Nierenkrankheit?</h2>
 <p>Bei mittelgradig bis schwer eingeschränkter Nierenfunktion gilt diese ADI nicht. Bei chronischer Nierenkrankheit und erhöhtem Phosphat kann dein Behandlungsteam eine Begrenzung empfehlen. Die Leitlinie rät dazu, die Herkunft aus pflanzlichen oder tierischen Lebensmitteln und aus Zusätzen zu berücksichtigen. Die Evidenz für die Begrenzung ist sehr unsicher.</p>${kpRefs('kpPKidney','kpPBrief','renalNkf')}</aside></section>`
}

// Zwei eigenständige Lehrfälle. Keine Änderung der Eingaben oder der Referenzregeln.
const mineralSources={
 mgCramps:['Cochrane · Magnesium und Muskelkrämpfe','https://doi.org/10.1002/14651858.CD009402.pub3'],
 caCalculator:['IQWiG · Kalzium-Rechner','https://www.gesundheitsinformation.de/kalzium-rechner.html'],
 caKidney:['Europäischer Konsens · Calcium bei chronischer Nierenkrankheit','https://doi.org/10.1093/ndt/gfad185'],
 caHypo:['ESE · Chronische Nebenschilddrüsenunterfunktion, 2025','https://doi.org/10.1093/ejendo/lvaf222'],
 caHyper:['Fünfter internationaler Workshop · Primärer Hyperparathyreoidismus','https://doi.org/10.1002/jbmr.4677'],
 caProduct:['BfR · Calcium in Nahrungsergänzungsmitteln','https://www.bfr.bund.de/cm/343/hoechstmengenvorschlaege-fuer-calcium-in-lebensmitteln-inklusive-nahrungsergaenzungsmitteln.pdf'],
 mgProduct:['BfR · Magnesium in Nahrungsergänzungsmitteln','https://www.bfr.bund.de/cm/343/hoechstmengenvorschlaege-fuer-magnesium-in-lebensmitteln-inklusive-nahrungsergaenzungsmitteln.pdf'],
 mgKidney:['NIH · Risiken hoher Magnesiumzufuhr','https://ods.od.nih.gov/factsheets/Magnesium-HealthProfessional/'],
 mineralLimits:['EFSA · Obergrenzen, Tabelle 1 und Fußnote g','https://www.efsa.europa.eu/sites/default/files/2024-05/ul-summary-report.pdf#page=2']
}
Object.assign(src,mineralSources)
Object.assign(findings,{
 ca:['DGE/ÖGE · Calcium','Empfohlene Tageszufuhr laut Tabelle für Erwachsene.','Die Empfehlung gilt für gesunde Gruppen. Kein individueller Schwellenwert.','Die Tabelle nennt keinen eigenen Evidenzgrad.','Angaben zur Anreicherung und die Trinkmenge beeinflussen die Schätzung.'],
 efCa:['EFSA · Calcium','Calciumbilanz und Verluste über die Haut. Bis 24 Jahre wird noch der Aufbau von Knochenmasse berücksichtigt.','Die Bilanzdaten und die angenommene Streuung begrenzen die Genauigkeit.','Referenzzufuhr für die Bevölkerung (PRI).','Der Alterswechsel beschreibt eine Gruppe. Der persönliche Bedarf ändert sich am Geburtstag nicht sprunghaft.'],
 mg:['DGE/ÖGE · Magnesium','Die Schätzwerte orientieren sich an der üblichen Aufnahme.','Es fehlt eine ausreichend genaue Bedarfsverteilung.','Schätzwert für eine angemessene Zufuhr.','Eine Unterschreitung allein belegt keinen Mangel.'],
 efMg:['EFSA · Magnesium','Beobachtete Aufnahmemengen in europäischen Bevölkerungsgruppen.','Die Daten reichen für eine zuverlässige Ableitung des mittleren Bedarfs nicht aus.','Angemessene Zufuhr (AI).','Die Übereinstimmung mit der DGE/ÖGE ist kein zweiter Nachweis eines exakten persönlichen Bedarfs.']
})
const mineralLink=i=>i===10?jump('calcium','Calcium · Getränke vergleichen'):jump('magnesium','Magnesium · Essen und Präparate')
const calciumWarning='Bei Erkrankungen der Nieren oder Nebenschilddrüsen kann die passende Calciumzufuhr abweichen. Je nach Situation kann eine Begrenzung oder eine gezielte Ergänzung nötig sein. Bitte stimme beides mit deinem Behandlungsteam ab.'
const magnesiumWarning='Bei eingeschränkter Nierenfunktion kann sich Magnesium im Körper anreichern. Besprich magnesiumhaltige Präparate und Arzneimittel vorab mit deinem Behandlungsteam.'
const caCalculatorLink=()=>`<p>Um deine eigene Tageszufuhr grob zu schätzen, nutze den ${link(src.caCalculator[1],'Kalzium-Rechner von Gesundheitsinformation.de')}. Er ist für Erwachsene außerhalb von Schwangerschaft und Stillzeit gedacht. Du gibst deine Mengen dort selbst ein.</p>`
const mineralDrinks=[null,...['C660000','H841400','M111300','N128000'].map(code=>catalog.codes[code])]
function mineralValues(i,plan,selected,grams){
 const personal=plan===3&&hasData()&&usable()
 const n=personal?dayDivisor():7
 const rows=personal?entries():days.flatMap((_,j)=>menu(j,plan===3?1:plan))
 const original=i===10?mineralDrinks[1]:catalog.codes.H210100
 const base=sum(rows.filter(([k])=>b12Base(k)!==original),n)
 const key=i===10?mineralDrinks[selected]:original
 const contribution=grams===0?0:key?Materia.contribution(grams,ensureFood(key)[i]):null
 const refGrams=i===10?grams:0
 const baseline=base.t[i]+Materia.contribution(refGrams,food[original][i])
 return {base:base.t[i],baseline,contribution,total:base.t[i]+(contribution??0),partial:!!base.gaps[i].size,personal,key}
}
function mineralReading(i,plan,sex,age,grams,drink,dose){
 const ca=i===10
 const x=mineralValues(i,plan,drink,grams)
 const [d,e]=tagged(i,0,{...defaults(),sex,age})
 const unknown=x.partial||x.contribution===null
 const sumWithProduct=x.total+dose
 const high=ca?fullLimits[10]:supplementExamples.magnesium.ul
 const counted=ca?sumWithProduct:dose
 const max=niceEnd(1.05*Math.max(x.baseline,sumWithProduct,d.x,e.x))
 const row=(title,value,partial)=>`<div class="spread"><b>${title}</b><strong>${estimate(value,i)}${partial?' · Teilsumme':''}</strong></div>${bar(value,max,d.x,!ca,partial?'missing':'intake','mg')}`
 const reference=`DGE/ÖGE · ${fmtRef(d,i)} ${ca?'empfohlen':'geschätzt'} · EFSA · ${fmtRef(e,i)} ${ca?'(PRI)':'(AI)'}`
 const checkLimit=counted>high?(ca&&unknown?'Schon die Teilsumme liegt über der Obergrenze.':'Die Beispielmenge liegt um '+(counted-high<1?'weniger als 1':(ca?'rund ':'')+fmt(counted-high,0))+' mg über der Obergrenze.'):ca&&unknown?'Die Gesamtmenge ist unvollständig. Der Abstand zur Obergrenze bleibt offen.':counted===high?'Die Obergrenze ist im Beispiel erreicht.':'Die berücksichtigte Menge liegt unter der Obergrenze.'
 const title=ca?(!grams?'Ohne Getränk':x.key?food[x.key][0]:'Getränk ohne Gehaltsangabe'):'Mit '+grams+' g Mandeln'
 return `<p class="small">${x.personal?'Lebensmittel aus deiner Erfassung':'Modellwoche · '+diets[plan===3?1:plan]} · pro Tag · Für den Vergleich ersetze ich ${ca?'den ungesüßten BLS-Haferdrink':'die BLS-Mandeln'} in der Ausgangsliste durch die gewählte Menge. Die Erfassung bleibt unverändert.</p>
 <p><b>${reference}</b></p>
 <p class="small">Die Linie zeigt den DGE/ÖGE-Wert für das gewählte gesunde Beispielprofil.${ca&&age>=25?' Der EFSA-Wert liegt 50 mg darunter.':' Beide Werte liegen hier gleichauf.'}</p>
 ${row(ca?'Haferdrink · '+grams+' g':'Ohne Mandeln',x.baseline,x.partial)}
 ${row(title,x.total,unknown)}
 <p>${x.contribution===null?'Ohne Angabe zur Anreicherung bleibt der Beitrag des Getränks offen.':grams?`${grams} g liefern ${estimate(x.contribution,i)} ${name(i)}. <small>BLS 4.0 · ${food[x.key][1]}</small>`:'Bei 0 g kommt kein Beitrag hinzu.'}${x.partial?' Auch in den übrigen Lebensmitteln fehlen Daten.':''}</p>
 <div class="mineralLimit"><strong>${dose?'Mit Präparat':'Ohne Präparat'} · ${estimate(sumWithProduct,i)} insgesamt${unknown?' (Teilsumme)':''}</strong>
 <p>${ca?'Calcium aus allen Quellen zählt.':'Hier zählen die '+dose+' mg aus dem Präparat. Natürliches Magnesium zählt nicht mit. Weitere relevante Zusätze sind in dieser Rechnung nicht erfasst.'}</p>
 <div class="spread small"><b>${ca?estimate(counted,i):counted+' mg'}${unknown&&ca?' bekannt':''}</b><span>Obergrenze ${fmt(high,0)} mg/Tag</span></div>
 ${bar(counted,niceEnd(Math.max(counted,high)*1.1),high,false,ca&&unknown?'missing':counted>high?'above':'intake','mg')}
 <p class="small">${checkLimit} Die Grenze gilt für die längerfristige tägliche Zufuhr und ist kein Ziel.</p></div>`
}
function mineralPage(i){
 const ca=i===10
 const plans=diets.map((d,n)=>[n,d])
 if(hasData()&&usable())plans.push([3,'Meine Lebensmittel'])
 return `<article class="read article mineralLesson"><div class="faqTrail">${jump('quellen','Quellen')} › Lehrbeispiele › ${name(i)}</div>
 <h1>${ca?'Wie viel Calcium steckt im Glas?':'Welche Magnesiumquellen zählen?'}</h1>
 <p>${ca?'Der Calciumgehalt eines Pflanzendrinks hängt stark von der Anreicherung ab. Vergleiche bei gleicher Menge den Haferdrink mit einem zweiten Getränk.':'Mandeln und ein Präparat können beide zur Magnesiumzufuhr beitragen. Für die Obergrenze spielt die Herkunft eine entscheidende Rolle.'}</p>
 ${ca?caCalculatorLink():''}
 <p class="hint">${ca?calciumWarning:magnesiumWarning}</p>
 <section class="chart mineralLab" data-mineral="${i}"><h2>${ca?'Ein Getränk austauschen':'Mandeln und Magnesiumcitrat'}</h2>
 <p class="small">Rechenbeispiel für gesunde Erwachsene${ca?'':' mit 40 Jahren'}. Die Referenzgruppe ist unabhängig von deinem Profil.</p>
 ${choices('Ausgangsliste','minPlan',plans,1,true)}
 <div class="minPair">${pick('Referenzgruppe','minSex',sexes,0)}${ca?choices('Alter','minAge',[[24,'24 Jahre'],[40,'40 Jahre']],40):''}</div>
 ${ca?pick('Zweites Getränk','minDrink',['Gehalt unbekannt','Haferdrink','Sojadrink, angereichert','Vollmilch','Mineralwasser'],2,true):''}
 ${ca?choices('Je Getränk pro Tag','minGrams',[[0,'0 g'],[125,'125 g'],[250,'250 g'],[500,'500 g']],250):choices('Mandeln pro Tag','minGrams',[[0,'0 g'],[15,'15 g'],[30,'30 g'],[60,'60 g']],30)}
 ${choices(ca?'Zusätzliches Calcium pro Tag':'Magnesium aus Citrat pro Tag · als Element','minDose',(ca?[0,250,500]:[0,200,250,300]).map(x=>[x,x?x+' mg':'Kein Präparat']),0)}
 <div class="mineralOut" id="mineralOut" aria-live="polite">${mineralReading(i,1,0,40,ca?250:30,2,0)}</div></section>
 ${mineralNotes(i)}
 <div class="detailLinks">${mineralLink(ca?11:10)}${knowledgeLink(atlasRows[i],'FAQ · Evidenz und Risiken')}${jump('vergleich-'+atlasRows[i],'Internationaler Vergleich mit 40 Jahren')}${jump('analyse-'+i,'Zur Analyse · '+name(i))}</div>
 </article>`
}
function updateMinerals(){
 const i=Number(document.querySelector('.mineralLab').dataset.mineral)
 $('mineralOut').innerHTML=mineralReading(i,+choice('minPlan'),+choice('minSex'),i===10?+choice('minAge'):40,+choice('minGrams'),i===10?+choice('minDrink'):0,+choice('minDose'))
}
function mineralNotes(i){
 const ca=i===10
 const refs=(...keys)=>`<div class="detailLinks small">${keys.map(cite).join('')}</div>`
 const iom=[0,1].map(s=>fmt(iomMineral(i,s).x,0))
 return `<section class="mineralText"><h2>Wie lese ich die Zahlen?</h2>
 <p>${ca?'DGE und ÖGE empfehlen ab 19 Jahren 1.000 mg Calcium täglich. Die EFSA berücksichtigt bei jungen Erwachsenen den weiteren Knochenaufbau. Ihr Referenzwert liegt bis einschließlich 24 Jahre bei 1.000 mg, danach bei 950 mg.':'Für erwachsene Frauen schätzen DGE/ÖGE und EFSA 300 mg täglich als angemessen ein, für Männer 350 mg. Das sind Orientierungswerte aus Verzehrdaten. Daraus lässt sich keine individuelle Bedarfsschwelle berechnen.'} Ein einzelner Tag unter dem Referenzwert belegt keinen Mangel.</p>
 <p>Mit 40 Jahren beträgt die empfohlene Tageszufuhr laut ${jump('iom','Institute of Medicine (IOM)')} für die USA und Kanada (RDA) ${ca?iom[0]+' mg für beide Gruppen':iom[0]+' mg für Frauen und '+iom[1]+' mg für Männer'}. ${ca?'':'Die RDA beruht auf einer anderen Ableitung als ein Schätzwert.'}</p>
 ${refs(ca?'ca':'mg',ca?'efCa':'efMg','iomElements')}
 <h2>Welche Mengen zählen zur Obergrenze?</h2>
 ${ca?`<p>Für gesunde Erwachsene gelten 2.500 mg Calcium am Tag aus Essen, Getränken und Präparaten zusammen. Für Nahrungsergänzungsmittel schlägt das BfR höchstens 500 mg Calcium am Tag vor. Bei mehr als 250 mg in der Tagesportion eines Produkts empfiehlt es einen Hinweis, auf weitere calciumhaltige Präparate zu verzichten.</p>
 <p>Die Getränke sind Beispiele aus dem Bundeslebensmittelschlüssel. Beim Einkauf zählt die Angabe auf der Packung. Vergleiche die gleiche Menge und achte auf den Unterschied zwischen Angaben je 100 ml und je Liter. Der Atlas rechnet in Gramm.</p>`:
 `<p>Die europäische Obergrenze von 250 mg Magnesium täglich gilt für leicht lösliche Magnesiumsalze und Verbindungen wie Magnesiumoxid in Präparaten, Wasser und als Zusatz in Lebensmitteln. Natürliches Magnesium etwa in Mandeln zählt dabei nicht mit. Auch das natürlich vorkommende Magnesium in Getränken ist ausgenommen. Die Lebensmitteldaten trennen diese Formen nicht sicher. Deshalb prüft das Beispiel allein den Beitrag des Präparats und setzt keine weiteren relevanten Zusätze voraus.</p>
 <p>Vom Magnesiumcitrat zählt die angegebene Menge an reinem Magnesium. Die EFSA hat etwa Trimagnesiumdicitrat anhand dieser Obergrenze beurteilt. Höhere Mengen können Durchfall auslösen. Das BfR schlägt für Nahrungsergänzungsmittel maximal 250 mg Magnesium am Tag vor, verteilt auf mindestens zwei Portionen.</p>`}
 <p>Der BfR-Vorschlag ist freiwillig. Aus der Obergrenze folgt keine Empfehlung zur Einnahme.</p>
 ${refs('mineralLimits',ca?'caProduct':'mgProduct')}
 ${ca?`<h2>Schützen zusätzliche Calciumtabletten vor Knochenbrüchen?</h2>
 <p>In elf randomisierten Studien mit rund 9.100 Teilnehmenden verhinderte Calcium allein wahrscheinlich kaum oder keine Knochenbrüche. Die meisten Studien im Überblick betrafen Menschen ohne hohes Frakturrisiko. Bei Frauen nach der Menopause traten in einer großen Studie unter Calcium plus Vitamin D häufiger Harnsteine auf. Das lässt sich nicht direkt auf calciumreiche Lebensmittel übertragen.</p>
 ${knowledgeReading([143,79],'Studien zu Knochenbrüchen und Harnsteinen')}`:`<h2>Hilft Magnesium gegen Wadenkrämpfe?</h2>
 <p>Ältere Menschen mit gewöhnlichen nächtlichen Krämpfen haben durch eine vorbeugende Einnahme wahrscheinlich kaum einen spürbaren Vorteil. Für Krämpfe bei Sport fehlten in der Cochrane-Übersicht passende randomisierte Studien. Ein Krampf allein belegt keinen Magnesiummangel.</p>
 ${refs('mgCramps')}
 <h2>Schlaf, Blutdruck und die Wahl der Verbindung</h2>
 <p>Einzelne Menschen berichten über besseren Schlaf. Für eine allgemeine Behandlung von Schlafproblemen reicht die Studienlage bisher nicht. Bei Bluthochdruck sank der Blutdruck in Studien im Mittel etwas. Die Ergebnisse streuen stark. Ändere deswegen keine verordnete Behandlung.</p>
 <p>Citrat kann besser aufgenommen werden als Oxid. Ob deine Beschwerden damit eher nachlassen, ist eine andere Frage. Bei manchen Antibiotika und Osteoporosemitteln kann Magnesium die Aufnahme stören. Erfrage den passenden Einnahmeabstand in der Apotheke.</p>
 ${praxisReading('mg4.2 mg5.0 mg6.0 mg6.1 mgNIH mgBf mgCit mgCitDE Mgg.0')}`}
 <aside class="clinicalNote" aria-labelledby="individualPlan"><h2 id="individualPlan">Wann ist eine individuelle Planung wichtig?</h2>
 ${ca?`<p>Bei chronischer Nierenkrankheit kann eine Begrenzung der Gesamtzufuhr sinnvoll sein. Auch calciumhaltige Medikamente zählen mit. Bei einer primären Überfunktion der Nebenschilddrüsen wird im Allgemeinen die altersübliche Zufuhr empfohlen. Eine pauschal calciumarme Kost wäre hier ungeeignet.</p>
 <p>Bei chronischer Unterfunktion können Calcium und aktives Vitamin D Teil der Behandlung sein. Scheidet der Körper zu viel Calcium über den Urin aus, kann das Behandlungsteam die Dosis anpassen. Bitte ändere die Behandlung nicht anhand des Beispiels.</p>${refs('caKidney','caHyper','caHypo')}`:
 `<p>Eine eingeschränkte Ausscheidung über die Nieren kann zu gefährlich hohen Mengen im Körper führen. Denke auch an magnesiumhaltige Abführmittel und Mittel gegen Sodbrennen. Die hier gezeigten Werte gelten für gesunde Erwachsene.</p>${refs('mgKidney')}`}</aside>
 </section>`
}

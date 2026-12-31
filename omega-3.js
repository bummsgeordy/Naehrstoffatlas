// Je ein Beitrag zur Ernährung. Keine Gleichsetzung von ALA mit EPA/DHA.
const omegaOpinionMg=250
function omegaVoice(){
 return `<aside class="voice"><strong>${thumb} Meine Einschätzung</strong>
 <p>Wenn du regelmäßig fettreichen Fisch isst, ist eine Ergänzung häufig entbehrlich. Isst du kaum oder keinen Fisch, halte ich ein geeignetes Algen- oder Fischöl für eine sinnvolle Option.</p>
 <p>Für gesunde Erwachsene orientiere ich mich an <b>durchschnittlich ${omegaOpinionMg} mg EPA und DHA zusammen pro Tag</b> aus Essen und Präparaten. Für routinemäßig höhere Dosen sehe ich keinen ausreichend belegten Zusatznutzen.</p>
 <p class="small">${link(materiaIndex.urls.D_sat,'DGE/ÖGE')} · ${cite('efAcids')} · ${link(knowledgeSources[121].url,'VITAL-Studie')} · ${link(knowledgeSources[33].url,'BfR · Sicherheit')}</p></aside>`
}
const omegaRoute=['omega-3','Omega-3 · Was liefern Pflanzen und Fisch?']
const omegaFoods={
 plants:[['Q180000','Rapsöl',10],['Q160000','Leinöl',5],['H120100','Walnusskerne',20]],
 fish:[['T410062','Lachs',125],['T102162','Hering',125],['T204162','Kabeljau',125]]
}
const omegaSources={
 omegaConversion:['Umwandlung von ALA beim Menschen','https://pubmed.ncbi.nlm.nih.gov/16188209/'],
 omegaFlax:['Leinöl · kontrollierte Studie','https://pubmed.ncbi.nlm.nih.gov/16365063/'],
 omegaBio:['Algen- und Fischöl · Aufnahme im Vergleich','https://pubmed.ncbi.nlm.nih.gov/41096614/'],
 omegaTg:['Studie bei sehr hohen Triglyceriden','https://pubmed.ncbi.nlm.nih.gov/37301827/'],
 omegaBleed:['Studienübersicht · Blutungen','https://pubmed.ncbi.nlm.nih.gov/38742535/'],
 omegaPreg:['Gesund ins Leben · DHA in der Schwangerschaft','https://www.gesund-ins-leben.de/fuer-fachkreise/familien-vor-und-in-der-schwangerschaft/handlungsempfehlungen/supplemente/supplement-dha/'],
 omegaFish:['DGE · Fisch jede Woche','https://www.dge.de/gesunde-ernaehrung/gut-essen-und-trinken/dge-empfehlungen/fisch/'],
 omegaAlgae:['DGE · Omega-3 bei veganer Ernährung','https://www.dge.de/presse/meldungen/2025/faq-vegane-ernaehrung/'],
 omegaLabel:['US-Gesundheitsinstitute · Angaben zum Ölgehalt','https://ods.od.nih.gov/factsheets/omega3fattyacids-healthprofessional/'],
 omegaDrug:['Europäische Arzneimittel-Agentur · Icosapent-Ethyl','https://www.ema.europa.eu/en/medicines/human/EPAR/vazkepa'],
 omegaBhatt:['Bhatt und Team · Icosapent-Ethyl','https://doi.org/10.1056/NEJMoa1812792'],
 omegaNicholls:['Nicholls und Team · Kombination aus EPA und DHA','https://doi.org/10.1001/jama.2020.22258']
}
Object.assign(src,omegaSources)
function omegaPortion([code,title,grams],i){
 const cell=ensureFood(catalog.codes[code])[i]
 return {code,title,grams,amount:cell==null?null:Materia.contribution(grams,cell)}
}
function omegaBar(value,ref,max,u,label,dashed){
 const amount=n=>fmt(n,u==='g'?1:0)+' '+u
 return `<div class="aePair"><b>${label}</b><strong>${value==null?'Gehalt offen':(value?'≈ ':'')+amount(value)}</strong></div>
 ${value==null?'':bar(value,max,ref,dashed,'intake',u)}
 <p class="small">${dashed?'Gestrichelter Marker':'Marker'} · ${dashed?'≈ ':''}${amount(ref)} pro Tag</p>`
}
function plantReading(index,kcal){
 const plant=omegaPortion(omegaFoods.plants[index],16)
 const percent=materiaIndex.rows.ala.refs.D.value
 return `${omegaBar(plant.amount,macroGrams(6,kcal,percent),3,'g','ALA pro Tag',true)}
 <p>${plant.grams} g ${plant.title} am Tag. Der Schätzwert für ALA liegt bei ${fmt(percent)} % der Tagesenergie. Je höher die Tagesenergie, desto mehr Gramm ALA entsprechen diesem Anteil.</p>`
}
// Erst bei der Ausgabe Rechenrauschen an der Rundungsgrenze (z. B. 2715 mg) entfernen.
function fishReading(index,times,grams=125){
 const [code,title]=omegaFoods.fish[index]
 const fish=omegaPortion([code,title,grams],60)
 const mean=fish.amount==null?null:fish.amount*times/7
 return `${omegaBar(mean,materiaIndex.rows.epa.refs.D.value,800,'mg','EPA + DHA im Tagesmittel',false)}
 <p>${fish.amount==null?'Für die Summe fehlt mindestens ein Einzelwert.':`${grams} g ${fish.title} liefern rund ${fmt(Number(fish.amount.toFixed(6)),0)} mg EPA und DHA zusammen. Ich verteile ${times===1?'eine Portion':'beide Portionen'} rechnerisch auf sieben Tage.`}</p>`
}
// Die Summenspalte nutzt dieselbe Projektion wie der Wochenbalken.
// Einzelwerte für den direkten Vergleich bleiben in ihren BLS-Einheiten, außer EPA und DHA (g → mg).
function fishTable(index,grams){
 const [epa,dha]=materiaIndex.rows.epa.bls
 return `<table class="foodGrid"><caption>Fisch aus dem Ofen · Näherungswerte je ${grams} g</caption>
 <thead><tr><th scope="col">Fisch</th><th scope="col">EPA<br>mg</th><th scope="col">DHA<br>mg</th><th scope="col">Summe<br>mg</th><th scope="col">Jod<br>µg</th><th scope="col">Vit. D<br>µg</th></tr></thead>
 <tbody>${omegaFoods.fish.map(([code,title],i)=>{
  const sum=omegaPortion([code,title,grams],60).amount
  return `<tr${i===index?' aria-current="true"':''}><th scope="row">${title}</th><td>${foodCell(code,epa,grams,0,1000)}</td><td>${foodCell(code,dha,grams,0,1000)}</td><td><b>${sum==null?'offen':fmt(Number(sum.toFixed(6)),0)}</b></td><td>${foodCell(code,'ID',grams,1)}</td><td>${foodCell(code,'VITD',grams,1)}</td></tr>`
 }).join('')}</tbody></table>`
}
function omegaLimits(){
 return `<div class="kLimits omegaLimits">
 <div><b>1,5 g EPA und DHA zusammen</b><p>Das Bundesinstitut für Risikobewertung (BfR) empfiehlt vorsorglich, täglich insgesamt diese Menge aus allen Quellen nicht zu überschreiten. ${link(knowledgeSources[33].url,'BfR · S. 6')}</p></div>
 <div><b>1 g zusätzliches DHA</b><p>Die Europäische Behörde für Lebensmittelsicherheit (EFSA) bewertet diese Tagesmenge aus reinem oder überwiegend DHA enthaltendem Öl als sicher (Verhältnis EPA zu DHA unter 0,3). Für eine feste Obergrenze fehlen Daten. ${link(knowledgeSources[34].url,'EFSA · 2026')}</p></div></div>
 <p class="small">Die Werte lassen sich weder addieren noch als Einnahmeziel verwenden. Eine einzelne Heringsportion kann mehr als 1,5 g liefern. Das erhöhte Risiko für Vorhofflimmern betrifft laut BfR vor allem längerfristig hoch dosierte Präparate. Mit üblichem Fischverzehr werden die in diesen Studien untersuchten Mengen im Mittel nicht erreicht.</p>`
}
function omegaLesson(){
 const {plants,fish}=omegaFoods
 return `<article class="read article mineralLesson omegaLesson" lang="de">
 <div class="faqTrail">${jump('quellen','Quellen')} › Lehrbeispiele › Omega-3</div>
 <h1>${omegaRoute[1]}</h1>
 <p><b>Alpha-Linolensäure (ALA)</b> brauchst du aus der Nahrung. Sie steckt etwa in Rapsöl, Leinöl und Walnüssen. Dein Körper kann daraus nur begrenzt <b>Eicosapentaensäure (EPA)</b> und <b>Docosahexaensäure (DHA)</b> bilden. DHA ist ein Baustein deiner Zellhüllen. Aus EPA und DHA entstehen Botenstoffe, die unter anderem Entzündungsreaktionen mitsteuern. ${link(knowledgeSources[33].url,'BfR · Funktionen')}</p>
 <div class="omegaPair">
 <section class="chart mineralLab">
 <h2>ALA aus Pflanzen</h2>
 ${pick('Eine Portion pro Tag','omegaPlant',plants.map(([,title,g])=>g+' g '+title),0)}
 ${exampleEnergy('omegaEnergy')}
 <div class="mineralOut" id="plantOutput" aria-live="polite" aria-atomic="true">${plantReading(0,2000)}</div>
 </section>
 <section class="chart mineralLab">
 <h2>EPA und DHA aus Fisch</h2>
 ${pick('Fisch aus dem Ofen, ohne zusätzliches Fett','omegaFish',fish.map(f=>f[1]),0)}
 <div class="fishControls">${choices('Portionsgröße','fishGrams',[[125,'125 g'],[100,'100 g']],125)}${choices('Pro Woche','omegaTimes',[[1,'Einmal'],[2,'Zweimal']],1)}</div>
 <div class="mineralOut" id="fishOutput" aria-live="polite" aria-atomic="true">${fishReading(0,1)}</div>
 </section>
 </div>
 <div id="fishComparison" aria-live="polite">${fishTable(0,125)}</div>
 <p class="small">Hering liefert hier am meisten EPA und DHA, Kabeljau am meisten Jod. Die Null bei Vitamin D gilt für diesen Datensatz. ${link(src.bls[1],'BLS 4.0')}</p>
 <p>Die ${link(src.omegaFish[1],'DGE empfiehlt ein- bis zweimal pro Woche Fisch')}. Dein Protokoll bleibt unverändert.</p>
 ${omegaVoice()}
 <h2>Wann kommen Kapseln infrage?</h2>
 <p><b>Walnüsse und Leinöl</b> sind gute ALA-Quellen. Wie viel EPA daraus entsteht, schwankt. Zu DHA wandelt dein Körper meist nur sehr wenig um. Wenn du gezielt EPA oder DHA aufnehmen möchtest, lässt sich die Menge aus ALA daher nicht zuverlässig planen. ${link(src.omegaConversion[1],'Umwandlung')} · ${link(src.omegaFlax[1],'Leinölstudie')}</p>
 <p><b>Wenn du selten oder nie Fisch isst,</b> können Fischöl oder veganes Mikroalgenöl diese Fettsäuren direkt liefern. Manche Algenöle enthalten fast nur DHA. Wenn du beides ergänzen möchtest, prüfe die Einzelmengen auf der Packung. ${link(src.omegaAlgae[1],'DGE')} · ${link(src.omegaBio[1],'Öle im Vergleich')}</p>
 <p class="hint"><b>Etikett prüfen</b> · „1.000 mg Fischöl“ beschreibt die Ölmenge. Beispielsweise ergeben 180 mg EPA und 120 mg DHA pro Kapsel <b>300 mg EPA und DHA zusammen</b>. Prüfe, wie viele Kapseln zur angegebenen Tagesportion gehören. Zähle weitere Präparate mit. ${cite('omegaLabel')}</p>
 <p><b>In Schwangerschaft und Stillzeit</b> werden im Mittel mindestens 200 mg DHA pro Tag empfohlen. Wenn du nicht regelmäßig fettreichen Meeresfisch isst, wird ein DHA-Präparat empfohlen. Die 200 mg sind kein Zuschlag zum Summenwert oben. ${cite('omegaPreg')} · ${cite('phase_Dfat')} · ${jump('faq-schwangerschaft','Mehr zur Schwangerschaft')}</p>
 <h2>Was ist für Herz und Kreislauf belegt?</h2>
 <p><b>Zur allgemeinen Vorbeugung</b> zeigte die VITAL-Studie bei Erwachsenen ab dem mittleren Alter keinen eindeutigen Vorteil von Fischöl für Herzinfarkt, Schlaganfall und Herz-Kreislauf-Tod zusammen. ${link(knowledgeSources[121].url,'VITAL-Studie')}</p>
 <p><b>Bei stark erhöhten Blutfetten</b> können hoch dosierte Omega-3-Arzneimittel die Triglyceride senken. Ob auch Herzinfarkte oder Schlaganfälle seltener werden, hängt von der untersuchten Gruppe und dem Präparat ab. ${cite('omegaTg')}</p>
 <p>Bei hohem Risiko und erhöhten Triglyceriden trotz eines Cholesterinsenkers (Statin) gab es mit <b>Icosapent-Ethyl</b>, einem verschreibungspflichtigen EPA-Präparat, weniger Herz-Kreislauf-Ereignisse. Eine andere Studie mit EPA und DHA zeigte keinen solchen Vorteil. Für frei verkäufliche Kapseln lässt sich daraus kein Herzschutz ableiten.</p>
 <details class="fold"><summary>Wie groß waren Nutzen und Risiken in der Arzneimittelstudie?</summary>
 <p>Von 8.179 Teilnehmenden erlebten innerhalb von rund fünf Jahren 17,2 % mit Icosapent-Ethyl und 22,0 % mit einem Scheinpräparat mindestens eines der untersuchten Ereignisse. Dazu zählten auch Eingriffe an den Herzkranzgefäßen. Das entspricht rund 48 weniger Betroffenen pro 1.000. Wegen Vorhofflimmerns oder Vorhofflatterns wurden 3,1 % gegenüber 2,1 % im Krankenhaus behandelt, also rund 10 mehr pro 1.000.</p>
 <p>Die Studien verglichen unterschiedliche Gruppen und Präparate. Daraus lässt sich kein direkter Vergleich zwischen EPA und DHA ableiten.</p></details>
 ${kpRefs('omegaBhatt','omegaNicholls','omegaDrug')}
 <p><b>Bei dauerhafter Blutwäsche (Hämodialyse)</b> fand die PISCES-Studie weniger schwere Herz-Kreislauf-Ereignisse mit einem speziellen Fischölpräparat. Ob es für dich infrage kommt, kläre mit dem Dialyseteam. Beginne es nicht auf eigene Faust.</p>
 ${praxisReading('o9.0 PISCES o4.0 o5.0 o6.0 oAlgae','Fachbelege · Hämodialyse und andere Studiengruppen',`<p>In der PISCES-Studie erhielten 1.228 Erwachsene unter dauerhafter Hämodialyse nach dem Zufallsprinzip täglich vier Kapseln mit insgesamt 4 g Fischölpräparat (darin <b>1,6 g EPA und 0,8 g DHA</b>) oder ein Vergleichsöl aus Maiskeimen.</p>
 <p>Über 3,5 Jahre traten mit Fischöl 0,31 und mit Vergleichsöl 0,61 schwere Herz-Kreislauf-Ereignisse je 1.000 beobachtete Personentage auf. Auch wiederholte Ereignisse zählten. Die Zahlen beschreiben deshalb keine Anteile betroffener Personen. Das geschätzte Verhältnis der Ereignisraten betrug 0,57 (95-%-Konfidenzintervall 0,47 bis 0,70). Auf Gesunde, andere Nierenkrankheiten oder beliebige Kapseln ist das Ergebnis nicht übertragbar.</p>`)}
 <h2>Welche Nebenwirkungen sind möglich?</h2>
 <p>Fischiger Nachgeschmack, Sodbrennen oder Durchfall sind möglich. Insgesamt zeigten Studien keinen klaren Anstieg von Blutungen. Bei hoch dosiertem, gereinigtem EPA war das Blutungsrisiko leicht erhöht. ${cite('omegaLabel')} · ${cite('omegaBleed')}</p>
 <p class="hint"><b>Bei Herzkrankheiten, entsprechenden Risikofaktoren oder Blutverdünnern</b> besprich die Einnahme vorher ärztlich. Vor allem bei hohen Dosen trat in Studien häufiger Vorhofflimmern auf, eine Herzrhythmusstörung. Ändere verordnete Medikamente nur nach Rücksprache. ${link(knowledgeSources[35].url,'Studienübersicht zu Vorhofflimmern')} · ${link(knowledgeSources[33].url,'BfR · Sicherheit')}</p>
 <h2>Welche Mengen gelten als sicher?</h2>
 ${omegaLimits()}
 ${praxisReading('obfr o7.0 d13.0','Fachbelege · Was bedeutet das für den Herzrhythmus?',`<p>Eine Auswertung von 35 Studien mit zufälliger Gruppenzuteilung fand vor allem bei hohem Herz-Kreislauf-Risiko und mehr als 1.500 mg EPA und DHA täglich häufiger Vorhofflimmern. Die Differenz betrug rund 8 Fälle je 1.000 Behandelte während der jeweiligen Studiendauer (95-%-Konfidenzintervall 4 bis 11 mehr). Die Grenze teilte Studiengruppen ein. Sie lässt keine Vorhersage für deine persönliche Dosis zu. Auch bei anderen Gruppen lässt sich ein Risiko nicht sicher ausschließen.</p>`)}
  <details class="fold"><summary>Referenzwerte und Lebensmittel im Detail</summary>
 <p>Die DGE und ÖGE nennen 0,5 % der Energie für ALA und 250 mg pro Tag für EPA und DHA zusammen. Die EFSA nennt dieselben Mengen als angemessene Zufuhr. Für die Umrechnung von ALA nutze ich rund 9 Kilokalorien (kcal) je Gramm Fett.</p>
 <p>Die Mengen stammen aus dem ${jump('materia','Bundeslebensmittelschlüssel (BLS) 4.0 über Materia')}. Die Portionsgrößen sind Beispiele. Sorte, Herkunft und Zubereitung beeinflussen die Werte. Ich runde erst für die Anzeige. Daher können sich die gerundeten Einzelwerte und die Summe geringfügig unterscheiden. mg steht für Milligramm, µg für Mikrogramm.</p>
 <p class="small">${[...plants,...fish].map(([code,title])=>title+' · '+code).join(' / ')}</p>
 <div class="detailLinks small">${link(materiaIndex.urls.D_sat,'DGE/ÖGE · Fettsäuren')}${cite('efAcids')}${link(src.energy[1],'Energie je Gramm')}${cite('blsdoc')}</div></details>
 <div class="detailLinks">${jump('beispiel-jod','Jod')}${jump('beispiel-vitamin-d','Vitamin D')}${jump('analyse-60','EPA und DHA in deiner Analyse')}${knowledgeLink('ala','Wissen zu ALA')}${knowledgeLink('epa','Wissen zu EPA und DHA')}${jump('vergleich-ala','ALA international')}${jump('vergleich-epa','EPA und DHA international')}${jump(...qualityExamples[6])}</div>
 </article>`
}

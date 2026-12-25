// Je ein Beitrag zur Ernährung. Keine Gleichsetzung von ALA mit EPA/DHA.
const omegaRoute=['omega-3','Omega-3 · Was liefern Pflanzen und Fisch?']
const omegaFoods={
 plants:[['Q180000','Rapsöl',10],['Q160000','Leinöl',5],['H120100','Walnusskerne',20]],
 fish:[['T410062','Lachs',125],['T102162','Hering',125],['T204162','Kabeljau',125]]
}
const omegaSources={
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
function fishReading(index,times){
 const fish=omegaPortion(omegaFoods.fish[index],60)
 const mean=fish.amount==null?null:fish.amount*times/7
 return `${omegaBar(mean,materiaIndex.rows.epa.refs.D.value,800,'mg','EPA + DHA im Tagesmittel',false)}
 <p>${fish.amount==null?'Für die Summe fehlt mindestens ein Einzelwert.':`Eine Portion ${fish.title} liefert rund ${fmt(Math.round(Number(fish.amount.toFixed(6))/10)*10,0)} mg EPA und DHA zusammen. Ich verteile ${times===1?'eine Portion':'beide Portionen'} rechnerisch auf sieben Tage.`}</p>`
}
function omegaLesson(){
 const {plants,fish}=omegaFoods
 return `<article class="read article mineralLesson omegaLesson" lang="de">
 <div class="faqTrail">${jump('quellen','Quellen')} › Lehrbeispiele › Omega-3</div>
 <h1>${omegaRoute[1]}</h1>
 <p><b>Alpha-Linolensäure (ALA)</b> brauchst du aus der Nahrung. Sie steckt etwa in Rapsöl, Leinöl und Walnüssen. Dein Körper kann daraus nur begrenzt <b>Eicosapentaensäure (EPA)</b> und <b>Docosahexaensäure (DHA)</b> bilden. Deshalb rechne ich ALA und die beiden langkettigen Fettsäuren getrennt.</p>
 <div class="omegaPair">
 <section class="chart mineralLab">
 <h2>ALA aus Pflanzen</h2>
 ${pick('Eine Portion pro Tag','omegaPlant',plants.map(([,title,g])=>g+' g '+title),0)}
 ${exampleEnergy('omegaEnergy')}
 <div class="mineralOut" id="plantOutput" aria-live="polite" aria-atomic="true">${plantReading(0,2000)}</div>
 </section>
 <section class="chart mineralLab">
 <h2>EPA und DHA aus Fisch</h2>
 ${pick('125 g aus dem Ofen, ohne zusätzliches Fett','omegaFish',fish.map(f=>f[1]),0)}
 ${choices('Portionen pro Woche','omegaTimes',[[1,'Eine'],[2,'Zwei']],1)}
 <div class="mineralOut" id="fishOutput" aria-live="polite" aria-atomic="true">${fishReading(0,1)}</div>
 </section>
 </div>
 <p class="small">Die Balken zeigen jeweils den Beitrag des gewählten Lebensmittels. ALA ist in Gramm (g) angegeben, EPA und DHA in Milligramm (mg). Die Marker zeigen die Referenzwerte von DGE/ÖGE und EFSA für gesunde Erwachsene. Dein Protokoll bleibt unverändert.</p>
 <h2>Wie passt das in deinen Alltag?</h2>
 <p>Die DGE empfiehlt ein- bis zweimal pro Woche Fisch. Probiere oben den Wechsel von Kabeljau zu Hering. Bei gleicher Portionsgröße liefert der fettreiche Hering deutlich mehr EPA und DHA. Die 250 mg pro Tag beziehen sich auf die Summe beider Fettsäuren im längerfristigen Mittel. Ein einzelner Tag unter dem Wert belegt keinen Mangel.</p>
 <p><b>Wenn du keinen Fisch isst,</b> können Mikroalgenöle oder damit angereicherte Lebensmittel EPA und DHA liefern. Manche Öle enthalten vor allem DHA. Prüfe beide Angaben pro Portion.</p>
 ${kpRefs('omegaFish','omegaAlgae')}
 <h2>Was bedeutet „1.000 mg Fischöl“ auf der Packung?</h2>
 <p>Diese Angabe bezeichnet die gesamte Ölmenge. Stehen auf dem Etikett zum Beispiel 180 mg EPA und 120 mg DHA pro Kapsel, ergibt das <b>300 mg EPA und DHA zusammen</b>. Das Beispiel erklärt die Packungsangabe. Ob eine Ergänzung für dich sinnvoll ist, lässt sich daraus allein nicht ableiten.</p>
 ${kpRefs('omegaLabel')}
 <h2>Schützen Omega-3-Kapseln das Herz?</h2>
 <p><b>Zur allgemeinen Vorbeugung</b> zeigte die große VITAL-Studie bei Erwachsenen ab dem mittleren Alter keinen eindeutigen Vorteil von Fischöl für Herzinfarkt, Schlaganfall und Herz-Kreislauf-Tod zusammen. ${link(knowledgeSources[121].url,'Studie von Manson und Team')}</p>
 <p><b>Bei hohem Herz-Kreislauf-Risiko</b> untersuchten Forschende ein verschreibungspflichtiges EPA-Präparat (Icosapent-Ethyl). Die Teilnehmenden hatten trotz eines cholesterinsenkenden Medikaments (Statin) erhöhte Triglyceride im Blut. Mit dem Präparat erlitten weniger Menschen ein Herz-Kreislauf-Ereignis als mit einem Scheinpräparat. Eine andere Studie mit einer hoch dosierten Kombination aus EPA und DHA zeigte keinen solchen Vorteil. Die Ergebnisse lassen sich nicht pauschal auf frei verkäufliche Fischölkapseln übertragen.</p>
 <p class="hint"><b>Bei Herzkrankheiten oder entsprechenden Risikofaktoren</b> besprich Omega-3-Präparate vor der Einnahme ärztlich. Besonders bei hohen Dosen trat in Studien häufiger Vorhofflimmern auf, eine Herzrhythmusstörung. Laut BfR werden solche Mengen durch üblichen Fischverzehr nicht erreicht. Ändere verordnete Medikamente nur nach Rücksprache.</p>
 <div class="detailLinks small">${cite('omegaBhatt')}${cite('omegaNicholls')}${cite('omegaDrug')}${link(knowledgeSources[35].url,'Studienübersicht zu Vorhofflimmern')}${link(knowledgeSources[33].url,'BfR · Sicherheit')}</div>
 <details class="fold"><summary>Referenzwerte und Lebensmittel im Detail</summary>
 <p>Die DGE und ÖGE nennen 0,5 % der Energie für ALA und 250 mg pro Tag für EPA und DHA zusammen. Die EFSA nennt dieselben Mengen als angemessene Zufuhr. Für die Umrechnung von ALA nutze ich rund 9 Kilokalorien (kcal) je Gramm Fett.</p>
 <p>Die Mengen stammen aus dem ${jump('materia','Bundeslebensmittelschlüssel (BLS) 4.0 über Materia')}. Die Portionsgrößen sind Beispiele. Sorte, Herkunft und Zubereitung beeinflussen die Werte. Ich runde erst für die Anzeige.</p>
 <p class="small">${[...plants,...fish].map(([code,title])=>title+' · '+code).join(' / ')}</p>
 <div class="detailLinks small">${link(materiaIndex.urls.D_sat,'DGE/ÖGE · Fettsäuren')}${cite('efAcids')}${link(src.energy[1],'Energie je Gramm')}${cite('blsdoc')}</div></details>
 <div class="detailLinks">${jump('analyse-60','EPA und DHA in deiner Analyse')}${knowledgeLink('ala','Wissen zu ALA')}${knowledgeLink('epa','Wissen zu EPA und DHA')}${jump('vergleich-ala','ALA international')}${jump('vergleich-epa','EPA und DHA international')}${jump(...qualityExamples[6])}</div>
 </article>`
}


const priority=[4,7,28,31,36]
const titles={4:'Protein',7:'Ballaststoffe',28:'Kochsalz',31:'Vitamin D',36:'Eisen',0:'Protein individuell planen'}
const findings={
 b12:['DGE/ÖGE · Vitamin B12, Erwachsene','Wie viel Vitamin B12 nahmen Erwachsene auf, die in Studien gut versorgt waren? Daraus leiten DGE und ÖGE den Schätzwert ab.','Die Daten erlauben keine genaue Berechnung des individuellen Bedarfs. Die Tabelle nennt keinen eigenen Evidenzgrad.','Schätzwert für die angemessene Zufuhr gesunder Erwachsener. Es gibt keinen gesonderten klinischen Empfehlungsgrad.','4 µg pro Tag sind eine Orientierung für die längerfristige Ernährung. Bei veganer Kost empfiehlt die DGE ein dauerhaft und zuverlässig eingenommenes B12-Präparat.'],
 efB12:['EFSA · Cobalamin, 2015','Die EFSA wertete Beobachtungs- und Interventionsstudien aus und berücksichtigte die übliche Zufuhr in Europa.','Die Daten reichen für einen belastbaren mittleren Bedarf und seine Streuung nicht aus. Ein gesonderter Evidenzgrad ist für die Zahl nicht angegeben.','Angemessene Zufuhr (AI) für Erwachsene ohne klinischen Empfehlungsgrad.','DGE/ÖGE und EFSA nennen denselben Wert. Wie viel eine einzelne Person aufnimmt und verwertet, kann abweichen.'],
 usb12:['Institute of Medicine (IOM) · Vitamin B12, 1998, Kapitel 9','Das IOM schätzte einen mittleren Bedarf von 2 µg täglich. Für die Streuung nahm es 10 % an und setzte die empfohlene Zufuhr zwei Standardabweichungen höher an.','Die angenommene Streuung ist eine Modellannahme. Die Quelle vergibt dafür keinen eigenen Evidenzgrad.','Empfohlene Zufuhr (RDA) für fast alle gesunden Erwachsenen ohne gesonderten klinischen Empfehlungsgrad.','Die 2,4 µg und der europäische Schätzwert beruhen auf unterschiedlichen Verfahren. Sie bilden kein Zielintervall.'],
 protein:['DGE/ÖGE · Tabelle Erwachsene, Fußnote d ab 65 Jahren','Die Ableitung für jüngere Erwachsene stützt sich unter anderem auf Stickstoffbilanzen. Im höheren Alter spielen auch Funktion und Muskelerhalt eine Rolle.','Die Tabelle nennt keinen formalen Evidenzgrad. Ab 65 Jahren reicht die Grundlage nur für einen Schätzwert.','Empfohlene Zufuhr unter 65 Jahren, danach Schätzwert. In dieser Tabelle ist kein separater Empfehlungsgrad angegeben.','Das Alter grenzt Gruppen ab. Der tatsächliche Bedarf springt nicht am Geburtstag. Ein Trainingsziel braucht eine eigene Einordnung.'],
 efsa:['EFSA · Protein, 2012','Stickstoffbilanzen bei Erwachsenen bilden eine Grundlage für die Ableitung des Bevölkerungswertes.','Kein gesonderter Evidenzgrad in der verlinkten Zusammenfassung. Die EFSA bezieht gesunde ältere Erwachsene ausdrücklich in den PRI ein.','PRI bezeichnet eine Referenzzufuhr für die Bevölkerung. Die EFSA nennt hier keinen klinischen Empfehlungsgrad.','Bei einem Vergleich im höheren Alter lohnt sich der Blick auf das Ziel der Ableitung. Der PRI ist keine Obergrenze.'],
 senior:['ESPEN · Geriatrie 2022, Empfehlung 2','Studien zu fettfreier Körpermasse, körperlicher Funktion und Gesundheit im Alter fließen in die Leitlinie ein.','Die passende Menge hängt von Ernährungszustand, körperlicher Aktivität, Erkrankungen und Verträglichkeit ab. Die Zustimmung der Fachgruppe beschreibt den Konsens.','Empfehlungsgrad B, starker Konsens mit 100 % Zustimmung.','Die Leitlinie beschreibt ältere Menschen üblicherweise ab 65 Jahren. Im Lehrbeispiel bezeichnet der ESPEN-Marker eine individuell anzupassende Mindestmenge. Bei Nierenkrankheit braucht es eine gesonderte Beurteilung.'],
 fiber:['DGE · FAQ Ballaststoffe, Richtwert','Die DGE berücksichtigt unter anderem Beobachtungsstudien zu langfristigen Erkrankungsrisiken und Daten zur Darmfunktion.','Die einzelne Zahl trägt in der FAQ keinen eigenen Evidenzgrad. Die untersuchten Endpunkte sind verschieden.','Richtwert für Erwachsene. Kein individueller Schwellenwert für einen Mangel.','Die übliche Ernährung über mehrere Tage ist für diese Frage aussagekräftiger als eine einzelne Mahlzeit.'],
 efFiber:['EFSA · Kohlenhydrate und Ballaststoffe, 2010','Untersuchungen zum Zusammenhang zwischen Ballaststoffzufuhr und normaler Darmfunktion bei Erwachsenen.','Kein gesonderter Empfehlungsgrad für diesen AI in der Zusammenfassung. Die Wirkung kann je nach Faserart variieren.','AI bezeichnet eine als angemessen angesehene Zufuhr. Der Wert hat einen anderen Bezugsrahmen als ein Mindestziel.','Hier wird die Darmfunktion betrachtet. Ein niedrigerer Wert widerlegt die breiter angelegte DGE-Empfehlung nicht.'],
 easd:['DNSG/EASD · 2023, Abschnitt „Carbohydrates“','Die Leitlinie wertet kontrollierte Studien und Kohorten zu Ballaststoffen, Stoffwechsel und Langzeitergebnissen bei Diabetes aus.','Die Arbeitsgruppe bewertet die Evidenz für die Ballaststoffempfehlung als moderat.','Mindestmenge. Im zitierten Abschnitt ist die Evidenz ausgewiesen, eine eigene numerische Stärke der Empfehlung ist nicht angegeben.','Der Tageswert und die ebenfalls genannte Dichte von 4 g je 1.000 kJ sind nicht für jede Energiezufuhr äquivalent. Hier zeige ich den Tageswert.'],
 ddg:['DDG · Ernährung bei Typ-2-Diabetes 2026, PDF-S. 8','Kohorten und Interventionsstudien untersuchen unter anderem Blutzucker, Blutfette und längerfristige Gesundheitsfolgen.','Die DDG sieht geringe Evidenz für die genaue Menge. Die Wirkung ballaststoffreicher Lebensmittel ist davon zu unterscheiden.','Die DDG empfiehlt täglich verschiedene natürliche Quellen. Die Mengenangabe dient der Beratung. Ein eigener Empfehlungsgrad fehlt.','Im Kommentar sind 20 g plus 15 g ein Beispiel für eine Steigerung auf 35 g. Für die Marker verwende ich den Beratungskasten. Der Langzeitnutzen von Präparaten mit löslichen Fasern ist offen.'],
 ada:['ADA · 2027, Kapitel 5','Die Standards bewerten die Auswahl ballaststoffreicher Kohlenhydratquellen und die Begrenzung der Natriumzufuhr getrennt.','Beide Aussagen sind im ADA-System mit B ausgewiesen. Eine Gleichsetzung mit anderen Systemen wäre irreführend.','5.23 nennt eine Mindestdichte für Ballaststoffe. 5.19 nennt eine Natriumbegrenzung unter dem Vorbehalt der klinischen Eignung.','Eine höhere Energiezufuhr verschiebt den Ballaststoffvergleich. Bei Natrium muss die Umrechnung auf Salz sichtbar bleiben.'],
 salt:['DGE · FAQ Speisesalz','Die Bewertung berücksichtigt unter anderem den Einfluss der Natriumzufuhr auf den Blutdruck und das Herz-Kreislauf-Risiko.','Für die konkrete Orientierungsmenge nennt die FAQ keinen eigenen Evidenzgrad.','Orientierung zur Begrenzung. Es handelt sich weder um einen Bedarf noch um eine toxikologische Grenze.','Salz aus Brot, Käse und verarbeiteten Lebensmitteln zählt mit. Fehlende Angaben zum Nachsalzen können die Bilanz verschieben.'],
 whosalt:['WHO · Sodium reduction, Erwachsene','Grundlage sind Bewertungen zur Natriumreduktion und zum Blutdruck sowie zu Herz-Kreislauf-Erkrankungen.','Die WHO bewertet die Belege zum Blutdruck als hochwertig. Für Herz-Kreislauf-Erkrankungen und Sterblichkeit waren sie weniger sicher.','Starke Empfehlung für Erwachsene. Weniger als 2 g Natrium pro Tag entsprechen weniger als 5 g Salz. Bei ärztlich verordneter Kost oder Störungen des Wasser- und Salzhaushalts gelten individuelle Vorgaben.','Das WHO-Ziel ist strenger als die deutsche Orientierung. Zwei obere Grenzwerte ergeben keinen empfohlenen Korridor.'],
 vd:['DGE/ÖGE · Vitamin D, Tabelle und Fußnoten','Die Ableitung verknüpft Vitamin-D-Zufuhr und Versorgung bei angenommener fehlender körpereigener Synthese.','Schätzwert ohne zusätzlichen Evidenzgrad in der Tabelle. Die körpereigene Produktion ist variabel.','Der Schätzwert gilt nur bei fehlender Eigenbildung. Er ist keine Empfehlung für die Dosierung eines Präparats.','Aus der erfassten Nahrung allein lässt sich kein Vitamin-D-Mangel ableiten. Die App schätzt keine Hautsynthese.'],
 efVitD:['EFSA · Angemessene Zufuhr, 2016','Die EFSA führte die Ergebnisse mehrerer Studien in einer Metaregression zusammen und nahm eine minimale Eigenbildung an.','Die Daten reichten für die Ableitung eines Durchschnittsbedarfs und einer daraus berechneten empfohlenen Zufuhr (PRI) nicht aus.','Angemessene Zufuhr (AI) für eine Bevölkerungsgruppe ohne klinischen Empfehlungsgrad.','Dieser Wert und der Schätzwert der DGE/ÖGE beruhen auf unterschiedlichen Ableitungen. Der Abstand beschreibt keinen Zielbereich.'],
 efUL:['EFSA · Neubewertung Vitamin D, 2023','Die EFSA stützt sich auf kontrollierte Studien zu den Auswirkungen hoher Vitamin-D-Mengen auf den Calciumhaushalt.','Die Ableitung berücksichtigt Unsicherheit. Eine Obergrenze hat keinen therapeutischen Empfehlungsgrad.','Obergrenze für die langfristige orale Gesamtzufuhr bei Erwachsenen. Lebensmittel und Supplemente zählen zusammen.','Für die persönliche Analyse zählen eingetragene Lebensmittel sowie eindeutig zusätzliche Mengen an Vitamin D₂ oder D₃. Fehlende Angaben lassen die Gesamtzufuhr offen. Für Calcidiol-Monohydrat gilt ein eigener Umrechnungsfaktor.'],
 efFe:['EFSA · Eisen, 2015','Die EFSA modelliert Grundverluste, menstruelle Verluste und die Aufnahme aus der Nahrung.','Die Menstruationsverluste sind sehr ungleich verteilt. Die EFSA schätzt, dass 16 mg den Bedarf von 95 % der prämenopausalen Frauen decken.','Referenzzufuhr für eine Bevölkerungsgruppe (PRI). Ein eigener Empfehlungsgrad fehlt.','Für die Zeit vor der Menopause ohne Blutung setze ich keinen Ersatzmarker.'],
 iomFe:['Institute of Medicine · Iron, 2001','Das Modell kombiniert Verluste mit einer angenommenen Verfügbarkeit des Eisens von 18 %.','Die Höhe der Blutverluste und der aufgenommene Anteil können individuell abweichen. Ein formaler Evidenzgrad fehlt.','Die RDA ist eine empfohlene Zufuhr für eine Gruppe. Der Bericht weist keinen Empfehlungsgrad aus.','Die Zusammenfassung nennt für die Postmenopause 8 mg. Die Ableitung für menstruierende Frauen ohne orale Kontrazeptiva ergibt 18 mg.'],
 efSalt:['EFSA · Natrium, 2019','Die EFSA berücksichtigt Natriumbilanz und Herz-Kreislauf-Risiko.','Für eine genaue Bedarfsableitung reichten die Daten nicht aus.','Sichere und angemessene Zufuhr. Kein eigener Empfehlungsgrad.','Die 5 g sind ein Rechenäquivalent. Die WHO formuliert eine eigenständige Begrenzung.'],
 fe:['DGE/ÖGE · Eisen, Tabelle und Fußnoten d und e','Die Ableitung berücksichtigt typische Eisenverluste, zum Beispiel über die Menstruation, und Annahmen zur Aufnahme aus der Nahrung.','Die Referenztabelle nennt keinen separaten Evidenzgrad. Individuelle Verluste und Bioverfügbarkeit können erheblich variieren.','Empfohlene Zufuhr je Referenzgruppe. Die Tabelle weist keinen gesonderten Empfehlungsgrad aus.','Gleiche Mengen im Essen bedeuten nicht die gleiche aufgenommene Menge. Ein Protokoll lässt keine Aussage über die Eisenspeicher zu.']
}
const tableGrade='Die angegebene Fundstelle nennt für diese Menge keinen eigenen Empfehlungsgrad.'
const safetyGrade='Sicherheitsbewertung der EFSA. Die Menge ist kein Zufuhrziel und hat keinen eigenen Empfehlungsgrad.'
const phaseTable=o=>o.k?.startsWith('phase_')&&Object.hasOwn(phaseSources,o.k.slice(6))
// Keine Übertragung von Empfehlungsgraden zwischen verschiedenen Systemen.
function evidenceGrade(o){
 if(o.phase){
  if(!phaseTable(o))return 'Der Originalgrad für diese Lebensphase ist hier noch nicht bewertet.'
  return o.k==='phase_Ecaffeine'?safetyGrade:tableGrade
 }
 if(o.t==='adjusted')return 'Atlas-Modell · kein eigener Leitliniengrad für diese Kombination.'
 const original={efUL:safetyGrade,whosalt:'WHO · starke Empfehlung für Erwachsene, Leitlinie von 2012.',senior:'ESPEN · Empfehlung 2, Grad B mit starkem Konsens.',ada:'ADA · Evidenzgrad B im eigenen Bewertungssystem.',easd:'DNSG/EASD · moderate Evidenz. Kein separater Empfehlungsgrad ausgewiesen.',ddg:'DDG 2026 · kein eigener Empfehlungsgrad für diese Beratungsmenge.'}
 if(Object.hasOwn(original,o.k))return original[o.k]
 if(o.k==='sport')return 'Positionspapier der DGE. Für diesen Bereich nennt es keinen eigenen Empfehlungsgrad.'
 if(o.k==='energy')return 'Rechenverfahren der DGE zur Schätzung des Verbrauchs. Es gibt dafür keinen Empfehlungsgrad.'
 if(o.k?.startsWith('atlas_')&&Object.hasOwn(src,o.k)||[
  'protein','efsa','fol','efFol','iod','efIod','b2','efB2','b2Iom','fiber','efFiber','b12','efB12','fe','salt','vd',
  'efEnergy','dgeCarb','carb','dgeFat','fat','usb12','efVitD','vitc','efC','efSalt','ca','efCa','pot','efK',
  'mg','efMg','sodium','efNa','efFe','iomFe','zinc','efZn'
 ].includes(o.k))return tableGrade
 return 'Der Originalgrad wurde für diese Angabe im Atlas noch nicht bewertet.'
}
function evidence(o,i){
 if(o.phase)return ''
 if(o.t==='adjusted')return ''
 let f=findings[o.k]
 if(!f)return o.basis?"":cite(o.k)
 const parts=f.slice(1)
 if(o.k==='ada'){
  parts[1]='Evidenzgrad B im Bewertungssystem der ADA. Dieser ist nicht direkt mit einer GRADE-Stufe vergleichbar.'
  parts[2]=i===7?'Abschnitt 5.23 empfiehlt eine Mindestdichte von 14 g je 1.000 kcal. Kein zusätzlicher Grad der Empfehlungsstärke in der Tabelle.':'Abschnitt 5.19 empfiehlt eine Begrenzung auf unter 2.300 mg Natrium pro Tag, sofern klinisch geeignet.'
 }
 return `<div class="evidence"><small>${f[0]}</small><dl>${['Datengrundlage','Sicherheit der Evidenz','Stärke der Empfehlung','Meine Einordnung'].map((h,j)=>`<dt>${h}</dt><dd>${parts[j]}</dd>`).join('')}</dl>${o.basis?"":cite(o.k)}${o.k==='whosalt'?cite('whoSodiumGuide'):''}</div>`
}
const clash=()=>p.kidney&&p.sarc
function proteinWarning(){
 return `<div class="clinical"><strong>Protein individuell planen</strong><p>Bei Nierenkrankheit und Muskelabbau hängt dein Eiweißbedarf unter anderem davon ab, wie gut deine Nieren arbeiten, ob du eine Dialyse brauchst und ob du ausreichend essen kannst. Bitte plane die Proteinmenge mit deiner Ärztin oder deinem Arzt.</p></div>`
}
function clinical(){
 return `${proteinWarning()}
 <h3 class="top">Was sagen die Leitlinien?</h3>
 <section class="rulecard"><strong>Nierenfunktion berücksichtigen</strong><p>KDIGO 2024 beschreibt für Erwachsene mit chronischer Nierenkrankheit in den Stadien G3–G5 ohne Dialyse eine Orientierung von 0,8 g/kg am Tag. Empfehlung 3.3.1.1 trägt den Grad 2C. Praxispunkt 3.3.1.5 nennt für ältere Menschen mit Gebrechlichkeit oder Sarkopenie ausdrücklich die Möglichkeit höherer Protein- und Energieziele.</p>${cite('ckd')}</section>
 <section class="rulecard"><strong>Muskelfunktion erhalten</strong><p>ESPEN 2022 nennt für ältere Menschen allgemein mindestens 1 g/kg am Tag und fordert die individuelle Anpassung an Erkrankung, Ernährungszustand, Aktivität und Verträglichkeit. Empfehlung R2 hat Grad B und starken Konsens.</p>${cite('senior')}</section>
 <div class="info"><strong>Was bleibt zu klären?</strong><p>Die 0,8 g/kg sind keine feste Obergrenze. ${p.age<65?`Die Empfehlung der ESPEN für ältere Menschen lässt sich auf dein Alter nicht direkt übertragen.`:`Bei Muskelabbau kann der Erhalt von Kraft und Selbstständigkeit besonders wichtig sein.`} Welche Ziele Vorrang haben, klärst du mit deinem Behandlungsteam.</p></div>`
}
function isRelevant(i,o,main,states){
 if(!main||o===main)return 'Hauptquelle für diese Fragestellung.'
 if(o.t==='ul')return 'Sicherheitsgrenze für die langfristige Zufuhr. Sie bleibt unabhängig vom gewählten Vergleich sichtbar.'
 if(o.k==='efVitD')return 'Bei Vitamin D lassen sich zwei Annahmen zur körpereigenen Bildung vergleichen.'
 if(i===7&&o.k==='ddg')return 'Die DDG gibt eine Orientierung für die Beratung. Dieser Marker bewertet die Zufuhr nicht als ausreichend oder unzureichend.'
 if(i===7&&o.a==='A')return 'Die ADA bezieht die Empfehlung auf die Energie der Mahlzeiten. Bei einer Änderung verschiebt sich der Marker.'
 if(i===4&&o.k==='sport')return 'Der Sportbereich gilt bei mehr als fünf Stunden Training pro Woche.'
 if(i===4&&main.k==='sport')return 'Diese allgemeine Referenz dient dem Vergleich mit dem Sportbereich.'
 if(i===4&&main.t==='est')return 'Die DGE wechselt ab 65 Jahren zum Schätzwert. Die EFSA verwendet weiterhin ihren Referenzwert für Erwachsene.'
 if(i===28&&o.a==='W')return 'Die WHO empfiehlt eine strengere Begrenzung als die DGE. Beide beziehen sich auf die tägliche Gesamtmenge.'
 if(i===8&&o.a==='N')return 'Die US-RDA und der deutsche Schätzwert beruhen auf unterschiedlichen Ableitungen.'
 if(i===4&&!incompleteLog()&&states.some(s=>!s.gaps[i].size&&s.t[i]>Math.min(main.x,o.x)+.05&&s.t[i]<Math.max(main.x,o.x)-.05))return 'Die Zufuhr liegt zwischen beiden Planungswerten. Daraus folgt keine Mangeldiagnose.'
 return ''
}
function visibleReference(o,j,expanded){
 return !j||o.t==='ul'||(!hiddenSources.has(o.a)&&(expanded||['E','G','A','B'].includes(o.a)))
}
function compareSet(i,s,b){
 const pickFor=u=>goalSources(i,completeEnergy(u))
 const now=pickFor(s),was=pickFor(b)
 let reasons={}
 const test=rs=>rs.forEach((o,j)=>{if(j)reasons[o.k]=isRelevant(i,o,rs[0],[s,b])||reasons[o.k]||''})
 test(was);test(now)
 const keep=(o,j)=>showGoalSource(i,o,j)
 return {now:now.filter(keep),was:was.filter(keep),reasons}
}
const currentTotals=()=>sim?previewTotals():sum()
function currentRefs(){
 const t=completeEnergy(currentTotals())
 return phaseIds(p).flatMap(i=>refs(i,t).map(o=>({...o,i})))
}
function sourceDock(){
 if(p.lowIntake)return ''
 const activeSources=[...new Set(currentRefs().map(o=>o.a))]
 return `<div class="floating" aria-label="Quellen und Datenqualität"><button data-method="all" aria-label="Quellen und Leseschlüssel">Quellen</button>${activeSources.map(a=>`<button data-method="${a}" class="${hiddenSources.has(a)?'dim':''}" aria-label="${agencies[a][0]} · Einordnung">${badge(a)}</button>`).join('')}${clash()?'<button data-clinical="1">KDIGO · ESPEN</button>':''}</div>`
}
function reviewStatus(o){
 if(o.t==='adjusted')return 'Modellannahmen und Grenzen separat erläutert.'
 if(o.phase||!Object.hasOwn(findings,o.k))return 'Vertiefte Einordnung noch nicht bewertet.'
 return 'Einordnung und Grenzen siehe unten. Ich vergebe keinen eigenen Empfehlungsgrad.'
}
function sourceBlock(i,o,reason,shown){
 return `<section class="rulecard"><h3>${badge(o.a,o.agency)} · ${fmtRef(o,i)}</h3>${smallBasis(i,o)}<small>${kind[o.t]} · ${o.t==='ul'?'gesonderter Sicherheitshinweis':shown?(o.t!=='context'?'im Diagramm':'zum Vergleich'):'im Detailvergleich'}</small>${sourceLink(i,o)}<p>${o.note||'Allgemeiner Vergleich für die gewählte Referenzgruppe.'}</p><p class="small"><b>Originalgrad</b> · ${evidenceGrade(o)}<br><b>Prüfstand im Atlas</b> · ${reviewStatus(o)}</p>${reason?`<p class="hint">${reason}</p>`:''}${evidence(o,i)}${i===8&&!o.phase?b12SourceNotes(o.k):''}${o.k==='ddg'?ddgLink():''}${src[o.k]?sourceReportButton(src[o.k][1],src[o.k][0]):''}</section>`
}
function openEvidence(i,selected){
 if(conflictFor(i))return showDialog(conflictEvidence(i))
 const s=currentTotals(),b=sum(),selection=compareSet(i,s,b),rs=refs(i,completeEnergy(s))
 const notice=i===4&&proteinWeight(p)?'Atlas-Modell · korrigiertes Gewicht für Protein':why(i)||scope(i)
 const extra=p.stage?jump('faq-schwangerschaft','Zur Einordnung von Gesamtzufuhr und Präparaten'):i===4&&proteinWeight(p)?modelExplanation(p):i===31&&selected==='efUL'&&rs.some(o=>o.t==='ul')?'<h3>Abstand zur Obergrenze für D₂/D₃</h3>'+limitDistance(i,rs.find(o=>o.t==='ul').x,s)+vitDLink():i===37?`<div class="detailLinks">${iodineLink()}${jump(...iodinePregnancyRoute)}${cite('iodEF')}${cite('iodFAQ')}</div>`:i===54?`<div class="detailLinks">${seleniumLink()}${cite('seEF')}${cite('seNIH')}</div>`:i===39?`<div class="detailLinks">${zincLink()}${cite('znFAQ')}</div>`:i===9?'<p>'+cite('b2Pri')+' · '+jump('beispiel-b2','Wochenplan ausprobieren')+'</p>':i===29?`<div class="detailLinks">${cite('folPri')}${jump('beispiel-folat','Folat und Folsäure vergleichen')}${jump(...folPregnancyRoute)}</div>`:i===31?vitDLink():i===36&&!unavailable()?ironReading():i===4&&authorApplies()?proteinVoice():''
 const blocks=rs.slice().sort((a,b)=>Number(b.k===selected)-Number(a.k===selected)).map(o=>sourceBlock(i,o,selection.reasons[o.k],selection.now.some(r=>r.k===o.k)))
 const content=clash()&&i===4?clinical():blocks.length?blocks.join(''):`<p>Es ist kein passender Zahlenwert ausgewählt.</p>${i===36?evidence({k:'fe'},i):p.diabetes&&i===4?cite('easd'):''}`
 showDialog(`<span class="overline">Quellen und Einordnung</span><h2>${name(i)}</h2>${notice?`<p>${notice}</p>`:''}${sim?'<p class="small">Angezeigt wird die Simulation.</p>':''}${selected&&rs[0]?.t!=='adjusted'?content+extra:extra+content}`)
}
function explain(a){
 if(a==='simple'){
  showDialog(`<h2>So liest du die Balken</h2>
  <p><strong>Der Balken</strong> zeigt die Menge aus deinem Protokoll. Die Zahl am rechten Ende der Skala zeigt, wie viel ein voller Balken bedeutet. Jede Zeile hat eine eigene Skala.</p>
  <p><strong>Die Linien</strong> zeigen Empfehlungen oder Schätzungen. Ein farbiges Feld steht für einen Bereich. Tippe auf die Zahl unter „Orientierung“, um die Quelle zu sehen. Wenn sich der Vergleich je nach Empfehlung ändert, siehst du zusätzliche Werte.</p>
  <p>Grün heißt, dass du den ersten Vergleichswert erreicht hast. Blau zeigt die erfasste Menge ohne diese Bewertung. Orange weist auf eine überschrittene Grenze hin. Ein kürzerer Balken allein belegt keinen Mangel.</p>
  <p><strong>Schraffiert</strong> heißt, dass Angaben fehlen. ≈ bedeutet ungefähr. ${thumb} kennzeichnet meine persönliche Einschätzung.</p>
  <p>Die Fachansicht zeigt dir zusätzlich die Quellen und erklärt, wie ich die Werte berechne.</p>`)
  return
 }
 const all=currentRefs(),keys=[...new Set(all.map(o=>o.a))]
 const group=agencies[a]
 const text=group?`<h3>${group[3]}</h3><p>${group[4]}</p><p>${cite(group[5])}</p>${a==='N'?'<p>'+iomGuide()+'</p>':''}${group[5]==='ddg'?ddgLink():''}
 ${all.some(o=>o.a===a&&refs(o.i)[0]?.a!==a&&o.t!=='ul')?`<label class="check"><input type="checkbox" id="visibleSource" value="${a}" ${hiddenSources.has(a)?'':'checked'}>Diese Quelle im automatischen Vergleich zulassen</label><p class="small">Hauptquellen und Sicherheitsgrenzen bleiben immer sichtbar.</p>`:''}
 ${all.filter(o=>o.a===a).map(o=>`<button class="jumpRule" data-evidence="${o.i}" data-ref="${o.k}"><span>${name(o.i)}<small>${kind[o.t]}</small>${smallBasis(o.i,o)}</span><b>${fmtRef(o,o.i)} ›</b></button>`).join('')}`:
 `<h3>Wie lese ich die Marker?</h3><p>Unter dem Balken stehen die Quellen mit ihren Werten. Gleiche Werte teilen sich eine Linie. Die Farbe hilft bei der Zuordnung. Der Balken entspricht der erfassten Zufuhr.</p><div class="rulecard"><b>│ Einzelwert · ┆ Schätzung</b><p>Beide sind Orientierungspunkte. Die gestrichelte Linie kann auch eine Modellschätzung wie den Energieverbrauch zeigen. Die gepunktete Linie steht für einen Beratungswert ohne Bewertung der Zielerreichung.</p></div><div class="rulecard"><b>≥ Mindestens · ≤ Bis zu · &lt; Unter</b><p>Ein Querstrich zeigt in die empfohlene Richtung. Ein farbiges Band steht für einen ausdrücklich angegebenen Bereich.</p></div><div class="rulecard"><b>Tolerierbare Obergrenze</b><p>Bei Vitamin D steht die langfristige Sicherheitsgrenze separat. Sie berücksichtigt auch Präparate. Der Abstand zur Empfehlung ist kein Idealbereich.</p></div><h3>Wie sicher ist das Ergebnis?</h3><p>Die Sicherheit einer Aussage hängt von der Datenlage und der untersuchten Gruppe ab. Der Abstand zwischen zwei Markern ist kein Konfidenzintervall.</p><p>Schraffur zeigt eine unvollständige Lebensmittelsumme. Sorten, Portionsgrößen und Zubereitung beeinflussen auch vollständige Werte.</p>${cite('method')}`
 showDialog(`<h2>Quellen & Datenqualität</h2><p class="small">${sim?'Simulation · ':''}${allSources?'Alle passenden Quellen':'DGE/ÖGE und EFSA, soweit anwendbar'}</p><div class="sourcebuttons"><button class="pill" data-method="all">Leseschlüssel</button>${keys.map(x=>`<button class="pill ${x===a?'chosen':''}" data-method="${x}">${badge(x)}</button>`).join('')}</div>${text}`)
}


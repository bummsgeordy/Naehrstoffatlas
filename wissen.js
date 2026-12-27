// Öffentliche Artikel-IDs. Kein Profilbezug, auch nicht im Link oder im Rechenbeispiel.
const knowledgeRoute=id=>Object.hasOwn(knowledgeTopics,id)||['praeparate','aminosaeuren'].includes(id)
const knowledgeId=id=>id==='sodiumPrevent'?'sodium':id
const knowledgeLink=(id,label,style='')=>jump('wissen'+(id?'-'+knowledgeId(id):''),label,style)
const knowledgeFAQ=`<p>Für viele Nährstoffe gibt es keinen einzelnen Laborwert, der die Versorgung zuverlässig abbildet. Bei Eisen, Vitamin B12 und Vitamin D können gezielte Untersuchungen jedoch hilfreiche Hinweise geben.</p>
 <p><strong>Vitamin B12:</strong> <strong>Holo-Transcobalamin</strong> (Holo-TC) ist die Transportform von Vitamin B12, die den Zellen zur Verfügung steht. Die <strong>Methylmalonsäure</strong> (MMA) kann ergänzend zeigen, ob genügend Vitamin B12 für den Stoffwechsel verfügbar ist.</p>
 <p><strong>Eisen:</strong> <strong>Ferritin</strong> gibt Hinweise auf die Eisenspeicher. <strong>Transferrin</strong> transportiert Eisen im Blut. Die <strong>Transferrinsättigung</strong> zeigt, welcher Anteil seiner Bindungsstellen mit Eisen besetzt ist. Der <strong>lösliche Transferrinrezeptor</strong> (sTfR) kann ergänzend Hinweise darauf geben, ob für die Blutbildung genügend Eisen zur Verfügung steht.</p>
 <p>Einzelne Werte können täuschen. So kann Ferritin bei einer Entzündung erhöht sein und die Methylmalonsäure bei eingeschränkter Nierenfunktion.</p>
 <p>Der Nährstoffatlas schätzt deine Zufuhr über Lebensmittel. Er wertet keine Laborbefunde aus und stellt keine Diagnosen. Welche Untersuchungen für dich sinnvoll sind und wie die Ergebnisse einzuordnen sind, besprich bitte mit deiner Ärztin oder deinem Arzt.</p>`
const knowledgeRefs=ids=>`<span class="kRefs">${ids.map(i=>link(knowledgeSources[i].url,knowledgeSources[i].label)).join('')}</span>`
const knowledgeCaution=a=>a.special?`<p class="kCaution"><b>Besonders wichtig</b> · ${a.special}</p>`:''
function knowledgeReading(ids,title='Quellen',answer=null){
 const study=answer?.study&&knowledgeStudies.find(s=>s.id===answer.study)
 const sources=study?[...new Set([...ids,...study.refs])]:ids
 return `<details class="kCites"><summary>${title} (${sources.length})</summary>${answer?.at?`<p>${answer.at}</p>`:''}${study?studyNote(study):''}${knowledgeRefs(sources)}</details>`
}
const knowledgeScope='Orientierung für gesunde, normalgewichtige Erwachsene am Beispiel von 40 Jahren, ohne Rauchen, Schwangerschaft oder Stillzeit. Abweichende Studiengruppen sind angegeben. Die Beispiele sind unabhängig von deinen Eingaben.'
const knowledgeGuide=()=>fold('Wie lese ich die Evidenzstufen?',`<p>Die Stufe beschreibt, wie sicher die jeweilige Aussage ist. Ein gut belegtes Ergebnis kann auch heißen, dass eine Zusatzgabe kaum hilft. Für Nutzen und Schaden können unterschiedliche Stufen gelten.</p>
 <p><b>Hoch</b> steht für eine recht verlässliche Aussage. Bei <b>moderat</b> gibt es Einschränkungen. <b>Gering</b> und <b>sehr gering</b> bedeuten zunehmende Unsicherheit, etwa bei kleinen Studien oder nur indirekten Belegen.</p>
 <p><b>Offen</b> heißt, dass für die konkrete Frage und Gruppe keine verlässliche Antwort vorliegt. Ein belegtes Risiko zählt bereits als bewertet, auch wenn eine genaue Grenze fehlt. <b>Entfällt</b> heißt, dass die Frage hier nicht passt, etwa nach einem Mindestbedarf an freien Zuckern.</p>
 <p>Die Einstufungen stammen aus einer gezielten redaktionellen Literaturübersicht. Der Atlas hat keine eigene systematische Bewertung nach GRADE durchgeführt. Das Zeichen ★ verweist auf eine in der Übersicht zitierte Bewertung aus der jeweiligen Quelle. Sie bezieht sich auf den dort untersuchten Endpunkt.</p>
 ${knowledgeReading([105,106],'Grundlagen der Referenzwerte')}`)
const knowledgeLimits=()=>fold('Was bedeuten Obergrenze, sichere Aufnahme und ADI?',`<p>Die <b>Obergrenze</b> gibt an, bei welcher langfristigen täglichen Aufnahme für die meisten Gesunden kein Schaden erwartet wird. Je nach Stoff zählen alle Quellen oder nur bestimmte Formen. Sie ist kein Einnahmeziel.</p>
 <p>Eine <b>als sicher bewertete Aufnahme</b> nennt die EFSA auch dann, wenn die Daten für eine Obergrenze nicht reichen. Was darüber passiert, ist weniger klar. Der <b>ADI</b> beschreibt eine lebenslang täglich akzeptable Menge, meist bezogen auf das Körpergewicht.</p>
 <p>Eine einzelne Überschreitung belegt keinen Schaden. Ein fehlender Grenzwert bedeutet keine Entwarnung. Hohe Einzeldosen und Arzneimittel brauchen eine eigene Beurteilung.</p>
 <p>Das <b>Bundesinstitut für Risikobewertung (BfR)</b> macht vorsorgliche Vorschläge für die Tagesportion eines einzelnen Nahrungsergänzungsmittels. Diese Werte sind weder gesetzliche Höchstmengen noch persönliche Dosierungen.</p>${knowledgeReading([5,10,11])}`)
function knowledgeAnswers(answers){
 return `<p class="small">Redaktionelle Einschätzung je Frage. „Hoch“ kann auch einen gut belegten fehlenden Zusatznutzen beschreiben. ★ bezeichnet eine in der Übersicht zitierte Originalbewertung.</p>${knowledgeGuide()}
 <ol class="kAnswers">${answers.map((a,i)=>`<li><div class="spread"><h3>${i+1} · ${knowledgeQuestions[i]}</h3><span class="kGrade ${['Offen','Entfällt'].includes(a.grade)?'kNeutral':''}">${a.grade}${a.marked?' ★':''}</span></div><p>${a.text}</p>${knowledgeCaution(a)}${knowledgeReading(a.refs,'Belege',a)}</li>`).join('')}</ol>`
}
// Die Mengen sind feste Beispiele, keine Komponenten des Verzehrsprotokolls.
const supplementExamples={
 b6:{ul:12,options:[['Essen',1.5,true],['B-Komplex',8,true],['Magnesiumpräparat mit B6',4,true]]},
 magnesium:{ul:250,options:[['Natürliches Magnesium im Essen',320,false],['Magnesiumcitrat, als Magnesium',200,true]]}
}
function supplementSum(id,selected){
 const {options,ul}=supplementExamples[id]
 let total=0,counted=0
 options.forEach(([,mg,counts],i)=>{if(selected[i]){total+=mg;if(counts)counted+=mg}})
 return {total,counted,ul}
}
function supplementResult(id,selected){
 const {total,counted,ul}=supplementSum(id,selected)
 const meaning=counted>ul?'über':counted===ul?'genau an':'unter'
 return `<div class="spread"><span>Insgesamt</span><strong>${fmt(total)} mg</strong></div>
 <div class="spread"><span>Für die Obergrenze zählen</span><strong>${fmt(counted)} mg</strong></div>
 <div class="kGauge" aria-hidden="true"><i style="width:${Math.min(100,counted/ul*80)}%"></i></div>
 <p>Die berücksichtigte Menge liegt <b>${meaning} der Obergrenze von ${ul} mg</b>. ${id==='b6'?'Hier zählt Vitamin B6 aus allen Quellen.':'Das natürliche Magnesium im Essen bleibt bei dieser Grenze außen vor.'}</p>`
}
function supplementExample(id){
 const {options}=supplementExamples[id]
 return `<section class="info kTry"><h3>${knowledgeTopics[id].title} · Welche Mengen zählen?</h3>
 <p>Fiktiver Tag · Schalte einzelne Quellen ein oder aus. Alle Angaben betreffen ${knowledgeTopics[id].title}.</p>
 <fieldset><legend>Quellen im Beispiel</legend>${options.map(([title,mg])=>`<label><input type="checkbox" checked data-supplement="${id}"><span>${title} · ${fmt(mg)} mg</span></label>`).join('')}</fieldset>
 <div class="supplementResult" role="status" aria-atomic="true">${supplementResult(id,options.map(()=>true))}</div>
 <div class="small">Die Obergrenze bezieht sich auf die regelmäßige Zufuhr. Dieses Beispiel prüft weder ein Produkt noch deine persönliche Versorgung.</div>${knowledgeReading([5,id==='b6'?12:14])}</section>`
}

function studyNote(t){
 return `<div class="kStudy"><strong>${t.title}</strong><p>${t.design}</p><p>${t.result}</p><p>${t.scope}</p></div>`
}
function knowledgeCases(id){
 const relevant=item=>!id||item.ids.includes(id)
 const warnings=knowledgePrecautions.filter(relevant)
 const studies=knowledgeStudies.filter(t=>relevant(t)&&!(id&&knowledgeTopics[id]?.answers.some(a=>a.study&&a.study===t.id)))
 return (warnings.length?`<h2 class="gap">Worauf bei Kombinationen achten?</h2>${warnings.map(t=>textBlock(t.title,`<p>${t.note}</p>${knowledgeRefs(t.refs)}`)).join('')}`:'')+
 (studies.length?`<h2 class="gap">Was wurde untersucht?</h2><p class="small">Ein beobachteter Zusammenhang oder eine Verdachtsmeldung allein belegt keine Ursache. HR vergleicht die Ereignisraten über die Zeit, KI steht für Konfidenzintervall. Die genannten Mengen beschreiben Studien.</p>
 ${studies.map(t=>t.id==='bproof'?`<details class="kCites"><summary>Fachbeleg · Kombination aus Folsäure und Vitamin B12</summary>${studyNote(t)}${knowledgeRefs(t.refs)}</details>`:textBlock(t.title,`<p>${t.design}</p><p><strong>${t.result}</strong></p><p>${t.scope}</p>${knowledgeRefs(t.refs)}`)).join('')}`:'')
}
function knowledgeSupplementPage(heading=true){
 return `${heading?'<h1>'+faqTopics[4][1]+'</h1>':''}
 <p>Wer mehrere Präparate kombiniert, kann denselben Stoff unbemerkt mehrfach einnehmen. Entscheidend sind Menge, Form und Dauer. Auch Erkrankungen und Arzneimittel spielen eine Rolle.</p>
 <p><b>Omega-3</b> · Bei Fischöl und Algenöl zählen die Mengen der einzelnen Fettsäuren pro Tagesportion. ${jump('omega-3','Etikett, Nutzen und Risiken')}</p>
 <div class="tryPair">${supplementExample('b6')}${supplementExample('magnesium')}</div>
 ${knowledgeLimits()}${knowledgeCases()}`
}
function knowledgeAminoPage(){
 return `${aminoChart()}
 ${bcaaAnswer()}
 <h3>Was gilt für isolierte Aminosäuren?</h3>
 <p>Die vorsorglichen Werte des BfR gelten nur für die zusätzliche isolierte Einnahme bei gesunden Erwachsenen. Was du über gewöhnliche Lebensmittel isst, zählt hier nicht mit. Isoleucin 2,2 g, Leucin 4 g und Valin 2 g ergeben zusammen 8,2 g. Auch jede Einzelmenge zählt. Ein Pulver mit 6 g Leucin läge schon über dem Einzelwert.</p>
 <p>Für Kinder, Jugendliche, Schwangere und Stillende rät das BfR von solchen BCAA-Präparaten ab. Bei eingeschränkter Nierenfunktion oder einer eiweißarmen Diät besprich sie vorher mit deiner Ärztin oder deinem Arzt.</p>
 <p>Tryptophan kann zusammen mit Arzneimitteln, die das Serotoninsystem beeinflussen, unerwünschte Wirkungen verstärken. Kombinationen vorab ärztlich oder in der Apotheke abklären.</p>${knowledgeReading([216,217,211])}
 <div class="shortcuts">${jump('protein-aminosaeuren','↑ Zur Grafik') }${jump('faq-protein','↑ Zur Proteinfrage')}</div>`
}
function knowledgeDetail(id){
 const t=knowledgeTopics[id]
 const product=t.bfr==='–'?'':`<div><b>BfR · Tagesportion eines Produkts</b><p>${t.bfr}</p>${id==='iodine'?`<small>Für Schwangere und Stillende schlägt das BfR höchstens 150 µg Jod pro Tagesportion eines Produkts vor. Das ist keine Einnahmeempfehlung. ${knowledgeRefs([89])}</small>`:''}${id==='folate'?`<small>Der allgemeine Produktvorschlag und die gezielte Vorbeugung bei Kinderwunsch haben unterschiedliche Zwecke. ${cite('folBfr')}</small>`:''}<small>${t.bfr.includes('†')?'† Laut BfR-Tabelle in Überarbeitung. ':''}${t.bfr.includes('Kein Zusatz')?'Dies betrifft den Zusatz zu ernährungsphysiologischen Zwecken. ':t.bfr==='Keine Höchstmenge'?'Das BfR schlägt hier keine Zahl vor. ':''}Vorsorglicher Vorschlag, keine gesetzliche Höchstmenge oder Dosierung.</small></div>`
 const compare=Object.hasOwn(materiaIndex.rows,id)?jump('vergleich-'+id,'Quellen · Internationaler Vergleich'):''
 return `<h1>${t.title}</h1>
 <p class="small">${knowledgeScope}</p>
 ${dailyKnowledge(id)}
 ${id==='protein'?bcaaLink():''}
 ${id==='calcium'?caCalculatorLink()+`<p class="hint">${calciumWarning}</p>`+mineralLink(10):id==='magnesium'?`<p class="hint">${magnesiumWarning}</p>`+mineralLink(11):id==='potassium'?kpLink(30):id==='phosphorus'?kpLink(53):id==='sodium'||id==='sodiumPrevent'?fluidLink(40):id==='water'?fluidLink(59):id==='vitc'?vitaminLink(38):id==='b1'?vitaminLink(46):id==='b6'?vitaminLink(49):id==='b3'?vitaminLink(47):id==='b5'?vitaminLink(48):id==='biotin'?vitaminLink(50):id==='vita'?vitaminLink(41):id==='vite'?vitaminLink(43):id==='vitk'?kcLink(44):id==='choline'?kcLink(51):id==='copper'?traceLink(55):id==='manganese'?traceLink(56):macroTopicLinks(id)||elementTopicLink(id)}
 ${id==='biotin'?biotinNote():''}
 ${id==='iodine'?iodineCaution()+jump(...iodinePregnancyRoute):''}
 ${id==='folate'?`<p>Für die Vorbeugung von Neuralrohrdefekten gibt es eine eigene Empfehlung. ${jump(...folPregnancyRoute)}</p>`:''}
 <section class="kSafety"><h2>Worauf bei höheren Mengen achten?</h2>
 <p>${t.risk}</p>
 ${id==='epa'?omegaLimits():`<div class="kLimits"><div><b>Einordnung pro Tag</b><p>${t.limit}</p></div>${product}</div>`}
 ${knowledgeReading([...new Set([...t.refs,...(product?[11,10]:[])])],'Belege und Bezugsgrößen')}</section>
 ${knowledgeLimits()}
 ${Object.hasOwn(supplementExamples,id)?supplementExample(id):''}
 <div class="links top">${compare}${id==='protein'?jump('protein','Proteinbedarf und Sport')+jump('qualitaet','DIAAS und Verdaulichkeit')+jump('protein-aminosaeuren','Aminosäuren vergleichen'):id==='vitd'?vitDLink():id==='b12'?b12Link():id==='iodine'?iodineLink():id==='zinc'?zincLink():id==='selenium'?seleniumLink():id==='b2'?jump('beispiel-b2','B2 im Wochenplan'):id==='folate'?jump('beispiel-folat','Folat und Folsäure im Wochenplan'):''}</div>
 <h2 class="gap">Fünf Fragen zu ${t.title}</h2>${knowledgeAnswers(t.answers)}
 ${knowledgeCases(id)}
 <div class="links top">${knowledgeLink('praeparate','Präparate und Wechselwirkungen','btn')}${knowledgeLink('','Alle Themen','btn')}</div>`
}
function knowledgePage(id=''){
 const index=!knowledgeRoute(id)
 const body=index?knowledgeIndex():id==='praeparate'?knowledgeSupplementPage():id==='aminosaeuren'?knowledgeAminoPage():knowledgeDetail(id)
 return `<div class="kPage">${body.replace('<h1>','<h2>').replace('</h1>','</h2>')}
 <p class="small top">Stand 23. Dezember 2026 · Besprich eine mögliche Einnahme bei Erkrankungen oder Medikamenten mit deiner Ärztin oder deinem Arzt.</p></div>`
}

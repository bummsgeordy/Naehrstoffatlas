// Öffentliche Artikel-IDs. Kein Profilbezug, auch nicht im Link oder im Rechenbeispiel.
const knowledgeRoute=id=>Object.hasOwn(knowledgeTopics,id)||['praeparate','aminosaeuren'].includes(id)
const knowledgeId=id=>id==='sodiumPrevent'?'sodium':id
const knowledgeLink=(id,label,style='')=>jump('wissen'+(id?'-'+knowledgeId(id):''),label,style)
const knowledgeFAQ=`<p>Für viele Nährstoffe gibt es keinen einzelnen Laborwert, der die Versorgung zuverlässig abbildet. Bei Eisen, Vitamin B12 und Vitamin D können gezielte Untersuchungen jedoch hilfreiche Hinweise geben.</p>
 <p><strong>Vitamin B12</strong> · <strong>Holo-Transcobalamin</strong> (Holo-TC) ist die Transportform von Vitamin B12, die den Zellen zur Verfügung steht. Die <strong>Methylmalonsäure</strong> (MMA) kann ergänzend zeigen, ob genügend Vitamin B12 für den Stoffwechsel verfügbar ist.</p>
 <p><strong>Eisen</strong> · <strong>Ferritin</strong> gibt Hinweise auf die Eisenspeicher. <strong>Transferrin</strong> transportiert Eisen im Blut. Die <strong>Transferrinsättigung</strong> zeigt, welcher Anteil seiner Bindungsstellen mit Eisen besetzt ist. Der <strong>lösliche Transferrinrezeptor</strong> (sTfR) kann ergänzend Hinweise darauf geben, ob für die Blutbildung genügend Eisen zur Verfügung steht.</p>
 <p>Einzelne Werte können täuschen. So kann Ferritin bei einer Entzündung erhöht sein und die Methylmalonsäure bei eingeschränkter Nierenfunktion.</p>
 <p>Der Nährstoffatlas schätzt deine Zufuhr über Lebensmittel. Er wertet keine Laborbefunde aus und stellt keine Diagnosen. Welche Untersuchungen für dich sinnvoll sind und wie die Ergebnisse einzuordnen sind, besprich bitte mit deiner Ärztin oder deinem Arzt.</p>`
const knowledgeRefs=ids=>`<span class="kRefs">${ids.map(i=>link(knowledgeSources[i].url,knowledgeSources[i].label)).join('')}</span>`
const knowledgeReading=(ids,title='Quellen')=>`<details class="kCites"><summary>${title} (${ids.length})</summary>${knowledgeRefs(ids)}</details>`
const knowledgeScope='Orientierung für gesunde, normalgewichtige Erwachsene am Beispiel von 40 Jahren, ohne Rauchen, Schwangerschaft oder Stillzeit. Abweichende Studiengruppen sind angegeben. Die Beispiele sind unabhängig von deinen Eingaben.'
const knowledgeGuide=()=>fold('Wie lese ich die Evidenzstufen?',`<p>Die Stufe beschreibt, wie sicher die jeweilige Aussage ist. Ein gut belegtes Ergebnis kann auch heißen, dass eine Zusatzgabe kaum hilft. Für Nutzen und Schaden können unterschiedliche Stufen gelten.</p>
 <p><b>Hoch</b> steht für eine recht verlässliche Aussage. Bei <b>moderat</b> gibt es Einschränkungen. <b>Gering</b> und <b>sehr gering</b> bedeuten zunehmende Unsicherheit, etwa bei kleinen Studien oder nur indirekten Belegen.</p>
 <p><b>Offen</b> heißt, dass sich die Mengenfrage nicht zuverlässig beantworten lässt. Ein Risiko kann dennoch bestehen. <b>Entfällt</b> heißt, dass die Frage hier nicht passt, etwa nach einem Mindestbedarf an freien Zuckern.</p>
 <p>Die Einstufungen stammen aus einer gezielten redaktionellen Literaturübersicht. Der Atlas hat keine eigene systematische Bewertung nach GRADE durchgeführt. Die fachliche Prüfung läuft. Das Zeichen ★ verweist auf eine in der Übersicht zitierte Bewertung aus der jeweiligen Quelle. Sie bezieht sich auf den dort untersuchten Endpunkt.</p>
 ${knowledgeReading([105,106],'Grundlagen der Referenzwerte')}`)
const knowledgeLimits=()=>fold('Was bedeuten UL, sichere Aufnahme und ADI?',`<p>Der <b>UL</b> ist die Obergrenze für die langfristige tägliche Aufnahme, bei der für die meisten Gesunden kein Schaden erwartet wird. Je nach Stoff zählen alle Quellen oder nur bestimmte Formen. Er ist kein Einnahmeziel.</p>
 <p>Eine <b>als sicher bewertete Aufnahme</b> nennt die EFSA auch dann, wenn die Daten für einen UL nicht reichen. Was darüber passiert, ist weniger klar. Der <b>ADI</b> beschreibt eine lebenslang täglich akzeptable Menge, meist bezogen auf das Körpergewicht.</p>
 <p>Eine einzelne Überschreitung belegt keinen Schaden. Ein fehlender Grenzwert bedeutet keine Entwarnung. Hohe Einzeldosen und Arzneimittel brauchen eine eigene Beurteilung.</p>
 <p>Das <b>Bundesinstitut für Risikobewertung (BfR)</b> macht vorsorgliche Vorschläge für die Tagesportion eines einzelnen Nahrungsergänzungsmittels. Diese Werte sind weder gesetzliche Höchstmengen noch persönliche Dosierungen.</p>${knowledgeReading([5,10,11])}`)
function knowledgePicker(current){
 return `<label class="label kPick">Thema auswählen<select id="knowledgeSelect">
 <option value="">Alle 45 Themen</option>${knowledgeGroups.map((label,i)=>`<optgroup label="${label}">${Object.entries(knowledgeTopics).filter(([,v])=>v.group===i).map(([id,v])=>`<option value="${id}" ${current===id?'selected':''}>${v.title}</option>`).join('')}</optgroup>`).join('')}
 ${[['aminosaeuren','Aminosäuren'],['praeparate','Präparate und Wechselwirkungen']].map(([id,name])=>`<option value="${id}" ${current===id?'selected':''}>${name}</option>`).join('')}</select></label>`
}
const knowledgeCount=j=>{
 const answers=Object.values(knowledgeTopics).map(t=>t.answers[j].grade)
 const count=g=>answers.filter(t=>t===g).length
 return [answers.length-count('Offen')-count('Entfällt'),count('Offen'),count('Entfällt')]
}
function knowledgeIndex(){
 return `<h1>Was bringt eine höhere Zufuhr?</h1>
 <p>Welche Menge reicht aus, wann bringt mehr einen Vorteil und wo beginnen Risiken? Wähle einen Nährstoff und vergleiche die Antworten auf fünf Fragen.</p>
 ${knowledgePicker('')}
 <div class="kTiles">${[['b6','Zwei Präparate, ein Vitamin','Vitamin B6 zusammenzählen'],['magnesium','Was zählt zur Obergrenze?','Magnesium ausprobieren'],['praeparate','Risiken und Wechselwirkungen','Zehn Befunde aus der Forschung'],['aminosaeuren','Was steckt im Protein?','Neun Aminosäurewerte vergleichen']].map(([id,title,sub])=>knowledgeLink(id,`<b>${title}</b><span>${sub} →</span>`,'kTile')).join('')}</div>
 <h2 class="gap">Wie viele Fragen lassen sich beantworten?</h2>
 <p class="small">Jeder Balken steht für 45 Themen. „Bewertet“ umfasst alle vier Evidenzstufen, auch sehr unsichere Ergebnisse.</p>
 <div class="kSummary">${knowledgeQuestions.map((title,i)=>{
    const counts=knowledgeCount(i)
    return `<div><b>${title}</b><div class="kBar" aria-hidden="true">${counts.map(n=>`<i style="width:${n*100/45}%"></i>`).join('')}</div><div class="kLegend">${counts.map((n,j)=>`<span>${n} ${['bewertet','offen','entfallen'][j]}</span>`).join('')}</div></div>`
 }).join('')}</div>${knowledgeGuide()}
 <h2 class="gap">Alle Themen</h2>${knowledgeGroups.map((label,i)=>fold(label,`<div class="kList">${Object.entries(knowledgeTopics).filter(([,v])=>v.group===i).map(([id,v])=>knowledgeLink(id,v.title)).join('')}</div>`)).join('')}
 <p class="small">${knowledgeScope}</p>`
}
function knowledgeAnswers(answers){
 return `<p class="small">Redaktionelle Einschätzung je Frage. „Hoch“ kann auch einen gut belegten fehlenden Zusatznutzen beschreiben. ★ bezeichnet eine in der Übersicht zitierte Originalbewertung.</p>${knowledgeGuide()}
 <ol class="kAnswers">${answers.map((a,i)=>`<li><div class="spread"><h3>${i+1} · ${knowledgeQuestions[i]}</h3><span class="kGrade ${['Offen','Entfällt'].includes(a.grade)?'kNeutral':''}">${a.grade}${a.marked?' ★':''}</span></div><p>${a.text}</p>${knowledgeReading(a.refs)}</li>`).join('')}</ol>`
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
 <div class="spread"><span>Für den UL zählen</span><strong>${fmt(counted)} mg</strong></div>
 <div class="kGauge" aria-hidden="true"><i style="width:${Math.min(100,counted/ul*80)}%"></i></div>
 <p>Die berücksichtigte Menge liegt <b>${meaning} der Obergrenze von ${ul} mg</b>. ${id==='b6'?'Hier zählt Vitamin B6 aus allen Quellen.':'Das natürliche Magnesium im Essen bleibt bei dieser Grenze außen vor.'}</p>`
}
function supplementExample(id){
 const {options}=supplementExamples[id]
 return `<section class="info kTry"><h2>Welche Mengen zählen?</h2>
 <p>Fiktiver Tag · Schalte einzelne Quellen ein oder aus. Alle Angaben betreffen ${knowledgeTopics[id].title}.</p>
 <fieldset><legend>Quellen im Beispiel</legend>${options.map(([title,mg])=>`<label><input type="checkbox" checked data-supplement="${id}"><span>${title} · ${fmt(mg)} mg</span></label>`).join('')}</fieldset>
 <div id="supplementResult" role="status" aria-atomic="true">${supplementResult(id,options.map(()=>true))}</div>
 <div class="small">Der UL bezieht sich auf die regelmäßige Zufuhr. Dieses Beispiel prüft weder ein Produkt noch deine persönliche Versorgung.</div>${knowledgeReading([5,id==='b6'?12:14])}</section>`
}

function knowledgeCases(id){
 const relevant=item=>!id||item.ids.includes(id)
 const warnings=knowledgePrecautions.filter(relevant)
 const studies=knowledgeStudies.filter(relevant)
 return (warnings.length?`<h2 class="gap">Worauf bei Kombinationen achten?</h2>${warnings.map(t=>fold(t.title,`<p>${t.note}</p>${knowledgeRefs(t.refs)}`)).join('')}`:'')+
 (studies.length?`<h2 class="gap">Was wurde untersucht?</h2><p class="small">Ein beobachteter Zusammenhang oder eine Verdachtsmeldung allein belegt keine Ursache. HR vergleicht die Ereignisraten über die Zeit, KI steht für Konfidenzintervall. Die genannten Mengen beschreiben Studien.</p>
 ${studies.map(t=>fold(t.title,`<p>${t.design}</p><p><strong>${t.result}</strong></p><p>${t.scope}</p>${knowledgeRefs(t.refs)}`)).join('')}`:'')
}
function knowledgeSupplementPage(){
 return `<h1>Präparate und Wechselwirkungen</h1>
 <p>Wer mehrere Präparate kombiniert, kann denselben Stoff unbemerkt mehrfach einnehmen. Entscheidend sind Menge, Form und Dauer. Auch Erkrankungen und Arzneimittel spielen eine Rolle.</p>
 <div class="links">${knowledgeLink('b6','Vitamin B6 zusammenzählen','btn')}${knowledgeLink('magnesium','Magnesium ausprobieren','btn')}</div>
 ${knowledgeLimits()}${knowledgeCases()}`
}
function knowledgeAminoPage(){
 return `<h1>Die Bausteine des Proteins</h1><p>Die WHO-Gruppe und das US-amerikanische Institute of Medicine (IOM) schätzen den mittleren Bedarf. Das IOM leitet daraus auch eine höhere empfohlene Zufuhr ab.</p>
 <p class="small">Zwei Positionen sind Summen. Cystein und Tyrosin sind darin bereits berücksichtigt. Alle Zahlen gelten für Erwachsene.</p>
 <div class="kAmino"><table><caption>Milligramm je Kilogramm Körpergewicht und Tag</caption>
 <thead><tr><th scope="col">Aminosäure</th><th scope="col">WHO</th><th scope="col">IOM<br>EAR</th><th scope="col">IOM<br>RDA</th></tr></thead>
 <tbody>${knowledgeAminos.map(([name,who,ear,rda])=>`<tr><th scope="row">${name}</th><td>${who}</td><td>${ear}</td><td>${rda}</td></tr>`).join('')}</tbody></table></div>
 <p class="small">WHO/FAO/UNU und EAR geben den geschätzten mittleren Bedarf an. RDA ist die empfohlene Zufuhr. Bei 70 kg ergeben zum Beispiel 42 mg Leucin je kg rechnerisch 2,94 g am Tag aus der gesamten Kost.</p>${knowledgeReading([209,210,211,212,213],'Tabellen und Herleitung')}
 <h2 class="gap">Isolierte Aminosäuren</h2>
 <p>Für gesunde Erwachsene nennt das BfR vorsorgliche Werte für die zusätzliche isolierte Einnahme pro Tag. Isoleucin 2,2 g, Leucin 4 g und Valin 2 g ergeben zusammen 8,2 g. Auch jede Einzelmenge zählt. Ein Pulver mit 6 g Leucin läge schon über dem Einzelwert.</p>
 <p>Tryptophan kann zusammen mit Arzneimitteln, die das Serotoninsystem beeinflussen, unerwünschte Wirkungen verstärken. Kombinationen vorab ärztlich oder in der Apotheke abklären.</p>${knowledgeReading([216,217,211])}
 <h2 class="gap">Was gilt für diese neun Positionen?</h2>${knowledgeAnswers(aminoAnswers)}
 <div class="links">${knowledgeLink('protein','Protein','btn')}${jump('qualitaet','Proteinqualität','btn')}</div>`
}
function knowledgeDetail(id){
 const t=knowledgeTopics[id]
 const product=t.bfr==='–'?'':`<div><b>BfR · Tagesportion eines Produkts</b><p>${t.bfr}</p><small>${t.bfr.includes('†')?'† Laut BfR-Tabelle in Überarbeitung. ':''}${t.bfr.includes('Kein Zusatz')?'Dies betrifft den Zusatz zu ernährungsphysiologischen Zwecken. ':t.bfr==='Keine Höchstmenge'?'Das BfR schlägt hier keine Zahl vor. ':''}Vorsorglicher Vorschlag, keine gesetzliche Höchstmenge oder Dosierung.</small></div>`
 const compare=Object.hasOwn(materiaIndex.rows,id)?jump('vergleich-'+id,'Referenzwerte vergleichen','btn'):''
 return `<h1>${t.title}</h1>
 <p class="small">${knowledgeScope}</p>
 <section class="kSafety"><h2>Worauf bei höheren Mengen achten?</h2>
 <p>${t.risk}</p>
 <div class="kLimits"><div><b>Einordnung pro Tag</b><p>${t.limit}</p></div>${product}</div>
 ${knowledgeReading([...new Set([...t.refs,...(product?[11,10]:[])])],'Belege und Bezugsgrößen')}</section>
 ${knowledgeLimits()}
 ${Object.hasOwn(supplementExamples,id)?supplementExample(id):''}
 <div class="links top">${compare}${id==='protein'?knowledgeLink('aminosaeuren','Aminosäuren vergleichen','btn'):id==='vitd'?vitDLink():id==='b12'?b12Link():''}</div>
 <h2 class="gap">Fünf Fragen zu ${t.title}</h2>${knowledgeAnswers(t.answers)}
 ${knowledgeCases(id)}
 <div class="links top">${knowledgeLink('praeparate','Präparate und Wechselwirkungen','btn')}${knowledgeLink('','Alle Themen','btn')}</div>`
}
function knowledgePage(id=''){
 const index=!knowledgeRoute(id)
 const body=index?knowledgeIndex():id==='praeparate'?knowledgeSupplementPage():id==='aminosaeuren'?knowledgeAminoPage():knowledgeDetail(id)
 return `<article class="read article kPage">
 ${index?'<div class="overline">Wissen · Nährstoffe und Präparate</div>':`<div class="kTop">${knowledgeLink('','← Alle Themen')}${knowledgePicker(id)}</div>`}
 ${body}
 <p class="small top">Stand 23. Dezember 2026 · Fachliche Prüfung läuft. Besprich eine mögliche Einnahme bei Erkrankungen oder Medikamenten mit deiner Ärztin oder deinem Arzt.</p>
 <div class="links">${jump('fragen','Fragen &amp; Antworten','btn')}${jump('analyse','Zur Analyse','btn')}</div></article>`
}

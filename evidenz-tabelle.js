// Jede Zählung und jede Begründung bezieht sich auf dieselbe Antwort im Wissensbereich.
const answerStates=['bewertet','offen','entfallen']
const stateTitles=['Bewertet','Offen','Entfällt']
const stateIndex=a=>a.grade==='Offen'?1:a.grade==='Entfällt'?2:0
const evidenceRows=Object.entries(knowledgeTopics).flatMap(([id,topic])=>
 topic.answers.map((answer,j)=>({id,title:topic.title,j,answer,state:stateIndex(answer)})))
const evidenceFor=(j=-1,s=-1)=>evidenceRows.filter(r=>(j===-1||j===r.j)&&(s===-1||s===r.state))
const knowledgeCount=j=>answerStates.map((_,s)=>evidenceFor(j,s).length)
const evidenceHash=(j,s)=>'evidenz-'+(j<0?'alle':j+1)+'-'+(answerStates[s]||'alle')
function evidencePath(hash){
 const found=/^evidenz-(alle|[1-5])-(alle|bewertet|offen|entfallen)$/.exec(hash)
 return found?{j:found[1]==='alle'?-1:Number(found[1])-1,s:answerStates.indexOf(found[2])}:null
}
const evidenceMissing=[
 'Eine verlässliche Mangelschwelle lässt sich so nicht bestimmen.',
 'Die passende Zufuhr ist unklar.',
 'Für die Vorbeugung fehlt ein gesichertes Mengenziel.',
 'Eine Zusatzmenge für bessere Funktion ist nicht gesichert.',
 'Das Risiko bei gesunden Erwachsenen lässt sich noch nicht zuverlässig einordnen.'
]
// Bei „Entfällt“ fehlt der sachliche Bezug der Frage. Ein offener Grenzwert allein reicht dafür nicht.
const evidenceScope={
 energy:{0:'Entscheidend ist die persönliche Energiebilanz.'},
 proteinPct:{0:'Ein Prozentanteil ist keine absolute Zufuhr.',1:'Der Anteil dient der Mahlzeitenplanung.',2:'Der Anteil hängt von der Gesamtenergie ab.',3:'Eine Verteilungsregel misst keine Funktion.',4:'Ein Planungsbereich ist keine Sicherheitsgrenze.'},
 carb:{0:'Die Summe der Kohlenhydrate ist kein Mangelkriterium.',1:'Planungsanteile und Glukosebedarf sind verschiedene Größen.'},
 starch:{0:'Stärke hat kein eigenes Mangelsyndrom.',1:'Für diese Untergruppe gilt kein eigener Tagesbedarf.'},
 sugar:{0:'Freie Zucker sind nicht essenziell.',1:'Für freie Zucker gilt ein Begrenzungsziel.'},
 fiber:{0:'Die Wirkung betrifft die Darmfunktion.',1:'Die Richtwerte beziehen sich auf Funktion und Vorbeugung.'},
 fiberTypes:{0:'Es gibt kein eigenes Mangelsyndrom je Faserart.',1:'Die Richtwerte beziehen sich auf die Gesamtheit der Fasern.'},
 fat:{1:'Der Gesamtanteil ist eine Planungsgröße.'},
 sat:{0:'Gesättigte Fettsäuren sind nicht essenziell.',1:'Hier geht es um Begrenzung, nicht um Bedarfsdeckung.'},
 trans:{0:'Eine Zufuhr ist nicht erforderlich.',1:'Ziel ist eine möglichst geringe Aufnahme.'},
 epa:{0:'Für EPA und DHA zusammen gibt es kein eigenes Mangelkriterium.'},
 water:{0:'Die Bilanz aus Zufuhr und Verlusten entscheidet.'},
 salt:{0:'Der Bedarf betrifft die einzelnen Elektrolyte.',1:'Der Bedarf wird für Natrium und Chlorid beschrieben.',3:'Der mögliche Nutzen des Jodzusatzes gehört zur Jodfrage.',4:'Das Risiko wird bereits unter Natrium betrachtet.'},
 b3:{3:'Medikamentendosen gehören nicht zur Ernährungsplanung.'},
 fluoride:{0:'Die betrachtete Erkrankung ist kein spezifischer Mangel.',1:'Der Richtwert betrifft die Vorbeugung.',3:'Die Wirkung wird bereits bei der Kariesvorbeugung eingeordnet.'}
}
// Die Einstufung gilt der Aussage in der jeweiligen Quelle, auch ohne exakten Schwellenwert.
const evidenceBasis=[
 'Daten zu Mangelerscheinungen liegen vor.',
 'Die Quellen nennen eine Orientierung für die Versorgung.',
 'Die Quellen untersuchen das Erkrankungsrisiko.',
 'Es gibt Befunde zur Wirkung.',
 'Ein Risiko kann belegt sein, auch wenn keine genaue Grenze bekannt ist.'
]
function evidenceReason({id,j,answer,state},shared=false){
 if(shared)return answer.text
 const context=state===2?evidenceScope[id][j]:state===1?evidenceMissing[j]:evidenceBasis[j]
 return (context?`<b>${context}</b> `:'')+answer.text
}
function evidenceSummary(j,selected){
 const counts=knowledgeCount(j),n=counts.reduce((a,b)=>a+b,0)
 const title=knowledgeQuestions[j]||'Alle Fragen'
 const active=s=>selected?.j===j&&selected.s===s?' aria-current="true"':''
 const label=s=>title+' · '+counts[s]+' '+answerStates[s]
 return `<div class="evLine ${j<0?'evAll':''}">
 <a class="evTitle" href="#${evidenceHash(j,-1)}"${active(-1)}>${title}<span>${n} →</span></a>
 <div class="evBar">${counts.map((count,s)=>count?`<a class="ev${s}" href="#${evidenceHash(j,s)}" tabindex="-1" aria-label="Balken · ${label(s)}" title="${label(s)}" style="width:${count*100/n}%"></a>`:'').join('')}</div>
 <div class="evKeys">${counts.map((count,s)=>`<a class="evKey ev${s}" href="#${evidenceHash(j,s)}" aria-label="${label(s)}"${active(s)}><strong>${count}</strong> ${answerStates[s]}</a>`).join('')}</div></div>`
}
function evidenceList({j,s}){
 const rows=evidenceFor(j,s),title=knowledgeQuestions[j]||'Alle Fragen'
 const shared=j>=0&&s>=0&&s<2&&rows.length>0
 const intro=shared?(s===0?evidenceBasis[j]:evidenceMissing[j]):''
 const options=[-1,0,1,2].map(n=>`<a href="#${evidenceHash(j,n)}" ${n===s?'aria-current="true"':''}>${stateTitles[n]||'Alle'} (${evidenceFor(j,n).length})</a>`).join('')
 return `<section class="evResult" id="evidenceResult" data-question="${j}">
 <a href="#evidenz" class="small">↑ Zur Übersicht der fünf Fragen</a>
 <h2>${title}</h2>
 <div class="evFilter" role="group" aria-label="Einordnung auswählen">${options}</div>
 ${intro?`<p><b>${intro}</b></p>`:''}
 ${rows.some(r=>r.state===0)?'<p class="small">Die Stufe zeigt, wie sicher die jeweilige Aussage ist. Auch ein fehlender Nutzen kann gut belegt sein. ★ kennzeichnet eine Bewertung aus der Originalquelle.</p>':''}
 ${rows.length?`<label class="evSearch">Thema suchen<input id="evidenceSearch" type="search" placeholder="z. B. Vitamin D" autocomplete="off"></label>`:''}
 <div class="spread small"><p role="status" id="evidenceFound">${rows.length?evidenceHits(rows.length):'Für diese Frage ist kein Thema so eingeordnet.'}</p><button class="none" data-evidence-clear hidden>Suche löschen</button></div>
 ${rows.length?`<table class="evTable" aria-label="${title} · ${stateTitles[s]||'Alle Einordnungen'}"><thead><tr><th scope="col">Thema und Frage</th><th scope="col">Einordnung</th><th scope="col">Warum?</th></tr></thead><tbody>
 ${rows.map(r=>`<tr data-topic="${r.id}"><th scope="row">${knowledgeLink(r.id,r.title)}<small>${knowledgeQuestions[r.j]}</small></th>
 <td><span class="evState ev${r.state}">${stateTitles[r.state]}</span>${r.state?'':`<small>${r.answer.grade}${r.answer.marked?' ★':''}</small>`}</td>
 <td>${evidenceReason(r,shared)}${knowledgeCaution(r.answer)}${knowledgeReading(r.answer.refs,'Belege',r.answer)}</td></tr>`).join('')}
 </tbody></table>`:''}<p>${jump('evidenz','↑ Zur Übersicht der fünf Fragen')}</p></section>`
}
function knowledgeIndex(selected=null){
 return `<h2><a href="#${evidenceHash(-1,-1)}">Wie viele Fragen lassen sich beantworten?</a></h2>
 <p>Zu jedem der ${jump('wissen',Object.keys(knowledgeTopics).length+' Themen')} stelle ich dieselben fünf Fragen. Das ergibt ${evidenceRows.length} Einordnungen. Wähle eine Zahl, um die Gründe und Belege zu lesen.</p>
 <p class="small"><b>Bewertet</b> · Aussage möglich &nbsp; <b>Offen</b> · Daten reichen nicht aus &nbsp; <b>Entfällt</b> · Frage passt nicht</p>
 <div class="evSummary">${[-1,...knowledgeQuestions.keys()].map(j=>evidenceSummary(j,selected)).join('')}</div>
 <h3>Welche Fragen prüfe ich?</h3>
 <ol class="evQuestions"><li>Welche Menge schützt vor einem Mangel?</li><li>Welche Zufuhr deckt den Bedarf der meisten Gesunden?</li><li>Kann eine bestimmte Menge Krankheiten vorbeugen?</li><li>Hilft eine zusätzliche Menge bei guter Versorgung?</li><li>Welche Risiken hat zu viel davon und ist eine Grenze bekannt?</li></ol>
 <p>In der ${jump('analyse','Analyse')} vergleiche ich deine Zufuhr mit veröffentlichten ${jump('vergleich','Referenzwerten')}. Für die Einordnung von Nutzen und Risiken schaue ich zusätzlich auf Studien und Bewertungen der Fachgesellschaften. ${knowledgeScope}</p>
 <h3>Wie beurteile ich die Belege?</h3>
 <p><b>Bewertet</b> heißt, dass sich eine Aussage treffen lässt. Bei <b>hoher</b> Sicherheit halte ich das Ergebnis für recht verlässlich. Bei <b>moderater</b> gibt es Einschränkungen. Kleine Studien oder nur indirekt passende Daten können die Sicherheit auf <b>gering</b> oder <b>sehr gering</b> senken. Auch ein fehlender Zusatznutzen kann gut belegt sein.</p>
 <p><b>Offen</b> bleibt eine Frage, wenn die Daten für die untersuchte Gruppe oder das Ziel nicht ausreichen. Ändert sich nur ein Messwert, bleibt ein spürbarer Zusatznutzen oft unklar. <b>Entfällt</b> bedeutet, dass die Frage nicht passt oder schon an anderer Stelle zählt, etwa das Risiko von Kochsalz bei Natrium.</p>
 <p>Bei Risiken trenne ich zwei Fragen. Freie Zucker erhöhen zum Beispiel das Kariesrisiko. Deshalb zählt das Risiko als bewertet. Eine risikofreie Menge ist damit noch nicht bekannt. Besondere Risiken bei bestimmten Medikamenten oder Erkrankungen nenne ich gesondert.</p>
 <p class="small">Ich stütze mich auf eine gezielte Literaturübersicht ohne eigene systematische GRADE-Bewertung. Ein ★ bezeichnet die Einstufung der Originalquelle für das jeweils untersuchte Ergebnis.</p>
 <p class="small">Beispiel ${knowledgeLink('b6','Vitamin B6')} · Ich kann den Tagesbedarf einer Gruppe einordnen. Ab welcher Zufuhr du persönlich einen Mangel entwickelst, bleibt offen.</p>
 ${knowledgeReading([105,106],'Grundlagen der Referenzwerte')}${selected?evidenceList(selected):''}`
}
const evidenceHits=count=>count===0?'Kein passendes Thema.':count===1?'1 Eintrag':count+' Einträge'
function filterEvidence(value){
 const query=value.trim().toLocaleLowerCase('de')
 let count=0
 for(const tr of document.querySelectorAll('.evTable tbody tr')){
  tr.hidden=!knowledgeTopics[tr.dataset.topic].title.toLocaleLowerCase('de').includes(query)
  if(!tr.hidden)count++
 }
 $('evidenceFound').textContent=evidenceHits(count)
 document.querySelector('[data-evidence-clear]').hidden=!value
}

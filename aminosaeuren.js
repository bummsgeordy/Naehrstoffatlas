// Neun Bezugswerte. Fünf Fragen betreffen die Gruppe, mit einer Teilfrage speziell zu Leucin.
const aminoRows=aminoAnswers.map((a,i)=>({a,i}))
const aminoFilter=grade=>aminoRows.filter(r=>!grade||r.a.grade===grade)
function aminoEvidence(grade=''){
 const rows=aminoFilter(grade)
 return `<h3>${rows.length} von ${aminoRows.length} Fragen${grade?' · '+grade:''}</h3>
 ${rows.map(({i,a})=>`<div class="aaAnswer"><b>${knowledgeQuestions[i]}${i===3?' · Leucin':''}</b><span class="kGrade">${a.grade}</span>
 <p>${a.text}</p>${knowledgeReading(a.refs)}</div>`).join('')}`
}
function aminoChoice(n){
 const [title,who,ear,rda]=knowledgeAminos[n]
 return `<strong>${title}</strong><p>Mittlerer Bedarf laut WHO ${who} und laut IOM ${ear} mg/kg täglich. Die IOM-Empfehlung beträgt ${rda} mg/kg. Für 70 kg sind das ${fmt(rda*70/1000,2)} g täglich${[4,5].includes(n)?' für das Paar zusammen':''}.</p>
 ${['Leucin','Isoleucin','Valin'].includes(title)?'<p>'+title+' gehört zu den verzweigtkettigen Aminosäuren (BCAA). '+bcaaLink()+'</p>':''}
 <p><b>${aminoRows.length} Fragen · ${aminoFilter("Gering").length} mit geringer Evidenz · ${aminoFilter("Offen").length} offen</b></p>
 <p>Die Grafik vergleicht Mengen für die Ernährung. Die Evidenz unten bezieht sich auf ${n===2?'die Gruppe und auf Leucin beim Training':'die Gruppe. Für die Trainingsfrage wurde nur Leucin bewertet'}.</p>`
}
function aminoChart(){
 const grades=[...new Set(aminoAnswers.map(a=>a.grade))]
 return `<section class="aaChart" aria-label="Neun Aminosäurepositionen">
 <h3>Wie unterscheiden sich die Referenzwerte für Aminosäuren?</h3>
 <p>Die neun Zeilen zeigen sieben einzelne Aminosäuren und zwei Paare. Wähle eine Zeile für den Vergleich bei 70 kg und die Einordnung der Studienlage.</p>
 <div class="aaUnit">Milligramm je Kilogramm Körpergewicht und Tag</div>
 <p class="small">${iomGuide()}</p><div class="aaGrid aaHeadings"><span>Erwachsene</span><b>WHO</b><b>IOM<br>EAR</b><b>IOM<br>RDA</b></div>
 ${knowledgeAminos.map(([name,...nums],i)=>`<button type="button" class="aaGrid" data-amino="${i}" aria-pressed="${i===2}" aria-controls="aminoRead">
 <span>${name}</span>${nums.map((x,j)=>`<b><span class="visuallyHidden">${['WHO','IOM EAR','IOM RDA'][j]} </span>${x}<span class="visuallyHidden"> mg je kg und Tag</span><i style="width:${pct(100*x/45)}"></i></b>`).join('')}</button>`).join('')}
 <p class="small">Skala 0–45 mg/kg täglich. WHO/FAO/UNU und EAR bezeichnen den mittleren Bedarf. RDA ist die empfohlene Zufuhr des IOM.</p>
 <div class="info" id="aminoRead" aria-live="polite">${aminoChoice(2)}</div><button class="none" data-aa-back>↑ Zurück zur Auswahl</button>
 ${knowledgeReading([209,210,211,212,213],'Quellen der Referenzwerte')}
 <h3>Wie gut sind die Aussagen belegt?</h3>
 <p>Ich habe fünf Fragen zur Gruppe geprüft. Für die neun Zeilen liegen keine neun getrennten Evidenzbewertungen vor.</p>
 <div class="aaFilters" role="group" aria-label="Evidenz der fünf Fragen">${['',...grades].map(grade=>`<button data-aa-grade="${grade}" aria-pressed="${!grade}" aria-controls="aaEvidence">${grade||'Alle'} (${aminoFilter(grade).length})</button>`).join('')}</div>
 <div id="aaEvidence" aria-live="polite">${aminoEvidence()}</div>${knowledgeGuide()}
 </section>`
}
// Nach dem Filtern die neuen Quellen auch im Sammelschalter erfassen.
function setAminoEvidence(grade=''){
 const section=$('aaEvidence')
 section.innerHTML=aminoEvidence(grade)
 const root=section.closest('.faqPage')
 if(root)syncFaqReadings(root)
}
function selectAmino(button,move=true){
 const index=Number(button.dataset.amino)
 if(!knowledgeAminos[index])return
 document.querySelectorAll('[data-amino]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)))
 $('aminoRead').innerHTML=aminoChoice(index)
 document.querySelectorAll('[data-aa-grade]').forEach(b=>b.setAttribute('aria-pressed',String(!b.dataset.aaGrade)))
 setAminoEvidence()
 if(move)jumpWithin('aminoRead')
}

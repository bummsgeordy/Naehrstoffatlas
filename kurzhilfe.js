const quickNotes={
 profile:['Wie nutze ich deine Angaben?','Mit deinen Angaben schätze ich deinen Energie- und Nährstoffbedarf. Je besser sie deinen typischen Alltag beschreiben, desto genauer kann ich den Vergleich eingrenzen.'],
 bmi:['Was bedeutet der BMI?','Der Body-Mass-Index (BMI) setzt Gewicht und Körpergröße ins Verhältnis. Allein zeigt er weder, wie gesund du bist, noch wie viele Nährstoffe du brauchst. Zur Einordnung zählt das Gesamtbild, auch der Taillenumfang. Damit die Eingabe einfach bleibt, lasse ich ihn hier weg.'],
 reading:['Was zeigt die Fachansicht?','In der Standardansicht siehst du, wie viel du isst und wie das zu den Empfehlungen passt. Die Fachansicht ergänzt Rechenwege, Quellen, die Studienlage und internationale Vergleiche. Beide Ansichten rechnen gleich.']
}
const helpButton=key=>`<span class="quickHelp"><button type="button" class="helpTrigger" data-help="${key}" aria-label="${quickNotes[key][0]}" aria-controls="help-${key}" aria-describedby="help-${key}" aria-expanded="false">?</button><span class="helpText" id="help-${key}" role="tooltip" hidden>${quickNotes[key][1]}</span></span>`
const bulkCaption=expand=>expand?'Alle öffnen':'Alle schließen'
const paneLabel='Änderung von Nahrungsmitteln und ihr Einfluss'
function viewControls(){
 return `<div class="sourceTools ${expert?'specialist':'everyday'}">
 <div class="viewChoices"><button class="readMode" type="button" data-reading="${expert?0:1}" aria-pressed="${expert}" title="${expert?'Zur Standardansicht wechseln':'Fachansicht mit Quellen öffnen'}">${expert?'✓ ':''}Fachansicht</button>${helpButton('reading')}</div>
 <button type="button" class="none" id="allRows" title="Alle Nährstoffdetails öffnen oder schließen. Lebensmittellisten öffnest du einzeln." aria-expanded="false">${bulkCaption(true)}</button>
 ${manual?'':`<button class="btn" aria-expanded="${panelOpen}" aria-controls="panel" id="paneButton" title="${paneLabel}" data-act="pane">${panelOpen?'Vergleich schließen':'Essen ändern'}</button>`}
 </div>`
}
const sourceOptions=()=>`<span class="legendActions"><button class="none" data-method="all">Marker erklären</button><button class="sourceMode" data-mode-sources="1" aria-pressed="${allSources}">Alle Quellen</button></span>`
function simpleLegend(s){
 const gaps=incompleteLog()||phaseIds(p).some(i=>s.gaps[i].size&&amount(s,i).status==='Teilsumme')
 return `<div class="info legend basicLegend" role="group" aria-label="Legende">
 <span class="key"><i class="swatch"></i>${sim?'Vorschau':'Erfasst'}</span>
 ${sim?'<span class="key"><i class="swatch old"></i>Bisher</span>':''}
 <span class="key"><i class="indicator"></i>Orientierung</span>
 <button class="none" data-method="simple">Legende</button>
 ${gaps?jump('faq-luecken','Schraffur'):''}</div>`
}

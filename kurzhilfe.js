const quickNotes={
 profile:['Wie nutze ich deine Angaben?','Mit deinen Angaben schätze ich deinen Energie- und Nährstoffbedarf. Je besser sie deinen typischen Alltag beschreiben, desto genauer kann ich den Vergleich eingrenzen.'],
 bmi:['Was bedeutet der BMI?','Der Body-Mass-Index (BMI) setzt Gewicht und Körpergröße ins Verhältnis. Allein zeigt er weder, wie gesund du bist, noch wie viele Nährstoffe du brauchst. Zur Einordnung zählt das Gesamtbild, auch der Taillenumfang. Damit die Eingabe einfach bleibt, lasse ich ihn hier weg.'],
 reading:['Was zeigt die Fachansicht?','Im Alltag siehst du die gängigen Empfehlungen im Überblick. Die Fachansicht ergänzt Rechenwege, Quellen, die Studienlage und internationale Vergleiche. Beide Ansichten rechnen gleich.']
}
const helpButton=key=>`<span class="quickHelp"><button type="button" class="helpTrigger" data-help="${key}" aria-label="${quickNotes[key][0]}" aria-controls="help-${key}" aria-describedby="help-${key}" aria-expanded="false">?</button><span class="helpText" id="help-${key}" role="tooltip" hidden>${quickNotes[key][1]}</span></span>`
const bulkCaption=expand=>expand&&p.lowIntake?'Alles ausklappen (Details)':expand?'Alles ausklappen <span>(Details &amp; Empfehlungen)</span>':'Alles einklappen (Übersicht)'
const paneLabel='Änderung von Nahrungsmitteln und ihr Einfluss'
function viewControls(){
 return `<div class="sourceTools ${expert?'specialist':'everyday'}">
 <div class="viewChoices"><div class="switch" role="group" aria-label="Ansicht"><button data-reading="0" aria-pressed="${!expert}">Alltag</button><button data-reading="1" aria-pressed="${expert}">Fachansicht</button></div>${helpButton('reading')}</div>
 <button type="button" class="none" id="allRows" aria-expanded="false">${bulkCaption(true)}</button>
 ${manual?'':`<button class="btn" aria-expanded="${panelOpen}" aria-controls="panel" id="paneButton" data-act="pane">${panelOpen?'Vergleich schließen':paneLabel}</button>`}
 </div>`
}
const sourceOptions=()=>`<span class="legendActions"><button class="none" data-method="all">Marker erklären</button><button class="sourceMode" data-mode-sources="1" aria-pressed="${allSources}">${allSources?'Grundansicht':'Alle Quellen'}</button></span>`

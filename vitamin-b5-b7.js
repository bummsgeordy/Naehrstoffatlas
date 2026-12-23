// Gleiche Bezugsgruppe bei DGE/ÖGE und EFSA. Keine individuellen Diagnosen aus Tageswerten.
const biotinNote=(short=false)=>short?
 `<p class="hint note small"><b>Vor Schilddrüsentests</b> kann zusätzliches Biotin die Messung verfälschen. Kläre vorab mit der Praxis, ob du es einige Tage pausieren solltest. ${jump('vitamin-b7','Was muss ich beachten?')}</p>`:
 `<aside class="clinicalNote"><h2>Biotin vor einem Schilddrüsentest</h2>
 <p>Biotin in Präparaten, besonders in hoch dosierten Mitteln für Haare und Nägel, kann manche Bluttests stören. Dann können die Schilddrüsenhormone zu hoch und der Steuerwert TSH zu niedrig erscheinen. So kann der Eindruck einer Überfunktion entstehen.</p>
 <p><b>Sag der Praxis vor der Blutabnahme, welches Präparat du in welcher Menge einnimmst.</b> Die amerikanische Schilddrüsengesellschaft empfiehlt bei solchen Präparaten meist eine Pause von <b>3 bis 5 Tagen</b>. Wie lange die Pause sein sollte, hängt von der Dosis und dem Test ab. Stimme das mit der Praxis oder dem Labor ab.</p>
 <p>Setze ärztlich verordnetes Biotin nicht selbst ab. Lebensmittel mit Biotin kannst du weiter essen.</p>
 ${kpRefs('b7Bfr','b7Thyroid','b7Study')}</aside>`
function vitaminEstimateLesson(i){
 const b7=i===50,g=b7?50:100
 return `<article class="read article mineralLesson"><div class="faqTrail">${jump('quellen','Quellen')} › Lehrbeispiele › ${name(i)}</div>
 <h1>${b7?'Wie viel Biotin steckt im Essen?':'Wo steckt Pantothensäure im Alltag?'}</h1>
 <p>${shortFacts[i]}</p>
 <section class="chart mineralLab" data-vitamin="${i}"><h2>Was trägt deine Portion bei?</h2>
 ${pick('Lebensmittel','vitFood',vitaminFoods[i].map(x=>x[1]),0,true)}
 ${choices('Essbare Portion','vitPortion',[25,50,100,150].map(n=>[n,n+' g']),g)}
 <div class="mineralOut" id="vitOutput" aria-live="polite">${vitaminReading(i,0,g,0,40,0,0)}</div></section>
 <h2>Warum ein Schätzwert?</h2>
 <p>Für gesunde Erwachsene nennen DGE und ÖGE sowie die EFSA übereinstimmend <b>${b7?'40 µg Biotin':'5 mg Pantothensäure'} pro Tag</b>. Die Werte orientieren sich daran, wie viel gesunde Menschen üblicherweise aufnehmen. Der genaue Bedarf lässt sich aus den verfügbaren Studien nicht bestimmen. Ein Tag darunter belegt keinen Mangel.</p>
 ${b7?`<p>Biotinmangel ist selten. Wer regelmäßig sehr viel rohes Eiklar isst, kann weniger Biotin aufnehmen. Erhitzen macht den bindenden Eiweißstoff unwirksam.</p>`:
 `<p>B5 steckt in fast allen Lebensmitteln. Schau dir an, wie schon Haferflocken beim Frühstück und Pilze beim Mittagessen beitragen. Bei abwechslungsreicher Kost ist ein Mangel sehr selten.</p>`}
 ${b7?kpRefs('atlas_50_D','b7Efsa'):kpRefs('atlas_48_D','b5Efsa','b5Basics')}
 ${b7?biotinNote():''}
 <p class="small">Das Beispiel ändert dein Protokoll nicht.</p>
 <div class="detailLinks">${vitaminLink(b7?48:50)}${knowledgeLink(atlasRows[i],'FAQ · Evidenz und Risiken')}${jump('vergleich-'+atlasRows[i],'Internationaler Vergleich')}${jump('analyse-'+i,'Zur Analyse · '+name(i))}</div></article>`
}

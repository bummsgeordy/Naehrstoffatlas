// Gemeinsame Portionsrechnung und Ausgabe mit Vitamin C und B1.
function bVitaminLesson(i){
 const six=i===49
 return `<article class="read article mineralLesson"><div class="faqTrail">${jump('quellen','Quellen')} › Lehrbeispiele › ${six?'Vitamin B6':'Niacin · Vitamin B3'}</div>
 <h1>${six?'Wie viel Vitamin B6 liefert eine Portion?':'Warum steht bei Niacin „mg NE“?'}</h1>
 ${six?`<p>Dein Körper braucht Vitamin B6 unter anderem, um Aminosäuren umzubauen und Botenstoffe für das Nervensystem zu bilden. Probiere aus, was eine Banane oder eine Portion Kichererbsen zum Tagesbedarf beiträgt.</p>`:
 `<p>Niacin (Vitamin B3) hilft dir, Energie aus der Nahrung zu gewinnen. Dein Körper kann es auch aus der Aminosäure Tryptophan bilden. Beides zählt zusammen als <b>Niacin-Äquivalente (NE)</b>.</p>
 <p><b>1 mg NE</b> entspricht 1 mg Niacin oder rechnerisch 60 mg Tryptophan. Im Lebensmittelwert ist dieser Beitrag schon enthalten.</p>`}
 <section class="chart mineralLab" data-vitamin="${i}"><h2>Deine Portion im Tagesvergleich</h2>
 ${pick('Lebensmittel','vitFood',vitaminFoods[i].map(x=>x[1]),0,true)}
 ${choices('Essbare Portion','vitPortion',[50,100,150].map(n=>[n,n+' g']),100)}
 ${pick('Referenzgruppe','vitSex',sexes,0)}
 ${six?'':`${choices('Alter bei 70 kg und 175 cm','vitAge',[21,40,60,70].map(a=>[a,a+' Jahre']),40)}
 ${pick('Aktivität einschließlich Sport','vitActivity',['Überwiegend sitzend','Mit Gehpausen','Stehend oder gehend','Schwere Arbeit'],0,true)}`}
 <div class="mineralOut" id="vitOutput" aria-live="polite">${vitaminReading(i,0,100,0,40,0,0)}</div></section>
 ${six?`<h2>Wie unterscheiden sich Empfehlung und Obergrenze?</h2>
 <p>Für Frauen nennen DGE und ÖGE 1,4 mg, die EFSA 1,6 mg pro Tag. Für Männer sind es 1,6 und 1,7 mg. Die Werte helfen dir, deine übliche Zufuhr einzuordnen. Eine einzelne Portion muss den Tagesbedarf nicht decken.</p>
 <p>Wer über längere Zeit zu viel Vitamin B6 einnimmt, kann die Nerven schädigen. Die EFSA nennt für Erwachsene <b>${fullLimits[i]} mg täglich als Obergrenze</b>. Sie gilt für die Summe aus Lebensmitteln, angereicherten Produkten und Präparaten. Sie ist kein Ziel.</p>
 <p>Besonders bei mehreren Präparaten kann sich Vitamin B6 unbemerkt summieren. Schalte im zweiten Beispiel einzelne Quellen aus und beobachte die Summe.</p>
 ${supplementExample('b6')}
 ${kpRefs('atlas_49_D','b6Efsa','b6Limit')}`:`<h2>Was ändert sich mit deinem Energiebedarf?</h2>
 <p>Wechsle die Aktivität. DGE und ÖGE verwenden Tabellenwerte für Alters- und Geschlechtsgruppen. Die EFSA nennt <b>1,6 mg NE je Megajoule (MJ)</b>. Dafür rechne ich mit deinem geschätzten Energiebedarf. Eine größere Portion ändert nur die Zufuhr.</p>
 <h2>Warum fehlt eine gemeinsame Obergrenze?</h2>
 <p>Für freie Nicotinsäure und Nicotinamid gelten unterschiedliche Obergrenzen. Aus der Summe in mg NE lässt sich die Menge der einzelnen Formen in einem Präparat nicht ablesen. Deshalb vergleiche ich diesen Balken mit dem Bedarf.</p>
 ${kpRefs('atlas_47_D','b3Efsa','energy','b3Safety')}`}
 <p class="small">Die Beispiele sind unabhängig von deinem Protokoll.</p>
 <div class="detailLinks">${vitaminLink(six?47:49)}${knowledgeLink(atlasRows[i],'FAQ · Evidenz und Risiken')}${jump('vergleich-'+atlasRows[i],'Internationaler Vergleich')}${jump('analyse-'+i,'Zur Analyse · '+name(i))}</div></article>`
}

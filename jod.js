// Jod als Iodid (ID) aus dem BLS. Nur die zum Würzen abgewogene Portion wird ausgetauscht.
const iodineSources={
 iodFAQ:['DGE · Jod, Herleitung und Quellen','https://www.dge.de/gesunde-ernaehrung/faq/jod/'],
 iodEF:[knowledgeSources[221].label,knowledgeSources[221].url],
 iodSalt:['BfR · Jodsalz in Deutschland','https://www.bfr.bund.de/fragen-und-antworten/thema/jodversorgung-in-deutschland-wieder-ruecklaeufig-tipps-fuer-eine-gute-jodversorgung/']
}
Object.assign(src,iodineSources)
Object.assign(findings,{
 iod:['DGE/ÖGE · Jod','Die empfohlene Zufuhr beruht auf Untersuchungen zum Jodumsatz und zur Jodbilanz.','Die frühere pauschale Erhöhung für Deutschland und Österreich entfällt seit 2025.','150 µg täglich für gesunde Erwachsene außerhalb von Schwangerschaft und Stillzeit.','Aus einem unvollständigen Protokoll lässt sich kein persönlicher Fehlbetrag ableiten.'],
 efIod:['EFSA · Jod, 2014','Beobachtungen zur Häufigkeit von Schilddrüsenvergrößerungen bei Schulkindern bilden die Grundlage.','Die EFSA übertrug die Befunde wegen begrenzter Daten auf Erwachsene.','Die EFSA hält 150 µg pro Tag für Erwachsene für angemessen.','Beide Quellen teilen eine Marke, obwohl sie unterschiedlich vorgegangen sind.']
})
const iodineLink=()=>jump('beispiel-jod','Jodsalz im Wochenplan vergleichen')
const saltPair=['R111000','R114000'],oatPair=['C660000','C660200']
function iodineWeek(plan,grams,fortified){
 const oat=catalog.codes[oatPair[0]],drink=catalog.codes[oatPair[+fortified]]
 const menus=days.map((_,j)=>menu(j,plan).map(([k,g,meal])=>[k===oat&&meal===0?drink:k,g,meal]))
 const [plain,iodized]=saltPair.map(code=>{
  const salt=[catalog.codes[code],grams,3]
  const totals=sum(menus.flatMap(rows=>grams?[...rows,salt]:rows),days.length)
  return {totals,portion:sum([salt],1)}
 })
 // Im Rest der Woche fehlen teils Werte. Deshalb die Differenz nur aus dem Salzpaar bilden.
 const known=[plain,iodized].every(s=>!s.portion.gaps[37].size)
 const change=known?iodized.portion.t[37]-plain.portion.t[37]:null
 const breakfast=sum(menus.flat().filter(([k,,meal])=>k===drink&&meal===0),days.length)
 const marks=tagged(37,plain.totals.t[3],defaults())
 return {plain,iodized,change,breakfast,marks}
}
function iodineReading(plan,grams,fortified){
 const {plain,iodized,change,breakfast,marks}=iodineWeek(plan,grams,fortified)
 const max=200
 const row=(title,{totals,portion})=>weekBar(37,title,totals,marks,max,
  `<small class="drinkPart">${grams?portion.gaps[37].size?'Salzbeitrag offen':'Davon aus dem Würzsalz '+estimate(portion.t[37],37):'Ohne Würzsalz'}</small>`)
 const gaps=[...new Set([...plain.totals.gaps[37],...iodized.totals.gaps[37]])]
 const result=!grams?'Ohne Würzsalz sind beide Varianten gleich.':change==null?'Der Unterschied ist offen.':`${estimate(change,37)} mehr Jod pro Tag bei gleicher Salzmenge`
 return `<p class="iodResult">${result}</p>
 <div class="weekLines">${row('Speisesalz ohne Jodzusatz',plain)}${row('Jodsalz',iodized)}</div>
 ${weekLegend(37,marks)}
 <p>${breakfast.gaps[37].size?'Der Jodgehalt des Frühstücksdrinks ist offen.':`Der Haferdrink trägt auf beiden Seiten ${estimate(breakfast.t[37],37)} Jod pro Tag bei.`} Der Wert gilt für das ausgewählte Beispielprodukt.</p>
 ${gaps.length?`<p class="hint"><b>Warum nur Teilsummen?</b> Im Bundeslebensmittelschlüssel fehlen Jodmengen für ${gaps.map(safe).join(' und ')}. Die schraffierten Balken zeigen die bekannten Beiträge. ${change!=null?'Der Unterschied durch das Würzsalz ist berechenbar, weil der übrige Plan gleich bleibt.':''} Aus der Lücke zur Linie lässt sich kein persönlicher Fehlbetrag ableiten.</p>`:''}`
}
function iodineDemo(){
 const fish=catalog.codes.T204132
 const portion=sum([[fish,150,1]],1),mean=sum([[fish,150,1]],days.length)
 const evidence=[...saltPair,...oatPair,'T204132'].map(code=>{
  const c=catalog.component(code,'ID')
  return `<li>${safe(c.title)} · ${code} · ${c.value==null?'offen':fmt(c.value,3)+' µg'} je 100 g (${safe(c.source)})</li>`
 }).join('')
 return `<article class="read article weekDemo" data-nutrient="37">
 ${back()}<h1>Jod und Jodsalz</h1>
 <p>Die Schilddrüse braucht Jod, um Hormone zu bilden. Wenn du ohnehin salzt, kannst du mit Jodsalz mehr Jod aufnehmen, ohne mehr Salz zu verwenden.</p>
 <h2>Was ändert der Salztausch?</h2>
 <p>Beide Varianten enthalten gleich viel Würzsalz. Wähle die Menge, die im Beispiel schon zum Würzen verwendet wird. Das Salz in Brot und anderen Lebensmitteln bleibt unverändert.</p>
 <div class="weekChoices">
 ${pick('Beispielwoche','iodPlan',diets,1)}
 ${choices('Würzsalz pro Tag','iodGrams',[[0,'0 g'],[1,'1 g'],[2,'2 g']],1)}
 ${pick('250 g Haferdrink zum Frühstück','iodDrink',['Ohne Jodzusatz','Mit Jod angereichert'],0)}
 </div>
 <div id="iodOutput" role="status">${iodineReading(1,1,false)}</div>
 <p class="small">Tagesmittel aus sieben Modelltagen für gesunde Erwachsene außerhalb von Schwangerschaft und Stillzeit. Die Mengen dienen dem Vergleich. Deine Erfassung bleibt unverändert.</p>
 <h2 class="gap">Warum stehen zwei Symbole an einer Linie?</h2>
 <p><b>DGE/ÖGE und EFSA nennen beide 150 µg pro Tag.</b> Die DGE/ÖGE leiten ihre Empfehlung aus Untersuchungen zum Jodumsatz und zur Jodbilanz ab. Seit 2025 entfällt der frühere Zuschlag für Deutschland und Österreich.</p>
 <p>Die EFSA stützt sich auf eine große Studie zur Häufigkeit von Schilddrüsenvergrößerungen bei Schulkindern. Sie überträgt das Ergebnis auf Erwachsene und leitet daraus einen Schätzwert für eine angemessene Zufuhr ab. Die gemeinsame Linie ist keine Grenze für einen persönlichen Mangel.</p>
 <div class="detailLinks">${cite('iod')}${cite('iodFAQ')}${cite('iodEF')}</div>
 <h2 class="gap">Woran erkenne ich Jodquellen?</h2>
 <p>Bei Brot und Fertigprodukten hilft ein Blick auf die Zutatenliste. „Jodsalz“ oder „jodiertes Speisesalz“ weist auf den Zusatz hin. Aus der Salzmenge allein lässt sich der Jodgehalt nicht ableiten. In Deutschland werden pro Gramm Jodsalz 15–25 µg Jod zugesetzt. ${cite('iodSalt')}</p>
 <p>Auch Seefisch, Milch und Eier können Jod liefern. Zum Vergleich liefern 150 g pochierter Kabeljau im Modell ${estimate(portion.t[37],37)}. Bei einer Portion pro Woche entspricht das ${estimate(mean.t[37],37)} pro Tag. Diese Portion ist in den Balken nicht enthalten. Der Gehalt schwankt je nach Produkt und Zubereitung.</p>
 <p><b>Vorsicht bei Algen.</b> Der Jodgehalt kann stark schwanken und sehr hoch sein. Die tolerierbare Obergrenze von ${fmt(fullLimits[37],0)} µg pro Tag für Erwachsene bezieht sich auf die langfristige Gesamtzufuhr. Sie ist kein Ziel. Bei einer Schilddrüsenerkrankung Jodpräparate vorher ärztlich besprechen. ${knowledgeLink('iodine','Jod, Präparate und Risiken')} · ${cite('iodFAQ')}</p>
 ${fold('Lebensmittel, Rechenweg und Grenzen',`<p>Der BLS 4.0 weist Iodid im Feld ID aus. Der Atlas nutzt diesen Wert als Näherung für den Jodbeitrag. Bei Jodsalz ist der erfasste Gehalt bereits enthalten. Der Bereich für die Anreicherung wird nicht noch einmal addiert.</p><ul>${evidence}</ul><p>Für beide Pläne rechnet Materia jede Menge auf die Portion um. Die bekannte Wochensumme wird durch sieben geteilt. Für den Salzeffekt vergleichen wir nur die beiden gleich schweren Salzportionen vor dem Runden. Weitere Einflüsse wie Lagerung und Kochverluste werden nicht modelliert.</p><p>${cite('bls')} · ${cite('iodSalt')}</p>`)}
 <div class="detailLinks">${jump('beispiel-b2','Zurück zu Vitamin B2')}${jump('beispiel-salz','Kochsalz und Natrium')}${jump('vergleich-iodine','Sechs Referenzwerke vergleichen')}</div></article>`
}
function updateIodine(){
 $('iodOutput').innerHTML=iodineReading(+choice('iodPlan'),+choice('iodGrams'),!!+choice('iodDrink'))
}

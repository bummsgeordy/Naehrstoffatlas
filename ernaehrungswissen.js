// Erläuterungen und feste Vergleichsportionen. Keine zusätzlichen Profilregeln.
const contextSources={
 digestion:['Verdauung · US-Institut für Verdauungs- und Nierenkrankheiten','https://www.niddk.nih.gov/health-information/digestive-diseases/digestive-system-how-it-works'],
 restartFood:['NICE · Ernährungsaufbau, Abschnitt 1.4','https://www.nice.org.uk/guidance/cg32/chapter/Recommendations'],
 drinkDge:['DGE · Pflanzliche Milchalternativen','https://www.dge.de/gesunde-ernaehrung/faq/pflanzliche-milchalternativen/'],
 plantFat:['EFSA · Linolsäure und Alpha-Linolensäure','https://doi.org/10.2903/j.efsa.2010.1461'],
 plantMarkers:['Linolsäure · Auswertung kontrollierter Studien','https://pubmed.ncbi.nlm.nih.gov/28752873/'],
 labelEnergy:['EU · Brennwerte, Anhang XIV','https://eur-lex.europa.eu/eli/reg/2011/1169/oj/deu'],
 pregKcal:['DGE · Energiebedarf','https://www.dge.de/gesunde-ernaehrung/faq/energiezufuhr/'],
 pregCoffee:['Gesund ins Leben · Koffein','https://www.gesund-ins-leben.de/fuer-fachkreise/familien-vor-und-in-der-schwangerschaft/handlungsempfehlungen/weitere-gesundheitsaspekte/koffein-in-der-schwangerschaft/'],
 pregIron:['Gesund ins Leben · Eisenpräparate','https://www.gesund-ins-leben.de/fuer-fachkreise/familien-vor-und-in-der-schwangerschaft/handlungsempfehlungen/supplemente/supplement-eisen/'],
 pregIronDge:['DGE · Eisen',materiaIndex.urls.D_iron],
 pregJodDge:['DGE · Jod',materiaIndex.urls.D_iodine],
 pregFolDge:['DGE · Folat',materiaIndex.urls.D_folate]
}
Object.assign(src,contextSources)
const oilExamples=[['Q180000','Rapsöl'],['Q160000','Leinöl'],['Q120000','Olivenöl'],['Q320000','Sonnenblumenöl']]
const drinkExamples=[['M111300','Vollmilch'],['H841100','Soja'],['H841400','Soja +'],['C660000','Hafer'],['C660200','Hafer +']]
function foodCell(code,field,grams,precision=0,scale=1){
 const cell=catalog.component(code,field)
 if(cell.value==null)return cell.status==='below-limit'?'<span aria-label="unter Nachweisgrenze">—</span>':cell.status==='trace'?'Spur':'offen'
 const value=Materia.contribution(grams,cell.value)*scale
 if(value>0 && value<.5*10**(-precision))return '&lt; '+fmt(10**(-precision),precision)
 return fmt(Number(value.toFixed(8)),precision)
}
function exampleTable(caption,label,rows,grams,cols){
 return `<table class="foodGrid"><caption>${caption}</caption><thead><tr><th scope="col">${label}</th>${cols.map(([name])=>`<th scope="col">${name}</th>`).join('')}</tr></thead>
 <tbody>${rows.map(([code,name])=>`<tr><th scope="row">${name}</th>${cols.map(([,field,d])=>`<td>${foodCell(code,field,grams,d)}</td>`).join('')}</tr>`).join('')}</tbody></table>
 <details class="kCites"><summary>Lebensmittel und Datenquelle</summary>
 <p>${rows.map(([code])=>catalog.component(code,cols[0][1]).title+' · '+code).join(' / ')}</p>${cite('bls')} · ${cite('blsdoc')}</details>`
}
function oilExample(){
 return `<h2>Welches Öl liefert welche Fettsäure?</h2>
 <p>Linolsäure (Omega-6) und Alpha-Linolensäure (Omega-3) sind mehrfach ungesättigt und lebensnotwendig. Ölsäure ist einfach ungesättigt. Entscheidend ist, wie viel du jeweils aufnimmst. Dasselbe Verhältnis kann bei sehr kleinen und bei großen Mengen entstehen. Die EFSA nennt dafür kein eigenes Verhältnisziel. ${cite('plantFat')}</p>
 ${exampleTable('Näherungswerte je 10 g Öl','Öl',oilExamples,10,[['Linolsäure<br>g',materiaIndex.rows.la.bls[0],2],['Alpha-Linolensäure<br>g',materiaIndex.rows.ala.bls[0],2]])}
 <p>In kontrollierten Studien stiegen die untersuchten Entzündungswerte im Blut bei höherer Linolsäurezufuhr insgesamt nicht eindeutig an. ${cite('plantMarkers')}</p>`
}
function drinkExample(){
 return `<p>Die Gehalte hängen von der Anreicherung ab. Vergleiche auf der Packung auch Eiweiß, Jod und Vitamin B12. Das Pluszeichen kennzeichnet angereicherte Beispiele. ${cite('drinkDge')}</p>
 ${exampleTable('Näherungswerte je 200 g Getränk','Getränk',drinkExamples,200,[['Eiweiß<br>g','PROT625',1],['Calcium<br>mg','CA',0],['Jod<br>µg','ID',1],['B12<br>µg','VITB12',2]])}
 <p class="small">Der Strich bedeutet „unter der Nachweisgrenze“. Eine Null steht für eine im Datensatz ausgewiesene Null.</p>`
}
function pregnancyFAQ(){
 return `<p>Schon früh brauchst du mehr von einigen Nährstoffen. Alle Angaben gelten pro Tag. Ich zeige hier die Gesamtzufuhr, aus der sich keine Tablettendosis ableiten lässt.</p>
 <p><b>Folat und Jod.</b> In der Schwangerschaft sind es 550 µg Folatäquivalente und 220 µg Jod, in der Stillzeit 450 µg und 230 µg. Für Präparate gelten eigene Empfehlungen. ${cite('pregFolDge')} · ${cite('pregJodDge')}</p>
 <div class="detailLinks">${jump(...folPregnancyRoute)}${jump(...iodinePregnancyRoute)}</div>
 <p><b>Eisen.</b> In der Schwangerschaft werden 27 mg empfohlen. Eine Ergänzung bitte nur bei ärztlich festgestelltem Bedarf. ${cite('pregIronDge')} · ${cite('pregIron')}</p>
 <p><b>Omega-3.</b> In der Schwangerschaft zählen im Mittel 200 mg Docosahexaensäure (DHA). Wenn du keinen fettreichen Meeresfisch isst, wird ein DHA-Präparat empfohlen. ${cite('omegaPreg')} · ${jump(...omegaRoute)}</p>
 <p><b>Infektionsschutz.</b> Verzichte in der Schwangerschaft auf rohe tierische Lebensmittel und wasche Obst und Gemüse gründlich. ${cite('pregHygiene')}</p>
 <p><b>Koffein.</b> In der Schwangerschaft höchstens 200 mg aus allen Quellen zusammen, einschließlich Tee und Schokolade. ${cite('pregCoffee')}</p>
 <p><b>Energie.</b> Bei normalem Ausgangsgewicht, passender Gewichtsentwicklung und unveränderter Aktivität gelten gegenüber vorher rund 250 kcal zusätzlich im zweiten und 500 kcal im dritten Schwangerschaftsdrittel. Bei ausschließlichem Stillen in den ersten vier bis sechs Monaten sind es rund 500 kcal mehr als vor der Schwangerschaft. ${cite('pregKcal')}</p>`
}

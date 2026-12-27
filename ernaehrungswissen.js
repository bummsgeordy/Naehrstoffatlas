// Erläuterungen und feste Vergleichsportionen. Keine zusätzlichen Profilregeln.
const contextSources={
 digestion:['Verdauung · US-Institut für Verdauungs- und Nierenkrankheiten','https://www.niddk.nih.gov/health-information/digestive-diseases/digestive-system-how-it-works'],
 restartFood:['Britische Leitlinie zum Ernährungsaufbau · Abschnitt 1.4','https://www.ncbi.nlm.nih.gov/sites/books/NBK553310/?report=reader'],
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
 <p>Leinöl liefert hier am meisten Alpha-Linolensäure. Für die langkettigen Omega-3-Fettsäuren EPA und DHA stehen bei allen vier Ölen jeweils 0 g in der Tabelle. Der Körper wandelt nur einen kleinen Teil der Alpha-Linolensäure um. ${jump(...omegaRoute)}</p>
 <p>In kontrollierten Studien stiegen die untersuchten Entzündungswerte im Blut bei höherer Linolsäurezufuhr insgesamt nicht eindeutig an. ${cite('plantMarkers')}</p>`
}
function drinkExample(){
 return `<p>Die Gehalte hängen von der Anreicherung ab. Vergleiche auf der Packung auch Eiweiß, Jod und Vitamin B12. Das Pluszeichen kennzeichnet angereicherte Beispiele. ${cite('drinkDge')}</p>
 ${exampleTable('Näherungswerte je 200 g Getränk','Getränk',drinkExamples,200,[['Eiweiß<br>g','PROT625',1],['Calcium<br>mg','CA',0],['Jod<br>µg','ID',1],['B12<br>µg','VITB12',2]])}
 <p class="small">Der Strich bedeutet „unter der Nachweisgrenze“. Eine Null steht für eine im Datensatz ausgewiesene Null.</p>`
}

function pregnancyFAQ(){
 const amountAt=(i,phase)=>fmt(phaseD[i][phase],1)+' '+unit(i)
 const row=(i,label)=>`<tr><th scope="row">${link(src['phase_D'+phaseD[i][0]][1],label)}</th>${[2,3].map(phase=>`<td>${i===61?'≥ ':''}${amountAt(i,phase)}</td>`).join('')}</tr>`
 return `<p>Schon früh brauchst du mehr von einigen Nährstoffen. Der Energiebedarf steigt meist erst später und vergleichsweise wenig. Deshalb lohnt sich ein Blick auf die ${jump('faq-dichte','Nährstoffdichte')}.</p>
 <table class="foodGrid stageTable"><caption>Gesamtzufuhr pro Tag · DGE/ÖGE</caption>
 <thead><tr><th scope="col">Nährstoff</th><th scope="col">Schwanger</th><th scope="col">Stillend</th></tr></thead>
 <tbody>${row(29,'Folatäquivalente')}${row(37,'Jod')}${row(36,'Eisen')}${row(61,'DHA')}</tbody></table>
 <p class="small">DHA steht für Docosahexaensäure. Die 16 mg Eisen nach der Geburt gelten auch, wenn du nicht stillst. Die Zahlen in der Tabelle sind keine Tablettendosen.</p>
 <aside class="dailyExample"><h4>Welche Präparate sind sinnvoll?</h4>
 <p><b>Folsäure.</b> Ab Kinderwunsch zusätzlich 400 µg täglich, möglichst mindestens vier Wochen vor der Empfängnis beginnen. Bei späterem Beginn in der Frühschwangerschaft oder weniger als vier Wochen vor der Empfängnis stattdessen 800 µg täglich. Beides gilt bis zum Ende der 12. Schwangerschaftswoche. ${cite('folStart')} · ${jump(...folPregnancyRoute)}</p>
 <p><b>Jod.</b> Zusätzlich zu einer ausgewogenen Ernährung mit Jodsalz in der Schwangerschaft täglich 100–150 µg, in der Stillzeit 100 µg. Prüfe, ob dein Präparat schon Jod enthält. Bei Schilddrüsenerkrankungen vorher ärztlich besprechen. ${cite('pregJodDge')} · ${jump(...iodinePregnancyRoute)}</p>
 <p><b>Omega-3.</b> In beiden Phasen zählen im Mittel mindestens 200 mg Docosahexaensäure (DHA) pro Tag. Wenn du nicht regelmäßig fettreichen Seefisch isst, wird ein DHA-Präparat empfohlen. ${cite('phase_Dfat')} · ${jump(...omegaRoute)}</p>
 <p><b>Eisen</b> gezielt bei ärztlich festgestelltem Mangel ergänzen. <b>Vitamin D</b> hängt auch von der Bildung in deiner Haut ab. Eine zusätzliche Dosis lässt sich aus deiner Ernährung allein nicht ableiten. ${cite('pregIron')} · ${cite('phase_Dvitd')}</p>
 <p><b>Bei veganer Ernährung</b> brauchst du zuverlässig ein Vitamin-B12-Präparat. Lass dich fachkundig beraten und deine Versorgung ärztlich überprüfen. ${cite('folPreg')}</p></aside>
 <p><b>Energie.</b> Im ersten Drittel gibt es keinen pauschalen Zuschlag. Bei normalem Ausgangsgewicht, passender Gewichtsentwicklung und unveränderter Aktivität sind es im zweiten Drittel rund 250 kcal und im dritten rund 500 kcal mehr pro Tag als vor der Schwangerschaft. Bei ausschließlichem Stillen in den ersten vier bis sechs Monaten sind es rund 500 kcal mehr als vor der Schwangerschaft. ${cite('pregKcal')}</p>
 <p><b>Koffein und Alkohol.</b> In beiden Phasen höchstens 200 mg Koffein am Tag aus allen Quellen zusammen, einschließlich Tee und Schokolade. Verzichte auf Alkohol. ${cite('phase_Ecaffeine')} · ${cite('folPreg')}</p>
 <p><b>Lebensmittelhygiene.</b> Verzichte in der Schwangerschaft auf rohe tierische Lebensmittel und wasche Obst und Gemüse gründlich. ${cite('pregHygiene')}</p>
 <div class="detailLinks">${jump('erfassen','Lebensphase auswählen')}${jump('analyse','Meine Zufuhr vergleichen')}</div>`
}

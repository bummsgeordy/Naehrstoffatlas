// Isolierte Lehrbeispiele mit denselben sieben Modellmenüs wie bei B12.
// FOL ist bereits in Äquivalenten angegeben. FOLFD und FOLAC niemals dazuaddieren.
const lessonSources={
 folFaq:['DGE · Folat, Umrechnung','https://www.dge.de/gesunde-ernaehrung/faq/folat/'],
 folPri:['EFSA · Folat, 2014','https://www.efsa.europa.eu/en/efsajournal/pub/3893'],
 folUL:['EFSA · Obergrenze für zugesetzte Folatformen, 2023','https://www.efsa.europa.eu/en/efsajournal/pub/8353'],
 folStart:['Gesund ins Leben · Folsäure, Empfehlungen 2026','https://www.gesund-ins-leben.de/fuer-fachkreise/familien-vor-und-in-der-schwangerschaft/handlungsempfehlungen/supplemente/supplement-folsaeure/'],
 folPreg:['DGE · Empfehlungen vor und während der Schwangerschaft','https://www.dge.de/gesunde-ernaehrung/gezielte-ernaehrung/ernaehrung-in-schwangerschaft-und-stillzeit/'],
 folBfr:['BfR · Folsäure, Tabelle 1','https://www.bfr.bund.de/cm/343/aktualisierung-2024-hoechstmengenvorschlaege-fuer-folsaeure-in-lebensmitteln-inklusive-nahrungsergaenzungsmitteln.pdf#page=2'],
 b2Iom:['Institute of Medicine (IOM) · Riboflavin, Referenztabelle S. 6','https://www.nationalacademies.org/cdn/materials/9fb9fae3-aa7a-4523-b898-888fe844b2dc#page=6'],
 b2Faq:['DGE · Riboflavin, Ableitung','https://www.dge.de/gesunde-ernaehrung/faq/riboflavin/'],
 b2Pri:['EFSA · Riboflavin, 2017','https://www.efsa.europa.eu/en/efsajournal/pub/4919']
}
Object.assign(src,lessonSources)
Object.assign(findings,{
 fol:['DGE/ÖGE · Folatäquivalente','Für die Beurteilung einer üblichen Zufuhr werden verschiedene Folatformen auf eine Bezugsgröße gebracht.','Wie gut sie aufgenommen werden, hängt auch von der Form und der Mahlzeit ab.','Empfohlene Zufuhr für Erwachsene ohne Mehrbedarf.','Ein schon als Äquivalent angegebener Wert wird nur einmal gezählt.'],
 efFol:['EFSA · Folat, 2014','Aus dem mittleren Bedarf von 250 µg Folatäquivalenten am Tag leitet die EFSA einen höheren Bevölkerungswert ab.','Der Bedarf variiert. Für den Einzelnen lässt sich daraus keine scharfe Grenze ableiten.','Der PRI von 330 µg soll nahezu alle gesunden Erwachsenen abdecken.','Die Differenz zur DGE ist keine zusätzliche Menge.'],
 b2:['DGE/ÖGE · Riboflavin','Die Ableitung berücksichtigt den typischen Energiebedarf der jeweiligen Alters- und Geschlechtsgruppe.','Der tatsächliche Bedarf einzelner Personen kann abweichen.','Empfohlene Zufuhr für die jeweilige Referenzgruppe.','Eine zusätzliche Mahlzeit verschiebt die Vergleichsmarker nicht.'],
 efB2:['EFSA · Riboflavin, 2017','Vier Interventionsstudien lieferten die Grundlage für einen mittleren Bedarf von 1,3 mg pro Tag.','Die EFSA berücksichtigt die Unterschiede zwischen Menschen bei der Ableitung des Bevölkerungswerts.','Für gesunde Erwachsene gilt ein PRI von 1,6 mg pro Tag.','Die EFSA verwendet für alle Erwachsenen denselben Vergleichswert.']
})
// Allgemeine Präventionsinformation. Die Mengen gehören weder in tagged() noch in die Bilanz.
const folPregnancyRoute=['folsaeure-kinderwunsch','Folsäure bei Kinderwunsch und Schwangerschaft']
function folPregnancy(){
 return `<section class="folPregnancy" aria-labelledby="folPregTitle">
 <h2 id="folPregTitle">${folPregnancyRoute[1]}</h2>
 <p>Das Neuralrohr schließt sich meist schon vier Wochen nach der Empfängnis. Daraus entwickeln sich Gehirn und Rückenmark. Eine frühe Einnahme von Folsäure senkt das Risiko für Neuralrohrdefekte wie einen offenen Rücken.</p>
 <p>In Deutschland empfiehlt das Netzwerk Gesund ins Leben zusätzlich zur folatreichen Ernährung ein Präparat. Entscheidend für die Tagesdosis ist der Beginn der Einnahme.</p>
 <div class="folDoses">
 <div><h3>Ab Kinderwunsch</h3><strong>400 µg Folsäure täglich</strong><p>Mindestens vier Wochen vor der Empfängnis beginnen.</p></div>
 <div><h3>Bei späterem Beginn</h3><strong>800 µg Folsäure täglich</strong><p>Wenn die Einnahme weniger als vier Wochen vor der Empfängnis oder erst in der Frühschwangerschaft beginnt.</p></div>
 </div>
 <p><b>Bis zum Ende der 12. Schwangerschaftswoche</b> gilt jeweils eine der beiden Mengen. Bei spätem Start ersetzen die 800 µg die 400 µg. Die höhere Dosis soll die Folatversorgung schneller verbessern. Auch gleichwertige Mengen anderer zugelassener Folate sind möglich.</p>
 <p>Gab es bereits eine Schwangerschaft mit einem Neuralrohrdefekt, sollte die Dosis schon bei erneutem Kinderwunsch ärztlich festgelegt werden.</p>
 <h3>Wie passen dazu die Folatwerte für Schwangere?</h3>
 <p>Für die gesamte Schwangerschaft empfehlen DGE/ÖGE <b>550 µg Folatäquivalente (FÄ) pro Tag</b>. Die EFSA schätzt <b>600 µg FÄ pro Tag</b> als angemessen ein. Diese Zahlen beschreiben die Folatzufuhr und sind keine Tablettendosen. Die Empfehlung zur Vorbeugung gilt auch bei folatreicher Ernährung. Die Folatmenge aus dem Essen wird dabei nicht abgezogen.</p>
 <p class="small">Wählst du in der Erfassung Schwangerschaft oder Stillzeit, vergleiche ich dein Protokoll mit passenden Gruppenwerten. Daraus berechne ich keine Präparatdosis.</p>
 <div class="detailLinks">${cite('folStart')}${cite('folPreg')}${jump(...iodinePregnancyRoute)}</div>
 ${fold('Belege zu Folatwerten und besonderen Risiken',`<p>${cite('fol')} · ${cite('folPri')} · ${cite('folFaq')}</p>`)}
 </section>`
}
const folateDemo=()=>weeklyLesson(29)
const riboDemo=()=>weeklyLesson(9)
const planSwap=i=>i===29?['Wie im Plan','Spinat, gekocht','Nur Möhren','Beilage ohne Folatangabe']:['Haferdrink','Sojadrink, angereichert','Reisdrink ohne B2-Angabe']
// Der optionale US-/Kanada-Vergleich nutzt dieselbe Alters- und Geschlechtszuordnung wie die Analyse.
function weeklyAmounts(i,plan,variant,age,sex,iom=false){
 const fol=i===29
 const original=days.map((d,j)=>menu(j,plan))
 const codes=fol?['G543100','G620100','G210132']:['C660000','H841400','C650000']
 const from=codes.slice(0,fol?2:1).map(code=>catalog.codes[code])
 const replacement=fol?[null,'G210132','G620100',null][variant]:codes[variant]
 const sample=original.map(rows=>rows.flatMap(row=>{
  if(!variant||!from.includes(row[0])||row[2]!==(fol?1:0))return [row]
  if(!replacement)return [] // Fiktive Beilage, deren Beitrag separat als offen geführt wird
  return [[catalog.codes[replacement],row[1],row[2]]]
 }))
 const start=sum(original.flat(),7),end=sum(sample.flat(),7)
 if(fol&&variant===3)end.gaps[i].add('Gemüsebeilage ohne Folatangabe')
 const person={...defaults(),sex,age}
 const marks=tagged(i,end.t[3],person)
 if(i===9&&iom){
  const cell=materiaMore(i,person).find(r=>r.a==='N')
  if(cell)marks.push({a:cell.a,t:'rda',x:cell.value,k:'b2Iom',cell})
 }
 return {start,end,marks,codes}
}
const folicEquivalent=(amount,fasting)=>amount*(fasting?2:1.7)
function folicText(n,fasting){
 const extra=folicEquivalent(n,fasting)
 return `<p class="mathLine">${n?`${fasting?'Nüchtern':'Zur Mahlzeit'} · ${n} µg Folsäure × ${fasting?'2':'1,7'} ≈ ${fmt(extra,0)} µg FÄ<br>200 µg FÄ aus Lebensmitteln + ${fmt(extra,0)} µg FÄ aus Folsäure ≈ `:'Ohne zusätzliche Folsäure bleiben '}<strong>${fmt(200+extra,0)} µg FÄ</strong> pro Tag.</p>
 <p>Für die Obergrenze zählen hier <b>${n} µg Folsäure</b> (${fmt(n/10)} % von 1.000 µg pro Tag). ${n?'Die Einnahmezeit ändert nur die geschätzte Aufnahme.':'Natürliches Folat zählt dabei nicht mit.'}</p>`
}
function b2IomReading(marks){
 const iom=marks.find(o=>o.k==='b2Iom')
 if(!iom)return ''
 const same=marks.some(o=>o.a==='D'&&o.x===iom.x)
 return `<p class="iomReading"><b>Institute of Medicine (IOM) · USA und Kanada</b><br>Das IOM empfiehlt für die gewählte Gruppe (${iom.cell.at}) <b>${fmtRef(iom,9)} pro Tag</b>. Diese empfohlene Zufuhr (RDA) bleibt beim Wechsel von 50 auf 51 Jahre gleich. ${same?'DGE/ÖGE und IOM teilen sich hier eine Linie.':'Das Quadrat markiert den IOM-Wert auf beiden Balken.'} ${cite('b2Iom')} · ${link(materiaIndex.urls[iom.cell.src],'Health Canada · Tabelle 2')}</p>`
}
function weeklyRead(i,plan,variant,age,sex,iom=false){
 const {start,end,marks,codes}=weeklyAmounts(i,plan,variant,age,sex,iom)
 const fol=i===29,max=fol?600:2.4,partial=end.gaps[i].size>0,label=fol?'µg FÄ':'mg'
 const drinkPart=(u,code)=>{
  // Der vegane Plan enthält denselben Sojadrink zusätzlich zum Abendessen.
  const rows=u.items.filter(([k,,meal])=>meal===0&&k===catalog.codes[code])
  const part=sum(rows,u.daysCount)
  return `<small class="drinkPart">${!rows.length||part.gaps[i].size?'Beitrag des Drinks offen':'Davon aus dem Frühstücksdrink '+estimate(part.t[i],i)}</small>`
 }
 const row=(title,u,code)=>weekBar(i,title,u,marks,max,fol?'':drinkPart(u,code))
 const meaning=partial?
  (fol?'Der Folatgehalt der Beilage fehlt.':'Der B2-Gehalt des Reisdrinks fehlt.')+
  (estimate(start.t[i],i)===estimate(end.t[i],i)?' Die gerundeten Werte sehen gleich aus, obwohl der zweite Wert nur eine Teilsumme ist.':'')+
  ' Der schraffierte Balken zeigt nur die übrigen Lebensmittel. Ob die gesamte Zufuhr steigt oder sinkt, bleibt offen.':
  variant===0?'Beide Balken zeigen denselben Plan. Tausche eine Zutat und beobachte den zweiten Balken.':
  'Im Tagesmittel sind das '+estimate(Math.abs(end.t[i]-start.t[i]),i)+(fol?' FÄ':'')+(end.t[i]>start.t[i]?' mehr.':' weniger.')
 const between=!partial&&marks.length>=2&&end.t[i]>marks[0].x&&end.t[i]<marks[1].x
 return `<div class="weekLines">${row(fol?'Paprika und Möhren':'Haferdrink',start,codes[0])}${row(planSwap(i)[variant],end,codes[variant])}</div>
 ${weekLegend(i,marks)}
 ${b2IomReading(marks)}
 <p>${meaning}${between?' Das Tagesmittel liegt zwischen den Empfehlungen von DGE/ÖGE und EFSA. Daraus allein lässt sich kein Mangel ableiten.':''}</p>
 <p class="small">${fol?'Im Ausgangsplan gibt es an vier Tagen rote Paprika und an drei Tagen Möhren. Der Tausch gilt für alle sieben Tage. Die Beilage ohne Folatangabe ist fiktiv.':'Der B2-Gehalt hängt vom Produkt ab. Beim Wechsel von 50 auf 51 Jahre ändert sich nur der DGE/ÖGE-Wert. Zufuhr und EFSA-Wert bleiben gleich.'}</p>
 ${fold('Lebensmittel und Rechenweg',`<p>Jede Tagesmenge in Gramm wird mit dem Gehalt pro 100 g multipliziert und durch 100 geteilt. Die Wochensumme wird durch sieben geteilt.</p>${codes.map(code=>{
  const k=catalog.codes[code]
  return `<p>${food[k][0]} · ${code} · ${food[k][i]==null?'offen':fmt(food[k][i],4)+' '+label} je 100 g</p>`
 }).join('')}<p>${cite('bls')}</p>`)}`
}
function weeklyLesson(i){
 const fol=i===29,id=atlasRows[i]
 return `<article class="read article weekDemo" data-nutrient="${i}">
 ${back()}<h1>${fol?'Folat und Folsäure':'Vitamin B2 (Riboflavin)'}</h1>
 <p>${fol?'Wie viel Folat liefert dieselbe Portion Spinat oder Möhren? Folatäquivalente (FÄ) machen die verschiedenen Folatformen vergleichbar.':'Was ändert der Frühstücksdrink? Vitamin B2 hilft dem Körper, die Energie der Nahrung zu nutzen.'} Die Balken zeigen Tagesmittel einer Beispielwoche für gesunde Erwachsene außerhalb von Schwangerschaft und Stillzeit. Deine Erfassung bleibt unverändert.</p>
 ${fol?`<button class="none" data-jump-group="folPregTitle">${folPregnancyRoute[1]} ↓</button>`:''}
 <div class="weekChoices">${pick('Ausgangsplan','microPlan',diets,1)}
 ${pick(fol?'150 g Gemüse pro Tag':'250 g Frühstücksdrink pro Tag','microSwap',planSwap(i),1)}
 ${fol?'':pick('Referenzgruppe','microSex',sexes,0)+choices('Alter in Jahren','microAge',[[40,'40'],[50,'50'],[51,'51'],[65,'65']],40)}</div>
 ${fol?'':'<label class="check weekIom"><input type="checkbox" id="microIom" autocomplete="off" aria-controls="weekOutput">IOM als dritte Perspektive anzeigen</label><a class="iomNote" href="#iom">Institute of Medicine (IOM) · USA und Kanada →</a>'}
 <div id="weekOutput" role="status">${weeklyRead(i,1,1,40,0)}</div>
 <h2 class="gap">Warum unterscheiden sich die Empfehlungen?</h2>
 ${fol?`<p>DGE/ÖGE empfehlen 300 µg FÄ pro Tag. Die EFSA leitet aus einem mittleren Bedarf von 250 µg einen Referenzwert von 330 µg für nahezu alle gesunden Erwachsenen ab. Die beiden Empfehlungen gelten jeweils für sich. Mit „Nur Möhren“ kannst du sehen, wie dieselbe Woche zwischen beiden Werten liegt.</p>
 <p>${cite('fol')} · ${cite('folPri')}</p>
 <h2 class="gap">Wann zählt ein Mikrogramm mehr?</h2>
 <p>Natürliches Nahrungsfolat zählt einfach. Synthetische Folsäure ist besser verfügbar. Dieses zweite Beispiel rechnet mit 200 µg Nahrungsfolat und einer getrennten Folsäuremenge. Es verändert die Woche oben nicht.</p>
 <div class="weekChoices">${choices('Zusätzliche Folsäure in µg','folAmount',[[0,'0'],[100,'100'],[200,'200']],100)}${pick('Folsäure eingenommen','folTime',['Zur Mahlzeit','Nüchtern'],0)}</div>
 <div id="folResult" role="status">${folicText(100,false)}</div>
 <p>Die EFSA-Obergrenze für Erwachsene gilt für die langfristige Summe von zugesetzter Folsäure und bestimmten 5-MTHF-Salzen in angereicherten Lebensmitteln und Präparaten. Natürliches Folat zählt dabei nicht mit. Die Rechenfaktoren hier gelten nur für Folsäure.</p>
 <p>Der BLS enthält bereits Folatäquivalente. Trage auch beim manuellen Erfassen den Gesamtwert in FÄ nur einmal ein. Aus dem Gesamtwert allein geht der Anteil der Zusätze nicht hervor.</p>
 <p>Das Rechenbeispiel ist keine Dosierungsempfehlung. ${cite('folFaq')} · ${cite('folUL')}</p>
 ${folPregnancy()}`:
 `<p>Die DGE/ÖGE berücksichtigen den typischen Energiebedarf der jeweiligen Gruppe. Die Altersgrenze in der Tabelle beschreibt einen Gruppenwechsel. Der persönliche Bedarf ändert sich am 51. Geburtstag nicht schlagartig. Auch eine einzelne Mahlzeit verschiebt die Empfehlung nicht.</p>
 <p>Die EFSA wertete vier Interventionsstudien aus. Entscheidend war, ab welcher Zufuhr der Körper deutlich mehr Riboflavin ausscheidet. Daraus leitete sie einen <b>mittleren Bedarf von 1,3 mg</b> ab. Die Empfehlung von <b>1,6 mg pro Tag</b> berücksichtigt Unterschiede zwischen Menschen und soll nahezu alle gesunden Erwachsenen abdecken.</p>
 <p>Probiere im vegetarischen Plan den Haferdrink mit 40 Jahren aus. Die Zufuhr bleibt gleich, wenn du zwischen den Referenzgruppen wechselst. Ob jemand persönlich zu wenig B2 bekommt, lässt sich an einem Abstand zum Marker allein nicht erkennen.</p>
 <p>Für B2 ließ sich keine belastbare Obergrenze festlegen. Daraus folgt keine Empfehlung für hohe Dosen. ${cite('b2')} · ${cite('b2Faq')} · ${cite('b2Pri')} · ${knowledgeRefs([5])}</p>`}
 <div class="detailLinks">${jump(fol?'beispiel-b2':'beispiel-folat',fol?'Weiter zu Vitamin B2':'Zurück zu Folat')}${fol?'':jump('beispiel-jod','Weiter zu Jod')}${jump('vergleich-'+id,'Sechs Referenzwerke vergleichen')}${knowledgeLink(id,'Nutzen und Risiken')}</div></article>`
}
function updateMicro(k){
 if(!k.startsWith('micro')&&!['folTime','folAmount'].includes(k))return
 if(k.startsWith('fol')){
  $('folResult').innerHTML=folicText(+choice('folAmount'),!!+choice('folTime'))
  return
 }
 const i=+document.querySelector('.weekDemo').dataset.nutrient
 $('weekOutput').innerHTML=weeklyRead(i,+choice('microPlan'),+choice('microSwap'),i===9?+choice('microAge'):40,i===9?+choice('microSex'):0,i===9&&$('microIom').checked)
}

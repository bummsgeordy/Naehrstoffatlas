// Das Lehrbeispiel verwendet feste BLS-Einträge und ein festes Profil. Keine eigenen Eingaben.
const b12Link=(text='Vitamin B12 im Wochenvergleich',style='btn')=>jump('beispiel-b12',text,style)
const b12SourceNotes=k=>!['usb12','b12'].includes(k)?'':`<p class="small">${k==='usb12'?cite('iomB12'):cite('dgeB12FAQ')+' · '+cite('vegan')}</p>`
const b12Drinks=[
 ['C660000','Haferdrink · ohne B12-Zusatz'],
 ['C660200','Haferdrink · angereichert'],
 ['H841400','Sojadrink · angereichert'],
 ['C650000','Reisdrink · B12 unbekannt']
]
const b12Nrv=2.5 // EU 1169/2011, Anhang XIII, Teil A. Nur Kennzeichnung.
function b12Week(plan,choice,grams){
 const drink=catalog.codes[b12Drinks[choice][0]]
 const entries=days.map((_,n)=>menu(n,plan).map(([id,g,meal])=>food[id][1]==='C660000'&&meal===0?[drink,grams,meal]:[id,g,meal]).filter(row=>row[1]>0))
 return {drink,totals:entries.map(rows=>sum(rows,1)),avg:sum(entries.flat(),7)}
}
function b12Reading(){
 const refs=tagged(8,0,defaults())
 return `<h2 class="gap">Wie kommen die Empfehlungen zustande?</h2>
 <p>DGE/ÖGE und EFSA geben für gesunde Erwachsene übereinstimmend 4 µg pro Tag als angemessene Zufuhr an. Wie viel davon im Körper ankommt, kann unterschiedlich sein.</p>
 ${refs.map(o=>fold(`${o.k==='usb12'?'IOM · Weitere Perspektive':agencies[o.a][0]+' · '+fmtRef(o,8)}`,`<p>${kind[o.t]} · ${fmtRef(o,8)} am Tag</p>${evidence(o,8)}${sourceLink(8,o)}${b12SourceNotes(o.k)}`)).join('')}
 ${textBlock('Warum kann die Aufnahme verändert sein?',`<p>Manchen Menschen fällt es mit zunehmendem Alter schwerer, Vitamin B12 aus dem Eiweiß der Nahrung zu lösen. Für zugesetztes B12 entfällt dieser erste Schritt. Nach bestimmten Magen- oder Darmoperationen kann die Aufnahme ebenfalls eingeschränkt sein. ${cite('usb12')}</p>
 <p>Auch Metformin kann die B12-Versorgung beeinträchtigen, vor allem bei längerer Einnahme und höherer Dosis. Die passende Versorgung gehört dann in die ärztliche Beratung. ${cite('b12Met')}</p>`)}
 <div class="links top">${jump('vergleich-b12','Sechs Referenzwerke vergleichen','btn')}${knowledgeLink('b12','Evidenz und Risiken','btn')}</div>`
}
function b12Graphic(plan,choice,grams,iom){
 const {drink,totals,avg}=b12Week(plan,choice,grams)
 const product=food[drink],part=Materia.contribution(grams,product[8])
 const refs=tagged(8,0,defaults()).filter(o=>iom||o.a!=='N')
 // Feste Skala für alle Varianten mit 0 bis 400 g und die vier möglichen Frühstücksdrinks.
 const max=11
 const row=(summary,value)=>`<div class="bWeekRow"><span>${summary}</span>
 <div class="bScale"><div class="bWeekTrack" aria-hidden="true"><i class="${value.gaps[8].size?'partial':''}" style="width:${pct(100*value.t[8]/max)}"></i>
 ${[...new Set(refs.map(o=>o.x))].map(x=>`<i class="bGuide" style="left:${pct(100*x/max)}"></i>`).join('')}</div>
 ${axis(max,"µg")}</div><strong>≈ ${amountText(value,8)}</strong></div>`
 const source=`${product[1]} · ${product[8]==null?missingReason(product[1],'VITB12'):fmt(product[8],3)+' µg je 100 g'}`
 const meal=grams===0?'Ohne Frühstücksdrink entfällt dessen Beitrag.':part==null?'Der B12-Beitrag des Reisdrinks ist unbekannt. Die Angabe bleibt offen.':`${grams} g × ${fmt(product[8],3)} µg je 100 g = <b>${show(part,8)}</b> aus dem Frühstücksdrink.${part?' Auf die EU-Referenzmenge für Etiketten bezogen sind das rund '+fmt(100*part/b12Nrv,1)+' %.':''}`
 const story=[
  'An vier Tagen kommen je 150 g gedünsteter Lachs auf den Teller, an den anderen drei Tagen Hähnchen. Der Lachs allein liefert pro Portion 5,4 µg. Deshalb weicht der Montag deutlich vom Wochenmittel ab.',
  'Jeden Tag liefern 45 g Gouda und 200 g Joghurt zusammen rund 1,22 µg. In diesem Plan enthalten die übrigen Lebensmittel außer dem gewählten Frühstücksdrink kein bezifferbares zusätzliches B12.',
  'Zum Abendessen gibt es täglich 200 g angereicherten Sojadrink mit 0,76 µg. An vier Tagen ist zusätzlich Tofu dabei. Sein B12-Gehalt liegt unter der Nachweisgrenze. Daher bleibt das Wochenmittel eine Teilsumme.'
 ][plan]
 const caveat=plan===2?`<p class="hint">Bei veganer Ernährung empfiehlt die DGE, dauerhaft und zuverlässig ein Vitamin-B12-Präparat einzunehmen. Die Modellwoche lässt Präparate bewusst weg. Auch ein angereicherter Drink ersetzt diese Empfehlung nicht. ${cite('vegan')}</p>`:''
 return `<div class="bWeekSummary"><span>${diets[plan]} · pro Tag im Wochenmittel</span><strong>≈ ${amountText(avg,8)}</strong></div>
 <p class="small">${meal}</p>
 <div class="bWeekChart" role="group" aria-label="Vitamin B12 an den sieben Tagen">${totals.map((v,i)=>row(days[i],v)).join('')}</div>
 <p class="small"><span class="bKey"></span> DGE/ÖGE und EFSA · ${fmtRef(refs[0],8)} pro Tag${iom?`<br><span class="bKey iom"></span> IOM · ${fmtRef(refs[2],8)} pro Tag`:''}${avg.gaps[8].size?'<br>Schraffur · Nur die bekannten Mengen sind enthalten.':''}</p>
 <p>${story}</p>${caveat}
 ${fold('Wie wurde gerechnet?',`<p>Die Wochensumme aller bekannten Beiträge wird durch sieben geteilt. Für jeden Beitrag gilt die verzehrte Menge in Gramm mal dem Gehalt je 100 g, geteilt durch 100. Gerundet wird erst zur Anzeige.</p>
 <p>Frühstücksdrink · ${source}</p>
 <h3>Montag</h3>${contributions(8,totals[0].items,1)}<h3 class="top">Dienstag</h3>${contributions(8,totals[1].items,1)}
 <p class="small">Beide Tage wechseln sich in diesem vereinfachten Modell ab. Die Kennungen verweisen auf den ${cite('bls')}. Der Plan stellt keinen deutschen Durchschnitt dar.</p>`)}`
}
function b12Demo(){
 return `<article class="read article bPage">
 ${jump('quellen','← Quellen und Rechenwege','crumb')}
 <div class="overline top">Vitamin B12 · Lehrbeispiel</div>
 <h1>Was ändert ein angereicherter Drink?</h1>
 <p>Wähle einen von drei Wochenplänen und tausche jeden Morgen den Drink aus. Du siehst, wie sich die B12-Zufuhr an einzelnen Tagen und im Wochenmittel verändert.</p>
 <div class="bControls">
 ${pick('Modellwoche','bPlan',diets,2)}${pick('Frühstücksdrink','bDrink',b12Drinks.map(t=>t[1]),0)}
 <label class="wide"><span class="spread">Menge pro Morgen <output id="bGlass" for="bGrams">250 g</output></span>
 <input type="range" min="0" max="400" step="25" value="250" id="bGrams" aria-valuetext="250 Gramm"></label>
 <label class="check wide"><input type="checkbox" id="bIom">IOM als dritte Perspektive anzeigen</label><a class="iomNote" href="#iom">Institute of Medicine (IOM) · USA und Kanada →</a>
 </div>
 <div class="small">Gesunde Erwachsene · 40 Jahre · ohne Präparate · unabhängig von deiner Erfassung</div>
 <section id="bGraphic" aria-live="polite">${b12Graphic(2,0,250,false)}</section>
 <section class="info top"><h2>Wofür stehen die Prozente auf der Packung?</h2>
 <p>Auf einem EU-Etikett entsprechen 100 % der Referenzmenge für Vitamin B12 (NRV) <b>2,5 µg</b>. Dieser Wert dient dem Vergleich von Produkten. Der Atlas verwendet für die Ernährung gesunder Erwachsener den DGE/ÖGE-Schätzwert von <b>4 µg</b>. ${cite('b12Label')} · ${cite('b12')}</p>
 <p>Über „B12 laut Etikett“ kannst du in der Erfassung den B12-Gehalt eines Pflanzendrinks ändern. Fehlt auf der Packung die Angabe, bleibt der Wert auf Wunsch offen.</p>
 <div class="links">${jump('erfassen','Zur Erfassung','btn')}</div></section>
 ${b12Reading()}
 <div class="links top">${jump('analyse','Zur Analyse','btn')}${jump('fragen','Fragen &amp; Antworten','btn')}</div>
 </article>`
}
function updateB12Demo(){
 const g=+$('bGrams').value
 $('bGlass').textContent=g+' g'
 $('bGrams').setAttribute('aria-valuetext',g+' Gramm')
 $('bGraphic').innerHTML=b12Graphic(+choice('bPlan'),+choice('bDrink'),g,$('bIom').checked)
}

function b12AnalysisLink(s,base){
 const own=b12CsvNote(s)||b12CsvNote(base)
 return `<div class="top">
 ${own?'<p class="small">Für mindestens eine Zeile gilt deine Produktangabe zu B12. Die übrigen Nährwerte kommen aus dem BLS. Unter den Lebensmittelbeiträgen siehst du die Herkunft.</p>':''}
 ${!manual&&example&&diet===2?`<p class="hint">Der vegane Modellplan enthält keine Präparate. Die DGE empfiehlt bei veganer Ernährung eine dauerhafte, zuverlässige B12-Ergänzung. ${cite('vegan')}</p>`:''}
 <div class="links">${b12Link()}${refs(8,s.t[3]).length?'<button class="btn" data-evidence="8">Evidenz &amp; Quellen</button>':''}</div>
 </div>`
}

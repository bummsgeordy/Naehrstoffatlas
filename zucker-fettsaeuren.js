// Lehrbeispiele mit festen Rezepturen. Keine Ableitung freier Zucker aus beliebigen Lebensmitteln.
const qualityExamples={
 5:['zucker','Zucker · Was zählt als frei oder zugesetzt?'],
 6:['fettsaeuren','Fettsäuren · Wodurch ersetzt du Butter?']
}
function macroTopicLinks(id){
 if(id==='ala'||id==='epa')return `<div class="detailLinks">${jump(...omegaRoute)}</div>`
 const i=({carb:5,sugar:5,fat:6,sat:6,trans:6,la:6})[id]
 if(!i)return ''
 return `<div class="detailLinks">${id===atlasRows[i]?jump(...macroExamples[i]):''}${jump(...qualityExamples[i])}${['fat','sat','la'].includes(id)?oilsLink():''}${id==='fat'?jump(...omegaRoute):''}</div>`
}
const foodMatrixSources={
 matrixComment:['Astrup 2026 · Kommentar zur Lebensmittelmatrix','https://doi.org/10.1038/s43016-026-01473-3'],
 matrixTrial:['Brassard 2017 · Käse, Butter und ungesättigte Fette im Versuch','https://pubmed.ncbi.nlm.nih.gov/28251937/'],
 matrixReview:['Pradeilles 2023 · Sieben randomisierte Vergleiche von Käse und Butter','https://pmc.ncbi.nlm.nih.gov/articles/PMC10721513/']
}
Object.assign(src,foodMatrixSources,{
 whoTransOrigin:['WHO · Gesättigte Fette und Transfette, 2023','https://www.ncbi.nlm.nih.gov/sites/books/NBK594769/'],
 dgeTrans:['DGE · Transfettsäuren und Zutatenliste','https://www.dge.de/wissenschaft/fachinformationen/trans-fettsaeuren-und-die-gesundheit/'],
 whoFree:['WHO · Freie Zucker und Karies','https://www.who.int/news/item/04-03-2015-who-calls-on-countries-to-reduce-sugars-intake-among-adults-and-children'],
 dgeAcids:['DGE/ÖGE · Fettsäuren, Fußnote ag',materiaIndex.urls.D_sat],
 efAcids:['EFSA · Fettsäuren, Tabelle 2',materiaIndex.urls.E_carb],
 usAcids:['US-Ernährungsleitlinie · Fette',src.dgaSugar[1].split('#')[0]+'#page=4']
})
const qualitySources={
 Zucker:['dgeSugar','whoFree','efSugar','dgaSugar','energy'],
 Fettsäuren:['dgeAcids','dgeTrans','whoTransOrigin','whoDiet','efAcids','usAcids','energy']
}
const exampleEnergy=k=>choices('Tagesenergie im Beispiel (kcal)',k,[1600,2000,2400].map(n=>[n,fmt(n)]),2000)
const gramChoices=(title,key,list,value)=>choices(title,key,list.map(n=>[n,n+' g']),value)
const portionGrams=n=>n==null?'offen':n===0?'0 g':'≈ '+fmt(n,1)+' g'
function qualityEnd(i){
 const sugar=i===5,keys=qualitySources[sugar?'Zucker':'Fettsäuren']
 return `<div class="detailLinks small">${keys.map(k=>k==='energy'?link(src.energy[1],'DGE · Energie je Gramm'):cite(k)).join('')}</div>
 <div class="detailLinks">${jump(...macroExamples[i])}${sugar?jump('faq-suessstoffe','Süßstoffe und Zuckeraustauschstoffe'):jump(...omegaRoute)}${sugar?knowledgeLink('sugar','Fragen und Antworten · Freie Zucker'):knowledgeLink('sat','Fragen und Antworten · Gesättigte Fettsäuren')+knowledgeLink('trans','Fragen und Antworten · Transfettsäuren')+jump('vergleich-sat','Gesättigte Fettsäuren im internationalen Vergleich')}${jump('analyse-'+i,'Zur Analyse · '+name(i))}</div>`
}
const sugarFruit=[['F110100','Apfel'],['F110600','Apfelsaft']]
function breakfastSugar(fruit,grams){
 const parts=[['M141300',150],[sugarFruit[fruit][0],100],['S111000',grams]]
 const values=parts.map(([code,g])=>portionValues(12,[[code,'']],g)[0].value)
 if(values.some(v=>v==null))return null
 const [milk,apple,added]=values
 return {total:milk+apple+added,free:(fruit===1?apple:0)+added,added,milk,apple}
}
function sugarReading(fruit,grams,kcal){
 const values=breakfastSugar(fruit,grams)
 if(!values)return '<p>Für dieses Frühstück fehlt eine Zuckerangabe.</p>'
 const {total,free,added,milk,apple}=values
 const limit=macroGrams(5,kcal,10),lower=macroGrams(5,kcal,5)
 const row=(label,n,j)=>`<div class="qualityRow tone${j}"><div class="aePair"><b>${label}</b><span>${j===2?fmt(n)+' g':portionGrams(n)}</span></div><div class="qualityTrack" aria-hidden="true"><i style="width:${pct(100*n/total)}"></i></div></div>`
 return `<h3>Dein Beispielfrühstück</h3>
 ${row('Gesamtzucker',total,0)}${row('Davon frei',free,1)}${row('Davon zugesetzt',added,2)}
 <p class="small">Die volle Breite steht für ${portionGrams(total)} Gesamtzucker. Die freien Zucker sind im Gesamtzucker enthalten, zugesetzter Zucker in beiden.</p>
 <p>Der Joghurt liefert rund ${fmt(milk)} g natürlich enthaltenen Zucker. ${fruit===1?`Die ${fmt(apple)} g Zucker im Saft zählen auch ohne Zusatz zu den freien Zuckern.`:`Die ${fmt(apple)} g im ganzen Apfel zählen wie der Zucker im Naturjoghurt nur zum Gesamtzucker.`} ${grams?`Die ${grams} g Haushaltszucker zählen zu allen drei Angaben.`:'Du hast keinen Zucker zugesetzt.'}</p>
 <div class="qualityRef"><b>Freie Zucker pro Tag</b>
 <p>Bei ${fmt(kcal)} kcal empfehlen die WHO und die deutschen Fachgesellschaften <b>weniger als ${fmt(limit)} g</b> (unter 10 % der Tagesenergie). Dieses Frühstück allein liefert ${free?'rund '+fmt(share(free,5,kcal),1):'0'} % der Tagesenergie aus freien Zuckern.</p>
 <p class="small">Weniger als ${fmt(lower)} g pro Tag (unter 5 %) könnten zusätzlich vor Karies schützen. Die WHO spricht dafür eine bedingte Empfehlung aus. Die Datenlage ist schwächer.</p>
 <b>Zugesetzter Zucker pro Mahlzeit</b>
 <p>Die US-Leitlinie nennt höchstens 10 g je Mahlzeit. ${grams===10?'Mit 10 g erreichst du diesen Wert genau.':grams>10?`Du liegst ${grams-10} g darüber.`:'Du liegst darunter.'} Eine Mindestmenge gibt es nicht.</p></div>
 <p class="small">${jump('materia','Bundeslebensmittelschlüssel (BLS) 4.0')} · M141300 · ${sugarFruit[fruit][0]}${grams?' · S111000':''}</p>`
}
function sugarLesson(){
 return `<article class="read article mineralLesson qualityLesson" lang="de"><div class="faqTrail">${jump('quellen','Quellen')} › Lehrbeispiele › Zucker</div>
 <h1>${qualityExamples[5][1]}</h1>
 <p>„Davon Zucker“ auf der Packung umfasst alle Einfach- und Zweifachzucker. <b>Zugesetzter Zucker</b> kommt bei der Herstellung oder Zubereitung dazu. <b>Freie Zucker</b> umfassen zusätzlich den natürlichen Zucker in Honig, Sirup, Fruchtsaft und Saftkonzentrat.</p>
 <section class="chart mineralLab"><h2>150 g Naturjoghurt und …</h2>
 <p class="small">Wähle 100 g Apfelstücke oder 100 g reinen Apfelsaft zum ungesüßten Joghurt.</p>
 ${pick('Dazu gibt es','sugarFruit',sugarFruit.map(x=>x[1]),1)}
 ${gramChoices('Haushaltszucker zum Einrühren','sugarAdded',[0,5,10,15],5)}
 ${exampleEnergy('sugarEnergy')}
 <div id="sugarOutput" aria-live="polite">${sugarReading(1,5,2000)}</div></section>
 <h2>Warum fehlt dieser Vergleich in meiner Analyse?</h2>
 <p>Hier kenne ich die Zutaten und Mengen. Bei anderen Lebensmitteln kann ich aus dem Gesamtzucker allein weder freie noch zugesetzte Zucker berechnen. Im Atlas bleibt diese Aufteilung dann offen.</p>
 <p>Die EFSA konnte keine sichere Obergrenze ableiten. Sie rät, freie und zugesetzte Zucker im Rahmen einer ausgewogenen Ernährung möglichst gering zu halten. Für den Alltag kannst du etwa Wasser zum Frühstück trinken und den Apfel dazu essen.</p>
 ${qualityEnd(5)}</article>`
}

const fatChoices=[
 ['Q180000','Rapsöl','Rapsöl liefert vor allem einfach ungesättigte Fettsäuren. Verwende es zum Beispiel statt Butter zum Dünsten.'],
 ['H120100','Walnüsse','Walnüsse liefern vor allem mehrfach ungesättigte Fettsäuren. Du könntest zum Brot Walnüsse essen und dafür weniger Butter verwenden.'],
 ['C133000','Haferflocken','Haferflocken liefern vor allem Kohlenhydrate und enthalten Ballaststoffe. Hier tauschst du einen Teil des Fetts gegen Vollkorn.'],
 ['Q320000','Sonnenblumenöl','Das Öl in diesem Beispiel liefert viel Linolsäure. Ein spezielles Bratöl aus ölsäurereichen Sonnenblumenkernen kann anders zusammengesetzt sein.']
]
function butterSwap(option,grams){
 const butter=ensureFood(catalog.codes.Q630000)
 if(!(butter[3]>0))return null
 const kcal=Materia.contribution(grams,butter[3])
 const rows=[['Q630000','Butter'],fatChoices[option]].map(([code,label])=>{
  const portion=macroPortion(code,kcal,[13,14,15])
  if(!portion||portion.values.some(v=>v==null))return null
  return {code,label,...portion}
 })
 return rows.every(Boolean)?{kcal,rows}:null
}
function fattyReading(option,grams,kcal){
 const exchange=butterSwap(option,grams)
 if(!exchange)return '<p>Für diesen Vergleich fehlen Energie- oder Fettsäureangaben.</p>'
 const [a,b]=exchange.rows,scale=niceEnd(Math.max(...a.values,...b.values))
 const less=a.values[0]-b.values[0]
 const amount=(o,j)=>`<div class="qualityRow tone${j}"><div class="aePair"><b>${['Gesättigt','Einfach ungesättigt','Mehrfach ungesättigt'][j]}</b><span>${portionGrams(o.values[j])}</span></div><div class="qualityTrack" aria-hidden="true"><i style="width:${pct(100*o.values[j]/scale)}"></i></div></div>`
 const group=(o,label)=>`<div class="fatGroup"><h3>${label} ${o.label}</h3>${o.values.map((_,j)=>amount(o,j)).join('')}${axis(scale,'g')}</div>`
 return `<p class="small">Jeweils rund ${fmt(exchange.kcal,0)} kcal. Alle Balken zeigen Gramm pro Portion auf derselben Skala.</p>
 <div class="fatGroups">${group(a,grams+' g')}${group(b,portionGrams(b.grams))}</div>
 <p class="hint">Durch diesen Tausch nimmst du bei gleicher Energie rund <b>${fmt(less)} g weniger gesättigte Fettsäuren</b> auf. Ihr Anteil an der Tagesenergie sinkt damit um rund ${fmt(share(less,6,kcal))} Prozentpunkte.</p>
 <p>${fatChoices[option][2]}</p>
 <div class="qualityRef"><b>Gesättigte Fettsäuren pro Tag</b>
 <p>DGE/ÖGE, WHO und US-Leitlinie nennen höchstens 10 % der Tagesenergie. Bei ${fmt(kcal)} kcal entsprechen 10 % rund ${fmt(macroGrams(6,kcal,10))} g.</p>
 <b>Transfettsäuren pro Tag</b>
 <p>Die DGE und ÖGE empfehlen möglichst wenig und unter 1 %, die WHO höchstens 1 %. Bei ${fmt(kcal)} kcal entspricht 1 % rund ${fmt(macroGrams(6,kcal,1))} g.</p></div>
 <p class="small">${jump('materia','Bundeslebensmittelschlüssel (BLS) 4.0')} · ${a.code} und ${b.code}. Die drei Gruppen ergeben zusammen nicht zwingend das gesamte Fett.</p>`
}
const swapControls=['fatSwap','butterGrams','fatEnergy']
function updateSwap(){
 $('fatOutput').innerHTML=fattyReading(...swapControls.map(k=>+choice(k)))
}
function fattyLesson(){
 return `<article class="read article mineralLesson qualityLesson" lang="de"><div class="faqTrail">${jump('quellen','Quellen')} › Lehrbeispiele › Fettsäuren</div>
 <h1>${qualityExamples[6][1]}</h1>
 <p>Was kommt anstelle der Butter auf den Teller? Die WHO empfiehlt besonders, gesättigte durch mehrfach ungesättigte Fettsäuren zu ersetzen. Auch einfach ungesättigte Fette aus Pflanzen oder Kohlenhydrate aus Vollkorn kommen infrage.</p>
 <section class="chart mineralLab"><h2>Ein Tausch bei gleicher Energie</h2>
 ${gramChoices('Butter im Beispiel','butterGrams',[10,20,30],20)}
 ${pick('Stattdessen','fatSwap',fatChoices.map(x=>x[1]),0)}
 ${exampleEnergy('fatEnergy')}
 <div id="fatOutput" aria-live="polite">${fattyReading(0,20,2000)}</div></section>
 <h2>Warum kann Käse anders wirken als Butter?</h2>
 <p>Beide enthalten Milchfett. Auch die Art, wie Fett, Eiweiß und Calcium im Lebensmittel zusammenwirken, kann eine Rolle spielen. Diese Struktur nennt man <b>Lebensmittelmatrix</b>.</p>
 <p>In Studien lag das LDL-Cholesterin im Blut mit Käse im Mittel niedriger als mit Butter. In einem Versuch lag es mit mehr ungesättigten Fetten noch niedriger. Aus den Grammangaben oben kannst du weder deinen persönlichen LDL-Wert noch dein Herzinfarktrisiko ablesen.</p>
 <details class="kCites"><summary>Wie wurden Käse und Butter verglichen?</summary>
 <p>Sieben randomisierte Studien verglichen Ernährungsweisen mit gleicher Energie. Die Testmengen waren groß, im Mittel rund 135 g Käse oder 52 g Butter täglich. Mit Käse lag das LDL nach mindestens zwei Wochen im Schnitt um 0,19 mmol/l niedriger (95-%-Konfidenzintervall für die Differenz −0,27 bis −0,12 mmol/l). Die Studien hatten methodische Schwächen. ${readingLinks('matrixReview')}</p>
 <p>Eine dieser Studien verglich fünf Ernährungsweisen über je vier Wochen. Von 103 Erwachsenen mit viel Bauchfett und relativ niedrigem HDL-Cholesterin schlossen 92 mindestens eine Phase ab, 64 alle fünf. Auch andere Bestandteile der Mahlzeiten unterschieden sich. Die Milchwirtschaft war an der Finanzierung beteiligt. ${readingLinks('matrixTrial')}</p>
 <p>Ein Kommentar in <i>Nature Food</i> betont die Rolle des gesamten Lebensmittels und der Alternative. Er enthält keine eigenen Versuchsdaten. ${readingLinks('matrixComment')}</p>
 </details>
 <p>${jump('faq-samenoele','Was wissen wir über Pflanzenöle, LDL und Herzinfarkte?')}</p>
 ${oilExample()}
 <h2>Wo stecken Transfettsäuren?</h2>
 <p>Sie kommen natürlich in Milch und Fleisch von Wiederkäuern vor und können bei der industriellen Teilhärtung von Fetten entstehen. Die WHO rät, industrielle Transfette zu vermeiden. Achte bei verpackten Produkten auf den Hinweis „teilweise gehärtet“ in der Zutatenliste.</p>
 <p>Die WHO zählt für die Grenze von höchstens 1 % der Energie beide Quellen zusammen. Die DDG hält natürliche Transfette bei Typ-2-Diabetes für wahrscheinlich unproblematisch. Laut DGE ist der Unterschied im Risiko noch nicht abschließend geklärt. ${ddgSource(5,'Transfette')}</p>
 <p><b>Der Gesamtgehalt an Transfettsäuren bleibt offen.</b> Die Datenbasis des Atlas enthält dafür keinen Summenwert. Auch aus den übrigen Fettsäuren lässt er sich nicht berechnen.</p>
 <p>Die EFSA empfiehlt, gesättigte Fettsäuren und Transfettsäuren im Rahmen einer ausgewogenen Ernährung möglichst gering zu halten. Die Prozentangaben dienen der Vorbeugung. Sie markieren keine Schwelle, ab der das Risiko plötzlich steigt.</p>
 ${qualityEnd(6)}</article>`
}

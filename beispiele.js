
const saltBase=4.5
const lessons={
 4:['Was ändert sich mit 65?','Gesundes Beispielprofil · 70 kg, 175 cm · 60 g Protein täglich','Alter',40,85,1,64,'Jahre'],
 7:['Warum bewegt sich nur ein Marker?','Typ-2-Diabetes · 32 g Ballaststoffe täglich','Energie aus der Nahrung',1200,3200,50,2000,'kcal'],
 28:['Wann ist die Salzmenge zu hoch?',`Erwachsene · ${fmt(saltBase)} g Salzäquivalent aus Lebensmitteln pro Tag`,'Zusätzliches Salzäquivalent',0,4,.05,1,'g'],
 31:['Was sagt die Menge im Essen aus?','Gesunde Erwachsene · Unter UV-B-Licht kann die Haut selbst Vitamin D bilden. Der Regler erfasst nur Lebensmittel.','Aus Lebensmitteln pro Tag',0,30,1,5,'µg'],
 36:['Reichen 13 mg Eisen am Tag?','Weibliche Referenzgruppe · 40 Jahre · 13 mg Eisen täglich','Bezugsgruppe',1,3,1,1,'']
}
const ironLabels=['','Menstruation','Postmenopause','Vor der Menopause ohne Menstruation','Nach einer Geburt, nicht stillend']
function ironReading(){
 return `<section class="little"><h3>Was kommt im Körper an?</h3>
 <p>Zu Linsen passt zum Beispiel Paprika. Ihr Vitamin C fördert die Aufnahme von Nicht-Häm-Eisen. Phytat und Polyphenole, etwa in Tee oder Kaffee, können die Aufnahme hemmen. ${cite('ironFAQ')}</p>
 <p>Der Speiseplan allein belegt keinen Eisenmangel. Ob ein Präparat sinnvoll ist, sollte ärztlich geklärt werden. ${cite('eisenInfo')}</p>
 <div class="info top"><strong>Nach der Geburt · 16 mg pro Tag</strong><p>Die DGE/ÖGE nennt für Stillende und Nichtstillende denselben Wert zum Ausgleich der Verluste. Fußnote e legt keine feste Dauer fest. Wenn du nicht stillst, bleibt der persönliche Marker deshalb offen. Bei gewählter Stillzeit zeige ich 16 mg, in der Schwangerschaft 27 mg. ${cite('fe')}</p></div>
 <details class="fold top" open data-ref="ironWhy"><summary>Warum weichen die Zahlen ab?</summary><p>Die Quellen treffen unterschiedliche Annahmen zu den Verlusten und der Aufnahme im Darm. Bei der EFSA sollen 16 mg den Bedarf von 95 % der prämenopausalen Frauen decken. Die DGE/ÖGE führt eine eigene Spalte für die Zeit nach der Menopause. Das IOM beschreibt sie im Text. Die zusammengefasste US-Alterstabelle allein würde bei einer 40-Jährigen zu einer anderen Zuordnung führen.</p><p class="small">${cite('fe')} · ${cite('efFe')} · ${cite('iomFe')}</p></details>
 <details class="fold" data-ref="ironSafe"><summary>Wie ordnet die EFSA 40 mg pro Tag ein?</summary><p>Für Erwachsene bewertet die EFSA 40 mg Eisen täglich aus allen Quellen als sichere Zufuhr. Für eine tolerierbare Obergrenze reichten die Daten nicht. Der Wert ist kein Ziel. Oberhalb davon lässt sich das Risiko aus dieser Zahl allein nicht bestimmen. ${cite('efFeSafe')}</p></details></section>`
}
function ironExplanation(x,iom){
 if(x===3)return 'Ohne Menstruation vor der Menopause nennt die DGE/ÖGE in Fußnote d 11 mg. Die 13 mg liegen darüber. Für genau diese Situation weisen EFSA und IOM in den verwendeten Ableitungen keinen eigenen Wert aus. Beide Marker bleiben offen.'
 if(x===2)return 'Nach der Menopause liegen 13 mg zwischen den Empfehlungen. Die DGE/ÖGE nennt 14 mg, die EFSA 11 mg.'+(iom?' Das IOM nennt für die Postmenopause ausdrücklich 8 mg. Die reine Zuordnung nach dem Alter von 40 Jahren würde hier in die Irre führen.':'')
 return 'Bei Menstruation liegen 13 mg unter dem gemeinsamen Marker von DGE/ÖGE und EFSA bei 16 mg.'+(iom?' Das IOM nennt 18 mg. Dafür nehme ich in diesem Beispiel an, dass keine oralen Kontrazeptiva verwendet werden.':'')+' Wie verändert sich das Bild, wenn die Blutung ausbleibt?'
}
function lessonBadge(o){
 return badge(o.a,o.k==='salt'?'DGE':undefined)
}
function saltButtons(rs){
 const buttons=rs.slice().sort((a,b)=>a.x-b.x).map(o=>{
  const extra=+(o.x-saltBase).toFixed(2)
  return `<button type="button" class="pill" data-salt-extra="${extra}" aria-pressed="false">${fmt(o.x,2)} g</button>`
 }).join('')
 return `<div class="saltbuttons" role="group" aria-label="Tagesmenge direkt wählen"><span>Tagesmenge testen</span>${buttons}</div>`
}
function saltExplanation(val,rs){
 const [dge,who,ada]=rs
 const g=o=>fmt(o.x,2)+' g'
 if(val<who.x)return 'Die Tagesmenge liegt unter allen drei Markern. Die Angaben dienen der Begrenzung. Es besteht kein Anlass, bis zu einem Marker nachzusalzen.'
 if(val===who.x)return `Genau ${g(who)} erfüllen die WHO-Empfehlung nicht. Sie verlangt weniger als ${g(who)}. Die Menge liegt noch unter den Markern von ADA und DGE.`
 if(val<ada.x)return 'Die Tagesmenge liegt über dem WHO-Marker. Sie bleibt innerhalb der DGE-Orientierung und unter dem ADA-Marker für Menschen mit Diabetes.'
 if(val===ada.x)return `Genau ${g(ada)} entsprechen ${fmt(ada.sodiumMg,0)} mg Natrium. Die ADA empfiehlt weniger als diese Menge. Der WHO-Marker ist überschritten, die DGE-Orientierung noch eingehalten.`
 if(val<dge.x)return 'Die Tagesmenge liegt über den Markern von WHO und ADA, aber noch unter dem Orientierungswert der DGE.'
 if(val===dge.x)return `Genau ${g(dge)} liegen noch innerhalb der DGE-Orientierung. „Bis zu“ schließt den Marker ein. Die Werte von WHO und ADA sind überschritten.`
 return 'Die Tagesmenge liegt über allen drei Markern.'
}
function saltReading(rs){
 const ada=rs.find(o=>o.k==='ada')
 const source=link(src.blsdoc[1].split('#')[0]+'#page=20','BLS 4.0 · Salzberechnung, S. 20')
 return `<h3 class="top">Warum Salzäquivalent?</h3>
  <p>Der Regler erhöht das Salzäquivalent direkt. Bei einem Lebensmittel ermittelt der Bundeslebensmittelschlüssel diesen Wert aus dem Natriumgehalt. Natrium und Salz werden deshalb nur einmal gezählt. ${source}</p>
  <p>Die ADA empfiehlt bei Diabetes weniger als ${fmt(ada.sodiumMg,0)} mg Natrium pro Tag, sofern klinisch geeignet. Mit dem Faktor ${fmt(ada.saltFactor)} entspricht das weniger als ${fmt(ada.x,2)} g Salzäquivalent. ${cite('ada')}</p>`
}
function explore(i){
 const buttons=[...priority,8,0].map(k=>k===8?b12Link('Vitamin B12','pill'):`<button data-lesson="${k}" aria-pressed="${i===k}" class="pill ${k===i?'chosen':''}">${titles[k]}</button>`).join('')
 const lead=`<div class="overline">Beispiele · unabhängig von deiner Erfassung</div><div class="sourcebuttons">${buttons}</div>`
 if(i===0){showDialog(lead+`<h2>Zwei Ziele im Blick</h2><p>Beispiel · 78 Jahre, chronische Nierenkrankheit und Sarkopenie</p>`+clinical());return}
 const [q,detail,label,min,max,step,v,u]=lessons[i]
 showDialog(lead+`<h2>${q}</h2><p class="small">${detail}</p><div class="demo"><label for="exampleInput">${label}<output id="exampleOutput"></output></label>${i===36?`${choices('Eisengruppe','ironExample',[1,3,2].map(k=>[k,ironLabels[k]]),1)}<label class="check ironToggle"><input type="checkbox" id="showIom">IOM als dritte Perspektive anzeigen</label><a class="iomNote" href="#iom">Institute of Medicine (IOM) · USA und Kanada →</a>`:`<input id="exampleInput" type="range" min="${min}" max="${max}" step="${step}" value="${v}" data-id="${i}">`}${i===28?'<div id="saltControls"></div>':i===31?'<div id="vitDControls"></div>':''}<div id="exampleChart" aria-live="polite"></div></div><div id="exampleRead"></div>`)
 refreshLesson(i,v)
}
function lessonData(i,x,iom=false){
 const person={...defaults(),iron:1}
 if(i===4)person.age=x
 if(i===36)person.iron=x
 if(i===7)person.diabetes=true
 const val=({4:60,7:32,28:+(saltBase+x).toFixed(2),31:x,36:13})[i]
 const mx=({4:90,7:50,28:10,31:lessons[31][4],36:20})[i]
 const rs=tagged(i,i===7?x:2000,person,materiaLessonRules).filter(o=>iom||o.k!=='iomFe')
 let note
 if(i===4){
  const [dge,efsa,senior]=rs
  note=senior?
   `Die Zufuhr bleibt bei ${fmt(val)} g. Ab 65 Jahren berücksichtigt die DGE/ÖGE zusätzlich den Erhalt der körperlichen Funktion. Die EFSA behält ihren Referenzwert von ${fmt(efsa.x)} g bei.</p><p><strong>Eine Linie, zwei Aussagen.</strong> ${fmt(dge.x)} g sind bei der DGE/ÖGE ein Schätzwert. Die ESPEN empfiehlt älteren Menschen mindestens ${fmt(senior.x)} g bei diesem Gewicht. Erkrankungen, Ernährungszustand, Aktivität und Verträglichkeit beeinflussen die passende Menge.`:
   `Die beispielhafte Zufuhr von ${fmt(val)} g liegt über beiden Referenzwerten. Stelle das Alter auf 65 Jahre. Dann wechselt bei der DGE/ÖGE die Art des Referenzwerts und die geriatrische Perspektive der ESPEN kommt hinzu.`
  note+='</p><p>Der tatsächliche Proteinbedarf steigt nicht plötzlich am Geburtstag. Eine Zufuhr unter dem Schätzwert allein belegt keinen Proteinmangel.'
 }else if(i===7){
  const [easd,ada,ddg]=rs
  const difference=ada.x===easd.x?'EASD und ADA stimmen bei dieser Energiezufuhr überein. 32 g liegen unter dem gemeinsamen Marker.':
    val>=ada.x?'Die 32 g erreichen die ADA-Mindestmenge und liegen unter der Tagesangabe der EASD.':'Die 32 g liegen unter den Mindestmengen von ADA und EASD.'
  note=`${difference} Die ADA bezieht sich auf die Energie aus dem Essen. Die EASD nennt eine feste Tagesmenge.</p><p><strong>Was bedeuten die ${fmt(ddg.x)} g?</strong> Die DDG nennt sie als Orientierung für die Beratung. Für die genaue Menge ist die Evidenz gering. ${ddg.densityAmount===ddg.x?'Bei dieser Energiezufuhr passen Tagesangabe und Dichte genau zusammen.':'Tagesangabe und Dichte passen nur bei 2.000 kcal genau zusammen.'}</p><p class="small">Für DDG und EASD zeigt die Grafik jeweils die Tagesangabe. Die Dichte steht zum Vergleich darunter.`
 }else if(i===28){
  note=saltExplanation(val,rs)
 }else if(i===31){
  note=vitDExplanation(x,rs)
 }else note=ironExplanation(x,iom)
 return {val,mx,rs,note,iom}
}
// Gleiche Beträge teilen sich eine Position. Die Typen bleiben in der Liste getrennt.
function referenceMarks(rs,mx){
 const groups=new Map()
 for(const o of rs){
  if(!groups.has(o.x))groups.set(o.x,[])
  groups.get(o.x).push(o)
 }
 // Bei drei Positionen wechselt das mittlere Symbol die Seite.
 const positions=[...groups]
 if(positions.length>2)positions.sort(([a],[b])=>a-b)
 return positions.map(([value,items],j)=>{
  const symbols=items.map(o=>`<span style="color:${agencies[o.a][2]}">${agencies[o.a][1]}</span>`).join('')
  const types=[...new Set(items.map(o=>o.t))].join(' ')
  return `<i class="rmark ${types} ${j%2?'second':''}" style="color:${agencies[items[0].a][2]};left:${pct(100*value/mx)}"><b>${symbols}</b></i>`
 }).join('')
}
function lessonLabel(o,i){
 if(i===28)return {salt:'Orientierungswert',whosalt:'Erwachsene',ada:'Bei Typ-2-Diabetes'}[o.k]
 return o.k==='senior'?'Geriatrische Empfehlung':o.t==='min'?'Mindestmenge':kind[o.t]
}
function lessonChart(i,data){
 if(i===31)return vitDChart(data)
 const {val,mx,rs,note}=data
 const open=i===36&&rs.length===1?['E',...(data.iom?['N']:[])].map(a=>`<div class="refdemo"><span>${badge(a)} · keine eigene Angabe</span><b>offen</b></div>`).join(''):''
 const rows=rs.map(o=>`<div class="refdemo"><span>${lessonBadge(o)} · ${lessonLabel(o,i)}</span><b>${fmtRef(o,i)}</b>${smallBasis(i,o)}</div>`).join('')
 return `<div class="spread small"><span>${i===28?'Salzäquivalent insgesamt':'Beispielzufuhr'}</span><strong>${fmt(val,2)} ${unit(i)} pro Tag</strong></div><div class="track chartline lessontrack" aria-hidden="true"><i class="bar" style="width:${pct(100*val/mx)}"></i>${referenceMarks(rs,mx)}</div>${axis(mx,unit(i))}${rows}${open}<p class="top">${note}</p>`
}
function refreshLesson(i,x){
 const data=lessonData(i,x,i===36&&$('showIom').checked),{rs}=data
 $('exampleOutput').textContent=i===36?'':i===31?vitDUnits(x):fmt(x,2)+' '+lessons[i][7]
 if(i===31){
  const controls=$('vitDControls')
  if(!controls.childElementCount)controls.innerHTML=vitDButtons(rs)
  for(const button of controls.querySelectorAll('[data-vit-d]'))button.setAttribute('aria-pressed',String(+button.dataset.vitD===x))
  $('exampleInput').setAttribute('aria-valuetext',vitDUnits(x)+' pro Tag')
 }
 if(i===28){
  const controls=$('saltControls')
  if(!controls.childElementCount)controls.innerHTML=saltButtons(rs)
  for(const button of controls.querySelectorAll('[data-salt-extra]'))button.setAttribute('aria-pressed',String(+button.dataset.saltExtra===x))
  $('exampleInput').setAttribute('aria-valuetext',`${fmt(x,2)} g zusätzlich, insgesamt ${fmt(data.val,2)} g pro Tag`)
 }
 $('exampleChart').innerHTML=lessonChart(i,data)
 // Die Vitamin-D-Quellen bleiben beim Regeln konstant. Geöffnete Texte behalten ihren Fokus.
 if(i===31&&$('exampleRead').childElementCount)return
 const remember=new Set(Array.from($('exampleRead').querySelectorAll('details[open]'),d=>d.dataset.ref))
 $('exampleRead').innerHTML=`${i===28?saltReading(rs):i===31?vitDReading(rs):i===36?ironReading():i===7?`<p>Deine Darmbakterien verwerten manche Ballaststoffe. Für die Nährwertangabe zählen im Mittel 2 kcal pro Gramm. Dieser Beitrag ist in der Lebensmittelenergie bereits enthalten. ${cite('labelEnergy')}</p><p>Wie gut du Ballaststoffe verträgst, hängt auch von der Art ab. Bei Reizdarm können lösliche Fasern aus Hafer besser passen als Weizenkleie. ${cite('gutTolerance')} · ${jump('faq-darm','Darmbakterien und Ballaststoffe')}</p>`:i===4&&x<65?proteinVoice(true):''}<h3 class="top">Wie gut ist das belegt?</h3>${rs.map(o=>`<details class="fold" data-ref="${o.k}" ${remember.has(o.k)?'open':''}><summary>${lessonBadge(o)} · ${fmtRef(o,i)}</summary>${smallBasis(i,o)}${sourceLink(i,o)}${evidence(o,i)}</details>`).join('')}${i===4?`<p>${cite('foodPro')}</p>`:i===7?`<h3 class="top">Was kommt auf den Teller?</h3><p>Die DDG empfiehlt täglich verschiedene natürliche Quellen. Zum Beispiel liefern Haferflocken, Linsen, Gemüse und Obst unterschiedliche Ballaststoffe.</p>${ddgLink()}`:''}`
}


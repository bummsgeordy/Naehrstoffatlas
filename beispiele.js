
const lessons={
 4:['Was ändert sich mit 65?','Gesundes Beispielprofil · 70 kg, 175 cm · 60 g Protein täglich','Alter',40,85,1,64,'Jahre'],
 7:['Warum bewegt sich nur eine Marke?','Typ-2-Diabetes · 32 g Ballaststoffe täglich','Energie aus der Nahrung',1200,3200,50,2000,'kcal'],
 28:['Wie viel Salz kommt hinzu?','Allgemeiner Vergleich · 4,5 g Salz aus Lebensmitteln','Zusätzliches Speisesalz',0,4,.1,1,'g'],
 31:['Was bedeuten die zwei Linien?','Gesunde Erwachsene · nur Lebensmittel, keine Präparate','Vitamin D aus Lebensmitteln',0,30,1,5,'µg'],
 36:['Wann verändert sich der Vergleich?','Weibliche Referenzgruppe · 40 Jahre · 13 mg Eisen täglich','Bezugsgruppe',1,4,1,1,'']
}
const ironLabels=['','Menstruation','Postmenopause','Vor der Menopause ohne Menstruation','Nach einer Geburt, nicht stillend']
function explore(i){
 const buttons=[...priority,0].map(k=>`<button data-lesson="${k}" aria-pressed="${i===k}" class="pill ${k===i?'chosen':''}">${titles[k]}</button>`).join('')
 const lead=`<div class="overline">Beispiele · unabhängig von deiner Erfassung</div><div class="sourcebuttons">${buttons}</div>`
 if(i===0){showDialog(lead+`<h2>Zwei Ziele im Blick</h2><p>Beispiel · 78 Jahre, chronische Nierenkrankheit und Sarkopenie</p>`+clinical());return}
 const [q,detail,label,min,max,step,v,u]=lessons[i]
 showDialog(lead+`<h2>${q}</h2><p class="small">${detail}</p><div class="demo"><label for="exampleInput">${label}<output id="exampleOutput"></output></label>${i===36?`<select id="exampleInput" data-id="${i}">${ironLabels.slice(1).map((l,k)=>`<option value="${k+1}">${l}</option>`).join('')}</select>`:`<input id="exampleInput" type="range" min="${min}" max="${max}" step="${step}" value="${v}" data-id="${i}">`}<div id="exampleChart" aria-live="polite"></div></div><div id="exampleRead"></div>`)
 refreshLesson(i,v)
}
function refreshLesson(i,x){
 const person={...defaults(),iron:1}
 if(i===4)person.age=x
 if(i===36)person.iron=x
 if(i===7)person.diabetes=true
 const val=({4:60,7:32,28:4.5+x,31:x,36:13})[i]
 const mx=({4:90,7:50,28:10,31:110,36:20})[i]
 const rs=tagged(i,i===7?x:2000,person)
 const note=({
 4:x>=65?'Bei 70 kg ergeben sich aus dem DGE-Schätzwert 70 g. Die EFSA bleibt bei 58,1 g. Die zwei Gruppenwerte spannen keinen Zielbereich auf.':'Aus der DGE-Empfehlung ergeben sich bei 70 kg rechnerisch 56 g. Die EFSA liegt bei 58,1 g. Bewege das Alter über die Grenze von 65 Jahren.',
 7:`Die ADA nennt 14 g je 1.000 kcal. Bei ${fmt(x)} kcal sind das ${fmt(.014*x,2)} g. ${x===2500?'Beide Marken decken sich.':'Die Tagesangabe der EASD bleibt bei 35 g.'} Die EASD nennt ergänzend 4 g je 1.000 kJ.`,
 28:val<5?'Die Salzmenge liegt unter beiden Vergleichswerten.':val<=6?'Die WHO empfiehlt weniger als 5 g. Die deutsche Orientierung von bis zu 6 g ist noch eingehalten.':'Die Salzmenge überschreitet beide Orientierungen.',
 31:'Die DGE setzt fehlende Eigenbildung voraus. Die EFSA bewertet die langfristige Gesamtzufuhr einschließlich Präparaten. Die Fläche dazwischen ist kein Idealbereich. Aus diesem Beispiel lässt sich kein Vitamin-D-Status ablesen.',
 36:`Die Zufuhr bleibt gleich. Für die ausgewählte Gruppe zeigt die DGE ${rs[0].x} mg. Wie viel Eisen der Körper tatsächlich aufnimmt, ist damit nicht bestimmt.`
 })[i]
 const same=rs.length===2&&rs[0].x===rs[1].x
 $('exampleOutput').textContent=i===36?'':fmt(x)+' '+lessons[i][7]
 $('exampleChart').innerHTML=`<div class="spread small"><span>Beispielzufuhr</span><strong>${fmt(val,2)} ${unit(i)} pro Tag</strong></div><div class="track chartline lessontrack" aria-hidden="true"><i class="bar" style="width:${pct(100*val/mx)}"></i>${rs.map((o,j)=>`<i class="rmark ${o.t} ${j?'second':''}" style="color:${agencies[o.a][2]};left:${pct(100*o.x/mx)}"><b>${agencies[o.a][1]}</b></i>`).join('')}</div>${rs.map(o=>`<div class="spread refdemo"><span>${badge(o.a)} · ${kind[o.t]}</span><b>${fmtRef(o,i)}${smallBasis(i,o)}</b></div>`).join('')}<p class="top">${note}</p>`
 const remember=Array.from($('exampleRead').querySelectorAll('details')).map(d=>d.open)
 $('exampleRead').innerHTML=`<h3 class="top">Wie gut ist das belegt?</h3>${rs.map((o,j)=>`<details class="fold" ${remember[j]?'open':''}><summary>${badge(o.a)} · ${fmtRef(o,i)}</summary>${smallBasis(i,o)}${sourceLink(i,o)}${evidence(o,i)}</details>`).join('')}${i===4?`<p>${cite('foodPro')}</p>`:''}`
}


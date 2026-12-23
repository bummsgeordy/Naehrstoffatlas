function nutrient(i,s,base){
 let v=s.t[i],before=base.t[i],miss=s.gaps[i].size,prevMiss=base.gaps[i].size,band=[5,6].includes(i),selection=compareSet(i,s,base)
 const onTrack=o=>hasMark(o)
 const rs=selection.now.filter(onTrack),oldrefs=selection.was.filter(onTrack),r=rs[0]
 const safety=i===31&&selection.now.find(o=>o.t==='ul')
 const safetyLine=safety?`<button type="button" class="vitLimit" data-evidence="31" data-ref="${safety.k}"><strong>EFSA · Sicherheit</strong> ${fmtRef(safety,i)}<small>${originText(i,safety)} · kein Zielwert</small>${expert?`<small>${locator(i,safety)}</small>`:''}</button>`:''
 let mx=band?100:Math.max(v*1.1,before*1.1,...[...rs,...oldrefs].map(o=>o.x*(o.t==='ul'?1.09:1.43)),i===31?lessons[31][4]:1)
 function draw(u,old){
  const marks=old?oldrefs:rs
  let val=u.t[i],ratio=share(val,i,u.t[3]),missing=u.gaps[i].size
  let c=missing?'missing':old?'old':sim?'intake':r&&['max','lt'].includes(r.t)&&(val>r.x||r.t==='lt'&&val===r.x)?'above':r&&!band&&i!==31&&['point','min','pri'].includes(r.t)&&val>=r.x?'reach':''
  if(band&&!u.t[3])return '<div class="track" style="background:none"></div>'
  if(!marks.length&&!sim)return '<div class="noRef">Keine Marke</div>'
  return `<div class="track chartline" aria-hidden="true"><i class="bar ${c}" style="width:${pct(band?ratio:100*val/mx)}"></i>${band?marks.filter(o=>o.t==='band').map(o=>{
   const [,shape,color]=agencies[o.a]
   return `<i class="zone" style="left:${o.x[0]}%;width:${o.x[1]-o.x[0]}%;opacity:.9"></i><b class="midshape" style="left:${(o.x[1]+o.x[0])/2}%;color:${color}">${shape}</b>`
  }).join('')+referenceMarks(marks.filter(o=>o.t!=='band'),mx):referenceMarks(marks,mx)}${band?`<i class="spot" style="left:${pct(ratio)}"></i>`:''}</div>`
 }
 const showAmount=u=>{
  const {text,status}=amount(u,i)
  if(status)return text+(status==='Teilsumme'?'<small>Teilsumme</small>':'')
  return text+(band?'<small>'+(u.t[3]?fmt(share(u.t[i],i,u.t[3]))+' % Energie':'Anteil offen')+'</small>':'')
 }
 const note=({4:'Aminosäuren',5:'Zucker und Stärke',6:'Fettsäuren',7:'Löslich und unlöslich',29:'Folatäquivalente',31:'aus Lebensmitteln',37:'als Iodid'})[i]
 const lines=selection.now.filter(o=>o.t!=='ul').map(o=>{
  const previous=oldrefs.find(r=>r.k===o.k)
  return `<button type="button" class="refline" data-evidence="${i}" data-ref="${o.k}" title="Rechenweg und Fundstelle öffnen"><b style="color:${agencies[o.a][2]}">${agencies[o.a][1]}</b> ${previous&&sim&&fmtRef(previous,i)!==fmtRef(o,i)?fmtRef(previous,i)+' → ':''}${fmtRef(o,i)}<small>${agencies[o.a][0]} · ${o.t==='ul'?'Obergrenze gesamt':o.t==='min'?(o.a==='D'?'Richtwert':'Mindestmenge'):o.t==='max'?'Orientierung':o.t==='lt'?'Begrenzung':kind[o.t]}</small>${smallBasis(i,o)}${expert?`<small class="where">${locator(i,o)}</small>`:''}</button>`}).join('')
 const all=refs(i,s.t[3])
 const problem=all.some(o=>o.t==='lt'?v>=o.x:['max','ul'].includes(o.t)&&v>o.x)
 const status=scope(i) || (i===31?'Eigenbildung unbekannt':'')
 const context=i===36&&!p.sex&&p.age<65&&!unavailable()?`<div class="little">${pick('Bezugsgruppe für Eisen','iron',['Noch offen','Menstruation','Postmenopause','Keine Menstruation vor der Menopause','Nach einer Geburt'],p.iron)}${p.age<25&&p.iron===2?'<p class="hint">Für diese Kombination ist in der verwendeten Tabelle kein eigener Wert ausgewiesen.</p>':''}<p class="small">Für menstruierende Erwachsene der weiblichen Referenzgruppe gelten 16 mg, nach der Menopause 14 mg. Ohne Menstruation vor der Menopause sind es 11 mg. Nach einer Geburt nennt die DGE 16 mg ohne feste Dauer. Die persönliche Marke bleibt dann offen. Bei fehlender Blutung vor der Menopause gibt es hier nur eine DGE/ÖGE-Marke.</p></div>`:i===39&&!unavailable()?`<div class="little">${pick('Phytatzufuhr','phytate',['Unbekannt','Niedrig','Mittel','Hoch'],p.phytate)}<p class="small">Je nach Phytatzufuhr nennt die DGE ${p.sex?'11, 14 oder 16':'7, 8 oder 10'} mg. Phytat kommt zum Beispiel in Vollkorn und Hülsenfrüchten vor. Die Ernährungsform allein entscheidet die Stufe nicht.</p></div>`:''
 const msg=unavailable()?'':p.diabetes&&[4,5,6,7,28,40].includes(i)?({7:'Die EASD nennt eine Mindestmenge, die DDG einen Beratungswert mit geringer Evidenz für die genaue Zahl. Die ADA-Marke folgt der Energie aus der Nahrung.',28:'Die ADA gibt Natrium an. Hier wird der Wert mit dem BLS-Faktor 2,5 in Salzäquivalente umgerechnet.',40:'Natrium und Kochsalz sind zwei Sichtweisen auf dieselbe Zufuhr und werden nicht addiert.'})[i]||'':extraMeaning[i]||meaning[i-3]||''
 return `<details id="nut${i}" class="row ${sim?'paired':''}" ${openRows.includes(i)?'open':''}><summary><span class="nm">${name(i)}${note?'<small>'+note+'</small>':''}${status?`<small class="status">${status}</small>`:''}</span><span class="amt">${sim?`<span class="was">${showAmount(base)}</span>`:''}${showAmount(s)}</span><span class="tracks">${sim?draw(base,true):''}${draw(s,false)}</span><span class="goal">${lines||'Offen'}${problem?'<small class="amber">'+(i===28&&v<=6&&!p.diabetes?'WHO · unter 5 g · ':'')+'Grenze beachten</small>':''}${all.some(o=>o.a==='D')&&!all.some(o=>o.a==='E')?'<small>EFSA · '+(i===3?'Keine passende Alters- oder Aktivitätsgruppe':i===36&&p.age>=65?'11 mg bei Postmenopause. Das Alter allein reicht für die Zuordnung nicht aus.':'Keine passende Bezugsgruppe')+'</small>':''}</span>${safetyLine}${i===4&&authorApplies()?proteinSummary():''}${otherValues(i,all)}</summary>
 <div class="rowbody">${priority.includes(i)?`<div class="learn"><button class="none" data-lesson="${i}">Beispiel ausprobieren ${icon('go')}</button>${rs.length||clash()&&i===4||i===36&&!unavailable()?'<button class="btn" data-evidence="'+i+'">Evidenz &amp; Quellen</button>':''}</div>`:''}${sim?`<p class="hint little">Simulation · ${difference(s,base,i)} gegenüber der Erfassung. Untergruppen zeigen die Simulation.</p>`:''}${why(i)?`<p class="hint little">${why(i)}</p>`:''}${msg?`<p>${msg}</p>`:''}${i===31?vitDLink():''}${context}${p.diabetes&&!unavailable()&&ddgRows[i]?`<p><button class="none" data-ddg-read="${i}">DDG 2025 · ${name(i)} ${icon('go')}</button></p>`:''}
 ${miss?`<p class="hint note little">Nicht quantifizierbar für ${[...s.gaps[i]].join(', ')}. Nur bekannte Mengen zählen.</p>`:''}
 ${i===28&&(miss||sim&&prevMiss)?'<p class="small">Der BLS berechnet Salz aus Natrium. Wenn für Natrium keine Menge vorliegt, bleibt auch der Salzbeitrag offen.</p>':''}
 ${i===4?`<div class="links top">${special()?'':jump('protein','Protein verstehen '+icon('go'),'btn')}${cite('foodPro')}</div>`:i===10&&!special()?`<div class="top">${jump('calcium','Calcium verstehen · eigenes Rechenbeispiel '+icon('go'),'btn')}</div>`:''}
 ${materiaRows[i]&&!unavailable()&&all.some(o=>o.a==='D')?`<p>${jump('vergleich-'+materiaRows[i],name(i)+' im internationalen Vergleich · Beispiel mit 40 Jahren '+icon('go'))}</p>`:''}
 <p>${knowledgeLink(i===3?'energy':materiaRows[i],'Evidenz und Risiken · '+name(i)+' '+icon('go'))}</p>
 ${i===8?b12AnalysisLink(s,base):''}
 ${subDetails(i,s)}<div class="top">${fold('Welche Lebensmittel tragen dazu bei?',contributions(i,s.items,s.daysCount),'parts'+i)}</div>
 ${clash()&&i===4?'<button class="btn" data-clinical="1">Warum bleibt das Ziel offen?</button>':''}${selection.now.filter(o=>o.t!=='ul').map(o=>`<div class="rulecard"><button class="none" data-evidence="${i}" data-ref="${o.k}">${badge(o.a)} · ${kind[o.t]}</button><p class="small">${o.note||'Allgemeiner Vergleich für die gewählte Referenzgruppe.'} ${cite(o.k)}</p>${selection.reasons[o.k]?'<small>Warum diese Marke? '+selection.reasons[o.k]+'</small>':''}</div>`).join('')}${!rs.length&&!unavailable()?cite(p.diabetes&&[4,5,6].includes(i)?'easd':key(i)):''}</div></details>`
}


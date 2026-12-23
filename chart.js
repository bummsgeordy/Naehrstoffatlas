function nutrient(i,s,base){
 const v=s.t[i],before=base.t[i],miss=s.gaps[i].size,prevMiss=base.gaps[i].size,band=[5,6].includes(i),selection=compareSet(i,s,base)
 const all=refs(i,s.t[3]),expandedRefs=moreOpen(i),extras=comparisonExtras(i,all)
 const extrasCount=extras.length+all.filter((o,n)=>n&&['W','N'].includes(o.a)&&!hiddenSources.has(o.a)).length
 const personal=preference(i)
 const referenceList=arr=>[...arr.filter(o=>o.t!=='ul'&&o.t!=='context'),...(expandedRefs?extras.filter(o=>!o.noMark):[]),...(personal?[personal]:[])]
 const rs=referenceList(selection.now),oldrefs=referenceList(selection.was),r=selection.now.find(hasMark)
 const safety=selection.now.find(o=>o.t==='ul')
 const safetyLine=safety?`<button type="button" class="vitLimit" data-evidence="31" data-ref="${safety.k}">Sicherheitsgrenze · ${fmtRef(safety,i)} (EFSA)</button>`:''
 const mx=band?100:Math.max(v*1.1,before*1.1,...[...rs,...oldrefs].flatMap(o=>[o.x].flat().map(x=>x*1.23)),i===31?lessons[31][4]:1)
 function draw(u,old){
  const marks=old?oldrefs:rs
  const val=u.t[i],ratio=share(val,i,u.t[3]),missing=u.gaps[i].size
  const empty=u.manual&&!u.provided.has(i)||!u.manual&&missing&&!u.items.some(([k,g])=>g>0&&ensureFood(k)[i]!=null)
  const validBar=!empty&&(!band||u.t[3]>0)
  const c=missing?'missing':old?'old':sim?'intake':r&&['max','lt'].includes(r.t)&&(val>r.x||r.t==='lt'&&val===r.x)?'above':r&&!band&&i!==31&&['point','min','pri'].includes(r.t)&&val>=r.x?'reach':''
  if(!marks.length&&!sim)return '<div class="noRef">Keine Marke</div>'
  return `<div class="track chartline" aria-hidden="true">${validBar?`<i class="bar ${c}" style="width:${pct(band?ratio:100*val/mx)}"></i>`:''}${plotGuides(marks,mx)}${band&&validBar?`<i class="spot" style="left:${pct(ratio)}"></i>`:''}</div>`
 }
 const showAmount=u=>{
  const {text,status}=amount(u,i)
  if(status)return text+(status==='Teilsumme'?'<small>Teilsumme</small>':'')
  return text+(band?'<small>'+(u.t[3]?fmt(share(u.t[i],i,u.t[3]))+' % Energie':'Anteil offen')+'</small>':'')
 }
 const note=expert?(wider[i]?.[3].join(' + ')||({4:'Aminosäuren',5:'Zucker und Stärke',6:'Fettsäuren',7:'Löslich und unlöslich',29:'Folatäquivalente',31:'aus Lebensmitteln',37:'als Iodid'})[i]):''
 const goals=selection.now.filter(o=>o.t!=='ul').map(o=>compactGoal(i,o,oldrefs.find(r=>r.k===o.k))).join('')
 const problem=(!s.manual||s.provided.has(i))&&all.some(o=>o.t==='lt'?v>=o.x:['max','ul'].includes(o.t)&&v>o.x)
 const status=scope(i)||(i===31?'Eigenbildung unbekannt':'')
 const extraControls=extrasCount?`<button type="button" class="expandRefs" data-more="${i}" aria-expanded="${expandedRefs}" aria-controls="more${i}">${expandedRefs?'Weniger Empfehlungen':'Weitere Empfehlungen ('+extrasCount+')'}</button>`:''
 const goalLinks=`<span class="goal">${goals||'Offen'}${personal?compactGoal(i,personal):''}<span id="more${i}" class="moreTargets" ${expandedRefs?'':'hidden'}>${expandedRefs?extras.map(o=>compactGoal(i,o)).join(''):''}</span>
 ${problem?'<small class="amber">'+(i===28&&v<=6&&!p.diabetes?'WHO · unter 5 g · ':'')+'Grenze beachten</small>':''}
 ${extraControls}${safetyLine}</span>`
 const context=i===36&&!p.sex&&p.age<65&&!unavailable()?`<div class="little">${ironChoice()}${p.age<25&&p.iron===2?'<p class="hint">Für diese Kombination ist in der verwendeten Tabelle kein eigener Wert ausgewiesen.</p>':''}<p class="small">Für menstruierende Erwachsene der weiblichen Referenzgruppe gelten 16 mg, nach der Menopause 14 mg. Ohne Menstruation vor der Menopause sind es 11 mg. Nach einer Geburt nennt die DGE 16 mg ohne feste Dauer. Die persönliche Marke bleibt dann offen. Bei fehlender Blutung vor der Menopause gibt es hier nur eine DGE/ÖGE-Marke.</p></div>`:i===39&&!unavailable()?`<div class="little">${phytateChoice()}<p class="small">Je nach Phytatzufuhr nennt die DGE ${p.sex?'11, 14 oder 16':'7, 8 oder 10'} mg. Phytat kommt zum Beispiel in Vollkorn und Hülsenfrüchten vor. Die Ernährungsform allein entscheidet die Stufe nicht.</p></div>`:''
 const msg=unavailable()?'':fieldHint[i]||(p.diabetes&&[4,5,6,7,28,40].includes(i)?({7:'Die EASD nennt eine Mindestmenge, die DDG einen Beratungswert mit geringer Evidenz für die genaue Zahl. Die ADA-Marke folgt der Energie aus der Nahrung.',28:'Die ADA gibt Natrium an. Hier wird der Wert mit dem BLS-Faktor 2,5 in Salzäquivalente umgerechnet.',40:'Natrium und Kochsalz sind zwei Sichtweisen auf dieselbe Zufuhr und werden nicht addiert.'})[i]||'':extraMeaning[i]||meaning[i-3]||'')
 return `<details id="nut${i}" class="row ${sim?'paired':''}" ${openRows.includes(i)?'open':''}><summary><span class="nm">${name(i)}${note?'<small>'+note+'</small>':''}${status?`<small class="status">${status}</small>`:''}</span><span class="amt">${sim?`<span class="was">${showAmount(base)}</span>`:''}${showAmount(s)}</span><span class="tracks">${sim?draw(base,true):''}${draw(s,false)}</span>${goalLinks}</summary>
 <div class="rowbody">${priority.includes(i)?`<div class="learn"><button class="none" data-lesson="${i}">Beispiel ausprobieren ${icon('go')}</button>${rs.length||clash()&&i===4||i===36&&!unavailable()?'<button class="btn" data-evidence="'+i+'">Evidenz &amp; Quellen</button>':''}</div>`:''}${sim?`<p class="hint little">Simulation · ${difference(s,base,i)} gegenüber der Erfassung. Untergruppen zeigen die Simulation.</p>`:''}${why(i)?`<p class="hint little">${why(i)}</p>`:''}${msg?`<p>${msg}</p>`:''}${i===31?vitDLink():''}${i===3&&all.length===1?'<p>EFSA · Keine passende Alters- oder Aktivitätsgruppe</p>':''}${i===36&&p.age>=65&&!p.sex&&!unavailable()?'<p>EFSA · 11 mg bei Postmenopause. Das Alter allein reicht für die Zuordnung nicht aus.</p>':''}${context}${p.diabetes&&!unavailable()&&ddgRows[i]?`<p><button class="none" data-ddg-read="${i}">DDG 2025 · ${name(i)} ${icon('go')}</button></p>`:''}
 ${miss&&!wider[i]?.[3]?.length&&wider[i]?'':miss?`<p class="hint note little">Nicht quantifizierbar für ${[...s.gaps[i]].join(', ')}. Nur bekannte Mengen zählen.</p>`:''}
 ${i===28&&(miss||sim&&prevMiss)?'<p class="small">Der BLS berechnet Salz aus Natrium. Wenn für Natrium keine Menge vorliegt, bleibt auch der Salzbeitrag offen.</p>':''}
 ${i===4?`<div class="links top">${special()?'':jump('protein','Protein verstehen '+icon('go'),'btn')}${cite('foodPro')}</div>`:i===10&&!special()?`<div class="top">${jump('calcium','Calcium verstehen · eigenes Rechenbeispiel '+icon('go'),'btn')}</div>`:''}
 ${atlasRows[i]&&!unavailable()&&all.length?`<p>${jump('vergleich-'+atlasRows[i],name(i)+' im internationalen Vergleich · Beispiel mit 40 Jahren '+icon('go'))}</p>`:''}
 <p>${knowledgeLink(i===3?'energy':atlasRows[i],'Evidenz und Risiken · '+name(i)+' '+icon('go'))}</p>
 ${i===8?b12AnalysisLink(s,base):''}
 ${s.manual?`<p class="small">${s.provided.has(i)?'Manuell eingetragener Tageswert. Einzelne Lebensmittel sind nicht zugeordnet.':'Für diesen Nährstoff fehlt eine Angabe. Die Referenzen bleiben davon unabhängig.'}</p>`:`${subDetails(i,s)}<div class="top">${fold('Welche Lebensmittel tragen dazu bei?',contributions(i,s.items,s.daysCount),'parts'+i)}</div>`}
 ${personal?proteinVoice():''}${(i===7||i===30)&&expandedRefs&&extras.length?`<p>${preventionTopics[atlasRows[i]]} ${cite('whoDiet')}</p>`:''}
 ${clash()&&i===4?'<button class="btn" data-clinical="1">Warum bleibt das Ziel offen?</button>':''}${selection.now.filter(o=>o.t!=='ul').map(o=>`<div class="rulecard"><button class="none" data-evidence="${i}" data-ref="${o.k}">${badge(o.a)} · ${kind[o.t]}</button>${smallBasis(i,o)}${expert?sourceLink(i,o):''}<p class="small">${o.note||'Allgemeiner Vergleich für die gewählte Referenzgruppe.'} ${cite(o.k)}</p>${selection.reasons[o.k]?'<small>Warum diese Marke? '+selection.reasons[o.k]+'</small>':''}</div>`).join('')}${!rs.length&&!unavailable()?cite(p.diabetes&&[4,5,6].includes(i)?'easd':key(i)):''}</div></details>`
}


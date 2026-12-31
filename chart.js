function nutrient(i,s,base,parts=null){
 const v=s.t[i],before=base.t[i],miss=s.gaps[i].size,prevMiss=base.gaps[i].size,band=[5,6].includes(i),selection=compareSet(i,s,base)
 if(!expert)compactSelection(i,selection,s,base)
 const conflict=conflictFor(i),partial=incompleteLog(),between=betweenMinimums(selection.now,s,i)
 const all=goalSources(i,completeEnergy(s)),expandedRefs=moreOpen(i),extras=comparisonExtras(i,all)
 const extrasCount=extras.length+all.filter((o,n)=>n&&!(compareGoals&&i===4&&['sport','protein'].includes(o.k))&&!visibleReference(o,n,false)&&!hiddenSources.has(o.a)).length
 const personal=preference(i)
 const referenceList=arr=>[...arr.filter(o=>o.t!=='ul'&&o.t!=='context'),...(expandedRefs?extras.filter(o=>!o.noMark):[]),...(personal?[personal]:[])]
 const rs=referenceList(selection.now),oldrefs=referenceList(selection.was),r=selection.now.find(hasMark)
 const safety=selection.now.find(o=>o.t==='ul')
 const safetyLine=limitView(i,s,safety)
 const mx=band?100:niceEnd(Math.max(v*1.1,before*1.1,...[...rs,...oldrefs].flatMap(o=>[o.x].flat().map(x=>x*1.23)),i===31?lessons[31][4]:.01))
 const moved=movement(s,base,i)
 const reason=missingGuide(i,rs)
 const noAxis=!rs.length&&!before&&!v
 const gapText=gapInfo(i,s)
 function draw(u,old){
  const marks=old?oldrefs:rs
  const val=u.t[i],ratio=share(val,i,completeEnergy(u),u),missing=u.gaps[i].size
  const empty=u.manual&&!u.provided.has(i)||!u.manual&&!suppInTotals(u,i)&&missing&&!u.items.some(([k,g])=>g>0&&ensureFood(k)[i]!=null)
  const validBar=!empty&&(!band||!missing&&completeEnergy(u)>0)
  const c=missing||partial?'missing':old?'old':sim?'intake':r&&['max','lt'].includes(r.t)&&(val>r.x||r.t==='lt'&&val===r.x)?'above':r&&!band&&i!==31&&!(i===4&&(muscleFocus()||highTraining(p)))&&['point','min','pri'].includes(r.t)&&val>=r.x?'reach':''

  return `<div class="track chartline" aria-hidden="true">${validBar?`<i class="bar ${c}" style="width:${pct(band?ratio:100*val/mx)}"></i>`:''}${plotGuides(marks,mx)}${band&&validBar?`<i class="spot" style="left:${pct(ratio)}"></i>`:''}</div>`
 }
 const showAmount=u=>{
  const text=shownAmount(u,i),{status}=amount(u,i)
  if(status)return text+(status==='Teilsumme'?'<small>Teilsumme</small>':'')
  return text+(band?'<small>'+(completeEnergy(u)?'≈ '+fmt(share(u.t[i],i,completeEnergy(u),u),0)+' E%':'Anteil offen')+'</small>':'')
 }
 const note=i===61?'Docosahexaensäure':i===62?'Nur manuelle Angabe':(wider[i]?.[3].join(' + ')||({4:'Aminosäuren',5:'Zucker und Stärke',6:'Fettsäuren',7:'Löslich und unlöslich',29:'Folatäquivalente',31:suppInTotals(s,31)?'Essen und Zusätze':'aus Lebensmitteln',37:'als Iodid'})[i])||''
 const targets=selection.now.filter(o=>o.t!=='ul')
 const goals=targets.slice(expert?0:1).filter(o=>expert||i!==60||o.x!==targets[0].x).map(o=>compactGoal(i,o,oldrefs.find(r=>r.k===o.k))).join('')
 const problem=(!s.manual||s.provided.has(i))&&all.some(o=>o.t==='lt'?v>=o.x:['max','ul'].includes(o.t)&&v>o.x)
 const status=conflict?scope(i):p.lowIntake&&!(i===4&&clash())?'':scope(i)||(i===31?'körpereigene Produktion variabel':'')
 const moreLabel=expandedRefs?'Weniger Empfehlungen':'Weitere Empfehlungen ('+extrasCount+')'
 const extraControls=expert&&extrasCount?`<button type="button" class="expandRefs" data-more="${i}" aria-expanded="${expandedRefs}" aria-controls="more${i}" aria-label="${moreLabel}"><span>${expandedRefs?'Weniger':'Weitere'}<span class="moreTerm"> Empfehlungen</span>${expandedRefs?'':' ('+extrasCount+')'}</span></button>`:''
 const primary=`<span class="orientation">${conflict?`<button type="button" class="none" data-evidence="${i}">Beide Empfehlungen ansehen</button>`:targets.length?compactGoal(i,targets[0],null,true):'<small>offen</small>'}</span>`
 const goalLinks=`<span class="goal">${goals}<span id="more${i}" class="moreTargets" ${expandedRefs?'':'hidden'}>${expandedRefs?extras.map(o=>compactGoal(i,o)).join(''):''}</span>
 ${excessNotes(s,i).length?'<small class="amber">'+(week&&!manual?'Einzeltag über Obergrenze':'Obergrenze überschritten')+'</small>':problem?'<small class="amber">'+(i===28&&v<=6&&!p.diabetes?'WHO · unter 5 g · ':'')+'Grenze beachten</small>':''}
 ${extraControls}${safetyLine}</span>`
 const context=i===36&&!p.sex&&p.age<65&&!unavailable()?`<div class="little">${ironChoice()}${p.age<25&&p.iron===2?'<p class="hint">Für diese Kombination ist in der verwendeten Tabelle kein eigener Wert ausgewiesen.</p>':''}<p class="small">Für menstruierende Erwachsene der weiblichen Referenzgruppe gelten 16 mg, nach der Menopause 14 mg. Ohne Menstruation vor der Menopause sind es 11 mg. Nach einer Geburt nennt die DGE 16 mg ohne feste Dauer. Der persönliche Marker bleibt dann offen. Bei fehlender Blutung vor der Menopause gibt es hier nur einen DGE/ÖGE-Marker.</p></div>`:i===39?zincContext(completeEnergy(s)):''
 const msg=unavailable()?'':(p.diabetes&&[4,5,6,7,28,40].includes(i)?({7:(incompleteLog()||!completeEnergy(s))?'Für die Empfehlung der ADA brauche ich die gesamte Energie aus dem Essen. Solange Angaben fehlen, lasse ich die Umrechnung auf den Tag offen.':'Die EASD nennt eine Mindestmenge, die DDG einen Beratungswert mit geringer Evidenz für die genaue Zahl. Der ADA-Marker folgt der Energie aus der Nahrung.',28:'Die ADA gibt Natrium an. Hier wird der Wert mit dem BLS-Faktor 2,5 in Salzäquivalente umgerechnet.',40:'Natrium und Kochsalz sind zwei Sichtweisen auf dieselbe Zufuhr und werden nicht addiert.'})[i]||'':'')
 return `<div id="nut${i}" class="row ${sim?'paired':''} ${moved?'shifted':''}" ${openRows.includes(i)?'data-open':''}><div class="nutHead"><button type="button" class="nm" aria-describedby="intake${i}" aria-expanded="${openRows.includes(i)}" aria-controls="nutBody${i}">${rowName(i)}${note?'<small class="alias">'+note+'</small>':''}${status?`<small class="status">${status}</small>`:''}</button><span id="intake${i}" class="amt">${sim?`<span class="was">${showAmount(base)}</span>`:''}${showAmount(s)}${moved}</span><button type="button" class="tracks" data-bar="${i}" ${noAxis?'hidden':''}><span class="visuallyHidden">${rowName(i)} im Vergleich erklären · Skala </span>${noAxis?'':(sim?draw(base,true):'')+draw(s,false)+axis(mx,band?'E%':i===29?'µg FÄ':i===31?'µg · '+fmt(mx*40,0)+' I.E.':unit(i))}</button>${primary}<span class="supplement">${personal?compactGoal(i,personal):''}</span>${goalLinks}</div>
 <div class="rowbody" id="nutBody${i}" ${openRows.includes(i)?'':'hidden'}>${trialButton(i)}${!s.manual&&!conflict?subDetails(i,s):''}${!targets.length&&reason&&!conflict?`<p class="small">${reason}</p>`:''}${i===4&&muscleFocus()&&suitable()&&!conflict?`<p class="hint small">Ob du Muskeln aufbaust, hängt auch vom Krafttraining ab. Die Balken zeigen, wie viel Eiweiß du isst. ${jump('protein-sport','Training und Protein verstehen')}</p>`:''}${conflict?conflictEvidence(i):between?`<p class="hint small">${between} ${jump('faq-ziele','Warum zwei Empfehlungen?')}</p>`:''}${p.stage&&i===3?'<p class="rowFact">Die Energie aus deinem Protokoll und der Bedarf können voneinander abweichen. Dein Gewicht verändert sich in dieser Phase aus mehreren Gründen.</p>':p.stage===1&&i===41?`<p class="rowFact">Vitamin A ist wichtig für die Entwicklung des Kindes. Meide in der Schwangerschaft Leber und Leberprodukte wegen des hohen Retinolgehalts. Möhren liefern eine Vorstufe. ${cite('aLimit')}</p>`:i===61?'<p class="rowFact">Docosahexaensäure (DHA) ist eine Omega-3-Fettsäure aus fettreichem Fisch und Mikroalgen.</p>':i===62?'<p class="rowFact">Koffein aus allen Getränken und Speisen zusammen.</p>':rowIntro(i)}${sim?`<p class="hint little">Vorschau · ${changeText(s,base,i)} gegenüber der Erfassung. Untergruppen zeigen die Vorschau.</p>`:''}${why(i)?`<p class="hint little">${why(i)}</p>`:''}${msg?`<p>${msg}</p>`:''}${i===31?vitDLink():''}${i===3&&all.length===1?'<p>EFSA · Keine passende Alters- oder Aktivitätsgruppe</p>':''}${i===36&&p.age>=65&&!p.sex&&!unavailable()?'<p>EFSA · 11 mg bei Postmenopause. Das Alter allein reicht für die Zuordnung nicht aus.</p>':''}${context}${expert&&p.diabetes&&!unavailable()&&ddgRows[i]?`<p><button class="none" data-ddg-read="${i}">DDG 2025 · ${name(i)} ${icon('go')}</button></p>`:''}
 ${suppRowDetail(s,i)}${modelContribution(i,parts)}${correctionNotice(i,s)}
 ${gapText?`<p class="hint note little">${gapText} ${jump('faq-luecken','Was bedeutet das?')}</p>`:''}
 ${i===28&&(miss||sim&&prevMiss)?'<p class="small">Der BLS berechnet Salz aus Natrium. Wenn für Natrium keine Menge vorliegt, bleibt auch der Salzbeitrag offen.</p>':''}
 <div class="detailLinks">
 ${i===3?jump('faq-dichte','100 kcal im Vergleich'):i===7?jump('faq-darm','Ballaststoffe und Darmbakterien'):''}
 ${i===60||i===61||i===6?jump(...omegaRoute):''}
 ${i===4&&modelEligible(p)?jump(...weightRoute):''}
 ${i===4?jump(...faqOrigins.faqMeat)+jump(...faqOrigins.faqCreatine):i===5?jump(...faqOrigins.faqSweet):''}
 ${[11,31,47,49,60].includes(i)?jump('wissen-praeparate','Präparate und Wechselwirkungen'):''}
 ${i===4?jump('protein','Protein im Nährstoffatlas · Bedarf und Grundlagen')+link(src.foodPro[1],'Foodie · Zwei Lebensmittel und ihre Aminosäuren im Detail vergleichen'):[10,11].includes(i)?mineralLink(i):[30,53].includes(i)?kpLink(i)+renalLink(i):[44,45,51].includes(i)?kcLink(i):[55,56].includes(i)?traceLink(i):macroExamples[i]?jump(...macroExamples[i])+jump(...qualityExamples[i]):elementExamples[i]?elementLink(i):i===42||Object.hasOwn(vitaminFoods,i)?vitaminLink(i):[40,59].includes(i)?fluidLink(i):[9,29].includes(i)?jump(i===9?'beispiel-b2':'beispiel-folat',i===9?'Vitamin B2 im Wochenplan':'Folat und Folsäure im Wochenplan'):''}
 ${i===29?jump(...folPregnancyRoute):i===37?iodineLink()+jump(...iodinePregnancyRoute):i===39?zincLink():i===54?seleniumLink():''}
 ${expert&&!p.stage&&[4,5,6,40].includes(i)?jump(...usRoute):''}
 ${priority.includes(i)&&!p.stage?`<button class="none" data-lesson="${i}">Beispiel ausprobieren</button>`:''}
 ${expert&&atlasRows[i]&&!unavailable()&&all.length?jump('vergleich-'+atlasRows[i],'Internationaler Vergleich · 40 Jahre'):''}
 ${expert&&mainIds.includes(i)?jump('zeit-'+(i===3?'energy':atlasRows[i]),'Früher und heute'):''}
 ${expert&&i!==62?knowledgeLink(i===3?'energy':atlasRows[i],'Nutzen und Risiken'):''}
 ${expert&&(p.stage||priority.includes(i)||[9,10,11,29,30,37,39,40,53,54,59].includes(i))&&(rs.length||clash()&&i===4||i===36&&!unavailable())?'<button class="none" data-evidence="'+i+'">Evidenz &amp; Quellen</button>':''}
 </div>
 ${i===10||i===11?`<p class="small">${i===10?calciumWarning:magnesiumWarning}</p>`:''}
 ${conflict?'':limitContext(i,s)}${i===8?b12AnalysisLink(s,base):''}
 ${i===62&&!s.manual?`<p class="small">Das manuelle Protokoll wird getrennt von deiner Lebensmittelliste ausgewertet. ${jump('naehrwerte','Tageswerte aus einer App eingeben')}</p>`:s.manual?`<p class="small">${s.provided.has(i)?'Manuell eingetragener Tageswert. Einzelne Lebensmittel sind nicht zugeordnet.':'Für diesen Nährstoff fehlt eine Angabe. Die Referenzen bleiben davon unabhängig.'}</p>`:`<div class="contributions">${fold('Welche Lebensmittel tragen dazu bei?',contributions(i,s.items,s.daysCount)+`<p class="small">Die Mengen zeigen, was du isst. Wie viel dein Körper aufnimmt, kann abweichen. ${jump('faq-aufnahme','Wie funktioniert die Aufnahme?')}</p>`,'parts'+i)}</div>`}
 ${(i===7||i===30)&&expandedRefs&&extras.length?`<p>${preventionTopics[atlasRows[i]]} ${cite('whoDiet')}</p>`:''}
 ${clash()&&i===4?'<button class="btn" data-clinical="1">Warum bleibt das Ziel offen?</button>':''}${expert&&selection.now.length?fold('Herleitung und Quellen',selection.now.filter(o=>o.t!=='ul').map(o=>`<div class="rulecard"><button class="none" data-evidence="${i}" data-ref="${o.k}">${badge(o.a,o.agency)} · ${kind[o.t]}</button>${smallBasis(i,o)}${sourceLink(i,o)}<p class="small">${o.note||'Allgemeiner Vergleich für die gewählte Referenzgruppe.'} ${cite(o.k)}</p>${selection.reasons[o.k]?'<small>Warum dieser Marker? '+selection.reasons[o.k]+'</small>':''}</div>`).join('')+(personal?(i===60?omegaVoice():personal.k==='strength'?strengthInfo(true):proteinVoice()):''),'rules'+i):''}${expert&&!conflict&&!rs.length&&!unavailable()?cite(p.diabetes&&[4,5,6].includes(i)?'easd':key(i)):''}</div></div>`
}


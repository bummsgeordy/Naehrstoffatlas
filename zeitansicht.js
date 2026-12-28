// Nur der Themenname wird Teil der Adresse. Ansicht und Quelle ändern keinen Protokollwert.
let timeSex=0,timeFilter='all',timeQuery='',timeState=null
function timeReset(){
 timeSex=0;timeFilter='all';timeQuery='';timeState=null;timeFoodState=null
}
function timeValue(r){
 if(!r)return '–'
 const value=r.value?.range?r.value.range.map(v=>fmt(v,2)).join('–'):fmt(r.value,2)
 const primary=(r.op?safe(r.op)+' ':'')+value+' '+r.unit
 return primary+(r.iu?' · '+fmt(Materia.vitaminDIU(r.value),0)+' I.E.':'')
}
const timeButton=(key,val,label,pressed)=>`<button type="button" class="timeOption" data-time="${key}" data-option="${val}" aria-pressed="${pressed}">${label}</button>`
const timeSwitch=(key,label,values,selected)=>`<div role="group" aria-label="${label}" class="timeSwitch">${values.map(([val,text])=>timeButton(key,val,text,val===selected)).join('')}</div>`
const timeGender=sex=>timeSwitch('sex','Vergleichsgruppe',[[0,'Frauen'],[1,'Männer']],sex)
const timeOldLabel=r=>r?String(r.year):'Kein früherer Wert'
const timeGroupNote=()=>'<p class="timeFine">Ich vergleiche die gemeinsamen Referenzwerte aus Deutschland, Österreich und der Schweiz (D-A-CH) mit der Ausgabe 2025 der Deutschen und der Österreichischen Gesellschaft für Ernährung (DGE/ÖGE). Das Jahr am früheren Wert nennt einen belegten Stand. Es markiert nicht automatisch den Beginn oder das Ende seiner Gültigkeit.</p>'
function timeDirectory(){
 const features=[['iodine','Zwei Fassungen, die gleichen Portionen'],['b12','Vier Portionen aus dem Beispiel von 2018'],['calcium','Menge in 25 g Mandeln · Ziel bleibt gleich']]
 const feature=([id,hint])=>{
  const {then,now}=timeRules(id)
  const amount=id==='calcium'?'≈ '+timeCompare(id).foods.map(f=>fmt(f.amount,0)).join(' → ')+' mg':fmt(then.value)+' → '+timeValue(now)
  return jump('zeit-'+id,`<span class="timeCap">${knowledgeTopics[id].title} ${icon('go')}</span><strong>${amount}</strong><span>${hint}</span>`,'timeFeature')
 }
 const rows=Object.entries(knowledgeTopics).map(([id,t])=>{
  const r=timeRules(id,timeSex)
  return `<li data-time-id="${id}" data-kind="${r.kind}">${jump('zeit-'+id,`<span><b>${t.title}</b><small>${timeKinds[r.kind]}</small></span><span><span class="timeWhen">Früher </span>${r.then?timeValue(r.then):'–'}</span><span><span class="timeWhen">Heute </span>${r.now?timeValue(r.now):'–'}</span>${icon('go')}`,'timeRow')}</li>`
 }).join('')
 return `<h1>Empfehlungen im Zeitvergleich</h1>
 <div class="timeFeatures">${features.map(feature).join('')}</div>
 <div class="timeAccess">${jump('zeitdaten','Welche Lebensmittel wurden berichtigt? '+icon('go'))}</div>
 <div class="timeFlex"><h2>Was hat sich verändert?</h2>${timeGender(timeSex)}</div>
 <div class="timeFine">${timeGroup}. Bei Protein rechne ich mit 70 kg, bei Zink mit mittlerer Phytatzufuhr. Alle Mengen gelten pro Tag.</div>
 <div class="directorySearch"><label for="timeQuery">Nährstoff suchen</label><div><input id="timeQuery" type="search" value="${safe(timeQuery)}" autocomplete="off" placeholder="Zum Beispiel Folat"><button class="none" type="button" data-time="reset">Alle anzeigen</button></div></div>
 ${timeSwitch('filter','Themen filtern',[['all','Alle'],...Object.entries(timeKinds)],timeFilter)}
 <p id="timeCount" class="timeFine" role="status"></p>
 <div class="timeRow timeHead" aria-hidden="true"><span>Thema</span><span>Früher</span><span>Heute</span></div>
 <ul class="timeList">${rows}</ul>
 ${timeGroupNote()}<p>Ein Strich bedeutet, dass mir ein passender Vergleichswert fehlt. Ein anderer fachlicher Maßstab kann auch bei gleichbleibender Zahl wichtig sein.</p>
 ${timeProvenance()}`
}
function timeFilterList(){
 let count=0
 const q=searchNorm(timeQuery)
 for(const row of document.querySelectorAll('[data-time-id]')){
  row.hidden=!(timeFilter==='all'||timeFilter===row.dataset.kind)||!!q&&!searchMatch(q,topicWords(row.dataset.timeId))
  if(!row.hidden)count++
 }
 $('timeCount').textContent=count?count+' von '+Object.keys(knowledgeTopics).length+' Themen':'Kein Treffer. Versuche ein anderes Wort oder „Alle anzeigen“.'
}
function timeProvenance(){
 const a=timeArchive.history
 return `<section class="timeMethod"><h2>Welche Lebensmittelwerte gibt es?</h2>
 <p>${jump('zeitdaten','Korrekturen bei einzelnen Lebensmitteln')} · ${link(BLSStand.url,'Max Rubner-Institut · Reiter „Errata (Korrekturen)“')}. Ich verwende die Fassung vom August 2026.</p>
 <p>Der Bundeslebensmittelschlüssel (BLS) ist ab Version 4.0 offen verfügbar. Die Vergleichstabelle für ältere Lebensmittelcodes enthält keine früheren Nährstoffgehalte. Für Version 3.02 ist keine öffentliche Weitergabe in dieser Offline-App belegt. Deshalb kannst du keine ältere BLS-Ausgabe wählen.</p>
 <p>Bei ${jump('zeit-b12','Vitamin B12')} gibt es zum Vergleich die veröffentlichte Summe für vier Portionen. ${jump('zeit-salt','Kochsalz')} zeigt eine Korrektur der Berechnung bei unveränderter Tabelle.</p>
 <details id="timeTech"><summary>Daten, Lizenz und Rechenweg prüfen</summary>
 <p>Max Rubner-Institut (2025) · ${link('https://doi.org/10.25826/Data20251217-134202-0','Bundeslebensmittelschlüssel 4.0')}, Karlsruhe · ${link('https://creativecommons.org/licenses/by/4.0/deed.de','CC BY 4.0')}. Materia bereitet die Daten für den Browser auf. Ich rechne die Mengen auf Portionen um. Diese Lizenz gilt nur für die Lebensmitteldaten.</p>
 <p>${link(timeStudies.bls[1],'Offener Zugang ab 4.0')} · ${link(timeStudies.alt[1],'Hinweis eines Softwareanbieters zu älteren Lizenzen')} · ${jump('technik','Materia und Mako')}</p>
 <p>In allen ${a.length} geprüften Materia-Fassungen bis Atlas 0.34.0 ist die Lebensmitteldatei identisch. Bei den ersten beiden änderte sich die Berechnung von Salz, obwohl die Regelkennung gleich blieb. ${link(timeHashURL+'compare/'+a[0].commit+'...'+a[1].commit,'Änderung im Quellcode')}</p>
 <ul>${a.map(v=>`<li>${link(timeHashURL+'blob/'+v.commit+'/materia/manifest.json',v.commit.slice(0,7))} · Materia ${v.materia} · ${v.rules}</li>`).join('')}</ul>
 <p>Für ${Object.keys(timeArchive.versions).length} Atlas-Versionen von 0.19.0 bis 0.34.0 mit Protokollexport ist derselbe Materia-Stand belegt. Die damaligen Dateien enthalten nur Versionsnamen. Beim Öffnen berechne ich die erfassten Mengen neu.</p>
 <p>Seit Atlas 0.35.0 enthält das Protokoll zusätzlich Prüfsummen. Gegenüber ${link(timeHashURL+'blob/'+timeArchive.hashed['0.35.0'].commit+'/materia/manifest.json','0.35.0')} ist der Vergleichskatalog ergänzt. Ab 0.38.0 gelten neue Gewichtsgrenzen und eine geänderte Einordnung von Sport ab 65. Bei unveränderten Rohdaten bleiben einzelne Aminosäuren und Fettprofile offen. Polyole fließen mit ihrem eigenen Energiegehalt ein.</p>
 <p>Atlas ${atlasVersion} · Materia ${Materia.version} · Vergleichskatalog ${materiaIndex.version} · Regelstand ${timeBuild.rules} · ${timeBuild.corrections}</p>
 <p>Die Prüfsummen (SHA-256) beziehen sich jeweils auf eine Datei. Sie zeigen, ob deren Inhalt übereinstimmt.</p>
 <dl>${[['Ausgangsdatei laut BLS-Metadaten',BLS.sha256],['Lebensmitteldatei im Atlas',timeBuild.data],['Berechnung je Lebensmittel',timeBuild.projection],['Korrekturliste August 2026',timeBuild.erratum],['Regeldatei',timeBuild.ruleFile],['Vergleichskatalog',timeBuild.catalog]].map(([k,v])=>`<dt>${k}</dt><dd><code>${v}</code></dd>`).join('')}</dl>
 <p>Die Beispiele und Fundstellen sind offline verfügbar. Für externe Originaltexte brauchst du eine Verbindung.</p></details></section>`
}
function timeRuleBox(r,side,index,chosen,m){
 const badge=index?(m.id==='sugar'?'Position 2018':m.id==='epa'?'Heute':'Heute · 2025'):timeOldLabel(r)
 const note=r?.factor?` · ${fmt(r.factor)} g/kg × ${fmt(m.weight,2)} kg`:''
 const label=`<span class="timeCap">${badge}</span><strong>${r?timeValue(r):'Offen'}</strong><small>${r?r.type+note:'Kein passender früherer Bezugswert'}</small>`
 return side?timeButton('rule',index,label,index===chosen):`<div class="timeBox">${label}</div>`
}
function timeNumber(n,id,unit,exact=false){
 if(n==null)return 'offen'
 const decimals=id==='salt'&&n<0.01?5:exact?5:n>=100?0:n>=10?1:2
 const small=n>0&&n<10**(-decimals)
 return (small?'&lt; ':n>0&&!exact?'≈ ':'')+fmt(small?10**(-decimals):n,decimals)+' '+unit
}
const timeRatio=v=>v==null?'–':v>0&&v<.005?'&lt; 1 %':'≈ '+fmt(v*100,0)+' %'
function timeGrid(m,chosen,basis){
 const {foods,now,then,id}=m
 return `<table class="timeMatrix"><caption>Gleiche Portionen · beide Referenzwerte</caption>
 <thead><tr><th scope="col">Berechnung</th><th scope="col">${timeOldLabel(then)}<br>${timeValue(then)}</th><th scope="col">Heute<br>${timeValue(now)}</th></tr></thead>
 <tbody>${foods.map((f,i)=>`<tr><th scope="row">${f.label}<small>${timeNumber(f.amount,id,now.unit)}</small></th>${f.ratios.map((v,j)=>`<td class="${i===basis&&chosen===j?'timeSelected':''}">${timeRatio(v)}</td>`).join('')}</tr>`).join('')}</tbody></table>`
}
// Für jeden Bestandteil die tatsächlich benutzte Spalte belegen. Bei alten Werten
// die damalige Herkunft und bei Produktangaben nur das Etikett nennen.
function timeTrace(c,variant){
 if(c.origin)return safe(c.origin)
 const raw=catalog.component(c.code,c.component)
 const old=variant==='initial'&&raw.revision&&Number.isFinite(raw.value)
 const source=old?raw.revision.originalSource:raw.source
 const ref=old?raw.revision.originalReference:raw.reference
 const change=old?'Ursprünglicher Eintrag':raw.revision?.chapter?'Berichtigung · Abschnitt '+raw.revision.chapter:''
 return [source&&source!=='-'?source:'Herkunft nicht angegeben',ref!=='-'&&ref,change].filter(Boolean).map(v=>safe(String(v))).join(' · ')
}
function timeBreakdown(m,basis){
 const {id,input,now,foods}=m,selected=foods[basis].variant==='published'?foods.at(-1):foods[basis],energy=now.unit==='E%'
 if(!selected)return ''
 if(input.manual)return '<p class="timeFine">Manuell erfasste Werte enthalten keine einzelnen Lebensmittel.</p>'
 const aggregate=new Map()
 for(const c of selected.contributions){
  const k=JSON.stringify([c.code,c.title,c.reason,c.origin,c.per100])
  if(!aggregate.has(k))aggregate.set(k,{...c})
  else{const x=aggregate.get(k);x.grams+=c.grams;if(c.amount!=null)x.amount+=c.amount}
 }
 const unit=energy?'g':selected.variant==='re'?m.then.unit:now.unit
 const rows=[...aggregate.values()]
 const body=rows.map(c=>`<tr><th scope="row">${c.title}<small>${c.code} · ${fmt(c.grams,3)} g</small></th><td>${c.reason||timeNumber(c.amount,id,unit,true)}${c.amount==null?'':`<small>${timeNumber(c.per100,id,unit,true)} je 100 g</small>`}</td></tr>`).join('')
 const origins=rows.map(c=>`<dt>${c.title} · ${c.code}</dt><dd>${timeTrace(c,selected.variant)}</dd>`).join('')
 return `<details id="timeBreakdown"><summary>Portionen und Rechenweg · ${aggregate.size} ${aggregate.size===1?'Eintrag':'Einträge'}</summary>
 <p>${input.days>1?'Links stehen die Mengen aller berücksichtigten Tage. Rechts habe ich die Beiträge durch '+input.days+' geteilt.':'Pro Portion rechne ich mit dem Gehalt je 100 Gramm und dem essbaren Gewicht.'} Die Rechenwerte sind gerundet. Fehlende Beiträge bleiben offen.</p>
 <table class="timeParts"><caption>${selected.label} · ${knowledgeTopics[id].title}</caption><thead><tr><th scope="col">Lebensmittel</th><th scope="col">Beitrag pro Tag</th></tr></thead><tbody>${body}</tbody></table>
 ${energy?`<p>Für den Energieanteil rechne ich mit ${id==='carb'?4:9} kcal pro Gramm und teile die daraus stammende Energie durch die gesamte Tagesenergie. ${selected.complete?'Hier sind es '+timeNumber(selected.energy,id,'kcal')+' insgesamt.':'Bei fehlenden Mengen bleibt der Anteil offen.'}</p>`:''}
 ${id==='b12'&&foods[0].variant==='published'?`<p>Ich verwende aus dem DGE-Beispiel ausschließlich die veröffentlichte Summe von 4,2 µg. Die Rechnung mit dem BLS ergibt für diese Auswahl ${timeNumber(selected.amount,id,unit,true)}. Auf eine Nachkommastelle gerundet sind es in beiden Fällen 4,2 µg. Die Produkte sind nur näherungsweise zugeordnet.</p>`:''}
 <details id="timeOrigin" class="timeOrigin"><summary>Woher kommen die einzelnen Mengen?</summary>
 <p class="timeFine">Die Werte je 100 g sind in die oben verwendeten Einheiten umgerechnet. Ich nenne die im Bundeslebensmittelschlüssel angegebene Herkunft und bei Änderungen die jeweilige Grundlage. Nicht alle dort zitierten Arbeiten habe ich selbst geprüft.</p>
 <dl>${origins}</dl></details>
 </details>`
}
function timeResult(m,rule,basis){
 const {id,foods,input,now,then}=m
 if(!foods.length)return ''
 const f=foods[basis],r=[then,now][rule],amount=timeNumber(f.amount,id,f.variant==='re'?then.unit:now.unit)
 const ratio=f.ratios[rule],markers=ratio==null||m.entry.oldGroup?[]:[then,now]
 const axis=markers.length?Math.max(...foods.map(z=>z.amount||0),then.value,now.value)*1.12:null
 const same=then.value===now.value
 const intro=input.record?'':({
  b12:'Je 150 g Milch und Joghurt, je 60 g gekochtes Ei und Camembert.',
  iodine:'65 g Kabeljau (Rohgewicht), 60 g gekochtes Ei und 200 g fettarme Milch.',
  calcium:'25 g süße Mandeln.',energy:'150 g gekochte Schwarzwurzeln.',
  salt:'Je 100 g Apfel und Himbeeren.',water:'Je 100 g Apfel und Himbeeren.',
  vita:'50 g rohe Möhren und 60 g gekochtes Ei.',vitc:'60 g rote Paprika und 100 g Apfel.',
  b6:'150 g gedünsteter Lachs und 100 g rote Paprika.'
 })[id]||(timeChoices[id]===timeBreakfast?'60 g Haferflocken, 150 g Joghurt und 25 g Mandeln.':'')
 const corrected=foods[0].variant==='initial'
 const correction=corrected?({iodine:'Für fettarme Milch liegen breitere Messreihen vor.',calcium:'Die frühere Mandelprobe passte schlecht zum deutschen Angebot.',energy:'Bestimmte Kohlenhydrate zählten doppelt. Ich habe den zusätzlichen Energieanteil vom gerundeten Wert abgezogen.'})[id]:''
 const oldCalculation=f.variant==='rawSalt'
 const explanation=input.partial?'Der Zeitraum enthält unvollständige Tage. Deshalb zeige ich keinen prozentualen Anteil.':
  oldCalculation?'Die frühere Rechnung zählte auch den Salzbeitrag der Himbeeren. Ihr Natriumgehalt lag unter der Bestimmungsgrenze. Daraus lässt sich kein verlässlicher Salzgehalt berechnen.':
  !f.complete?'Mindestens eine Angabe fehlt. Es gibt keinen gesicherten Gesamtwert und keinen prozentualen Vergleich.':
  m.entry.oldGroup?'Der Anteil bezieht sich nur auf die heutige Einzelfettsäure. Für die damalige Gruppe berechne ich keinen Prozentsatz.':
  id==='chromium'?'Die Menge im Essen lässt sich schätzen. Ob sie einen Bedarf deckt, bleibt offen.':
  ratio!==null?'Der Anteil ist ein Mengenvergleich. Er zeigt weder einen Mangel noch die tatsächliche Aufnahme im Körper.':
  id==='vita'?'Zu jeder Einheit gehört ein eigener Lebensmittelwert. Beide beschreiben dasselbe Vitamin. Bitte nicht addieren.':
  then.unit!==now.unit?'Die Zufuhr gilt für die heutige Einheit. Die beiden Fassungen lassen sich nicht direkt gegeneinander aufrechnen.':
  ['≤','<'].includes(now.op)?'Diese Menge sollst du nicht möglichst genau erreichen. Sie ist eine Begrenzung.':
  now.op==='≥'||now.op==='>'?'Die Angabe ist eine Untergrenze. Mehr ist nicht automatisch besser.':
  (now.value.range||then.value.range)?'Eine Spanne lässt sich nicht durch einen einzigen Prozentwert darstellen.':
  'Die Angaben haben unterschiedliche Voraussetzungen. Ich zeige deshalb keinen Anteil.'
 return `<section class="timeResult"><div class="timeFlex"><h2>Was liefert das Essen?</h2>
 ${m.recordAvailable?timeSwitch('record','Verwendete Angaben',[[0,'Beispiel'],[1,'Mein Protokoll']],+input.record):''}</div>
 <p class="timeFine">${input.title}${intro?' · '+intro:''}</p>
 ${corrected?`<p class="timeFine">${correction} ${jump('zeitdaten','Zur Korrekturliste')}</p>`:''}
 ${foods.length>1?timeSwitch('basis',id==='salt'?'Rechenweg':id==='vita'?'Einheit der Zufuhr':'Lebensmittelwerte',foods.map((z,j)=>[j,z.label]),basis):''}
 <div class="timePanel">
 <div class="timeFlex"><div><small>${oldCalculation?'Früheres Ergebnis':!f.complete&&f.amount!=null?'Teilsumme':f.label}</small><strong>${amount}</strong></div>
 ${ratio!=null?`<div><small>Anteil ${rule?'heute':'am früheren Wert'}</small><strong>${timeRatio(ratio)}</strong></div>`:''}</div>
 ${markers.length?`<div class="timeGauge" aria-hidden="true"><div class="timeTrack"><i style="width:${pct(100*f.amount/axis)}"></i>
 ${markers.map((v,j)=>same&&j!==rule?'':`<b class="tMark tm${j} ${j===rule?'chosen':''}" style="left:${pct(100*v.value/axis)}"></b>`).join('')}</div>
 <div class="timeFlex"><span>0</span><span>${timeNumber(axis,id,now.unit)}</span></div></div>
 <div class="timeKey">${same?'Beide Marker liegen bei '+timeValue(r):'◆ Früher '+timeValue(then)+'<span>● Heute '+timeValue(now)+'</span>'}</div>`:''}
 <p class="timeFine">${explanation}</p></div>
 ${corrected&&f.variant==='initial'?'<p class="timeFine">Früherer, überholter Lebensmittelwert. Für die Analyse verwende ich ausschließlich den berichtigten Stand.</p>':''}
 ${foods.length===2&&then.value!==now.value&&foods.every(z=>z.ratios.every(Number.isFinite))?timeGrid(m,rule,basis):''}
 ${foods[0].variant==='published'?'<p class="timeFine">Die Deutsche Gesellschaft für Ernährung veröffentlichte 2018 eine Summe für diese Portionen. Produktgruppen und Rundungen können abweichen. DGExpert ist die dort genannte Software. Welche BLS-Ausgabe zugrunde lag, ist nicht belegt.</p>':''}
 ${foods[0].variant==='rawSalt'?'<p class="timeFine">Beide Rechnungen verwenden BLS 4.0. Der Unterschied ist eine Korrektur im Atlas. Er bedeutet nicht, dass die Früchte weniger Salz enthalten.</p>':''}
 ${foods[0].variant==='base'?'<p class="timeFine">„Nur BLS 4.0“ ersetzt die bekannten Etikettwerte probeweise durch die Werte der Lebensmittelgruppe. Als unbekannt markierte Produkte bleiben offen. Deine Eingaben bleiben erhalten.</p>':''}
 ${timeBreakdown(m,basis)}
 ${!m.recordAvailable?`<p class="timeFine">${timeReason(id)} ${id==='energy'?jump('zeitdaten','Tagesenergie vor und nach der Korrektur ansehen'):jump('erfassen','Zur Erfassung')}</p>`:''}
 ${input.record&&openedAtlas?`<p class="timeFine">Der zuletzt geöffnete Stand stammt aus Atlas ${openedAtlas}. Ich verwende die jetzigen Angaben und den heutigen Rechenweg. Das Dateidatum entscheidet nicht über den früheren Richtwert.</p>`:''}</section>`
}
function timeEvidence(m){
 const {id,entry}=m
 const evidence=timeSources(id,m.sex,m.age)
 return `<section class="timeEvidence">
 ${entry.international?`<aside class="timeIntl"><h2>${['b6','selenium'].includes(id)?'Sicherheit · keine Zielmenge':'Internationaler Blick'}</h2><p>${entry.international[1]}</p></aside>`:''}
 ${timeEurope[id]?`<aside class="timeIntl"><h2>Europa · 1993 und 2017</h2><p>${timeEurope[id][2]}</p><small>Die Jahreszahlen bezeichnen die beiden Berichte. Die Angaben gelten für Erwachsene.</small></aside>`:''}
 <div class="atlasLinks">${jump('wissen-'+id,'Wissen zu '+knowledgeTopics[id].title)}${materiaIndex.rows[id]?jump('vergleich-'+id,'Internationaler Vergleich'):''}${entry.related?jump('zeit-'+entry.related,'Zeitvergleich · '+knowledgeTopics[entry.related].title):''}</div>
 ${id==='protein'?`<details><summary>Ist der frühere untere Wert eine Mangelgrenze?</summary>
 <p>Die europäische Tabelle von 1993 nennt neben dem Referenzwert auch 0,45 g Eiweiß je Kilogramm Körpergewicht und Tag. Wer auf Dauer darunter liegt, ist sehr wahrscheinlich unzureichend versorgt. Diese historische Untergrenze ist kein Ziel. An welchem Punkt bei dir ein Mangel eintritt, kann ich daraus nicht ablesen.</p>
 <p>${link(timeStudies.eu93[1]+'#page=242','Europäischer Ausschuss · Tabelle 37.1')} · ${link(timeStudies.eu17[1]+'#page=9','EFSA · Definition und Anwendung, S. 9–10')}</p></details>`:''}
 <h2>Was ist belegt?</h2>
 ${entry.sourceNote?`<p>${entry.sourceNote}</p>`:''}
 <p class="timeFine">${entry.year?'Fachlicher Stand '+entry.year+' · ':''}Quellen geprüft am ${timeChecked.split('-').reverse().join('.')}. ${id==='sugar'?'Die deutsche Position steht außerhalb der Referenzwerttabelle.':'Der Kapitelstand kann vom ersten Veröffentlichungsjahr einer Zahl abweichen.'}</p>
 <ul class="timeRefs">${evidence.map(({title,at,url})=>`<li>${link(url,title)}<small>${at}</small>${sourceReportButton(url,title,at)}</li>`).join('')}</ul>
 ${timeGroupNote()}${timeProvenance()}</section>`
}
function timeDetail(id){
 const st=timeState
 let m=timeCompare(id,st)
 if(m.reason){st.record=false;m=timeCompare(id,st)}
 const {entry,kind,then,now,foods,input,age,weight,sex}=m
 m.recordAvailable=!timeReason(id)
 const interactive=foods.some(z=>z.ratios.some(Number.isFinite))&&then.value!==now.value
 const basis=st.basis!=null&&foods[st.basis]?st.basis:foods.length-1
 const other=timeRules(id,1-sex,age,weight)
 const sexSpecific=then&&(timeValue(then)!==timeValue(other.then)||timeValue(now)!==timeValue(other.now))
 const group=`${age} Jahre${input.record||sexSpecific?' · '+(sex?'männlich':'weiblich'):''}${id==='protein'?' · '+fmt(weight,2)+' kg':''}${id==='iron'&&sex===0?' · übliche Menstruation':''}${id==='zinc'?' · mittlere Phytatzufuhr':''}${id==='energy'?' · überwiegend sitzend':''}`
 return `<div class="timeFlex"><h1>${knowledgeTopics[id].title}</h1>
 ${!input.record&&sexSpecific?timeGender(sex):''}</div>
 <div class="timeFlex"><span class="timeFine">${input.record?'Dein Protokoll':'Beispiel'} · ${group} · pro Tag</span>
 ${id==='protein'&&!input.record?timeSwitch('age','Alter des Beispiels',[[40,'40 Jahre'],[70,'70 Jahre']],age):''}</div>
 ${interactive?'<div class="timeFine">Wähle den Bezugswert. Das Essen bleibt gleich.</div>':''}
 ${now?`<div class="timePair" role="group" aria-label="${interactive?'Bezugswert für den Anteil wählen':'Werte je Tag'}">
 ${timeRuleBox(then,interactive,0,st.rule,m)}${timeRuleBox(now,interactive,1,st.rule,m)}</div>`:''}
 <p class="timeNote"><b>${timeKinds[kind]}.</b> ${entry.note}</p>

 ${timeResult(m,st.rule,basis)}
 ${!foods.length&&then&&!m.recordAvailable?`<p class="timeFine">${timeReason(id)}</p>`:''}
 ${!foods.length&&m.recordAvailable?timeSwitch('record','Verwendete Angaben',[[0,'Beispiel'],[1,'Mein Protokoll']],0):''}
 ${timeEvidence(m)}
 <p>${jump('zeitvergleich','← Alle Themen im Zeitvergleich')}</p>`
}
function timePage(route){
 if(route==='zeitdaten')return timeFoodPage()
 const id=route==='zeitvergleich'?'':route.slice(5)
 timeState={id,record:false,rule:1,basis:null,sex:timeSex,age:40}
 return `<article class="read article sources timeline"><div class="timeFlex timeBack">${jump('quellen','← Quellen und Rechenwege','sourceBack')}${id?jump('zeitvergleich','Alle Themen') :''}</div>
 <div id="timeContent">${id?timeDetail(id):timeDirectory()}</div><span class="visuallyHidden" role="status" id="timeStatus"></span></article>`
}
function timeClick(button){
 const {time:key,option:v}=button.dataset,root=$('timeContent'),st=timeState
 if(!root||!st)return
 const open=Array.from(root.querySelectorAll('details[open]')).map(d=>d.id)
 if(key==='reset'){timeFilter='all';timeQuery=''}
 if(key==='filter')timeFilter=v
 if(key==='sex'){timeSex=+v;st.sex=timeSex}
 if(key==='age'||key==='basis'||key==='rule')st[key]=+v
 if(key==='record'){st.record=!!+v;st.basis=null;st.rule=1}
 root.innerHTML=st.id?timeDetail(st.id):timeDirectory()
 if(!st.id)timeFilterList()
 open.forEach(k=>{if($(k)&&$(k).tagName==='DETAILS')$(k).open=true})
 const next=key==='reset'?$('timeQuery'):root.querySelector(`[data-time="${key}"][data-option="${v}"]`)
 next?.focus({preventScroll:true})
 const panels=[...root.querySelectorAll('.timePair,.timePanel .timeFlex:first-child')]
 $('timeStatus').textContent=panels.length?panels.map(el=>el.innerText).join(' · '):$('timeCount')?.textContent||''
}

// Nur im Arbeitsspeicher. Beim Zurückgehen mit aktuellen Eingaben neu rechnen.
function saveTimePlace(entry){
 if($('timeFoodResults'))entry.foods={...timeFoodState}
 else if($('timeContent')&&timeState)entry.time={...timeState,sex:timeSex,filter:timeFilter,query:timeQuery}
}
function restoreTimePlace(entry){
 if(entry.foods&&$('timeFoodResults')){
  timeFoodState={...entry.foods}
  if(!timeFoodAmounts())timeFoodState.mode=0
  $('timeFoodQuery').value=timeFoodState.query
  timeFoodChange('restore')
 }else if(entry.time&&$('timeContent')&&timeState?.id===entry.time.id){
  const {filter,query,sex,...state}=entry.time
  timeState={...state,sex};timeQuery=query;timeFilter=filter;timeSex=sex
  $('timeContent').innerHTML=state.id?timeDetail(state.id):timeDirectory()
  if(!state.id)timeFilterList()
 }
}

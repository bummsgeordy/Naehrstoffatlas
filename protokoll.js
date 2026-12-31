// Nur der ausgewählte Zeitraum wird exportiert. Keine DOM-Fragmente, Ergebniswerte oder internen Lebensmittel-IDs.
let openedAtlas=null
const fileFormat='Naehrstoffatlas/1', maxFileBytes=2*1024*1024
const fileTools=(short=false)=>`<div class="fileTools"><button class="none" data-file="save">${icon('download')} ${short?'Speichern':'Protokoll speichern'}</button><button class="none" data-file="open">${icon('book')} ${short?'Öffnen':'Protokoll öffnen'}</button></div>`
const fileCheck=(ok,message='Die Datei enthält unzulässige oder fehlende Angaben.')=>{if(!ok)throw Error(message)}
function fileKeys(value,keys){
 fileCheck(value&&typeof value==='object'&&!Array.isArray(value)&&Object.keys(value).length===keys.length&&keys.every(k=>Object.hasOwn(value,k)))
}
function fileRow([id,grams,meal,portion,added]){
 const label=b12Products.get(id)
 return {code:food[b12Base(id)][1],grams,meal,portion:portion??null,added:!!added,
  b12:!label?null:label.mode==='unknown'?{mode:'unknown'}:{mode:label.mode,micrograms:label.micrograms,grams:label.grams}}
}
function fileSnapshot(){
 return {format:fileFormat,atlas:atlasVersion,bls:BLS.version,materia:Materia.version,references:materiaIndex.version,basis:{...timeBuild},...suppSnapshot(),
  profile:{...p},profileChanged,expert,grouped,completeOnly:onlyComplete(),partial:manual?[partialAt(0)]:dayList().map((_,n)=>partialAt(n)),
  entry:manual?{mode:'values',period:manualPeriod,iu:manualIU,values:Object.fromEntries(Object.entries(manualDraft).filter(([k])=>phaseIds(p).includes(+k)))}:
   {mode:'food',sample:example?diet:null,edited:edited.has(customKey()),day,days:dayList().map(list=>list.map(fileRow))}}
}
function checkFileRow(row){
 fileKeys(row,['code','grams','meal','portion','added','b12'])
 const {code,grams,meal,portion,added,b12}=row
 fileCheck(typeof code==='string'&&Object.hasOwn(catalog.codes,code),'Ein Lebensmittelcode fehlt im aktuellen Bundeslebensmittelschlüssel.')
 const id=catalog.codes[code]
 fileCheck(grams===null||Number.isFinite(grams)&&grams>=0&&grams<=(isSalt(id)?100:5000),'Bitte prüfe die Grammangaben im Protokoll.')
 fileCheck(Number.isInteger(meal)&&meal>=0&&meal<mealNames.length&&typeof added==='boolean')
 fileCheck(portion===null||Number.isFinite(portion)&&portion>=.1&&portion<=5000&&Object.hasOwn(sizeHint,id))
 if(b12!==null){
  fileCheck(hasDrinkLabel(id))
  fileKeys(b12,b12?.mode==='unknown'?['mode']:['mode','micrograms','grams'])
  if(b12.mode!=='unknown'){
   fileCheck(['ml','g','portion'].includes(b12.mode)&&Number.isFinite(b12.grams)&&Number.isFinite(b12.micrograms))
   const label=b12Entry(b12.mode,b12.micrograms,b12.grams)
   fileCheck(label&&label.grams===b12.grams&&label.micrograms===b12.micrograms)
  }
 }
}
function checkFile(x){
 fileCheck(x&&typeof x==='object')
 fileCheck(x.format===fileFormat&&typeof x.atlas==='string'&&/^\d{1,4}\.\d{1,4}\.\d{1,4}$/.test(x.atlas),'Diese Dateiversion kann der Atlas nicht öffnen.')
 const parts=x.atlas.split('.').map(Number),currentVersion=atlasVersion.split('.').map(Number)
 fileCheck(x.atlas===parts.join('.'),'Die Schreibweise der Atlas-Version stimmt nicht.')
 const differing=parts.findIndex((v,j)=>v!==currentVersion[j])
 fileCheck(differing===-1||parts[differing]<currentVersion[differing],'Das Protokoll stammt aus einer neueren Atlas-Version. Aktualisiere zuerst die App.')
 // Die beiden lokalen Entwürfe haben einen dokumentierten Weg zur Ergänzung fehlender Felder.
 // Alte, vor Einführung der Prüfsummen erstellte Dateien dürfen keinen späteren Rechenstand behaupten.
 const legacy=Object.hasOwn(timeArchive.versions,x.atlas)||['0.28.0','0.29.0'].includes(x.atlas)
 const archived=Object.hasOwn(timeArchive.hashed,x.atlas)?timeArchive.hashed[x.atlas]:null
 const hasBasis=Object.hasOwn(x,'basis')
 const compatible=legacy?x.materia===timeArchive.history.at(-1).materia&&x.references===timeArchive.legacyReferences&&!hasBasis:
  archived?x.materia===archived.materia&&x.references===archived.references&&hasBasis:
  x.atlas===atlasVersion&&x.materia===Materia.version&&x.references===materiaIndex.version&&hasBasis
 fileCheck(x.bls===BLS.version&&compatible,'Die Lebensmittel-, Rechen- oder Referenzdaten haben eine andere Fassung. Eine sichere Übernahme ist derzeit nicht möglich.')
 fileCheck([x.profileChanged,x.grouped,x.expert].every(b=>typeof b==='boolean'))
 const a=x.profile,base=defaults(),entry=x.entry
 const len=entry?.mode==='values'?1:entry?.days?.length
 fileCheck(len===1||len===7)
 if(parts[0]===0&&parts[1]<29&&!Object.hasOwn(x,'partial'))x.partial=Array(len).fill(false)
 if(parts[0]===0&&(parts[1]<29||parts[1]===29&&parts[2]===0)&&!Object.hasOwn(x,'completeOnly'))x.completeOnly=false
 fileCheck(typeof x.completeOnly==='boolean'&&(!x.completeOnly||len===7))
 // Vor 0.35 gab es nur Versionsnamen. Nie ungeprüfte Hashes aus einer Datei zur Auswahl von Code verwenden.
 if(hasBasis){
  const expected=archived?.basis||timeBuild
  fileKeys(x.basis,Object.keys(timeBuild))
  fileCheck(Object.keys(timeBuild).every(k=>x.basis[k]===expected[k]),'Die Datenbasis oder der Rechenweg hat sich geändert. Eine sichere Übernahme ist derzeit nicht möglich.')
 }
 const withProducts=Object.hasOwn(x,'supplements')
 if(withProducts){
  fileCheck(parts[0]>0||parts[1]>=40,'Diese Dateiversion kennt noch keine separaten Präparate.')
  suppFileCheck(x.supplements,len,entry)
 }
 fileKeys(x,[...(withProducts?['supplements']:[]),...(Object.hasOwn(x,'basis')?['basis']:[]),'format','atlas','bls','materia','references','profile','profileChanged','expert','grouped','entry','partial','completeOnly'])
 fileCheck(Array.isArray(x.partial)&&x.partial.length===len&&x.partial.every(b=>typeof b==='boolean'))
 // Bis 0.26 gab es keine Unterteilung der Lebensphase. Keine Zusatzannahmen.
 if(parts[0]===0&&parts[1]<27&&a&&typeof a==='object'&&['trimester','exclusive','gdm'].every(k=>!Object.hasOwn(a,k)))
  Object.assign(a,{trimester:0,exclusive:false,gdm:false})
 // Dieses freiwillige Feld gab es bis einschließlich des lokalen Entwurfs 0.28.0 nicht.
 if(parts[0]===0&&(parts[1]<28||parts[1]===28&&parts[2]===0)&&a&&typeof a==='object'&&!Object.hasOwn(a,'lowIntake'))a.lowIntake=false
 fileKeys(a,Object.keys(base))
 for(const key of Object.keys(base))if(typeof base[key]==='boolean')fileCheck(typeof a[key]==='boolean')
 for(const [key,max] of Object.entries({iron:4,phytate:3,sex:1,activity:3,training:1,stage:2,trimester:3}))fileCheck(Number.isInteger(a[key])&&a[key]>=0&&a[key]<=max)
 fileCheck((a.stage===1||!a.trimester&&!a.gdm)&&(a.stage===2||!a.exclusive),'Die Angaben zur Schwangerschaft oder Stillzeit passen nicht zusammen.')
 fileCheck(Materia.valid(a),'Bitte prüfe Alter, Körpergröße und Gewicht. Für das Protokoll brauche ich vollständige Angaben im gültigen Bereich.')
 fileCheck((!a.splitSport||highTraining(a))&&(separateEnergy(a)?a.netWeek===null||Number.isSafeInteger(a.netWeek)&&a.netWeek>0:a.netWeek===null),'Bitte prüfe die Trainingsangaben.')
 if(entry?.mode==='values'){
  fileKeys(entry,['mode','period','iu','values'])
  fileCheck([0,1].includes(entry.period)&&typeof entry.iu==='boolean'&&entry.values&&typeof entry.values==='object'&&!Array.isArray(entry.values))
  for(const [k,v] of Object.entries(entry.values)){
   fileCheck(phaseIds(a).some(i=>String(i)===k)&&typeof v==='string'&&v.length<=40&&!Number.isNaN(parseAmount(v,+k,entry.iu)),'Bitte prüfe die manuellen Nährstoffangaben.')
  }
 }else{
  fileKeys(entry,['mode','sample','edited','day','days'])
  fileCheck(entry.mode==='food'&&[null,0,1,2].includes(entry.sample)&&typeof entry.edited==='boolean')
  fileCheck(Array.isArray(entry.days)&&[1,7].includes(entry.days.length)&&Number.isInteger(entry.day)&&entry.day>=0&&entry.day<entry.days.length)
  for(const rows of entry.days){
   fileCheck(Array.isArray(rows)&&rows.length<=1000,'Höchstens 1.000 Lebensmittel pro Tag sind möglich.')
   rows.forEach(checkFileRow)
  }
 }
 return x
}
function parseFile(raw){
 fileCheck(typeof raw==='string'&&raw.length<=maxFileBytes,'Das Protokoll ist zu groß.')
 let result
 try{result=JSON.parse(raw)}catch{throw Error('Das ist keine lesbare Atlas-Protokolldatei.')}
 return checkFile(result)
}
function restoreFile(x){
 // Erst nach vollständiger Prüfung des gesamten Protokolls den alten Stand ersetzen.
 checkFile(x)
 openedAtlas=x.atlas
 const e=x.entry
 clearEntryTools()
 b12Clear()
 // In Dateireihenfolge exportieren, auch wenn ältere Dateien die Lebensphase noch nicht kannten.
 p=Object.assign(defaults(),x.profile);profileChanged=x.profileChanged;grouped=x.grouped;expert=x.expert
 manual=e.mode==='values';manualDraft=manual?{...e.values}:{};manualIU=manual&&e.iu;manualPeriod=manual?e.period:0
 example=!manual&&e.sample!==null;diet=example?e.sample:1;day=manual?0:e.day;week=!manual&&e.days.length===7
 menus={};edited=new Set()
 supplementBook.clear()
 if(x.supplements)structuredClone(x.supplements).forEach((rows,n)=>putSupp(n,rows))
 focusGoal='bedarf';compareGoals=false;regularStrength=false
 completeRequested=x.completeOnly
 partlyRecorded.clear();x.partial.forEach((value,n)=>{if(value)partlyRecorded.add(partialKey(n))})
 if(!manual){
  menus[customKey()]=days.map((_,n)=>e.days[n]?.map(r=>{
   const row=[catalog.codes[r.code],r.grams,r.meal,r.portion,r.added]
   if(r.b12)b12Set(row,b12Entry(r.b12.mode,r.b12.micrograms,r.b12.grams))
   return row
  })??(example?menu(n,diet):[]))
  if(e.edited)edited.add(customKey())
 }
 assigning=false;stack=[];sim=null;panelOpen=false;openRows=[];expanded.clear();moreRows.clear();allSources=false;hiddenSources.clear()
}
function legacyFileNotice(x){
 const known=Object.hasOwn(timeArchive.versions,x.atlas)
 const first=known?'Diese frühere Fassung ist im Archiv belegt. ':'Die Datei nennt eine ältere Entwurfsfassung. '
 return first+'Die Datei enthält noch keine Prüfsummen. '+(x.entry.mode==='values'?'Manuelle Tagesangaben bleiben unverändert.':'Ich rechne deine Mengen mit den BLS-Korrekturen vom August 2026 neu. Ergebnisse können sich ändern, etwa für Mandeln oder Milch.')
}
function filePreview(x){
 const e=x.entry,a=x.profile
 const what=e.mode==='values'?`${e.period?'Tagesmittel':'Ein Tag'} · ${Object.values(e.values).filter(v=>v.trim()).length} manuelle Nährwerte`:
  `${e.days.length===7?'Eine Woche':'Ein Tag'} · ${e.days.flat().length} Einträge · ${e.sample===null?'Eigene Tabelle':diets[e.sample]}`
 return `<p><b>${what}</b>${x.supplements?' · Präparate und Zusätze · '+x.supplements.flat().length+' Einträge':''}${x.completeOnly?' · Auswertung nur für vollständige Tage':x.partial.some(Boolean)?' · unvollständig erfasst':''}</p><p>${a.age} Jahre · ${a.cm} cm · ${a.kg} kg · ${sexes[a.sex]}${a.stage?' · '+phaseLabel(a)+(a.gdm?' · Schwangerschaftsdiabetes':''):''} · ${x.expert?'Fachansicht':'Alltag'}</p>
 ${a.lowIntake?'<p class="intakeAlert">Ungewollter Gewichtsverlust oder längere Nahrungspause ausgewählt. Persönliche Ziele bleiben ausgesetzt.</p>':''}
 <p class="small">Atlas ${x.atlas} · ${x.bls} · Materia ${x.materia} · Vergleichskatalog ${x.references}</p>
 <p class="small">${!x.basis?legacyFileNotice(x):x.basis.rules!==timeBuild.rules||x.basis.projection!==timeBuild.projection?'Ich berechne deine Eingaben neu. Gewichtsgrenzen, die Einordnung von Sport ab 65 und die Auswertung einzelner Lebensmittel haben sich geändert. Der internationale Vergleich enthält aktualisierte Quellen.':x.references!==materiaIndex.version?'Lebensmitteldaten und Rechenregeln stimmen überein. Der internationale Vergleich enthält inzwischen weitere Quellen.':'Daten, Rechenregeln und Lebensmittelberechnung stimmen mit dieser App überein.'}</p>
 ${x.atlas!==atlasVersion?'<p class="hint">Andere Atlas-Version. Die Analyse wird mit der aktuellen App neu berechnet.</p>':''}`
}
const filePrivacy='<p class="hint note"><b>Enthält dein Profil einschließlich Gesundheitsangaben.</b> Die Datei ist unverschlüsselt. Wähle einen privaten Speicherort und achte darauf, ob dein Gerät ihn mit einer Cloud synchronisiert.</p>'
function requestFileSave(){
 try{
  const x=checkFile(fileSnapshot()),raw=JSON.stringify(x)
  fileCheck(new Blob([raw]).size<=maxFileBytes,'Das Protokoll ist zu groß.')
  showDialog(`<h2>Protokoll speichern</h2>${filePreview(x)}${filePrivacy}
   <p>Ich speichere die Eingaben für den ausgewählten Zeitraum. Andere Entwürfe, deine Rückmeldung und vorläufige Änderungen in der Analyse bleiben außen vor.</p>
   <p class="small">Zum Weiterbearbeiten öffnest du die Datei später hier im Atlas. Auf dem iPhone kannst du sie über „Teilen“ in „Dateien“ sichern.</p>
   <button class="btn main top" id="fileDownload">Protokolldatei herunterladen</button>`)
  $('fileDownload').onclick=()=>{
   const a=document.createElement('a')
   a.href=URL.createObjectURL(new Blob([raw],{type:'application/json'}))
   a.download='Naehrstoffatlas-Protokoll.json'
   document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),30000)
   $('overlay').close()
  }
 }catch(err){showDialog(`<h2>Speichern nicht möglich</h2><p>${safe(err.message)}</p>`)}
}
function requestFileOpen(){
 showDialog(`<h2>Protokoll öffnen</h2><p>Wähle deine Atlas-Protokolldatei (.json). Sie wird nur hier im Tab gelesen. Die Ergebnistabelle (.csv) lässt sich nicht als Protokoll laden.</p>
 <label class="label top">Protokolldatei auswählen<input class="atlasFile" id="filePicker" type="file" accept=".json,application/json"></label>
 <div role="status" id="fileStatus"></div>`)
 const picker=$('filePicker'),output=$('fileStatus')
 let request=0
 picker.onchange=async()=>{
  const token=++request,file=picker.files[0]
  output.replaceChildren()
  if(!file)return
  try{
   fileCheck(file.size<=maxFileBytes,'Die Datei ist größer als zwei Megabyte.')
   const raw=await file.text()
   if(!picker.isConnected||!$('overlay').open||request!==token)return
   const x=parseFile(raw)
   output.innerHTML=filePreview(x)+`<p class="hint note">Die Übernahme ersetzt dein Profil und alle bisherigen Ernährungseingaben in diesem Tab, auch andere Entwürfe. Sichere sie bei Bedarf vorher.</p>
   <div class="flex top"><button class="btn main" id="fileApply">Protokoll übernehmen</button><button class="none" data-act="close">Abbrechen</button></div>`
   $('fileApply').onclick=()=>{
    restoreFile(x);$('overlay').close();$('dialogContent').replaceChildren()
    history.replaceState(null,'','#erfassen');active='';render()
    $('fileResult').textContent='Protokoll geöffnet. Prüfe deine Angaben vor der Analyse.'
   }
  }catch(err){
   if(request===token)output.textContent=(err instanceof Error&&!('code' in err)?err.message:'Die Datei konnte nicht gelesen werden.')+' Deine bisherigen Eingaben bleiben erhalten.'
  }
 }
}

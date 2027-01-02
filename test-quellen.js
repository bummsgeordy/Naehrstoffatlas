// Wird nur im Testbuild ausgeführt. IDs entsprechen docs/Quellenmatrix.md.
{
 const assert = require('node:assert/strict')
 const allSourcePages=()=>['quellen','herleitung','beispiele','evidenz','technik','leitlinien','belege'].map(route=>sources(null,route)).join('')
 const tested = new Set()
 const close = (x,y) => assert.ok(Math.abs(x-y) < 1e-8, x+' ≠ '+y)
 const rowFor = i => csvRows().find(r => r[0] === name(i))
 const foodId = code => catalog.codes[code]
 const rulesFor = (i,kcal) => refs(i,kcal).map(({k,t,x}) => [k,t,x])
 // Synthetische Altdateien entsprechen dem damaligen Dateiaufbau. Keine neuen Prüfsummen zurückdatieren.
 function historicFile(source,atlas){
   const file=structuredClone(source)
   const [,minor,patch]=atlas.split('.').map(Number)
   file.atlas=atlas
   if(Object.hasOwn(timeArchive.hashed,atlas)){
    const {materia,references,basis}=timeArchive.hashed[atlas]
    return {...file,materia,references,basis:{...basis}}
   }
   file.references='2026-12-23.1'
   file.materia='0.8.0-local'
   delete file.basis
   if(minor<27)for(const k of ['trimester','exclusive','gdm'])delete file.profile[k]
   if(minor<28||minor===28&&patch===0)delete file.profile.lowIntake
   if(minor<29)delete file.partial
   if(minor<29||minor===29&&patch===0)delete file.completeOnly
   return file
 }
 function check(id, run) {
   assert.ok(!tested.has(id), id)
   p=defaults(); menus={}; diet=1; example=true; day=0; week=false
   supplementBook.clear()
   focusGoal='bedarf';compareGoals=false;completeRequested=false;partlyRecorded.clear();edited.clear(); profileChanged=false; sim=null; stack=[]
   hiddenSources.clear(); allSources=false; expert=false
   manual=false; manualPeriod=0; manualIU=false; manualDraft={}; moreRows.clear()
   try { run() } catch (error) { console.error('Fehler in '+id); throw error }
   tested.add(id)
 }
 function blockedProtein(){
   const page=pages.protein()
   assert.match(page,/data-lesson="4"/)
   assert.doesNotMatch(page,/compareAge|sourcesChart|gesundes Vergleichsprofil|id="lifespan"|80,7 g/)
   assert.ok(!page.includes(headline()))
   for(const age of [19,64,65,70,95])assert.equal(compare(age),'')
 }

 check('T-PRAEPARATE',testDailyLabels)
 check('T-BLS', () => {
   for(const [code,i,text] of [['H960000',4,/Valin/],['M711100',4,/Cystein/],['W161000',6,/Fettsäuregruppen/]])
    assert.match(correctionNotice(i,sum([[foodId(code),100]],1)),text)
   assert.match(componentLine('R258100',catalog.component('R258100','AAE9').header),/Nur eingeschränkt prüfbar/)
   assert.match(intervalNote({i:58,r:true}),/keine Aussage zur Bedarfsdeckung/)
   const gummy=sum([[foodId('S342000'),100]],1)
   close(gummy.t[3],220)
   close(gummy.polyols,77)
   close(share(gummy.t[5],5,gummy.t[3],gummy),84)
   assert.match(subDetails(3,gummy),/2,4/)
   const split=sum([[foodId('S342000'),25],[foodId('S342000'),75]],2)
   close(carbEnergy(split.t[5],split),92.4)
   assert.match(dataCautions(sum([[foodId('P560100'),100]],1)),/162 kcal/)
   const veg=sum([[foodId('G650100'),100]],1)
   close(veg.t[7],5)
   assert.ok(veg.gaps[33].size&&veg.gaps[34].size)
   assert.match(correctionNotice(7,veg),/Aufteilung offen/)
   for(const [code,pattern] of [['H480100',/111 g/],['H764400',/116 g/]]){
    assert.match(dataCautions(sum([[foodId(code),100]],1)),pattern)
    assert.equal(dataCautions(sum([[foodId(code),0]],1)),'')
   }
   for(const code of ['H960000','M711100','W161000']){
    const s=sum([[foodId(code),100]],1)
    assert.ok(s.gaps[{H960000:27,M711100:17,W161000:13}[code]].size)
   }
   assert.equal(BLS.version,'BLS 4.0 · MRI 2025')
   const apple=foodId('F110100'), tea=foodId('N630000')
   assert.equal(food[apple][4],0.424)
   example=false
   current()[0].push([apple,150,0])
   close(sum().t[4],0.636)
   assert.equal(sum().t[3],87)
   assert.equal(rowFor(4)[1],'0,6 g')
   assert.ok(analysis().includes('0,6 g'))
   assert.equal(food[apple][31],0)
   assert.equal(sum().gaps[31].size,0)
   current()[0].push([tea,100,0],[foodId('T501100'),100,0])
   assert.equal(catalog.full[tea][3][BLS.headers.findIndex(h=>h.startsWith('PROT625 '))],'TR')
   assert.equal(rowFor(4)[3],'Teilsumme')
   assert.equal(rowFor(31)[3],'Teilsumme')
   assert.match(contributions(4),/Spuren \(TR\)/)
   assert.match(compare(40),/Teilsumme/)
   current()[0]=[[tea,100,0]]
   assert.equal(rowFor(4)[1],'offen')
   assert.match(compare(40),/Zufuhr<\/b><b>offen/)
   current()[0]=[]
   assert.doesNotMatch(compare(40),/<b>Zufuhr<\/b>/)
 })
 check('T-TAG', () => {
   const s=sum()
   // 130 g Dinkelvollkornbrötchen, B491000. Doppelzählung der Oligosaccharide im BLS entfernt.
   close(s.t[3],2075.85-130/100*2*.4); close(s.t[4],80.6803)
   close(Materia.calc(p).raw,1980.56432)
   assert.equal(energy(),1980)
   assert.equal(rowFor(3)[1],'2.075 kcal')
   assert.ok(rowFor(3)[2].includes('1.980 kcal'))
   assert.equal(rowFor(4)[1],'80,7 g')
   assert.ok(rowFor(4)[2].includes('56 g'))
   const original=csvRows()
   expert=true; allSources=true
   assert.deepEqual(csvRows(),original)
   p.sex=1
   close(Materia.calc(p).raw,2318.17572)
   assert.equal(energy(),2320)
   assert.equal(sum().t[3],s.t[3])
 })
 check('T-PROT', () => {
   assert.equal(lessonRoutes['beispiel-protein'],4)
   for(const i of priority){
     const [, , ,min,max,step,v]=lessons[i]
     for(const x of [min,max,v,v+step]){
       const data=lessonData(i,x)
       assert.doesNotMatch(lessonChart(i,data),/NaN|undefined/)
       for(const o of data.rs)assert.ok(src[o.k]&&locator(i,o)&&evidence(o,i).includes('Meine Einordnung'))
     }
   }
   for(const age of [40,64,65,85]){
     const data=lessonData(4,age),rs=data.rs
     assert.equal(data.val,60)
     assert.equal(rs.length,age<65?2:3)
     assert.equal(rs[0].x,age<65?56:70)
     close(rs[1].x,58.1)
     assert.match(evidence(rs[1],4),/ältere Erwachsene ausdrücklich/)
     assert.doesNotMatch(evidence(rs[1],4),/eigene Annahme/)
     assert.equal(referenceMarks(rs,data.mx).match(/class="rmark /g).length,2)
     if(age>=65){
       const o=rs[2]
       assert.deepEqual([o.a,o.k,o.t,o.x],['S','senior','min',70])
       assert.match(sourceLink(4,o),/Empfehlung 2 \(R2\)/)
       assert.match(smallBasis(4,o),/mindestens 1 g\/kg Körpergewicht × 70 kg/)
       assert.match(evidence(o,4),/Empfehlungsgrad B.*100 %/)
       assert.match(lessonChart(4,data),/DGE\/ÖGE · Schätzwert.*ESPEN · Geriatrische Empfehlung.*≥ 70 g/)
     }
   }
   for(const sex of [0,1]) for(const age of [19,24,25,40,50,51,64,65,70,95]) {
     p={...defaults(),sex,age}
     const [d,e]=refs(4)
     assert.deepEqual([d.k,d.t,d.x],['protein',age>=65?'est':'point',age>=65?70:56])
     assert.equal(e.k,'efsa'); assert.equal(e.t,'pri'); close(e.x,58.1)
     const label=age<25?'19 bis unter 25':age<51?'25 bis unter 51':age<65?'51 bis unter 65':'65 Jahre und älter'
     assert.ok(locator(4,d).includes(label))
     assert.ok(rowFor(4)[2].includes(age>=65?'70 g (Schätzwert)':'56 g (Empfohlene Zufuhr)'))
     assert.equal(rowFor(4)[1],'80,7 g')
     assert.ok(pages.protein().includes('id="compareAge"'))
     assert.ok(compare(age).includes(fmtRef(d,4))&&compare(age).includes(fmtRef(e,4)))
     assert.equal(calcAge(age),Materia.protein(1,age).dge)
   }
   p={...defaults(),kg:66,age:64}
   assert.match(compare(65),/66 g.*54,78 g/)
   assert.equal(p.age,64)
   assert.equal(compare(18),'')
   for (const change of [{age:18},{age:96},{kg:50},{kg:90},{kg:null},{age:null},{cm:0},{activity:8},{diabetes:true},{stage:2}]) {
     p={...defaults(),...change}
     assert.deepEqual(refs(4),[])
     blockedProtein()
   }
 })
 check('T-KLIN', () => {
   for (const flag of ['sarc','kidney','absorb']) {
     p={...defaults(),[flag]:1}
     blockedProtein()
     for(const i of [...priority,40]) assert.deepEqual(refs(i),[])
   }
   p={...defaults(),kidney:true,diabetes:true}
   for(const i of [4,7,28,40]) assert.deepEqual(refs(i),[])
   p={...defaults(),age:78,kidney:true,sarc:true}
   const savedProfile={...p}
   assert.equal(lessonData(4,65).rs[2].k,'senior')
   assert.deepEqual(p,savedProfile)
   assert.deepEqual(refs(4),[])
   sim={from:0,to:foodId('F110100'),g:150}
   for (expert of [false,true]) for(allSources of [false,true]) {
     assert.equal(compareSet(4,currentTotals(),sum()).now.length,0)
     assert.ok(analysis().includes('Protein individuell planen'))
     assert.ok(!side().includes('data-idea='))
     for (const reference of [rowFor(4)[2],rowFor(4)[6]]) {
       assert.match(reference,/KDIGO.*ESPEN/)
       assert.doesNotMatch(reference,/DGE|EFSA|\d\s*g\b/)
     }
   }
   blockedProtein()
   assert.match(pages.protein(),/Protein individuell planen.*Ärztin.*data-clinical="1".*KDIGO und ESPEN/)
   openEvidence(4)
   assert.match(modal,/Protein individuell planen[\s\S]*KDIGO[\s\S]*ESPEN/)
   assert.ok(pages.qualitaet().includes('#protein'))
   blockedProtein()
   for(const opts of [{age:40},{age:75},{age:74,diabetes:true},{age:66,training:1,splitSport:true,netWeek:2100},{age:33,stage:1,trimester:2},{age:34,stage:2},{age:76,lowIntake:true},{age:50,absorb:true}]){
    p={...defaults(),kidney:true,sarc:true,...opts}
    assert.equal(clinical().includes('auf dein Alter'),p.age<65)
    assert.match(clinical(),/keine feste Obergrenze/)
    for(expert of [false,true])for(allSources of [false,true]){
     hiddenSources=new Set(allSources?[]:['D','E','S'])
     manual=false
     sim={from:0,to:foodId('F110100'),g:150}
     assert.deepEqual(refs(4),[])
     assert.equal(preference(4),null)
     assert.equal(compareSet(4,currentTotals(),sum()).now.length,0)
     assert.match(analysis(),/Protein individuell planen/)
     const row=rowFor(4)
     assert.notEqual(row[1],row[4])
     for(const refText of [row[2],row[6]]){
      assert.match(refText,/individuell planen.*KDIGO.*ESPEN/)
      assert.doesNotMatch(refText,/\d\s*g\b|DGE|EFSA/)
     }
     manual=true;manualDraft={4:'48'};sim=null
     assert.match(rowFor(4)[1],/48/)
     assert.match(rowFor(4)[2],/individuell planen/)
     assert.deepEqual(refs(4),[])
    }
   }
   manualDraft={3:'350'}
   assert.equal(rowFor(4)[3],'Keine Angabe · Ärztlich klären')
   manual=false;example=false
   current()[0]=[[foodId('F110100'),150,0],[foodId('N630000'),100,0]]
   assert.equal(rowFor(4)[3],'Teilsumme · Ärztlich klären')
 })
 check('T-KONFLIKT',()=>{
   const base={question:'Testmenge',unit:'Einheiten',period:'am Tag',basis:'Gesamt',location:'Beispiel'}
   const lower={...base,population:'Gruppe A',source:'Fiktiv A',url:'https://example.org/a',op:'min',value:35}
   const upper={...base,population:'Gruppe B',source:'Fiktiv B',url:'https://example.org/b',op:'max',value:25}
   const pair={i:4,applies:x=>x.age===40,review:'unresolved',lower,upper}
   for(const change of [{op:'min'},{unit:'mg'},{basis:'nur Präparate'},{period:'je Woche'},{value:35},{value:40},{location:''},{question:'andere Frage'}])
    assert.equal(!!incompatible({...pair,upper:{...upper,...change}},p),false)
   assert.ok(incompatible({...pair,upper:{...upper,value:35,op:'lt'}},p))
   assert.ok(!incompatible({...pair,review:'resolved'},p))
   assert.ok(!incompatible(pair,{...p,age:72}))
   clinicalPairs.push(pair)
   try{
    for(expert of [false,true])for(allSources of [false,true])for(const simulate of [false,true]){
     hiddenSources=new Set(['D','E','G'])
     sim=simulate?{from:0,to:41008,g:100}:null
     const html=nutrient(4,currentTotals(),sum())
     assert.match(html.split('<div class="rowbody"')[0],/⚠ Zielkonflikt.*Beide Empfehlungen/)
     assert.match(html,/mindestens 35.*Fiktiv A.*höchstens 25.*Fiktiv B/s)
     assert.doesNotMatch(html,/data-ref=|data-opinion|class="rmark|class="bar reach|data-limit/)
     assert.ok(!proposals().includes('data-idea='))
     assert.equal(ref(4),null);assert.ok(ref(3)>0)
     assert.match(calc(),/Zielkonflikt/)
     assert.equal(compare(40),'')
     openEvidence(4);assert.match(modal,/Fiktiv A.*Fiktiv B/s)
     const row=rowFor(4)
     assert.match(row[1],/80,7/)
     for(const k of simulate?[2,6]:[2])assert.match(row[k],/Zielkonflikt.*Fiktiv A.*Fiktiv B/)
     if(simulate)assert.notEqual(row[1],row[4])
    }
   }finally{clinicalPairs.pop()}
   assert.equal(ref(4),56)
   p={...defaults(),kidney:true,sarc:true}
   assert.doesNotMatch(analysis(),/Zielkonflikt/)
 })
 check('T-MITTEL',()=>{
   example=false;week=true
   const apple=foodId('F110100'),tea=foodId('N630000')
   current()[0]=[[apple,100,0],[tea,50,0]]
   current()[2]=[[apple,400,0]]
   current()[5]=[[apple,200,0]]
   partlyRecorded.add(partialKey(2))
   const original=JSON.stringify(dayList())
   assert.equal(dayDivisor(),3)
   assert.match(analysis(),/Alle erfassten \(3\).*Nur vollständige \(2\)/s)
   completeRequested=true
   assert.equal(dayDivisor(),2)
   assert.equal(incompleteLog(),false)
   assert.deepEqual(includedDays(),[true,false,false,false,false,true,false])
   assert.equal(JSON.stringify(dayList()),original)
   close(sum().t[3],sum([...current()[0],...current()[5]],2).t[3])
   assert.equal(rowFor(4)[3],'Teilsumme')
   assert.match(csvRows()[0][1],/2 vollständig erfassten Tagen.*einbezogen/)
   assert.match(contributions(3),/150 g pro Tag/)
   const snapshot=fileSnapshot()
   assert.equal(snapshot.entry.days[2][0].grams,400)
   completeRequested=false;restoreFile(parseFile(JSON.stringify(snapshot)))
   assert.ok(onlyComplete())
   assert.throws(()=>checkFile({...snapshot,completeOnly:'true'}))
   const old=historicFile(snapshot,'0.29.0')
   assert.equal(checkFile(old).completeOnly,false)
   stack=[{from:apple,to:apple,g:75}];sim={from:0,to:41008,g:20}
   const prediction=currentTotals()
   assert.match(coverageHint(),/disabled/)
   assert.ok(commitPlan());close(sum().t[3],prediction.t[3])
   assert.deepEqual(fileSnapshot().entry.days[2],snapshot.entry.days[2])
   assert.equal(current()[5][0][1],100)
   assert.equal(current()[0][0][1],50)
   partlyRecorded.add(partialKey(5))
   assert.equal(dayDivisor(),1)
   partlyRecorded.add(partialKey(0))
   assert.equal(onlyComplete(),false)
   assert.equal(dayDivisor(),3)
   assert.match(coverageHint(),/Noch kein Tag/)
   assert.doesNotMatch(coverageHint(),/data-average/)
   partlyRecorded.clear();assert.doesNotMatch(coverageHint(),/data-average/)
   manual=true;assert.equal(onlyComplete(),false)
 })
 check('T-LUECKEN',()=>{
   example=false;week=true
   assert.match(analysis(),/mindestens ein Lebensmittel/)
   const apple=foodId('F110100')
   current()[1]=[[apple,100,0]];current()[4]=[[apple,200,0]];current()[6]=[[apple,0,1]]
   assert.equal(dayDivisor(),2);close(sum().t[3],87)
   assert.match(analysis(),/Durchschnitt aus 2 von 7 Tagen/)
   assert.match(csvRows()[0][1],/2 von 7 Tagen/)
   assert.match(contributions(3),/150 g pro Tag/)
   partlyRecorded.add(partialKey(4))
   assert.match(charts(),/Mahlzeiten oder Getränke/)
   assert.doesNotMatch(charts(),/class="bar reach|Referenz erreicht/)
   const saved=fileSnapshot()
   restoreFile(parseFile(JSON.stringify(saved)));assert.ok(incompleteLog())
   assert.throws(()=>checkFile({...saved,partial:['ja']}))
   const old=historicFile(saved,'0.28.2')
   assert.ok(!checkFile(old).partial.some(Boolean))
   sim={from:apple,to:apple,g:75};stack=[{from:0,to:41008,g:30}]
   const preview=currentTotals()
   assert.ok(commitPlan());close(sum().t[3],preview.t[3])
   assert.deepEqual(dayList().map(hasFood),[false,true,false,false,true,false,false])
   assert.equal(current()[1][0][1],50);assert.equal(current()[4][0][1],100)
   assert.ok(incompleteLog())
   manual=true;manualDraft={3:'2000',7:'30',4:'0'}
   const bounds=[{t:'min',x:25},{t:'min',x:35}]
   assert.match(betweenMinimums(bounds,sum(),7),/niedrigere Empfehlung/)
   assert.equal(rowFor(4)[1],'0 g');assert.equal(rowFor(10)[1],'Keine Angabe')
   partlyRecorded.add(partialKey(0))
   assert.equal(betweenMinimums(bounds,sum(),7),'')
   p.diabetes=true
   assert.equal(refs(7).some(o=>o.k==='ada'),false)
   assert.match(nutrient(7,sum(),sum()),/Umrechnung auf den Tag offen/)
   assert.match(csvRows()[0][1],/Mahlzeiten oder Getränke fehlen/)
   p.diabetes=false
   restoreFile(parseFile(JSON.stringify(fileSnapshot())));assert.ok(incompleteLog())
   manual=false;week=false;example=false
   current()[0]=[[apple,100,0],[foodId('N630000'),100,0]]
   assert.match(gapInfo(4,sum()),/bekannten Mengen/)
   assert.equal(betweenMinimums(bounds,sum(),4),'')
 })
 check('T-FASER', () => {
   assert.deepEqual(rulesFor(7,2000),[['fiber','min',30],['efFiber','ai',25]])
   p.diabetes=true
   assert.equal(lessonRoutes['beispiel-ballaststoffe'],7)
   for (const [kcal,x] of [[1200,16.8],[2000,28],[2500,35],[3000,42],[3200,44.8]]) {
     const lesson=lessonData(7,kcal)
     assert.equal(lesson.val,32)
     assert.deepEqual(lesson.rs.map(o=>o.x),[35,x,30])
     assert.equal(referenceMarks(lesson.rs,lesson.mx).match(/class="rmark /g).length,kcal===2500?2:3)
     assert.equal(lesson.note.includes('stimmen bei dieser Energiezufuhr überein'),kcal===2500)
     assert.deepEqual(rulesFor(7,kcal),[['easd','min',35],['ada','min',x],['ddg','advice',30]])
   }
   assert.deepEqual(rulesFor(7,0),[['easd','min',35],['ddg','advice',30]])
   const before=rowFor(7)[2]
   p.activity=3
   assert.notEqual(energy(),1980)
   assert.equal(rowFor(7)[2],before)
   sim={from:0,to:foodId('F110100'),g:150}
   const [day,change]=[rowFor(7)[2],rowFor(7)[6]]
   assert.equal(day,before)
   assert.match(day,/29 g/); assert.match(change,/30,3 g/)
   close(refs(7,currentTotals().t[3])[1].x,30.26534)
   assert.ok(charts().includes('29 g → ≥ 30,3 g'))
 })
 check('T-DDG', () => {
   const guide=pages.ddg()
   const pdfPages=[2,3,3,3,4,4,4,5,5,5,5,6,6,6,7,7,7,8,8,8,8,9,9,9,10,10,11,11,11,11,12,12,12,13,14]
   const topics=ddgGroups.flatMap(([,items])=>items).sort(([a],[b])=>a-b)
   assert.equal(topics.length,35)
   topics.forEach(([id,page,title,body],index)=>{
     assert.equal(id,index+1)
     assert.equal(page,pdfPages[index])
     assert.ok(guide.includes(title)&&guide.includes(body))
     assert.ok(ddgTopic(topics[index]).includes('PDF-S. '+page))
     assert.ok(ddgTopic(topics[index]).includes('10.1055/a-2874-4254'))
   })
   assert.match(guide,/Ausgabe 2026.*Begleittext/)
   assert.match(guide,/GLP-1.*GIP.*100 % der empfohlenen Tageszufuhr/s)
   assert.match(guide,/keine Schwelle mehr/)
   for(const page of [guide,pages[qualityExamples[6][0]]()]){
    assert.match(page,/beide Quellen zusammen/)
    for(const k of ['ddg','whoTransOrigin','dgeTrans'])assert.ok(page.includes(src[k][1]))
   }
   assert.match(guide,/PDF-S. 13–14/)
   assert.doesNotMatch(guide,/konnte ich noch nicht prüfen|Abgleich mit dem Volltext 2026 steht aus/)
   assert.doesNotMatch(ddgIncretins(),/0,8\s*g|1,5\s*g|25–30/)
   const incretin=proteinSituations().split('id="incretinProtein"')[1].split('<h3>')[0]
   assert.match(incretin,/sehr wenig isst.*und.*rasch abnimmst.*EASO und ESPEN.*1,0–1,5 g pro kg angepasstem Körpergewicht.*60 g/s)
   assert.doesNotMatch(incretin,/100 %|0,8 g|fettfreie Masse/)
   assert.match(guide,/60 bleibt im Kasten offen/)
   assert.match(guide,/Metformin/)
   assert.match(topics[17][3],/30 g am Tag.*15 g je 1.000 kcal.*Evidenz gering.*20 auf 35 g/)
   assert.match(topics[14][3],/GFR über 60.*10–25 %.*15–25 %.*0,8 g/)
   assert.match(topics[15][3],/zwölf Monaten.*23–32 %/)
   assert.match(topics[34][3],/Stationär.*Ambulant.*Behandlungsteam/)
   for(const [i,ids] of Object.entries(ddgRows)){
     const section=ddgReading(+i)
     assert.equal(section.match(/data-topic=/g).length,ids.length)
     assert.match(section,/Allgemeine Hinweise/)
     for(const id of ids)assert.ok(section.includes(topics[id-1][2]))
   }
   assert.doesNotMatch(analysis(),/data-ddg-read=/)
   assert.match(allSourcePages(),/href="#ddg"/)
   assert.doesNotMatch(guide,/NaN|undefined|data-evidence=/)
   assert.ok(src.ada[1].endsWith('dc27-S005'))
   assert.equal(refstr(7,2000).includes('DDG'),false)
   p.diabetes=true
   assert.equal(pages.ddg(),guide)
   assert.doesNotMatch(analysis(),/data-ddg-read=/)
   expert=true
   for(const i of Object.keys(ddgRows))assert.ok(analysis().includes(`data-ddg-read="${i}"`))
   assert.doesNotMatch(rowFor(4)[2],/DDG|10–25/)
   for(let cal=1200;cal<=3200;cal+=50){
     const scenario=lessonData(7,cal)
     const [easd,ada,ddg]=scenario.rs
     assert.equal(easd.x,35)
     close(ada.x,cal*.014)
     assert.equal(ddg.x,30)
     close(ddg.densityAmount,cal*.015)
     assert.equal(fmtRef(ddg,7),'30 g')
     assert.match(lessonChart(7,scenario),/DDG · Beratungswert/)
     assert.match(evidence(ddg,7),/geringe Evidenz/)
     assert.match(sourceLink(7,ddg),/10\.1055\/a-2874-4254.*PDF-S\. 8.*27\.12\.2026/)
   }
   assert.match(refstr(7,2500),/DDG 30 g \(Beratungswert\).*15 g je 1.000 kcal.*37,5 g.*PDF-S\. 8/)
   assert.match(refstr(7,0),/Umrechnung offen/)
   assert.doesNotMatch(refstr(7,0),/ADA |rechnerisch 0 g/)
   const items=totals(),values={...sum(items,1),items}
   values.t[7]=32; values.t[3]=2500
   const row=nutrient(7,values,values)
   assert.equal(row.match(/class="rmark /g).length,2)
   assert.match(row,/data-ref="ddg"/)
   assert.doesNotMatch(row,/class="bar reach"/)
   hiddenSources.add('B')
   assert.doesNotMatch(nutrient(7,values,values),/data-ref="ddg"/)
   assert.match(rowFor(7)[2],/DDG 30 g/)
   hiddenSources.clear()
   sim={from:0,to:foodId('F110100'),g:150}
   assert.match(rowFor(7)[2],/rechnerisch 31,12 g/)
   assert.match(rowFor(7)[6],/rechnerisch 32,43 g/)
   for(const flag of ['kidney','sarc','stage','absorb']){
     p={...defaults(),diabetes:true,[flag]:true}
     assert.deepEqual(refs(7,2500),[])
     assert.doesNotMatch(rowFor(7)[2]+rowFor(7)[6],/DDG|30 g|35 g/)
     assert.equal(pages.ddg(),guide)
   assert.doesNotMatch(analysis(),/data-ddg-read=/)
   expert=true
     assert.doesNotMatch(analysis(),/data-ddg-read=/)
     assert.deepEqual(refs(4,2500),[])
   }
 })
 check('T-SALZ', () => {
   assert.equal(lessonRoutes['beispiel-salz'],28)
   const [, ,label,min,max,step]=lessons[28]
   assert.equal(label,'Zusätzliches Salzäquivalent')
   assert.deepEqual([min,max,step],[0,4,.05])
   const stored=JSON.stringify(csvRows())
   for(let j=0;j<=80;j++){
     const data=lessonData(28,j/20)
     assert.equal(data.val,(90+j)/20)
     assert.deepEqual(data.rs.map(o=>[o.k,o.t,o.x]),[['salt','max',6],['whosalt','lt',5],['ada','lt',5.75]])
     const html=lessonChart(28,data)
     assert.equal(html.match(/class="rmark /g).length,3)
     assert.match(html,/DGE · Orientierungswert.*≤ 6 g.*WHO · Erwachsene.*< 5 g.*ADA · Bei Typ-2-Diabetes.*< 5,75 g.*klinischer Eignung/)
     assert.doesNotMatch(html,/NaN|undefined|DGE\/ÖGE/)
     assert.ok(html.includes(fmt(data.val,2)+' g pro Tag'))
     const expected=j<10?/unter allen drei/:j===10?/Genau 5 g erfüllen die WHO-Empfehlung nicht/:
       j<25?/über dem WHO-Marker.*unter dem ADA-Marker/:j===25?/Genau 5,75 g entsprechen 2.300 mg Natrium.*ADA empfiehlt weniger/:
       j<30?/über den Markern von WHO und ADA.*unter dem Orientierungswert/:j===30?/Genau 6 g liegen noch innerhalb/:/über allen drei/
     assert.match(data.note,expected)
   }
   const marks=lessonData(28,1.25).rs
   assert.match(saltReading(marks),/#page=20".*BLS 4.0/)
   assert.match(saltReading(marks),/2.300 mg Natrium.*klinisch geeignet.*2,5.*5,75 g Salzäquivalent.*dc27-S005/)
   const buttons=saltButtons(marks)
   for(const [delta,amount] of [['0.5','5'],['1.25','5,75'],['1.5','6']]){
     assert.ok(buttons.includes(`data-salt-extra="${delta}" aria-pressed="false">${amount} g`))
   }
   assert.match(sourceLink(28,marks[2]),/5\.19 zu Natrium.*dc27-S005/)
   assert.match(evidence(marks[2],28),/Evidenzgrad B.*2.300 mg Natrium.*klinisch geeignet/)
   assert.equal(JSON.stringify(csvRows()),stored)
   const saved=p
   for(const flag of ['kidney','sarc','stage','absorb']){
     p={...defaults(),diabetes:true,[flag]:true}
     sim={from:0,to:foodId('F110100'),g:150}
     assert.equal(lessonData(28,1.25).rs.length,3)
     assert.deepEqual(refs(28),[])
     assert.doesNotMatch(rowFor(28)[2]+rowFor(28)[6],/ADA|WHO|DGE/)
   }
   p=saved; sim=null
   assert.deepEqual(rulesFor(28),[['salt','max',6],['efSalt','equiv',5],['whosalt','lt',5]])
   assert.deepEqual(rulesFor(40),[['sodium','est',1500],['efNa','safe',2000]])
   const items=totals(), values={...sum(items,1),items}
   for (const [x,warn] of [[4.99,false],[5,true],[6,true],[6.01,true]]) {
     values.t[28]=x
     assert.equal(nutrient(28,values,values).includes('Grenze beachten'),warn)
     // Nur der DGE-Marker steuert die Färbung, beide Quellen steuern den Hinweis.
     assert.equal(nutrient(28,values,values).includes('class="bar above"'),x>6)
   }
   const salt=foodId('R111000')
   close(sum([[salt,1]],1).t[28],0.953625)
   close(sum([[salt,1]],1).t[40],381.45)
   close(4.5+sum([[salt,.5]],1).t[28],4.9768125)
   assert.equal(lessonData(28,.5).val,5)
   p.diabetes=true
   assert.deepEqual(rulesFor(40),[['ada','lt',2300]])
   for(const i of [28,40])assert.match(refstr(i),/klinischer Eignung.*2027.*5\.19/)
   assert.deepEqual(rulesFor(28),[['ada','lt',5.75]])
   close(ref(28),ref(40)*2.5/1000)
   assert.match(rowFor(28)[2],/Salzfaktor 2,5/)
   for(const [x,warn] of [[5.749,false],[5.75,true],[5.751,true]]) {
     values.t[28]=x
     assert.equal(nutrient(28,values,values).includes('Grenze beachten'),warn)
   }
   assert.equal(amount({...values,t:{...values.t,28:5.749}},28).text,'< 5,75 g')
   assert.equal(amount({...values,t:{...values.t,28:5.751}},28).text,'> 5,75 g')
   assert.equal(amount({...values,t:{...values.t,28:5.75}},28).text,'5,75 g')
   example=false
   const missing=foodId('F556100')
   for(const [code,reason] of [['F556100','ohne Mengenangabe'],['H130100','unter der Nachweisgrenze'],['F302100','unter der Bestimmungsgrenze'],['R421300','unter der Bestimmungsgrenze'],['Q550000','unter der Nachweis- oder Bestimmungsgrenze']]){
     current()[0]=[[foodId(code),100,0]]
     for(const i of [28,40]){
       const u=sum(),html=nutrient(i,u,u)
       assert.equal(u.gaps[i].size,1)
       const row=rowFor(i)
       assert.equal(row[1],'offen')
       assert.equal(row[3],'Offen')
       assert.match(html,/class="amt">offen<\/span>/)
       assert.ok(contributions(i).includes(reason))
       assert.doesNotMatch(html,/class="bar (reach|above)"/)
     }
     assert.match(charts(),/Salz aus Natrium/)
   }
   current()[0]=[[foodId('Q140000'),100,0]]
   assert.equal(rowFor(28)[1],'0 g')
   assert.equal(rowFor(40)[1],'0 mg')
   assert.equal(sum().gaps[28].size,0)
   current()[0]=[[foodId('F110100'),10,0]]
   assert.equal(rowFor(28)[1],'< 0,01 g')
   assert.equal(rowFor(40)[1],'< 1 mg')
   assert.ok(analysis().includes('< 0,01 g'))
   p.diabetes=false
   current()[0]=[[missing,100,0]]
   sim={from:0,to:salt,g:1}
   assert.deepEqual(rowFor(28).slice(3,6),['Offen','0,95 g','Teilsumme'])
   assert.deepEqual(rowFor(40).slice(3,6),['Offen','381 mg','Teilsumme'])
   assert.match(charts(),/Vergleich unvollständig/)
   current()[0].push([salt,1,0])
   assert.match(side(),/Zugegebenes Speisesalz halbieren<small>Vergleich unvollständig/)
   assert.match(charts(),/0,95 g<small>Teilsumme<\/small>/)
   sim={from:missing,to:missing,g:0}
   assert.deepEqual(rowFor(28).slice(3,6),['Teilsumme','0,95 g','Berechnet'])
   assert.deepEqual(rowFor(40).slice(3,6),['Teilsumme','381 mg','Berechnet'])
   current()[0]=[[salt,1,0]]
   sim={from:salt,to:missing,g:100}
   assert.deepEqual(rowFor(28).slice(4,6),['offen','Offen'])
   assert.match(charts(),/Vergleich unvollständig/)
   week=true
   for(let j=1;j<7;j++)current()[j]=[[missing,100,0]]
   sim={from:missing,to:missing,g:0}
   assert.deepEqual(rowFor(28).slice(3,6),['Teilsumme','0,14 g','Berechnet'])
   assert.equal(rowFor(28)[1],'0,14 g')
   assert.equal(rowFor(40)[3],'Teilsumme')
 })
 check('T-D', () => {
   expert=true
   for(const age of [19,40,64,65,95]) for(const sex of [0,1]){
     p={...defaults(),age,sex}
     const group=age<65?'Jugendliche und Erwachsene (15 bis unter 65 Jahre)':'Erwachsene (ab 65 Jahre)'
     const expected='Tabelle „Vitamin D“ · '+group+' · fehlende endogene Synthese · Fußnote c'
     assert.equal(locator(31,refs(31)[0]),expected)
     openEvidence(31,'vd')
     for(const text of [rowFor(31)[2],analysis(),modal])assert.ok(text.includes(expected))
     assert.deepEqual(rulesFor(31),[['vd','est',20],['efVitD','ai',15],['efUL','ul',100]])
     assert.match(rowFor(31)[2],/fehlende endogene Synthese.*Obergrenze 100/)
   }
   p.age=40
   for(let x=0;x<=30;x++){
     const data=lessonData(31,x), chart=lessonChart(31,data)
     assert.equal(data.val,x)
     assert.equal(data.mx,30)
     assert.equal(chart.match(/class="rmark /g).length,2)
     assert.match(chart,/left:50%.*left:66\.66/)
     assert.match(chart,/15 µg · 600 I\.E\..*minimaler.*20 µg · 800 I\.E\..*fehlender/)
     assert.doesNotMatch(chart,/efUL|Obergrenze|rmark ul|4\.000|reach/)
     assert.match(data.note,x<15?/weniger/:x===15?/angemessenen/:x<20?/zwischen/:x===20?/Schätzwert/:/über beiden/)
   }
   const marks=lessonData(31,5).rs
   assert.deepEqual([...vitDButtons(marks).matchAll(/data-vit-d="(\d+)"/g)].map(m=>+m[1]),[5,15,20])
   assert.match(vitDReading(marks),/100 µg Vitamin-D-Äquivalente .*D₂ oder D₃ 4\.000 I\.E\./)
   assert.match(vitDReading(marks),/1 µg = 40 I\.E\./)
   assert.match(vitDReading(marks),/#page=19/)
   const row=()=>nutrient(31,sim?sum(altered(),1):sum(),sum())
   assert.equal(row().match(/class="rmark /g).length,2)
   assert.match(row(),/vitLimit.*efUL.*4\.000 I\.E\./)
   assert.match(rowFor(31)[2],/Angemessene Zufuhr.*minimaler Eigenbildung/)
   assert.match(rowFor(31)[2],/Obergrenze 100 µg VDE · 4\.000 I\.E\. \(nur D₂\/D₃\)/)
   assert.match(rowFor(31)[1],/µg · .*I\.E\./)
   hiddenSources.add('E')
   assert.deepEqual(compareSet(31,sum(),sum()).now.map(o=>o.k),['vd','efUL'])
   assert.equal(row().match(/class="rmark /g).length,1)
   assert.match(row(),/vitLimit.*efUL/)
   openEvidence(31,'efVitD')
   assert.match(modal,/Angemessene Zufuhr · im Detailvergleich/)
   assert.match(modal,/Tolerierbare Obergrenze · gesonderter Sicherheitshinweis/)
   assert.ok(rowFor(31)[2].includes('600 I.E.'))
   hiddenSources.clear()
   assert.equal(show(0,31),'0 µg · 0 I.E.')
   assert.equal(show(.1575,31),'0,16 µg · 6,3 I.E.')
   assert.equal(show(.0001,31),'< 0,01 µg · < 0,01 I.E.')
   assert.equal(vitDUnits(null),'offen')
   const herring=foodId('T102100'),unknown=foodId('T501100')
   example=false
   current()[0]=[[unknown,100,0]]
   assert.equal(rowFor(31)[1],'offen')
   current()[0].push([herring,100,0])
   assert.equal(rowFor(31)[1],'16 µg · 640 I.E.')
   assert.equal(rowFor(31)[3],'Teilsumme')
   current()[0]=[[herring,100,0]]
   assert.match(contributions(31),/16 µg · 640 I\.E\./)
   sim={from:0,to:herring,g:50,n:31}
   assert.equal(rowFor(31)[4],'24 µg · 960 I.E.')
   assert.match(rowFor(31)[6],/15 µg · 600 I\.E\./)
   assert.equal(difference(sum(altered(),1),sum(),31),'+8 µg · +320 I.E.')
   assert.equal(difference(sum(),sum(altered(),1),31),'−8 µg · −320 I.E.')
   assert.equal(row().match(/class="rmark /g).length,4)
   assert.doesNotMatch(row(),/rmark ul|bar reach/)
   for(const flag of ['kidney','sarc','absorb']){
    p={...defaults(),[flag]:1}
    assert.deepEqual(refs(31),[])
    assert.doesNotMatch(row(),/vitLimit|efVitD|efUL|rmark /)
    for(const j of [2,6])assert.equal(rowFor(31)[j],'Klinische Einordnung offen')
   }
   const guide=vitDPage()
   for(const value of ['Pflegeheim','75 Jahren','Prädiabetes','Adipositas','Magenbypass','Osteoporose','Nierenkrankheit','Thiazide','Schwangerschaft','Rachitisprophylaxe','400–500 I.E.','20 µg (800 I.E.)'])assert.ok(guide.includes(value),value)
   for(const [,url] of Object.values(vitDSources))assert.ok(guide.includes(url))
   assert.ok([row(),vitDReading(marks),allSourcePages(),ddgReading(31)].every(h=>h.includes('href="#vitamin-d"')))
   p={...defaults(),diabetes:true,age:75}
   assert.equal(vitDPage(),guide)
   assert.deepEqual(rulesFor(31),[['vd','est',20],['efVitD','ai',15],['efUL','ul',100]])
 })
 check('T-FE', () => {
   for(const age of [19,24,25,40,50,51,64,65,95]) for(const sex of [0,1]) {
     const expected=sex?[11,11,11,11,11]:age>=65?[14,14,14,14,14]:[null,16,age<25?null:14,11,null]
     for (const [iron,value] of expected.entries()) {
       p={...defaults(),age,sex,iron}
       const extra=sex||age<65&&[1,2].includes(iron)?[['efFe','pri',sex||iron===2?11:16],['iomFe','rda',sex||iron===2?8:18]]:[]
       assert.deepEqual(rulesFor(36),value===null?[]:[['fe','point',value],...extra])
     }
   }
   for(const stage of [1,2]) {
     p={...defaults(),stage,iron:4}
     assert.equal(ref(36),stage===1?27:16)
   }
   for(const [x,expected] of [[1,[16,16,18]],[2,[14,11,8]],[3,[11]]]){
    const initial=lessonData(36,x)
    assert.deepEqual(initial.rs.map(o=>o.x),expected.slice(0,2))
    assert.doesNotMatch(lessonChart(36,initial),/18 mg|8 mg/)
    const data=lessonData(36,x,true)
    assert.equal(data.val,13)
    assert.deepEqual(data.rs.map(o=>o.x),expected)
    assert.equal((lessonChart(36,data).match(/class="rmark /g)||[]).length,new Set(expected).size)
    for(const o of data.rs)assert.match(evidence(o,36),/Meine Einordnung/)
   }
   assert.match(ironReading(),/40 mg.*Obergrenze/s)
   assert.match(ironReading(),/Speiseplan allein belegt keinen Eisenmangel.*16 mg.*keine feste Dauer/s)
 })
 check('T-REF',()=>{
   assert.equal(Object.keys(readingNotes).length,40)
   for(const sex of [0,1]){
    p={...defaults(),sex,phytate:2}
    for(const [i,id,table,page] of [[11,'magnesium',sex?5:7,sex?45:47],[38,'vitc',sex?9:11,sex?72:74],[54,'selenium',sex?5:7,sex?45:47],[43,'vite',sex?9:11,sex?72:74]]){
     const ref=refs(i).find(o=>o.a==='E')
     const at='Tabelle '+table+', S. '+page
     for(const html of [sourceLink(i,ref),comparisonRead(id,sex),refstr(i)]){
      assert.ok(html.includes('2017_09_DRVs_summary_report.pdf#page='+page)&&html.includes(at),id+' · '+at)
     }
    }
   }
   const chloride=comparisonRead('chloride',0)
   assert.ok(chloride.includes(materiaIndex.urls.R_protein)&&chloride.includes(src.auNutrients[1]))
   assert.equal((chloride.match(/Im Vergleich offen/g)||[]).length,2)
   assert.equal(referenceUrl('https://www.anses.fr/system/files/NUT2012SA0103Ra-2.pdf#page=47',0),'https://www.anses.fr/system/files/NUT2012SA0103Ra-2.pdf#page=47')
   p=defaults()
   for(const id in materiaIndex.rows)for(const sex of [0,1])for(const show of [true,false]){
    const html=comparisonRead(id,sex,show)
    assert.doesNotMatch(html,/undefined|NaN|Infinity/)
    assert.equal((html.match(/class="benchRow /g)||[]).length,show?6:2)
    if(id==='vitd')assert.match(html,/800 I.E./)
   }
   const standard=modelB12()
   assert.match(standard,/6,62 µg.*4,36 µg.*1,22 µg.*0,76 µg · Teilsumme.*Nachweisgrenze/s)
   assert.equal(catalog.component('H861000','VITB12').status,'below-limit')
   assert.match(comparisonPage('b12'),/data-item="b12".*Wochenmittel/s)
   week=true;diet=2;example=false
   assert.equal(modelB12(),standard)
   week=false;diet=1;example=true
   assert.match(pages.vergleich(),/Fluorid.*3,3 mg/s)
   p={...defaults(),iron:1,phytate:2}
   const day=sum()
   for(const i of mainIds){
    const comparison=compareSet(i,day,day)
    assert.deepEqual(comparison.now.filter(o=>o.t!=='ul').map(o=>o.a),wider[i]?[...wider[i][6]]:['D','E'])
    const row=nutrient(i,day,day)
    assert.doesNotMatch(row,/data-more=|data-extra=/)
    expert=true
    if(!wider[i]||comparisonExtras(i,refs(i)).length)assert.match(nutrient(i,day,day),/aria-expanded="false" aria-controls="more/)
    expert=false
    assert.doesNotMatch(row,/undefined|NaN|Infinity/)
   }
   expert=true
   assert.match(nutrient(4,day,day),/Meine Einordnung.*Mindestmaß.*1,2 g/s)
   assert.match(nutrient(5,day,day),/> 50 E%.*45–60 E%/s)
   assert.match(nutrient(39,day,day),/600 mg Phytat/)
   assert.deepEqual(rulesFor(8),[['b12','est',4],['efB12','ai',4],['usb12','rda',2.4]])
   const before=JSON.stringify(csvRows())
   allSources=true
   assert.equal(JSON.stringify(csvRows()),before)
   assert.doesNotMatch(before,/Meine Einordnung|Mindestmaß|1,2 g\/kg/)
   for(const change of [{age:65},{kidney:true},{sarc:true},{kg:120},{stage:2},{absorb:true},{diabetes:true}]){
    p={...defaults(),...change}
    assert.doesNotMatch(nutrient(4,day,day)+pages.protein(),/Meine Einordnung|Mindestmaß|1,2 g\/kg/)
   }
 })
 check('T-WISSEN',()=>{
   const before=JSON.stringify(csvRows())
   const topics=Object.entries(knowledgeTopics)
   const answers=topics.flatMap(([,t])=>t.answers)
   assert.equal(topics.length,45)
   assert.equal(answers.length,225)
   assert.equal(answers.filter(x=>x.marked).length,13)
   assert.deepEqual(knowledgeQuestions.map((_,i)=>knowledgeCount(i)),[[9,23,13],[33,1,11],[29,15,1],[15,26,4],[32,11,2]])
   const used=new Set([5,10,11,14,105,106,145,209,210,211,212,213,216,217,218,219,220])
   const checkRefs=t=>{
    assert.ok(t.refs.length>0)
    for(const n of t.refs){
     used.add(n)
     const item=knowledgeSources[n]
     assert.ok(item?.label&&new URL(item.url).protocol==='https:',String(n))
     assert.doesNotMatch(item.url+item.label,/[<>"]/)
    }
   }
   for(const a of [...answers,...aminoAnswers]){
    assert.ok(['Hoch','Moderat','Gering','Sehr gering','Offen','Entfällt'].includes(a.grade))
    assert.ok(a.text.trim().length>20)
    checkRefs(a)
   }
   for(const [id,t] of topics){
    checkRefs(t)
    assert.equal(t.answers.length,5)
    assert.ok(t.limit&&t.bfr&&t.risk&&knowledgeGroups[t.group])
    assert.ok(knowledgeRoute(id))
    const page=knowledgePage(id)
    assert.doesNotMatch(page,/undefined|NaN|Infinity/)
    assert.doesNotMatch(page,/Laborwert|Ferritin|25\(OH\)D|Serum-B12|Blutmessung/i)
    for(const a of t.answers)assert.ok(page.includes(a.text))
    for(const r of t.refs)assert.ok(page.includes(knowledgeSources[r].url))
   }
   for(const id of Object.keys(materiaIndex.rows)){
    assert.ok(knowledgeRoute(knowledgeId(id)))
    assert.ok(comparisonRead(id,0,false).includes('#wissen-'+knowledgeId(id)))
   }
   const day=sum()
   expert=true
   for(const i of mainIds)assert.ok(nutrient(i,day,day).includes('#wissen-'+(i===3?'energy':atlasRows[i])))
   expert=false
   assert.equal(knowledgeRoute('__proto__'),false)
   assert.equal(knowledgeRoute('constructor'),false)
   assert.equal(knowledgePage('<unsafe>'),knowledgePage())
   assert.equal(knowledgeStudies.length,10)
   assert.equal(knowledgePrecautions.length,5)
   assert.equal(new Set(supplementTopics.map(t=>t.id)).size,supplementTopics.length)
   for(const r of [...knowledgeStudies,...knowledgePrecautions]){
    checkRefs(r)
    assert.ok(r.id&&r.hint)
    for(const id of r.ids){
     const page=knowledgePage(id)
     assert.ok(knowledgeTopics[id]&&page.includes(r.title))
     for(const text of r.note?[r.note]:[r.design,r.result,r.scope])assert.ok(page.includes(text),id+' / '+r.title)
     for(const ref of r.refs)assert.ok(page.includes(knowledgeSources[ref].url),id+' / '+ref)
    }
   }
   assert.deepEqual([...used].sort((a,b)=>a-b),Object.keys(knowledgeSources).map(Number))
   const pageHTML=faq()
   for(const [route,title,id] of faqTopics){
    assert.ok(faqSections().includes('href="#'+route+'"'))
    assert.equal(pageHTML.split('id="'+id+'"').length,2)
    const section=pageHTML.split('id="'+id+'"')[1].replace(/^[^>]*>\s*/,'')
    assert.ok(section.startsWith('<h2 class="faqHeading">'+title+'</h2>'),title)
   }
   assert.equal(knowledgeAminos.length,9)
   assert.equal(aminoAnswers.length,5)
   assert.deepEqual(knowledgeAminos.map(x=>x[1]),aa.map(x=>x[1]))
   assert.deepEqual(knowledgeAminos.map(x=>x[3]),[14,19,42,38,19,33,20,5,24])
   assert.match(knowledgePage('aminosaeuren'),/Leucin.*2,94 g/s)
   assert.deepEqual(supplementSum('b6',[true,true,true]),{total:13.5,counted:13.5,ul:12})
   assert.match(supplementResult('b6',[false,true,true]),/genau an der Obergrenze/)
   assert.match(supplementResult('b6',[true,false,true]),/unter der Obergrenze/)
   assert.deepEqual(supplementSum('magnesium',[true,true]),{total:520,counted:200,ul:250})
   assert.deepEqual(supplementSum('magnesium',[true,false]),{total:320,counted:0,ul:250})
   assert.match(knowledgePage('vitd'),/100 µg.*4.000 I.E.*20 µg.*800 I.E./s)
   assert.match(knowledgePage('iron'),/40 mg insgesamt als sicher bewertet, keine Obergrenze/)
   assert.match(knowledgePage('fluoride'),/3,5 mg.*3,3 mg/)
   assert.match(faq(),/Laborwert.*Eisen, Vitamin B12 und Vitamin D.*Ärztin oder deinem Arzt/s)
   assert.doesNotMatch(ironReading()+modelB12()+vitDPage()+JSON.stringify(findings)+ddgPage()+JSON.stringify(knowledgeTopics),/Ferritin|25\(OH\)D|Methylmalon|Holotranscobalamin|Blutmessung|Laborwert|Calciumausscheidung im Urin/i)
   assert.equal(JSON.stringify(csvRows()),before)
   const article=knowledgePage('b6')
   p={...defaults(),stage:1,age:31,diabetes:true,kidney:true}
   assert.equal(knowledgePage('b6'),article)
   assert.doesNotMatch(JSON.stringify(csvRows()),/B-Komplex|Produktvorschlag|13,5 mg Vitamin B6/)
 })
 // Ergänzende Stichproben zu den Nummern in docs/Projektplan.md
 check('T-PLAN',()=>{
   // 3. Die Ernährungsform darf die Phytatstufe nicht vorwegnehmen.
   p.sex=1
   const meal=sum()
   meal.t[39]=12
   for(const form of [0,1,2]){
    diet=form
    assert.deepEqual(refs(39,2000),[])
    assert.match(nutrient(39,meal,meal),/11, 14 oder 16/)
    for(const level of [1,2,3]){
     p.phytate=level
     assert.equal(refs(39,2000)[0].x,[0,11,14,16][level])
    }
    p.phytate=0
   }
   diet=1
   // 8 und 10. Werte bleiben bei Ansichtswechsel und bloßer Vorgeschichte gleich.
   p=defaults()
   const standard=csvRows()
   expert=true
   assert.deepEqual(csvRows(),standard)
   p.previous=true
   assert.deepEqual(csvRows(),standard)
   p=defaults();expert=false
   // 16, 18, 22 und 29. Erfassung, Zufuhr und Simulation auseinanderhalten.
   const original=JSON.stringify(entries())
   const groupedBefore=grouped
   for(const mode of [true,false,true]){
    grouped=mode
    table()
    assert.equal(JSON.stringify(entries()),original)
    assert.deepEqual(csvRows(),standard)
   }
   grouped=groupedBefore
   const first=scenarios().find(t=>t.from===38136&&t.to===38969)
   assert.ok(first&&first.g===250)
   sim=first
   const firstResult=csvRows(),values=sum(altered(),1)
   for(const i of [3,4,10])assert.notEqual(values.t[i],sum().t[i])
   stack.push(sim)
   sim={from:0,to:41008,g:100,n:4}
   assert.notDeepEqual(csvRows(),firstResult)
   sim=stack.pop()
   assert.deepEqual(csvRows(),firstResult)
   hiddenSources.add('E')
   assert.deepEqual(sum(altered(),1).t,values.t)
   hiddenSources.clear()
   assert.equal(JSON.stringify(entries()),original)
   sim=null
   assert.deepEqual(csvRows(),standard)
   // 4 und 23. Ein Treffer außerhalb der Vorauswahl. Fehlendes B12 bleibt offen.
   example=false
   const drink=foodId('C650000')
   assert.ok(!catalog.fast.includes(drink))
   assert.ok(catalog.search('C650000').includes(drink))
   assert.deepEqual(entries(),[])
   current()[0]=[[drink,100,0]]
   assert.equal(sum().t[3],59)
   assert.equal(rowFor(8)[1],'offen')
   // 19. Der Gesamtwert bleibt trotz offener Teilfraktion erhalten.
   current()[0]=[[foodId('E510000'),100,0]]
   const noodles=sum()
   close(noodles.t[7],10.2)
   assert.equal(noodles.gaps[7].size,0)
   assert.equal(noodles.gaps[34].size,1)
   assert.match(subDetails(7,noodles),/Wasserunlöslich.*offen.*Vollkornnudeln/s)
   // 21. Die Zuordnung darf sich zwischen Nährstoffen unterscheiden.
   p={...defaults(),diabetes:true}
   assert.equal(scope(10),'Allgemeiner Vergleich')
   assert.equal(refs(10,2000)[0].x,1000)
   assert.equal(refs(4,2000).length,0)
 })
 check('T-BZW',()=>{
   assert.equal(pages['beispiel-b12'],b12Demo)
   const all=b12Demo()
   assert.match(all,/B12.*angereicherter Drink.*2,5 µg.*4 µg/s)
   for(const id of ['b12','efB12','usb12','iomB12','b12Label','b12Met','vegan'])assert.ok(all.includes(src[id][1]),id)
   for(const word of ['Holo-Transcobalamin','Methylmalonsäure','Ferritin','Transferrin','Transferrinsättigung','lösliche Transferrinrezeptor','Vitamin D'])assert.ok(faq().includes(word),word)
   assert.ok(faq().includes(src.ironStatus[1]))
   const labs=/Ferritin|Methylmalonsäure|Holo-Transcobalamin|Transferrin/i
   assert.doesNotMatch(all+analysis()+allSourcePages()+comparisonPage('b12')+knowledgePage('b12'),labs)
   for(const age of [19,40,64,65,95]){
    p.age=age
    const list=refs(8,2000)
    assert.deepEqual(list.map(t=>t.x),[4,4,2.4])
    assert.deepEqual(list.map(t=>t.t),['est','ai','rda'])
    assert.match(locator(8,list[0]),/Schätzwert für Erwachsene/)
    assert.doesNotMatch(locator(8,list[0]),/weiblich|männlich/)
    for(const o of list)assert.match(evidence(o,8),/Datengrundlage.*Sicherheit der Evidenz.*Stärke der Empfehlung.*Meine Einordnung/)
   }
   for(const [d,mean] of [[0,4.360571428571428],[1,1.217],[2,.76]]){
    const fixed=b12Week(d,0,250)
    close(fixed.avg.t[8],mean)
    assert.equal(fixed.totals.length,7)
    assert.equal(fixed.totals.filter(t=>t.gaps[8].size>0).length,d===2?4:0)
    for(const choice of [0,1,2,3])for(const grams of [0,25,250,400]){
     const {avg,totals}=b12Week(d,choice,grams)
     close(avg.t[8],mean+grams*[0,.85,.38,0][choice]/100)
     assert.equal(!!avg.gaps[8].size,d===2||choice===3&&!!grams)
     for(const day of totals)assert.ok(day.t[8]<=11)
     assert.doesNotMatch(b12Graphic(d,choice,grams,false),/undefined|NaN|Infinity|IOM ·/)
     assert.match(b12Graphic(d,choice,grams,true),/IOM · 2,4 µg/)
    }
   }
   for(const flag of ['kidney','sarc','absorb']){
    p={...defaults(),[flag]:1}
    assert.deepEqual(refs(8,2000),[])
    assert.equal(b12Demo(),all)
    assert.equal(rowFor(8)[2],'Klinische Einordnung offen')
   }
   p=defaults();week=true
   const meal=sum()
   assert.equal(meal.daysCount,7)
   assert.match(contributions(8,meal.items,meal.daysCount),/Gouda.*45 g pro Tag.*0,8 µg/)
   for(const i of mainIds){
    const counts=new Map()
    for(const [id,g] of meal.items)counts.set(id,(counts.get(id)||0)+g/7)
    close(sum([...counts],1).t[i],meal.t[i])
   }
   assert.equal(sum(altered(),1).daysCount,1)
 })
 check('T-ETIKETT',()=>{
   const base=foodId('C650000')
   assert.equal(Object.keys(catalog.food).filter(hasDrinkLabel).length,15)
   assert.equal(hasDrinkLabel(foodId('X9A2020')),false)
   for(const bad of ['',' ','NaN','-1','1,0.2','Infinity','20 %','0.38 mg','1e3','--','<1'])assert.equal(b12Entry('g',bad),null)
   for(const bad of ['','0','-1','0,0'])assert.equal(b12Entry('ml','0.4',bad),null)
   assert.equal(b12Entry('portion','0.6','200').per100,.3)
   assert.equal(b12Entry('g','0,38').per100,.38)
   assert.equal(b12Entry('g','0').per100,0)
   assert.equal(b12Entry('ml','0,38','95').per100,.4)
   assert.equal(b12Entry('nrv',.4,100),null)
   example=false
   const row=[base,250,0],second=[base,100,1]
   current()[0]=[row]
   current()[1]=[second]
   const original=csvRows(),known=sum()
   const standard=b12Demo()
   assert.equal(rowFor(8)[1],'offen')
   assert.ok(!b12Set(row,null))
   assert.ok(b12Set(row,b12Entry('ml','0,38','95')))
   const s=sum()
   close(s.t[8],1)
   assert.equal(s.gaps[8].size,0)
   for(const i of mainIds.filter(i=>i!==8)){
    close(s.t[i],known.t[i])
    assert.deepEqual(rowFor(i),original.find(r=>r[0]===name(i)))
   }
   assert.ok(row[0]<0)
   assert.equal(second[0],base)
   assert.equal(catalog.food[base][8],null)
   assert.equal(catalog.component('C650000','VITB12').value,null)
   assert.match(rowFor(8)[3],/Etikett · 0,38 µg je 100 ml .95 g/)
   assert.match(contributions(8),/Produktangabe.*1 µg/)
   sim={from:row[0],to:row[0],g:125}
   assert.equal(rowFor(8)[4],'0,5 µg')
   assert.match(rowFor(8)[5],/Etikett/)
   sim={from:row[0],to:38136,g:125}
   assert.equal(rowFor(8)[4],'0 µg')
   assert.doesNotMatch(rowFor(8)[5],/Etikett/)
   sim=null;week=true
   close(sum().t[8],1/2)
   assert.equal(rowFor(8)[3].startsWith('Teilsumme'),true)
   week=false
   assert.equal(standard,b12Demo())
   b12Set(row,b12Entry('unknown'))
   assert.equal(rowFor(8)[1],'offen')
   b12Set(row,b12Entry('g',0))
   assert.equal(rowFor(8)[1],'0 µg')
   b12Set(row,b12Entry('portion',1.25,250))
   assert.equal(rowFor(8)[1],'1,25 µg')
   assert.equal(b12Products.size,1)
   b12Set(row,b12Entry('bls'))
   assert.deepEqual(csvRows(),original)
   assert.deepEqual(row,[base,250,0])
   assert.equal(b12Products.size,0)
   const oat=[38136,250,0]
   current()[0]=[oat]
   const calciumBefore=mineralReading(10,3,0,40,250,2,0)
   b12Set(oat,b12Entry('g','.38'))
   assert.equal(mineralReading(10,3,0,40,250,2,0),calciumBefore)
   assert.equal(scenarios()[0].from,oat[0])
   const last=oat[0]
   b12Clear()
   assert.equal(food[last],undefined)
   assert.equal(b12Products.size,0)
   menus={}
 })
 check('T-AUSBAU',()=>{
   assert.equal(mainIds.length,38)
   assert.equal(new Set(mainIds).size,38)
   const almond=ensureFood(38563)
   assert.deepEqual(almond.slice(41,46),[10,20,23.9,0,null])
   assert.equal(almond[49],.024)
   assert.equal(almond[59],.0053)
   close(almond[55],.901799)
   assert.equal(almond[60],0)
   assert.equal(almond[51],null)
   assert.equal(almond[54],null)
   assert.equal(catalog.food[38563].length,41)
   for(const [i,systems] of [[41,'D'],[42,'E'],[44,'D'],[45,'E'],[51,'E'],[58,'D']])
    assert.equal(refs(i).map(o=>o.a).join(''),systems)
   for(const [i,values] of [[43,[8,11]],[48,[5,5]],[49,[1.4,1.6]],[50,[40,40]],[52,[2300,3100]],[53,[550,550]],[54,[60,70]],[55,[[1,1.5],1.3]],[56,[[2,5],3]],[57,[[50,100],65]],[58,[[30,100]]],[60,[250,250]]])
    assert.deepEqual(refs(i,0).map(o=>o.x),values)
   for(const [i,density] of [[46,.1],[47,1.6]])for(const kcal of [0,2000,3100])
    close(refs(i,kcal)[1].x,density*energy()*.004184)
   for(const [age,a,k,b1,b3,water] of [[19,850,70,1.3,16,2.36],[25,850,70,1.2,15,2.27],[51,850,80,1.2,15,1.97],[65,800,80,1.1,14,1.99]]){
    p={...defaults(),age,sex:1}
    assert.deepEqual([41,44,46,47,59].map(i=>ref(i)),[a,k,b1,b3,water])
   }
   for(const k of ['kidney','sarc','absorb']){
    p={...defaults(),[k]:1}
    for(const i of Object.keys(wider).map(Number))assert.deepEqual(refs(i),[])
   }
 })
 check('T-MARKER',()=>{
   expert=true
   const base=sum(),html=i=>nutrient(i,base,base)
   assert.match(html(4),/data-opinion="1"/)
   assert.match(html(4),/data-marks="jan"/)
   assert.doesNotMatch(html(4),/data-extra=/)
   moreRows.add(4)
   assert.match(html(4),/data-marks="protein int_N"/)
   assert.match(html(4),/data-marks="usa"/)
   assert.match(html(4),/84–112 g/)
   assert.doesNotMatch(html(7),/data-extra=/)
   moreRows.clear();allSources=true;p.iron=1;p.phytate=2
   for(const i of mainIds){
    const row=html(i)
    assert.doesNotMatch(row,/NaN|undefined|Infinity/)
    const keys=[...row.matchAll(/data-marks="([^"]+)"/g)].flatMap(m=>m[1].split(' '))
    for(const o of comparisonExtras(i,refs(i)))assert.equal(keys.includes(o.k),!o.noMark)
    for(const o of refs(i))if(o.t==='ul')assert.ok(!keys.includes(o.k))
   }
   p.age=65
   assert.equal(preference(4),null)
   p={...defaults(),kidney:true}
   assert.equal(preference(4),null)
   assert.deepEqual(comparisonExtras(4,refs(4)),[])
 })
 check('T-EINGABE',()=>{
   assert.equal(portionFoods(4).length,Object.keys(quick).length)
   assert.ok(portionFoods(4).every(r=>r.grams>0&&r.n>=0))
   assert.ok(portionFoods(4,true).every(r=>r.grams===100))
   assert.equal(portionFoods(51).length,0)
   assert.ok(topicWords('protein').includes('eiweiss'))
   for(const id of Object.keys(knowledgeTopics))assert.doesNotMatch(topicPage(id),/NaN|undefined/)
   assert.ok(overview(sum()).includes('Kurzüberblick'))
   assert.equal(rowReading(3,sum()).below,false)
   assert.equal(rowReading(31,sum()).below,false)
   assert.equal(rowReading(36,sum()).limit,null)
   const measured=manualTotals()
   assert.ok(rowReading(4,measured).missing&&!rowReading(4,measured).below)
   measured.t[10]=2600;measured.provided.add(10)
   assert.ok(rowReading(10,measured).above)
   measured.t[4]=0;measured.provided.add(4)
   assert.ok(rowReading(4,measured).below)
   partlyRecorded.add(partialKey(0))
   assert.equal(rowReading(4,measured).below,false)
   partlyRecorded.clear()
   p.lowIntake=true
   assert.equal(rowReading(4,measured).below,false)
   assert.equal(rowReading(10,measured).above,false)
   p.lowIntake=false
   const orig=JSON.stringify(current())
   removeEntry(0);undoRemoval()
   assert.equal(JSON.stringify(current()),orig)
   copySample()
   assert.ok(!example&&JSON.stringify(current()[0])===JSON.stringify(menu(0,startDiet)))
   copyMeal(0,[1])
   assert.equal(current()[1].length,4)
   b12Set(current()[0][1],b12Entry('g','0,3','100'))
   removeEntry(1);undoRemoval()
   assert.equal(ensureFood(current()[0][1][0])[8],.3)
   copyMeal(0,[2])
   assert.notEqual(current()[2][1][0],current()[0][1][0])
   assert.equal(ensureFood(current()[2][1][0])[8],.3)
   b12Clear()
   delete menus[3];example=true;edited.clear()

   assert.equal(diet,startDiet)
   assert.match(record(),/data-entry="sample" aria-pressed="true".*id="diet".*Omnivor.*Vegetarisch.*Vegan/s)
   assert.equal((record().match(/href="#analyse"/g)||[]).length,2)
   assert.match(entrySummary(),/Energie.*Eiweiß.*Kohlenhydrate.*Fett/s)
   const breakfast=entrySummary()

   const k=current()[0].findIndex(x=>x[0]===38563)
   assert.equal(portionLabel(k),'1 Portion · 30 g')
   current()[0][k][1]=60
   assert.equal(portionLabel(k),'2 × 30 g')
   assert.notEqual(entrySummary(),breakfast)
   assert.ok(entrySummary().includes(shownAmount(sum(),3)))
   example=false
   assert.match(entrySummary(),/Noch keine Lebensmittel/)
   assert.match(table(),/data-entry="food" aria-pressed="true"/)
   example=true
   current()[0][k][3]=20
   assert.equal(portionLabel(k),'3 × 20 g')
   const before=JSON.stringify(entries())
   manual=true
   assert.equal(sum().provided.size,0)
   assert.match(entrySummary(),/0 von 38 Werten/)
   assert.match(table(),/data-entry="values" aria-pressed="true"/)
   assert.match(analysis(),/Keine Angabe/)
   assert.equal(csvRows().length,39)
   manualDraft={4:'0',49:'1,4',54:'60',31:'20'}
   assert.equal(sum().t[49],1.4)
   assert.equal(sum().provided.size,4)
   assert.equal(rowFor(3)[1],'Keine Angabe')
   assert.match(rowFor(3)[2],/DGE/)
   assert.equal(rowFor(4)[1],'0 g')
   assert.equal(rowFor(54)[1],'60 µg')
   assert.doesNotMatch(nutrient(3,sum(),sum()),/class="bar /)
   assert.match(nutrient(3,sum(),sum()),/data-marks=/)
   assert.match(analysis(),/4 von 38/)
   chooseVitaminUnit(true)
   assert.equal(manualDraft[31],'800')
   assert.equal(sum().t[31],20)
   manualDraft[31]='1000'
   chooseVitaminUnit(false)
   assert.equal(manualDraft[31],'25')
   manualDraft[3]='2000'
   manualDraft[5]='200'
   assert.match(rowFor(5)[1],/40 %/)
   for(const value of ['-2','1.000,1','Infinity','3e3','1/2','<b>']){
    manualDraft[8]=value
    assert.deepEqual(invalidManual(),[8])
    assert.match(analysis(),/Werte prüfen/)
   }
   manual=false
   assert.equal(JSON.stringify(entries()),before)
   assert.equal(sum().t[49]>0,true)
 })
 check('T-WEGE',()=>{
   const map=sitemap()
   for(const id of Object.keys(knowledgeTopics))assert.ok(map.includes('href="#wissen-'+id+'"'))
   for(const id of Object.keys(materiaIndex.rows))assert.ok(map.includes('href="#vergleich-'+id+'"'))
   for(const i of mainIds)assert.ok(map.includes('href="#analyse-'+i+'"'))
   for(const page of [map,faq(),faq('b6'),allSourcePages(),comparisonPage(),germany()])assert.doesNotMatch(page,/<select|NaN|undefined|Testversion/)
   assert.match(map,/href="#naehrwerte"/)
   assert.match(faq(),/id="faqSupplements"/)
   assert.equal(nvsRows.length,22)
   assert.deepEqual(nvsRows[4],['Ballaststoffe','g',17,19])
   assert.match(germany(),/NVS II/)
   assert.ok(record().indexOf('id="entryEnd"')>record().indexOf('Alles zurücksetzen'))
 })
 check('T-FOLAT',()=>{
   assert.equal(catalog.fields[26],'FOL')
   const original=csvRows()
   for(const [plan,mean] of [333.46142857142866,339.14,337.6828571428573].entries()){
    const unchanged=weeklyAmounts(29,plan,0,40,0),swap=weeklyAmounts(29,plan,1,40,0)
    close(unchanged.end.t[29],mean)
    close(swap.start.t[29],mean)
    close(swap.end.t[29]-mean,1.5*(107-(4*54+3*22)/7))
    assert.deepEqual(swap.marks.map(o=>[o.k,o.x]),[['fol',300],['efFol',330]])
    assert.ok(!swap.end.gaps[29].size&&swap.end.t[29]<600)
    const carrots=weeklyAmounts(29,plan,2,40,0).end
    close(carrots.t[29],mean-1.5*(54-22)*4/7)
    assert.ok(carrots.t[29]>300&&carrots.t[29]<330&&!carrots.gaps[29].size)
    assert.match(weeklyRead(29,plan,2,40,0),/zwischen den Empfehlungen/)
    const unknown=weeklyRead(29,plan,3,40,0)
    assert.match(unknown,/Teilsumme.*Folatgehalt der Beilage fehlt.*offen/s)
    assert.doesNotMatch(unknown,/zwischen den Empfehlungen|Tagesmittel sind das/)
   }
   for(const fasting of [true,false]){
    assert.equal(folicEquivalent(100,fasting),fasting?200:170)
    assert.match(folicText(100,fasting),/100 µg Folsäure.*10 % von 1.000 µg/s)
    assert.match(folicText(100,fasting),fasting?/200 µg FÄ aus Folsäure.*400 µg FÄ/:/170 µg FÄ aus Folsäure.*370 µg FÄ/)
    assert.match(folicText(200,fasting),fasting?/600 µg FÄ.*20 % von/s:/540 µg FÄ.*20 % von/s)
    assert.match(folicText(0,fasting),/200 µg FÄ.*0 % von/s)
   }
   const before=folateDemo()
   p.stage=1
   assert.equal(before,folateDemo())
   assert.equal(ref(29),550)
   p=defaults()
   assert.deepEqual(csvRows(),original)
   manual=true;manualDraft={29:'300'}
   assert.equal(sum().t[29],300)
   assert.doesNotMatch(nutrient(29,sum(),sum()),/data-limit=/)
 })
 check('T-KINDERWUNSCH',()=>{
   const page=folateDemo(),section=folPregnancy(),href='href="#folsaeure-kinderwunsch"'
   assert.equal(page.split(section).length,2)
   assert.match(section,/id="folPregTitle".*400\sµg Folsäure täglich.*Mindestens vier Wochen.*800\sµg Folsäure täglich.*weniger als vier Wochen.*Ende der 12\. Schwangerschaftswoche/s)
   assert.match(section,/ersetzen die 800\sµg die 400\sµg/)
   assert.match(section,/550\sµg Folatäquivalente.*600\sµg FÄ.*keine Tablettendosen/s)
   assert.match(section,/Neuralrohrdefekt.*ärztlich/s)
   assert.doesNotMatch(section.split('<details')[0],/<input|data-ref=|data-limit=|hidden|<select/)
   for(const k of ['folStart','folPreg','fol','folPri','folFaq'])assert.ok(section.includes(src[k][1]),k)
   for(const block of [faq('folate'),profile(),sitemap(),allSourcePages(),comparisonRead('folate',0,false),nutrient(29,sum(),sum())])assert.ok(block.includes(href),'Einstieg Kinderwunsch')
   assert.ok(knowledgeDetail('folate').includes(src.folBfr[1]))
   for(const stage of [1,2]){
    p={...defaults(),stage}
    for(const entry of [false,true]){
     manual=entry;manualDraft={29:'550',9:'1,6'}
     if(manual){assert.equal(sum().t[29],550);assert.equal(sum().t[9],1.6)}
     const original=csvRows()
     assert.equal(folateDemo(),page)
     for(const i of [9,29]){
      assert.ok(refs(i).length&&refs(i).every(o=>o.phase))
      assert.doesNotMatch(nutrient(i,sum(),sum()),/data-limit=|400\sµg Folsäure|800\sµg Folsäure/)
      assert.doesNotMatch(rowFor(i).join(' '),/400\sµg Folsäure|800\sµg Folsäure/)
     }
     assert.deepEqual(csvRows(),original)
    }
   }
 })
 check('T-BZWEI',()=>{
   const original=csvRows()
   for(const sex of [0,1])for(const age of [19,30,31,40,50,51,65,70,71,95]){
    const {marks,end}=weeklyAmounts(9,1,1,age,sex)
    const withIom=weeklyAmounts(9,1,1,age,sex,true)
    assert.deepEqual(marks.map(o=>o.x),[age<51?sex?1.4:1.1:sex?1.3:1,1.6])
    assert.deepEqual(withIom.marks.slice(0,2),marks)
    assert.deepEqual(withIom.marks.map(o=>o.a),['D','E','N'])
    const iom=withIom.marks[2],lines=referenceMarks(withIom.marks,2.4)
    assert.equal(iom.x,sex?1.3:1.1)
    assert.equal(iom.t,'rda')
    assert.equal(lines.match(/class="rmark /g).length,marks[0].x===iom.x?2:3)
    assert.match(lines,/■/)
    close(withIom.end.t[9],end.t[9])
   }
   assert.doesNotMatch(weeklyRead(9,1,0,40,0),/IOM/)
   const third=weeklyRead(9,1,0,40,0,true)
   assert.match(third,/IOM.*teilen sich hier eine Linie.*zwischen den Empfehlungen/s)
   assert.ok(third.includes(src.b2Iom[1])&&third.includes(materiaIndex.urls[weeklyAmounts(9,1,0,40,0,true).marks[2].cell.src]))
   assert.match(weeklyRead(9,1,2,51,0,true),/Teilsumme.*Beitrag des Drinks offen.*IOM/s)
   assert.match(comparisonRead('b2',0,true),/IOM/)
   const row=()=>nutrient(9,sum(),sum())
   assert.doesNotMatch(row(),/data-ref="int_N"/)
   expert=true;moreRows.add(9)
   assert.equal(row().match(/data-ref="int_N"/g).length,1)
   assert.match(row(),/\(IOM\)/)
   moreRows.clear();expert=false
   assert.deepEqual(csvRows(),original)
   for(let j=0;j<3;j++){
    const {start,end}=weeklyAmounts(9,j,1,40,0)
    close(start.t[9],[1.5256264285714283,1.274957142857143,1.2877][j])
    close(end.t[9]-start.t[9],.504)
    assert.ok(!end.gaps[9].size&&end.t[9]<2.4)
    const breakfast=end.items.filter(([k,,meal])=>k===catalog.codes.H841400&&meal===0)
    assert.equal(breakfast.length,7)
    close(sum(breakfast,7).t[9],.525)
    assert.deepEqual(end.items.filter(r=>r[2]!==0),start.items.filter(r=>r[2]!==0))
    assert.match(weeklyRead(9,j,1,40,0),/Frühstücksdrink ≈ 0,02\smg.*Frühstücksdrink ≈ 0,53\smg/s)
    const gap=weeklyAmounts(9,j,2,51,1).end
    assert.ok(gap.gaps[9].size&&gap.t[3]>0)
    close(gap.t[9],start.t[9]-.0084*2.5)
    assert.equal(estimate(gap.t[9],9),estimate(start.t[9],9))
    const unknown=weeklyRead(9,j,2,51,1)
    assert.match(unknown,/Teilsumme.*Beitrag des Drinks offen.*B2-Gehalt des Reisdrinks fehlt.*gerundeten Werte.*offen/s)
    assert.doesNotMatch(unknown,/zwischen den Empfehlungen|Tagesmittel sind das/)
    for(const variant of [0,1,2])close(weeklyAmounts(9,j,variant,51,1).end.t[9],weeklyAmounts(9,j,variant,50,1).end.t[9])
   }
   const before=riboDemo()
   p.kidney=true
   assert.deepEqual(refs(9),[])
   assert.equal(before,riboDemo())
   assert.equal(lessonLinks().length,37)
   for(const path of ['beispiel-b2','beispiel-folat','beispiel-jod','beispiel-zink','beispiel-selen']){
    assert.ok(allSourcePages().includes('#'+path)&&sitemap().includes('#'+path))
    assert.doesNotMatch(pages[path](),/NaN|undefined|Infinity|<select/)
   }
 })
 check('T-JOD',()=>{
   assert.equal(catalog.fields[37-3],'ID')
   const original=csvRows(),page=iodineDemo()
   assert.match(page,/150 g pochierter Kabeljau.*≈ 312\sµg.*≈ 45\sµg.*600 µg/s)
   assert.ok(page.includes('Jodsalz')&&page.includes('15–25 µg'))
   for(const key of ['iod','iodEF','iodFAQ','iodSalt','bls'])assert.ok(page.includes(src[key][1]),key)
   for(const block of [riboDemo(),faq('iodine'),sitemap(),allSourcePages(),comparisonRead('iodine',0,false),nutrient(37,sum(),sum())])assert.ok(block.includes('#beispiel-jod'),'Einstieg Jod')
   assert.ok(knowledgeDetail('iodine').includes(src.iodEF[1]))
   for(let plan=0;plan<3;plan++)for(const grams of [0,1,2])for(const fortified of [false,true]){
    const {plain,iodized,change,breakfast,marks}=iodineWeek(plan,grams,fortified)
    const baseline=[37.93995689285714,34.489956892857144,31.83984546428572][plan]+(fortified?51.062025:0)
    close(breakfast.t[37],fortified?56.25:5.187975)
    assert.equal(breakfast.items.length,7)
    close(plain.totals.t[37],baseline+.11*grams)
    close(iodized.totals.t[37],baseline+20.2*grams)
    close(change,20.09*grams)
    close(iodized.totals.t[37]-plain.totals.t[37],change)
    for(const i of [28,40])close(plain.totals.t[i],iodized.totals.t[i])
    assert.equal(plain.totals.gaps[37].size,plan===0?2:1)
    assert.deepEqual(plain.totals.gaps[37],iodized.totals.gaps[37])
    assert.deepEqual(marks.map(o=>[o.a,o.t,o.x]),[['D','point',150],['E','ai',150]])
    const lines=referenceMarks(marks,200)
    assert.equal(lines.match(/class="rmark /g).length,1)
    assert.match(lines,/75%.*●.*◆/)
    const read=iodineReading(plan,grams,fortified)
    assert.equal(read.match(/· Teilsumme/g).length,2)
    assert.match(read,/Vollkornnudeln.*kein persönlicher Fehlbetrag/)
    assert.equal(read.includes('Hähnchenbrustfilet'),plan===0)
    assert.match(read,grams===0?/Ohne Würzsalz sind beide Varianten gleich/:grams===1?/≈ 20\sµg mehr Jod/:/≈ 40\sµg mehr Jod/)
    assert.doesNotMatch(read,/undefined|NaN|Infinity|<select/)
   }
   assert.deepEqual(csvRows(),original)
   for(const stage of [1,2]){
    p={...defaults(),stage}
    manual=true;manualDraft={37:'150'}
    const saved=csvRows()
    assert.equal(ref(37),stage===1?220:230)
    assert.equal(iodineDemo(),page)
    assert.deepEqual(csvRows(),saved)
   }
 })
 check('T-JODPLUS',()=>{
   const page=iodinePregnancy(),notice=iodineCaution()
   assert.match(page,/Schwangerschaft.*100–150\sµg Jod täglich als Präparat.*220\sµg Jod pro Tag.*Während der Stillzeit.*100\sµg Jod täglich als Präparat.*230\sµg Jod pro Tag/s)
   assert.match(page,/Gesamtzufuhr umfasst das Jod aus Essen und Präparaten.*Kombipräparat.*keine persönliche Dosis.*EFSA.*200\sµg Jod pro Tag insgesamt/s)
   assert.match(notice,/ausgeprägter Hashimoto-Thyreoiditis.*Schilddrüsenüberfunktion.*Morbus Basedow.*keine Jodpräparate auf eigene Faust.*hohe zusätzliche Jodmengen.*Jodsalz.*unbedenklich/)
   assert.match(page,/Thyreostatika.*Levothyroxin.*Verordnete Präparate nur nach Rücksprache/i)
   assert.ok(knowledgeDetail('iodine').includes(notice))
   assert.match(knowledgeDetail('iodine'),/höchstens 150\sµg Jod pro Tagesportion eines Produkts.*keine Einnahmeempfehlung/)
   for(const key of ['iod','iodSalt','iodEF','iodATA','iodFAQ'])assert.ok(page.includes(src[key][1]),key)
   assert.ok(iodineDemo().includes(page))
   for(const block of [profile(),folateDemo(),comparisonRead('iodine',0,false),nutrient(37,sum(),sum()),faq('iodine'),sitemap(),allSourcePages()]){
    assert.ok(block.includes('href="#jod-schwangerschaft-stillzeit"'),'Einstieg Jod in Schwangerschaft und Stillzeit')
   }
   for(const stage of [1,2]){
    p={...defaults(),stage}
    manual=true;manualDraft={37:'220'}
    const saved=csvRows()
    assert.equal(ref(37),stage===1?220:230)
    assert.equal(iodinePregnancy(),page)
    assert.deepEqual(csvRows(),saved)
   }
 })
 check('T-ZINK',()=>{
   const saved=csvRows(),page=zincDemo()
   assert.equal(catalog.fields[39-3],'ZN')
   assert.equal(fullLimits[39],25)
   assert.deepEqual(dgePhytateMg,[0,330,660,990])
   assert.match(page,/Weißbrot ≈ 0,7\smg.*Weizenvollkornbrot ≈ 1,5\smg.*Sauerteiggärung.*Kupferaufnahme/s)
   for(const key of ['zinc','efZn','znFAQ','bls'])assert.ok(page.includes(src[key][1]),key)
   for(const block of [iodineDemo(),faq('zinc'),sitemap(),allSourcePages(),comparisonRead('zinc',0,false),nutrient(39,sum(),sum())])assert.ok(block.includes('#beispiel-zink'),'Einstieg Zink')
   assert.deepEqual(csvRows(),saved)
   for(const sex of [0,1])for(const phytate of [0,1,2,3]){
    p={...defaults(),sex,phytate}
    const dge=sex?[11,14,16]:[7,8,10],efsa=sex?[9.4,11.7,14]:[7.5,9.3,11]
    const expected=phytate?[['D','zinc','point',dge[phytate-1]],['E','efZn','pri',efsa[phytate-1]]]:[]
    const values=marks=>marks.map(o=>[o.a,o.k,o.t,o.x])
    assert.deepEqual(values(refs(39)),expected)
    assert.ok(zincContext(2000).includes(dge[0]+', '+dge[1]+' oder '+dge[2]+' mg'))
    for(let plan=0;plan<3;plan++){
     const {totals,marks}=zincWeek(plan,sex,phytate)
     close(totals.t[39],[13.557989735714285,14.361518307142857,13.463335449999999][plan])
     assert.equal(totals.gaps[39].size,0)
     assert.deepEqual(values(marks),expected)
     const read=zincReading(plan,sex,phytate)
     assert.equal(iomMineral(39,sex).x,sex?11:8)
     const third=zincReading(plan,sex,phytate,true)
     assert.ok(third.includes((sex?'11':'8')+' mg Zink pro Tag')&&third.includes('RDA des IOM'))
     assert.ok(!read.includes('RDA des IOM'))
     assert.match(read,/≈ \d+\smg.*25\smg.*Obergrenze.*langfristige Gesamtzufuhr/s)
     assert.equal((read.match(/class="rmark /g)||[]).length,phytate?2:0)
     assert.equal(read.includes('Phytatzufuhr unbekannt'),phytate===0)
     if(phytate){
      assert.equal(marks[1].mg,300*phytate)
      assert.match(sourceLink(39,marks[1]),sex?/Tabelle 5.*#page=45/:/Tabelle 7.*#page=47/)
      for(const mg of [dgePhytateMg[phytate],300*phytate])assert.ok(read.replace(/\s+/g,' ').includes('bei '+mg+' mg Phytat'))
     }
     assert.doesNotMatch(read,/undefined|NaN|Infinity|<select/)
    }
   }
   for(const context of [{stage:1},{stage:2},{kidney:true},{age:0},{sex:null}]){
    p={...defaults(),phytate:2,...context}
    manual=true;manualDraft={39:'9'}
    const before=csvRows()
    assert.deepEqual(refs(39).map(o=>o.x),p.stage===2?[13]:[])
    assert.equal(zincContext(2000),'')
    assert.equal(zincDemo(),page)
    assert.deepEqual(csvRows(),before)
   }
 })
 check('T-SELEN',()=>{
   const saved=csvRows()
   assert.equal(fullLimits[54],255)
   assert.ok(!catalog.fields.includes('SE'))
   for(const sex of [0,1]){
    assert.deepEqual(tagged(54,0,{...defaults(),sex}).map(o=>o.x),[sex?70:60,70])
    assert.equal(iomMineral(54,sex).x,55)
    for(const meal of [null,60])for(const dose of [0,50,200])for(const iom of [false,true]){
     const text=seleniumReading(sex,meal,dose,iom)
     assert.equal(text.includes('Gesamtzufuhr offen'),meal===null)
     assert.equal(text.includes('bar missing'),meal===null&&dose>0)
     assert.equal(text.includes('bar above'),meal===60&&dose===200)
     assert.equal(text.includes('5 µg über der Obergrenze'),meal===60&&dose===200)
     assert.equal(text.includes('55 µg</b>'),iom)
     assert.doesNotMatch(text,/undefined|NaN|Infinity/)
    }
   }
   for(const block of [zincDemo(),sitemap(),allSourcePages(),faq('selenium'),comparisonRead('selenium',0,false),nutrient(54,sum(),sum())])assert.ok(block.includes('#beispiel-selen'),block.slice(0,55))
   assert.deepEqual(csvRows(),saved)
 })
 check('T-ZIELE',()=>{
   assert.match(pages.protein(),/49 Studien.*1,6 g.*fettfreien Masse.*Morton/s)
   for(const training of [0,1])for(const age of [40,66]){
    p={...defaults(),age,training}
    const snapshot=JSON.stringify(fileSnapshot()),intake=sum().t,energyBefore=energy()
    const base=age===40?56:70
    for(const mode of ['muskel','bedarf'])for(expert of [false,true])for(compareGoals of [false,true]){
     focusGoal=mode
     const chart=charts(),rs=compareSet(4,sum(),sum()).now
     assert.equal(chart.indexOf('id="nut4"')<chart.indexOf('id="nut3"'),mode==='muskel')
     assert.deepEqual(rs[0].x,training&&age<65&&mode==='muskel'?[84,140]:base)
     if(age>=65){
      assert.ok(!rs.some(o=>o.k==='sport'))
      assert.doesNotMatch(goalControls(),/84–140|regularStrength/)
     }
     if(compareGoals&&training&&age<65){
      assert.ok(rs.some(o=>o.k==='sport')&&rs.some(o=>o.k==='protein'))
      assert.match(goalControls(),/84–140\s*g/)
     }
     if(!training)assert.doesNotMatch(goalControls(),/84–140/)
     assert.equal(energy(),energyBefore);assert.deepEqual(sum().t,intake)
     assert.ok(csvRows()[0][1].includes(goalNames[mode]))
    }
    expert=false;compareGoals=false
    assert.equal(JSON.stringify(fileSnapshot()),snapshot)
   }
   focusGoal='muskel';compareGoals=true
   for(const training of [0,1]){
    p={...defaults(),training}
    const before=JSON.stringify(fileSnapshot()),kcal=energy()
    regularStrength=false
    assert.equal(preference(4),null)
    regularStrength=true
    assert.equal(preference(4).x,112)
    expert=true
    const details=nutrient(4,sum(),sum())
    assert.match(details,/Eiweiß beim Krafttraining.*112.*Morton/s)
    assert.doesNotMatch(details,/Mindestmaß/)
    expert=false
    assert.match(charts(),/data-marks="strength"/)
    assert.match(goalControls(),/112\s*g.*unsicher/)
    assert.match(csvRows()[0][1],/1,6 g\/kg/)
    assert.equal(energy(),kcal)
    assert.equal(JSON.stringify(fileSnapshot()),before)
    focusGoal='bedarf'
    assert.equal(preference(4)?.x,training?undefined:84)
    focusGoal='muskel'
   }
   for(const opts of [{kidney:true},{sarc:true},{absorb:true},{stage:1,trimester:2},{stage:2},{lowIntake:true},{diabetes:true},{kg:112},{kg:45}]){
    p={...defaults(),training:1,...opts}
    assert.doesNotMatch(goalControls(),/84–140|DGE · Sport|goalPair/)
    assert.equal(preference(4),null)
    assert.doesNotMatch(goalControls(),/regularStrength|1,6 g/)
    assert.deepEqual(goalOrder([3,4]),[3,4])
    assert.equal(goalSources(4,0).some(o=>o.k==='sport'),false)
   }
   p={...defaults(),training:1};manual=true;manualDraft={3:'2000'}
   assert.equal(rowFor(4)[1],'Keine Angabe')
   manual=false;week=true;partlyRecorded.add(partialKey(0));completeRequested=true
   sim={from:0,to:41008,g:100}
   const draft=currentTotals().t.slice()
   for(focusGoal of ['muskel','bedarf']){
    assert.ok(onlyComplete());assert.equal(countedDays(),6)
    assert.deepEqual(currentTotals().t,draft)
    assert.ok(charts().includes('Vorläufig'))
   }
   regularStrength=false
 })
 check('T-SPORT',()=>{
   assert.doesNotMatch(trainingProfile(),/4–5 ×|Bis 5 Std|Sport bereits enthalten/)
   for(const [training,splitSport,netWeek,kcal] of [[0,false,2100,1980],[0,true,2100,1980],[1,false,null,1980],[1,false,2100,1980],[1,true,null,null],[1,true,0,null],[1,true,-10,null],[1,true,1.5,null],[1,true,2100,2280]]){
    p={...defaults(),training,splitSport,netWeek}
    assert.equal(trainingModel(p).kcal,kcal)
    assert.equal(ref(3),kcal)
    assert.deepEqual(ref(4),training===1?[84,140]:56)
    if(training===1)assert.match(refstr(4),/DGE · Sport 84–140/)
    if(!kcal){
     assert.match(why(3),/Gesamtverbrauch offen/)
     assert.ok(!refs(46).some(o=>o.a==='E'))
    }else close(refs(46).find(o=>o.a==='E').x,kcal*.004184*.1)
    if(training&&splitSport)assert.deepEqual(comparisonExtras(3,refs(3)),[])
    for(const i of [3,4,6,46,47])assert.doesNotMatch(nutrient(i,sum(),sum())+refstr(i),/undefined|NaN|Infinity/)
   }
   p={...defaults(),training:1,age:66}
   assert.equal(preference(4),null)
   assert.equal(ref(4),70)
   assert.match(trainingResult(),/1,2–2,0/)
   p={...defaults(),training:1,age:64}
   const open=allSources
   expert=true
   allSources=false
   moreRows.clear()
   const count=comparisonExtras(4,refs(4)).length+1
   assert.ok(nutrient(4,sum(),sum()).includes('Weitere Empfehlungen ('+count+')'))
   moreRows.add(4)
   assert.ok(compareSet(4,sum(),sum()).now.some(o=>o.k==='protein'))
   moreRows.clear();allSources=open
   for(const opts of [{stage:1},{diabetes:1},{absorb:true},{kidney:true},{sarc:true},{kg:100},{age:17}]){
    p={...defaults(),training:1,...opts}
    assert.ok(!refs(4).some(o=>o.k==='sport'))
    assert.doesNotMatch(trainingResult(),/84–140/)
   }
   p=defaults()
   for(const key of ['opReview','eras','omm','athlete','dgaProtein'])assert.ok(pages.protein().includes(src[key][1]),key)
   assert.match(pages.protein(),/1,2–1,5 g pro kg Idealgewicht.*1,0–1,5 g pro kg angepasstem Körpergewicht/s)
   assert.match(usPage(),/1,2–1,6.*10 %.*10 g pro Mahlzeit.*2\.300 mg/s)
   assert.deepEqual(comparisonExtras(4,refs(4)).find(o=>o.a==='Y').x,[84,112])
 })
 check('T-BEDIENUNG',()=>{
   const text=faq()
   assert.match(text,/Vitamin B12:<\/strong>.*Eisen:<\/strong>/s)
   assert.match(text,/Was bedeutet Qualität von Eiweiß\/Proteinen\? Gibt es Unterschiede\?.*proteinBausteine/s)
   assert.doesNotMatch(text,/href="#wissen-aminosaeuren"/)
   assert.match(quality(),/grundlagen-proteinqualitaet\.html#diaas/)
   const ages=pages.protein().split('id="compareAge"')[1].split('</fieldset>')[0]
   assert.equal((ages.match(/type="radio"/g)||[]).length,2)
   assert.match(ages,/40 Jahre.*Ab 65 Jahren/s)
   assert.match(bulkDetails,/:not\(\[id\^="parts"\]\)/)
   assert.ok(pages.app().includes('Zum Home-Bildschirm')&&sitemap().includes('#app'))
   for(const html of [text,pages.protein(),quality(),analysis(),allSourcePages(),usPage(),seleniumDemo(),zincDemo()]){
    assert.doesNotMatch(html.replace(/<[^>]+>/g,''),/\bUL\b|\b\w*[Mm]arken?\b/)
   }
 })
 check('T-MODELL',()=>{
   // Vergleichswerte unabhängig von Materia. Kein Umschalten durch gerundeten BMI.
   p={...p,kg:119.99,cm:200}
   assert.equal(proteinWeight(p),null)
   assert.deepEqual(refs(4),[])
   p.kg=120
   assert.equal(refs(4).length,2)
   p={...p,kg:86.7,cm:170}
   assert.ok(proteinWeight(p))
   p={...p,kg:100,cm:175}
   const calories=energy()
   for(const [sex,base] of [[0,64.1259842519685],[1,68.90551181102362]]){
    p.sex=sex
    const weight=base+.4*(100-base)
    close(proteinWeight(p).base,base)
    close(proteinWeight(p).adjusted,weight)
    for(const age of [19,40,64,65,95]){
     p.age=age
     const [d,e]=refs(4)
     close(d.x,weight*(age<65?.8:1))
     close(e.x,weight*.83)
     assert.equal(d.t,'adjusted');assert.equal(e.t,'adjusted')
     assert.equal(preference(4),null)
     assert.deepEqual(comparisonExtras(4,[d,e]),[])
     assert.match(originText(4,d),/Robinson/)
     assert.ok(rowFor(4)[2].includes(src.omniWeight[1]))
     assert.match(rowFor(4)[2],/Modell · DGE\/ÖGE ≈ .*Modell · EFSA ≈ /)
     assert.doesNotMatch(analysis(),/bleibt sie offen|Meine Einordnung/)
    }
   }
   p={...defaults(),kg:100}
   assert.equal(energy(),calories)
   assert.match(trainingResult(),/78,5 kg.*63 g.*65 g/s)
   assert.match(compare(40),/63 g/);assert.match(compare(65),/78 g/)
   assert.match(pages.protein(),/Robinson.*Krenitsky/s)
   assert.match(allSourcePages(),/href="#protein-bezugsgewicht"/)
   const target=refs(4)[0].x
   p.training=1;p.splitSport=true;p.netWeek=1400
   close(refs(4)[0].x,target)
   assert.ok(energy()>calories)
   sim={from:38147,to:38147,g:80}
   assert.match(nutrient(4,currentTotals(),sum()),/rmark adjusted/)
   close(refs(4,currentTotals().t[3])[0].x,target)
   sim=null;manual=true;manualDraft={4:'120'}
   assert.doesNotMatch(nutrient(4,sum(),sum()),/class="bar reach|Meine Einordnung/)
   close(refs(4)[0].x,target)
   for(const excluded of [{stage:1},{stage:2},{absorb:true},{kidney:true},{sarc:true},{diabetes:true},{kidney:true,sarc:true},{skipModel:true},{age:18},{cm:null}]){
    p={...defaults(),kg:100,...excluded}
    assert.deepEqual(refs(4),[])
    assert.equal(compare(40),'')
    assert.doesNotMatch(modelExplanation(p)+trainingResult()+refstr(4),/Dein Rechenweg|Modell · (DGE|EFSA)/)
   }
 })
 check('T-EVIDENZ',()=>{
   assert.deepEqual(knowledgeCount(-1),[118,76,31])
   assert.equal(new Set(evidenceRows.map(r=>r.id+':'+r.j)).size,225)
   for(const row of evidenceRows){
    assert.ok(evidenceReason(row).includes(row.answer.text))
    assert.ok(!evidenceReason(row).includes('undefined'))
    assert.ok(row.answer.refs.length&&row.answer.refs.every(n=>knowledgeSources[n]?.url))
    if(row.state===2)assert.ok(evidenceScope[row.id][row.j])
   }
   for(const j of [-1,0,1,2,3,4]){
    assert.equal(evidenceFor(j).length,j===-1?225:45)
    for(const s of [-1,0,1,2]){
     const url=evidenceHash(j,s),list=evidenceList({j,s})
     assert.deepEqual(evidencePath(url),{j,s})
     assert.ok(evidenceSummary(j).includes('#'+url))
     assert.equal((list.match(/<tr data-topic/g)||[]).length,evidenceFor(j,s).length)
     if(j===-1&&s===-1)for(const {answer:a} of evidenceFor(j,s))if(a.at)assert.ok(list.includes(a.at))
     assert.doesNotMatch(list,/undefined|NaN/)
    }
   }
   assert.equal(evidencePath('evidenz-9-offen'),null)
   assert.deepEqual(evidenceFor(1,1).map(r=>r.id),['chromium'])
   const answer=(id,j)=>knowledgeTopics[id].answers[j]
   for(const {answer:a,id,j} of evidenceRows){
    if(a.grade==='Offen'||a.marked||a.special)assert.ok(a.at?.length>20,id+' #'+j)
    if(a.at)assert.ok(knowledgeReading(a.refs,'Belege',a).includes(a.at))
    if(a.special)assert.ok(knowledgePage(id).includes(a.special))
   }
   for(const key of ['energy','fat','sugar','fiber','fiberTypes','sat','trans','water','sodium','chromium'])
    assert.equal(stateIndex(answer(key,4)),0,key)
   for(const key of ['potassium','vitk']){
    assert.equal(answer(key,4).grade,'Offen')
    assert.ok(answer(key,4).special)
    assert.ok(evidenceList({j:4,s:1}).includes(answer(key,4).special))
   }
   assert.equal(answer('salt',4).grade,'Entfällt')
   assert.match(answer('salt',4).text,/Natrium/)
   assert.equal(answer('chromium',0).grade,'Offen')
   assert.equal(answer('chromium',4).grade,'Gering')
   assert.doesNotMatch(answer('chromium',4).text+answer('chromium',4).at,/\d+\s*(?:mg|µg)/)
   assert.match(answer('chromium',1).text,/30 bis 100/)
   assert.equal(answer('vitk',2).grade,'Offen')
   assert.match(answer('vitk',2).text,/Knochenbrüche.*unsicher/)
   assert.equal(answer('selenium',3).grade,'Offen')
   assert.match(answer('selenium',3).text,/Messwerte.*uneinheitlich/)
   assert.equal(answer('b12',4).grade,'Offen')
   assert.doesNotMatch(answer('b12',4).text,/Krebs|Folsäure/i)
   const bp=knowledgeStudies.find(s=>s.id==='bproof')
   assert.ok(bp&&bp.refs.includes(70))
   assert.ok(knowledgeSupplementPage().includes('href="#praeparate-studien"'))
   assert.ok(!knowledgeSupplementPage().includes(bp.result))
   const bpRoute='praeparat-'+supplementTopics.indexOf(bp)
   assert.ok(openFaqPart('praeparate-studien').includes('href="#'+bpRoute+'"'))
   for(const html of [evidenceList({j:4,s:1}),knowledgePage('b12'),knowledgePage('folate'),openFaqPart(bpRoute)]){
    const where=html.indexOf(bp.result)
    assert.ok(where>0&&html.lastIndexOf('<details',where)>html.lastIndexOf('</details>',where))
    assert.equal(html.split(bp.result).length,2)
   }
 })
 check('T-KONTAKT',()=>{
   const q='Wofür steht µg? & mehr #1\nBcc: Test'
   const mail=questionMail(q),url=new URL(mail.url)
   assert.equal(url.protocol,'mailto:');assert.equal(url.pathname,'likelihood@engert.me')
   assert.deepEqual([...url.searchParams.keys()],['subject','body'])
   assert.equal(url.searchParams.get('body'),q.replace('\n','\r\n'))
   assert.ok(!mail.long&&questionMail(q.repeat(50)).long)
   assert.equal(questionMail('  '),null)
   assert.match(faq(),/Hast du einen Fehler gefunden oder fehlt eine Frage\?.*readerQuestion.*E-Mail vorbereiten/s)
   const map=topicMap()
   for(const [path,ids] of [['analyse',mainIds],['vergleich',Object.keys(materiaIndex.rows)],['wissen',Object.keys(knowledgeTopics)]]){
    for(const id of ids)assert.equal(map.split('href="#'+path+'-'+id+'"').length,2)
   }
   assert.match(map,/Zufuhr – Deine Analyse für Kochsalz.*Vergleich – Internationale Referenzwerte für Kochsalz.*Wissen – Fragen und Antworten für Kochsalz/s)
   assert.match(charts(),/sourceTools.*sectionLinks.*basicLegend.*Erfasst.*id="group0".*id="nut3"/s)
   expert=true
   assert.match(charts(),/sourceTools.*sectionLinks.*<b>Legende<\/b>.*Marker erklären.*id="group0".*id="nut3"/s)
 })
 check('T-MINERAL',()=>{
   assert.equal(fullLimits[10],2500)
   assert.equal(supplementExamples.magnesium.ul,250)
   assert.deepEqual(mineralDrinks.slice(1).map(k=>food[k][1]),['C660000','H841400','M111300','N128000'])
   for(const sex of [0,1]){
    for(const age of [19,24,25,40,65,90]){
     const profile={...defaults(),age,sex}
     assert.deepEqual(tagged(10,0,profile).slice(0,2).map(o=>o.x),[1000,age<25?1000:950])
     assert.deepEqual(tagged(11,0,profile).slice(0,2).map(o=>o.x),Array(2).fill(sex?350:300))
    }
    assert.equal(iomMineral(10,sex).x,1000)
    assert.equal(iomMineral(11,sex).x,sex?420:320)
   }
   const before=JSON.stringify(entries())
   for(const plan of [0,1,2,3]){
    for(const [k,amount] of [null,10.93335,300,292.5,25].entries()){
     const x=mineralValues(10,plan,k,250)
     if(k)close(x.contribution,amount)
     else assert.equal(x.contribution,null)
     assert.equal(x.personal,plan===3)
    }
    close(mineralValues(10,plan,0,0).contribution,0)
    close(mineralValues(11,plan,0,30).contribution,65.3952)
   }
   const ca=mineralValues(10,1,2,250),mg=mineralValues(11,1,0,30)
   // 30 g Mandeln pro Tag, Calcium im Erratum von 84,864 auf 254 mg je 100 g berichtigt.
   const almondCorrection=.3*(254-84.864)
   close(ca.baseline,843.9536895357141+almondCorrection)
   close(ca.total,1133.0203395357141+almondCorrection)
   close(mg.total,475.5308613214285)
   assert.match(mineralReading(10,1,0,40,250,0,500),/Teilsumme.*Abstand zur Obergrenze bleibt offen/s)
   assert.match(mineralReading(10,1,0,24,250,2,500),/1\.684\s+mg insgesamt/)
   for(const [dose,answer] of [[0,'unter der'],[200,'unter der'],[250,'erreicht'],[300,'50 mg über']]){
    const html=mineralReading(11,1,0,40,30,0,dose)
    assert.ok(html.includes(answer)&&html.includes(dose+' mg aus dem Präparat'))
   }
   assert.equal(JSON.stringify(entries()),before)
   week=true
   close(mineralValues(10,3,2,250).total,ca.total)
   close(mineralValues(11,3,0,30).total,mg.total)
   for(const id of ['calcium','magnesium']){
    const page=pages[id]()
    assert.doesNotMatch(page,/NaN|undefined|<select/)
    assert.match(page,/Nieren/)
    assert.ok(page.includes(src.iomElements[1])&&page.includes(src.mineralLimits[1]))
    for(const html of [faq(id),comparisonRead(id,0),allSourcePages(),sitemap()])assert.ok(html.includes('href="#'+id+'"'))
   }
   for(const id of ['caCalculator','caHypo','caHyper','caKidney','caProduct'])assert.ok(calcium().includes(src[id][1]))
   for(const id of ['mgCramps','mgKidney','mgProduct'])assert.ok(magnesium().includes(src[id][1]))
   for(const options of [{kidney:true},{stage:1},{absorb:true},{diabetes:true}]){
    p={...defaults(),...options}
    assert.doesNotMatch(calcium()+magnesium(),/Meine Lebensmittel/)
   }
   p=defaults();manual=true
   assert.doesNotMatch(calcium()+magnesium(),/Meine Lebensmittel/)
 })
 check('T-ANSICHT',()=>{
   const s=sum()
   for(const i of [4,5,6,10,11]){
    expert=false
    const base=nutrient(i,s,s)
    if(i===4){
     assert.match(base,/aaHead.*Methionin.*Cystein.*keine feste Obergrenze/s)
     assert.doesNotMatch(base,/Doppelten des PRI/)
    }
    assert.doesNotMatch(base,/Herleitung und Quellen|Internationaler Vergleich · 40 Jahre|Evidenz &amp; Quellen|Nutzen und Risiken/)
    expert=true
    const pro=nutrient(i,s,s)
    if(i===4)assert.match(pro,/aaHead.*Doppelten des PRI/s)
    assert.match(pro,/Herleitung und Quellen/)
    assert.match(pro,/Internationaler Vergleich · 40 Jahre/)
    assert.doesNotMatch(base,/data-more=/)
    const intake=html=>html.split(/<span id="intake\d+" class="amt">/)[1].split('<button type="button" class="tracks"')[0]
    assert.equal(intake(pro),intake(base))
    assert.ok(pro.includes('class="goal"><button'))
    assert.equal(pro.split('class="orientation">')[1].split('</span>')[0],base.split('class="orientation">')[1].split('</span>')[0])
   }
   for(const id of Object.keys(materiaIndex.rows)){
    const full=comparisonPage(id)
    assert.equal((full.match(/class="benchRow /g)||[]).length,6,id)
    assert.equal((comparisonRead(id,0,false).match(/class="benchRow /g)||[]).length,2,id)
   }
   assert.match(comparisonPage('proteinPct'),/#vergleich-protein.*1,2–1,6/)
   assert.match(comparisonPage(),/1,2–1,6 g\/kg.*84–112 g.*USA\/Kanada · RDA für Bedarfsdeckung.*0,8/s)
   assert.deepEqual(comparisonExtras(4,refs(4)).find(o=>o.a==='Y').x,[84,112])
   assert.equal(comparisonExtras(4,refs(4)).find(o=>o.a==='N').x,56)
 })
 check('T-FAQ',()=>{
   const pageHTML=faq()
   const home=faqHome(),entry=knowledgeSupplementPage(),sweet=sweetenerAnswer()
   assert.match(home,/href="#wissen-praeparate".*Nahrungsergänzungsmittel.*href="#faq-suessstoffe".*Süßstoffe/s)
   assert.doesNotMatch(home,/praxisEvidence|class="kStudy"|data-supplement=/)
   assert.equal(new Set(faqExtras.map(([slug])=>slug)).size,faqExtras.length)
   const articles={},brief={}
   for(const [route,title] of faqExtras){
    const target=openFaqPart(route),hub=sideFor(route)
    assert.equal(lessonSections.get(route)[1],'faqExtra')
    assert.ok((hub==='faq-suessstoffe'?sweet:hub==='faq-fleischersatz'?meatAnswer():entry).includes('href="#'+route+'"'),route)
    assert.ok(sitemap().includes('href="#'+route+'"'),route)
    assert.ok(target.includes('<h1>'+title+'</h1>'),route)
    assert.doesNotMatch(target,/undefined|NaN|\[object Object\]/)
    articles[route]=target
    brief[route]=target.replace(/<details\b[^>]*>[\s\S]*?<\/details>/g,'')
   }
   for(const [short,openText,special] of [
    ['gewicht',/Statt Zucker.*Statt Wasser/s,/1,6 kg/],
    ['diabetes',/Unterzuckerung.*Traubenzucker.*112/s,/0,29 Prozentpunkte/],
    ['familie',/Kinder.*Wasser.*Schwangerschaft/s,/641 Kinder.*Frühgeburten.*Bradford/s],
    ['aspartam',/Phenylketonurie.*951.*962/s,/elf Langzeitstudien/],
    ['darm',/Darmbakterien.*Blutzuckerreaktion/s,/zehn kleine Sucralose-Studien/],
    ['zaehne',/Karies.*Säureschaden.*Xylit.*unsicher/s,/Schulversuch/],
    ['langzeit',/Was kam zuerst.*Gedächtnis.*Demenzdiagnose/s,/NutriNet-Santé.*brasilianische Studie/s],
    ['polyole',/Zuckeralkohole.*Durchfall.*Meine Einschätzung/s,/0,5 g je Kilogramm/],
    ['backen',/nach dem Erhitzen.*E 955/s,/Bundesinstitut für Risikobewertung/]
   ]){
    const key='suessstoffe-'+short
    assert.match(brief[key],openText,key)
    assert.doesNotMatch(brief[key],special,key)
    assert.match(articles[key],special,key)
   }
   assert.match(home,/href="#faq-suessstoffe".*href="#faq-fleischersatz"/s)
   const meat=meatAnswer()
   assert.match(meat,/Meine Faustregel für den Einkauf.*Portion.*Eiweiß.*Salz und gesättigtes Fett.*Eiweißquellen/s)
   assert.ok(meat.includes(thumb))
   assert.equal(meatChapters.length,12)
   assert.equal(meat.split('scope="col"').length-1,6)
   for(const [short,openText,special] of [
    ['einkauf',/Rapsöl.*18 g Eiweiß.*Kokosfett.*14 g Eiweiß/s,/180 und 250 g/],
    ['salz',/0,6 g Salz.*4,3 g Salz.*0,23 g Salz.*Bluthochdruck.*Nierenerkrankung/s,/bis zu 6 g Salz/],
    ['b12',/1,3 Mikrogramm.*30 g.*0,4 µg.*B12-Präparat/s,/298.*37.*Singapur/s],
    ['allergie',/Lupine.*Erbsenprotein.*Seitan.*Birkenpollen/s,/14 besonders zu kennzeichnenden/],
    ['eiweiss',/Verdopplung.*Sport.*Alter/s,/113 g.*226 g.*40 g.*Lysin/s],
    ['eisen',/Vitamin C.*Monatsblutung.*Schwangerschaft/s,/Ackerbohnenprotein.*52 Frauen.*Eisenpräparat/s],
    ['diabetes',/Panade.*Sauce.*125 g.*16 g Kohlenhydrate/s,/37 Personen.*94,1 %.*86,5 %/s],
    ['familie',/Eine feste Wochenmenge.*300 g Fleisch.*Kinder.*Schwangerschaft und Stillzeit.*B12-Präparat/is,/Gesamtbewertung einer veganen Ernährung/],
    ['herz',/kleiner Vorteil.*gesättigtem Fett.*Herzinfarkte.*offen/s,/369 Erwachsenen.*0,25 Millimol.*Pilzprotein.*Singapur.*zehnwöchigen/s],
    ['verarbeitung',/Zutatenliste.*Darmkrebs.*pflanzliche Bratwurst/s,/britischen Versuch.*Beobachtungsstudie/s],
    ['zusatzstoffe',/E 461 · Methylcellulose.*E 466 · Carboxymethylcellulose/s,/16 gesunden Erwachsenen.*15 g Carboxymethylcellulose/s],
    ['soja',/Testosteronabfall.*Männern.*Erbsen und Weizen/s,/41 Studien.*Frankreich.*Niederlande/s]
   ]){
    const route='fleischersatz-'+short
    assert.match(brief[route],openText,route)
    assert.doesNotMatch(brief[route],special,route)
    assert.match(articles[route],special,route)
    assert.ok(articles[route].includes('class="fold praxisEvidence"'),route)
    assert.doesNotMatch(articles[route],/Doppelherz|NORSAN|Mivolis|Rügenwalder|The Green Mountain|\bREWE\b|Garden Gourmet/i)
   }
   assert.doesNotMatch(brief['fleischersatz-diabetes'],/37 Personen|Glukosesensor|94,1 %|86,5 %/)
   assert.doesNotMatch(brief['fleischersatz-soja'],/Frankreich|Niederlande|niederländisch/)
   assert.doesNotMatch(brief['fleischersatz-herz'],/Millimol|369 Erwachsenen|Singapur|Weidefleisch/)
   assert.deepEqual(sweeteners.map(([code,,value])=>code+' '+value),[
    '950 15','951 40','952 7 als Cyclaminsäure','954 9 als freie Form','955 15','957 Keine Zahl nötig',
    '959 20','960 4 als Steviol','961 10','962 Je Bestandteil','969 5'])
   for(const [num,name,,,ref] of sweeteners){
    const html=brief['suessstoffe-liste']
    assert.ok(html.includes('E '+num+' · '+name)&&html.includes(praxisSources['praxis_'+ref][1]),num)
   }
   for(const [a,b] of [['Süßstoffe','Suessstoffe'],['B 12','B12'],['Omega-3','Omega 3'],['E 951','e951'],['Nahrungsergänzungsmittel','Nahrungsergaenzungsmittel']])assert.equal(faqNorm(a),faqNorm(b))
   assert.equal(faqKeywords(faqNorm('Wie viel Vitamin D brauche ich?')),faqNorm('Vitamin D'))
   for(const [route,title,id] of faqTopics){
    assert.ok(faqSections().includes('href="#'+route+'"'))
    assert.equal(pageHTML.split('id="'+id+'"').length,2)
    assert.ok(pageHTML.split('id="'+id+'"')[1].trim().startsWith('><h2 class="faqHeading">'+title+'</h2>')||pageHTML.split('id="'+id+'"')[1].split('<h2')[0].indexOf('<')===-1&&pageHTML.split('id="'+id+'"')[1].split('</h2>')[0].endsWith('>'+title))
   }
   assert.equal(knowledgeAminos.length,9)
   assert.equal((faq().match(/ data-amino=/g)||[]).length,9)
   assert.deepEqual(aminoFilter('Offen').map(r=>r.i),[0,2,4])
   assert.deepEqual(aminoFilter('Gering').map(r=>r.i),[1,3])
   assert.match(aminoChoice(2),/Leucin.*2,94 g/s)
   assert.match(aminoChoice(4),/Paar zusammen/)
   for(const [index,[name]] of knowledgeAminos.entries()){
    assert.ok(aminoChoice(index).includes(name))
    assert.equal(aminoChoice(index).includes('href="#faq-bcaa"'),['Leucin','Isoleucin','Valin'].includes(name))
   }
   const aa=knowledgeAminoPage()
   assert.match(aa,/id="faqBcaa".*BCAA.*BCAA im Blut.*BCAA-Pulver.*langfristig.*offen/s)
   assert.match(aa,/Linsen, gekocht<\/th><td>1,2<\/td><td>0,7<\/td><td>0,8.*Naturjoghurt<\/th><td>0,6<\/td><td>0,3<\/td><td>0,4/s)
   for(const field of ['LEU','ILE','VAL']){
    assert.equal(catalog.component('H730132',field).source,'Rezeptberechnung')
    assert.equal(catalog.component('M141300',field).source,'Analyse')
   }
   for(const [route] of podcastRoutes)assert.ok(sitemap().includes('href="#'+route+'"'))
   assert.match(aa,/Bikman vermutet.*Muskelabbau.*offen.*vier Wochen.*vier Stunden/s)
   assert.match(aa,/isolierte Einnahme.*Lebensmittel.*8,2 g.*Nierenfunktion/s)
   assert.match(aa,/podcasts\.apple\.com\/us\/podcast\/[^"]+i=1000807442174"/)
   assert.match(words.BCAA,/Leucin, Isoleucin und Valin/)
   assert.deepEqual(lessonSections.get('faq-bcaa'),['fragen','faqBcaa'])
   for(const html of [knowledgeDetail('protein'),nutrient(4,sum(),sum())])assert.ok(html.includes('href="#faq-bcaa"'))
   const praxisText=[packAdvice(),sweetenerAnswer(),...faqExtras.map(item=>item[4]()),meatAnswer(),kreatinAnswer(),omegaLesson(),vitDPage(),mineralPage(11)].join('')
   for(const [topic,group] of questionSources){
    const lib=sourceLibrary()
    for(const [k,[,url]] of Object.entries(group)){
     const body=group===bcaaSources?aa:group===seedOilSources?seedOilAnswer():praxisText
     assert.ok(body.includes(url),k)
     assert.ok(lib.some(r=>r.url===url&&r.terms.has(searchNorm(src[k][0]+' '+topic))),k)
    }
    for(const [,url] of Object.values(listening))assert.ok(!lib.some(r=>r.url===url))
   }
   for(const article of ['protein','qualitaet']){
    const page=faq('',article)
    assert.equal((page.match(/<h1>/g)||[]).length,1)
    assert.match(page,/faqBasics.*id="faqProteinDetail".*faqKnowledge.*faqSupplements/s)
    assert.ok(!page.includes('← Zur Analyse'))
   }
   assert.equal(lessonSections.get('wissen-aminosaeuren')[1],'proteinBausteine')
   assert.match(faq(),/evidenz-alle-bewertet.*evidenz-alle-offen.*evidenz-alle-entfallen/s)
 })
 check('T-INSTALL',()=>{
   assert.doesNotMatch(start(),/App installieren und offline/)
   assert.match(installSteps('iPhone',1).join(' '),/Teilen.*Zum Home-Bildschirm/)
   assert.equal(installSteps('Macintosh Safari',5)[0],'iPhone und iPad')
   assert.equal(installSteps('Macintosh Safari',0)[0],'Safari auf dem Mac')
   assert.equal(installSteps('Android',2)[0],'Android')
   const saved=new Map(),storage={getItem:k=>saved.get(k),setItem:(k,v)=>saved.set(k,v)}
   for(const kind of ['localStorage','sessionStorage']){
    saved.clear()
    const browser={[kind]:storage}
    assert.equal(firstInstallVisit(browser),true)
    assert.equal(firstInstallVisit(browser),false)
    assert.deepEqual([...saved],[['naehrstoffatlas-install-hint','1']])
   }
   assert.equal(firstInstallVisit({get localStorage(){throw Error('blockiert')}}),false)
 })
 check('T-TAUSCH',()=>{
   const before=JSON.stringify(entries())
   for(const [i,route,grams,first,second] of [[30,'kalium',160,177.6,534.4],[53,'phosphor',45,250.965,360]]){
    const base=sum(days.flatMap((_,j)=>menu(j,1)),days.length)
    const result=kpValues(i,1,grams)
    close(result.first,first)
    close(result.second,second)
    close(result.original,base.t[i])
    close(result.total-result.original,second-first)
    assert.equal(result.partial,false)
    assert.equal(kpValues(i,2,grams).second,null)
    close(kpValues(i,1,grams*2).second,2*second)
    assert.equal(tagged(i,0,{...defaults(),kidney:true}).length,0)
    for(const sex of [0,1]){
     const refs=tagged(i,0,{...defaults(),age:40,sex})
     assert.deepEqual(refs.map(o=>[o.x,o.t]),[[i===30?4000:550,'est'],[i===30?3500:550,'ai']])
     for(const o of refs)assert.ok(findings[o.k]&&src[o.k])
     assert.equal(materiaCell(atlasRows[i],'N',sex).value,i===30?(sex?3400:2600):700)
     for(const value of [0,1,2]){
      const read=kpReading(i,sex,value,grams)
      assert.doesNotMatch(read,/undefined|NaN|Infinity/)
      assert.equal(read.includes('Teilsumme'),value===2)
      assert.equal(read.includes('mehr pro Tag'),value===1)
     }
    }
    const page=pages[route]()
    assert.match(page,/clinicalNote/)
    assert.ok(page.includes(src[i===30?'kpKKidney':'kpPKidney'][1]))
    assert.ok(sitemap().includes('#'+route)&&comparisonRead(atlasRows[i],0,true).includes('#'+route))
    assert.ok(knowledgeDetail(atlasRows[i]).includes('#'+route))
   }
   assert.match(pages.kalium(),/500 mg Kalium.*einzelne Produkt.*ACE-Hemmer.*Salzersatz/s)
   assert.match(pages.phosphor(),/40 mg Phosphor.*allen Quellen.*2\.800 mg.*Nierenfunktion gilt diese ADI nicht/s)
   assert.ok(!fullLimits[30]&&!fullLimits[53])
   assert.equal(JSON.stringify(entries()),before)
 })
 check('T-HERKUNFT',()=>{
   for(const route of ['materia','iom']){
    assert.ok(sitemap().includes('#'+route))
    assert.equal(lessonSections.get(route)[0],'quellen')
    assert.ok(allSourcePages().includes('id="'+lessonSections.get(route)[1]+'"'))
   }
   assert.match(iomProfile(),/Institute of Medicine.*2015.*National Academy of Medicine.*NASEM/s)
   assert.match(materiaProfile(),/25 g Mandeln.*64 mg Calcium.*Phenylalanin.*97 davon je 38 Nährwerte/s)
   assert.match(materiaProfile(),/Foodie.*534.*7\.140.*CC BY 4\.0/s)
   assert.match(materiaProfile(),/foodie\.engert\.me\/quellen\.html.*ifeu.*2019.*65 der 119.*40 als Näherung.*27.*Wasserknappheit.*93 von 119.*37 kommen.*Umwelt-Prioritaet-4/s)
   assert.equal(environmentExample.total,339.43566)
   assert.ok(Math.abs(environmentExample.previous-112.5)<1e-10)
   assert.deepEqual(Object.keys(environmentExample.versions),['nutrition','references','environment'])
   assert.match(materiaProfile().split('class="materiaTomato"')[1],/150 g rohen Tomaten.*83 %.*339 g CO₂.*113 g.*foodie\.engert\.me\/umwelt\.html#chain.*20047_1/s)
   assert.doesNotMatch(materiaProfile(),/agribalyse-4-synthese|impacts.*marine/)
   assert.match(materiaProfile(),/Ladenkasse.*Teller.*Klimawert allein.*125 Arbeiten.*Februar 2022.*42 Varianten.*Essgewohnheiten/s)
   for(const [topic,group] of comparisonReadings){
    const page=group===systemSources?materiaProfile():fattyLesson()
    const lib=sourceLibrary()
    for(const [title,url] of Object.values(group)){
     assert.ok(page.includes(url),title)
     assert.ok(lib.some(r=>r.url===url&&r.terms.has(searchNorm(title+' '+topic))),title)
    }
   }
   assert.match(materiaProfile(),/src="data:image\/webp;base64,/)
   assert.match(start(),/alltag-kochbuch\.html.*gesundheit-naehrstoffquellen\.html/s)
   assert.match(pages.calcium(),/<aside class="clinicalNote".*individuelle Planung.*Überfunktion.*Unterfunktion.*<\/aside>/s)
   assert.match(questionBox(),/Fehler gefunden.*Ich lese alle Rückmeldungen/s)
   assert.ok(pages.info().includes('#frage-stellen')&&faq().includes('#frage-stellen'))
   assert.ok(!pages.info().includes('jan@'))
   assert.doesNotMatch(questionBox()+start()+pages.protein()+allSourcePages(),/Jan Engert|%%materia|%%foodie/)
   assert.match(comparisonRead('potassium',0,true),/NASEM · DRI USA/)
   assert.match(comparisonRead('phosphorus',0,true),/IOM · DRI USA/)
 })
 check('T-PORTION',()=>{
   assert.equal(renalFoods.length,80)
   assert.equal(new Set(renalFoods.map(r=>r.code)).size,80)
   assert.equal(new Set(renalFoods.map(r=>r.group)).size,8)
   for(const item of renalFoods){
    assert.equal(item.g,sizeHint[item.key][1])
    const x=renalValues(item,item.g)
    for(const [i,field] of [[30,'K'],[53,'P']]){
     const raw=catalog.component(item.code,field)
     assert.equal(raw.unit,'mg')
     assert.equal(raw.basisGrams,100)
     assert.ok(Number.isFinite(raw.value))
     close(x[i],raw.value*item.g/100)
    }
   }
   for(const i of [30,53])for(const per100 of [false,true]){
    const list=renalList(i,per100)
    assert.equal(list.length,80)
    for(const [n,x] of list.entries()){
     assert.equal(x.grams,per100?100:x.g)
     if(n)assert.ok(x[i]<=list[n-1][i])
    }
    assert.deepEqual(renalList(-i,per100).map(x=>x[i]),list.map(x=>x[i]).reverse())
    assert.doesNotMatch(renalTable(list,i,per100),/NaN|undefined|Infinity/)
   }
   assert.equal(renalList(30,false,3,'geschält')[0].code,'K110132')
   close(renalList(30,false,1,'F201400')[0][30],340.86)
   close(renalList(53,false,5,'Gouda')[0][53],167.31)
   const edits=new Map([['M402600',90]])
   close(renalList(53,false,5,'Gouda',edits)[0][53],501.93)
   close(renalList(53,true,5,'Gouda',edits)[0][53],557.7)
   assert.equal(renalList(53,false,1,'Gouda').length,0)
   assert.equal(renalMg({30:0},30),'0 mg')
   assert.equal(renalMg({53:.01},53),'&lt; 1 mg')
   assert.doesNotMatch(renalMg({30:null,key:catalog.codes.F503100},30),/0 mg/)
   for(const i of [30,53])assert.ok(kpPage(i).includes(i===30?'#kalium-liste':'#phosphor-liste'))
   for(const k of ['kpKKidney','kpPKidney','renalDgfn','renalEra','renalNkf','renalCooking'])assert.ok(renalGuidance().includes(src[k][1]))
   assert.match(renalPage(30),/Phosphor \(P\).*Zubereitung.*kein.*Prozentsatz/s)
   assert.ok(sitemap().includes('#kalium-liste'))
 })
 check('T-FLUID',()=>{
   const before=JSON.stringify(entries())
   for(const [age,drinks,meal] of [[19,1470,890],[24,1470,890],[25,1410,860],[50,1410,860],[51,1230,740],[64,1230,740],[65,1310,680],[90,1310,680]]){
    assert.deepEqual(waterSplit(age),[drinks,meal])
    for(const sex of [0,1]){
     const profile={...defaults(),age,sex}
     assert.deepEqual(tagged(59,0,profile).map(o=>o.x),[(drinks+meal)/1000,sex?2.5:2])
     assert.deepEqual(tagged(40,0,profile).map(o=>[o.x,o.t]),[[1500,'est'],[2000,'safe']])
     for(const count of [2,4,6,8,10])assert.ok(waterReading(age,sex,count).includes('≈ '+fmt((meal+count*250)/1000,2)+' l Wasser'))
    }
   }
   for(const i of [40,59]){
    assert.equal(tagged(i,0,{...defaults(),kidney:true}).length,0)
    for(const o of tagged(i,0,{...defaults(),age:40}))assert.ok(findings[o.k])
    const target=i===40?'#natrium':'#wasser'
    for(const page of [allSourcePages(),sitemap(),knowledgeDetail(atlasRows[i]),comparisonRead(atlasRows[i],0,true)])assert.ok(page.includes(target))
   }
   for(const n of [1,2,3,4])for(let j=0;j<4;j++){
    const [bread,topping]=breadValues(n,j)
    close(bread.sodium,440.5*.6*n)
    close(topping.sodium,catalog.component(topping.code,'NA').value*.3*n)
    const sodium=bread.sodium+topping.sodium
    assert.ok(Math.abs((bread.salt+topping.salt)-sodium*.0025)<.001)
    assert.equal(breadReading(n,j).includes('Schon diese Brotzeit'),sodium>=2000)
   }
   assert.match(waterPage(),/1,5 Liter.*Oxidationswasser.*Hämodialyse/s)
   assert.match(sodiumPage(),/2,5 g Salz.*KDIGO.*2C.*Einschränkung meist ungeeignet/s)
   assert.equal(JSON.stringify(entries()),before)
 })
 check('T-EINSTIEG',()=>{
   assert.match(start(),/Makronährstoffe.*Mikronährstoffe.*Ernährung erfassen.*Zur Analyse.*Foodie.*Materia/s)
   assert.match(profile(),/Magenverkleinerung, Magenbypass, Magenentfernung oder Aufnahmestörung des Darms/)
   assert.match(profile(),/Niedrig · ≈ 330 mg.*Mittel · ≈ 660 mg.*Hoch · ≈ 990 mg/s)
   assert.match(knowledgeIndex(),/fünf Fragen.*225.*GRADE/s)
   assert.ok(!pages.mako)
   assert.doesNotMatch(sitemap()+allSourcePages()+materiaProfile(),/href="#mako"|data-island|%%|<img[^>]*src="http/)
   assert.equal(pageGuide('start',''),'')
   for(const key of Object.keys(pages).filter(k=>k!=='start')){
    assert.ok(Object.hasOwn(guidance,key),key)
    assert.match(pageGuide(key,key),/guideLine/)
   }
   assert.match(waterPage(),/Durst und Nieren.*genaue Literzahl.*höheren Alter.*Nierenschwäche.*Herzschwäche/s)
 })
 check('T-CB',()=>{
   const before=JSON.stringify([p,entries()])
   for(const i of [38,46]){
    const link=i===38?'#vitamin-c':'#vitamin-b1'
    for(const html of [allSourcePages(),sitemap(),knowledgeDetail(atlasRows[i]),comparisonRead(atlasRows[i],0,true)])assert.ok(html.includes(link),link)
    for(const [j,[code]] of vitaminFoods[i].entries())for(const g of (i===38?[50,100,150]:[30,60,120])){
     const amount=vitaminExample(i,j,g,0,40,0,0)
     close(amount.value,catalog.component(code,i===38?'VITC':'THIA').value*g/100)
     assert.doesNotMatch(vitaminReading(i,j,g,0,40,0,0),/undefined|NaN|Infinity/)
    }
    for(const key of tagged(i,0,defaults()).map(o=>o.k))assert.ok(findings[key])
    for(const opts of [{stage:1},{absorb:1},{kidney:1},{sarc:1}])assert.equal(tagged(i,0,{...defaults(),...opts}).length,0)
   }
   for(const sex of [0,1]){
    for(const smoking of [0,1]){
     const v=vitaminExample(38,0,100,sex,40,0,smoking)
     assert.equal(v.target,[[95,110],[135,155]][smoking][sex])
     assert.equal(v.efsa,smoking?null:v.target)
    }
    for(const age of [19,24,25,40,50,51,64,65,95])for(const activity of [0,1,2,3]){
     const v=vitaminExample(46,0,60,sex,age,activity,false)
     assert.equal(v.target,!sex?1:age<25?1.3:age<65?1.2:1.1)
     close(v.efsa,.1*.004184*Materia.calc({...defaults(),sex,age,activity}).kcal)
    }
   }
   assert.equal(JSON.stringify([p,entries()]),before)
 })
 check('T-BVIT',()=>{
   const before=JSON.stringify([p,entries()])
   for(const i of [49,47]){
    const route=i===49?'vitamin-b6':'vitamin-b3'
    for(const html of [allSourcePages(),sitemap(),knowledgeDetail(atlasRows[i]),comparisonRead(atlasRows[i],0,true),nutrient(i,sum(),sum())])assert.ok(html.includes('#'+route),route)
    for(const [j,[code]] of vitaminFoods[i].entries())for(const g of [50,100,150]){
     const raw=catalog.component(code,i===49?'VITB6':'NIAEQ').value
     close(vitaminExample(i,j,g,0,40,0).value,raw*g/(i===49?100000:100))
     const output=vitaminReading(i,j,g,0,40,0)
     assert.doesNotMatch(output,/undefined|NaN|Infinity/)
     assert.equal(output.includes('mg NE'),i===47)
    }
    for(const opts of [{stage:1},{stage:2},{absorb:1},{kidney:1},{sarc:1}])assert.equal(tagged(i,0,{...defaults(),...opts}).length,0)
    for(const sex of [0,1])for(const age of [19,24,25,40,50,51,64,65,95])for(const activity of [0,1,2,3]){
     const v=vitaminExample(i,0,100,sex,age,activity)
     const d=age<25?[13,16]:age<51?[12,15]:age<65?[11,15]:[11,14]
     assert.equal(v.target,(i===49?[1.4,1.6]:d)[sex])
     close(v.efsa,i===49?[1.6,1.7][sex]:1.6*.004184*Materia.calc({...defaults(),sex,age,activity}).kcal)
    }
   }
   assert.equal(fullLimits[49],12)
   assert.equal(supplementExamples.b6.ul,fullLimits[49])
   assert.ok(!fullLimits[47])
   assert.match(pages['vitamin-b3'](),/60 mg Tryptophan.*Nicotinsäure und Nicotinamid/s)
   assert.match(pages['vitamin-b6'](),/12 mg täglich.*data-supplement="b6"/s)
   assert.equal(JSON.stringify([p,entries()]),before)
 })
 check('T-PANTO',()=>{
   const before=JSON.stringify([p,entries()])
   for(const [i,route,field,target] of [[48,'vitamin-b5','PANTAC',5],[50,'vitamin-b7','BIOT',40]]){
    const id=atlasRows[i]
    for(const html of [allSourcePages(),sitemap(),knowledgeDetail(id),comparisonRead(id,0,true),nutrient(i,sum(),sum())])assert.ok(html.includes('href="#'+route+'"'),route)
    for(const [j,[code]] of vitaminFoods[i].entries())for(const g of [25,50,100,150]){
     const raw=catalog.component(code,field)
     assert.equal(raw.unit,unit(i))
     assert.ok(Number.isFinite(raw.value))
     close(vitaminExample(i,j,g,0,40,0).value,raw.value*g/100)
     assert.doesNotMatch(vitaminReading(i,j,g,0,40,0),/undefined|NaN|Infinity|Nichtrauchende/)
    }
    for(const age of [19,40,65,95])for(const sex of [0,1]){
     const refs=tagged(i,0,{...defaults(),age,sex})
     assert.deepEqual(refs.map(o=>[o.t,o.x]),[['est',target],['ai',target]])
     for(const o of refs)assert.ok(findings[o.k])
    }
    for(const opts of [{stage:1},{stage:2},{absorb:1},{kidney:1},{sarc:1}])assert.equal(tagged(i,0,{...defaults(),...opts}).length,0)
   }
   for(const html of [pages['vitamin-b7'](),knowledgeDetail('biotin')])assert.match(html,/Schilddrüsentest.*3 bis 5 Tagen.*Dosis und dem Test.*nicht selbst ab.*thyroid.org/s)
   assert.equal(JSON.stringify([p,entries()]),before)
 })
 check('T-KURZ',()=>{
   const s=sum()
   assert.equal(Object.keys(shortFacts).length,mainIds.length)
   for(const i of mainIds){
    assert.ok(shortFacts[i]?.length)
    assert.ok(nutrient(i,s,s).includes(shortFacts[i]))
   }
   assert.match(subDetails(7,s),/lösliche Fasern.*Unlösliche Fasern/s)
   assert.match(shortFacts[28],/^Kochsalz beeinflusst den Blutdruck/)
   assert.match(profile(),/help-profile.*atlasHeightCm.*help-bmi.*pflanzliches Eisen/s)
   assert.match(charts(),/Fachansicht.*Alle öffnen.*Essen ändern.*Legende/s)
   assert.doesNotMatch(charts(),/data-more=|data-mode-sources|Herleitung und Quellen/)
   assert.match(charts(),/data-method="simple"/)
   expert=true
   assert.match(charts(),/Fachansicht.*help-reading.*Alle öffnen.*Änderung von Nahrungsmitteln und ihr Einfluss.*Legende.*Marker erklären.*Alle Quellen/s)
   manual=true
   assert.ok(!charts().includes('id="paneButton"'))
   p.kidney=true
   assert.ok(nutrient(50,s,s).includes(shortFacts[50]))
 })
 check('T-AE',()=>{
   const before=JSON.stringify([p,entries()])
   for(const [i,route,field] of [[41,'vitamin-a','VITAA'],[42,'vitamin-a','VITA'],[43,'vitamin-e','VITE']]){
    const id=atlasRows[i],page=i===42?41:i
    for(const html of [allSourcePages(),sitemap(),knowledgeDetail(id),comparisonRead(id,0,true),nutrient(i,sum(),sum())])assert.ok(html.includes('href="#'+route+'"'),route)
    for(const [j,[code]] of vitaminFoods[page].entries())for(const g of aePortions[page]){
     const raw=catalog.component(code,field)
     assert.equal(raw.unit,i===43?'mg':'µg')
     assert.equal(raw.basisGrams,100)
     assert.ok(Number.isFinite(raw.value))
     const {rows,retinol}=aeExample(page,j,g,0,40)
     assert.equal(rows.length,2)
     for(const r of rows.filter(r=>r.field===i))close(r.value,raw.value*g/100)
     if(page===41)close(retinol,catalog.component(code,'RETOL').value*g/100)
     else assert.equal(retinol,null)
     const html=vitaminReading(page,j,g,0,40)
     assert.doesNotMatch(html,/undefined|NaN|Infinity/)
     assert.equal(html.split('class="track"').length,3)
    }
    for(const age of [19,40,64,65,95])for(const sex of [0,1]){
     const refs=tagged(i,0,{...defaults(),age,sex})
     assert.deepEqual(refs.map(o=>[o.t,o.x]),i===41?[['point',sex?(age<65?850:800):700]]:i===42?[['pri',sex?750:650]]:[['est',8],['ai',sex?13:11]])
     for(const o of refs)assert.ok(findings[o.k])
    }
    for(const opts of [{stage:1},{stage:2},{absorb:1},{kidney:1},{sarc:1}])assert.equal(tagged(i,0,{...defaults(),...opts}).length,0)
   }
   assert.deepEqual(aeExample(41,0,50,0).rows.map(r=>r.value),[472.5,945])
   assert.match(pages['vitamin-a'](),/3.000 µg RE.*Retinol.*Kinderwunsch.*rauchst/s)
   assert.match(pages['vitamin-e'](),/300 mg.*Gerinnungshemmer.*Vitamin K/s)
   assert.equal(JSON.stringify([p,entries()]),before)
   assert.match(pages.info(),/Jan Engert.*Hobbyprojekt.*Codex.*keine medizinische Beratung.*#frage-stellen.*id="privacy"/s)
   assert.equal(pages.info().split('Jan Engert').length,2)
   assert.deepEqual(lessonSections.get('datenschutz'),['info','privacy'])
 })
 check('T-KCH',()=>{
   const before=JSON.stringify([p,entries()])
   for(const [i,route] of [[44,'vitamin-k'],[45,'vitamin-k'],[51,'cholin']]){
    for(const html of [allSourcePages(),sitemap(),knowledgeDetail(atlasRows[i]),comparisonRead(atlasRows[i],0,true),nutrient(i,sum(),sum())])assert.ok(html.includes('href="#'+route+'"'),route)
    for(const age of [19,50,51,65,95])for(const sex of [0,1]){
     const [ref]=tagged(i,0,{...defaults(),age,sex})
     assert.equal(ref.x,i===51?400:i===45?70:age<51?sex?70:60:sex?80:65)
     assert.ok(findings[ref.k])
    }
    for(const options of [{stage:1},{stage:2},{absorb:true},{kidney:true},{sarc:true}])assert.deepEqual(tagged(i,0,{...defaults(),...options}),[])
   }
   for(const [j,[code]] of vitaminFoods[44].entries())for(const g of [10,25,50,100]){
    const html=vitaminReading(44,j,g,1,51)
    for(const i of [44,45]){
     const raw=catalog.component(code,i===44?'VITK':'VITK1')
     assert.equal(raw.unit,'µg')
     assert.ok(html.includes(estimate(raw.value*g/100,i)))
    }
   }
   assert.match(pages['vitamin-k'](),/Phenprocoumon.*Warfarin.*gleichmäßig/s)
   for(const [j,mg] of [147,107,45,43].entries())for(const n of [1,2,3])assert.ok(vitaminReading(51,j,n,0,40).includes('≈ '+mg*n+' mg Cholin'))
   assert.equal(ensureFood(foodId('E111132'))[51],null)
   assert.ok(sum().gaps[51].size)
   assert.equal(JSON.stringify([p,entries()]),before)
 })
 check('T-SPUREN',()=>{
   const before=JSON.stringify([p,entries()])
   for(const [i,route,field] of [[55,'kupfer','CU'],[56,'mangan','MN']]){
    for(const html of [allSourcePages(),sitemap(),knowledgeDetail(atlasRows[i]),comparisonRead(atlasRows[i],0,true),nutrient(i,sum(),sum())])assert.ok(html.includes('href="#'+route+'"'),route)
    for(const age of [19,40,65,95])for(const sex of [0,1]){
     const [d,e]=tagged(i,0,{...defaults(),sex,age})
     assert.deepEqual(d.x,i===55?[1,1.5]:[2,5])
     assert.equal(e.x,i===55?(sex?1.6:1.3):3)
     assert.ok(findings[d.k]&&findings[e.k])
    }
    for(const options of [{stage:1},{stage:2},{absorb:true},{kidney:true},{sarc:true}])assert.deepEqual(tagged(i,0,{...defaults(),...options}),[])
    for(const [j,pair] of tracePairs.entries())for(const g of [25,50,100])for(const sex of [0,1]){
     const html=vitaminReading(i,j,g,sex)
     for(const [code] of pair.slice(1)){
      const raw=catalog.component(code,field)
      assert.equal(raw.unit,'µg')
      assert.ok(html.includes(estimate(raw.value*g/100000,i)))
     }
     for(const source of ['D','E'])assert.equal(html.split('data-marks="atlas_'+i+'_'+source+'"').length,3)
     assert.doesNotMatch(html,/undefined|NaN|Infinity/)
    }
   }
   tracePairs.push(['Test',['Q190000','Mandelöl'],['Q310000','Walnussöl']])
   try{
    assert.match(traceReading(56,3,25,0),/Mandelöl.*Gehalt unbekannt.*Walnussöl.*0.mg/s)
   }finally{tracePairs.pop()}
   assert.match(pages.kupfer(),/Zink.*0,07 mg/s)
   assert.match(pages.mangan(),/8 mg.*Obergrenze.*Lebererkrankungen/s)
   assert.match(ddgPage(),/Nachdrucke.*01472-9.*01471-w/s)
   assert.equal(JSON.stringify([p,entries()]),before)
 })
 check('T-SCHUTZ',()=>{
   const base=sum().t.slice()
   assert.equal(p.lowIntake,false)
   assert.ok(refs(4).length)
   for(const opts of [{},{training:1,splitSport:true,netWeek:2100},{kg:112},{diabetes:true},{stage:1,trimester:2},{stage:2,exclusive:true},{kidney:true,sarc:true},{absorb:true}]){
    p={...defaults(),...opts,lowIntake:true}
    assert.deepEqual(sum().t,base)
    assert.equal(modelEligible(p),false)
    assert.equal(phaseAllowed(p),false)
    assert.match(calc(),/ausgesetzt/)
    assert.equal(sourceDock(),'')
    assert.doesNotMatch(charts(),/Referenz erreicht|data-mode-sources/)
    assert.ok(profile().includes('id="lowIntake" checked'))
    assert.match(analysis(),/Nur die Zufuhr.*faq-gewicht/s)
    for(const i of phaseIds(p)){
     assert.deepEqual(refs(i,2000),[])
     assert.equal(preference(i),null)
    }
    for(expert of [false,true]){
     allSources=expert
     sim={from:0,to:foodId('F110100'),g:150}
     assert.doesNotMatch(charts(),/data-ref=|data-opinion=|data-limit=|10 mg\/kg pro Tag/)
     const [header,...exportRows]=csvRows()
     assert.match(header[2],/Ziele ausgesetzt/)
     for(const row of exportRows)assert.doesNotMatch(row[2]+row[6],/https:|DGE\/ÖGE|EFSA|\d[\s ]*(?:kcal|g|µg|mg)/)
     assert.notEqual(rowFor(3)[1],rowFor(3)[4])
     sim=null
    }
    const raw=JSON.stringify(fileSnapshot())
    p=defaults();restoreFile(parseFile(raw))
    assert.ok(p.lowIntake&&filePreview(fileSnapshot()).includes('Ziele bleiben ausgesetzt'))
    assert.deepEqual(refs(4),[])
   }
   p={...defaults(),lowIntake:true};manual=true;manualDraft={3:'420',4:'12'}
   assert.match(rowFor(4)[1],/12/);assert.deepEqual(refs(4),[])
   const x=fileSnapshot()
   delete x.profile.lowIntake
   assert.throws(()=>parseFile(JSON.stringify(x)))
   assert.equal(parseFile(JSON.stringify(historicFile(x,'0.27.0'))).profile.lowIntake,false)
   p.lowIntake=false;assert.ok(refs(4).length)
   assert.equal(manualDraft[3],'420')
 })
 check('T-AUFNAHME',()=>{
   for(const [route,id] of [['faq-gewicht','faqWeight'],['faq-aufnahme','faqDigestion'],['faq-magenoperation','faqStomach']]){
    assert.equal(faq().split('id="'+id+'"').length,2)
    assert.ok(faq().includes('href="#'+route+'"')&&sitemap().includes('href="#'+route+'"'))
    assert.equal(faqOrigins[id][0],route)
   }
   assert.match(weightFAQ(),/80 kg.*75 kg.*mehr als 5 %.*Warnzeichen.*mehr als fünf Tage.*Refeeding-Syndrom/s)
   assert.ok(weightFAQ().includes('Haferbrei mit Vollmilch'))
   assert.match(absorptionFAQ(),/Bauchspeicheldrüse.*Zöliakie.*bevor du glutenfrei isst/s)
   assert.match(stomachFAQ(),/noch heute.*Vitamin-B1-Mangel.*sofort Notfallhilfe.*lebenslang Vitamin B12/s)
   assert.ok(pages.protein().includes('href="#faq-magenoperation"'))
   const original=sum().t.slice()
   for(const opts of [{},{diabetes:true},{stage:1,trimester:3},{stage:2},{kidney:true,sarc:true}]){
    p={...defaults(),absorb:true,...opts}
    assert.deepEqual(sum().t,original)
    for(const i of phaseIds(p))assert.deepEqual(refs(i,2000),[])
    for(expert of [false,true]){
     assert.match(analysis(),/href="#faq-aufnahme".*href="#faq-magenoperation"/s)
     sim={from:0,to:foodId('F110100'),g:150}
     assert.doesNotMatch(charts(),/data-opinion=|data-ref=/)
     for(const i of [3,4,8,36])assert.doesNotMatch([rowFor(i)[2],rowFor(i)[6]].join(' '),/https:|DGE\/ÖGE|EFSA/)
     sim=null
    }
   }
 })
 check('T-PHASEN',()=>{
   for(const stage of [1,2]){
    p={...defaults(),stage,trimester:stage===1?2:0,exclusive:stage===2}
    const high=sum()
    for(const i of [10,31,37,39,49,54,57,36,56]){
     high.t[i]=fullLimits[i]+1
     high.gaps[i].clear()
     assert.equal(rowReading(i,high).above,![36,56].includes(i))
     assert.match(limitView(i,high),[36,56].includes(i)?/keine Obergrenze/:/Obergrenze/)
     p.kidney=true
     assert.equal(limitView(i,high),'')
     assert.equal(rowReading(i,high).above,false)
     p.kidney=false
    }
   }
   p=defaults()
   const rules=i=>refs(i,2000)
   const values=i=>rules(i).map(r=>r.x)
   for(const stage of [1,2]){
    p={...defaults(),stage,trimester:stage===1?2:0,exclusive:stage===2,phytate:2}
    assert.deepEqual(values(29),stage===1?[550,600]:[450,500])
    assert.equal(rules(29)[1].t,stage===1?'ai':'pri')
    assert.deepEqual(values(36),stage===1?[27,16]:[16,16])
    assert.deepEqual(values(37),stage===1?[220,200]:[230,200])
    assert.deepEqual(values(8),stage===1?[4.5,4.5]:[5.5,5])
    assert.deepEqual(values(61),[200]);assert.equal(rules(61)[0].t,'min')
    assert.deepEqual(values(62),[200]);assert.equal(rules(62)[0].t,'max')
    for(const i of [3,4,60])assert.deepEqual(values(i),[])
    const ids=phaseIds(p)
    assert.equal(new Set(ids).size,40)
    assert.equal(ids.filter(i=>rules(i).length).length,33)
    for(const r of ids.flatMap(rules)){
     assert.ok(r.phase&&src[r.k][1].startsWith('https://')&&r.at.includes(phaseLabel(p)))
    }
    assert.match(rowFor(36)[2],/referenzwerte\/eisen/)
    assert.equal(rowFor(62)[1],'offen')
    const html=charts()
    assert.doesNotMatch(html,/10 mg\/kg pro Tag|data-opinion=/)
    assert.ok(html.indexOf('id="nut29"')<html.indexOf('id="nut3"'))
    for(const i of ids)assert.equal(html.split('id="nut'+i+'"').length,2)
    const snapshot=fileSnapshot()
    p=defaults();restoreFile(parseFile(JSON.stringify(snapshot)))
    assert.deepEqual(fileSnapshot(),snapshot)
    const saved={...p}
    for(const error of [{sex:1},{age:18},{kidney:true},{sarc:true},{diabetes:true},{absorb:true},...(stage===1?[{gdm:true}]:[])]){
     p={...saved,...error}
     assert.deepEqual(ids.flatMap(rules),[])
     assert.doesNotMatch(rowFor(36)[2],/27\s*mg|16\s*mg/)
    }
    p=saved
   }
   p.exclusive=false;assert.deepEqual(values(46),[]);assert.deepEqual(values(9),[2])
   p={...defaults(),stage:1,previous:true}
   assert.deepEqual(values(39),[]);assert.deepEqual(values(49),[1.8])
   assert.deepEqual(values(36),[27,16])
   for(const trimester of [1,2,3])for(const phytate of [1,2,3]){
    Object.assign(p,{trimester,phytate})
    assert.deepEqual(values(39),[(trimester===1?5:7)+2*phytate])
    assert.deepEqual(values(49),[trimester===1?1.5:1.8,1.8])
   }
   p.age=24;assert.deepEqual(values(10),[1000,1000])
   p.age=25;assert.deepEqual(values(10),[1000,950])
   const old=fileSnapshot()
   old.profile.trimester=4
   assert.throws(()=>parseFile(JSON.stringify(old)))
   restoreFile(parseFile(JSON.stringify(historicFile(old,'0.26.0'))))
   assert.equal(p.trimester,0);assert.equal(p.exclusive,false);assert.equal(p.gdm,false)
   close(sum([[foodId('T102162'),125]],1).t[61],1658.75)
   manual=true;manualDraft={60:'800',62:'201'}
   assert.equal(rowFor(61)[1],'Keine Angabe')
   assert.match(rowFor(62)[1],/201/)
   assert.match(charts(),/Grenze beachten/)
   assert.deepEqual(parseFile(JSON.stringify(fileSnapshot())).profile,p)
 })
 check('T-OMEGA',()=>{
   const before=JSON.stringify([p,entries()])
   const page=pages['omega-3']()
   assert.match(page,/Meine Einschätzung.*durchschnittlich 250 mg EPA und DHA zusammen pro Tag/s)
   assert.ok(comparisonRead('epa',0,true).includes(omegaVoice()))
   const normal=nutrient(60,sum(),sum())
   assert.match(normal,/data-opinion="60"[^>]+250 mg/)
   assert.match(normal,/data-marks="atlas_60_D atlas_60_E opinionEPA"[^>]*>.*class="thumb"/s)
   const savedProfile=p
   try{
    for(const key of ['stage','kidney','sarc','absorb','diabetes']){
     p={...defaults(),[key]:key==='stage'?1:true}
     assert.equal(preference(60),null)
     assert.ok(!nutrient(60,sum(),sum()).includes('data-opinion="60"'))
    }
   }finally{p=savedProfile}
   for(const html of [allSourcePages(),sitemap(),macroLesson(6),fattyLesson(),nutrient(6,sum(),sum()),nutrient(60,sum(),sum()),knowledgeDetail('ala'),knowledgeDetail('epa'),comparisonRead('ala',0,true),comparisonRead('epa',0,true)])
    assert.ok(html.includes('href="#omega-3"'))
   for(const k of [...Object.keys(omegaSources),'efAcids','blsdoc'])assert.ok(page.includes(src[k][1]),k)
   for(const key of [33,34,35,121])assert.ok(page.includes(knowledgeSources[key].url))
   assert.match(page,/180 mg EPA und 120 mg DHA.*300 mg EPA und DHA/s)
   assert.match(page,/VITAL.*Icosapent-Ethyl.*Vorhofflimmern/s)
   assert.doesNotMatch(page,/NaN|undefined|Infinity|<select/)
   for(const [id,expected] of [['ala',.5],['epa',250]])
    for(const a of ['D','E'])assert.equal(materiaIndex.rows[id].refs[a].value,expected)
   for(const [i,n] of [.847,2.64,2.012].entries()){
    close(omegaPortion(omegaFoods.plants[i],16).amount,n)
    for(const kcal of [1600,2000,2400]){
     const html=plantReading(i,kcal)
     assert.ok(html.includes(fmt(n,1)+' g'))
     assert.ok(html.includes(fmt(kcal*.005/9,1)+' g pro Tag'))
     assert.ok(n<3)
    }
   }
   for(const [i,mg] of [2401.25,2715,461.25].entries()){
    close(omegaPortion(omegaFoods.fish[i],60).amount,mg)
    for(const times of [1,2]){
     const html=fishReading(i,times)
     assert.ok(html.includes(fmt(mg*times/7,0)+' mg'))
     assert.ok(html.includes('250 mg pro Tag')&&mg*times/7<800)
     assert.ok(html.includes(['2.401','2.715','461'][i]+' mg EPA'))
     const small=fishReading(i,times,100)
     assert.ok(small.includes(fmt(mg*.8*times/7,0)+' mg'))
     assert.ok(small.includes('100 g '+omegaFoods.fish[i][1]))
    }
   }
   assert.match(fishTable(1,125),/2.401.*aria-current="true".*Hering.*1.056.*1.659.*2.715.*72,5.*21,3.*Kabeljau.*461.*328,8.*>0<.td>/s)
   assert.match(fishTable(0,100),/739.*1.182.*1.921.*3,9.*2.172.*369.*263/s)
   assert.match(page,/1,5 g EPA und DHA.*1 g zusätzliches DHA.*unter 0,3/s)
   assert.ok(knowledgeDetail('epa').includes(omegaLimits()))
   assert.match(oilExample(),/Leinöl liefert.*EPA und DHA.*#omega-3/)
   for(const [code,la,ala] of [['Q180000',1.877,.847],['Q160000',1.43,5.28],['Q120000',.67,.07],['Q320000',5.45,.01]]){
     close(.1*catalog.component(code,'F18:2CN6').value,la)
     close(.1*catalog.component(code,'F18:3CN3').value,ala)
     for(const k of ['F20:5CN3','F22:6CN3'])assert.equal(catalog.component(code,k).status,'zero')
   }
   assert.match(oilExample(),/Rapsöl.*1,88.*0,85.*Leinöl.*5,28.*Sonnenblumenöl.*0,01/s)
   assert.match(drinkExample(),/Soja.*unter Nachweisgrenze.*Hafer.*>0<.td>.*Hafer \+.*240.*45/s)
   assert.match(faq(),/faqDigestion.*faqPregnancy.*550 µg.*27 mg.*200 mg Docosahexaensäure/s)
   assert.ok(profile().includes('faq-schwangerschaft'))
   assert.equal(omegaPortion(omegaFoods.plants[0],60).amount,0)
   assert.equal(omegaPortion(omegaFoods.plants[2],60).amount,null)
   assert.doesNotMatch(omegaBar(null,250,800,'mg','EPA + DHA',false),/width:|≈ 0/)
   assert.equal(JSON.stringify([p,entries()]),before)
 })
 check('T-ALLTAG',()=>{
   const before=JSON.stringify([p,entries()])
   const topics=Object.keys(knowledgeTopics)
   assert.equal(topics.length,45)
   assert.equal(Object.keys(servingExamples).length,38)
   for(const id of topics){
    const sample=dailyKnowledge(id)
    assert.ok(knowledgeDetail(id).includes(sample),id)
    assert.doesNotMatch(sample,/undefined|NaN|Infinity|Gehalt unbekannt/)
    if(servingExamples[id]){
     const [i,code,g]=servingExamples[id]
     assert.ok(sample.includes(estimate(ensureFood(catalog.codes[code])[i]*g/100,i)),id)
    }
   }
   assert.match(densityFAQ(),/132 g.*505.*49 g.*235.*84 g.*7,6.*6,1/s)
   for(const [code] of densityFoods){
    const {grams}=macroPortion(code,100,[4,7,30,36])
    close(grams*ensureFood(catalog.codes[code])[3]/100,100)
   }
   const answers=faq()
   for(const id of ['Daily','Density','Digestion','Gut','Weight','Allergy','Pregnancy'])assert.ok(answers.includes('faq'+id))
   assert.equal(JSON.stringify([p,entries()]),before)
 })
 check('T-ZUCKER',()=>{
   const before=JSON.stringify([p,entries()])
   for(const [i,topics] of [[5,['carb','sugar']],[6,['fat','sat','trans']]]){
    const [route]=qualityExamples[i]
    for(const html of [allSourcePages(),sitemap(),macroLesson(i),nutrient(i,sum(),sum()),...topics.map(id=>knowledgeDetail(id)),...topics.filter(id=>materiaIndex.rows[id]).map(id=>comparisonRead(id,0,true))])
     assert.ok(html.includes('href="#'+route+'"'),route)
    const page=pages[route]()
    assert.doesNotMatch(page,/undefined|NaN|Infinity|<select/)
    for(const k of qualitySources[i===5?'Zucker':'Fettsäuren'])assert.ok(page.includes(src[k][1]),k)
   }
   for(const fruit of [0,1])for(const grams of [0,5,10,15]){
    const {total,free,added}=breakfastSugar(fruit,grams)
    close(total,1.5*4.13+(fruit?9.585:10.487)+grams)
    close(free,(fruit?9.585:0)+grams);close(added,grams)
    assert.ok(added<=free&&free<=total)
    for(const kcal of [1600,2000,2400]){
     const html=sugarReading(fruit,grams,kcal)
     assert.ok(html.includes('weniger als '+kcal/40+' g'))
     assert.ok(html.includes('Weniger als '+kcal/80+' g'))
     assert.ok(html.includes(grams<10?'darunter':grams===10?'genau':'darüber'))
     assert.doesNotMatch(html,/undefined|NaN|Infinity/)
    }
   }
   assert.match(sugarReading(1,5,2000),/20,8.g.*14,6.g.*5 g.*2,9 %/s)
   assert.match(sugarReading(0,0,2000),/Davon frei.*0 g.*Davon zugesetzt.*0 g/s)
   assert.equal(JSON.stringify([p,entries()]),before)
 })
 check('T-FETTSAEUREN',()=>{
   const before=JSON.stringify([p,entries()])
   assert.deepEqual(fatChoices.map(x=>x[0]),['Q180000','H120100','C133000','Q320000'])
   for(const option of fatChoices.keys())for(const g of [10,20,30]){
    const {kcal,rows}=butterSwap(option,g)
    close(kcal,7.47*g)
    for(const r of rows){
     close(r.grams*catalog.component(r.code,'ENERCC').value/100,kcal)
     for(const [n,field] of ['FASAT','FAMS','FAPU'].entries())
      close(r.values[n],r.grams*catalog.component(r.code,field).value/100)
    }
    assert.ok(rows[0].values[0]>rows[1].values[0])
    for(const day of [1600,2000,2400]){
     const html=fattyReading(option,g,day)
     assert.doesNotMatch(html,/undefined|NaN|Infinity/)
     assert.ok(html.includes('10 % rund '+fmt(day/90)+' g'))
     assert.ok(html.includes('1 % rund '+fmt(day/900)+' g'))
     assert.match(html,/unter 1 %.*höchstens 1 %/s)
     const scales=[...html.matchAll(/class="scale"><span>0<.span><span>([^<]+)/g)].map(m=>m[1])
     assert.equal(scales.length,2);assert.equal(scales[0],scales[1])
    }
   }
   assert.match(fattyReading(0,20,2000),/11,1.g.*16,6.g.*1,2.g.*9,9 g weniger.*4,5 Prozentpunkte/s)
   assert.match(fattyReading(3,20,2000),/Sonnenblumenöl.*9,3.g weniger.*4,2 Prozentpunkte.*Q320000/s)
   assert.match(fattyLesson(),/Transfettsäuren bleibt offen/)
   assert.match(fattyLesson(),/Lebensmittelmatrix.*LDL-Cholesterin.*Herzinfarktrisiko.*Sieben randomisierte.*0,19 mmol.*−0,27 bis −0,12.*103 Erwachsenen.*92 mindestens eine Phase.*64 alle fünf.*Kommentar.*keine eigenen Versuchsdaten/s)
   assert.doesNotMatch(fattyReading(0,20,2000),/LDL|Herzinfarkt/)
   for(const html of [fattyLesson(),macroLesson(6),nutrient(6,sum(),sum()),...['fat','sat','la'].map(knowledgeDetail)])
    assert.ok(html.includes('href="#faq-samenoele"'))
   const oils=seedOilAnswer()
   assert.match(oils,/podcasts\.apple\.com\/us\/podcast\/[^"]+i=1000806645628"/)
   assert.match(oils,/LDL-Cholesterin.*Pfanne.*Leinöl.*Entzündungswerte.*Rauchpunkt.*Hexan.*Spuren/s)
   assert.match(oils,/Kerne<\/th><td>4,8<\/td><td>2,6<\/td><td>0,6.*Öl<\/th><td>10<\/td><td>0<\/td><td>0/s)
   for(const field of ['PROT625','FIBT']){
    assert.equal(catalog.component('Q320000',field).status,'zero')
    assert.ok(catalog.component('H430100',field).value>0)
   }
   assert.deepEqual(lessonSections.get('faq-samenoele'),['fragen','faqOils'])
   assert.ok(categories['faq-essen'].includes('faqOils'))
   assert.equal((faq().match(/id="faqOils"/g)||[]).length,1)
   assert.equal((faq().match(/id="faqBcaa"/g)||[]).length,1)
   assert.doesNotMatch(faq(),/<(?:audio|iframe|video|embed)\b/)
   assert.match(nutrient(6,sum(),sum()),/Transfettsäuren fehlt ein Gesamtwert/)
   assert.equal(JSON.stringify([p,entries()]),before)
 })
 check('T-KHDIABETES',()=>{
   const before=JSON.stringify([p,entries()])
   const page=pages.kohlenhydrate()
   for(const k of carbReading)assert.ok(page.includes(src[k][1]),k)
   const targets=Array.from(page.matchAll(/data-jump-group="([^"]+)"/g),x=>x[1])
   assert.deepEqual(targets,['macroEnergy','macroFoods','carbKinds','carbType2','carbPreg'])
   for(const id of targets)assert.equal(page.split('<h2 id="'+id+'">').length,2)
   assert.match(page,/Einfachzucker.*Zweifachzucker.*Stärke.*kurzkettigen.*langkettigen.*Weißbrot.*glykämische Last/s)
   assert.match(page,/Typ-2-Diabetes.*30 g Ballaststoffe.*14 g Ballaststoffe je 1\.000 kcal/s)
   assert.match(page,/Schwangerschaft.*175 g Kohlenhydrate täglich.*Gestationsdiabetes ohne Insulin.*mg\/dl.*mmol\/l/s)
   assert.match(page,/Fachleute der deutschen Leitlinie.*175 g.*nicht zu unterschreiten.*vier Messungen.*65–95.*3,6–5,3.*ADA bei Gestationsdiabetes ohne Insulin/s)
   for(const [key,n] of [['ddgPreg',86],['ddgTiming',90],['ddgGoals',93]]){
     assert.match(src[key][1],/register\.awmf\.org.*057-008l.*2026-12\.pdf/)
     assert.ok(src[key][1].endsWith('#page='+n))
   }
   const cells=Array.from(carbGuide().matchAll(/<td>&lt; ([\d,]+)<\/td>/g),x=>x[1])
   assert.deepEqual(cells,['95','5,3','140','7,8','120','6,7'])
   assert.match(page,/1 Stunde nach Beginn.*oder nach 2 Stunden.*Zuckerbelastungstest.*Untergrenzen/s)
   assert.doesNotMatch(carbGuide(),/<input|<select|<details|undefined|NaN|Infinity/)
   assert.doesNotMatch(pages.fett(),/glucoseGoals|carbPreg/)
   assert.equal(JSON.stringify([p,entries()]),before)
 })
 check('T-MAKRO',()=>{
   const before=JSON.stringify([p,entries()])
   for(const i of [5,6]){
    const [route]=macroExamples[i],start=i===5?50:30
    for(const html of [allSourcePages(),sitemap(),knowledgeDetail(atlasRows[i]),comparisonRead(atlasRows[i],0,true),nutrient(i,sum(),sum())])
     assert.ok(html.includes('href="#'+route+'"'),route)
    const page=pages[route]()
    assert.doesNotMatch(page,/undefined|NaN|Infinity|<select/)
    for(const k of ['dgeCarb','dgeFat','carb','fat','energy','macroWHO'])assert.ok(page.includes(src[k][1]),k)
    for(const age of [19,40,65,95])for(const sex of [0,1]){
     const rs=tagged(i,2000,{...defaults(),sex,age})
     assert.deepEqual(rs.map(r=>[r.t,r.x]),i===5?[['gt',50],['band',[45,60]]]:[['guide',30],['band',[20,35]]])
     assert.ok(rs.every(r=>findings[r.k]))
    }
    assert.deepEqual(tagged(i,2000,{...defaults(),kidney:true}),[])
    for(const kcal of [1600,2000,2400])for(const delta of [-10,-5,0,5,10]){
     const x=start+delta,c=i===5?x:80-x,f=80-c
     close(macroGrams(5,kcal,c)*4+macroGrams(6,kcal,f)*9,kcal*.8)
     close(share(macroGrams(i,kcal,x),i,kcal),x)
     const html=macroDay(i,kcal,x)
     for(const k of ['dgeCarb','dgeFat','carb','fat'])assert.ok(html.includes('data-marks="'+k+'"'))
     assert.ok(html.includes('Kohlenhydrate · '+c+' E%')&&html.includes('Fett · '+f+' E%'))
     assert.equal((html.match(/100 E%/g)||[]).length,2)
     assert.equal(html.includes('weniger'),delta!==0)
    }
    for(const [j,[,a,b,indices]] of macroFoods[i].entries())for(const kcal of i===5?[50,100,150]:[45,90,135]){
     const html=macroTable(i,j,kcal)
     assert.doesNotMatch(html,/undefined|NaN|Infinity|offen/)
     for(const [code] of [a,b]){
      const {grams,values}=macroPortion(code,kcal,indices)
      close(grams*catalog.component(code,'ENERCC').value/100,kcal)
      indices.forEach((n,t)=>{
       close(values[t],catalog.component(code,catalog.fields[n-3]).value*grams/100)
       assert.ok(html.includes(estimate(values[t],n)))
      })
     }
    }
   }
   assert.equal(tagged(6,2000,{...defaults(),activity:2})[0].t,'context')
   assert.match(macroDay(5,2000,55),/über 250 g.*225–300 g.*11,1 g Fett weniger.*25 g Kohlenhydrate mehr/s)
   assert.match(macroDay(6,2000,35),/25 g Kohlenhydrate weniger.*11,1 g Fett mehr/s)
   assert.match(macroTable(5,0,100),/Ballaststoffe.*1,5.g.*3,8.g/s)
   assert.match(macroTable(5,1,100),/freien Zuckern/)
   assert.match(macroTable(6,0,90),/Gesättigte Fettsäuren.*6,7.g.*0,7.g/s)
   assert.equal(macroPortion('F110600',100,[32]).values[0],null)
   p.kidney=true
   assert.equal(macroLesson(6).includes('data-marks="dgeFat"'),true)
   p.kidney=false
   assert.equal(JSON.stringify([p,entries()]),before)
 })
 check('T-ELEMENTE',()=>{
   const before=JSON.stringify([p,entries()])
   for(const [i,targets] of [[52,[2300,3100]],[57,[[50,100],65]],[58,[[30,100]]]]){
    const [route]=elementExamples[i]
    for(const html of [allSourcePages(),sitemap(),knowledgeDetail(atlasRows[i]),comparisonRead(atlasRows[i],0,true),nutrient(i,sum(),sum())])
     assert.ok(html.includes('href="#'+route+'"'),route)
    for(const age of [19,40,65,95])for(const sex of [0,1]){
     const rs=tagged(i,0,{...defaults(),sex,age})
     assert.deepEqual(rs.map(r=>r.x),targets)
     assert.ok(rs.every(r=>findings[r.k]))
    }
    for(const options of [{stage:1},{stage:2},{absorb:true},{kidney:true},{sarc:true}])assert.deepEqual(tagged(i,0,{...defaults(),...options}),[])
    assert.doesNotMatch(pages[route](),/undefined|NaN|Infinity/)
   }
   for(const [j,[code,,grams]] of chlorideFoods.entries())for(const count of [1,2,3]){
    const html=vitaminReading(52,j,count)
    for(const [i,key] of [[52,'CLD'],[40,'NA']]){
     const raw=catalog.component(code,key)
     assert.equal(raw.unit,'mg')
     assert.ok(html.includes(estimate(Materia.contribution(grams*count,raw.value),i)))
     for(const a of ['D','E'])assert.ok(html.includes('data-marks="'+tagged(i,0,defaults()).find(r=>r.a===a).k+'"'))
    }
    const ends=[...html.matchAll(/class="scale"><span>0<.span><span>([^<]+)/g)].map(m=>m[1])
    assert.equal(ends.length,2);assert.equal(ends[0],ends[1])
   }
   assert.match(pages.chlorid(),/579.mg.*381.mg.*nicht extra nach/s)
   for(const i of [57,58])for(const [j,pair] of elementPairs[i].entries())for(const g of [25,50,100]){
    const html=vitaminReading(i,j,g)
    for(const [code] of pair.slice(1)){
     const raw=catalog.component(code,i===57?'MO':'CR')
     assert.equal(raw.unit,'µg')
     assert.ok(html.includes(raw.value==null?'Gehalt unbekannt':estimate(Materia.contribution(g,raw.value),i)))
    }
    assert.equal(html.includes('atlas_'+i+'_E'),i===57)
    assert.ok(html.includes('atlas_'+i+'_D'))
   }
   assert.match(vitaminReading(57,2,50),/Kichererbsen.*Gehalt unbekannt.*Kidneybohnen.*0.µg.*berechnete Null/s)
   assert.equal(catalog.component('H742902','MO').status,'zero')
   assert.equal(catalog.component('G770432','MO').value,null)
   assert.match(pages.molybdaen(),/Obergrenze von 600 µg.*Tierstudien/s)
   assert.match(pages.chrom(),/keinen Referenzwert.*keinen Mangel.*Chrompräparate/s)
   assert.equal(JSON.stringify([p,entries()]),before)
 })
 check('T-ZEIT',()=>{
   assert.equal(materiaIndex.urls.D_sat,'https://www.dge.de/wissenschaft/referenzwerte-tool/filter/684/635')
   assert.equal(knowledgeSources[120].url,materiaIndex.urls.D_sat)
   assert.equal(Object.keys(timeExamples).length,45)
   assert.equal(Object.values(timeExamples).filter(e=>e.international).length,9)
   assert.equal(Object.keys(timeEurope).length,18)
   for(const [id,[oldPage,newPage,comment]] of Object.entries(timeEurope)){
    assert.ok(Object.hasOwn(knowledgeTopics,id)&&!timeExamples[id].international&&timeEuropeTables[newPage])
    const refs=timeSources(id)
    assert.ok(refs.some(s=>s.url===timeStudies.eu93[1]+'#page='+oldPage),id)
    assert.ok(refs.some(s=>s.url===timeStudies.eu17[1]+'#page='+newPage),id)
    if([45,72].includes(newPage))assert.ok(refs.some(s=>s.url===timeStudies.eu17[1]+'#page='+(newPage+2)),id)
    const page=timePage('zeit-'+id)
    assert.ok(page.includes('Europa · 1993 und 2017')&&page.includes(comment),id)
   }
   assert.match(timePage('zeit-iodine'),/130 µg.*150 µg/s)
   assert.match(timePage('zeit-iron'),/90 %.*95 %/s)
   assert.match(timePage('zeit-vitk'),/verzichtete.*auf eine Empfehlung/s)
   assert.match(timePage('zeit-b2'),/1,3 auf 1,6 mg/s)
   for(const [id,r] of [['vitd',/600 I.E./],['sodium',/Risikosenkung/],['calcium',/Schätzwert/]]){
     assert.match(timePage('zeit-'+id),r)
     assert.equal(timeSources(id).filter(e=>e.url.includes('nationalacademies.org/read/')).length,2)
   }
   assert.deepEqual(Object.keys(timeExamples).sort(),Object.keys(knowledgeTopics).sort())
   assert.equal(new Set(timePages()).size,47)
   const start=JSON.stringify(fileSnapshot()),calculation=csvRows()
   assert.deepEqual(Object.keys(timeExamples).filter(id=>!timeExamples[id].old).sort(),['choline','epa','fiberTypes','proteinPct','starch','sugar'])
   for(const sex of [0,1]){
    timeSex=sex
    const directory=timePage('zeitvergleich')
    assert.equal((directory.match(/data-time-id=/g)||[]).length,45)
    for(const id of Object.keys(knowledgeTopics)){
     const m=timeCompare(id,{sex}),links=timeSources(id)
     assert.ok(m.entry.note&&m.kind in timeKinds&&links.length>=2,id)
     if(m.then){
      assert.ok(m.then.unit&&m.then.type&&m.then.year,id)
      assert.ok(m.entry.old.unit&&m.entry.old.type&&m.entry.old.year,id)
      assert.ok(m.now.unit&&m.now.type,id)
     }
     assert.ok(links.every(r=>r.title&&r.at&&/^https:\/\//.test(r.url)),id)
     const html=timePage('zeit-'+id)
     assert.ok(html.includes(knowledgeTopics[id].title)&&html.includes('Was ist belegt?'))
     assert.doesNotMatch(html,/undefined|NaN|Infinity|<select/)
     for(const f of m.foods){
      assert.ok(f.amount==null||Number.isFinite(f.amount)&&f.amount>=0,id)
      if(!f.complete||m.now.op||m.now.unit!==m.then.unit||typeof m.now.value==='object'||typeof m.then.value==='object')
       assert.deepEqual(f.ratios,[null,null],id)
      for(const rule of [0,1])for(const basis of [0,m.foods.length-1]){
       Object.assign(timeState,{rule,basis})
       assert.doesNotMatch(timeDetail(id),/undefined|NaN|Infinity/)
      }
     }
     if(!timeReason(id)){
      timeState.record=true
      assert.doesNotMatch(timeDetail(id),/undefined|NaN|Infinity/)
     }
    }
   }
   for(const [id,oldF,oldM,nowF,nowM] of [
    ['energy',1900,2400,1800,2300],['protein',56,56,56,56],['iodine',200,200,150,150],
    ['b12',3,3,4,4],['b2',1.2,1.4,1.1,1.4],['folate',400,400,300,300],['b3',13,16,12,15],
    ['b5',6,6,5,5],['b6',1.2,1.5,1.4,1.6],['vitc',100,100,95,110],['calcium',1000,1000,1000,1000],
    ['magnesium',300,350,300,350],['fluoride',3.1,3.8,3,3.5],['iron',15,10,16,11],['phosphorus',700,700,550,550],
    ['vita',800,1000,700,850],['vite',12,14,8,8],['vitd',5,5,20,20],['zinc',7,10,8,14],
    ['sodium',550,550,1500,1500],['potassium',2000,2000,4000,4000],['chloride',830,830,2300,2300]
   ]){
    const pair=[timeRules(id,0),timeRules(id,1)]
    assert.deepEqual(['then','now'].flatMap(key=>pair.map(r=>r[key].value)),[oldF,oldM,nowF,nowM],id)
   }
   assert.deepEqual([timeRules('protein',1,70).then.value,timeRules('protein',1,70).now.value],[56,70])
   assert.equal(timeRules('protein',1,65).now.type,'Schätzwert')
   for(const invalid of [['protein',2],['protein',1,64],['protein',0,96],['protein',0,40,0],['b12',0,51],['toString']])assert.equal(timeRules(...invalid),null)
   const vitd=timePage('zeit-vitd')
   assert.match(vitd,/200\sI\.E\./);assert.match(vitd,/800\sI\.E\./)
   assert.match(timePage('zeit-magnesium'),/2015.*310 mg.*400 mg.*page=131/s)
   assert.match(timePage('zeit-fluoride'),/3,5 mg.*3,3 mg.*page=3/s)
   assert.match(timePage('zeit-protein'),/0,45 g Eiweiß.*1993|1993.*0,45 g Eiweiß/s)
   assert.doesNotMatch(analysis(),/0,45 g Eiweiß/)
   for(const id of ['la','ala']){
    const m=timeCompare(id)
    assert.equal(m.foods[0].ratios[0],null)
    assert.ok(Number.isFinite(m.foods[0].ratios[1]))
    const doc=timePage('zeit-'+id)
    assert.match(doc,/Anteil heute.*damalige Gruppe/s)
    assert.doesNotMatch(doc,/Beide Marker|Anteil am früheren/)
   }
   assert.equal(timeRules('magnesium',0).then.type,'Empfohlene Zufuhr')
   assert.equal(timeRules('magnesium',0).now.type,'Schätzwert')
   for(const id of ['biotin','vitd','vita','vite','zinc','sodium','chloride','potassium','copper','sat','salt','carb','energy'])
    assert.ok(timeCompare(id).foods.every(f=>f.ratios.every(x=>x==null)),id)
   const b=timeCompare('b12'),j=timeCompare('iodine'),ca=timeCompare('calcium')
   close(b.foods[0].amount,4.2);close(b.foods[1].amount,4.164)
   close(j.foods[0].amount,182.4);close(j.foods[1].amount,195.8)
   close(ca.foods[0].amount,.25*84.864);close(ca.foods[1].amount,63.5)
   for(const x of [b,j,ca])for(const f of x.foods){
    close(f.ratios[0]*x.then.value,f.amount);close(f.ratios[1]*x.now.value,f.amount)
   }
   const a=timeCompare('vita')
   close(a.foods[0].amount,1098.12);close(a.foods[1].amount,624.96)
   assert.deepEqual(a.foods.map(f=>f.variant),['re','current'])
   assert.match(timeBreakdown(b,0),/4,164.*Nachkommastelle.*4,2.*Andersson/s)
   assert.match(timeBreakdown(ca,0),/84,864.*je 100 g.*Ursprünglicher Eintrag/s)
   assert.doesNotMatch(timeBreakdown(ca,0),/USDA Foundation/)
   assert.match(timeBreakdown(ca,1),/254.*je 100 g.*USDA Foundation.*Abschnitt 2/s)
   const salt=timeCompare('salt')
   close(salt.foods[0].amount,.0032);close(salt.foods[1].amount,.002)
   assert.equal(salt.foods[1].complete,false)
   for(const [id,key] of [['ala','F18:3CN3'],['la','F18:2CN6'],['sat','FASAT']]){
    const f=timeCompare(id).foods[0],mass=f.contributions.reduce((n,c)=>n+c.grams/100*catalog.component(c.code,key).value,0)
    close(f.amount,900*mass/f.energy)
   }
   assert.deepEqual(csvRows(),calculation);assert.equal(JSON.stringify(fileSnapshot()),start)
   timeReset()
 })
 check('T-ZEITPROFIL',()=>{
   // Beide Geschlechter und Altersgrenzen, alle Kostformen, ein Tag und eine Woche.
   // Jede angezeigte aktuelle Summe muss auch aus ihren Einzelbeiträgen entstehen.
   let checked=0,blocked=0
   regularStrength=false
   for(const sex of [0,1])for(const age of [19,24,25,40,50,51,64,65,70,95])
    for(diet of [0,1,2])for(week of [false,true]){
     p={...defaults(),sex,age,iron:sex?0:1,phytate:2}
     menus={}
     const total=sum(),before=fileSnapshot()
     for(const id of Object.keys(timeExamples)){
      const sample=timeCompare(id,{record:true})
      if(sample.reason){
       assert.equal(sample.foods,undefined)
       assert.equal(typeof sample.reason,'string')
       assert.ok(sample.reason.length>0)
       blocked++
       continue
      }
      assert.ok(age>=25&&age<51||id==='protein'&&age>=65,id)
      assert.equal(sample.age,age)
      assert.equal(sample.sex,sex)
      const f=sample.foods.at(-1),i=timeRows[id]
      if(f.complete)assert.ok(f.contributions.every(c=>Number.isFinite(c.amount)),id)
      if(f.quantity!=null){
       close(f.quantity,f.contributions.reduce((n,c)=>n+(c.amount??0),0))
       // Linolsäure hat eine eigene BLS-Spalte außerhalb der Hauptzeilen.
       if(id==='la')close(f.quantity,entries().reduce((n,[k,g])=>n+catalog.component(food[k][1],'F18:2CN6').value*g/100,0)/dayDivisor())
       else close(f.quantity,total.t[i])
      }else assert.ok(!f.complete&&f.ratios.every(x=>x===null),id)
      timePage('zeit-'+id)
      timeState.record=true
      assert.doesNotMatch(timeDetail(id),/NaN|undefined|Infinity/)
      checked++
     }
     assert.deepEqual(fileSnapshot(),before)
    }
   assert.deepEqual([checked,blocked],[1296,4104])
   timeReset()
 })
 check('T-ARCHIV',()=>{
   for(const id of ['proteinPct','choline'])assert.equal(timeRules(id).now,null)
   assert.equal(timeArchive.history.length,7)
   assert.equal(new Set(timeArchive.history.map(x=>x.foods)).size,1)
   const [first,second]=timeArchive.history
   assert.equal(first.foods,timeBuild.data);assert.equal(first.rules,second.rules)
   assert.notEqual(first.projection,second.projection)
   assert.notEqual(timeBuild.projection,timeArchive.history.at(-1).projection)
   assert.equal(timeBuild.erratum,BLSStand.sha256)
   assert.equal(timeBuild.corrections,catalog.revision)
   for(const k of ['data','erratum','projection','ruleFile','catalog'])assert.match(timeBuild[k],/^[a-f0-9]{64}$/)
   const snapshot=fileSnapshot()
   for(const k of Object.keys(timeBuild)){
    const copy=structuredClone(snapshot);copy.basis[k]='fremd'
    assert.throws(()=>restoreFile(copy));assert.deepEqual(fileSnapshot(),snapshot)
   }
   const legacy={...snapshot}
   delete legacy.basis
   assert.throws(()=>parseFile(JSON.stringify(legacy)))
   const beforeEnvironment=historicFile(snapshot,'0.38.0')
   assert.deepEqual(beforeEnvironment.basis,timeBuild)
   restoreFile(parseFile(JSON.stringify(beforeEnvironment)))
   assert.deepEqual(fileSnapshot(),snapshot)
   const previousRelease=historicFile(snapshot,'0.37.1')
   assert.deepEqual(previousRelease.basis,timeArchive.hashed['0.37.1'].basis)
   assert.deepEqual(previousRelease.basis,timeArchive.hashed['0.36.0'].basis)
   assert.match(filePreview(parseFile(JSON.stringify(previousRelease))),/berechne deine Eingaben neu/)
   restoreFile(previousRelease)
   assert.deepEqual(fileSnapshot(),snapshot)
   for(const k of Object.keys(timeBuild)){
    const copy=structuredClone(previousRelease);copy.basis[k]='fremd'
    assert.throws(()=>restoreFile(copy));assert.deepEqual(fileSnapshot(),snapshot)
   }
   const prev=historicFile(snapshot,'0.35.0')
   assert.notEqual(prev.basis.catalog,timeBuild.catalog)
   assert.deepEqual(prev.basis,timeArchive.hashed[prev.atlas].basis)
   assert.match(filePreview(parseFile(JSON.stringify(prev))),/internationale Vergleich enthält/)
   restoreFile(prev)
   assert.deepEqual(fileSnapshot(),snapshot)
   for(const k of Object.keys(timeBuild)){
    const copy=structuredClone(prev);copy.basis[k]='fremd'
    assert.throws(()=>restoreFile(copy));assert.deepEqual(fileSnapshot(),snapshot)
   }
   const older=historicFile(snapshot,'0.34.0')
   for(const mismatch of [{...previousRelease,atlas:'0.36.1'},{...previousRelease,basis:prev.basis},
     {...previousRelease,references:prev.references},{...prev,references:materiaIndex.version},{...prev,atlas:'0.35.1'},
     {...prev,basis:timeBuild},{...snapshot,basis:prev.basis},{...prev,materia:Materia.version},
     {...older,references:materiaIndex.version},{...older,materia:Materia.version},{...older,atlas:'0.34.77'},
     {...older,basis:timeBuild},{...snapshot,atlas:'0.34.0'},{...snapshot,atlas:'0.18.0'}]){
    assert.throws(()=>restoreFile(mismatch))
    assert.deepEqual(fileSnapshot(),snapshot)
   }
   for(const draft of ['0.28.0','0.29.0'])
    assert.match(filePreview(checkFile(historicFile(snapshot,draft))),/Entwurfsfassung/)
   assert.equal(Object.keys(timeArchive.versions).length,18)
   for(const [atlas,commit] of Object.entries(timeArchive.versions)){
    assert.match(commit,/^[0-9a-f]{40}$/)
    const file=parseFile(JSON.stringify(historicFile(snapshot,atlas)))
    assert.deepEqual(file.profile,snapshot.profile)
    assert.deepEqual(file.entry,snapshot.entry)
    assert.ok(Object.hasOwn(timeArchive.versions,atlas))
    assert.match(filePreview(file),/noch keine Prüfsummen.*BLS-Korrekturen/)
    restoreFile(file)
    assert.equal(openedAtlas,atlas)
    assert.equal(fileSnapshot().materia,Materia.version)
    assert.deepEqual(fileSnapshot().basis,timeBuild)
   }
   openedAtlas=null
   example=false
   current()[0]=[[foodId('M111200'),200,0],[foodId('T204100'),65,0],[foodId('E111132'),60,0]]
   const journal=timeCompare('iodine',{record:true})
   close(journal.foods[0].amount,182.4);close(journal.foods[1].amount,195.8)
   close(journal.foods[1].amount,sum().t[37])
   for(const flag of ['sarc','stage','absorb','kidney','lowIntake','diabetes','skipModel']){
    p[flag]=flag==='stage'?1:true
    assert.ok(timeCompare('iodine',{record:true}).reason,flag)
    p=defaults()
   }
   p.age=51;assert.ok(timeReason('iodine'))
   p.age=65;assert.equal(timeReason('protein'),'')
   p=defaults()
   sim={from:0,to:foodId('F110100'),g:10}
   assert.ok(timeCompare('iodine',{record:true}).reason)
   sim=null;week=true
   current()[1]=[[foodId('M111200'),100,0]]
   partlyRecorded.add(partialKey(1))
   let partial=timeCompare('iodine',{record:true}).foods.at(-1)
   assert.equal(partial.complete,false);assert.deepEqual(partial.ratios,[null,null])
   close(partial.amount,(195.8+9.5)/2)
   completeRequested=true
   close(timeCompare('iodine',{record:true}).foods.at(-1).amount,195.8)
   week=false;partlyRecorded.clear()
   current()[0]=[[foodId('C660000'),200,0]]
   b12Set(current()[0][0],b12Entry('unknown'))
   const unknown=timeCompare('b12',{record:true}).foods
   assert.equal(unknown.length,1);assert.equal(unknown[0].amount,null)
   b12Set(current()[0][0],b12Entry('g','0,4'))
   const label=timeCompare('b12',{record:true}).foods
   assert.equal(label.length,2);close(label[1].amount,.8)
   b12Clear()
   manual=true;manualDraft={8:'0',54:'35',5:'220'}
   assert.ok(timeReason('carb'));assert.ok(timeReason('b2'))
   const zero=timeCompare('b12',{record:true}).foods[0]
   assert.equal(zero.amount,0);assert.deepEqual(zero.ratios,[0,0])
   assert.deepEqual(timeCompare('selenium',{record:true}).foods[0].ratios,[null,null])
   manualDraft[3]='2000'
   close(timeCompare('carb',{record:true}).foods[0].amount,44)
   timeReset()
 })
 check('T-ERRATA',()=>{
   const all=timeFoodData()
   assert.equal(all.length,797)
   assert.equal(all.filter(r=>r.flags.includes('direct')).length,6)
   assert.equal(all.filter(r=>r.flags.includes('energy')).length,411)
   assert.ok(all.every(r=>r.cells.length>0&&r.cells.every(c=>c.revision&&r.code===c.code)))
   assert.match(timeFoodPage(),/August 2026/)
   for(const [code,field,pattern] of [
    ['M111100','VITAA',/bisher 414.*2,7/],['H210100','CA',/bisher 84,864.*254/],['G322132','ZN',/Bestimmungsgrenze.*&lt;LOQ/],
    ['T104100','FAT',/2,3 bis 6,3.*offen/],['F140100','PHE',/wird überprüft.*offen/]]){
    assert.match(componentLine(code,catalog.component(code,field).header),pattern)
   }
   example=false
   current()[0]=[[foodId('T104100'),100,0],[foodId('F110100'),150,0]]
   p.diabetes=true
   const missing=sum()
   assert.equal(completeEnergy(missing),null)
   for(const i of [3,6,13,16,60])assert.ok(missing.gaps[i].size)
   assert.equal(rowFor(3)[3],'Teilsumme')
   assert.doesNotMatch(rowFor(5)[1],/% Energie/)
   assert.ok(!refs(7).some(o=>o.k==='ada'&&Number.isFinite(o.x)))
   assert.match(nutrient(5,missing,missing),/Anteil offen/)
   assert.match(nutrient(6,missing,missing),/Fettspanne/)
   assert.ok(!nutrient(6,missing,missing).includes('NaN'))
   current()[0]=[[foodId('H210100'),25,0]]
   assert.equal(timeFoodAmounts().get('H210100'),25)
   const almond=timeDayValues(timeFoodAmounts()).find(c=>c.field==='CA')
   close(almond.before,21.216);close(almond.after,63.5)
   p.kidney=true
   assert.equal(timeReason('calcium')!=='',true)
   assert.deepEqual(timeDayValues(timeFoodAmounts()).find(c=>c.field==='CA'),almond)
   assert.match(timeDayTable(timeFoodAmounts()),/Calcium.*21,2.*63,5/s)
   assert.doesNotMatch(timeDayTable(timeFoodAmounts()),/Prozent|Empfehlung|Referenzwert/)
   const pending=timeDayValues(new Map([['T104100',80]]))
   assert.ok(pending.length>=2&&pending.every(r=>r.after===null&&r.before===null))
   p=defaults()
   close(sum().t[10],63.5)
   assert.ok(csvRows()[0][0].includes(BLSStand.id))
 })
 check('T-MELDUNG',()=>{
   const ref=timeSources('iodine')[0]
   const published=sourceReportText(ref.url,ref.at)
   assert.ok(published.includes(ref.url)&&published.includes(ref.at)&&published.includes(atlasVersion))
   p.age=77;p.kg=103;p.kidney=true
   manual=true;manualDraft={8:'7,8543'}
   assert.equal(sourceReportText(ref.url,ref.at),published)
   assert.doesNotMatch(sourceReportText(ref.url,'Privat 7,8543'),/Privat|7,8543/)
   assert.equal(sourceReportText('https://unbekannt.invalid/'),null)
   assert.equal(sourceReportText('javascript:alert(1)'),null)
   assert.ok(sourceReportText(BLSStand.url).includes(BLSStand.id))
   assert.ok(questionMail('Frage \ud800').url.startsWith('mailto:'))
   assert.ok(questionMail(published+'\n'+'ä'.repeat(500)).long)
 })
 check('T-FORM',()=>{
   const meal=(k,g)=>[foodId(k),g,1]
   const carrot=meal('G620100',100),milk=meal('M111100',100),salt=meal('R113100',1),drink=meal('C650000',100)
   example=false
   current()[0]=[carrot,salt,drink]
   let s=sum()
   assert.ok(s.t[41]>900)
   assert.equal(recordedForm(41,s).amount,0)
   assert.equal(recordedForm(29,s).amount,100)
   assert.equal(recordedForm(29,s).gaps.size,1)
   assert.equal(recordedForm(29,sum([drink],1)).amount,null)
   assert.match(limitContext(29,s),/100 µg.*fehlen Mengenangaben.*Natürliches Folat.*5-MTHF/)
   assert.match(rowFor(29)[3],/100 µg.*Gesamtmenge.*offen/)
   const liver=meal('V532182',20)
   assert.equal(recordedForm(41,sum([liver],1)).atLimit,true)
   assert.match(limitContext(41,sum([liver],1)),/einzelner Tag/)
   assert.equal(recordedForm(41,sum([liver],2)).atLimit,false)
   close(recordedForm(41,sum([milk],1)).amount,2.4)
   assert.equal(recordedForm(11,s),null)
   assert.equal(recordedForm(47,s),null)
   sim={from:0,to:liver[0],g:20}
   assert.equal(recordedForm(41,currentTotals()).atLimit,true)
   assert.match(rowFor(41)[5],/erreicht oder überschreitet/)
   assert.doesNotMatch(rowFor(41)[3],/erreicht oder überschreitet/)
   sim=null;manual=true;manualDraft={29:'5000',41:'6300'}
   for(const i of [29,41]){
     assert.equal(recordedForm(i,sum()).amount,null)
     assert.match(limitContext(i,sum()),/Menge offen/)
     assert.doesNotMatch(limitContext(i,sum()),/erreicht oder überschreitet/)
   }
   p.kidney=true
   assert.equal(recordedForm(29,s),null)
   assert.equal(recordedForm(41,s),null)
   assert.equal(formCsvNote(41,s),'')
 })
 check('T-MINIMUM',()=>{
   for(const [a,b,pos] of [[30,30,'between'],[25,34.999,'between'],[24,25,'uncertain'],[23,24,'below'],[25,35,'uncertain'],[35,35,'both'],[35,36,'both'],[36,35,'invalid'],[0,null,'invalid']])
    assert.equal(minimumPosition(25,35,a,b),pos)
   assert.equal(minimumPosition(25,25,30),'invalid')
   assert.equal(minimumPosition(25,35,null),'invalid')
   assert.match(minimumResult(0),/30 erreichst du 25/)
   assert.match(minimumResult(1),/bleibst unter 35/)
   assert.match(minimumResult(2),/beides offen/)
   assert.match(minimumResult(3),/beide Mindestmengen/)
   assert.equal(minimumExample().match(/data-minimum=/g).length,4)
   const m=sum(),rs=[{t:'min',x:25},{t:'min',x:35}]
   m.t[7]=30
   assert.match(betweenMinimums(rs,m,7),/niedrigere Empfehlung/)
   m.gaps[7].add('Unklar')
   assert.equal(betweenMinimums(rs,m,7),'')
   assert.equal(conflictFor(7),undefined)
 })
 check('T-ANTEIL',()=>{
   assert.equal(modelParts(),null)
   const d=current()[0],before=sum(),n=d.length
   d.push(newFoodRow(foodId('F110100'),1),newFoodRow(foodId('H210100'),2))
   edited.add(customKey())
   const after=sum(),m=modelParts()
   const energyRow=timeDayValues(timeFoodAmounts()).find(c=>c.field==='ENERCC')
   close(energyRow.after,after.t[3])
   close(energyRow.before-energyRow.after,1.04)
   assert.equal(m.preset.length,n)
   assert.equal(m.changed.length,2)
   close(m.share,before.t[3]/after.t[3])
   for(const i of [3,4,8,10,37,41]){
     close(m.fromExample.t[i]+m.own.t[i],after.t[i])
     assert.ok(modelContribution(i,m).includes('Ergänzt'))
   }
   assert.match(modelLabel(m),/Schätzung.*2 ergänzt/)
   assert.ok(csvRows()[0].join(' ').includes(modelLabel(m)))
   restoreFile(parseFile(JSON.stringify(fileSnapshot())))
   close(modelParts().share,m.share)
   const first=current()[0][0]
   first[1]=first[1]+1
   assert.equal(modelParts().preset.length,n-1)
   first[1]=null
   assert.equal(modelParts().share,null)
   first[1]=menu(0,diet)[0][1]
   sim={from:0,to:foodId('F110100'),g:100}
   assert.equal(modelParts().changed.length,3)
   assert.equal(modelParts(true).changed.length,2)
   sim=null;week=true
   assert.equal(modelParts().preset.length,7*n)
   close(modelParts().own.t[3],m.own.t[3]/7)
   partlyRecorded.add(partialKey(0));completeRequested=true
   assert.equal(modelParts(),null)
   assert.equal(modelParts(true).preset.length,n)
   manual=true
   assert.equal(modelParts(),null)
   manual=false;example=false
   assert.equal(modelParts(),null)
   assert.equal(entries().length,0)
 })
 check('T-DATEI',()=>{
   const roundTrip=()=>{
    const snapshot=fileSnapshot(),report=csvRows(),raw=JSON.stringify(snapshot)
    p=defaults();menus={};edited.clear();b12Clear();manual=false;manualDraft={}
    restoreFile(parseFile(raw))
    assert.deepEqual(fileSnapshot(),snapshot)
    assert.deepEqual(csvRows(),report)
    return raw
   }
   for(diet of [0,1,2])for(week of [false,true])for(expert of [false,true])roundTrip()
   example=false;week=true;day=6;profileChanged=true;edited.add(3)
   p={...defaults(),training:1,splitSport:true,netWeek:2100,kg:100,age:65,phytate:2,iron:2}
   current()[0].push([38147,0,2,135,true],[37914,null,0])
   current()[6].push([foodId('C650000'),245,1],[foodId('C650000'),70,3],[foodId('C650000'),130,1])
   for(const [n,entry] of [b12Entry('ml','0,38',105),b12Entry('unknown'),b12Entry('g',0)].entries())assert.ok(b12Set(current()[6][n],entry))
   const raw=roundTrip()
   assert.match(raw,/C650000/)
   assert.doesNotMatch(raw,/per100|questionDraft|simSearch|<script/)
   const legacy=historicFile(JSON.parse(raw),'0.19.0')
   restoreFile(legacy)
   assert.equal(JSON.stringify(fileSnapshot()),raw)
   const future=atlasVersion.split('.').map(Number)
   future[2]++
   for(const change of [x=>x.format='Naehrstoffatlas/2',x=>x.atlas=future.join('.'),x=>x.atlas='<b>',x=>x.bls='alt',x=>x.materia='alt',x=>x.references='alt',x=>x.profile.kidney='false',x=>delete x.profile.sarc,x=>x.profile.sex=4,x=>x.entry.days[6][2].code='constructor',x=>x.entry.days[0][0].grams=-5,x=>x.entry.days[6][1].b12.mode='other',x=>x.entry.days[6][0].b12.grams=0,x=>x.entry.day=7,x=>x.entry.days.pop(),x=>x.url='https://invalid.example/']){
    const copy=JSON.parse(raw);change(copy)
    assert.throws(()=>restoreFile(copy));assert.equal(JSON.stringify(fileSnapshot()),raw)
   }
   assert.throws(()=>parseFile('{'));assert.throws(()=>parseFile('x'.repeat(maxFileBytes+1)))
   manual=true;manualIU=true;manualPeriod=1;manualDraft={3:'2070',8:'0',31:'800',41:'',51:'333,5'}
   const result=roundTrip()
   assert.doesNotMatch(result,/C650000/);assert.equal(sum().t[31],20);assert.equal(sum().t[51],333.5)
   assert.ok(sum().provided.has(8)&&!sum().provided.has(41))
   for(const bad of [{31:'<img>'},{999:'2'},{51:0},{8:'-4'}]){
    const copy=JSON.parse(result);copy.entry.values=bad
    assert.throws(()=>restoreFile(copy))
   }
   manual=false;week=false;day=0;example=false;menus={};b12Clear();roundTrip()
 })
 check('T-KUERZEL',()=>{
   for(const word of ['DGE','ÖGE','IOM','EFSA','I.E.','RAE','RE','NE','FÄ','K1','µg','E%','Holo-TC','GLP-1','K₂','VITK1','DIAAS','KDIGO','ESPEN','BfR','CSV']){
    assert.deepEqual(termsIn('('+word+') '+word),[word])
    assert.ok(wordList([word]).includes(words[word]))
   }
   assert.deepEqual(termsIn('PROTEIN RAE RE'),['RAE','RE'])
   assert.deepEqual(termsIn('DGE/ÖGE'),['DGE','ÖGE'])
   assert.match(words.RAE,/Retinolaktivitätsäquivalent/);assert.match(words.RE,/Retinoläquivalent/)
 })
 check('T-PRUEFUNG',()=>{
   for(const variant of [{kidney:true,sarc:true},{stage:2},{stage:1},{absorb:true},{diabetes:true},{skipModel:true}]){
    p={...defaults(),age:72,kg:100,...variant}
    const raw=JSON.stringify(fileSnapshot())
    restoreFile(parseFile(raw))
    assert.deepEqual(refs(4),[])
    for(expert of [false,true])for(allSources of [false,true]){
     hiddenSources=new Set(['E','S'])
     sim={from:0,to:foodId('F110100'),g:150}
     assert.deepEqual(comparisonExtras(4,refs(4)),[])
     if(clash()){
      assert.match(analysis(),/Protein individuell planen/)
      for(const field of [rowFor(4)[2],rowFor(4)[6]])assert.match(field,/KDIGO.*ESPEN/)
     }
    }
   }
   assert.match(evidenceGrade({t:'adjusted'}),/Modell/)
   assert.match(reviewStatus({k:'unbekannt'}),/noch nicht bewertet/)
   assert.match(reviewStatus({phase:true,k:'protein'}),/noch nicht bewertet/)
   assert.match(reviewStatus({t:'adjusted'}),/Modellannahmen/)
   assert.match(reviewStatus({k:'protein'}),/keinen eigenen Empfehlungsgrad/)
   p=defaults();sim=null
   assert.match(sourceBlock(4,refs(4)[0],null,true),/Originalgrad.*Prüfstand im Atlas/)
   assert.match(evidenceGrade({k:'b2Iom'}),/keinen eigenen Empfehlungsgrad/)
   assert.match(evidenceGrade({k:'unbekannt'}),/noch nicht bewertet/)
   assert.match(evidenceGrade({k:'senior'}),/Grad B/)
   assert.match(evidenceGrade({k:'whosalt'}),/starke Empfehlung/)
   assert.match(evidence({k:'whosalt',basis:{}},28),/Blutdruck als hochwertig.*NBK133292/s)
   assert.match(evidenceGrade({k:'atlas_neu'}),/noch nicht bewertet/)
   assert.match(evidenceGrade({k:'phase_neu',phase:true}),/noch nicht bewertet/)
   for(const k of ['efEnergy','efZn','efSalt','ca','vitc','efMg','iomFe','efNa','efVitD','atlas_58_D','phase_Diron','phase_E74']){
    assert.match(evidenceGrade({k,phase:k.startsWith('phase_')}),/keinen eigenen Empfehlungsgrad/,k)
   }
   for(const k of ['efUL','phase_Ecaffeine'])assert.match(evidenceGrade({k,phase:k.startsWith('phase_')}),/Sicherheitsbewertung.*kein Zufuhrziel/)
   assert.match(evidenceGrade({k:'ada'}),/Evidenzgrad B/)
 })
 check('T-SIM',()=>{
   const hash=()=>JSON.stringify(dayList())
   const same=()=>{
    const preview=sum(altered(),1)
    assert.ok(commitPlan())
    assert.equal(steps().length,0)
    const result=sum()
    for(const i of mainIds){
     close(result.t[i],preview.t[i])
     assert.deepEqual(result.gaps[i],preview.gaps[i])
    }
   }
   const original=hash(),nut=foodId('H130100')
   assert.match(side(),/id="proposals".*id="simSearch".*id="original" class="fold" open.*Angegebene Nahrungsmittel/s)
   const previewButton=originalList().match(/<button [^>]+data-preview-remove="38147".*?<\/button>/)[0]
   assert.ok(previewButton.includes(icon('trash'))&&previewButton.includes('Apfel aus der Vorschau entfernen'))
   assert.doesNotMatch(previewButton,/disabled|data-remove=|>−</)
   assert.match(foodTable(),/data-remove="\d+" aria-label="Apfel aus der Erfassung entfernen, Zeile \d+"[^>]*><svg/)
   assert.ok(foodTable().includes(icon('trash')))
   stack=[{from:0,to:nut,g:30},{from:38136,to:38969,g:250}]
   sim={from:38147,to:38147,g:0}
   assert.equal(hash(),original)
   assert.match(side(),/Vorläufig · 3 Änderungen/)
   assert.match(originalList(),/data-preview-remove="38147"[^>]+ disabled>/)
   assert.match(charts(),/moveTag.*[↑↓]/)
   assert.equal(csvRows()[0].length,7)
   same()
   assert.ok(!entries().some(([k])=>k===38147||k===38136))
   assert.equal(entries().filter(row=>row[4]).length,2)
   assert.match(foodTable(),/manuell hinzugefügt/)
   assert.equal(csvRows()[0].length,4)
   menus={};week=true
   const plan0=hash()
   stack=[{from:37919,to:38917,g:150/7},{from:0,to:41008,g:20}]
   sim={from:38147,to:38147,g:80}
   assert.ok(draftPlan())
   assert.equal(plan0,hash())
   same()
   for(const [j,d] of dayList().entries()){
    assert.equal(d.at(-1)[1],20)
    assert.equal(d.find(([k])=>k===38147)[1],80)
    if(j%2)assert.deepEqual(d.find(([k])=>k===38917),[38917,50,1,null,true])
    else assert.ok(!d.some(([k])=>k===38917))
   }
   example=false;week=false
   current()[0]=[[38136,250,0],[38147,120,1]]
   const row=current()[0][0]
   assert.ok(b12Set(row,b12Entry('portion','0.6','250')))
   const product=row[0]
   sim={from:product,to:product,g:125}
   same()
   assert.ok(b12Origin(product))
   sim={from:product,to:38969,g:150}
   same()
   assert.ok(!b12Origin(product))
   current()[0]=[[38147,160,1]]
   for(const a of [{from:38147,to:38147,g:0},{from:0,to:90001,g:101},{from:0,to:38147,g:NaN}]){
    sim=a;assert.equal(commitPlan(),false)
    assert.deepEqual(entries(),[[38147,160,1]])
   }
   assert.equal(sum([[nut,0],[90001,1]],1).gaps[28].size,0)
   sim=null
 })
 check('T-SKALA',()=>{
   const s=sum(),html=i=>nutrient(i,s,s)
   for(const i of mainIds){
    assert.match(html(i),/class="scale"/)
    assert.doesNotMatch(html(i),/Kein Marker|NaN|Infinity|undefined/)
   }
   assert.match(html(31),/körpereigene Produktion variabel/)
   assert.match(html(4),/≈ 81 g.*56 g.*84 g.*aaHead/s)
   assert.doesNotMatch(html(4),/≈ 58 g/)
   assert.equal((html(4).match(/class="piece"/g)||[]).length,9)
   assert.match(html(3),/Woher kommt die Energie.*4 kcal je Gramm.*9 kcal je Gramm.*2 kcal je Gramm/s)
   assert.match(html(5),/Stärke.*Teilsumme.*Zucker/s)
   expert=true
   assert.match(html(4),/≈ 81 g.*≈ 58 g.*Protein im Nährstoffatlas.*Foodie · Zwei Lebensmittel/s)
   expert=false
   assert.match(html(6),/100 E%.*≈ 77\s+g/s)
   assert.match(html(36),/Eisenreferenz/)
   assert.match(html(39),/Phytatstufe/)
   assert.deepEqual(fullLimits,{31:100,10:2500,37:600,39:25,49:12,54:255,57:600,36:40,56:8})
   assert.match(html(10),/data-limit="10"/)
   assert.match(html(54),/255 µg.*Anteil offen/)
   for(const i of [36,56])assert.match(html(i),/keine Obergrenze/)
   for(const i of [11,29,41,42,43,47])assert.doesNotMatch(html(i),/data-limit=/)
   assert.doesNotMatch(faq(),/Wie viele Fragen lassen sich beantworten/)
   assert.match(sources(null,'evidenz'),/Wie viele Fragen lassen sich beantworten/)
   for(const [route] of [...sourcePaths,...sourceFolders])assert.ok(sources().includes('href="#'+route+'"'))
   assert.doesNotMatch(sources(),/id="sourceEvidence"|class="sourceList"|class="evTable"/)
   const references=sourceLibrary()
   assert.equal(new Set(references.map(r=>r.url)).size,references.length)
   for(const {url} of Object.values(knowledgeSources))assert.ok(references.some(r=>r.url===url))
   for(const [route] of lessonLinks())assert.ok(sources(null,'beispiele').includes('href="#'+route+'"'))
   for(const i of mainIds){
    const row=nutrient(i,sum(),sum())
    assert.ok(row.includes('aria-controls="nutBody'+i+'"')&&row.includes('id="nutBody'+i+'"'))
    assert.ok(row.includes('aria-describedby="intake'+i+'"')&&row.includes('id="intake'+i+'"'))
   }
   assert.ok(knowledgeSupplementPage().includes('href="#praeparate-mengen"'))
   assert.match(openFaqPart('praeparate-mengen'),/data-supplement="b6".*data-supplement="magnesium"/s)
   assert.doesNotMatch(knowledgeSupplementPage(),/class="btn"/)
   manual=true;manualDraft={10:'2500',54:'200'}
   assert.match(nutrient(10,sum(),sum()),/≈ 100 %/)
   assert.match(nutrient(54,sum(),sum()),/≈ 78 %/)
   p.kidney=true
   assert.doesNotMatch(charts(),/data-limit=|data-opinion=|data-extra=/)
 })
 console.log('Lehrfälle und Datenweg geprüft · '+[...tested].join(', '))
}

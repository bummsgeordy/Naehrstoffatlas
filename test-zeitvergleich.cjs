// Optional nach python3 build.py --test --quellen. Nur ein lokaler Server und erfundene Beispiele.
// NODE_PATH muss playwright und axe-core enthalten. Chromium optional über CHROMIUM_PATH.
'use strict'
const fs=require('node:fs')
const path=require('node:path')
const http=require('node:http')
const assert=require('node:assert/strict')
const pw=require('playwright')
const root=path.join(__dirname,'dist'),issues=[],requests=[],errors=[]
const chunks=fs.readdirSync(root).filter(name=>/^bls-[0-9a-f]{20}\.js$/.test(name))
assert.ok(chunks.length>0,'Die öffentliche Fassung benötigt BLS-Teildateien')
const files=[...chunks,'index.html','manifest.webmanifest','sw.js',...['192','512','apple','maskable'].map(i=>'icons/'+i+'.png')]
const host=http.createServer((req,res)=>{
 const file=req.url==='/'?'index.html':req.url.slice(1)
 requests.push([req.method,file])
 if(!files.includes(file)||req.method!=='GET'){res.writeHead(404);res.end();return}
 const mime=file.endsWith('.html')?'text/html':file.endsWith('.js')?'text/javascript':file.endsWith('.png')?'image/png':'application/manifest+json'
 res.writeHead(200,{'Content-Type':mime,'Cache-Control':'no-cache'})
 fs.createReadStream(path.join(root,file)).pipe(res)
})
let start
async function startServer(){
 const port=await new Promise((ok,fail)=>{
  host.once('error',fail).listen(0,'127.0.0.1',()=>{host.off('error',fail);ok(host.address().port)})
 })
 start='http://127.0.0.1:'+port+'/'
}
async function stopServer(){
 if(!host.listening)return
 await new Promise(ok=>{host.close(ok);host.closeAllConnections()})
}
const opt=engine=>engine==='chromium'?{executablePath:process.env.CHROMIUM_PATH||undefined}:{}
async function test(engine,offline){
 const browser=await pw[engine].launch(opt(engine))
 const context=await browser.newContext({serviceWorkers:offline?'allow':'block',acceptDownloads:true})
 let page,scans=0
 const external=[]
 const install='naehrstoffatlas-install-hint'
 await context.addInitScript(key=>localStorage.setItem(key,'1'),install)
 context.on('request',req=>{
  if(!req.url().startsWith(start)&&!req.url().startsWith('blob:')&&!req.url().startsWith('data:'))external.push(req.url().split(/[?#]/)[0])
 })
 const el=sel=>page.locator(sel).first()
 const click=sel=>el(sel).click()
 const option=(k,v)=>`[data-time="${k}"][data-option="${v}"]`
 const choose=(k,v)=>click(option(k,v))
 const text=sel=>el(sel).innerText()
 const active=sel=>el(sel).evaluate(e=>e===document.activeElement)
 const settle=()=>page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r()))))
 const go=async route=>{
  await page.goto(start+'#'+route,{waitUntil:'domcontentloaded'})
  await settle()
  assert.equal(page.url(),start+'#'+route)
  assert.ok(await el('main h1').count(),route)
 }
 const audit=async (name,scan=false)=>{
  const problems=await page.evaluate(()=>{
   const ids=[...document.querySelectorAll('[id]')].map(e=>e.id)
   const visible=document.querySelector('main').innerText
   return [document.body.scrollWidth>innerWidth+1?'Überbreite '+(document.body.scrollWidth-innerWidth):'',ids.filter((id,i)=>ids.indexOf(id)!==i).join(','),visible.match(/NaN|undefined|Infinity|\[object Object\]/)?.[0]].filter(Boolean)
  })
  if(problems.length)issues.push([name,problems])
  if(!scan)return
  const violations=await page.evaluate(async()=>{
    const result=await axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa','best-practice']},resultTypes:['violations']})
    return result.violations.map(v=>[v.id,v.nodes.slice(0,2).map(n=>n.target.join(' ')+': '+n.failureSummary)])
  })
  scans++
  if(violations.length)issues.push([name,violations])
 }
 const init=async()=>{
  page=await context.newPage()
  if(!offline)await page.addInitScript({path:require.resolve('axe-core/axe.min.js')})
  page.on('pageerror',err=>errors.push(err.message))
  page.setDefaultTimeout(7500)
  await page.setViewportSize({width:390,height:844})
 }
 const download=async()=>{
  await click('[data-file="save"]')
  const [file]=await Promise.all([page.waitForEvent('download'),click('#fileDownload')])
  const data=JSON.parse(fs.readFileSync(await file.path(),'utf8'))
  await file.delete()
  return data
 }
 const open=async (data,apply=true)=>{
  await click('[data-file="open"]')
  await el('#filePicker').setInputFiles({name:'Beispiel.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(data))})
  if(apply){await click('#fileApply');assert.match(await text('#fileResult'),/geöffnet/)}
  else{await page.waitForFunction(()=>document.querySelector('#fileStatus')?.innerText.includes('erhalten'));await page.keyboard.press('Escape')}
 }
 const practice=()=>require('./test-praxis.cjs')({page,offline,engine,el,go,download,open,audit,click,text,active,settle})
 const podcastQuestions=async()=>{
  for(const [term,route,id,episode] of [['BCAA','faq-bcaa','faqBcaa','1000807442174'],['Samenöle','faq-samenoele','faqOils','1000806645628']]){
   await go('quellen')
   await el('#sourceFind').fill(term)
   assert.ok(await el('#sourceFindHits a[href="#'+route+'"]').isVisible())
   await go('fragen')
   const find=el('#faqFind')
   await find.fill(term)
   assert.equal(await el('#faqFindHits a').getAttribute('href'),'#'+route)
   await find.press('Enter')
   await page.waitForURL(start+'#'+route)
   await settle()
   const block='#'+id
   assert.ok(await active(block+'>h1'),route)
   assert.ok((await text(block)).includes('Hörtipp auf Englisch'))
   const podcast=el(block+' a[href^="https://podcasts.apple.com/"]')
   assert.equal(new URL(await podcast.getAttribute('href')).searchParams.get('i'),episode)
   assert.match(await podcast.getAttribute('rel'),/noreferrer/)
   assert.ok(!await page.locator(block+' details[open]').count())
   for(const toggle of await page.locator(block+'>details>summary').all()){
    await toggle.focus()
    await page.keyboard.press('Enter')
   }
   await audit('Hörtipp '+route,!offline)
   if(term==='BCAA'){
    assert.match(await text('#bcaaPortion table'),/Linsen, gekocht\s+1,2\s+0,7\s+0,8\s+Naturjoghurt\s+0,6\s+0,3\s+0,4/)
    assert.match(await text(block),/Framingham.*vier Wochen.*vier Stunden/s)
    await go('protein-aminosaeuren')
    await click('#proteinBausteine [data-amino="8"]')
    assert.match(await text('#aminoRead'),/Valin.*BCAA/s)
    await click('#proteinBausteine [data-amino="4"]')
    assert.equal(await page.locator('#aminoRead a[href="#faq-bcaa"]').count(),0)
    await click('#proteinBausteine [data-amino="1"]')
    await click('#aminoRead a[href="#faq-bcaa"]')
    await settle()
    assert.ok(await active(block+'>h1'))
    await page.goBack()
    await settle()
    assert.match(await text('#aminoRead'),/Isoleucin.*BCAA/s)
   }else{
    assert.match(await text('#oelKerne table'),/Kerne\s+4,8\s+2,6\s+0,6\s+Öl\s+10\s+0\s+0/)
    await click('#faqOils a[href="#fettsaeuren"]')
    await click('[name="fatSwap"][value="3"] + span')
    assert.match(await text('#fatOutput'),/Sonnenblumenöl.*9,3.g weniger.*Q320000/s)
    await click('a.faqReturn[href="#faq-samenoele"]')
    await settle()
    assert.ok(await active(block+'>h1'))
    await page.goBack()
    await settle()
    assert.match(await text('#fatOutput'),/Sonnenblumenöl.*Q320000/s)
   }
  }
  await go('belege')
  for(const term of ['BCAA','Samenöle']){
   await el('#directoryQuery').fill(term)
   const visible=await text('.sourceList')
   assert.match(visible,term==='BCAA'?/Møller 2025/:/Steen 2026/)
   assert.doesNotMatch(visible,/Hörtipp|Dirt to Dinner|Bikman/)
  }
 }
 const review=async()=>{
  await podcastQuestions()
  await go('ddg')
  const search=el('#ddgSearch')
  assert.equal(await page.locator('#ddgTopics .ddg-topic:visible').count(),35)
  assert.ok(!await el('#ddgSpecialist[open]').count())
  await search.fill('100 %')
  assert.match(await text('#ddgResults'),/Begleittext/)
  assert.ok(await el('#ddgSpecialist[open]').isVisible())
  assert.match(await text('#ddgUpdate'),/Tageszufuhr/)
  await search.fill('Suchtfragen')
  assert.ok(await el('#ddgAlcohol[open]').isVisible())
  assert.match(await text('#ddgAlcohol'),/keine Schwelle mehr/)
  await search.fill('KeinBeispiel')
  assert.match(await text('#ddgResults'),/Kein Treffer/)
  await click('[data-ddg-clear]')
  assert.ok(await active('#ddgSearch'))
  assert.ok(await el('#ddgAlcohol').isVisible())
  assert.equal(await page.locator('#ddgTopics .ddg-topic:visible').count(),35)
  await search.fill('Metformin')
  assert.equal(await page.locator('#ddgTopics .ddg-topic:visible').count(),1)
  await go('evidenz-5-offen')
  assert.equal(await page.locator('.evTable tbody tr').count(),11)
  const b12='.evTable [data-topic="b12"]'
  assert.doesNotMatch(await text(b12),/Darmkrebs/)
  await el(b12+' summary').focus()
  await page.keyboard.press('Enter')
  assert.match(await text(b12),/Darmkrebs/)
  assert.equal(await page.locator('.evTable .kCaution:visible').count(),2)
  await audit('Risiken · B12 und Sondergruppen',!offline)
  await el('#evidenceSearch').fill('Kalium')
  assert.equal(await text('#evidenceFound'),'1 Eintrag')
  assert.match(await text('.evTable [data-topic="potassium"]'),/Nierenproblemen/)
  await go('evidenz-5-alle')
  assert.equal(await el('#evidenceSearch').inputValue(),'Kalium')
  await click('[data-evidence-clear]')
  assert.ok(await active('#evidenceSearch'))
  assert.equal(await text('#evidenceFound'),'45 Einträge')
  await el('#evidenceSearch').fill('Kalium')
  await go('evidenz-2-offen')
  assert.equal(await el('#evidenceSearch').inputValue(),'')
  assert.equal(await text('#evidenceFound'),'1 Eintrag')
  assert.match(await text('.evTable'),/Chrom.*30 bis 100/s)
  await go('evidenz-5-bewertet')
  assert.equal(await page.locator('.evTable tbody tr').count(),32)
  assert.match(await text('.evTable [data-topic="sugar"]'),/Karies/)
  assert.match(await text('.evTable [data-topic="chromium"]'),/Tierversuchen/)
  await go('vergleich-sodium')
  assert.match(await text('#compareRead .benchR b'),/1[.]?500/)
  await go('vergleich-sodiumPrevent')
  assert.match(await text('#compareRead .benchR b'),/2[.]?300/)
  await go('vergleich-manganese')
  await click('#compareSex input[value="0"]+span')
  assert.match(await text('#compareRead .benchF b'),/2,5/)
  await click('#compareSex input[value="1"]+span')
  assert.match(await text('#compareRead .benchF b'),/2,8/)
  await click('#compareSex input[value="0"]+span')
  if(offline)return
  for(const [width,zoom] of [[320,false],[1280,true]]){
   await page.setViewportSize({width,height:800})
   for(const route of ['faq-bcaa','faq-samenoele','fettsaeuren','ddg','evidenz-2-offen','evidenz-5-bewertet','wissen-vitk','vergleich-manganese','vergleich-proteinPct']){
    await go(route)
    await page.evaluate(large=>{
     document.documentElement.style.fontSize=large?'200%':''
     document.querySelectorAll('#ddgUpdate details,#ddgTopics details,.evTable details,.kCites').forEach(el=>{el.open=true})
    },zoom)
    await audit(width+' · '+route,true)
    await page.evaluate(()=>document.documentElement.style.fontSize='')
   }
  }
  await page.setViewportSize({width:390,height:844})
 }
 try{
  await init()
  await go('zeitvergleich')
  if(offline){
   await page.waitForFunction(()=>navigator.serviceWorker.controller!==null)
   const cached=await page.evaluate(async()=>{
    const names=await caches.keys(),cache=await caches.open(names[0])
    return (await cache.keys()).map(x=>new URL(x.url).pathname).sort()
   })
   assert.deepEqual(cached,files.filter(k=>k!=='sw.js').map(k=>k==='index.html'?'/':'/'+k).sort())
   // In WebKit sperrt setOffline auch Anfragen an den Service Worker.
   // Daher beide Durchläufe ohne HTTP-Server, Chromium zusätzlich im Offline-Modus.
   if(engine==='chromium')await context.setOffline(true)
   await stopServer()
   assert.equal(host.listening,false)
   await page.close()
   await init()
   const response=await page.goto(start+'#zeit-iodine')
   if(engine==='chromium')assert.equal(response.fromServiceWorker(),true)
   assert.ok(await page.evaluate(()=>!!navigator.serviceWorker.controller))
   await choose('rule',0)
   await choose('basis',0)
   assert.match(await text('.timePanel'),/182/)
   await go('zeitdaten')
   await el('#timeFoodQuery').fill('H210100')
   assert.match(await text('.timeFoodList'),/254/)
   await go('erfassen')
   const saved=await download()
   await open(saved)
   await go('analyse')
   assert.match(await text('#nut3'),/2.075/)
   await page.reload()
   assert.match(await text('#nut3'),/2.075/)
   await review()
   await go('materia')
   assert.equal(await page.locator('#materiaProfile .materiaParts dt').count(),3)
   assert.match(await text('.materiaTomato'),/150 g rohen Tomaten.*339 g CO₂-Äquivalente/s)
   assert.match(await text('.materiaTomato'),/113 g für dieselbe Portion/)
   assert.ok(await el('.materiaTomato a[href="https://foodie.engert.me/umwelt.html#chain"]').isVisible())
   await audit('Materia · Umweltbeispiel ohne Netz')
   await practice()
   console.log(engine+' · Materia, Podcastfragen, DDG, Evidenz, Vergleich, Start in neuem Tab, Wechsel der Stände, lokale Dateien, Analyse und Neuladen ohne Netz geprüft')
   return
  }
  if(process.env.ATLAS_PRAXIS)return await practice()
  const list=await page.locator('[data-time-id]').evaluateAll(nodes=>nodes.map(e=>e.dataset.timeId))
  assert.equal(list.length,45)
  await audit('Übersicht',true)
  await el('#timeQuery').fill('Folat')
  assert.ok(await el('[data-time-id="folate"]').isVisible())
  assert.ok(!await el('[data-time-id="protein"]').isVisible())
  await click('[data-time="reset"]')
  assert.ok(await active('#timeQuery'))
  await choose('sex',1)
  await choose('filter','change')
  assert.ok(!await el('[data-time-id="b2"]').isVisible())
  await el(option('sex',0)).focus()
  await page.keyboard.press('Enter')
  assert.ok(await active(option('sex',0)))
  assert.ok(await el('[data-time-id="b2"]').isVisible())
  await click('[data-time="reset"]')
  assert.equal(await page.locator('[data-time-id]:visible').count(),45)
  await click('[data-time-id="iodine"] a')
  assert.match(page.url(),/#zeit-iodine$/)
  const quantity=()=>text('.timePanel .timeFlex div:first-child strong')
  assert.match(await quantity(),/196/)
  await choose('rule',0)
  assert.match(await quantity(),/196/)
  assert.match(await text('.timeSelected'),/98/)
  await el(option('basis',0)).focus()
  await page.keyboard.press('Space')
  assert.ok(await active(option('basis',0)))
  assert.match(await text('.timeSelected'),/91/)
  assert.match(await quantity(),/182/)
  await click('#timeBreakdown summary')
  await choose('rule',1)
  assert.match(await text('.timeSelected'),/122/)
  assert.match(await quantity(),/182/)
  assert.ok(await el('#timeBreakdown[open]').isVisible())
  await choose('basis',1)
  assert.match(await text('.timeSelected'),/131/)
  assert.match(await quantity(),/196/)
  await click('#timeTech summary')
  await audit('Vier Kombinationen und Details',true)
  for(const width of [320,375,429]){
   await page.setViewportSize({width,height:844})
   await audit('Prüfsummen · '+width)
   assert.ok(await el('#timeTech dl').evaluate(l=>[...l.querySelectorAll('code')].every(e=>/^[a-f0-9]{64}$/.test(e.textContent)&&e.scrollWidth<=e.parentElement.clientWidth+1)))
  }
  await page.setViewportSize({width:390,height:844})
  await choose('record',1)
  assert.ok(await active(option('record',1)))
  assert.match(await text('main'),/Dein Protokoll/)
  await audit('Eigene Portionen',true)
  await click('.reportSource')
  await el('#sourceNote').fill('Nur ein Test 7,5834')
  assert.match(await text('#sourcePreview'),/Nur ein Test 7,5834/)
  assert.doesNotMatch(await text('#sourcePreview'),/70 kg|Ernährungsprotokoll|40 Jahre|weiblich|körperlich/i)
  await audit('Meldung',true)
  await click('[data-report-action="cancel"]')
  assert.ok(await active('.reportSource'))
  assert.equal(await el('#sourceNote').count(),0)
  await go('zeit-protein')
  await choose('age',70)
  assert.match(await text('.timePair'),/70\sg/)
  await choose('rule',0)
  await choose('age',40)
  assert.match(await text('.timePair'),/56\sg/)
  await go('zeitdaten')
  await choose('foodGroup','energy')
  assert.match(await text('#timeFoodCount'),/411/)
  await click('[data-time="next"]')
  assert.ok(await page.locator('li h3').nth(12).evaluate(e=>e===document.activeElement))
  await click('[data-time="clearFood"]')
  assert.ok(await active('#timeFoodQuery'))
  await el('#timeFoodQuery').fill('Sardelle')
  assert.match(await text('.timeFoodList'),/Offen/)
  await audit('Ungeklärte Fettmenge',true)
  await click('[data-time="clearFood"]')
  await choose('mode',1)
  assert.match(await text('.timeFoodList'),/Dinkel/)
  assert.match(await text('#timeDaySummary'),/2.076.*2.075/s)
  const dayTable=await text('#timeDaySummary')
  await el('#timeFoodQuery').fill('H210100')
  assert.equal(await text('#timeDaySummary'),dayTable)
  await el('#timeFoodQuery').fill('')
  await audit('Tageswerte',true)
  await choose('mode',0)
  await choose('foodGroup','direct')
  await audit('Korrekturen',true)
  await el('#timeFoodQuery').fill('H210100')
  await click('.timeFoodList a')
  await el('.timePair').waitFor()
  await page.goBack()
  await el('#timeFoodQuery').waitFor()
  assert.equal(await el('#timeFoodQuery').inputValue(),'H210100')
  assert.equal(await el(option('foodGroup','direct')).getAttribute('aria-pressed'),'true')
  await go('zeit-iodine')
  await choose('basis',0)
  await choose('rule',0)
  await click('#timeBreakdown summary')
  await click('.timeResult a[href="#zeitdaten"]')
  await el('#timeFoodQuery').waitFor()
  await page.goBack()
  await el('.timeSelected').waitFor()
  assert.match(await text('.timeSelected'),/91/)
  assert.ok(await el('#timeBreakdown[open]').isVisible())
  await go('faq-ziele')
  await click('[data-minimum="2"]')
  assert.match(await text('.minExample'),/beides offen/)
  await audit('Zwei Mindestmengen',true)
  await go('erfassen')
  const original=await download()
  assert.ok(original.basis)
  const altered=structuredClone(original)
  altered.basis.data='f'.repeat(64)
  await open(altered,false)
  await open(original)
  for(const [atlas,{materia,references,basis}] of Object.entries(require('./zeitarchiv.json').hashed)){
   // Die beiden Umweltstände 0.39.x verwenden dieselbe Lebensmittel- und Referenzbasis.
   const same=original.materia===materia&&original.references===references&&Object.keys(basis).every(k=>original.basis[k]===basis[k])
   await open({...original,atlas},same)
   await open({...original,atlas,materia,references,basis:{...basis,catalog:'0'.repeat(64)}},false)
   await open({...original,atlas,materia,references,basis})
   assert.deepEqual(await download(),original)
  }
  assert.equal(page.url(),start+'#erfassen')
  assert.deepEqual(await download(),original)
  const old=structuredClone(original)
  old.references='2026-12-23.1'
  old.atlas='0.34.0';old.materia='0.8.0-local';delete old.basis
  await open(old)
  await go('zeit-b12')
  await choose('record',1)
  assert.match(await text('#timeContent'),/Atlas 0.34.0/)
  await go('erfassen')
  assert.deepEqual(await download(),original)
  await go('analyse')
  await click('#nut41 .nm')
  assert.match(await text('#nut41'),/Retinol/)
  await click('#nut29 .nm')
  assert.match(await text('#nut29'),/Zugesetzte Folsäure/)
  await audit('Formen',true)
  await review()
  for(const width of [320,1280]){
   await page.setViewportSize({width,height:width===320?740:870})
   for(const id of ['zeitvergleich','zeitdaten',...list.map(id=>'zeit-'+id)]){
    await go(id)
    await page.evaluate(()=>document.querySelectorAll('#timeContent details').forEach(el=>{el.open=true}))
    await audit(width+' · '+id,engine==='chromium'||['zeitvergleich','zeitdaten','zeit-iodine','zeit-vitd','zeit-vita','zeit-b12','zeit-biotin','zeit-choline'].includes(id))
   }
  }
  for(const route of ['zeitvergleich','zeit-iodine','zeitdaten','zeit-salt']){
   await go(route)
   await page.evaluate(()=>{document.documentElement.style.fontSize='200%';document.querySelectorAll('#timeContent details').forEach(el=>{el.open=true})})
   await audit('200 Prozent Schrift · '+route)
   await page.evaluate(()=>document.documentElement.style.fontSize='')
  }
  await practice()
  const stored=await page.evaluate(()=>[Object.keys(localStorage),Object.keys(sessionStorage)])
  assert.deepEqual(stored,[[install],[]])
  console.log(engine+' · 45 Themen, Wechsel der Fassungen, Dateien, Tastatur, 320 bis 1280 px, große Schrift · '+scans+' Prüfungen mit axe-core')
 }finally{
  await browser.close()
  assert.deepEqual(external,[])
  assert.deepEqual(errors,[])
  if(issues.length){console.error(JSON.stringify(issues.slice(0,6),null,1));assert.equal(issues.length,0)}
 }
}
;(async()=>{
 try{
  const args=process.argv.slice(2)
  for(const engine of args.length?args:['chromium','webkit','offline','webkit-offline']){
   if(!host.listening)await startServer()
   await test(engine==='offline'?'chromium':engine.replace(/-offline$/,''),engine==='offline'||engine.endsWith('-offline'))
  }
  assert.deepEqual(requests.filter(([method,file])=>method!=='GET'||!files.includes(file)&&file!=='favicon.ico'),[])
 }finally{await stopServer()}
})().catch(err=>{console.error(err);process.exitCode=1})

// Optional nach python3 build.py --test --quellen. Nur ein lokaler Server und erfundene Beispiele.
// NODE_PATH muss playwright und axe-core enthalten. Chromium optional über CHROMIUM_PATH.
'use strict'
const fs=require('node:fs')
const path=require('node:path')
const http=require('node:http')
const assert=require('node:assert/strict')
const pw=require('playwright')
const root=path.join(__dirname,'dist'),issues=[],requests=[],errors=[]
const files=['index.html','manifest.webmanifest','sw.js',...['192','512','apple','maskable'].map(i=>'icons/'+i+'.png')]
const host=http.createServer((req,res)=>{
 const file=req.url==='/'?'index.html':req.url.slice(1)
 requests.push([req.method,file])
 if(!files.includes(file)||req.method!=='GET'){res.writeHead(404);res.end();return}
 const mime=file.endsWith('.html')?'text/html':file.endsWith('.js')?'text/javascript':file.endsWith('.png')?'image/png':'application/manifest+json'
 res.writeHead(200,{'Content-Type':mime,'Cache-Control':'no-cache'})
 fs.createReadStream(path.join(root,file)).pipe(res)
})
let start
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
   await context.setOffline(true)
   await page.close()
   await init()
   const response=await page.goto(start+'#zeit-iodine')
   assert.equal(response.fromServiceWorker(),true)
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
   console.log(engine+' · Start in neuem Tab, Wechsel der Stände, lokale Dateien, Analyse und Neuladen ohne Netz geprüft')
   return
  }
  await page.addScriptTag({path:require.resolve('axe-core/axe.min.js')})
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
  const old=structuredClone(original)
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
 await new Promise((ok,fail)=>host.once('error',fail).listen(0,'127.0.0.1',ok))
 start='http://127.0.0.1:'+host.address().port+'/'
 try{
  const args=process.argv.slice(2)
  for(const engine of args.length?args:['chromium','webkit','offline'])
   await test(engine==='offline'?'chromium':engine,engine==='offline')
  assert.deepEqual(requests.filter(([method,file])=>method!=='GET'||!files.includes(file)&&file!=='favicon.ico'),[])
 }finally{host.close();host.closeAllConnections()}
})().catch(err=>{console.error(err);process.exitCode=1})

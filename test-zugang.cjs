// Optionaler Browser-Test nach dem lokalen Build. Keine Anfragen an externe Seiten.
const {chromium}=require('playwright')
const assert=require('node:assert/strict')
const source=require('node:fs').readFileSync('index.html','utf8')
;(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined})
 try{
 for(const width of [390,1280]){
   const page=await b.newPage({serviceWorkers:'block'})
   const errors=[]
   page.setDefaultTimeout(4000)
   page.on('pageerror',err=>{errors.push(err.message);console.error(err.message)})
   await page.route('**/*',r=>r.request().url().startsWith('http://localhost:8492/')&&r.request().resourceType()==='document'?r.fulfill({contentType:'text/html',body:source}):r.abort())
   await page.addInitScript(()=>localStorage.setItem('naehrstoffatlas-install-hint',1))
   const q=s=>page.locator(s).first(),click=async s=>q(s).click()
   const url='http://localhost:8492/'
   await page.setViewportSize({width,height:width===390?844:850})
   const go=async path=>{
     await page.goto(url+'#'+path)
     await page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r()))))
   }
   await go('start')
   await page.addScriptTag({path:require.resolve('axe-core/axe.min.js')})
   const issues={}
   let scans=0
   const scan=async k=>{
    const check=await page.evaluate(async()=>{
    const results=await axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa','best-practice']},resultTypes:['violations']})
    return Object.fromEntries(results.violations.map(v=>[v.id,v.nodes.map(n=>[n.target.join(' '),n.failureSummary,n.html.slice(0,125)])]))
   })
    scans++
    if(Object.keys(check).length)issues[k]=check
   }
   await go('beispiele')
   const lessons=await page.locator('.sourceList a').evaluateAll(nodes=>nodes.map(a=>a.hash.slice(1)))
   assert.ok(lessons.length>=37)
   const extra=width===390?[]:[...lessons,'vergleich-protein','faq-protein','faq-essen','faq-analyse','belege-iron','risiken-iron','evidenz-alle-alle','themen','deutschland']
   for(const route of new Set([...extra,'start','erfassen','analyse','naehrwerte','fragen','wissen','wissen-b6','frage-stellen','quellen','evidenz','evidenz-1-offen','vergleich','thema-iron','sitemap','app','info','protein','omega-3','vitamin-c','ddg','kalium-liste','faq-situationen','wissen-praeparate','faq-suessstoffe','faq-fleischersatz','faq-kreatin','vitamin-d','magnesium','herleitung','beispiele','materia','technik','belege','leitlinien'])){
    await go(route)
    await scan(route)
    if(route==='erfassen'){await click('[data-add="0"]');await scan('food');await page.keyboard.press('Escape')}
    if(route==='analyse'){
     await click('#nut4 .nm');await scan('expanded')
     await click('[data-bar="4"]');await scan('bar');await page.keyboard.press('Escape')
     await click('[data-reading]');await scan('expert')
     if(width>390){await click('#allRows');await scan('alle');await click('#allRows')}
     await click('#paneButton');await scan('preview')
    }
   }
   await click('#openFinder');await q('#atlasFind').fill('Eisen');await scan('search')
   assert.deepEqual(errors,[])
   console.log(width+' px · '+scans+' Prüfungen · axe-core '+await page.evaluate(()=>axe.version))
   assert.deepEqual(issues,{})
   await page.close()
 }
 }finally{await b.close()}
})().catch(err=>{console.error(err);process.exitCode=1})

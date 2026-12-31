// Zusätzlicher Test nach dem Build. Der Browser erhält nur die lokale Atlasdatei.
// Ein Durchlauf startet am Fragenverzeichnis und folgt den tatsächlich sichtbaren Links.
const {chromium,webkit}=require('playwright')
const assert=require('node:assert/strict')
const source=require('node:fs').readFileSync('index.html','utf8')
const url='http://localhost:8495/'
const faqPath=/^(?:fragen|haeufige-fragen|frage-stellen|faq-.+|suessstoffe-.+|fleischersatz-.+|praeparate?-.+|wissen(?:-.+)?|(?:risiken|belege)-.+|protein(?:-(?:aminosaeuren|inkretine|sport|operation))?|qualitaet)$/
const sizes=[[320,740],[390,844],[1280,920]]
const faults=[]
async function test(engine,driver){
 const browser=await driver.launch({executablePath:engine==='Chromium'?process.env.CHROMIUM_PATH||undefined:undefined})
 try{
  const page=await browser.newPage({serviceWorkers:'block',locale:'de-DE'})
  let route='',scans=0
  const report=(msg,what='')=>{const detail=[engine,route,msg,what];faults.push(detail);console.error(JSON.stringify(detail))}
  page.on('pageerror',err=>report('Skriptfehler',err.message))
  page.setDefaultTimeout(5200)
  await page.route('**/*',r=>{
   const req=r.request()
   if(req.url().startsWith(url)&&req.resourceType()==='document')return r.fulfill({contentType:'text/html',body:source})
   if(!req.url().startsWith(url))report('Externer Abruf',req.url())
   return r.abort()
  })
  await page.addInitScript(()=>localStorage.setItem('naehrstoffatlas-install-hint',1))
  const el=sel=>page.locator(sel).first()
  const settle=()=>page.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>r()))))
  const go=async path=>{
   route=path
   if(page.url()!==url+'#'+path)await page.goto(url+'#'+path)
   await settle()
  }
  const visit=async(sel,to)=>{
   route=to
   await el(sel).focus()
   await page.keyboard.press('Enter')
   await page.waitForURL(url+'#'+to)
   await settle()
  }
  const back=async to=>{
   route=to
   await page.goBack()
   await page.waitForURL(url+'#'+to)
   await settle()
  }
  const axeCheck=async label=>{
   const issues=await page.evaluate(async()=>{
    const result=await axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa','best-practice']},resultTypes:['violations']})
    return result.violations.map(v=>[v.id,v.nodes.slice(0,3).map(n=>n.target.join(' '))])
   })
   scans++
   if(issues.length)report('axe '+label,issues)
  }
  const measure=async label=>{
   const problem=await page.evaluate(()=>{
    const root=document.querySelector('.faqPage')
    if(!root)return 'FAQ-Inhalt fehlt'
    const overflow=Array.from(root.querySelectorAll('h1,h2,h3,p,a,dt,dd,summary,th,td,button,.faqRow span')).filter(a=>a.offsetWidth&&a.clientWidth&&a.scrollWidth>a.clientWidth+3&&getComputedStyle(a).display!=='inline').map(a=>[a.localName,a.textContent.slice(0,46),a.scrollWidth,a.clientWidth])
    if(document.documentElement.scrollWidth>innerWidth+1||overflow.length)return [innerWidth,document.documentElement.scrollWidth,overflow.slice(0,3)]
   })
   if(problem)report('Umbruch '+label,problem)
  }
  const resize=([width,height])=>page.setViewportSize({width,height})
  await resize(sizes[0])
  await go('fragen')
  await page.addScriptTag({path:require.resolve('axe-core/axe.min.js')})
  assert.deepEqual(await page.locator('.faqFeatures a').evaluateAll(as=>as.map(a=>a.hash)),['#wissen-praeparate','#faq-suessstoffe','#faq-fleischersatz'])
  for(const [term,to] of [
   ['Fleischersatz','faq-fleischersatz'],['Ist Fleischersatz gesünder als Fleisch?','faq-fleischersatz'],
   ['E 461','fleischersatz-zusatzstoffe'],['E466','fleischersatz-zusatzstoffe'],['Soja Testosteron','fleischersatz-soja'],
   ['Fleischersatz Diabetes','fleischersatz-diabetes'],['Fleischersatz Vitamin B12','fleischersatz-b12'],
   ['Burger Cholesterin','fleischersatz-herz'],['Steak Salz','fleischersatz-salz'],
   ['Fleischersatz Eiweiß Muskeln','fleischersatz-eiweiss'],['Erdnuss Erbsen','fleischersatz-allergie'],
   ['Süßstoffe','faq-suessstoffe'],['Suessstoffe','faq-suessstoffe'],['E 951','suessstoffe-aspartam'],['E955','suessstoffe-backen'],['E 968','suessstoffe-polyole'],
   ['Darf ich in der Schwangerschaft Süßstoffe verwenden?','suessstoffe-familie'],
   ['Kann ich mit Sucralose backen?','suessstoffe-backen'],['Wie viel Vitamin D brauche ich?','praeparate-vitamin-d'],
   ['Sind Süßstoffe bei Diabetes erlaubt?','suessstoffe-diabetes'],['Vitamin D','praeparate-vitamin-d'],
   ['Wofür ist Vitamin E gut?','wissen-vite'],['Vitamin B 12','wissen-b12'],['Wie viel Magnesium darf ich nehmen?','praeparate-magnesium'],
   ['E950','suessstoffe-liste'],['Kaugummi','suessstoffe-zaehne'],['Demenz','suessstoffe-langzeit'],['Darmflora','suessstoffe-darm'],['Nahrungsergaenzungsmittel','wissen-praeparate'],
   ['Omega 3','praeparate-omega-3'],['Biotin','wissen-biotin'],['Eisen','wissen-iron'],['BCAA','faq-bcaa'],['Samenöle','faq-samenoele']
  ]){
   const f=el('#faqFind')
   await f.fill(term)
   const hit=await el('#faqFindHits a').getAttribute('href')
   if(hit!=='#'+to)report('Suche '+term,[hit,to])
   assert.equal(await el('.faqFeatures').isVisible(),false)
   assert.ok(!page.url().includes(encodeURIComponent(term)))
  }
  const f=el('#faqFind')
  await f.fill('keinBegriffXX')
  assert.equal(await el('#faqFindCount').textContent(),'Kein Treffer')
  assert.equal(await el('#faqFindHits a').getAttribute('href'),'#frage-stellen')
  await f.press('Escape')
  assert.ok(await el('.faqFeatures').isVisible())
  await f.fill('E 951')
  await axeCheck('Suche')
  await visit('#faqFind','suessstoffe-aspartam')
  assert.match(await el('#page').innerText(),/Phenylketonurie/)
  assert.doesNotMatch(await el('.faqBody').innerText(),/elf Langzeitstudien/)
  await back('fragen')
  assert.equal(await f.inputValue(),'E 951')
  assert.ok(await f.evaluate(e=>document.activeElement===e))
  await el('[data-faq-clear]').click()
  assert.equal(await f.inputValue(),'')
  await visit('.faqFeatures a[href="#faq-fleischersatz"]','faq-fleischersatz')
  assert.equal(await page.locator('.meatTopics .faqRow').count(),12)
  await el('.meatSkip').focus()
  await page.keyboard.press('Enter')
  assert.equal(await page.evaluate(()=>document.activeElement.id),'meatQuestions')
  await visit('.meatTopics a[href="#fleischersatz-herz"]','fleischersatz-herz')
  assert.doesNotMatch(await el('.faqBody').innerText(),/369 Erwachsenen/)
  await el('.faqBody summary').click()
  assert.match(await el('.faqBody').innerText(),/369 Erwachsenen/)
  await back('faq-fleischersatz')
  assert.equal(await page.evaluate(()=>document.activeElement.hash),'#fleischersatz-herz')
  await back('fragen')
  await visit('.faqStart a[href="#wissen"]','wissen')
  const alpha=page.locator('.faqAlphabet a')
  assert.equal(await alpha.count(),45)
  const names=await alpha.allTextContents()
  const compare=(a,b)=>a.replace('α','Alpha').localeCompare(b.replace('α','Alpha'),'de',{numeric:true})
  assert.deepEqual(names,names.slice().sort(compare))
  await el('#nutrientFilter').fill('Eisen')
  assert.equal(await page.locator('.faqAlphabet a:visible').count(),1)
  await visit('#nutrientFilter','wissen-iron')
  await visit('.faqBody a[href="#belege-iron"]','belege-iron')
  assert.ok(await el('#scienceTopic').evaluate(e=>e.tagName==='H2'&&e===document.activeElement&&e.textContent.includes('Eisen')))
  await back('wissen-iron')
  await back('wissen')
  assert.equal(await el('#nutrientFilter').inputValue(),'Eisen')
  await el('[data-faq-clear]').click()
  assert.equal(await page.locator('.faqAlphabet a:visible').count(),45)
  await go('praeparate-mengen')
  const b6=el('[data-supplement="b6"]')
  await b6.uncheck()
  assert.match(await el('.supplementResult').innerText(),/genau an der Obergrenze/)
  await visit('.faqPath a[href="#wissen-praeparate"]','wissen-praeparate')
  await back('praeparate-mengen')
  assert.equal(await b6.isChecked(),false)
  assert.match(await el('.supplementResult').innerText(),/genau an der Obergrenze/)
  await go('suessstoffe-langzeit')
  await el('.faqToggle').click()
  assert.equal(await page.locator('.faqBody details[open]').count(),2)
  await visit('.faqBody a[href="#suessstoffe-diabetes"]','suessstoffe-diabetes')
  await back('suessstoffe-langzeit')
  assert.equal(await page.locator('.faqBody details[open]').count(),2)
  assert.equal(await page.evaluate(()=>document.activeElement.hash),'#suessstoffe-diabetes')
  await el('.faqToggle').click()
  assert.equal(await page.locator('.faqBody details[open]').count(),0)


  await go('protein-aminosaeuren')
  await el('[data-aa-grade="Offen"]').click()
  await el('.faqToggle').click()
  assert.equal(await page.locator('#aaEvidence details:not([open])').count(),0)
  assert.ok(await page.locator('#aaEvidence details[open]').count()>0)
  await el('[data-amino="8"]').click()
  assert.equal(await el('.faqToggle').getAttribute('aria-expanded'),'false')
  await el('.faqToggle').click()
  assert.equal(await page.locator('.faqBody details:not([open])').count(),0)
  await go('fragen')
  // Alte Direktlinks und die neuen Einstiege prüfen. Alle Ziele kommen aus dem ausgelieferten Dokument.
  const queue=new Set(['fragen','wissen-aminosaeuren','belege-iron','risiken-iron'])
  const checks=engine==='Chromium'?sizes[0]:sizes[1]
  await resize(checks)
  for(const path of queue){
   await go(path)
   const result=await page.evaluate(()=>{
    const root=document.querySelector('.faqPage')
    if(!root)return {errors:['Kein Fragenbereich'],links:[]}
    const h=root.querySelector('h1'),errors=[]
    if(document.querySelectorAll('#page h1').length!==1||!h||!document.title.startsWith(h.textContent.trim()))errors.push('Titel')
    if(!document.querySelector('#nav a[href="#fragen"][aria-current="page"]'))errors.push('Navigation')
    const ids=Array.from(document.querySelectorAll('#page [id]'),e=>e.id)
    if(ids.length!==new Set(ids).size)errors.push('Doppelte ID')
    const anchors=[...root.querySelectorAll('a[href^="#"]')]
    if(location.hash!=='#fragen'&&!root.querySelector('.faqPath a[href="#fragen"]'))errors.push('Rückweg fehlt')
    if(/undefined|NaN|\[object Object\]/.test(root.textContent)||anchors.some(a=>!(a.textContent.trim()||a.getAttribute('aria-label')?.trim())||!a.hash||a.hash.includes('undefined')))errors.push('Leerer Inhalt')
    if(!root.querySelector('h1')?.getClientRects().length)errors.push('Überschrift verborgen')
    return {errors,links:anchors.map(a=>a.hash.slice(1))}
   })
   if(result.errors.length)report('Seitenstruktur',result.errors)
   for(const to of result.links)if(faqPath.test(to))queue.add(to)
   await measure(checks[0])
   const chapter=/^(?:suessstoffe-|fleischersatz-|praeparate-|faq-|fragen$|haeufige-|frage-stellen|wissen(?:-praeparate)?$)/.test(path)
   const article=/^(?:belege|risiken)-/.test(path)
   if(engine==='Chromium'&&!article||engine==='WebKit'&&chapter)await axeCheck('Lesen')
   const toggle=el('.faqToggle')
   if(await toggle.count()){
    await toggle.evaluate(b=>b.click())
    await settle()
    assert.equal(await page.locator('.faqBody details:not([open])').count(),0,path)
    await measure('aufgeklappt')
    if(chapter)await axeCheck('Belege')
   }
   if(chapter){
    await resize(sizes[2])
    await measure('Desktop')
    await page.evaluate(()=>document.documentElement.style.fontSize='200%')
    await resize([640,800])
    await measure('200 %')
    await page.evaluate(()=>document.documentElement.style.removeProperty('font-size'))
    await resize(checks)
   }
  }
  for(const [pattern,n] of [[/^fleischersatz-/,12],[/^suessstoffe-/,10],[/^praeparat-/,15],[/^wissen-(?!praeparate|aminosaeuren)/,45],[/^risiken-/,45],[/^belege-/,45]]){
   const count=[...queue].filter(x=>pattern.test(x)).length
   if(count!==n)report('Erreichbare Ziele '+pattern,[count,n])
  }
  console.log(engine+' · '+queue.size+' Adressen, '+scans+' axe-Prüfungen, Suche, Tastatur, Verlauf, Umbruch und Lesemodus geprüft')
 }finally{await browser.close()}
}
;(async()=>{
 await test('Chromium',chromium)
 await test('WebKit',webkit)
 assert.equal(faults.length,0,'Bitte die gemeldeten Fehler prüfen.')
})().catch(err=>{console.error(err);process.exitCode=1})

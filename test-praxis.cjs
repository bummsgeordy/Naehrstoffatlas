// Technische Aufgaben mit fiktiven Daten. Kein Ersatz für menschliche Verständnistests.
// Der lokale Server und die kontrollierte Netzabschaltung kommen aus test-zeitvergleich.cjs.
const assert=require('node:assert/strict')
module.exports=async({page,offline,engine,el,go,download,open,audit,click,text,active,settle})=>{
 const capture=async id=>{
  if(process.env.ATLAS_BILDER)await page.screenshot({path:process.env.ATLAS_BILDER+'/'+engine+'-'+id+'.png'})
 }
 const input=async (selector,value)=>el(selector).fill(value)
 const key=async (selector,key='Enter')=>{await el(selector).focus();await page.keyboard.press(key);await settle()}
 const commit=async()=>{await click('#suppEditor button[type=submit]');await el('#suppEditor').waitFor({state:'hidden',timeout:1500})}
 const scan=async title=>{
  await audit(title,!offline)
  const overflow=await page.evaluate(()=>[...document.querySelectorAll('dialog[open],#suppEditor fieldset,.supPanel,.suppDays')].filter(e=>e.clientWidth>0&&e.scrollWidth-e.clientWidth>2).map(e=>[e.id,e.clientWidth,e.scrollWidth]))
  assert.deepEqual(overflow,[],title+' · Umbruch')
 }
 const add=async n=>{await click('#addSupplement');await click('[data-supp-group="'+n+'"]')}
 await go('erfassen')
 await click('[data-act=reset]')
 await click('[data-entry=values]')
 await input('[data-manual="11"]','280')
 await key('#addSupplement')
 await key('[data-supp-group="2"]','Space')
 assert.ok(await active('[value=mg]'))
 assert.ok(await el('input[value=mg]').evaluate(node=>{
  const r=node.getBoundingClientRect()
  return document.elementFromPoint(r.left+r.width/2,r.top+r.height/2)===node
 }),'Die gewählte Verbindung muss im Dialog sichtbar sein')
 await click('input[value=mgOx]')
 await input('#supGroup2 [data-supp-amount]','150')
 assert.ok(await el('input[name=suppOverlap][value=unknown]').isChecked())
 await click('input[name=suppOverlap][value=add]')
 await scan('Mengen und Quelle')
 await capture('dialog')
 await commit()
 assert.ok(await active('#addSupplement'))
 await add(2)
 await click('input[value=mgOx]')
 await input('#supGroup2 [data-supp-amount]','120')
 await click('input[name=suppOverlap][value=add]')
 await commit()
 const two=await download()
 assert.equal(two.supplements[0].length,2)
 await go('analyse')
 assert.match(await text('#nut11'),/550/)
 assert.match(await text('.suppResult'),/270 mg\. Obergrenze · 250 mg/)
 await scan('Magnesium · Tagesmengen')
 await capture('mengen')
 if(!await el('[data-filter=above]').isVisible())await click('[data-filters]')
 assert.match(await text('[data-filter=above]'),/Über Obergrenze 1/)
 await click('[data-filter=above]')
 assert.equal(await el('#nut11').isVisible(),true)
 assert.match(await text('#nut11'),/Obergrenze überschritten/)
 await click('#nut11 .nm')
 assert.match(await text('#nut11'),/270 mg.*250 mg/s)
 await scan('Obergrenze aus Präparaten im Filter')
 await click('.filterInfo [data-filter=all]')
 await go('erfassen')
 await click('[data-supp-edit="0"]')
 await click('input[name=suppOverlap][value=unknown]')
 await commit()
 await go('analyse')
 assert.match(await text('#nut11'),/400.*Teilsumme/s)
 await go('erfassen')
 await click('[data-supp-delete="1"]')
 await click('[data-supp-delete="0"]')
 await add(0)
 await input('[data-supp-amount=oil]','1000')
 await input('[data-supp-amount=epa]','1001')
 await click('#suppEditor button[type=submit]')
 assert.match(await text('#suppFormError'),/Ölmenge/)
 assert.ok(await active('#suppFormError'))
 await page.keyboard.press('Escape')
 assert.equal(await page.locator('.supItem').count(),0)
 await click('[data-entry=sample]')
 await click('#period label:has(input[value="1"])')
 await input('[data-g="0"]','0')
 await click('[data-day="2"]')
 await click('#partialLog')
 await add(3)
 await input('#suppCount','2')
 await input('[data-supp-amount=b6]','9')
 await commit()
 await click('[data-day="4"]')
 await add(1)
 await click('input[value=iu]')
 await input('#supGroup1 [data-supp-amount]','1000')
 await click('input[value=d]')
 assert.equal(await el('#supGroup1 [data-supp-amount]').inputValue(),'25')
 await commit()
 await go('analyse')
 await click('[data-average=full]')
 assert.match(await text('.suppResult'),/Mittwoch · außerhalb des gewählten Mittels/)
 await go('erfassen')
 await click('#kidney')
 const week=await download()
 assert.equal(week.entry.days.length,7)
 assert.equal(week.entry.days[0][0].grams,0)
 assert.equal(week.partial[2],true)
 assert.ok(week.profile.kidney&&week.completeOnly)
 await page.reload()
 await click('[data-file=open]')
 await page.keyboard.press('Escape')
 await settle()
 assert.equal(await page.locator('.supItem').count(),0)
 const broken=structuredClone(week)
 broken.supplements[2][0].values={d:20,iu:800}
 await open(broken,false)
 await open(week)
 assert.deepEqual(await download(),week)
 await go('analyse')
 assert.equal(await page.locator('[data-limit],[data-opinion]').count(),0)
 assert.match(await text('.suppResult'),/Grenzvergleiche bleiben ausgesetzt/)
 assert.doesNotMatch(await text('.suppResult'),/12 mg|100.µg|1\.500 mg/)
 await scan('Gespeicherte Woche mit Sperre')
 await go('erfassen')
 const old=structuredClone(week)
 old.atlas='0.39.1';delete old.supplements
 old.materia=require('./zeitarchiv.json').hashed[old.atlas].materia
 await open(old)
 assert.equal((await download()).supplements,undefined)
 await open(two)
 await go('analyse')
 assert.match(await text('#nut11'),/550/)
 await go('erfassen')
 await click('[data-act=reset]')
 for(const width of offline?[390]:[320,1280]){
  await page.setViewportSize({width,height:820})
  await go('erfassen')
  await add(0)
  for(const n of [1,2,3,4,5,6,7,8,9])await click('[data-supp-group="'+n+'"]')
  await scan('Alle Inhaltsstoffe '+width)
  if(width===320){
   await page.evaluate(()=>document.documentElement.style.fontSize='200%')
   await audit('Große Schrift')
   await page.evaluate(()=>document.documentElement.style.fontSize='')
  }
  await page.keyboard.press('Escape')
 }
 await go('erfassen')
 await click('[data-act=reset]')
 // Direktzugriff, Rückweg und Quellen. Auch ohne Netz müssen die Texte und die Formeln verständlich sein.
 for(const width of offline?[390]:[320,1280]){
  await page.setViewportSize({width,height:820})
  await go('fragen')
  for(const [route,id,example,proof] of [
    ['faq-suessstoffe','faqSweet',/53 g Zucker/,/zum Schutz vor Durchfall/],
    ['faq-fleischersatz','faqMeat',/Eiweiß\s+0,7 g\s+3,9 g/,/964 Fleisch/],
    ['faq-kreatin','faqCreatine',/3,4 g reinem Kreatinmonohydrat/,/Direkte Messungen/],
    ['wissen-praeparate','faqSupplements',/300 mg EPA und DHA/,/Nicotinsäure und Nicotinamid/]
  ]){
   const anchor='.faqStart a[href="#'+route+'"]'
   await key(anchor)
   await page.waitForURL('**/#'+route)
   const area='#'+id
   assert.equal(await el(area).isVisible(),true)
   assert.match(await text(area),example)
   assert.equal(await el(area+' .praxisEvidence').getAttribute('open'),null)
   await capture(route+width)
   const href=await el(area+' a[href^="https://foodie.engert.me/alltag-etikett.html#"]').getAttribute('href')
   assert.equal(href,'https://foodie.engert.me/alltag-etikett.html#'+({'faq-suessstoffe':'getraenke','faq-kreatin':'kreatin','faq-fleischersatz':'aufschnitt','wissen-praeparate':'praeparate'})[route])
   await page.locator(area+' details.fold').evaluateAll(nodes=>nodes.forEach(node=>node.open=true))
   assert.match(await text(area),proof)
   assert.doesNotMatch(await text(area),/Doppelherz|NORSAN|Mivolis|Rügenwalder Mühle/)
   if(width===320)await page.evaluate(()=>document.documentElement.style.fontSize='200%')
   await scan(route+' · offen · '+width)
   if(width===320)await page.evaluate(()=>document.documentElement.style.fontSize='')
   await page.goBack()
   await settle()
   assert.equal(await el('.faqStart').isVisible(),true)
  }
  await go('omega-3')
  assert.doesNotMatch(await text('main'),/1,6 g EPA und 0,8 g DHA/)
  await click('details:has(summary:text("Hämodialyse und andere")) summary')
  assert.match(await text('main'),/1,6 g EPA und 0,8 g DHA/)
  await go('fragen')
  await input('#faqFind','Erythrit')
  assert(await el('#faqFindHits a[href="#faq-suessstoffe"]').isVisible())
 }
 await go('erfassen')
 await click('[data-act=reset]')
 await add(1)
 await click('#supGroup1 input[value=iu]')
 await input('#supGroup1 [data-supp-amount]','0,000001')
 await click('#supGroup1 input[value=d]')
 assert.ok(await el('#supGroup1 input[value=iu]').isChecked())
 assert.match(await text('#suppFormError'),/nicht genau/)
 await page.keyboard.press('Escape')
 await settle()
 for(const width of (offline?[390]:[1280,390,320])){
 await page.setViewportSize({width,height:820})
 await settle()
 for(const selector of ['[data-remove="3"]','#addSupplement']){
  await el(selector).focus()
  // Unter WebKit auf dem Mac durchläuft die Wahltaste auch die Schaltflächen.
  const forward=engine==='webkit'&&process.platform==='darwin'?'Alt+Tab':'Tab'
  await page.keyboard.press(forward)
  assert.ok(!(await active(selector)),'Weiter mit '+forward)
  await page.keyboard.press('Shift+'+forward)
  await settle()
  const clear=await el(selector).evaluate(node=>{
   const r=node.getBoundingClientRect()
   return node===document.activeElement&&node.contains(document.elementFromPoint(r.left+r.width/2,r.top+r.height/2))
  })
  if(!clear){
   await capture('fokus')
   console.log(await el(selector).evaluate(node=>{
    const r=node.getBoundingClientRect()
    return [document.activeElement.outerHTML.slice(0,115),r.top,r.bottom,document.elementFromPoint(r.left+r.width/2,r.top+r.height/2)?.outerHTML.slice(0,115)]
   }))
  }
  assert(clear,'Fokus verdeckt · '+selector)
 }
 }
 console.log(engine+(offline?' offline':'')+' · Tageswerte, Teilsumme, Konflikt, sieben Tage, Lücken, Null, klinische Sperre, Abbruch, Altdatei, Dialog, Tastatur geprüft.')
}

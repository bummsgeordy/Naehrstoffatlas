function connectFinder(){
 $('skipMain').onclick=()=>{$('page').focus({preventScroll:true});window.scrollTo(0,0)}
 document.addEventListener('input',e=>{if(e.target.id==='directoryQuery')filterDirectory()})
 document.addEventListener('click',e=>{
  if(e.target.id==='clearDirectory'){$('directoryQuery').value='';filterDirectory();$('directoryQuery').focus()}
 })
 document.addEventListener('focusin',({target})=>{
  if(!target.matches('a,button,input,textarea,select,summary'))return
  requestAnimationFrame(()=>{
   if(target!==document.activeElement||!target.matches(':focus-visible')||target.closest('dialog,header'))return
   const rect=target.getBoundingClientRect()
   const header=document.querySelector('header')
   let top=getComputedStyle(header).position==='sticky'?Math.max(0,header.getBoundingClientRect().bottom):0
   const nav=$('nav'),foot=document.querySelector('#entryPage .entryFoot')
   let bottom=getComputedStyle(nav).position==='fixed'?nav.getBoundingClientRect().top:innerHeight
   if(foot&&!foot.contains(target)&&getComputedStyle(foot).position==='sticky'){
    if(getComputedStyle(foot).bottom!=='auto')bottom=Math.min(bottom,foot.getBoundingClientRect().top)
    else if(target.closest('.entryGrid')||foot.getBoundingClientRect().top<2)top=Math.max(top,foot.getBoundingClientRect().bottom)
   }
   if(rect.top<top+6||rect.bottom>bottom-6)target.scrollIntoView({block:'center',inline:'nearest'})
  })
 })
 history.scrollRestoration='manual'
 document.addEventListener('click',event=>{
  const a=event.target.closest('a,button')
  if(!a)return
  if(a.matches('a[href^="#"]')&&!event.ctrlKey&&!event.metaKey){
   if(active==='erfassen'&&a.hash.startsWith('#analyse')&&!validateEntry(true)){event.preventDefault();event.stopImmediatePropagation();return}
   savePlace()
   if(visit&&a.closest('.faqPage')){
    const field=document.activeElement
    if(field?.matches('#faqFind,#nutrientFilter'))visit.faqFocus={field:field.id}
    else if(field===a&&a.matches(':focus-visible'))visit.faqFocus={href:a.hash,index:[...document.querySelectorAll('.faqPage a')].filter(link=>link.hash===a.hash).indexOf(a)}
   }
  }
  if(a.dataset.showFoods)jumpWithin('foodListTitle')
  if(a.id==='openFinder')openFinder()
  if(a.dataset.faqClear){const field=$(a.dataset.faqClear);field.value='';field.dispatchEvent(new Event('input',{bubbles:true}));field.focus()}
  if(a.dataset.rank){
   $('ranking').innerHTML=foodRanking(+a.dataset.rank,!!+a.dataset.hundred)
   $('ranking').querySelector('[aria-pressed=true]').focus({preventScroll:true})
  }
 },true)
 document.addEventListener('input',e=>{if(e.target.id==='nutrientFilter')filterNutrients(e.target);if(['faqFind','atlasFind','sourceFind'].includes(e.target.id))showHits(e.target)})
 document.addEventListener('keydown',e=>{
  if(e.isComposing)return
  if(e.key==='Escape'&&e.target.matches('#faqFind,#nutrientFilter')){e.target.value='';e.target.dispatchEvent(new Event('input',{bubbles:true}))}
  if(e.key==='Enter'&&e.target.id==='nutrientFilter'&&e.target.value.trim())document.querySelector('.faqAlphabet a:not([hidden])')?.click()
  if(e.key==='Enter'&&['faqFind','atlasFind','sourceFind'].includes(e.target.id))$(e.target.id+'Hits').querySelector('a')?.click()
  if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'&&!document.querySelector('dialog[open]')){e.preventDefault();openFinder()}
 })
}

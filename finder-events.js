function connectFinder(){
 history.scrollRestoration='manual'
 document.addEventListener('click',event=>{
  const a=event.target.closest('a,button')
  if(!a)return
  if(a.matches('a[href^="#"]')&&!event.ctrlKey&&!event.metaKey){
   if(active==='erfassen'&&a.hash.startsWith('#analyse')&&!validateEntry(true)){event.preventDefault();event.stopImmediatePropagation();return}
   savePlace()
  }
  if(a.dataset.showFoods)jumpWithin('foodListTitle')
  if(a.id==='openFinder')openFinder()
  if(a.dataset.rank){
   $('ranking').innerHTML=foodRanking(+a.dataset.rank,!!+a.dataset.hundred)
   $('ranking').querySelector('[aria-pressed=true]').focus({preventScroll:true})
  }
 },true)
 document.addEventListener('input',e=>{if(['faqFind','atlasFind'].includes(e.target.id))showHits(e.target)})
 document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&e.target.id==='faqFind'){e.target.value='';showHits(e.target)}
  if(e.key==='Enter'&&['faqFind','atlasFind'].includes(e.target.id))$(e.target.id+'Hits').querySelector('a')?.click()
  if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'&&!document.querySelector('dialog[open]')){e.preventDefault();openFinder()}
 })
}

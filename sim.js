
let stack=[]
function runOne(list,a){
 if(!a||a.placeholder)return list
 const fresh=list.filter(([id])=>id!==a.from).map(x=>x.slice())
 if(a.g>0){
  let existing=fresh.find(([k])=>k===a.to)
  if(existing)existing[1]+=a.g
  else fresh.push([a.to,a.g])
 }
 return fresh
}
const pending=()=>stack.reduce(runOne,totals())
const altered=(action=sim)=>runOne(pending(),action)
const steps=()=>[...stack,...(sim&&!sim.placeholder?[sim]:[])]
function scenarios(){
 const all=pending(),find=k=>all.find(([id])=>id===k)?.[1]||0,out=[]
 const oat=all.find(([id])=>b12Base(id)===38136)?.[0]
 if(oat)out.push({from:oat,to:38969,g:find(oat),title:'Haferdrink gegen angereicherten Sojadrink tauschen',n:10})
 if(find(90001))out.push({from:90001,to:90001,g:find(90001)/2,title:'Zugegebenes Speisesalz halbieren',n:28})
 if(find(37919))out.push({from:37919,to:38917,g:find(37919),title:'Reis durch Bulgur ersetzen',n:7})
 if(find(37914))out.push({from:37914,to:37914,g:find(37914)+20,title:'20 g mehr Haferflocken',n:7})
 out.push({from:0,to:41008,g:100,title:'100 g gekochte Linsen ergänzen',n:4})
 return out.slice(0,3)
}
function describeOne(a,list){
 let {from,to,g}=a,old=list.find(([k])=>k===from)?.[1]
 return (from?portion(old)+' '+food[from][0]+' → ':'+ ')+(g?portion(g)+' '+food[to][0]:'entfällt')
}
function descriptions(){
 let list=totals()
 return steps().map(a=>{let t=describeOne(a,list);list=runOne(list,a);return t})
}
const description=()=>descriptions().join(' · ')
function stepsUI(){
 return steps().length?`<div class="steps"><b>Dein Szenario · ${steps().length}</b><ol>${descriptions().map(x=>`<li>${x}</li>`).join('')}</ol>${sim?.placeholder?'<p class="small">Wähle jetzt die nächste Änderung.</p>':'<button class="btn main" data-act="keep">+ Weitere Änderung</button>'}<button class="none" data-act="backstep">Letzte zurücknehmen</button></div>`:''
}
function pickScenario(i){
 let choice=scenarios()[i]
 if(!choice)return
 sim={...choice,idea:i}
 redraw(true)
 if(matchMedia('(max-width:1090px)').matches)$('bars').scrollIntoView({block:'start'})
}
function adjust(id){
 const from=+$('from').value,to=$('to'),g=$('grams'),range=$('portion')
 if(id==='from'){
   if(from)to.value=from
   else if(isSalt(+to.value))to.value=41008
   g.value=from?+pending().find(([k])=>k===from)[1].toFixed(2):100
 }
 let salt=isSalt(+to.value)
 if(id==='to'&&salt)g.value=1
 if(id==='portion')g.value=range.value
 g.max=salt?100:5000
 if(g.value===''||!g.validity.valid){$('response').textContent='Bitte 0 bis '+g.max+' g eintragen. Der letzte gültige Vergleich bleibt stehen.';return}
 range.max=Math.max(salt?10:500,+g.value)
 range.step=salt?.1:1
 range.value=g.value
 let next={from,to:+to.value,g:+g.value}
 if(!runOne(pending(),next).length){$('response').textContent='Eine leere Liste ist kein auswertbarer Tag.';return}
 sim=next
 if(!from&&!sim.g||from===sim.to&&Math.abs(pending().find(([k])=>k===from)[1]-sim.g)<.005)sim=stack.length?{placeholder:true}:null
 redraw()
}


// Nur die Darstellung kürzen. Identische Auswahl für beide Spuren der Vorschau.
function compactSelection(i,selection,s,base){
 const keep=new Set()
 for(const [rs,state] of [[selection.now,s],[selection.was,base]]){
  const first=rs[0]
  rs.forEach((o,j)=>{
   if(!j||i===60&&o.x===first.x||o.t==='ul'||special()||selection.reasons[o.k]||i===4&&compareGoals||i===28&&o.a==='W'){
    keep.add(o.k)
    return
   }
   if(incompleteLog()||amount(state,i).status||[5,6].includes(i)&&(!state.t[3]||state.gaps[3].size))return
   const value=[5,6].includes(i)?share(state.t[i],i,state.t[3],state):state.t[i]
   const side=r=>Array.isArray(r.x)?value<r.x[0]?-1:value>r.x[1]?1:0:
    ['lt','max'].includes(r.t)?Number(value>r.x||r.t==='lt'&&value===r.x):value<r.x?-1:0
   if(i!==3&&side(first)!==side(o))keep.add(o.k)
  })
 }
 for(const key of ['now','was'])selection[key]=selection[key].filter(o=>keep.has(o.k))
}

let infoRow=3
function updateRowInfo(){
 const aside=$('rowInfo')
 if(!aside)return
 const row=$('nut'+infoRow)||document.querySelector('#bars .row')
 if(!row)return
 const i=+row.id.slice(3)
 const text=row.querySelector('.rowFact')?.textContent||shortFacts[i]||''
 const personal=preference(i)
 const items=Array.from(row.querySelectorAll('.contributions .line')).filter(line=>line.querySelector('b')?.textContent.includes('≈')).slice(0,3)
 const labels=items.map(line=>`<div><span>${safe(line.querySelector('span').textContent.split(' · BLS ')[0])}</span> <b>${safe(line.querySelector('b').textContent)}</b></div>`).join('')
 aside.innerHTML=`<h2>${rowName(i)}</h2><p>${safe(text)}</p>
 ${personal?`<button class="none" data-opinion="${personal.k==='strength'?'strength':i===4?'1':'60'}">${thumb} Meine Einschätzung · ${show(personal.x,i)}</button><p>Welche Menge für dich optimal ist, bleibt unsicher.</p>`:''}
 ${labels?`<h3>${sim?'Vorschau · ':''}Wichtigste Lebensmittel</h3>${labels}`:''}
 ${expert&&row.querySelector('[data-evidence]')?`<button class="none" data-evidence="${i}">Herleitung und Quellen</button>`:''}
 ${expert&&!p.stage&&atlasRows[i]?jump('vergleich-'+atlasRows[i],'Internationaler Vergleich'):''}`
}

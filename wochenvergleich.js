// Einheitliche Skalen für die Wochenbeispiele. Übereinstimmende Referenzen teilen eine Linie.
function weekBar(i,title,u,marks,max,note=''){
 const label=i===29?'µg FÄ':unit(i),partial=u.gaps[i].size>0
 return `<div class="weekReading"><div class="spread"><b>${title}</b><strong>${estimate(u.t[i],i)}${i===29?' FÄ':''}${partial?' · Teilsumme':''}</strong></div>
 <div class="track chartline lessontrack" aria-hidden="true"><i class="bar ${partial?'missing':''}" style="width:${pct(100*u.t[i]/max)}"></i>${referenceMarks(marks,max)}</div>${axis(max,label)}${note}</div>`
}
const weekLegend=(i,marks)=>`<div class="detailLinks">${marks.map(o=>`<span>${badge(o.a)} · <b>${fmtRef(o,i)}${i===29?' FÄ':''}</b></span>`).join('')}</div>`

// Die Anzeige verwendet denselben Zeitraum und dieselbe Vorschau wie der Hauptbalken.
const rowName=i=>i===4?'Eiweiß':name(i)
function piece(s,parent,ids,label,value,max,target,detail,unitId){
 const has=ids.some(k=>amount(s,k).status!=='Offen'&&amount(s,k).status!=='Keine Angabe')
 const missing=ids.some(k=>amount(s,k).status)
 const gaps=s.manual?[]:[...new Set(s.items.filter(([k,g])=>g>0&&ids.some(n=>food[k][n]==null)).map(([k])=>food[k][0]))]
 const text=has?estimate(value,unitId)+(missing?' · Teilsumme':''):'offen'
 const end=Math.max(max,value)
 const ratio=end>0?100*value/end:0
 const right=target?fmt(target,0)+' mg':parent===4?'':has&&!missing&&max>0&&value<=max&&!amount(s,parent).status?'≈ '+fmt(ratio,0)+' %':''
 return `<details class="piece" id="part-${parent}-${ids[0]}"><summary>
 <span>${label}</span><b>${text}</b>
 <span class="miniTrack" aria-hidden="true">${has?`<i class="bar ${missing?'missing':''}" style="width:${pct(ratio)}"></i>`:''}${target?`<i class="goalTick" style="left:${pct(100*target/end)}"></i>`:''}</span>
 <span>${right}</span></summary>
 <div>${detail}${gaps.length?' Ohne Einzelwert oder nur als Spur erfasst bei '+gaps.join(', ')+'.':''}</div></details>`
}
function aminos(s){
 const eligible=suitable()&&!conflictFor(4)
 const ceiling=Math.max(eligible?1.35:1,...aa.map(([i,m,j])=>1100*(s.t[i]+(j?s.t[j]:0))/(eligible?m*p.kg:1)))
 const scale=eligible?Math.ceil(ceiling*2)/2:niceEnd(ceiling)
 const rows=aa.map(([i,m,j])=>{
  const target=eligible?m*p.kg:0
  const ids=j?[i,j]:[i],n=ids.reduce((total,k)=>total+1000*s.t[k],0)
  const detail=ids.map(k=>name(k)+' '+(amount(s,k).status==='Offen'?'offen':estimate(1000*s.t[k],10)+(s.gaps[k].size?' (Teilsumme)':''))).join(' + ')
  return piece(s,4,ids,ids.map(name).join(' + '),n,scale*(target||1),target,detail+(target?` · Mittlerer Bedarf ${m} mg/kg pro Tag × ${fmt(p.kg,3)} kg`:''),10)
 }).join('')
 return `<div class="pieces"><div class="aaHead"><h3>Unentbehrliche Aminosäuren</h3><span>${eligible?'Mittlerer Bedarf':'Zufuhr'}</span></div>${rows}
 <p>${eligible?'Die Linie zeigt den mittleren Bedarf nach WHO/FAO/UNU für '+fmt(p.kg,3)+' kg. Alle Balken reichen bis '+fmt(100*scale)+' %.':'Die Balken reichen bis '+fmt(scale)+' mg. Für dieses Profil zeige ich keinen persönlichen Bedarf.'} Zwei Paare werden gemeinsam bewertet. Die Verdaulichkeit ist nicht eingerechnet.</p>
 <div class="detailLinks">${jump('protein-aminosaeuren','Aminosäuren vergleichen')} ${bcaaLink()} ${jump('qualitaet','Biologische Wertigkeit und DIAAS')} ${expert?cite('who'):''}</div></div>`
}
function subDetails(i,s){
 if(i===4)return aminos(s)
 if(![3,5,6,7].includes(i))return ''
 const power={5:4,6:9,4:4,7:2}
 const title={3:'Woher kommt die Energie?',5:'Stärke und Zucker',6:'Fettsäuren',7:'Ballaststoffe'}[i]
 const parts={3:[5,6,4,7],5:[32,12],6:[13,14,15,16],7:[33,34]}[i]
 const hints={
  12:'Einfach- und Zweifachzucker wie Glucose und Lactose. Der Gesamtzucker enthält auch Zucker aus Obst und Milch. Freier oder zugesetzter Zucker lässt sich daraus allein nicht ablesen.',
  32:'Stärke besteht aus langen Glucoseketten und zählt zu den komplexen Kohlenhydraten. Die BLS-Spalte schließt Dextrine und Glykogen ein.',
  33:'Viele lösliche Fasern binden Wasser und bilden ein Gel, etwa Beta-Glucan aus Hafer. Andere werden von Darmbakterien rasch abgebaut und können blähen.',
  34:'Unlösliche Fasern wie Cellulose erhöhen das Stuhlvolumen und können die Darmpassage beschleunigen. Achte beim Steigern auf ausreichend Flüssigkeit im Rahmen deiner Trinkempfehlung.'
 }
 const lines=parts.map(k=>{
  const detail=i===3?`${k===5?'Kohlenhydrate liefern 4 kcal je Gramm, die enthaltenen Polyole 2,4.':power[k]+' kcal je Gramm '+rowName(k)+'.'}${amount(s,k).status?'':' Erfasst sind '+estimate(s.t[k],k)+'.'}`:
   (hints[k]||'Teil des Gesamtfetts. '+(k===16?'Auch in der Zeile für mehrfach ungesättigte Fettsäuren enthalten.':'Die Menge ist in der Gesamtmenge bereits enthalten.'))
  return piece(s,i,[k],rowName(k),i===3&&k===5?carbEnergy(s.t[k],s):s.t[k]*(i===3?power[k]:1),s.t[i],0,detail,i===3?3:k)
 }).join('')
 const note={
  3:'Die Beiträge sind Näherungen. Rundung und weitere Bestandteile können die Abweichung zur Tagesenergie erklären.',
  5:'Auch fein gemahlene Stärke kann schnell verdaut werden. Zugesetzter Zucker lässt sich aus dem Gesamtzucker nicht ablesen.',
  6:'α-Linolensäure ist in den mehrfach ungesättigten Fettsäuren enthalten. Für Transfettsäuren fehlt ein Gesamtwert.',
  7:'Die Gesamtmenge steht separat im BLS. Teilwerte können fehlen oder auf anderen Messmethoden beruhen. Deshalb kann ihre Summe abweichen.'
 }[i]
 const proof=i===3?link('https://eur-lex.europa.eu/legal-content/DE/TXT/?uri=CELEX:32011R1169','Energiefaktoren · EU 1169/2011, Anhang XIV'):(i===5?cite('sugar')+' · ':'')+cite('blsdoc')
 return `<div class="pieces"><div class="aaHead"><h3>${title}</h3><span>${amount(s,i).status?'Gesamtmenge offen':'Anteil an '+estimate(s.t[i],i)}</span></div>${lines}<p>${[3,5].includes(i)&&(s.polyolsOpen||s.manual)?'Für unbekannte Anteile an Zuckeralkoholen (Polyolen) rechne ich näherungsweise mit 4 kcal je Gramm. Der Anteil kann dadurch zu hoch erscheinen. ':''}${i===5&&s.polyols?'Die erfassten Zuckeralkohole (Polyole) zählen mit 2,4 kcal pro Gramm. ':''}${note} ${i===6?oilsLink():''} ${expert?proof:''}</p></div>`
}

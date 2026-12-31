// Alternative Tagesangaben und Lebensmittelliste bleiben zwei getrennte Entwürfe im Tab.
let manual=false,manualPeriod=0,manualIU=false,manualDraft={}
const manualTitle=i=>({29:'Folatäquivalente',43:'Vitamin E · α-Tocopherol',44:'Vitamin K gesamt',45:'Vitamin K1 · Phyllochinon',59:'Wasser aus Speisen und Getränken'})[i]||name(i)
const parsedManual=i=>parseAmount(manualDraft[i],i,manualIU)
function parseAmount(text,i,iu){
 const raw=String(text??'').trim()
 if(!raw)return null
 if(!/^(?:\d{1,15}(?:[,.]\d{1,12})?|[,.]\d{1,12})$/.test(raw))return NaN
 const value=Number(raw.replace(',','.'))
 return i===31&&iu?value/Materia.vitaminDIU(1):value
}
function chooseVitaminUnit(iu){
 const n=parsedManual(31)
 if(iu!==manualIU&&Number.isFinite(n)){
  const next=iu?Materia.vitaminDIU(n):n
  const label=next.toLocaleString('de-DE',{useGrouping:false,maximumFractionDigits:12})
  if(label.split(',')[0].length>15||Number(label.replace(',','.'))!==next&&Math.abs(Number(label.replace(',','.'))-next)>next*1e-10)return
  manualDraft[31]=label
 }
 manualIU=iu
}
const invalidManual=()=>phaseIds(p).filter(i=>Number.isNaN(parsedManual(i)))
function manualTotals(){
 const t=Array(fieldCount).fill(0),gaps=t.map(()=>new Set()),provided=new Set()
 for(const i of phaseIds(p)){
  const n=parsedManual(i)
  if(Number.isFinite(n)){provided.add(i);t[i]=n}
 }
 return {manual:true,provided,t,gaps,items:[],daysCount:1}
}
const manualSummary=()=>invalidManual().length?'Bitte prüfe die Zahlen und Einheiten für '+invalidManual().map(name).join(', ')+'.':manualTotals().provided.size+' von '+phaseIds(p).length+' Werten eingetragen'
function manualPanel(){
 return `<h2>Nährwerte aus einer App</h2>
 <p class="small">Übertrage nur, was du kennst. Leere Felder bleiben offen. Eine eingegebene 0 zählt als Wert. Deine Lebensmittelliste bleibt separat erhalten.</p>
 ${pick('Angaben für','manualPeriod',['Einen Tag','Tagesmittel mehrerer Tage'],manualPeriod)}
 ${partialChoice()}${supplementPanel()}
 <p class="small">Beachte die Einheit und gib Zahlen ohne Tausendertrennzeichen ein. Salz und Natrium zähle ich nicht doppelt.</p>
 ${p.stage?'<p class="small">DHA (Docosahexaensäure) nur einzeln angeben, wenn du den Wert kennst. Die Summe aus EPA und DHA reicht dafür nicht aus. Koffein zählt aus allen Quellen.</p>':''}
 ${sections.map(([title,ids])=>`<fieldset class="manualGroup"><legend>${title}</legend>
 ${ids.includes(31)?`<p class="small">Gib Folat als Äquivalente an. Retinoläquivalente (RE) und Retinolaktivitätsäquivalente (RAE) beschreiben dieselbe Vitamin-A-Zufuhr. Ich addiere sie ebenso wenig wie Vitamin K und K1.</p>
 ${pick('Einheit für Vitamin D (D₂/D₃)','vitaminUnit',['µg','I.E.'],+manualIU)}<p class="small">Beim Wechsel wird die eingetragene Menge umgerechnet.</p>`:''}
 <div class="manualGrid">${phaseGroup(ids).map(i=>`<label><span>${manualTitle(i)}</span><span class="manualVal"><input type="text" inputmode="decimal" maxlength="28" autocomplete="off" data-manual="${i}" aria-invalid="${Number.isNaN(parsedManual(i))}" value="${safe(String(manualDraft[i]??'')).replaceAll('"','&quot;')}" placeholder="–"><small>${i===31&&manualIU?'I.E.':unit(i)}</small></span></label>`).join('')}</div></fieldset>`).join('')}`
}
function table(){
 const activeMode=manual?'values':example?'sample':'food'
 return `<div class="entryTabs" role="group" aria-label="Art der Erfassung">${[['sample','Beispiel'],['food','Eigenes Essen'],['values','Nährwerte']].map(([m,title])=>`<button type="button" class="pill" data-entry="${m}" aria-pressed="${m===activeMode}">${title}</button>`).join('')}</div>${manual?manualPanel():foodTable()}`
}
// MRI, NVS II. 35–50 Jahre. Mediane je Spalte, nicht addierbar zu einem Verzehrstag.
const nvsRows=[
 ['Energie','kcal',1733,2366],['Protein','g',62,84],['Kohlenhydrate','g',205,258],['Fett','g',65,92],['Ballaststoffe','g',17,19],
 ['Vitamin A','mg RE',1,1.2],['Vitamin D','µg',1.9,2.3],['Vitamin E','mg TÄ',9.1,10.4],['Vitamin B1','mg',1.1,1.4],['Vitamin B2','mg',1.2,1.5],['Niacin','mg NE',25,36],['Vitamin B6','mg',1.3,1.7],['Folat','µg FÄ',185,212],['Vitamin B12','µg',3.9,5.4],['Vitamin C','mg',96,97],
 ['Natrium','mg',2007,2858],['Kalium','mg',2571,3039],['Calcium','mg',771,838],['Magnesium','mg',296,360],['Eisen','mg',9.8,12],['Jod¹','µg',78,88],['Zink','mg',8.6,11.5]
]
function germany(){
 return `<article class="read article germany">${jump('erfassen','← Ernährung erfassen','crumb')}
 <div class="overline top">Deutschland · 35 bis 50 Jahre · 2005–2007</div>
 <h1>Was aßen Menschen in Deutschland?</h1>
 <p>In der Nationalen Verzehrsstudie II lag die typische tägliche Ballaststoffzufuhr in dieser Altersgruppe bei 17 g für Frauen und 19 g für Männer. In beiden Gruppen blieb sie damit unter dem heutigen DGE-Richtwert von 30 g. ${cite('fiber')}</p>
 <p>Die Tabelle zeigt historische Gruppenmediane. Die Hälfte der jeweiligen Gruppe lag unter oder bei diesem Wert, die andere Hälfte darüber oder gleichauf. Aus den einzelnen Medianen ergibt sich kein gemeinsamer Speiseplan. Wie gut jemand versorgt ist, lässt sich daraus nicht ableiten.</p>
 <table class="nvs"><caption>Zufuhr pro Tag aus Lebensmitteln, ohne Präparate</caption><thead><tr><th>Angabe</th><th>Frauen<small>n = 2.648</small></th><th>Männer<small>n = 1.946</small></th></tr></thead><tbody>
 ${nvsRows.map(([label,u,f,m])=>`<tr><th scope="row">${label}</th>${[f,m].map((x,j)=>`<td data-group="${j?'Männer':'Frauen'}">${fmt(x,1)} ${u}${label==='Vitamin D'?' <small>'+fmt(Materia.vitaminDIU(x),0)+' I.E.</small>':''}</td>`).join('')}</tr>`).join('')}</tbody></table>
 <p class="small">¹ Die Studie berücksichtigt hier weder Jodsalz noch Lebensmittel, die mit Jodsalz hergestellt wurden. RE, TÄ, NE und FÄ stehen für Retinol-, Tocopherol-, Niacin- und Folatäquivalente. Die ältere Vitamin-E-Angabe in TÄ und die Vitamin-A-Angabe in RE sind nicht direkt mit α-Tocopherol oder RAE vergleichbar.</p>
 <p>Das Max Rubner-Institut schätzte die übliche Zufuhr aus zwei Befragungen zu den jeweils vergangenen 24 Stunden. Ernährungsgewohnheiten und Produkte können sich seither geändert haben. Die Werte werden getrennt von deinen Eingaben angezeigt.</p>
 <p>${cite('nvsRecall')} · ${cite('nvs')}</p><div class="links top">${jump('beispiel-b12','Modellwochen vergleichen','btn')}${jump('analyse','Zur Analyse','btn')}</div></article>`
}
const entryEnd=()=>`<div class="entryNotes">${manual?'':'<p>Du kannst den B12-Gehalt von Pflanzendrinks vom Etikett übernehmen. Trage zusätzliches Salz bei Bedarf als „Speisesalz“ ein.</p>'}<h2>Zum Vergleich</h2><p>Wie hoch war die typische Zufuhr in Deutschland? ${jump('deutschland','22 Tageswerte aus der Nationalen Verzehrsstudie II ansehen →')}</p>${modelNotice()}</div>`
function choices(t,k,choices,value,wide=false){
 const buttons=`<div>${choices.map(([v,label])=>`<label><input type="radio" name="${k}" value="${v}" data-choice="${k}" autocomplete="off" ${String(value)===String(v)?'checked':''}><span>${label}</span></label>`).join('')}</div>`
 if(k==='diet'||k==='period')return `<div class="choices entryChoice" id="${k}" role="radiogroup" aria-labelledby="${k}Label"><strong id="${k}Label">${t}</strong>${buttons}</div>`
 return `<fieldset id="${k}" class="choices ${wide?'wide':''}"><legend>${t}</legend>${buttons}</fieldset>`
}
const choice=k=>$(k).querySelector('input:checked').value
function refocusChoice(k){$(k)?.querySelector('input:checked')?.focus({preventScroll:true})}
// Eigene DOM-Kennung für die Körpergröße. Das Materia-Profil nutzt weiterhin cm.
const profileFields=()=>Materia.form(p).replace('id="cm"','id="atlasHeightCm" name="cm" data-profile-key="cm"').replace('Größe in cm','Körpergröße in cm')
function prepareProfile(){
 // Beschriftung, Reihenfolge und Werte aus dem gemeinsam gepflegten Eingabeformular beziehen.
 for(const k of ['sex','activity']){
  const sel=$(k)
  if(sel?.tagName!=='SELECT')continue
  const label=sel.closest('label')
  label.outerHTML=choices(label.firstChild.textContent,k,[...sel.options].map(o=>[o.value,o.text]),sel.value,true)
 }
}

const ironChoice=()=>pick('Bezugsgruppe für Eisen','iron',['Noch offen','Menstruation','Postmenopause','Keine Menstruation vor der Menopause','Nach einer Geburt'],p.iron)
const phytateOptions=['Unbekannt','Niedrig','Mittel','Hoch']
const phytateLevels=()=>`<p>Wie isst du an einem typischen Tag? Phytat bindet Zink und kann die Aufnahme im Darm verringern.</p>
 <ul class="znLevels">${[
 'Wenig Vollkorn und Hülsenfrüchte, überwiegend tierisches Eiweiß.',
 'Mischkost mit Vollkorn und Hülsenfrüchten oder pflanzliche Kost mit viel Sauerteigbrot.',
 'Viele Hülsenfrüchte und viel ungekeimtes, unfermentiertes Vollkorn, kaum tierisches Eiweiß.'
 ].map((text,j)=>`<li><b>${phytateOptions[j+1]} · ≈ ${dgePhytateMg[j+1]} mg/Tag</b> · ${text}</li>`).join('')}</ul>
 <p>Das sind Beispielmengen für Phytat pro Tag. Die Übergänge sind fließend. Bei hoher Zufuhr kann dein Darm auch weniger pflanzliches Eisen aufnehmen. Durch Einweichen oder Sauerteig kann der Phytatgehalt sinken. Vitamin C zum Essen hilft dir, pflanzliches Eisen aufzunehmen. ${cite('zinc')} · ${cite('znFAQ')}</p>`
const phytateChoice=()=>pick('Phytatzufuhr','phytate',phytateOptions,p.phytate)+`<div class="small">${phytateLevels()}</div>`
function targetChoices(){
 if(phaseAllowed(p))return `<section class="health"><h3>Zink</h3>${phytateChoice()}</section>`
 if(unavailable()||!valid())return ''
 return `<section class="health"><h3>${!p.sex&&p.age<65?'Eisen und Zink':'Zink'}</h3><p class="small">Wenn du die Bezugsgruppe oder die Phytatzufuhr nicht kennst, lass die jeweilige Auswahl offen. Dann zeigt der Atlas für diese Zeile kein persönliches Ziel.</p>${!p.sex&&p.age<65?ironChoice():''}${phytateChoice()}</section>`
}

// In der Wochenansicht zeigt die Fußzeile den ausgewählten Tag. Die Analyse bildet das Mittel.
function entrySummary(){
 if(manual)return invalidManual().length?'Bitte Eingaben prüfen':manualSummary()
 const items=current()[day]
 const label=week?days[day]+' · ':''
 if(items.some(([k,g])=>g==null||g<0||g>(isSalt(k)?100:5000)))return label+'Bitte Mengen prüfen'
 if(!hasFood(items))return label+(hasSuppAt(day)?'Nur Präparate · Essen offen':'Noch keine Lebensmittel')
 const s=sum(items.filter(([,g])=>g>0),1)
 return [3,4,5,6].map(i=>{
  const partial=amount(s,i).status==='Teilsumme'
  return `<span>${i===3?label+(partialAt(day)?'Bisher · ':''):''}${rowName(i)} <b>${shownAmount(s,i)}</b>${partial?' (Teilsumme)':''}</span>`
 }).join('')
}
function updateEntrySummary(){
 const guide=document.querySelector('#viewGuide > span')
 if(guide)guide.textContent=guidance[manual?'naehrwerte':'erfassen']
 $('context').textContent=headline()
 $('entryTotal').innerHTML=entrySummary()
 if($('entryParts'))$('entryParts').innerHTML=modelSummary(true)
}
// Auf kleinen Bildschirmen sitzt die Tagesübersicht oberhalb der Eingabe.
// So konkurrieren die Aktionsleiste und die Navigation nicht am unteren Bildschirmrand.
function placeEntrySummary(){
 const entry=$('entryPage')
 if(!entry)return
 const grid=entry.querySelector('.entryGrid'),foot=entry.querySelector('.entryFoot')
 const compact=matchMedia('(max-width:740px) and (min-height:490px)').matches
 const focus=foot.contains(document.activeElement)?document.activeElement:null
 if(compact&&grid.previousElementSibling!==foot)grid.before(foot)
 if(!compact&&grid.nextElementSibling!==foot)grid.after(foot)
 if(focus&&document.activeElement!==focus)focus.focus({preventScroll:true})
}
function record(){
 const analyse=jump('analyse','Zur Analyse '+icon('go'),'btn main')
 return `<div id="entryPage" class="wrap entryPage">
 <div class="entryTitle"><h1>Ernährung erfassen</h1>${analyse}</div>
 <div class="entryOrigin"><span id="context">${headline()}</span>${fileTools(true)}</div>
 <p id="fileResult" class="small" role="status"></p>
 <div class="entryGrid"><section id="meal" aria-label="Ernährungsprotokoll">${table()}</section>${profile()}</div>
 <div class="entryFoot"><div id="undoRow" role="status"></div><div class="entryBar"><div id="entryTotal" role="status" aria-atomic="true">${entrySummary()}</div>
 <button class="none profileShortcut" data-profile-jump="dayProfile">Profil ↓</button>${analyse}</div></div>
 <div class="spread little"><button class="none" data-act="reset">Alles zurücksetzen</button><button class="none" data-profile-jump="entryPage">Nach oben ↑</button></div>
 <section id="entryEnd">${entryEnd()}</section></div>`
}

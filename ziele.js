// Das Ziel gehört zur Ansicht. Es verändert weder Profil noch Lebensmittelliste.
let focusGoal='bedarf',compareGoals=false,regularStrength=false
const goalNames={bedarf:'Bedarf decken',muskel:'Muskelaufbau'}
const muscleFocus=()=>focusGoal==='muskel'
function goalSources(i,cal){
 const rs=refs(i,cal)
 if(i!==4||muscleFocus()||rs[0]?.k!=='sport')return rs
 // Bei viel Training bleiben beide Aussagen zugänglich. Die erste ist der Hauptvergleich.
 return [...rs.slice(1),rs[0]]
}
function showGoalSource(i,o,j){
 if(i===4&&compareGoals&&['protein','sport'].includes(o.k))return true
 return visibleReference(o,j,moreOpen(i))
}
const canCompareProtein=()=>suitable()&&!conflictFor(4)&&refs(4,0).some(o=>o.k==='protein'&&['point','est'].includes(o.t))
const strengthGuide=()=>p.age<65&&muscleFocus()&&regularStrength&&canCompareProtein()
const strengthFactor=1.6
const strengthAmount=()=>`≈ ${fmt(p.kg*strengthFactor,0)} g`
function strengthInfo(inRow=false){
 return `${inRow?'<h3>Eiweiß beim Krafttraining</h3>':'<h2>Eiweiß beim Krafttraining</h2>'}
 <p>${thumb} <strong>Meine Einschätzung</strong> · Bei regelmäßigem Krafttraining orientiere ich mich an etwa 1,6 g Eiweiß je Kilogramm Körpergewicht am Tag.</p>
 <p>${fmt(p.kg,3)} kg × 1,6 g/kg <strong>${strengthAmount()} pro Tag</strong>. Dazu zählt das gesamte Eiweiß aus Essen und Getränken.</p>
 <p>Wie viel dir persönlich am meisten bringt, ist unklar. Du musst diese Menge nicht genau treffen. Sie ist auch keine Obergrenze.</p>
 ${expert?muscleDetails():''}${jump('protein-sport',expert?'Zum Sportvergleich':'Mehr über Training und Eiweiß','btn')}`
}
function goalComparison(){
 const rs=refs(4,0)
 const general=rs.find(o=>o.k==='protein'&&['point','est'].includes(o.t))
 const sport=rs.find(o=>o.k==='sport')
 if(conflictFor(4)||!suitable()||!general){
  const reason=conflictFor(4)?'Die Empfehlungen widersprechen sich. Bitte kläre die Proteinmenge ärztlich.':
   p.lowIntake?'Die persönlichen Ziele bleiben ausgesetzt.':
   p.stage||clinicalHold(p)||p.diabetes?'Bei deinen Angaben ist eine individuelle Planung wichtig.':
   'Für dein Gewicht kann ich die Spanne für Sport nicht zuverlässig berechnen.'
  return `<p>${reason} Die Auswahl „Muskelaufbau“ ändert deine bisherigen Vergleichswerte nicht.</p>`
 }
 const card=(id,title,body)=>`<div class="goalOption ${id===focusGoal?'primaryGoal':''}"><strong>${title}</strong><span>${body}</span></div>`
 const base=card('bedarf','Bedarf decken',`${fmtRef(general,4)} Eiweiß am Tag · ${general.t==='est'?'Schätzwert ab 65 Jahren':'allgemeine Empfehlung für deine Altersgruppe'}`)
 const muscle=card('muskel','Muskelaufbau',p.age>=65?seniorSportText():sport?`${fmtRef(sport,4)} Eiweiß am Tag · Bereich für mehr als fünf Stunden Training pro Woche`:'Bis fünf Stunden Sport pro Woche gilt die allgemeine Empfehlung.')
 return `<div class="goalPair">${base}${muscle}</div><p>${sport?'Wo du im Bereich liegst, hängt von Art und Umfang deines Trainings ab. Die obere Zahl ist kein Ziel für alle.':'Dein Wunsch, Muskeln aufzubauen, erhöht den berechneten Bedarf allein noch nicht.'} ${jump('erfassen','Training angeben')} · ${jump('protein-sport','Warum diese Werte?')}</p>`
}
function goalControls(){
 const canPlan=canCompareProtein()
 const strength=p.age<65&&muscleFocus()&&canPlan?`<label class="strengthChoice"><input id="regularStrength" type="checkbox" autocomplete="off" ${regularStrength?'checked':''}>Ich mache regelmäßig Krafttraining</label>`:''
 const hint=strengthGuide()?`<p class="strengthHint">${thumb} <strong>Meine Einschätzung · ${strengthAmount()} Eiweiß am Tag</strong> (1,6 g/kg). Wie viel für dich optimal ist, bleibt unsicher.</p>`:''
 const note=p.age>=65&&canPlan&&!compareGoals&&(muscleFocus()||highTraining(p))?'<p>'+seniorSportText()+'</p>':compareGoals||muscleFocus()&&!canPlan?goalComparison():muscleFocus()?
  `<p>${highTraining(p)?'Für dein Training siehst du die Proteinspanne der DGE. Die obere Zahl ist kein Ziel für alle.':'Bis fünf Stunden Sport pro Woche bleibt die allgemeine Proteinempfehlung bestehen.'} ${jump('erfassen','Training angeben')} · ${jump('protein-sport','Mehr erfahren')}</p>`:
  highTraining(p)&&canPlan?'<p>Bei mehr als fünf Stunden Training pro Woche gibt es eine eigene Proteinempfehlung. Wähle „Ziele vergleichen“, um beide zu sehen.</p>':''
 return `<section class="goalChooser" aria-label="Persönliches Ziel">
 <div class="goalButtons"><strong>Mein Ziel</strong><div class="switch" role="group" aria-label="Hauptziel">
 ${Object.entries(goalNames).map(([id,title])=>`<button type="button" data-focus-goal="${id}" aria-pressed="${focusGoal===id}">${title}</button>`).join('')}
 </div><button type="button" class="none" data-goal-compare="1" aria-expanded="${compareGoals}" aria-controls="goalCompare">${compareGoals?'Zielvergleich schließen':'Ziele vergleichen'}</button></div>
 ${strength}<div id="goalCompare" aria-live="polite">${hint}${note}</div></section>`
}
function goalOrder(ids){
 return muscleFocus()&&ids.includes(4)&&suitable()&&!conflictFor(4)?[4,...ids.filter(i=>i!==4)]:ids
}
function muscleDetails(){
 return `<p>Beim Muskelaufbau ist regelmäßiges Krafttraining entscheidend. Eine Auswertung von 49 Studien mit gesunden Erwachsenen im Krafttraining fand oberhalb von etwa 1,6 g Protein pro Kilogramm Körpergewicht am Tag im Durchschnitt keinen klaren Zusatznutzen für den Aufbau fettfreier Körpermasse. Die Schätzung ist unsicher. Zur fettfreien Masse gehören neben Muskeln auch Wasser und andere Gewebe.</p>
 <p class="small">Ich nutze rund 1,6 g/kg als grobe Orientierung bei regelmäßigem Krafttraining. Die Studien zeigen keine genaue Grenze für dich persönlich. ${cite('study')} · ${cite('sport')}</p>`
}

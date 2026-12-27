// Entwurf nur im Arbeitsspeicher. Keine automatische Übernahme von Profil oder Mahlzeiten.
let questionDraft=''
const questionRecipient='likelihood@engert.me'
function questionBox(){
 return `<section class="faqArea askBox" id="askQuestion">
 ${faqHeading(5)}
 <p>Schreib mir, wenn dir ein Fehler auffällt, etwas unklar bleibt oder du eine Anregung hast. Ich lese alle Rückmeldungen und prüfe, ob ich sie hier aufnehmen kann.</p>
 <label for="readerQuestion">Deine Rückmeldung</label>
 <textarea id="readerQuestion" rows="4" autocomplete="off" aria-describedby="askPrivacy askMail questionFeedback" placeholder="Auf welcher Seite ist dir etwas aufgefallen? Was möchtest du wissen?"></textarea>
 <p class="small" id="askPrivacy">Bitte keine Namen, Befunde oder persönlichen Gesundheitsdaten eintragen. Hier ist keine individuelle medizinische Beratung möglich.</p>
 <div class="flex"><button type="button" class="btn main" data-question="mail">E-Mail vorbereiten ${icon('go')}</button>
 <button type="button" class="link" data-question="copy">Text kopieren</button>
 <button type="button" class="link" data-question="clear">Leeren</button></div>
 <p id="questionFeedback" role="status"></p>
 <p class="small" id="askMail">Du prüfst und sendest deine Rückmeldung in deinem Mailprogramm. Der Atlas fügt keine Profildaten hinzu. Falls sich kein Programm öffnet, kopiere den Text in eine E-Mail an <b>${questionRecipient}</b>.</p></section>`
}
function questionMail(text){
 const body=Array.from(text.trim(),c=>c.length===1&&/[\uD800-\uDFFF]/.test(c)?'�':c).join('').replace(/\r\n?|\n/g,'\r\n')
 const address='mailto:'+questionRecipient+'?subject='+encodeURIComponent('Rückmeldung zum Nährstoffatlas')
 if(!body)return null
 const url=address+'&body='+encodeURIComponent(body)
 // Sehr lange Links werden von manchen Mailprogrammen abgeschnitten.
 return {url,address,long:url.length>1800}
}
async function questionAction(action){
 const field=$('readerQuestion'),message=$('questionFeedback')
 if(action==='clear'){
  questionDraft=field.value=''
  field.removeAttribute('aria-invalid')
  message.textContent='Entwurf geleert.'
  field.focus()
  return
 }
 const text=field.value.trim(),mail=questionMail(text)
 if(!mail){
  field.setAttribute('aria-invalid','true')
  message.textContent='Bitte schreib zuerst deine Rückmeldung.'
  field.focus()
  return
 }
 if(action==='copy'){
  try{
   await navigator.clipboard.writeText(text)
   message.textContent='Rückmeldung kopiert. Du kannst sie jetzt in deine E-Mail einfügen.'
  }catch{
   field.focus()
   field.select()
   message.textContent='Der Text ist markiert. Wähle „Kopieren“ und füge ihn in deine E-Mail ein.'
  }
  return
 }
 if(mail.long){
  field.focus()
  field.select()
  message.textContent='Für eine lange Rückmeldung ist Kopieren zuverlässiger. Kopiere den vollständigen Text und füge ihn in die E-Mail ein. '
  const link=document.createElement('a')
  link.href=mail.address
  link.textContent='E-Mail ohne Text öffnen'
  message.append(link)
  return
 }
 message.textContent='Erst im Mailprogramm auf „Senden“ tippen. Dein Entwurf bleibt hier erhalten.'
 const a=document.createElement('a')
 a.href=mail.url
 a.click()
}

// Nur das öffentliche Quellenverzeichnis liefert den Bezug. Keine abgeleiteten Profilwerte,
// Zeitwahl, Suchbegriffe, aktuellen URLs oder Daten aus dem Dialog in die Nachricht übernehmen.
function sourceReportButton(url,title,at=''){
 return `<button type="button" class="reportSource" data-report-url="${safe(url)}" data-report-at="${safe(at)}" aria-expanded="false" aria-label="Hinweis zur Quelle · ${safe(title)}">Hinweis zur Quelle</button>`
}
function sourceReportText(url,at=''){
 const location=at&&timeLibrary().find(e=>e.url===url&&e.at===at)
 const item=location||sourceLibrary().find(e=>e.url===url)
 if(!item)return null
 const fields=['Hinweis zum Nährstoffatlas · Version '+atlasVersion,item.label||item.title]
 if(location)fields.push(location.at)
 if(url===BLSStand.url)fields.push(BLSStand.id)
 return [...fields,item.url].join('\n')
}
function closeSourceReport(focus=false){
 const current=$('sourceReport')
 if(!current)return
 const b=current.previousElementSibling
 current.remove()
 b?.setAttribute('aria-expanded','false')
 if(focus)b?.focus()
}
function sourceReport(button){
 const opened=button.getAttribute('aria-expanded')==='true'
 closeSourceReport()
 if(opened)return
 const text=sourceReportText(button.dataset.reportUrl,button.dataset.reportAt)
 if(!text)return
 button.insertAdjacentHTML('afterend',`<section class="sourceReport" id="sourceReport" aria-label="Hinweis zur Quelle">
 <label for="sourceNote">Was ist dir aufgefallen?</label>
 <textarea id="sourceNote" rows="3" maxlength="1600" autocomplete="off" aria-describedby="reportSafety"></textarea>
 <p class="small" id="reportSafety">Bitte keine Namen, Befunde oder Gesundheitsdaten eintragen. Du entscheidest im Mailprogramm, ob du den Hinweis abschickst.</p>
 <strong>Vorschau an ${questionRecipient}</strong><p id="sourcePreview"></p>
 <div class="flex"><button type="button" class="btn main" data-report-action="mail">Mailprogramm öffnen</button>
 <button type="button" class="none" data-report-action="copy">Text kopieren</button>
 <button type="button" class="none" data-report-action="cancel">Abbrechen</button></div><p role="status" id="sourceMessage"></p></section>`)
 button.setAttribute('aria-expanded','true')
 $('sourcePreview').textContent=text
 $('sourceNote').focus()
}
function updateSourceReport(){
 const el=$('sourceNote'),button=$('sourceReport').previousElementSibling
 const line=sourceReportText(button.dataset.reportUrl,button.dataset.reportAt)
 if(!line)return closeSourceReport()
 $('sourcePreview').textContent=line+(el.value.trim()?'\n\n'+el.value.trim():'')
 $('sourceMessage').textContent=''
 el.removeAttribute('aria-invalid')
}
async function sourceReportAction(key){
 if(key==='cancel')return closeSourceReport(true)
 const field=$('sourceNote'),message=$('sourceMessage')
 updateSourceReport()
 if(!field.value.trim()){
  message.textContent='Ergänze bitte einen kurzen Hinweis.'
  field.setAttribute('aria-invalid','true')
  field.focus()
  return
 }
 const text=$('sourcePreview').textContent
 if(key==='copy'){
  try{await navigator.clipboard.writeText(text);message.textContent='Hinweis kopiert.'}
  catch{message.textContent='Bitte markiere und kopiere den Text der Vorschau.'}
  return
 }
 const mail=questionMail(text)
 if(mail.long){message.textContent='Die Nachricht ist zu lang für einen sicheren Mail-Link. Kopiere die Vorschau in eine E-Mail.';return}
 location.href=mail.url
}

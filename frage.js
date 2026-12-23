// Entwurf nur im Arbeitsspeicher. Keine automatische Übernahme von Profil oder Mahlzeiten.
let questionDraft=''
const questionRecipient='likelihood@engert.me'
function questionBox(){
 return `<section class="faqArea askBox" id="askQuestion">
 <h2>Hast du einen Fehler gefunden oder fehlt eine Frage?</h2>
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
 const body=text.trim().replace(/\r\n?|\n/g,'\r\n')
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

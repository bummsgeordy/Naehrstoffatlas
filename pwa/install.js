// Anwendungsdaten bleiben flüchtig. Der Worker erhält nur Steuerbefehle.
function setupOffline(){
 const file=location.protocol==='file:'
 const sw=!file&&window.isSecureContext&&navigator.serviceWorker
 let reg,offer,refresh=false,versionChanged=false,previous=sw?.controller,checking=false
 const appMode=window.matchMedia?.('(display-mode: standalone), (display-mode: minimal-ui), (display-mode: window-controls-overlay)')
 let installed=!!navigator.standalone||!!appMode?.matches||document.referrer.startsWith('android-app://')
 const hint=$('installHint')
 const dismiss=()=>{if(hint.open)hint.close()}
 function invite(){
  if(!sw||installed||window.top!==window||location.hash==='#app'||$('overlay').open||!hint.showModal||hint.open)return
  // Nur eine boolesche Anzeigeeinstellung, unabhängig von App-Version und Profil.
  if(!firstInstallVisit(window))return
  hint.innerHTML=firstInstallHint()
  $('dismissInstall').onclick=dismiss
  hint.querySelector('a').onclick=dismiss
  hint.showModal()
  buttons()
 }
 appMode?.addEventListener?.('change',()=>{installed=appMode.matches;if(installed)dismiss();buttons()})
 window.addEventListener('hashchange',dismiss)
 let lastCheck=Date.now(),failed=false,incomplete=false
 const feedback=text=>{if($('appFeedback'))$('appFeedback').textContent=text}
 const status=(title,text)=>{
  if(!$('offlineHeading'))return
  $('offlineHeading').textContent=title
  $('offlineDetail').textContent=text
 }
 const available=()=>!!reg?.waiting||versionChanged
 function buttons(){
  if($('nativeInstall'))$('nativeInstall').hidden=!offer||installed
  if(!$('installApp'))return
  $('installApp').hidden=!offer||installed
  $('appInstructions').hidden=installed||file
  $('checkApp').hidden=!sw
  $('showUpdate').hidden=!available()
 }
 async function offlineInfo(){
  if(!$('offlineHeading'))return
  buttons()
  if(file)return status('Lokale Einzeldatei','Die Berechnung funktioniert ohne Netz. Öffne den Atlas im Browser über https://naehrstoffatlas.engert.me/ für Installation und Updates.')
  if(!sw)return status('Offlinebetrieb nicht verfügbar','Bitte die Website über HTTPS mit einem Browser öffnen, der Service Worker unterstützt.')
  if(!reg?.active || reg.active.state!=='activated'){
   if(failed)return status('Noch nicht offline bereit','Bitte die Verbindung und den freien Gerätespeicher prüfen und erneut versuchen.')
   return
  }
  const worker=reg.active
  const channel=new MessageChannel()
  const info=await new Promise(resolve=>{
   const timer=setTimeout(()=>resolve(null),12000)
   channel.port1.onmessage=e=>{clearTimeout(timer);resolve(e.data)}
   try{worker.postMessage('STATUS',[channel.port2])}catch{clearTimeout(timer);resolve(null)}
  })
  channel.port1.close()
  if(reg.active!==worker)return
  incomplete=!!info&&(!info.cache||!info.db)
  if(!info?.cache&&!info?.db)return status('Offlinebetrieb nicht bestätigt','Bitte mit Internetverbindung erneut auf Updates prüfen. Falls nötig, gib Speicher auf dem Gerät frei.')
  status('Offline bereit',(installed?'App':'Browser')+' · '+(info.cache&&info.db?'Zwei vollständige Kopien sind geprüft.':'Eine vollständige Kopie ist geprüft.')+' Die öffentlichen Inhalte sind auf diesem Gerät verfügbar.')
 }
 function updateNotice(){
  $('appUpdate').hidden=false
  buttons()
  feedback('Eine neue Version ist verfügbar.')
 }
 $('laterApp').onclick=()=>{$('appUpdate').hidden=true;$('page').focus({preventScroll:true})}
 $('restartApp').onclick=()=>{
  if(!reg?.waiting||versionChanged)return location.reload()
  refresh=true
  reg.waiting.postMessage('ACTIVATE')
 }
 function watch(worker){
  if(!worker)return
  const state=()=>{
   if(worker.state==='installed'&&sw.controller)updateNotice()
   if(worker.state==='redundant'){
    failed=true
    feedback('Aktualisierung fehlgeschlagen. Prüfe die Internetverbindung und versuche es später erneut.')
    offlineInfo()
   }
   if(worker.state==='activated'){failed=false;offlineInfo()}
  }
  worker.addEventListener('statechange',state)
  state()
 }
 async function check(manual){
  if(!sw||checking)return
  checking=true
  lastCheck=Date.now()
  if(manual)feedback('Suche nach einer neuen Version …')
  try{
   if(!reg){
    reg=await sw.register('./sw.js',{scope:'./',updateViaCache:'none'})
    reg.addEventListener('updatefound',()=>watch(reg.installing))
    watch(reg.installing)
    sw.ready.then(offlineInfo)
   }else await reg.update()
   if(incomplete&&manual&&reg.active&&!reg.installing&&!available()){
    const ch=new MessageChannel()
    await new Promise(resolve=>{
     const timer=setTimeout(resolve,12000)
     ch.port1.onmessage=()=>{clearTimeout(timer);resolve()}
     reg.active.postMessage('REPAIR',[ch.port2])
    })
    ch.port1.close()
   }
   if(available())updateNotice()
   else if(manual)feedback(reg.installing?'Die App wird aktualisiert.':'Die App ist aktuell.')
  }catch{
   failed=true
   if(manual)feedback('Die Aktualisierung ist derzeit nicht erreichbar.')
  }finally{checking=false;offlineInfo()}
 }
 document.addEventListener('click',async e=>{
  if(e.target.id==='checkApp')check(true)
  if(e.target.id==='showUpdate'){updateNotice();$('restartApp').focus()}
  if(['installApp','nativeInstall'].includes(e.target.id)&&offer){
   const event=offer
   offer=null
   buttons()
   try{await event.prompt();dismiss()}catch{feedback('Verwende bitte das Installationsmenü deines Browsers.')}
  }
 })
 window.addEventListener('hashchange',offlineInfo)
 window.addEventListener('pageshow',offlineInfo)
 window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();offer=e;buttons()})
 window.addEventListener('appinstalled',()=>{installed=true;offer=null;dismiss();buttons();feedback('Die App wurde installiert.')})
 if(!sw){offlineInfo();return}
 // Die Begrüßung bleibt beim Erstbesuch frei. Erst nach dem ersten Schritt einladen.
 if(active==='start')window.addEventListener('hashchange',invite,{once:true})
 else invite()
 sw.addEventListener('controllerchange',()=>{
  if(refresh)return location.reload()
  if(previous&&previous!==sw.controller){versionChanged=true;updateNotice()}
  previous=sw.controller
  offlineInfo()
 })
 if(installed&&navigator.storage?.persist)navigator.storage.persist().catch(()=>{})
 document.addEventListener('visibilitychange',()=>{
  if(!document.hidden&&Date.now()-lastCheck>3600000)check(false)
 })
 window.addEventListener('online',()=>check(false))
 check(false)
}
setupOffline()

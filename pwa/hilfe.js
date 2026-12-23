function appPage(){
 return `<article class="read article caseProtein"><h1>App installieren und offline nutzen</h1>
 <p>Du kannst den Nährstoffatlas wie eine App öffnen. Die Lebensmittelsuche, die Berechnungen und alle Lehrbeispiele funktionieren nach dem ersten vollständigen Laden auch ohne Netz.</p>
 <section class="offlineCard"><h2 id="offlineHeading">Offlinebetrieb wird geprüft …</h2>
 <p id="offlineDetail" role="status">Bitte für den ersten Start mit dem Internet verbinden.</p>
 <div class="flex"><button id="installApp" class="btn main" hidden>App installieren</button><button class="link" id="checkApp" hidden>Auf Updates prüfen</button><button class="link" id="showUpdate" hidden>Update anzeigen</button></div>
 <p class="small" role="status" id="appFeedback"></p></section>
 <div id="appInstructions">
 <h2>iPhone und iPad</h2>
 <p>Öffne diese Seite in Safari. Tippe auf „Teilen“ und dann auf „Zum Home-Bildschirm“. Aktiviere „Als Web-App öffnen“, falls diese Option erscheint, und tippe auf „Hinzufügen“.</p>
 <h2 class="gap">Android und Computer</h2>
 <p>Wähle im Browsermenü „App installieren“ oder „Zum Startbildschirm hinzufügen“. Auf dem Mac gibt es in Safari „Ablage“ → „Zum Dock hinzufügen“. Die verfügbaren Optionen hängen vom Browser ab.</p>
 </div>
 <h2 class="gap">Vor dem ersten Einsatz ohne Netz</h2>
 <p>Öffne den Atlas über das neue Symbol bei bestehender Internetverbindung. Rufe hier „App &amp; Offlinebetrieb“ auf und warte auf „Offline bereit“. Ein Browser und die installierte App können getrennte Speicher verwenden.</p>
 <p>Das Gerät kann die Dateien bei Platzmangel löschen. Öffne den Atlas dann erneut mit Internetverbindung. Für externe Quellen und Foodie brauchst du weiterhin Netz.</p>
 <h2 class="gap">Was bleibt gespeichert?</h2>
 <p>Für den Offlinebetrieb speichert die App öffentliche Dateien einschließlich der Lebensmitteltabelle. Eine lokale Einstellung merkt sich, ob der Installationshinweis schon erschienen ist. Profil und Mahlzeiten bleiben im Arbeitsspeicher. Wenn du neu lädst oder das Gerät die App beendet, gehen die Eingaben verloren. Unter „Ernährung erfassen“ kannst du dein Protokoll vorher als Datei sichern und später wieder öffnen. Die unverschlüsselte Datei enthält auch Gesundheitsangaben. Speichere sie an einem privaten Ort.</p>
 <div class="detailLinks">${jump('info','Über den Atlas und Datenschutz')}${jump('erfassen','Ernährung erfassen')}</div></article>`
}

function installSteps(agent,touch){
 if(/iPhone|iPad|iPod/.test(agent)||/Macintosh/.test(agent)&&touch>1)return ['iPhone und iPad','Öffne diese Seite in Safari und tippe auf „Teilen“.','Wähle „Zum Home-Bildschirm“. Fehlt der Eintrag, schau unter „Aktionen bearbeiten“ nach.','Aktiviere gegebenenfalls „Als Web-App öffnen“ und tippe auf „Hinzufügen“.']
 if(/Android/.test(agent))return ['Android','Öffne das Browsermenü ⋮.','Wähle „App installieren“ oder „Zum Startbildschirm hinzufügen“ und bestätige die Installation.']
 if(/Macintosh/.test(agent)&&/Safari/.test(agent)&&!/Chrome|Chromium|Edg/.test(agent))return ['Safari auf dem Mac','Wähle im Menü „Ablage“ den Eintrag „Zum Dock hinzufügen“.','Bestätige mit „Hinzufügen“.']
 return ['Am Computer','Klicke in Chrome oder Edge auf das Installationssymbol in der Adressleiste oder wähle im Menü „Seite als App installieren“.','Fehlt die Option, kannst du den Atlas weiterhin im Browser nutzen.']
}
function firstInstallHint(){
 const [platform,...steps]=installSteps(navigator.userAgent,navigator.maxTouchPoints)
 return `<h2 id="hintTitle">Nährstoffatlas als App?</h2>
 <p>Öffne den Atlas direkt über ein eigenes Symbol und nutze die Analyse auch ohne Netz.</p>
 <strong>${platform}</strong><ol>${steps.map(step=>`<li>${step}</li>`).join('')}</ol>
 <p class="small">Öffne die App einmal online. Unter „App &amp; Offlinebetrieb“ im Fußbereich kannst du später die Anleitung und den Speicherstatus aufrufen. Deine Eingaben bleiben im Tab, bis du sie selbst als Datei sicherst.</p>
 <div class="flex"><button id="nativeInstall" class="btn main" hidden>App installieren</button><button id="dismissInstall" class="btn" autofocus>Im Browser fortfahren</button></div>
 <a href="#app" class="small">Anleitung und Offline-Status</a>`
}

function firstInstallVisit(browser){
 const key='naehrstoffatlas-install-hint'
 for(const kind of ['localStorage','sessionStorage']){
  try{
   const store=browser[kind]
   if(store.getItem(key))return false
   store.setItem(key,'1')
   return true
  }catch{}
 }
 return false
}

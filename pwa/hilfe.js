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
 <p>Die App speichert ausschließlich öffentliche Dateien einschließlich der Lebensmitteltabelle. Profil und Mahlzeiten bleiben im Arbeitsspeicher. Wenn du neu lädst oder das Gerät die App beendet, gehen die Eingaben verloren. Sichere bei Bedarf vorher die Auswertung als CSV.</p>
 <div class="detailLinks">${jump('info','Über den Atlas und Datenschutz')}${jump('erfassen','Ernährung erfassen')}</div></article>`
}

// Eingebettete Grafiken. Nur eine bewusste Auswahl öffnet Foodie.
const foodieIntro=()=>`<aside class="wrap foodieSpot" aria-labelledby="foodieTitle">
 <img width="58" height="58" src="%%foodie.svg%%" alt="">
 <div><h2 id="foodieTitle">Was koche ich heute?</h2>
 <p>In meinem Kochbuch <strong>Foodie</strong> findest du Rezepte für den Alltag und siehst, welche Lebensmittel dir bestimmte Nährstoffe liefern.</p>
 <div class="detailLinks">${link('https://foodie.engert.me/alltag-kochbuch.html','Rezepte entdecken')}${link('https://foodie.engert.me/gesundheit-naehrstoffquellen.html','Lebensmittel nach Nährstoff finden')}</div></div></aside>`
const islandSrc='%%materia.webp%%'
const materiaProfile=()=>`<section class="directory" id="materiaProfile">
 <div class="materiaHeader"><img width="60" height="60" src="%%materia.svg%%" alt=""><div><h2>Materia</h2><strong>Eine Datenbasis für den Nährstoffatlas und Foodie</strong></div></div>
 <div class="materiaPair"><div><p>Eine ${jump('kalium','Portion Banane von 160 g')} liefert ${estimate(Materia.contribution(160,ensureFood(catalog.codes.F503100)[30]),30)} Kalium. Für deine Portion im Atlas und ein Rezept bei ${link('https://foodie.engert.me/','Foodie')} nutze ich dieselben Nährwerte und denselben Rechenweg. <b>Materia</b> rechnet die Angaben pro 100 g auf deine Menge um.</p>
 <p>Als Grundlage verwende ich offene Daten des Max Rubner-Instituts. Der <b>Bundeslebensmittelschlüssel 4.0</b> enthält Angaben zu 7.140 Lebensmitteln. Für Foodie verwende ich eine Auswahl daraus. Fehlt für ein Lebensmittel ein Wert, bleibt dieser Beitrag offen.</p>
 <p>Deine Einträge bleiben hier im Browser. Beim Wechsel zu Foodie werden weder dein Profil noch deine Mahlzeiten übertragen.</p></div>
 <figure><a class="toIsland" href="#mako" aria-label="Besuche den Einsiedlerkrebs in der Inselküche"><img width="960" height="640" src="${islandSrc}" loading="lazy" alt="Auf einer Insel leuchtet eine grüne Kugel über einem aufgeschlagenen Buch und einem Kochtopf. Ein Krebs betrachtet eine Erbse durch eine Lupe."></a><figcaption>Für die Erbsenzählerei habe ich Verstärkung.</figcaption></figure></div>
 <a class="makoLink" href="#mako"><img src="%%mako.svg%%" width="48" height="48" alt=""><span><b>Mako · die Energie hinter Materia</b><br>So nenne ich den Rechenvorgang in Materia. Besuch die Inselküche →</span></a>
 <p class="small">Max Rubner-Institut (2025) · ${link('https://doi.org/10.25826/Data20251217-134202-0','Bundeslebensmittelschlüssel 4.0')} · ${link('https://blsdb.de/download','Offene Daten')} · ${link('https://creativecommons.org/licenses/by/4.0/deed.de','CC BY 4.0')}. Für die Offline-Nutzung habe ich die Daten aufbereitet und die Einheiten vereinheitlicht.</p></section>`
const iomGuide=()=>jump('iom','Institute of Medicine (IOM) · Referenzwerte für die USA und Kanada')
const iomProfile=()=>`<section class="directory" id="iomProfile"><h2>Was bedeutet IOM?</h2>
 <p><b>IOM</b> steht für <b>Institute of Medicine</b>. Es hat viele der gemeinsamen Nährstoffreferenzwerte für die USA und Kanada erarbeitet, die <i>Dietary Reference Intakes</i> (DRI). Seit 2015 heißt es <b>National Academy of Medicine</b>. ${cite('iomHistory')}</p>
 <p>Eine <b>RDA</b> ist die empfohlene Tageszufuhr für fast alle gesunden Menschen einer Gruppe. Ein <b>EAR</b> deckt rechnerisch den Bedarf der Hälfte. Lässt sich dieser Bedarf nicht sicher genug bestimmen, kann eine angemessene Zufuhr (<b>AI</b>) angegeben werden.</p>
 <p>Beim Phosphor beziehe ich mich auf den IOM-Bericht von 1997. Die neueren Kaliumwerte stammen aus dem Bericht der <b>National Academies of Sciences, Engineering, and Medicine</b> (NASEM) von 2019. Die ${jump('usa','US-Ernährungsleitlinie')} gibt zusätzlich Hinweise für die Auswahl und Planung von Mahlzeiten.</p>
 <div class="detailLinks small">${['iomElements','kpPReport','kpKReport','iomFe','iomB12','b2Iom'].map(cite).join('')}</div></section>`

// Kleine Inselküche ohne eigene Datenhaltung.
const islandReplies=[
 ['Erbse, einzeln','Sie sieht aus wie ein vollständiges Abendessen. Für eine Erbse.'],
 ['Eintrag im Logbuch','„Spur“ bedeutet, dass eine winzige Menge vorhanden ist. „Keine Angabe“ heißt, dass mir der Wert fehlt. Wer beides als null verbucht, darf das Deck schrubben.'],
 ['Wortgefecht am Kai','„Du zählst Erbsen wie ein Buchhalter!“ – „Und du teilst durch null wie ein Pirat. Alles für dich und nichts für die Mannschaft.“']
]
const islandPage=()=>`<article class="wrap island">
 <a href="#materia">← Zurück zu Materia</a>
 <div class="islandIntro"><div>
 <div class="islandTitle"><img width="66" height="66" alt="" src="%%mako.svg%%"><small>Die Energie hinter Materia</small></div>
 <h1>Mako</h1><h2>Aus Mako wird Materia.<br>Aus Materia wird Abendessen.</h2>
 <p>Ich habe die Energie eines ganzen Planeten angezapft, um herauszufinden, wie viel Kalium in einer Banane steckt.</p>
 <p><b>Der nüchterne Teil</b><br>Das ginge auch mit Dreisatz.</p></div>
 <img width="960" height="640" src="${islandSrc}" alt="Eine Inselküche, ein leuchtender Keimling und ein Einsiedlerkrebs mit Lupe"></div>
 <section class="islandGame"><div><small>Inventar · Hafen von Port Ion</small><h2>Was möchtest du tun?</h2>
 ${['Schau an: Erbse','Benutze Lupe mit Erbse','Rede mit dem Krebs'].map((t,j)=>`<button aria-pressed="false" data-island="${j}">${t}</button>`).join('')}</div>
 <div role="status" id="islandAnswer"><small>Am Kai</small><p>Ein Einsiedlerkrebs bewacht die letzte Erbse. Auf seiner Schere steht „Amtlich vereidigter Erbsenzähler“.</p></div></section>
 <p class="islandExit">Mako ist mein Spitzname für den Rechenvorgang in ${jump('materia','Materia')}. Das Wortgefecht ist eine Hommage an Monkey Island. ${link('https://www.square-enix-games.com/en_GB/news/final-fantasy-vii-remake-screenshots','Die Anspielung auf Final Fantasy VII')}</p>
 </article>`
function islandAnswer(button){
 document.querySelectorAll('[data-island]').forEach(el=>el.setAttribute('aria-pressed',String(el===button)))
 const [title,line]=islandReplies[+button.dataset.island]
 $('islandAnswer').querySelector('small').textContent=title
 $('islandAnswer').querySelector('p').textContent=line
}

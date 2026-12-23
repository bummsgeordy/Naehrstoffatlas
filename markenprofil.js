// Eingebettete Grafiken. Nur eine bewusste Auswahl öffnet Foodie.
const foodieIntro=()=>`<aside class="wrap foodieSpot" aria-labelledby="foodieTitle">
 <img width="58" height="58" src="%%foodie.svg%%" alt="">
 <div><h2 id="foodieTitle">Was koche ich heute?</h2>
 <p>In meinem Kochbuch <strong>Foodie</strong> findest du Rezepte für den Alltag und siehst, welche Lebensmittel dir bestimmte Nährstoffe liefern.</p>
 <div class="detailLinks">${link('https://foodie.engert.me/alltag-kochbuch.html','Rezepte entdecken')}${link('https://foodie.engert.me/gesundheit-naehrstoffquellen.html','Lebensmittel nach Nährstoff finden')}</div></div></aside>`
const materiaProfile=()=>`<section class="directory" id="materiaProfile">
 <h2>Materia · eine Datenbasis für den Nährstoffatlas und Foodie</h2>
 <p>Eine ${jump('kalium','Portion Banane von 160 g')} liefert ${estimate(Materia.contribution(160,ensureFood(catalog.codes.F503100)[30]),30)} Kalium. Für deine Portion im Atlas und ein Rezept bei ${link('https://foodie.engert.me/','Foodie')} nutze ich dieselben Nährwerte und denselben Rechenweg. <b>Materia</b> rechnet die Angaben pro 100 g auf deine Menge um.</p>
 <p>Als Grundlage verwende ich offene Daten des Max Rubner-Instituts. Der <b>Bundeslebensmittelschlüssel 4.0</b> enthält Angaben zu 7.140 Lebensmitteln. Für Foodie verwende ich eine Auswahl daraus. Fehlt für ein Lebensmittel ein Wert, bleibt dieser Beitrag offen.</p>
 <p>Deine Einträge bleiben hier im Browser. Beim Wechsel zu Foodie werden weder dein Profil noch deine Mahlzeiten übertragen.</p>
 <p class="small">Max Rubner-Institut (2025) · ${link('https://doi.org/10.25826/Data20251217-134202-0','Bundeslebensmittelschlüssel 4.0')} · ${link('https://blsdb.de/download','Offene Daten')} · ${link('https://creativecommons.org/licenses/by/4.0/deed.de','CC BY 4.0')}. Für die Offline-Nutzung habe ich die Daten aufbereitet und die Einheiten vereinheitlicht.</p></section>`
const iomGuide=()=>jump('iom','Institute of Medicine (IOM) · Referenzwerte für die USA und Kanada')
const iomProfile=()=>`<section class="directory" id="iomProfile"><h2>Was bedeutet IOM?</h2>
 <p><b>IOM</b> steht für <b>Institute of Medicine</b>. Es hat viele der gemeinsamen Nährstoffreferenzwerte für die USA und Kanada erarbeitet, die <i>Dietary Reference Intakes</i> (DRI). Seit 2015 heißt es <b>National Academy of Medicine</b>. ${cite('iomHistory')}</p>
 <p>Eine <b>RDA</b> ist die empfohlene Tageszufuhr für fast alle gesunden Menschen einer Gruppe. Ein <b>EAR</b> deckt rechnerisch den Bedarf der Hälfte. Lässt sich dieser Bedarf nicht sicher genug bestimmen, kann eine angemessene Zufuhr (<b>AI</b>) angegeben werden.</p>
 <p>Beim Phosphor beziehe ich mich auf den IOM-Bericht von 1997. Die neueren Kaliumwerte stammen aus dem Bericht der <b>National Academies of Sciences, Engineering, and Medicine</b> (NASEM) von 2019. Die ${jump('usa','US-Ernährungsleitlinie')} gibt zusätzlich Hinweise für die Auswahl und Planung von Mahlzeiten.</p>
 <div class="detailLinks small">${['iomElements','kpPReport','kpKReport','iomFe','iomB12','b2Iom'].map(cite).join('')}</div></section>`

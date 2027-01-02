// Eingebettete Grafiken. Nur eine bewusste Auswahl öffnet Foodie.
const environmentExample=%%umweltprobe%%
const systemSources={
 systemMap:['Verstraeten 2026 · Methodenübersicht zu Ernährungssystemen','https://doi.org/10.1038/s43016-026-01463-5'],
 systemModel:['Schäfer 2026 · Modell für die deutschen Ernährungsempfehlungen','https://doi.org/10.29219/fnr.v70.13758']
}
Object.assign(src,systemSources)
const materiaProfile=()=>`<section class="directory" id="materiaProfile">
 <div class="materiaHeader"><img width="60" height="60" src="%%materia.svg%%" alt=""><div><h2>Materia</h2><strong>Eine Datenbasis für den Nährstoffatlas und Foodie</strong></div></div>
 <div class="materiaPair"><div><h3>Materia · Was steckt im Lebensmittel?</h3>
 <p>Aus dem offenen Bundeslebensmittelschlüssel (BLS 4.0) bereite ich die Nährwerte je 100 g für den Atlas und ${link('https://foodie.engert.me/','Foodie')} auf. Materia verbindet diese Daten mit gemeinsamen Maßeinheiten und Rechenregeln.</p>
 <p class="small">Beide Projekte verwenden ${BLSStand.id}. Bei 25 g Mandeln sind das rund 64 mg Calcium. Für Eisbergsalat ist der Wert für Phenylalanin noch offen. ${jump('zeitdaten','Welche Lebensmittel betrifft das?')}</p>
 <h3>Mako · Was zeigt dir der Atlas?</h3>
 <p>So nenne ich die interaktive Verarbeitung hier im Browser. Wählst du ${jump('kalium','160 g Banane')}, wird aus dem Kaliumgehalt je 100 g (${estimate(ensureFood(catalog.codes.F503100)[30],30)}) der Beitrag deiner Portion (${estimate(Materia.contribution(160,ensureFood(catalog.codes.F503100)[30]),30)}). Änderst du die Menge, aktualisiert Mako die Tagessumme und den Balken neben deinen Referenzwerten.</p>
 <p class="small">Im Atlas kannst du 7.140 Lebensmittel durchsuchen. Foodie übernimmt für 97 davon je 38 Nährwerte aus Materia und ergänzt eigene Produkte und Rezepte. Fehlende Werte bleiben offen. Deine Eingaben werden nicht an Foodie übertragen.</p></div>
 <figure><img width="960" height="640" src="%%materia.webp%%" loading="lazy" alt="Eine grüne Kugel über einem Buch und einem Kochtopf. Ein Krebs betrachtet eine Erbse durch eine Lupe."><figcaption><img width="29" height="29" src="%%mako.svg%%" alt=""><span><b>Materia</b> liefert die Daten. <b>Mako</b> macht deine Auswahl in der Analyse sichtbar.</span></figcaption></figure></div>
 <h3>Welche Daten verwendet Materia?</h3>
 <dl class="materiaParts">${[['nutrition','Ernährung','Was steckt in deiner Portion?'],['references','Referenzwerte','Womit vergleiche ich deine Zufuhr?'],['environment','Umwelt','Wie entsteht der Fußabdruck?']].map(([key,title,guide])=>`<div><dt>${title}</dt><dd>${guide}<small>Stand ${environmentExample.versions[key]}</small></dd></div>`).join('')}</dl>
 <p class="small">Ich aktualisiere die drei Bereiche getrennt. Neue Umweltzahlen verändern deine Nährstoffanalyse also nicht.</p>
 <div class="materiaTomato"><h3>Wie viel macht der Anbau aus?</h3>
 <p>Bei <b>${environmentExample.grams} g rohen Tomaten</b> entfallen im französischen Modell rund <b>${Math.round(environmentExample.farming*100)} %</b> der Klimawirkung auf den Anbau. Insgesamt sind es rund ${Math.round(environmentExample.total)} g CO₂-Äquivalente. In dieser Einheit lassen sich verschiedene Treibhausgase zusammenfassen.</p>
 <p class="small">Das frühere Modell ergab rund ${Math.round(Number(environmentExample.previous.toPrecision(10)))} g für dieselbe Portion. Die Daten und Annahmen haben sich geändert. Daraus kannst du keinen zeitlichen Anstieg der tatsächlichen Emissionen ablesen.</p>
 <p><b>${link('https://foodie.engert.me/umwelt.html#chain','Die sechs Schritte für diese Tomaten in Foodie vergleichen')}</b></p>
 <p class="small">Französische Umweltagentur ADEME · AGRIBALYSE ${link('https://www.data.gouv.fr/datasets/agribalyse-4','4.0 (Dezember 2026)')} und ${link('https://www.data.gouv.fr/datasets/agribalyse-synthese','3.2 (2024)')} · Modell 20047_1 bis zum Verzehr, auf eine Portion umgerechnet · ${link('https://doc.agribalyse.fr/documentation/utiliser-agribalyse/precautions-et-conditions-dusage','Licence Ouverte')}</p></div>
 <h3>Was bleibt bei den Tomaten offen?</h3>
 <p>Vergleiche gleich große Portionen und achte darauf, welche Schritte die Rechnung umfasst. Endet sie an der Ladenkasse oder erst auf dem Teller? Der Klimawert allein sagt dir weder, ob du dir die Tomaten leisten kannst, noch wie die Menschen bei der Ernte arbeiten.</p>
 <details class="kCites"><summary>Wie untersucht die Forschung solche Zielkonflikte?</summary>
 <p>Eine Übersicht über 125 Arbeiten zeigt, welche Fragen die Forschung untersucht. Viele Studien betrachten eine Momentaufnahme. Wie Preise, Einkauf und Anbau sich über Jahre gegenseitig beeinflussen, bleibt oft offen. Die Suche endete im Februar 2022. Das Team bewertete die Qualität der einzelnen Studien nicht systematisch. ${readingLinks('systemMap')}</p>
 <p>Ein deutsches Forschungsteam spielte 42 Varianten durch. Wenn im Modell allein Gesundheit oder Umwelt zählte, wich der Speiseplan stark von den üblichen Essgewohnheiten ab. Was Menschen tatsächlich gern essen würden, bleibt offen. ${readingLinks('systemModel')}</p>
 </details>
 <h3>Wie weit reicht der deutsche Vergleich?</h3>
 <p>Der Atlas zeigt dir, welche Nährstoffe in deiner Portion stecken. In ${link('https://foodie.engert.me/quellen.html','Foodie')} kannst du auch die Klimawirkung bis zur Ladenkasse vergleichen. Dafür nutzt Materia in Foodie die ${link('https://www.umweltbundesamt.de/system/files/medien/6232/dokumente/ifeu_2020_oekologische-fussabdruecke-von-lebensmitteln.pdf','Studie des ifeu')} für Deutschland (Bezugsjahr 2019).</p>
 <p class="small">Für 65 der 119 Lebensmittel in Foodie gibt es einen deutschen Klimawert, davon 40 als Näherung. Für 27 sind weitere Angaben wie Fläche und Wasserknappheit verfügbar. Die drei neuen Näherungen für Seidentofu, körnigen Frischkäse und Seitanaufschnitt habe ich vorhandenen Kategorien zugeordnet.</p>
 <p class="small">Insgesamt findest du für <b>93 von 119 Lebensmitteln</b> einen Klimawert. 37 kommen in beiden Modellen vor. Vergleiche innerhalb eines Landes, weil die Rechnung an unterschiedlichen Stellen endet. ${link('https://github.com/bummsgeordy/Naehrstoffatlas/blob/main/docs/Umwelt-Prioritaet-4.md','Welche Zuordnungen sind möglich und wo fehlen Daten?')}</p>
 <p class="small">Max Rubner-Institut (2025) · ${link('https://doi.org/10.25826/Data20251217-134202-0','Bundeslebensmittelschlüssel 4.0')} · ${link('https://blsdb.de/download','Offene Daten')} · ${link('https://creativecommons.org/licenses/by/4.0/deed.de','CC BY 4.0')}. Für die Offline-Nutzung habe ich die Daten aufbereitet und die Einheiten vereinheitlicht.</p></section>`
const iomGuide=()=>jump('iom','Institute of Medicine (IOM) · Referenzwerte für die USA und Kanada')
const iomProfile=()=>`<section class="directory" id="iomProfile"><h2>Was bedeutet IOM?</h2>
 <p><b>IOM</b> steht für <b>Institute of Medicine</b>. Es hat viele der gemeinsamen Nährstoffreferenzwerte für die USA und Kanada erarbeitet, die <i>Dietary Reference Intakes</i> (DRI). Seit 2015 heißt es <b>National Academy of Medicine</b>. ${cite('iomHistory')}</p>
 <p>Eine <b>RDA</b> ist die empfohlene Tageszufuhr für fast alle gesunden Menschen einer Gruppe. Ein <b>EAR</b> deckt rechnerisch den Bedarf der Hälfte. Lässt sich dieser Bedarf nicht sicher genug bestimmen, kann eine angemessene Zufuhr (<b>AI</b>) angegeben werden.</p>
 <p>Beim Phosphor beziehe ich mich auf den IOM-Bericht von 1997. Die neueren Kaliumwerte stammen aus dem Bericht der <b>National Academies of Sciences, Engineering, and Medicine</b> (NASEM) von 2019. Die ${jump('usa','US-Ernährungsleitlinie')} gibt zusätzlich Hinweise für die Auswahl und Planung von Mahlzeiten.</p>
 <div class="detailLinks small">${['iomElements','kpPReport','kpKReport','iomFe','iomB12','b2Iom'].map(cite).join('')}</div></section>`

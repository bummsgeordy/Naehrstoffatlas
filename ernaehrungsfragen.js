// Kurze Wege zwischen der erfassten Menge, der jeweiligen Frage und dem Herstelleretikett in Foodie.
// Es werden keine Angaben aus dem persönlichen Protokoll an Foodie übergeben.
function praxisRef(key,label){
 const [title,url]=praxisSources['praxis_'+key]
 return link(url,label||title)
}
function praxisReading(keys,heading='Fachbelege und Quellen',extra=''){
 const list=keys.split(' ').map(key=>`<li>${praxisRef(key)}</li>`).join('')
 return `<details class="fold praxisEvidence"><summary>${heading}</summary>${extra}<ul>${list}</ul></details>`
}
const labelLab=(part,title)=>link('https://foodie.engert.me/alltag-etikett.html#'+part,'Foodie · '+title)
// Das Kurzurteil ist bereits auf der Übersicht zu lesen. Jede Vertiefung hat einen eigenen Link.
const packChapters=[
 ['praeparate-wechselwirkungen','Wechselwirkungen','Was ist bei Medikamenten und vor Bluttests wichtig?','Arzneimittel Schilddrüse Biotin Gerinnung Kalium Folat',()=>`<p>Prüfe auch vermeintlich harmlose Vitamine und Salze. Gib in der Praxis oder Apotheke alle Präparate an. Ändere die Einnahme deiner Medikamente nur nach Rücksprache.</p>
 ${faqChapters('Kombinationen und Untersuchungen',knowledgePrecautions.map((t,i)=>['praeparat-'+i,t.title,t.hint]))}`],
 ['praeparate-mengen','Welche Mengen zählen zusammen?','Vitamin B6 und Magnesium im Tagesbeispiel ausprobieren.','Tagesportion doppelt mehrere Präparate Obergrenze Niacin Vitamin A Folat',()=>`<p>Prüfe auf jeder Packung die Menge pro Tagesportion. Zwei Präparate mit demselben Stoff können zusammen schon die Obergrenze erreichen.</p>
 <div class="tryPair">${supplementExample('b6')}${supplementExample('magnesium')}</div>
 <h2>Welche Angabe auf der Packung zählt?</h2>
 ${faqFacts([
 ['Vitamin B6 und Vitamin D','Zähle Essen, Getränke und alle Zusätze zusammen.'],
 ['Magnesium','Hier zählen bestimmte Verbindungen aus Präparaten, Wasser und Zusätzen. Nutze die Magnesiummenge auf der Packung. Das Gewicht der ganzen Verbindung kann viel höher sein.'],
 ['Niacin','Die Obergrenzen für Nicotinsäure und Nicotinamid unterscheiden sich. Steht nur „Niacin“ auf dem Etikett, bleibt der Vergleich offen.'],
 ['Vitamin A und Folat','Auch hier gelten die Obergrenzen nur für bestimmte Formen. Bei unklarer Übernahme aus einer App lasse ich die Mengen getrennt.']
 ])}
 ${knowledgeLimits()}${suppSources()}
 <div class="detailLinks">${jump('erfassen','Eigene Präparate pro Tag erfassen')}${labelLab('praeparate','Packungen vergleichen')}</div>`],
 ['praeparate-lebenslagen','Wann ist eine Ergänzung besonders wichtig?','Vegan essen, Kinderwunsch, Schwangerschaft und Magenoperation.','Vitamin B12 Folsäure Jod Stillzeit Mangelernährung wenig essen Magenbypass',()=>`<p>Was du ergänzen solltest, hängt auch von deiner Ernährung, deiner Lebensphase und möglichen Erkrankungen ab.</p>
 ${faqChapters('Versorgung nach Lebenslage',[
 ['faq-b12','Vegane Ernährung','Du brauchst zuverlässig Vitamin B12 aus einem Präparat.'],
 ['faq-schwangerschaft','Kinderwunsch und Schwangerschaft','Beginne mit Folsäure schon vor der Schwangerschaft.'],
 ['faq-magenoperation','Magenverkleinerung oder Magenbypass','Lass deine Versorgung langfristig individuell überprüfen.'],
 ['faq-gewicht','Sehr geringe Nahrungsaufnahme','Besprich deinen Gewichtsverlauf und deine Versorgung zeitnah mit deinem Behandlungsteam.']
 ])}${praxisReading('nerg mVeg addB12.0 addBari.0 addEaso','Belege nach Lebenslage')}`],
 ['praeparate-werbung','Was ist von häufigen Werbeversprechen zu halten?','Vitamin C, Kollagen und Ashwagandha im Vergleich.','Schlafbeere Schlaf Erkältung Haut Knorpel Arthrose',()=>`<p>Frage bei einem Versprechen zuerst, welche Wirkung eine Studie tatsächlich untersucht hat.</p>
 <h2>Vitamin C gegen Erkältungen?</h2><p>Im Alltag verhindert eine regelmäßige Einnahme Erkältungen meist kaum. Im Durchschnitt ist man etwas kürzer erkältet. Erst bei den ersten Beschwerden anzufangen hilft nicht verlässlich.</p>
 ${praxisReading('colds','Belege zu Vitamin C')}
 <h2>Baut Kollagen Knorpel auf?</h2><p>Bei Kniearthrose besserten sich Beschwerden in einigen Versuchen. Das belegt keinen Wiederaufbau des Knorpels. Auch ein sichtbarer Nutzen für die Haut bleibt in verlässlicheren Studien unsicher.</p>
 ${praxisReading('coll1 coll2','Belege zu Kollagen')}
 <h2>Hilft Ashwagandha beim Schlafen?</h2><p>Kleine Studien zur Schlafbeere deuten auf etwas besseren Schlaf hin. Es gibt Berichte über Leberschäden.</p>
 <p class="nutritionAlert">Besonders in Schwangerschaft und Stillzeit, für Kinder und bei einer Lebererkrankung rät das Bundesinstitut für Risikobewertung vom Gebrauch ab.</p>
 ${praxisReading('ashSleep ashLiver ash','Belege zu Wirkung und Risiken')}`],
 ['praeparate-studien','Was zeigen die Studien zu Risiken?','Einzelne Untersuchungen und ihre Grenzen nachlesen.','Nebenwirkungen Studien Risiken Fachbelege',()=>`<p>Wähle die Studie, die dich interessiert. Die Mengen beschreiben die jeweilige Untersuchung. Ein beobachteter Zusammenhang oder eine Verdachtsmeldung allein belegt keine Ursache.</p>
 ${faqChapters('Einzelne Fachbelege',knowledgeStudies.map((t,i)=>['praeparat-'+(i+knowledgePrecautions.length),t.title,t.hint]))}`]
]
function faqFacts(rows){
 return `<dl class="faqFacts">${rows.map(([title,text])=>`<div><dt>${title}</dt><dd>${text}</dd></div>`).join('')}</dl>`
}
const commonSupplements=[
 ['praeparate-omega-3','Omega-3','Wann sind Algen- oder Fischölkapseln sinnvoll?','Fisch Algenöl EPA DHA Omega3 Herz Vorhofflimmern Fischöl',()=>{
  return `<p>Wenn du selten oder nie fettreichen Fisch isst, können Algen- oder Fischöl zwei wichtige Fettsäuren liefern. Für einen allgemeinen Schutz vor Herzinfarkten durch Kapseln gibt es keinen sicheren Beleg.</p>
  <h2>Welche Angabe auf der Packung hilft?</h2>
  <p>Suche nach Eicosapentaensäure (EPA) und Docosahexaensäure (DHA). Manche Algenöle enthalten fast nur DHA. Die Ölmenge allein sagt dir zu wenig.</p>
  ${fishLabel()}
  <p>Prüfe, wie viele Kapseln zu der angegebenen Tagesportion gehören. Leinsamen und Walnüsse liefern eine andere Omega-3-Fettsäure. Dein Körper kann daraus nur begrenzt EPA und DHA bilden.</p>
  <aside class="nutritionAlert"><strong>Bei Herzkrankheiten oder Blutverdünnern</strong> besprich die Einnahme vorher ärztlich. Hohe Dosen können vor allem bei Menschen mit erhöhtem Herz-Kreislauf-Risiko eine Herzrhythmusstörung namens Vorhofflimmern begünstigen.</aside>
  ${praxisReading('o4.0 obfr o7.0 oAlgae d13.0','Fachbelege zu Nutzen und Sicherheit',omegaLimits())}
  <div class="detailLinks">${jump('omega-3','Fisch, Herzrhythmus und Studiendaten')}${jump('faq-schwangerschaft','Schwangerschaft und Stillzeit')}${labelLab('praeparate','Ölmengen vergleichen')}</div>`
 }],
 ['praeparate-vitamin-d','Vitamin D','Wer profitiert und wie sind 800 Internationale Einheiten gemeint?','Vitamin D3 Sonne Vitamin-D-Mangel Schwangerschaft Prädiabetes Alter 75 Haut Fraktur Knochen',()=>`<p>Ohne körpereigene Bildung in der Haut sind <b>20 µg (800 Internationale Einheiten, I.E.) am Tag</b> die deutsche Orientierung. Die Menge umfasst Essen und Präparate zusammen.</p>
 <h2>Was bedeutet ein niedriger Balken?</h2>
 <p>Im Atlas sehe ich nur die erfasste Zufuhr. Wie viel Vitamin D du mit Sonnenlicht bildest, bleibt offen. Der Abstand zum Vergleichswert ist deshalb keine Tablettendosis.</p>
 <h2>Wann lohnt sich eine Rücksprache?</h2>
 <p>Wenn du selten ins Freie kommst, kann die Bildung in der Haut zu gering sein. Auch ab 75 Jahren, bei hohem Diabetesrisiko mit Prädiabetes und in der Schwangerschaft gibt es eigene Empfehlungen. Der erwartete Nutzen ist je nach Gruppe unterschiedlich.</p>
 <p class="nutritionAlert">Nimm hohe Einzeldosen nicht auf eigene Faust. Prüfe, ob mehrere deiner Präparate Vitamin D enthalten.</p>
 ${praxisReading('ddge dEndo d6.0 d9.0 dPregC d7.0 dEfA.0','Belege nach Lebenslage und zu hohen Einzeldosen')}
 <div class="detailLinks">${jump('vitamin-d','Risikogruppen einzeln nachlesen')}${jump('wissen-vitd','Vitamin D in Lebensmitteln')}${labelLab('praeparate','Tagesportionen vergleichen')}</div>`],
 ['praeparate-magnesium','Magnesium','Hilft es gegen Wadenkrämpfe und was zählt zur Obergrenze?','Mg Wadenkrämpfe nachts Muskelkrämpfe Niere Magnesiumcitrat Schlaf',()=>`<p>Bei Älteren bessern sich gewöhnliche nächtliche Wadenkrämpfe durch vorbeugend eingenommenes Magnesium meist kaum. Ein Krampf allein belegt keinen Mangel.</p>
 <h2>Was muss ich zusammenzählen?</h2>
 <p>Für die europäische Obergrenze von <b>250 mg täglich</b> zählen bestimmte Magnesiumverbindungen aus Präparaten, Wasser und Zusätzen. Natürliches Magnesium in Mandeln oder Vollkorn zählt hier nicht mit.</p>
 <p>Auf der Packung zählt die Menge an Magnesium. Eine Angabe wie „Magnesiumcitrat“ kann sich auf das Gewicht der ganzen Verbindung beziehen.</p>
 <aside class="nutritionAlert"><b>Bei Nierenkrankheiten</b> kann sich Magnesium anreichern. Kläre die Einnahme vorab ärztlich. Hohe Zusatzmengen können Durchfall auslösen.</aside>
 ${praxisReading('mg4.2 mgNIH sMgEU02 mgB mgCit mgCitDE','Fachbelege zu Krämpfen, Verbindungen und Sicherheit')}
 <div class="detailLinks">${jump('praeparate-mengen','Mengen im Beispiel ändern')}${jump('magnesium','Lebensmittel, Schlaf und Blutdruck')}${labelLab('praeparate','Etiketten vergleichen')}</div>`]
]
const fishLabel=()=>`<div class="faqExample" role="group" aria-label="Beispiel für eine Kapsel"><span>1.000 mg Fischöl</span><span>180 mg EPA + 120 mg DHA</span><b>300 mg EPA und DHA</b></div>`
function packAdvice(){
 const items=[...commonSupplements,['faq-kreatin','Kreatin','Was bringt es beim Krafttraining und wie viel ist im Pulver?']]
 return `<p>Ob dir ein Präparat hilft, hängt davon ab, was du schon aufnimmst und was du erreichen möchtest. <strong>Eine Obergrenze ist kein Einnahmeziel.</strong></p>
 <div class="faqColumns">
 <section><h2>Was bringt mir das?</h2>
 ${faqChapters('Wirkung und Nutzen',items)}
 <p class="nutritionAlert">Bei Herzkrankheiten oder Blutverdünnern besprich Omega-3-Präparate vorab ärztlich. Bei Nierenkrankheiten kann sich Magnesium anreichern.</p>
 ${praxisReading('o4.0 obfr ddge dEndo mg4.2 mgNIH','Belege zu Wirkung und Risiken')}</section>
 <section><h2>Was muss ich beachten?</h2>
 ${faqChapters('Sicher anwenden',packChapters)}
 <p class="nutritionAlert"><b>Bluttest geplant?</b> Biotin kann beispielsweise Schilddrüsenwerte verfälschen. Besprich mit der Praxis, ob eine Pause nötig ist. Das hängt von Menge und Messverfahren ab.</p>
 ${praxisReading('bioT','Belege zu Biotin')}</section>
 </div>
 <section class="faqSample"><h2>Wie lese ich die Tagesportion?</h2>
 <p>Vergleiche bei Fischöl die beiden Fettsäuren Eicosapentaensäure (EPA) und Docosahexaensäure (DHA). Die gesamte Ölmenge allein sagt dir zu wenig.</p>
 ${fishLabel()}
 <p>Prüfe, wie viele Kapseln die Packung als Tagesportion angibt. Zähle pro Tag gleiche Stoffe aus allen Packungen zusammen.</p>
 <div class="detailLinks">${jump('erfassen','Eigene Präparate pro Tag erfassen')}${labelLab('praeparate','Packungen und Portionen vergleichen')}</div>
 ${suppSources()}</section>`
}
function kreatinAnswer(){
 return `<p><b>Am ehesten bei kurzen, kräftigen Belastungen.</b> Mit regelmäßigem Krafttraining kann Kreatin etwas mehr Kraftzuwachs ermöglichen. Für gleichmäßige lange Ausdauerbelastungen ist der Nutzen geringer. Es gibt kein allgemeines Zufuhrziel im Atlas.</p>
 <section class="faqSample"><h2>Wie viel Kreatin steckt im Pulver?</h2>
 <p>Ein freiwilliges Beispiel für gesunde Erwachsene mit regelmäßigem Krafttraining sind <b>3 g Kreatin täglich</b>. Das entspricht etwa <b>3,4 g reinem Kreatinmonohydrat</b>. Bei Mischpulvern zählt die ausgewiesene Kreatinmenge.</p>
 <p>Mit kleinen Tagesmengen füllen sich die Speicher über einige Wochen. Eine hohe Anfangsdosis brauchst du dafür nicht.</p></section>
 <h2>Was kann sich verändern?</h2>
 <p>Mehr Wasser im Muskel kann anfangs das Gewicht erhöhen. Auch bei Älteren kann das Training mit Kreatin helfen. Wer vegan isst, startet oft mit niedrigeren Speichern. Wie stark sich die Leistung verändert, ist individuell.</p>
 <h2>Wann ist Vorsicht wichtig?</h2>
 <p class="nutritionAlert"><b>Bei Nierenkrankheit, in der Schwangerschaft oder Stillzeit und unter 18 Jahren</b> würde ich Kreatin nicht auf eigene Faust beginnen. Für die langfristige Nierensicherheit sind die Daten auch bei Gesunden begrenzt. Gib die Einnahme bei ärztlichen Untersuchungen an.</p>
 <div class="detailLinks">${jump('protein-sport','Training und Eiweiß')}${labelLab('kreatin','Kreatin auf der Packung erkennen')}</div>
 ${praxisReading('k1.0 kNIH k10.0 creD.0 crevegan.0 kEU cra3.0 k3.3','Fachbelege · Training, Alter und Leistung',`<p>Die Europäische Union erlaubt unter festgelegten Bedingungen eine Aussage zum Kraftzuwachs für Menschen über 55 Jahre, unter anderem bei 3 g Kreatin täglich und regelmäßigem, progressivem Krafttraining. Das ist eine Bedingung für die Werbeaussage. Für eine allgemeine Verbesserung der geistigen Leistung fehlt ein verlässlicher Nachweis.</p>`)}
 ${praxisReading('k2.0 k2.1 k2.2 k8.0 k9.2 craL krDE kL','Fachbelege · Nieren, Lebensphasen und Sport',`<p>Kreatin kann den Blutwert Kreatinin erhöhen. Dadurch kann die daraus geschätzte Nierenleistung niedriger erscheinen. Direkte Messungen in Langzeitstudien fehlen weitgehend. Studien ohne klaren Schadensnachweis schließen Risiken deshalb nicht aus. Im Wettkampfsport können geprüfte Chargen das Risiko von Verunreinigungen verringern. Eine Garantie gibt es nicht.</p>`)}`
}

function meatAnswer(){
 return `<p><b>Es kommt auf den Tausch an.</b> Pflanzliches Hack, Schnitzel oder Wurst können weniger gesättigtes Fett und mehr Ballaststoffe liefern. Manche Varianten enthalten viel Salz oder wenig Eiweiß. Hier geht es um Produkte, die Fleisch im selben Gericht ersetzen sollen.</p>
 <section class="faqSample">
 <h2>Was ändert sich bei zwei Scheiben Aufschnitt?</h2>
 <table class="foodGrid snackCompare"><caption>Je 30 g · zwei Beispielprodukte, gerundet</caption>
 <thead><tr><th scope="col">Pro Portion</th><th scope="col">Aus Fleisch</th><th scope="col">Pflanzlich</th></tr></thead>
 <tbody><tr><th scope="row">Gesättigtes Fett</th><td>2,1 g</td><td>0,2 g</td></tr>
 <tr><th scope="row">Salz</th><td>0,6 g</td><td>0,6 g</td></tr>
 <tr><th scope="row">Eiweiß</th><td>3,9 g</td><td>0,7 g</td></tr></tbody></table>
 <p>Hier sparst du gesättigtes Fett. Das Salz bleibt gleich und du bekommst deutlich weniger Eiweiß. Andere Produkte können anders abschneiden.</p>
 </section>
 <div class="detailLinks">${labelLab('aufschnitt','Diesen Aufschnitt und sechs weitere Produktgruppen vergleichen')}${jump('faq-qualitaet','Was bedeutet Eiweißqualität?')}</div>
 <h4>Was ist belegt?</h4>
 <p><b>Auf deutschen Packungen</b> unterscheiden sich selbst Produkte mit fast gleichem Namen. Bei 964 Fleisch- und Wurstalternativen lag der mittlere Salzgehalt (Median) bei 1,6 g je 100 g. Weniger als sechs von hundert enthielten laut Zutatenliste Jodsalz.</p>
 <p><b>In kurzen Studien</b> sank ein für die Gefäße wichtiger Blutfettwert im Mittel etwas. Das ist besonders plausibel, wenn du viel gesättigtes Fett durch ungesättigtes ersetzt. Ob ein bestimmter Burger Herzinfarkte oder Darmkrebs verhindert, lässt sich daraus nicht ableiten.</p>
 <h2>Was sagt der Verarbeitungsgrad?</h2>
 <p>„Hochverarbeitet“ allein entscheidet den Vergleich mit einer Wurst nicht. Für den Verdicker Methylcellulose (E 461) sah die europäische Lebensmittelbehörde bei den geprüften Verwendungen kein Sicherheitsproblem. Der oft behauptete Testosteronabfall bei Männern durch Soja bestätigte sich in Studien nicht.</p>
 ${praxisReading('mGER2 mri mGER mDge mIarc meatMeta mSwap mspons mAsia mnew mProc m18.0 mSoy','Fachbelege · Was weiß man über die Gesundheit?',`<p>Sieben kontrollierte Versuche mit 369 Erwachsenen dauerten höchstens acht Wochen. Der an Lipoproteine geringer Dichte gebundene Cholesterinwert (LDL) lag im Mittel um 0,25 Millimol pro Liter niedriger (95-%-Konfidenzintervall von 0,08 bis 0,42 weniger). Blutdruck und Nüchternblutzucker unterschieden sich nicht verlässlich. Einige Versuche verwendeten Pilzprotein. Darum sind die Ergebnisse nur teilweise auf heimische Rezepturen übertragbar.</p><p>Beim amerikanischen Wechselversuch unterstützte ein Hersteller die Studie. Bei einzelnen Messwerten spielte die Reihenfolge der Kostformen eine Rolle. In Singapur fiel die Bilanz anders aus, dort stieg unter anderem die Natriumzufuhr.</p>`)}
 <h4>Was lohnt sich auf meiner Packung zu prüfen?</h4>
 ${faqFacts([
  ['Bluthochdruck oder erhöhte Blutfette','Vergleiche bei hohem Blutdruck das Salz, bei erhöhten Blutfetten das gesättigte Fett. Rechne auch Sauce, Panade und Bratfett mit.'],
  ['Krafttraining, höheres Alter oder wenig Appetit','Wie viel Eiweiß liefert die Portion, die du tatsächlich isst?'],
  ['Diabetes','Prüfe auch die Kohlenhydrate, zum Beispiel in der Panade.'],
  ['Nierenkrankheit','Kalium und Phosphatzusätze können eine Rolle spielen. Besprich individuelle Vorgaben mit deinem Behandlungsteam.'],
  ['Allergien und Zöliakie','Achte etwa auf Soja, Erbsen, Lupinen und Weizen. Auch vegetarische Produkte können Ei oder Milch enthalten. Seitan ist Weizeneiweiß und bei Zöliakie ungeeignet.']
 ])}
 <h2>Was zählt, wenn ich regelmäßig Fleisch ersetze?</h2>
 <p>Achte auch auf Eisen, Zink, Jod und Vitamin B12. Fehlt eine Angabe, bleibt die Menge unbekannt. Bei veganer Ernährung ist ein Vitamin-B12-Präparat wichtig. Für Kinder, während der Schwangerschaft und beim Stillen ist eine fachkundige Beratung besonders sinnvoll.</p>
 <div class="detailLinks">${jump('faq-b12','Vitamin B12')}${jump('faq-allergie','Allergie und Unverträglichkeit')}${jump('kalium-liste','Kalium und Phosphor in Lebensmitteln')}</div>
 ${praxisReading('mVeg mInd.1 mMus mAll mGlu mBfR mSalz mRen','Belege zu Nährstoffen, Lebenslagen und Allergien')}`
}

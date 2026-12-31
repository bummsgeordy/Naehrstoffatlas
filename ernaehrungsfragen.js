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
function packAdvice(){
 return `<p><b>Was nimmst du am Tag tatsächlich ein?</b> Prüfe den Inhaltsstoff pro Kapsel oder Tagesportion und zähle gleiche Stoffe aus allen Packungen zusammen. Eine Obergrenze ist kein Einnahmeziel.</p>
 <p class="hint">Aus 1.000 mg Fischöl mit 180 mg Eicosapentaensäure (EPA) und 120 mg Docosahexaensäure (DHA) werden <b>300 mg EPA und DHA</b>. Steht nur die Ölmenge auf der Packung, bleibt die Summe offen.</p>
 <div class="detailLinks">${jump('erfassen','Eigene Präparate pro Tag erfassen')}${labelLab('praeparate','Packungen und Portionen vergleichen')}</div>
 <h3>Wann bringt mir eine Ergänzung etwas?</h3>
 <p><b>Omega-3.</b> Isst du kaum fetten Fisch, kann Algen- oder Fischöl EPA und DHA liefern. Ein allgemeiner Schutz vor Herzinfarkten ist für Kapseln nicht belegt. Bei Herzkrankheiten oder Blutverdünnern besprich die Einnahme vorher ärztlich. ${jump('omega-3','Fisch, Herzrhythmus und Studiendaten')}</p>
 <p><b>Vitamin D.</b> Bei fehlender Bildung in der Haut sind 20 µg (800 Internationale Einheiten, I.E.) am Tag die deutsche Orientierung aus allen Nahrungsquellen. Wie viel du selbst bildest, bleibt offen. ${jump('vitamin-d','Was gilt ab 75, bei Prädiabetes und in der Schwangerschaft?')}</p>
 <p><b>Magnesium.</b> Gewöhnliche nächtliche Krämpfe bei Älteren bessern sich durch zusätzliche Einnahme meist kaum. Bei Nierenkrankheiten kann sich Magnesium anreichern. ${jump('magnesium','Verbindungen, Schlaf und Blutdruck')}</p>
 <p><b>Kreatin.</b> Es kann regelmäßiges Krafttraining unterstützen. ${jump('faq-kreatin','Für wen ist Kreatin sinnvoll?')}</p>
 <p><b>Besondere Situationen.</b> Bei veganer Ernährung brauchst du zuverlässig Vitamin B12 aus einem Präparat. Bei Kinderwunsch ist Folsäure schon vor der Schwangerschaft wichtig. Nach einer Magenverkleinerung oder bei stark verringerter Nahrungsaufnahme lass deine Versorgung individuell prüfen.</p>
 <div class="detailLinks">${jump('faq-b12','Vitamin B12')}${jump('faq-schwangerschaft','Kinderwunsch und Schwangerschaft')}${jump('faq-magenoperation','Nach einer Magenoperation')}</div>
 <p><b>Blutuntersuchung geplant?</b> Biotin kann beispielsweise Schilddrüsenwerte verfälschen. Sag der Praxis vorab, welches Mittel du nimmst. Eine mögliche Pause richtet sich nach Menge und Messverfahren.</p>
 ${praxisReading('o4.0 obfr ddge dEndo mg4.2 mgNIH nerg mVeg addB12.0 addBari.0 addEaso bioT','Belege nach Lebenslage')}
 <h3>Was zählt für welche Obergrenze?</h3>
 <p>Vergleiche bei <b>Vitamin B6 und Vitamin D</b> die Gesamtmenge aus Essen, Getränken und Zusätzen. Bei <b>Magnesium</b> zählen hier nur bestimmte Verbindungen aus Präparaten, Wasser und Zusätzen. Gib jeweils die Magnesiummenge an. Das Gewicht der ganzen Verbindung kann viel höher sein.</p>
 <p><b>Niacin</b> kann als Nicotinsäure oder Nicotinamid enthalten sein. Steht nur Niacin auf dem Etikett, bleibt der Vergleich offen. Auch bei Vitamin A und Folat zählen für die Obergrenze nur bestimmte Formen. Bei unklarer Übernahme aus einer App lasse ich die Mengen getrennt.</p>
 ${suppSources()}
 <h3>Was ist mit anderen häufig beworbenen Mitteln?</h3>
 <p><b>Vitamin C</b> verhindert Erkältungen im Alltag meist nicht. Wer es regelmäßig nimmt, ist im Schnitt etwas kürzer erkältet. Erst bei den ersten Beschwerden anzufangen hilft nicht verlässlich.</p>
 <p><b>Kollagen.</b> In verlässlicheren Studien ist ein sichtbarer Nutzen für die Haut unsicher. Bei Kniearthrose besserten sich Beschwerden in einigen Versuchen. Das belegt keinen Wiederaufbau des Knorpels.</p>
 <p><b>Ashwagandha (Schlafbeere).</b> Kleine Studien deuten auf etwas besseren Schlaf hin. Es gibt Berichte über Leberschäden. Besonders in Schwangerschaft und Stillzeit, für Kinder und bei einer Lebererkrankung rät das Bundesinstitut für Risikobewertung vom Gebrauch ab.</p>
 ${praxisReading('colds coll1 coll2 ashSleep ashLiver ash')}
 <h3>Wie wirken mehrere Produkte zusammen?</h3>`
}
function kreatinAnswer(){
 return `<p><b>Am ehesten bei kurzen, kräftigen Belastungen.</b> Mit regelmäßigem Krafttraining kann Kreatin etwas mehr Kraftzuwachs ermöglichen. Für gleichmäßige lange Ausdauerbelastungen ist der Nutzen geringer. Es gibt kein allgemeines Zufuhrziel im Atlas.</p>
 <p><b>Ein freiwilliges Beispiel für gesunde Erwachsene, die regelmäßig Kraft trainieren,</b> sind täglich 3 g Kreatin. Das entspricht etwa 3,4 g reinem Kreatinmonohydrat. Bei Mischpulvern zählt die ausgewiesene Kreatinmenge. Mit kleinen Tagesmengen füllen sich die Speicher über einige Wochen. Eine hohe Anfangsdosis brauchst du dafür nicht.</p>
 <p>Mehr Wasser im Muskel kann anfangs das Gewicht erhöhen. Auch bei Älteren kann das Training mit Kreatin helfen. Wer vegan isst, startet oft mit niedrigeren Speichern. Wie stark sich die Leistung verändert, ist individuell.</p>
 <p class="hint"><b>Bei Nierenkrankheit, in der Schwangerschaft oder Stillzeit und unter 18 Jahren</b> würde ich Kreatin nicht auf eigene Faust beginnen. Für die langfristige Nierensicherheit sind die Daten auch bei Gesunden begrenzt. Gib die Einnahme bei ärztlichen Untersuchungen an.</p>
 <div class="detailLinks">${jump('protein-sport','Training und Eiweiß')}${labelLab('kreatin','Kreatin auf der Packung erkennen')}</div>
 ${praxisReading('k1.0 kNIH k10.0 creD.0 crevegan.0 kEU cra3.0 k3.3','Fachbelege · Training, Alter und Leistung',`<p>Die Europäische Union erlaubt unter festgelegten Bedingungen eine Aussage zum Kraftzuwachs für Menschen über 55 Jahre, unter anderem bei 3 g Kreatin täglich und regelmäßigem, progressivem Krafttraining. Das ist eine Bedingung für die Werbeaussage. Für eine allgemeine Verbesserung der geistigen Leistung fehlt ein verlässlicher Nachweis.</p>`)}
 ${praxisReading('k2.0 k2.1 k2.2 k8.0 k9.2 craL krDE kL','Fachbelege · Nieren, Lebensphasen und Sport',`<p>Kreatin kann den Blutwert Kreatinin erhöhen. Dadurch kann die daraus geschätzte Nierenleistung niedriger erscheinen. Direkte Messungen in Langzeitstudien fehlen weitgehend. Studien ohne klaren Schadensnachweis schließen Risiken deshalb nicht aus. Im Wettkampfsport können geprüfte Chargen das Risiko von Verunreinigungen verringern. Eine Garantie gibt es nicht.</p>`)}`
}

function sweetenerList(){
 // Für die Erklärungen bleibt jede Bezugsgröße beim jeweiligen Stoff. Die Zahlen werden nie als persönlicher Verbrauch verarbeitet.
 const items=[
 ['950','Acesulfam K','15','Häufig mit anderen Süßstoffen kombiniert. Die Behörde hat den Wert 2025 neu festgelegt.','eface'],
 ['951','Aspartam','40','Bei Phenylketonurie ist das enthaltene Phenylalanin entscheidend.','whoA'],
 ['952','Cyclamat','7 als Cyclaminsäure','Die europäische Neubewertung läuft noch.','bfrList'],
 ['954','Saccharin','9 als freie Form','2024 neu bewertet. Beobachtungen zur Zuckerreaktion in kurzen Studien sind uneinheitlich.','efsac'],
 ['955','Sucralose','15','Gilt für die bewerteten Verwendungen. Beim starken Erhitzen bestehen offene Fragen.','efsu'],
 ['957','Thaumatin','Keine Zahl nötig','Bei den geprüften Verwendungen sah die Behörde keinen Anlass für einen Zahlenwert.','sa3.0'],
 ['959','Neohesperidin-Dihydrochalkon','20','Aus einem Zitrusbestandteil gewonnen.','sd'],
 ['960','Steviolglycoside','4 als Steviol','Die Menge der Streusüße kann durch andere Zutaten wie Erythrit viel größer sein.','stAd'],
 ['961','Neotam','10','2025 neu bewertet.','sa4.0'],
 ['962','Aspartam-Acesulfam-Salz','Je Bestandteil','Beide Anteile zählen zu den jeweiligen Einzelstoffen. Enthält eine Phenylalaninquelle.','efsalt'],
 ['969','Advantam','5','Wegen seiner hohen Süßkraft genügen kleine Mengen.','adva']
 ]
 return `<details class="fold"><summary>Fachteil · Einzelne Süßstoffe und ihre E-Nummern</summary>
 <p>Die akzeptable tägliche Aufnahmemenge (ADI) gibt an, wie viel du ein Leben lang täglich ohne erkennbares Gesundheitsrisiko aufnehmen kannst. Alle Zahlen gelten in <b>Milligramm je Kilogramm Körpergewicht und Tag</b>. Sie sind weder ein Verzehrziel noch eine akute Vergiftungsgrenze. Ein kleinerer Zahlenwert bedeutet nicht automatisch mehr Risiko im Alltag.</p>
 <dl class="sweetList">${items.map(([num,name,value,note,k])=>`<div><dt>${praxisRef(k,name+' · E '+num)}</dt><dd><b>${value}</b> · ${note}</dd></div>`).join('')}</dl>
 <p>Die Werte verschiedener Stoffe lassen sich nicht einfach addieren. Gemeinsame Langzeitwirkungen von Mischungen sind weniger gut untersucht. Oft nennt das Etikett nur die Namen. Dann lässt sich keine verlässliche Zahl an Flaschen berechnen.</p>
 <p>${praxisRef('efsa','Europäische Behörde für Lebensmittelsicherheit · Stand der Bewertungen')} · ${praxisRef('sAMix')}</p></details>`
}
function sweetenerAnswer(){
 return `<p><b>Was ersetzt du?</b> Wechselst du von gezuckerter Limonade zu einer zuckerfreien, kannst du Zucker und Energie sparen. Trinkst du schon Wasser, bringt dir ein süßes Getränk dafür keinen Vorteil. Für den Durst würde ich bei Wasser bleiben. Säure kann auch in zuckerfreien Getränken den Zahnschmelz angreifen.</p>
 <p class="hint">Eine Limo mit 10,6 g Zucker je 100 ml liefert in einer Halbliterflasche 53 g Zucker. Bei der zuckerfreien Variante sparst du diese Menge. Wie viel von welchem Süßstoff darin steckt, steht oft nicht auf der Packung.</p>
 <div class="detailLinks">${labelLab('getraenke','Wasser, Limonade und zuckerfreie Getränke')}${jump('zucker','Was zählt als freier Zucker?')}${jump('ddg','Ernährung bei Typ-2-Diabetes')}</div>
 <h4>Was bedeutet das für mich?</h4>
 <p><b>Gewicht.</b> Der Wechsel von zuckerhaltigen Getränken kann beim Abnehmen ein wenig helfen. Die Weltgesundheitsorganisation rät unter Vorbehalt davon ab, für dauerhafte Gewichtskontrolle oder Krankheitsvorbeugung auf Süßstoffe zu setzen. Diese Empfehlung schließt Menschen mit bestehendem Diabetes und Zuckeralkohole aus.</p>
 <p><b>Diabetes.</b> Die Deutsche Diabetes Gesellschaft hält einen gelegentlichen Einsatz innerhalb der jeweiligen Höchstmengen für vertretbar. Die amerikanische Diabetesgesellschaft sieht ihn als mögliche Hilfe beim Umstieg. Gegen eine akute Unterzuckerung hilft ein zuckerfreies Getränk nicht.</p>
 <p><b>Bei Kindern und in der Schwangerschaft</b> ist Wasser eine gute erste Wahl. Für Kinder zählt ihr geringeres Gewicht bei der aufgenommenen Menge besonders. Langfristige Folgen für das Kind nach Verzehr in der Schwangerschaft bleiben unsicher.</p>
 ${praxisReading('who sw sDGE sacid sb swe swater sspons sa10.0 sDDG sfDDGvoll sfAdaOriginal sHyp soda skid spreg2','Fachbelege · Gewicht und Diabetes',`<p>Beim Ersatz gezuckerter Getränke lagen Erwachsene mit erhöhtem Gewicht in zwölf direkten Vergleichen im Mittel rund 1,1 kg niedriger. Im Vergleich zu Wasser war nach zwei Jahren im begleiteten Gewichtsprogramm kein Vorteil gesichert. Nur 220 von 493 Personen beendeten diese Phase. Die Studie erhielt Unterstützung aus der Getränkeindustrie.</p>
 <p>Bei Erwachsenen mit Typ-2-Diabetes, die schon regelmäßig zuckerfreie Getränke tranken, verbesserte der Wechsel zu Wasser in einem Versuch über 24 Wochen den Langzeitblutzucker nicht. Das beantwortet eine andere Frage als der Austausch einer gezuckerten Limonade.</p>`)}
 <h4>Worauf muss ich bei einzelnen Stoffen achten?</h4>
 <p><b>Aspartam (E 951).</b> Bei der angeborenen Stoffwechselkrankheit Phenylketonurie beachte den Hinweis auf Phenylalanin und deinen Behandlungsplan. Die Einstufung als „möglicherweise krebserregend“ beschreibt eine mögliche Gefahr bei begrenzten Belegen. Ein erhöhtes Krebsrisiko bei üblichem Verzehr ist damit nicht belegt.</p>
 <p><b>Sucralose (E 955).</b> Beim starken Erhitzen können unerwünschte Verbindungen entstehen. Das Bundesinstitut für Risikobewertung rät vorsorglich vom Backen, Braten und Frittieren mit Sucralose ab. Prüfe auch gesüßte Eiweißpulver.</p>
 <p><b>Steviolglycoside (E 960).</b> Eine pflanzliche Herkunft belegt keinen besonderen Vorteil. Kurzzeitversuche mit einzelnen Süßstoffen zeigen teils Veränderungen der Darmflora oder Blutzuckerreaktion. Ob daraus langfristig Erkrankungen entstehen, ist ungeklärt.</p>
 ${sweetenerList()}
 ${praxisReading('whoA bfrS efsu bfrSu suez sWHO.0 sMg','Fachbelege · Krebs, Erhitzen und Darmflora')}
 <h4>Was ist mit Xylit und Erythrit?</h4>
 <p><b>Zuckeralkohole</b> wie Sorbit, Isomalt, Maltit, Xylit und Erythrit sind eine eigene Gruppe. Große Portionen können Blähungen oder Durchfall auslösen. Gerade bei Reizdarm kann die verträgliche Menge klein sein. Maltit kann den Blutzucker merklich anheben. „Zuckerfrei“ bedeutet nicht immer kalorienfrei.</p>
 <p>Hohe Blutspiegel von Xylit (E 967) oder Erythrit (E 968) gingen in einigen Studien mit mehr Gefäßerkrankungen einher. Der Körper kann beide selbst bilden. Ob übliche Verzehrmengen Herzinfarkte verursachen, ist offen.</p>
 <aside class="voice"><strong>Meine Einschätzung</strong><p>Bei hohem Herz-Kreislauf-Risiko würde ich vorsorglich keine großen täglichen Portionen dieser Pulver einplanen. Eine verlässliche Herzgrenze gibt es dafür nicht.</p></aside>
 ${praxisReading('sm sMal.0 addQ.0 efery sera ser sxy sReply','Fachbelege · Darmverträglichkeit und Blutgerinnung',`<p>Die europäische Bewertung für Erythrit nennt 0,5 g je Kilogramm Körpergewicht und Tag zum Schutz vor Durchfall. Daraus lässt sich keine Aussage zum Herzrisiko ableiten. Kleine Trinkversuche fanden nach hohen Einzelmengen teils aktivere Blutplättchen. Ein noch unbegutachteter Gegenversuch mit 14 Gesunden bestätigte das nicht. Die Versuche erfassten keine späteren Herzinfarkte.</p>`)}`
}

function meatAnswer(){
 return `<p><b>Es kommt auf den Tausch an.</b> Pflanzliches Hack, Schnitzel oder Wurst können weniger gesättigtes Fett und mehr Ballaststoffe liefern. Manche Varianten enthalten viel Salz oder wenig Eiweiß. Hier geht es um Produkte, die Fleisch im selben Gericht ersetzen sollen.</p>
 <p class="hint"><b>Ein Beispiel für zwei Scheiben Aufschnitt (30 g).</b> Beim Wechsel zur pflanzlichen Variante sinkt das gesättigte Fett von rund 2,1 auf 0,2 g. Beide liefern rund 0,6 g Salz. Auch das Eiweiß sinkt von rund 3,9 auf 0,7 g. Das gilt für dieses Etikettenpaar.</p>
 <div class="detailLinks">${labelLab('aufschnitt','Diesen Aufschnitt und sechs weitere Produktgruppen vergleichen')}${jump('faq-qualitaet','Was bedeutet Eiweißqualität?')}</div>
 <h4>Was ist belegt?</h4>
 <p><b>Auf deutschen Packungen</b> unterscheiden sich selbst Produkte mit fast gleichem Namen. Bei 964 Fleisch- und Wurstalternativen lag der mittlere Salzgehalt (Median) bei 1,6 g je 100 g. Weniger als sechs von hundert enthielten laut Zutatenliste Jodsalz.</p>
 <p><b>In kurzen Studien</b> sank ein für die Gefäße wichtiger Blutfettwert im Mittel etwas. Das ist besonders plausibel, wenn du viel gesättigtes Fett durch ungesättigtes ersetzt. Ob ein bestimmter Burger Herzinfarkte oder Darmkrebs verhindert, lässt sich daraus nicht ableiten.</p>
 <p><b>„Hochverarbeitet“</b> allein entscheidet den Vergleich mit einer Wurst nicht. Für den Verdicker Methylcellulose (E 461) sah die europäische Lebensmittelbehörde bei den geprüften Verwendungen kein Sicherheitsproblem. Der oft behauptete Testosteronabfall bei Männern durch Soja bestätigte sich in Studien nicht.</p>
 ${praxisReading('mGER2 mri mGER mDge mIarc meatMeta mSwap mspons mAsia mnew mProc m18.0 mSoy','Fachbelege · Was weiß man über die Gesundheit?',`<p>Sieben kontrollierte Versuche mit 369 Erwachsenen dauerten höchstens acht Wochen. Der an Lipoproteine geringer Dichte gebundene Cholesterinwert (LDL) lag im Mittel um 0,25 Millimol pro Liter niedriger (95-%-Konfidenzintervall von 0,08 bis 0,42 weniger). Blutdruck und Nüchternblutzucker unterschieden sich nicht verlässlich. Einige Versuche verwendeten Pilzprotein. Darum sind die Ergebnisse nur teilweise auf heimische Rezepturen übertragbar.</p><p>Beim amerikanischen Wechselversuch unterstützte ein Hersteller die Studie. Bei einzelnen Messwerten spielte die Reihenfolge der Kostformen eine Rolle. In Singapur fiel die Bilanz anders aus, dort stieg unter anderem die Natriumzufuhr.</p>`)}
 <h4>Was lohnt sich auf meiner Packung zu prüfen?</h4>
 <p><b>Bei Bluthochdruck</b> vergleiche zuerst Salz, bei erhöhten Blutfetten besonders gesättigtes Fett. Rechne auch Sauce, Panade und Bratfett mit. Bei Nierenkrankheit können außerdem Kalium und Phosphatzusätze wichtig sein. Besprich individuelle Vorgaben mit deinem Behandlungsteam.</p>
 <p><b>Bei Krafttraining, im Alter oder bei wenig Appetit</b> zählt das Eiweiß in der tatsächlich gegessenen Portion. Bei Diabetes prüfe auch die Kohlenhydrate, etwa in der Panade.</p>
 <p><b>Ersetzt du häufig Fleisch,</b> achte auch auf Eisen, Zink, Jod und Vitamin B12. Fehlt eine Angabe, bleibt die Menge unbekannt. Bei veganer Ernährung ist ein Vitamin-B12-Präparat wichtig. Für Kinder, während der Schwangerschaft und beim Stillen ist eine fachkundige Beratung besonders sinnvoll.</p>
 <p><b>Bei Allergien</b> prüfe etwa Soja, Erbsen, Lupinen und Weizen. Seitan ist Weizeneiweiß und ungeeignet bei Zöliakie. Auch vegetarische Produkte können Ei oder Milch enthalten.</p>
 <div class="detailLinks">${jump('faq-b12','Vitamin B12')}${jump('faq-allergie','Allergie und Unverträglichkeit')}${jump('kalium-liste','Kalium und Phosphor in Lebensmitteln')}</div>
 ${praxisReading('mVeg mInd.1 mMus mAll mGlu mBfR mSalz mRen','Belege zu Nährstoffen, Lebenslagen und Allergien')}`
}

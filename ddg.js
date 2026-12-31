// Skurk et al. 2026, DOI 10.1055/a-2874-4254. Reihenfolge der Kästen im Original,
// PDF-Seite der Onlinefassung (20 Seiten, ohne zusätzliches Titelblatt), eigenes Stichwort und redaktionelle Kurzfassung.
// Der Themenüberblick liest weder Profil noch Protokoll aus.
const ddgGroups=[
 ['Ballaststoffe und Vollkorn',[
  [18,8,'Tagesmenge und Vielfalt','Jeden Tag unterschiedliche pflanzliche Quellen kombinieren. Die DDG nutzt 30 g am Tag für die Beratung und nennt ergänzend 15 g je 1.000 kcal. Für die genaue Menge ist die Evidenz gering. Der Kommentar nennt als Beispiel eine Steigerung von 20 auf 35 g pro Tag.'],
  [19,8,'Unlösliche Fasern','Für Kohlenhydrate bevorzugt ballaststoffreiche Lebensmittel wie Vollkorn wählen. Ein Zusatznutzen isolierter unlöslicher Fasern ist offen.'],
  [20,8,'Lösliche Fasern','Auch Hülsenfrüchte, Gemüse, Vollkorn und zuckerärmeres Obst kommen infrage. Präparate können kurzfristig Blutzucker und Blutfette, eventuell auch den Blutdruck verbessern. Der langfristige Nutzen ist unklar.'],
  [24,9,'Wie fein ist das Korn?','Ganze Körner können den Glukoseanstieg nach dem Essen dämpfen, besonders bei fehlender Insulinresistenz. Stark verarbeitetes Vollkorn zeigt diesen Vorteil nicht. Vollkorn kann bei Übergewicht die Energieaufnahme senken. Unter Insulin zuerst Kohlenhydrateinheiten (KE), dann den glykämischen Index berücksichtigen und mit der Therapie abstimmen.']
 ]],
 ['Mahlzeiten, Obst und Getränke',[
  [14,6,'Ernährungsformen','Mediterrane, vegetarische und vegane Kost sind möglich. Für alle drei gilt die Empfehlung, stärkearmes Gemüse und wenig verarbeitete Zutaten zu bevorzugen und raffinierten Zucker zu meiden. Für DASH, nordische Kost oder Paleo fehlt der DDG die Grundlage für eine spezielle Empfehlung bei Typ 2.'],
  [17,7,'Glykämischer Index (GI)','Quellen mit niedrigem GI können günstig sein. GI und glykämische Last erfassen nur einen Teil der Lebensmittelqualität. Auch Blutfette und die übrigen Nährstoffe spielen eine Rolle.'],
  [25,10,'Gemüse und Obst','Mehr Gemüse kann beim Abnehmen helfen. Bei Obst, Obstprodukten und stärkereichen Beilagen große Portionen vermeiden. Die Portionsgröße zählt mehr als Sortenlisten. Bei Insulintherapie die Kohlenhydrateinheiten (KE) des Obstes einplanen.'],
  [23,9,'Durstlöscher','Gezuckerte Getränke möglichst durch Wasser ersetzen. Alternativen sind ungesüßter Tee oder Kaffee, gegebenenfalls auch kalorienfrei gesüßte Getränke.'],
  [32,12,'Fruktose','Fruchtzucker in ganzen Lebensmitteln passt in eine ausgewogene Kost. Mit Fruktose gesüßte Getränke meiden, besonders bei einem Energieüberschuss.'],
  [29,11,'Süßstoffe','Gelegentlicher Einsatz ist innerhalb der jeweiligen Höchstmengen vertretbar. Bei Kindern und Jugendlichen fällt die zulässige absolute Tagesmenge gewichtsbedingt geringer aus. Der Atlas ist für Erwachsene ausgelegt.']
 ]],
 ['Fette, Fisch und Fleisch',[
  [7,4,'Weniger Fett','Eine fettreduzierte Kost ist eine Option zur Gewichtsabnahme. Eine pauschale Low-Fat-Vorgabe für Typ 2 lässt sich daraus nicht ableiten.'],
  [8,5,'Transfette','Industriell entstandene Transfette meiden. Die DDG hält natürliche Transfette bei Typ-2-Diabetes für wahrscheinlich unproblematisch.'],
  [9,5,'Gesättigte Fettsäuren','Bei Milchfett und anderen natürlichen Quellen kommt es auf maßvolle Portionen an. Stark verarbeitete Produkte mit zugesetzten gesättigten Fetten meiden.'],
  [10,5,'Ungesättigte Fettsäuren','Unabhängig von der Fettmenge auf einen hohen Anteil aus Lebensmitteln achten. Dafür empfiehlt die DDG keine Kapseln.'],
  [26,10,'Fisch','Fettreicher Fisch kann Blutfette und Entzündungszeichen günstig beeinflussen und möglicherweise das Herz-Kreislauf-Risiko senken. Auf nachhaltige Herkunft achten. Für Fischölpräparate reicht die Evidenz nicht.'],
  [27,11,'Fleisch','Bei eiweißbetonter Kost können auch tierische Lebensmittel einen Teil der Kohlenhydrate ersetzen. Das kann die Glukosewerte verbessern. Aus Umweltgründen die Fleischmenge an der DGE orientieren.']
 ]],
 ['Eiweiß, Nierenfunktion und höheres Alter',[
  [15,7,'Protein bei stabilem Gewicht','Bei intakter Nierenfunktion (GFR über 60 ml/min/1,73 m²) nennt die DDG unter 60 Jahren 10–25 % der Energie aus Protein und über 60 Jahren 15–25 %. Das genaue Alter 60 bleibt im Kasten offen. Bei eingeschränkter Nierenfunktion rät die DDG wegen möglicher Mangelernährung von einer pauschalen Senkung unter 0,8 g/kg täglich ab. Die ärztliche Planung hat Vorrang.'],
  [16,7,'Protein bei Gewichtsabnahme','Während einer begleiteten Reduktionskost von höchstens zwölf Monaten beschreibt die DDG 23–32 % der Energie aus Eiweiß als Option. Eine geringere Energiezufuhr verändert auch die dazugehörige Grammmenge. Nierenfunktion vorab klären.'],
  [21,8,'Geriatrische Situation','Selbstständigkeit erhalten, Mangelernährung und Unterzuckerungen verhindern. Bei geriatrischen Menschen rät die DDG davon ab, Übergewicht abzubauen. Die Situation lässt sich nicht am Geburtstag ablesen.']
 ]],
 ['Gewicht, Bewegung und Begleitung',[
  [1,2,'Für wen ist Abnehmen sinnvoll?','Bei Übergewicht die Indikation prüfen, Muskulatur erhalten und Gewichtszyklen vermeiden. Gerade im Alter kann ein Energiedefizit Muskelabbau und Stoffwechselrisiken begünstigen.'],
  [2,3,'Remission als Therapieziel','Den Umfang individuell vereinbaren. Nur für Adipositas mit angestrebter Diabetesremission nennt die DDG 15 kg Gewichtsabnahme als Orientierung. Eine Remission ist damit nicht garantiert.'],
  [4,3,'Gewicht halten','Keine Kostform ist eindeutig überlegen. Vorlieben, Risiken im Alter und langfristige Umsetzbarkeit besprechen. Während der Abnahme und beim anschließenden Halten des Gewichts engmaschige Ernährungsberatung einplanen.'],
  [3,3,'Digitale Unterstützung','Telemedizin und digitale Gesundheitsanwendungen können die Beratung leichter zugänglich machen und helfen, Gewohnheiten dauerhaft zu ändern.'],
  [5,4,'Nach dem Essen','Regelmäßige längere Bewegung bei niedriger Intensität, etwa Gehen nach den Mahlzeiten, unterstützt die Regulation von Gewicht und Blutzucker.'],
  [6,4,'Weniger Kohlenhydrate','Eine moderate Reduktion kann kurzfristig das Abnehmen erleichtern. Vollkorn, Hülsenfrüchte und Nüsse bevorzugen. Zum Gewichtserhalt kommen Low Carb und Low Fat je nach Vorliebe infrage. Unter Insulin braucht Low Carb eine engmaschige Therapiekontrolle.'],
  [11,5,'Intervallfasten','Zum Abnehmen unter ärztlicher Aufsicht möglich. Die DDG empfiehlt kein bestimmtes Schema allgemein.'],
  [12,6,'Formuladiäten','Energiearme Mahlzeitenersatzprogramme können Gewicht, Glukosewerte, Blutfette und weitere kardiovaskuläre Risikofaktoren verbessern. Vorab die Begleitung und Medikation klären.']
 ]],
 ['Besondere Situationen und Insulin',[
  [22,9,'Familie, Kultur und Lebenssituation','Verständnis der Beratung prüfen und auf Wunsch Angehörige einbeziehen. Essgewohnheiten, religiöses Fasten wie Ramadan und besondere Situationen wie Schwangerschaft in der Planung berücksichtigen.'],
  [13,6,'Gewicht unter Insulin','Insulin kann die Gewichtsabnahme erschweren. Das Behandlungsteam prüft, wie viel Insulin nötig ist. Die Dosis nie aufgrund eines Atlaswerts ändern.'],
  [35,14,'Hafertage bei ausgeprägter Insulinresistenz','Stationär empfiehlt die DDG zwei energiearme, ballaststoffreiche Tage mit Hafer oder anderen Faserquellen. Ambulant können bei zusätzlichem Übergewicht wiederholte zwei- bis dreitägige Haferphasen Gewicht und Insulinbedarf senken. Wegen des veränderten Insulinbedarfs nur mit dem Behandlungsteam planen.'],
  [33,12,'Alkohol und Unterzuckerung','Die DDG hält einen geringen Konsum im Rahmen der allgemeinen Empfehlungen für vereinbar mit guter Stoffwechseleinstellung. Das sagt wenig über andere Gesundheitsrisiken aus. Unter Insulin steigt nach größeren Mengen besonders nachts das Risiko einer schweren Unterzuckerung. Auch manche blutzuckersenkenden Tabletten erhöhen dieses Risiko. Besprich den Umgang damit vorab mit deinem Behandlungsteam.']
 ]],
 ['Mikronährstoffe und weitere Lebensmittel',[
  [34,13,'Vitamin B12 und Vitamin D','Nährstoffe möglichst über ausgewogene Kost decken. Diabetes allein begründet keine Routinepräparate. Wenn du Metformin einnimmst, besprich die regelmäßige Kontrolle deiner Vitamin-B12-Versorgung, vor allem bei Blutarmut oder Nervenbeschwerden. Ein bestätigter Mangel sollte ausgeglichen werden. Bei nachgewiesenem Vitamin-D-Mangel könnte ein Ausgleich die Insulinresistenz verbessern. Die Erfassung im Atlas belegt keinen Mangel.'],
  [28,11,'Zimt','Als Gewürz verwendbar. Die DDG empfiehlt Zimt nicht zur Behandlung des Diabetes.'],
  [30,11,'Probiotika und Synbiotika','Mögliche Effekte auf Glukose und Blutfette, eher bei mehreren Stämmen, reichen für eine allgemeine Präparateempfehlung nicht aus.'],
  [31,12,'Fermentierte Lebensmittel','Einzelne fermentierte Lebensmittel können die Blutzuckerregulation unterstützen.']
 ]]
]

const ddgSource=(page,topic='')=>link(src.ddg[1],'DDG 2026 · PDF-S. '+page+(topic?' · '+topic:''))
const ddgLink=(style='btn')=>jump('ddg','DDG · Ernährung bei Typ-2-Diabetes',style==='text'?'':style)
const ddgCount=ddgGroups.reduce((total,[,items])=>total+items.length,0)
function ddgTopic([id,page,title,body]){
 const source=ddgSource(id===34?'13–14':id===33?'12–13':page)
 const context=id===8?`<p class="small">Die WHO zählt beide Quellen zusammen und empfiehlt höchstens 1 % der Energie aus Transfettsäuren. Laut DGE ist der Unterschied im Risiko nicht abschließend geklärt. ${cite('whoTransOrigin')} ${cite('dgeTrans')} ${jump(...qualityExamples[6])}</p>`:
  id===27?`<p class="small">Die DGE nennt für gesunde Erwachsene von 18 bis 65 Jahren mit Mischkost höchstens 300 g Fleisch und Wurst pro Woche. ${cite('dgeMeat')}</p>`:
  id===34?`<p>${vitDLink()}</p>`:
  id===33?`<p><b>Am besten verzichtest du auf Alkohol.</b> Die DGE sieht keine sichere Menge. ${cite('dgeAlcohol')}</p>
   <details id="ddgAlcohol"><summary>Warum fehlen hier Trinkgrenzen?</summary><p>Im DDG-Kommentar stehen ältere Mengenangaben. Die Deutsche Hauptstelle für Suchtfragen nennt heute bewusst keine Schwelle mehr. Ein stabiler Blutzucker schließt etwa ein erhöhtes Krebsrisiko nicht aus. ${cite('dhsAlcohol')}</p></details>`:''
 return `<section class="ddg-topic" data-topic="${id}"><h3>${title}</h3><p>${body}</p>${context}<small>${source}</small></section>`
}
// Die Auswertung verlinkt auf dieselben redaktionellen Einträge.
// Die Texte sind keine persönlichen Referenzen und gelangen nicht in den Export.
const ddgRows={4:[15,16],5:[6,17,24,25,32],6:[7,8,9,10],7:[18,19,20,24],8:[34],31:[34]}
function ddgReading(i){
 const ids=ddgRows[i]
 if(!ids)return ''
 const entries=ddgGroups.flatMap(([,items])=>items).filter(([id])=>ids.includes(id))
 return `<div class="ddg"><div class="overline">DDG · Praxisempfehlung 2026</div><h2>${name(i)} bei Typ-2-Diabetes</h2>
  <p>Allgemeine Hinweise aus der Fachpublikation. Dein Profil und dein Tagesplan gehen hier nicht ein. Persönliche Ziele bitte mit dem Behandlungsteam festlegen.</p>
  ${entries.map(ddgTopic).join('')}
  ${[4,8,31].includes(i)?'<p>Bei Inkretintherapie sind auch Muskelkraft, Ernährungszustand und Trinkmenge wichtig. Mehr dazu im Abschnitt zur Behandlung mit Inkretinen.</p>':''}${ddgLink()}</div>`
}
// Ernährungsbegleitung im Fließtext ist kein 36. Empfehlungskasten.
function ddgIncretins(){
 return `<section class="info" id="ddgUpdate"><h2>Was ist bei einer Behandlung mit Inkretinen wichtig?</h2>
  <p>Medikamente wie Semaglutid oder Tirzepatid können den Appetit schon bei niedriger Dosis stark dämpfen. Plane die Ernährung möglichst vor Beginn mit einer Fachkraft. Kleine, nährstoffreiche Mahlzeiten mit Eiweiß und regelmäßiges Krafttraining helfen dir, Muskeln zu erhalten.</p>
  <p><b>Behalte auch die Kraft und die Trinkmenge im Blick.</b> Wenn du anhaltend erbrichst, kaum trinken kannst, dir schwindlig wird oder deine Kraft rasch nachlässt, hol bitte umgehend ärztlichen Rat. Auch Durchfall und entwässernde Medikamente können zu Flüssigkeitsmangel führen und die Nieren belasten.</p>
  <p><b>Sehr wenig Essen und rascher Gewichtsverlust zusammen</b> sind Anlass für eine zeitnahe Prüfung. Hier empfiehlt die DDG ein Multivitaminpräparat. Lass mit deinem Behandlungsteam klären, was du brauchst und was du bereits einnimmst. Für Diabetes allein gilt diese Empfehlung nicht.</p>
  <div class="detailLinks small">${ddgSource(13,'Begleittext zur Inkretintherapie')}${jump('protein-inkretine','Eiweiß beim Abnehmen und angepasste Gewichtsangabe')}</div>
  <details id="ddgSpecialist"><summary>Fachliche Details zu GLP-1, GIP/GLP-1 und Multivitaminen</summary>
   <p>Wenn eine begleitende Ernährungsberatung fehlt, empfiehlt die DDG spätestens bei der Erhaltungsdosis einen Rückblick auf 24 Stunden oder ein Ernährungsprotokoll. Prüfe dabei auch Eiweißquellen, Obst, Gemüse und Getränke. Ein einzelner Tag kann einen Mangel nicht nachweisen.</p>
   <p>Für die oben genannte Ausnahme nennt der Begleittext <b>100 % der empfohlenen Tageszufuhr</b> (RDA). Die DDG legt dafür weder eine feste Schwelle für den Gewichtsverlust noch ein bestimmtes Produkt fest. Die Prozentangabe auf der Packung kann sich auf andere Referenzwerte beziehen. Ich berechne daraus keine persönliche Dosis.</p>
   <p>Die europäischen Fachgesellschaften EASO und ESPEN empfehlen Ergänzungen nach Bedarf. Eiweißplanung und Trinkmenge müssen besonders bei Herz- oder Nierenerkrankungen individuell passen. ${cite('omm')}</p>
   <p>Die von der DDG angeführte Arbeit Nr. 215 beschreibt, wie sich Muskelabbau etwa anhand der Handkraft beurteilen lässt. Sie prüft keine Vitamin-Dosierung unter Inkretinen. ${cite('ddgMuscle')}</p>
  </details></section>`
}
function ddgPage(){
 const groups=ddgGroups.map(([title,items])=>
  `<details class="fold" open><summary>${title}</summary><div class="inside">${items.map(ddgTopic).join('')}</div></details>`).join('')
 return `<div class="read article ddg">
  <div class="overline">${jump('quellen','Quellen')} · Deutsche Diabetes Gesellschaft</div>
  <h1>Ernährung bei Typ-2-Diabetes</h1>
  <p>Die DDG empfiehlt, Essen, Bewegung und Medikamente gemeinsam zu planen. Hier findest du die ${ddgCount} Empfehlungskästen der <strong>Ausgabe 2026</strong> in eigenen Worten. Neu hinzugekommen ist der Begleittext zur Ernährung unter Inkretinen.</p>
  <p class="small">Skurk und Mitarbeitende · 2. Dezember 2026 · ${link(src.ddg[1],'Originalartikel beim Verlag')} · Für den Volltext kann ein Zugang nötig sein. Die Seitenzahlen zählen ab der ersten Seite des Artikels.</p>
  <label for="ddgSearch">Thema suchen</label>
  <input type="search" id="ddgSearch" aria-controls="ddgTopics ddgUpdate" placeholder="z. B. Metformin, Inkretine oder Hafertage" autocomplete="off" spellcheck="false">
  <div class="spread small"><span id="ddgResults" role="status">${ddgCount} Kästen und ein Begleittext</span><button class="none" data-ddg-clear hidden>Suche löschen</button></div>
  ${ddgIncretins()}
  <div id="ddgTopics">${groups}</div>
  <div class="links top">${jump('faq-suessstoffe','Süßstoffe und Blutzucker')}<button class="btn main" data-lesson="7">Ballaststoffe ausprobieren</button>${jump('analyse','Zur Analyse','btn')}</div>
  <section class="gap"><h2>Welche Angaben verwendet der Atlas?</h2>
   <p>Im passenden Erwachsenenprofil erscheint die DDG-Menge für Ballaststoffe als Beratungswert. Alle übrigen Themen dienen der Einordnung. Die Übersicht verwendet keine persönlichen Angaben. Bitte ändere Medikamente oder Therapieziele nur mit deinem Behandlungsteam.</p>
   <details><summary>Frühere Ausgaben und Quellenstand</summary>
    <p>Die Nachdrucke vom Frühjahr 2026 beziehen sich auf die frühere Fassung. Für Typ 1 gibt es eigene Empfehlungen.</p>
    ${kpRefs('ddgType2Print','ddgType1Print','ddg2025')}
    <p>Für diese Seite habe ich alle 35 Kästen sowie den Abschnitt zur Inkretintherapie mit dem Volltext vom Dezember 2026 abgeglichen. Stand 27.12.2026.</p></details>
  </section></div>`
}
function filterDdg(value){
 const normalize=s=>s.toLocaleLowerCase('de-DE').replace(/ß/g,'ss').replace(/[-‑\s]/g,'')
 const term=normalize(value.trim())
 let count=0
 for(const group of $('ddgTopics').children){
  let hits=0
  const heading=normalize(group.querySelector('summary').textContent)
  for(const entry of group.querySelectorAll('.ddg-topic')){
   entry.hidden=!!term&&!heading.includes(term)&&!normalize(entry.textContent).includes(term)
   if(!entry.hidden)hits++
   for(const detail of entry.querySelectorAll('details'))
    detail.open=!!term&&normalize(detail.textContent).includes(term)
  }
  group.hidden=hits===0
  group.open=hits>0
  count+=hits
 }
 const block=$('ddgUpdate'),extra=$('ddgSpecialist')
 const update=!!term&&normalize(block.textContent).includes(term)
 block.hidden=!!term&&!update
 extra.open=update&&normalize(extra.textContent).includes(term)
 const total=count+Number(update)
 $('ddgResults').textContent=term?
  (total?total+' Treffer'+(update?' · einschließlich Begleittext':''):'Kein Treffer. Versuche ein anderes Stichwort.'):
  `${ddgCount} Kästen und ein Begleittext`
 document.querySelector('[data-ddg-clear]').hidden=!value
}

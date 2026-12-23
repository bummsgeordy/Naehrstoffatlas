// DDG 2025, DOI 10.1055/a-2592-8207. Reihenfolge der Kästen im Original,
// gedruckte Seite, eigenes Stichwort und redaktionelle Kurzfassung.
// Der Themenüberblick liest weder Profil noch Protokoll aus.
const ddgGroups=[
 ['Ballaststoffe und Vollkorn',[
  [18,265,'Tagesmenge und Vielfalt','Jeden Tag unterschiedliche pflanzliche Quellen kombinieren. Die DDG nutzt 30 g am Tag für die Beratung und nennt ergänzend 15 g je 1.000 kcal. Für die genaue Menge ist die Evidenz gering. Der Kommentar nennt als Beispiel eine Steigerung von 20 auf 35 g pro Tag.'],
  [19,265,'Unlösliche Fasern','Für Kohlenhydrate bevorzugt ballaststoffreiche Lebensmittel wie Vollkorn wählen. Ein Zusatznutzen isolierter unlöslicher Fasern ist offen.'],
  [20,266,'Lösliche Fasern','Auch Hülsenfrüchte, Gemüse, Vollkorn und zuckerärmeres Obst kommen infrage. Präparate können kurzfristig Blutzucker und Blutfette, eventuell auch den Blutdruck verbessern. Der langfristige Nutzen ist unklar.'],
  [24,267,'Wie fein ist das Korn?','Ganze Körner können den Glukoseanstieg nach dem Essen dämpfen, besonders bei fehlender Insulinresistenz. Stark verarbeitetes Vollkorn zeigt diesen Vorteil nicht. Vollkorn kann bei Übergewicht die Energieaufnahme senken. Unter Insulin zuerst Kohlenhydrateinheiten (KE), dann den glykämischen Index berücksichtigen und mit der Therapie abstimmen.']
 ]],
 ['Mahlzeiten, Obst und Getränke',[
  [14,264,'Ernährungsformen','Mediterrane, vegetarische und vegane Kost sind möglich. Für alle drei gilt die Empfehlung, stärkearmes Gemüse und wenig verarbeitete Zutaten zu bevorzugen und raffinierten Zucker zu meiden. Für DASH, nordische Kost oder Paleo fehlt der DDG die Grundlage für eine spezielle Empfehlung bei Typ 2.'],
  [17,265,'Glykämischer Index (GI)','Quellen mit niedrigem GI können günstig sein. GI und glykämische Last erfassen nur einen Teil der Lebensmittelqualität. Auch Blutfette und die übrigen Nährstoffe spielen eine Rolle.'],
  [25,267,'Gemüse und Obst','Mehr Gemüse kann beim Abnehmen helfen. Bei Obst, Obstprodukten und stärkereichen Beilagen große Portionen vermeiden. Die Portionsgröße zählt mehr als Sortenlisten. Bei Insulintherapie die KE des Obstes einplanen.'],
  [23,266,'Durstlöscher','Gezuckerte Getränke möglichst durch Wasser ersetzen. Alternativen sind ungesüßter Tee oder Kaffee, gegebenenfalls auch kalorienfrei gesüßte Getränke.'],
  [32,270,'Fruktose','Fruchtzucker in ganzen Lebensmitteln passt in eine ausgewogene Kost. Mit Fruktose gesüßte Getränke meiden, besonders bei einem Energieüberschuss.'],
  [29,269,'Süßstoffe','Gelegentlicher Einsatz ist innerhalb der jeweiligen Höchstmengen vertretbar. Bei Kindern und Jugendlichen fällt die zulässige absolute Tagesmenge gewichtsbedingt geringer aus. Der Atlas ist für Erwachsene ausgelegt.']
 ]],
 ['Fette, Fisch und Fleisch',[
  [7,262,'Weniger Fett','Eine fettreduzierte Kost ist eine Option zur Gewichtsabnahme. Eine pauschale Low-Fat-Vorgabe für Typ 2 lässt sich daraus nicht ableiten.'],
  [8,262,'Transfette','Industriell entstandene Transfette meiden. Natürlich vorkommende bewertet die DDG als wahrscheinlich unproblematisch.'],
  [9,262,'Gesättigte Fettsäuren','Bei Milchfett und anderen natürlichen Quellen kommt es auf maßvolle Portionen an. Stark verarbeitete Produkte mit zugesetzten gesättigten Fetten meiden.'],
  [10,263,'Ungesättigte Fettsäuren','Unabhängig von der Fettmenge auf einen hohen Anteil aus Lebensmitteln achten. Dafür empfiehlt die DDG keine Kapseln.'],
  [26,268,'Fisch','Fettreicher Fisch kann den Fettstoffwechsel günstig beeinflussen und möglicherweise das Herz-Kreislauf-Risiko senken. Auf nachhaltige Herkunft achten. Für Fischölpräparate reicht die Evidenz nicht.'],
  [27,268,'Fleisch','Bei eiweißbetonter Kost können auch tierische Lebensmittel einen Teil der Kohlenhydrate ersetzen. Das kann die Glukosewerte verbessern. Aus Umweltgründen die Fleischmenge an der DGE orientieren.']
 ]],
 ['Eiweiß, Nierenfunktion und höheres Alter',[
  [15,264,'Protein bei stabilem Gewicht','Bei intakter Nierenfunktion (GFR über 60 ml/min/1,73 m²) nennt die DDG unter 60 Jahren 10–25 % der Energie aus Protein und über 60 Jahren 15–25 %. Das genaue Alter 60 bleibt im Kasten offen. Bei eingeschränkter Nierenfunktion rät die DDG wegen möglicher Mangelernährung von einer pauschalen Senkung unter 0,8 g/kg täglich ab. Die ärztliche Planung hat Vorrang.'],
  [16,265,'Protein bei Gewichtsabnahme','Während einer begleiteten Reduktionskost von höchstens zwölf Monaten beschreibt die DDG 23–32 % der Energie aus Eiweiß als Option. Eine geringere Energiezufuhr verändert auch die dazugehörige Grammmenge. Nierenfunktion vorab klären.'],
  [21,266,'Geriatrische Situation','Selbstständigkeit erhalten, Mangelernährung und Unterzuckerungen verhindern. Bei geriatrischen Menschen rät die DDG davon ab, Übergewicht abzubauen. Die Situation lässt sich nicht am Geburtstag ablesen.']
 ]],
 ['Gewicht, Bewegung und Begleitung',[
  [1,260,'Für wen ist Abnehmen sinnvoll?','Bei Übergewicht die Indikation prüfen, Muskulatur erhalten und Gewichtszyklen vermeiden. Gerade im Alter kann ein Energiedefizit Muskelabbau und Stoffwechselrisiken begünstigen.'],
  [2,260,'Remission als Therapieziel','Den Umfang individuell vereinbaren. Nur für Adipositas mit angestrebter Diabetesremission nennt die DDG 15 kg Gewichtsabnahme als Orientierung. Eine Remission ist damit nicht garantiert.'],
  [4,261,'Gewicht halten','Keine Kostform ist eindeutig überlegen. Vorlieben, Risiken im Alter und langfristige Umsetzbarkeit besprechen. Während der Abnahme und beim anschließenden Halten des Gewichts engmaschige Ernährungsberatung einplanen.'],
  [3,260,'Digitale Unterstützung','Telemedizin und digitale Gesundheitsanwendungen können die Beratung leichter zugänglich machen und helfen, Gewohnheiten dauerhaft zu ändern.'],
  [5,261,'Nach dem Essen','Regelmäßige längere Bewegung bei niedriger Intensität, etwa Gehen nach den Mahlzeiten, unterstützt die Regulation von Gewicht und Blutzucker.'],
  [6,261,'Weniger Kohlenhydrate','Eine moderate Reduktion kann kurzfristig das Abnehmen erleichtern. Vollkorn, Hülsenfrüchte und Nüsse bevorzugen. Zum Gewichtserhalt kommen Low Carb und Low Fat je nach Vorliebe infrage. Unter Insulin braucht Low Carb eine engmaschige Therapiekontrolle.'],
  [11,263,'Intervallfasten','Zum Abnehmen unter ärztlicher Aufsicht möglich. Die DDG empfiehlt kein bestimmtes Schema allgemein.'],
  [12,263,'Formuladiäten','Energiearme Mahlzeitenersatzprogramme können Gewicht, Glukosewerte, Blutfette und weitere kardiovaskuläre Risikofaktoren verbessern. Vorab die Begleitung und Medikation klären.']
 ]],
 ['Besondere Situationen und Insulin',[
  [22,266,'Familie, Kultur und Lebenssituation','Verständnis der Beratung prüfen und auf Wunsch Angehörige einbeziehen. Essgewohnheiten, religiöses Fasten wie Ramadan und besondere Situationen wie Schwangerschaft in der Planung berücksichtigen.'],
  [13,263,'Gewicht unter Insulin','Insulin kann die Gewichtsabnahme erschweren. Das Behandlungsteam prüft, wie viel Insulin nötig ist. Die Dosis nie aufgrund eines Atlaswerts ändern.'],
  [35,271,'Hafertage bei ausgeprägter Insulinresistenz','Stationär empfiehlt die DDG zwei energiearme, ballaststoffreiche Tage mit Hafer oder anderen Faserquellen. Ambulant können bei zusätzlichem Übergewicht wiederholte zwei- bis dreitägige Haferphasen Gewicht und Insulinbedarf senken. Wegen des veränderten Insulinbedarfs nur mit dem Behandlungsteam planen.'],
  [33,270,'Alkohol und Unterzuckerung','Die DDG hält einen geringen Konsum im Rahmen der allgemeinen Empfehlungen für vereinbar mit guter Stoffwechseleinstellung. Bei riskantem Konsum oder Abhängigkeit über Folgeschäden aufklären. Größere Mengen erhöhen unter Insulin das Risiko schwerer nächtlicher Unterzuckerungen. Nahrungsaufnahme und gegebenenfalls höhere nächtliche Zielwerte vorab mit dem Behandlungsteam besprechen.']
 ]],
 ['Mikronährstoffe und weitere Lebensmittel',[
  [34,270,'Vitamin B12 und Vitamin D','Nährstoffe möglichst über ausgewogene Kost decken. Diabetes allein begründet keine Routinepräparate. Unter Metformin auf einen Vitamin-B12-Mangel achten und ihn ausgleichen. Bei nachgewiesenem Vitamin-D-Mangel könnte ein Ausgleich die Insulinresistenz verbessern. Die Erfassung im Atlas belegt keinen Mangel.'],
  [28,269,'Zimt','Als Gewürz verwendbar. Die DDG empfiehlt Zimt nicht zur Behandlung des Diabetes.'],
  [30,269,'Probiotika und Synbiotika','Mögliche Effekte auf Glukose und Blutfette, eher bei mehreren Stämmen, reichen für eine allgemeine Präparateempfehlung nicht aus.'],
  [31,269,'Fermentierte Lebensmittel','Einzelne fermentierte Lebensmittel können die Blutzuckerregulation unterstützen.']
 ]]
]

const ddgPdf=src.ddg[1].split('#')[0]
const ddgLink=(style='btn')=>jump('ddg','DDG · Ernährung bei Typ-2-Diabetes',style==='text'?'':style)
const ddgCount=ddgGroups.reduce((total,[,items])=>total+items.length,0)
function ddgTopic([id,page,title,body]){
 // Das Titelblatt der DDG-PDF liegt vor S259.
 const source=link(ddgPdf+'#page='+(page-257),'DDG 2025 · S'+page)
 const context=id===27?`<p class="small">Die DGE nennt für gesunde Erwachsene von 18 bis 65 Jahren mit Mischkost höchstens 300 g Fleisch und Wurst pro Woche. ${cite('dgeMeat')}</p>`:
  id===34?`<p>${vitDLink()}</p>`:
  id===33?`<p class="small">Die DGE sieht keine sichere Alkoholmenge und rät zum Verzicht. ${cite('dgeAlcohol')}</p>`:''
 return `<section class="ddg-topic" data-topic="${id}"><h3>${title}</h3><p>${body}</p>${context}<small>${source}</small></section>`
}
// Die Auswertung verlinkt auf dieselben redaktionellen Einträge.
// Die Texte sind keine persönlichen Referenzen und gelangen nicht in den Export.
const ddgRows={4:[15,16],5:[6,17,24,25,32],6:[7,8,9,10],7:[18,19,20,24],8:[34],31:[34]}
function ddgReading(i){
 const ids=ddgRows[i]
 if(!ids)return ''
 const entries=ddgGroups.flatMap(([,items])=>items).filter(([id])=>ids.includes(id))
 return `<div class="ddg"><div class="overline">DDG · Praxisempfehlung 2025</div><h2>${name(i)} bei Typ-2-Diabetes</h2>
  <p>Allgemeine Hinweise aus der Fachpublikation. Dein Profil und dein Tagesplan gehen hier nicht ein. Persönliche Ziele bitte mit dem Behandlungsteam festlegen.</p>
  ${entries.map(ddgTopic).join('')}
  <p class="small">Für Dezember 2026 liegt ein Änderungshinweis vor. Den Volltext dieser Ausgabe konnte ich noch nicht prüfen.</p>${ddgLink()}</div>`
}
function ddgPage(){
 const groups=ddgGroups.map(([title,items])=>
  `<details class="fold" open><summary>${title}</summary><div class="inside">${items.map(ddgTopic).join('')}</div></details>`).join('')
 return `<div class="read article ddg">
  <div class="overline">${jump('quellen','Quellen')} · Deutsche Diabetes Gesellschaft</div>
  <h1>Ernährung bei Typ-2-Diabetes</h1>
  <p>Die DDG empfiehlt, Essen, Bewegung und Medikamente gemeinsam zu planen. Hier findest du die ${ddgCount} Empfehlungskästen der <strong>Ausgabe 2025</strong> in eigenen Worten.</p>
  <details class="fold info" id="ddgUpdate"><summary>Neu im Dezember 2026 · GLP-1 und GIP/GLP-1</summary><p>Für eine Therapie mit GLP-1- oder dualen GIP/GLP-1-Rezeptoragonisten nennt die DDG als neue Themen die Beobachtung der Ernährung, eine ausreichende Versorgung mit Eiweiß und Mikronährstoffen sowie den Muskelerhalt.</p><small>Grundlage ist der öffentliche Hinweis vom 2. Dezember. ${cite('ddgUpdate')} Der Abgleich mit dem Volltext 2026 steht aus.</small></details>
  <p class="small"><b>Welche Fassung ist gemeint?</b> Die im Frühjahr 2026 erschienenen Artikel in „Die Diabetologie“ sind Nachdrucke der Empfehlungen von 2025. Die 35 Kästen hier beziehen sich auf Typ 2. Für Typ 1 gibt es eigene Empfehlungen.</p>
  ${kpRefs('ddgType2Print','ddgType1Print')}
  <h2 class="top">Themen der DDG 2025</h2>
  <label for="ddgSearch">Thema suchen</label>
  <input type="search" id="ddgSearch" aria-controls="ddgTopics" placeholder="z. B. Metformin, Eiweiß, Hafertage" autocomplete="off" spellcheck="false">
  <div class="spread small"><span id="ddgResults" role="status">${ddgCount} Themen in ${ddgGroups.length} Gruppen</span><button class="none" data-ddg-clear hidden>Suche löschen</button></div>
  <div id="ddgTopics">${groups}</div>
  <div class="links top"><button class="btn main" data-lesson="7">Ballaststoffe ausprobieren</button>${jump('analyse','Zur Analyse','btn')}</div>
  <section class="gap"><h2>Welche Angaben verwendet der Atlas?</h2>
   <p>Im passenden Erwachsenenprofil erscheint die DDG-Menge für Ballaststoffe als Beratungswert. Alle übrigen Themen dienen der Einordnung. Die Übersicht verwendet keine persönlichen Angaben. Bitte ändere Medikamente oder Therapieziele nur mit deinem Behandlungsteam.</p>
   <p class="small">Skurk und Mitarbeitende · Diabetologie und Stoffwechsel 2025, Band 20, S259–S277 · ${link(ddgPdf,'Volltext bei der DDG (PDF)')} · ${link('https://doi.org/10.1055/a-2592-8207','DOI')}<br>Quellenabgleich am 23.12.2026</p>
  </section></div>`
}
function filterDdg(value){
 const normalize=s=>s.toLocaleLowerCase('de-DE').replace(/ß/g,'ss').replace(/[-‑ ]/g,'')
 const term=normalize(value.trim())
 let count=0
 for(const group of $('ddgTopics').querySelectorAll('details')){
  let hits=0
  const heading=normalize(group.querySelector('summary').textContent)
  for(const entry of group.querySelectorAll('.ddg-topic')){
   entry.hidden=!!term&&!heading.includes(term)&&!normalize(entry.textContent).includes(term)
   if(!entry.hidden)hits++
  }
  group.hidden=hits===0
  group.open=hits>0
  count+=hits
 }
 const update=!!term&&normalize($('ddgUpdate').textContent).includes(term)
 $('ddgUpdate').open=update
 $('ddgUpdate').classList.toggle('ddg-match',update)
 $('ddgResults').textContent=term?
  (count?count+' Treffer'+(update?' und Ergänzung 2026 oben':''):update?'Siehe Ergänzung 2026 oben.':'Kein Treffer. Versuche ein anderes Stichwort.'):
  `${ddgCount} Themen in ${ddgGroups.length} Gruppen`
 document.querySelector('[data-ddg-clear]').hidden=!value
}

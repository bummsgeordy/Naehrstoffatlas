
const dgeBase='https://www.dge.de/wissenschaft/referenzwerte/'
Object.assign(src,{
 fiber:['Ballaststoffe · DGE','https://www.dge.de/gesunde-ernaehrung/faq/ausgewaehlte-fragen-und-antworten-zu-ballaststoffen/'],
 efFiber:['EFSA · Dietary fibre, 2010','https://doi.org/10.2903/j.efsa.2010.1462'],
 senior:['ESPEN · Geriatrie 2022, R2','https://www.espen.org/files/ESPEN-Guidelines/ESPEN_practical_guideline_Clinical_nutrition_and_hydration_in_geriatrics.pdf#page=3'],
 salt:['Speisesalz · DGE','https://www.dge.de/gesunde-ernaehrung/faq/speisesalz'],
 fe:['Eisen · DGE/ÖGE',dgeBase+'eisen/'],iod:['Jod · DGE/ÖGE',dgeBase+'jod/'],vitc:['Vitamin C · DGE/ÖGE',dgeBase+'vitamin-c/'],zinc:['Zink · DGE/ÖGE',dgeBase+'zink/'],sodium:['Natrium · DGE/ÖGE',dgeBase+'natrium/'],
 method:['Was sagt ein Referenzwert aus? · DGE','https://www.dge.de/gesunde-ernaehrung/faq/referenzwerte/'],
 whosalt:['WHO · Sodium reduction','https://www.who.int/news-room/fact-sheets/detail/sodium-reduction'],
 usb12:['NIH ODS · Vitamin B12, Tabelle 1','https://ods.od.nih.gov/factsheets/VitaminB12-HealthProfessional/'],
 efVitD:['EFSA · Vitamin D, angemessene Zufuhr 2016','https://doi.org/10.2903/j.efsa.2016.4547'],
 efUL:['EFSA · Vitamin D, Obergrenze 2023','https://doi.org/10.2903/j.efsa.2023.8145'],
 easd:['DNSG/EASD · Ernährung bei Diabetes 2023','https://doi.org/10.1007/s00125-023-05894-8'],
 ddg:['DDG · Ernährung bei Typ-2-Diabetes 2026, PDF-S. 8 · Ballaststoffe','https://doi.org/10.1055/a-2874-4254'],
 ddg2025:['DDG · frühere Ausgabe 2025, S265','https://www.ddg.info/fileadmin/user_upload/05_Behandlung/01_Leitlinien/Praxisempfehlungen/2025/PE_Empfehlungen_zur_Ernaehrungs_fuer_Personen_mit_Typ-2-Diabetes_mellitus_2025.pdf#page=8'],
 ddgType1Print:['DDG · Typ 1, Nachdruck 2026','https://doi.org/10.1007/s11428-026-01471-w'],
 ddgType2Print:['DDG · Typ 2, Nachdruck 2026','https://doi.org/10.1007/s11428-026-01472-9'],
 dhsAlcohol:['Deutsche Hauptstelle für Suchtfragen · Risikokommunikation, S. 3','https://www.dhs.de/fileadmin/user_upload/images/headerbilder/suechte/2026-02-03_Ergebnispapier_AG_Umgang_mit_Alkohol_final_NEU.pdf#page=3'],
 ddgMuscle:['Europäischer Konsens zur Beurteilung von Muskelkraft und Muskelabbau · 2019','https://pmc.ncbi.nlm.nih.gov/articles/PMC6322506/'],
 dgeMeat:['DGE · Fleisch und Wurst','https://www.dge.de/gesunde-ernaehrung/gut-essen-und-trinken/dge-empfehlungen/fleisch-und-wurst/'],
 dgeAlcohol:['DGE · Position zu Alkohol','https://www.dge.de/wissenschaft/stellungnahmen-und-positionspapiere/positionen/alkohol/'],
 ada:['ADA · Standards of Care 2027, 5.19 und 5.23','https://doi.org/10.2337/dc27-S005']
})
// Die Fundstellen der Atlas-Zeilen und des Vergleichs stammen aus demselben Katalog.
const atlasCells={dgeCarb:[5,'D'],dgeFat:[6,'D'],efB12:[8,'E'],efB2:[9,'E'],efCa:[10,'E'],efMg:[11,'E'],efSalt:[28,'E'],efFol:[29,'E'],efK:[30,'E'],efFe:[36,'E'],efIod:[37,'E'],efC:[38,'E'],efZn:[39,'E'],efNa:[40,'E']}
for(const [k,[i,a]] of Object.entries(atlasCells)){
 const row=materiaIndex.rows[materiaRows[i]]
 src[k]=[materiaIndex.systems[a]+' · '+row.label,materiaIndex.urls[row.refs[a].src]]
}
const editorialSources={
 nvsRecall:['Max Rubner-Institut · NVS II, Tabellen 3 und 4','https://www.mri.bund.de/fileadmin/MRI/Institute/EV/Lebensmittelverzehr_N%C3%A4hrstoffzufuhr_24h-recalls-neu.pdf#page=12'],
 ironStatus:['Onkopedia · Eisenstoffwechsel, Abschnitt 3.5','https://www.onkopedia.com/de/onkopedia/guidelines/eisenmangel-und-eisenmangelanaemie/%40%40guideline/html/index.html'],
 b12Label:['EU · Nährwertkennzeichnung, Anhang XIII Teil A','https://eur-lex.europa.eu/legal-content/DE/TXT/PDF/?uri=CELEX:32011R1169#page=44'],
 b12Met:['MHRA · Metformin und Vitamin B12','https://www.gov.uk/drug-safety-update/metformin-and-reduced-vitamin-b12-levels-new-advice-for-monitoring-patients-at-risk'],
 dgeB12FAQ:['DGE · Vitamin B12, Fragen und Antworten','https://www.dge.de/gesunde-ernaehrung/faq/vitamin-b12/'],
 iomB12:['Institute of Medicine (IOM) · Vitamin B12, Summary (1998)','https://www.ncbi.nlm.nih.gov/books/NBK114302/?report=printable'],
 auNutrients:['Australien und Neuseeland · Verzeichnis der Nährstoffreferenzen','https://www.eatforhealth.gov.au/nutrient-reference-values/nutrients'],
 whoSodiumGuide:['WHO · Natrium, Empfehlung und Begründung 2012','https://www.ncbi.nlm.nih.gov/sites/books/NBK133292/'],
 whoDiet:['WHO · Healthy diet','https://www.who.int/news-room/fact-sheets/detail/healthy-diet'],
 dgeSugar:['DGE, DAG und DDG · Freie Zucker','https://www.dge.de/wissenschaft/stellungnahmen-und-positionspapiere/stellungnahmen/quantitative-empfehlung-zur-zuckerzufuhr-in-deutschland/'],
 efSugar:['EFSA · Bewertung von Zucker','https://www.efsa.europa.eu/en/news/added-and-free-sugars-should-be-low-possible'],
 dgaSugar:['US-Ernährungsleitlinie · Zucker','https://www.realfood.gov/documents/DGA.pdf#page=5'],
 dgeFluoride:['DGE · Fluoridgesamtzufuhr','https://www.dge.de/gesunde-ernaehrung/faq/fluorid'],
 efFluoride:['EFSA · Sicherheitsbewertung 2025','https://www.efsa.europa.eu/en/news/fluoride-safety-updated-intake-levels-all-ages'],
 efEnergy:['EFSA · Energie, Tabelle 1','https://www.efsa.europa.eu/sites/default/files/2017_09_DRVs_summary_report.pdf#page=22'],
 iomFe:['Institute of Medicine (IOM) · Eisen, Bericht von 2001','https://www.ncbi.nlm.nih.gov/sites/books/NBK222309/'],
 ironFAQ:['DGE · Eisen in Lebensmitteln','https://www.dge.de/gesunde-ernaehrung/faq/eisen/'],
 efFeSafe:['EFSA · Sichere Eisenaufnahme (2024)','https://doi.org/10.2903/j.efsa.2024.8819'],
 dgeBalance:['DGE · Stickstoffbilanz und Bedarf','https://www.dge.de/gesunde-ernaehrung/faq/ausgewaehlte-fragen-und-antworten-zu-protein-und-unentbehrlichen-aminosaeuren/'],
 dgaProtein:['US-Ernährungsleitlinie 2025–2030 · Protein','https://cdn.realfood.gov/DGA_508.pdf#page=3'],
 dgaStudies:['Wissenschaftlicher Bericht · Protein','https://www.realfood.gov/documents/Scientific%20Report_508.pdf#page=58']
}
Object.assign(src,editorialSources)
const agencies={
 S:['ESPEN','■','#21664f','Europäische Gesellschaft für klinische Ernährung und Stoffwechsel','Geriatrische Leitlinie mit individueller Anpassung.','senior'],
 D:['DGE/ÖGE','●','#234d72','Referenzwerte für Deutschland und Österreich','Für gesunde Bevölkerungsgruppen. Eine empfohlene Zufuhr berücksichtigt die Streuung des Bedarfs. Ein Schätzwert beruht auf einer weniger genauen Bedarfsableitung. Richtwerte geben Orientierung. Für Speisesalz und Energie gelten eigene Veröffentlichungen der DGE.','method'],
 E:['EFSA','◆','#93456f','Europäische Behörde für Lebensmittelsicherheit','Die EFSA beurteilt Nährstoffbedarf und Sicherheit getrennt. Der PRI orientiert sich am Bedarf fast aller Gesunden einer Gruppe. Eine Obergrenze bewertet Risiken dauerhaft hoher Zufuhr und ist kein Ziel.','efsa'],
 W:['WHO','▲','#98620f','Weltgesundheitsorganisation','Das bevölkerungsbezogene Ziel für Natrium dient der Blutdruck- und Herz-Kreislauf-Prävention. Unter 2 g Natrium entsprechen weniger als 5 g Salz. Die WHO gibt eine starke Empfehlung für Erwachsene.','whosalt'],
 N:['IOM','■','#206d68','Institute of Medicine · USA und Kanada','Die Recommended Dietary Allowance (RDA) ist eine Referenz für gesunde Bevölkerungsgruppen. Für Eisen folgt der Atlas den physiologischen Gruppen im IOM-Bericht. Für Vitamin B12 fasst das NIH die Werte zusammen.','iomFe'],
 G:['EASD','✦','#18605c','Europäische Diabetesgesellschaft · DNSG 2023','Die Arbeitsgruppe bewertet die Evidenz je Empfehlung. Für mindestens 35 g Ballaststoffe pro Tag stuft sie die Evidenz als moderat ein. Für die bedingten Proteinbereiche ist die Evidenz gering.','easd'],
 B:['DDG','■','#835013','Deutsche Diabetes Gesellschaft · 2026','Die DDG nennt bei Typ-2-Diabetes eine Beratungsgröße. Für die genaue Ballaststoffmenge bewertet sie die Evidenz als gering.','ddg'],
 A:['ADA','▼','#864368','American Diabetes Association · 2027','Kapitel 5 bewertet die Empfehlungen zu Ballaststoffen (5.23) und Natrium (5.19) jeweils mit B. Das ist die eigene Einstufung der ADA und nicht direkt mit einer GRADE-Stufe vergleichbar. Die Natriumempfehlung steht unter dem Vorbehalt der klinischen Eignung.','ada']
}
const moreRows=new Set()
const unavailable=()=>!!p.stage||clinicalHold(p)
const kind={adjusted:'Atlas-Modell mit korrigiertem Gewicht',interval:'Schätzbereich',gt:'Richtwert',guide:'Richtwert',context:'Bei PAL bis 1,7',group:'Gruppenmittel',equiv:'Salzäquivalent',safe:'Sicher und angemessen',advice:'Beratungswert',ai:'Angemessene Zufuhr',point:'Empfohlene Zufuhr',est:'Schätzwert',min:'Mindestens',max:'Bis zu',lt:'Unter',band:'Bereich',ul:'Tolerierbare Obergrenze',energy:'Schätzung',pri:'PRI',rda:'RDA'}
let allSources=false, hiddenSources=new Set()
const refs=(i,cal=completeEnergy(sum()))=>conflictFor(i)?[]:p.stage?phaseRules(i,p):tagged(i,i===7&&incompleteLog()?0:cal,p)
function scope(i){
 if(conflictFor(i))return '⚠ Zielkonflikt'
 if(i===4&&clash())return 'Protein individuell planen'
 if(p.lowIntake)return 'Ziele ausgesetzt'
 if(p.stage)return phaseAllowed(p)?'':phaseReason(i,p)
 if(unavailable())return 'Klinische Einordnung offen'
 if(i===3&&trainingModel(p)?.open)return 'Gesamtverbrauch offen'
 if(p.diabetes){
  if([7,28,40].includes(i))return 'Diabetes-spezifisch'
  if(i===4)return 'Voraussetzungen offen'
  if([5,6].includes(i))return 'Individuelle Verteilung'
  return 'Allgemeiner Vergleich'
 }
 if(i===4&&p.age<65&&p.training===1&&normal())return muscleFocus()?'Sport · über 5 Std./Woche':'Bedarf · allgemeiner Vergleich'
 if(i===4&&proteinWeight(p))return 'Korrigiert · ≈ '+fmt(proteinWeight(p).adjusted,1)+' kg'
 if(i===4&&!normal())return 'Bezugsgewicht offen'
 if(i===36&&!refs(36,0).length)return p.iron===4?'Nach Geburt · Zeitraum offen':p.iron===2?'Gruppe offen':'Angabe fehlt'
 if(i===39&&!p.phytate)return 'Phytat offen'
 return ''
}
function why(i){
 if(conflictFor(i))return ''
 if(i===4&&p.kidney&&p.sarc)return 'Eine persönliche Zielmenge lässt sich hier nicht ableiten.'
 if(p.lowIntake)return i===3?'Versuche nach längerer Zeit mit kaum Nahrung nicht, fehlende Kalorien auf einmal nachzuholen. Lass den Kostaufbau ärztlich begleiten.':''
 if(p.stage)return phaseAllowed(p)?phaseNote(i,p):''
 if(unavailable())return 'Für diese Kombination ist noch keine Regel freigegeben. Deshalb erscheint nur die Zufuhr.'
 if(p.training===1&&trainingModel(p)?.open){
  if(i===3)return 'Für den Alltag allein sind es etwa '+fmt(trainingModel(p).baseKcal,0)+' kcal pro Tag. Ohne zusätzliche Trainingsenergie ist der Gesamtverbrauch offen.'
  if([46,47].includes(i))return 'Die EFSA rechnet pro Energieeinheit. Dafür fehlt die Trainingsenergie.'
 }
 if(i===4&&modelEligible(p))return p.skipModel?modelExcluded:'Die gestrichelten Marker zeigen eine Modellrechnung des Atlas mit korrigiertem Gewicht. Die Fachgesellschaften liefern die Faktoren. Bitte plane die persönliche Menge individuell.'
 if(!p.diabetes)return ''
 if(i===4)return 'Für die Proteinbereiche von EASD und DDG sind unter anderem Nierenfunktion und Gewichtsziel wichtig. Ohne diese Einordnung bleibt der Marker offen. Laborwerte werden hier nicht erhoben.'
 if([5,6].includes(i))return 'Für Typ-2-Diabetes ist hier keine pauschale Makronährstoffverteilung hinterlegt. Die Auswahl der Lebensmittel und die individuelle Therapie sind mitentscheidend.'
 if([7,28,40].includes(i))return 'Für diesen Vergleich gelten die hinterlegten Diabetesempfehlungen.'
 return 'In den hier ausgewerteten Quellen ist für Typ-2-Diabetes kein eigener Zahlenwert für diese Zeile hinterlegt. Als Orientierung dient der allgemeine Vergleich.'
}
const fmtRef=(o,i)=>o.t==='adjusted'?'≈ '+fmt(o.x,0)+' g':o.t==='interval'?o.x.map(x=>fmt(x,2)).join('–')+' '+unit(i):i===31?vitDRef(o):o.t==='band'?o.x.join('–')+' E%':[5,6].includes(i)?(o.t==='gt'?'> ':'')+fmt(o.x)+' E%':({min:'≥ ',max:'≤ ',lt:'< ',ul:'Obergrenze ',group:'≈ ',energy:'≈ '}[o.t]||'')+fmt(o.x,i===3?0:i===7?1:2)+' '+unit(i)
// Einige Quellen liefern Kontext, ohne den Balken oder seine Skala zu verändern.
const hasMark=o=>!['ul','group','context','equiv'].includes(o.t)&&!(o.k==='iomFe'&&!o.basis.sex&&o.basis.iron===1)
const ref=i=>refs(i)[0]?.x??null
const refstr=(i,cal)=>conflictFor(i)?conflictEvidence(i,true):i===4&&clash()?'Protein individuell planen · Bitte ärztlich klären · Hintergrund KDIGO 2024 und ESPEN 2022 (ältere Menschen)':goalSources(i,cal).map(o=>(o.agency||agencies[o.a][0])+' '+fmtRef(o,i)+' ('+kind[o.t]+')'+(originText(i,o)?' ('+originText(i,o)+')':'')+' · '+locator(i,o)+' · '+referenceUrl(src[o.k][1],o.basis?.sex)+(o.t==='adjusted'?' · Gewichtsmodell '+src.omniWeight[1]:'')).join(' | ')||scope(i)||(p.stage?phaseReason(i,p):'offen')
const label=i=>scope(i)||kind[refs(i)[0]?.t]||'Offen'
const badge=(a,title=agencies[a][0])=>`<span aria-hidden="true" style="color:${agencies[a][2]}">${agencies[a][1]}</span> ${title}`

// Fachliche Einordnung und Darstellung. Die Berechnung bleibt in Materia.
function authorApplies(){
 return !highTraining(p)&&suitable()&&p.age<65&&refs(4,0).some(o=>o.k==='protein')
}
const proteinOpinion='Für mich sind die aus Stickstoffbilanzen abgeleiteten 0,8 g/kg täglich eher ein Mindestmaß. Ein Optimum ist damit nicht belegt. Gesunden, normalgewichtigen Erwachsenen von 19 bis 64 Jahren empfehle ich als Orientierung 1,2 g/kg täglich, den unteren Rand der US-Ernährungsleitlinie.'
function proteinVoice(example=false){
 return `<aside class="voice"><strong>Meine Einordnung</strong>
 <p>${proteinOpinion}</p>
 ${example?'<p>Bei 70 kg wären das 84 g pro Tag.</p>':''}
 <details class="fold" open><summary>Wie unterscheiden sich die Aussagen?</summary>
 <p>Die DGE/ÖGE berücksichtigt einen Zuschlag für die Streuung des Bedarfs. Die 0,8 g/kg sind eine empfohlene Zufuhr für eine Gruppe. „Mindestmaß“ ist meine persönliche Einordnung, keine physiologische Untergrenze. ${cite('dgeBalance')}</p>
 <p>Die nordamerikanische RDA beträgt ebenfalls 0,8 g/kg. Die US-Ernährungsleitlinie 2025–2030 nennt 1,2–1,6 g/kg pro Tag, angepasst an den Energiebedarf. Viele der zugrunde liegenden Studien untersuchten Menschen mit Übergewicht bei verringerter Kalorienzufuhr. Ein optimales Niveau für alle Gesunden lässt sich daraus nicht ableiten.</p>
 <p class="small">${link(materiaIndex.urls.N_protein,'DRI · Protein')} · ${cite('dgaProtein')} · ${cite('dgaStudies')}</p></details></aside>`
}
const readingNotes={
 protein:'Bei 70 kg ergeben sich aus 0,8 g/kg täglich 56 g, aus 0,83 g/kg rund 58 g. Die Differenz von 2 g ist keine Messung des eigenen Bedarfs.',
 proteinPct:'Energieprozent (E%) beschreiben den Anteil an der Nahrungsenergie. Für eine Angabe in Gramm braucht man die Energiezufuhr. Die DGE/ÖGE und die EFSA beziehen ihren Proteinwert auf das Körpergewicht.',
 carb:'Die DGE beschreibt eine vollwertige Mischkost. Die EFSA gibt einen Bereich an. Die Mitte eines Bereichs hat keine besondere Bedeutung.',
 fiber:'Die EFSA beurteilt die normale Darmfunktion. Die DGE berücksichtigt zusätzlich die Prävention. Die nordischen Empfehlungen (NNR) rechnen mit mindestens 3 g/MJ und geben dazu typische Tagesmengen an.',
 fat:'Der DGE-Richtwert bezieht sich auf geringe bis mittlere körperliche Aktivität. Für den Vergleich der Fettqualität sind die einzelnen Fettsäuren wichtig.',
 sat:'Eine Obergrenze und das Ziel, möglichst wenig zuzuführen, haben unterschiedliche Bedeutungen. Auch die Fettsäuren, die andere Fette ersetzen, spielen eine Rolle.',
 la:'Die NNR fassen Linol- und α-Linolensäure zusammen. Bei 2.000 kcal entsprechen 4 E% aus Fett etwa 8,9 g.',
 ala:'Bei 2.000 kcal entsprechen 0,5 E% rund 1,1 g α-Linolensäure. Bei geringerer Energiezufuhr ist derselbe Anteil in Gramm kleiner.',
 epa:'Frankreich nennt je 250 mg EPA und DHA. Australien und Neuseeland zählen zusätzlich DPA mit. Ein Fischverzehrziel lässt sich ohne Angaben zur Fischart nicht direkt umrechnen.',
 water:'Im DGE-Beispiel stammen 1,41 l aus Getränken und 0,86 l aus fester Nahrung. Hier zählt die Summe ohne Stoffwechselwasser. Die gesamte Menge ist keine Trinkvorgabe.',
 vita:'Retinoläquivalente (RE) und Retinolaktivitätsäquivalente (RAE) gewichten pflanzliches β-Carotin unterschiedlich. Für 600 µg β-Carotin aus Lebensmitteln ergeben sich 100 µg RE oder 50 µg RAE.',
 vitd:'Die Annahmen zur Sonnenexposition unterscheiden sich. Bei wenig oder keiner Sonne nennen die NNR 20 µg (800 I.E.). Für Vitamin D₂ und D₃ gilt 1 µg = 40 I.E.',
 vite:'Die Schätzungen beruhen unter anderem auf beobachteter Zufuhr und dem Ausgleich von Verlusten. Die zugrunde gelegte Vitamin-E-Form ist für den Vergleich wichtig.',
 vitk:'Die EFSA, Frankreich und die nordischen Länder beziehen ihre Werte auf Vitamin K1. Die Analyse zeigt K1 und Vitamin K insgesamt getrennt. Bitte nicht addieren.',
 b1:'Ein Bezug auf Megajoule (MJ) berücksichtigt die Energiemenge. 0,1 mg/MJ ergeben bei 10 MJ täglich 1 mg.',
 b2:'DGE/ÖGE unterscheidet nach Alter und Referenzgruppe. Die EFSA gibt für erwachsene Frauen und Männer denselben Wert an.',
 b3:'NE bedeutet Niacinäquivalente und berücksichtigt die körpereigene Bildung aus Tryptophan. Bei 10 MJ entsprechen 1,6 mg NE/MJ insgesamt 16 mg NE.',
 b5:'Die Schätzwerte gelten für die gesamte Ernährung. Allein aus dem Abstand zu einem Schätzwert lässt sich der Bedarf einer Person nicht bestimmen.',
 b6:'Manche Tabellen unterscheiden die Referenzgruppen bereits mit 40 Jahren. In Nordamerika ändern sich die Werte ab 51 Jahren.',
 biotin:'Die Schätzwerte gehen unter anderem auf übliche Verzehrsmengen zurück. Diese Übersicht bezieht sich auf die Ernährung.',
 folate:'DFE steht für Folatäquivalente. Nahrungsfolat zählt eins zu eins. Bei synthetischer Folsäure hängen die Faktoren vom Referenzsystem und der Einnahme ab.',
 b12:'Die 4 µg sind bei DGE/ÖGE und EFSA Schätzungen einer angemessenen Zufuhr. Die 2,4 µg der nordamerikanischen RDA beruhen auf einer anderen Ableitung. Eine gestörte Aufnahme lässt sich aus keiner dieser Zahlen erkennen.',
 vitc:'Das Beispiel gilt für Nichtrauchende. Die DGE/ÖGE unterscheidet zusätzlich nach Rauchstatus.',
 choline:'In der Kapitelübersicht der DGE/ÖGE fehlt ein eigener Cholinwert. Für die Zufuhrrechnung fehlt eine geeignete BLS-Komponente. Ein fehlender Wert zählt niemals als null.',
 salt:'Nur die DGE gibt hier direkt ein Salzziel an. Alle weiteren Zahlen sind Rechenäquivalente aus Natrium. Der Faktor beträgt 2,5. Die EFSA nennt keine Salzobergrenze.',
 sodium:'Die nordischen Empfehlungen nennen 1.500 mg als Schätzwert. Bei mehr als 2.300 mg kann eine Verringerung das Risiko für chronische Krankheiten senken. Das siehst du in der Zeile zur Prävention. Die EFSA betrachtet Versorgung und Risiko gemeinsam.',
 sodiumPrevent:'CDRR kennzeichnet eine Zufuhr, oberhalb derer eine Reduktion das Risiko chronischer Erkrankungen senken kann. LSS ist die französische obere Sicherheitsgrenze. Der EFSA-Wert ist keine Höchstmenge.',
 chloride:'Chlorid ist neben Natrium ein Bestandteil von Kochsalz. Der Umrechnungsfaktor für Natrium passt hier nicht.',
 potassium:'Die DGE/ÖGE und die EFSA verwenden unterschiedliche Schätzwerte. Bei eingeschränkter Nierenfunktion braucht die Zufuhr eine individuelle Einordnung.',
 calcium:'Bei 19- bis 24-Jährigen nennt die EFSA noch 1.000 mg. Ab 25 Jahren liegt ihr PRI bei 950 mg. Andere Referenzwerke erhöhen ihre Werte im höheren Alter.',
 magnesium:'Bei Magnesium stimmen DGE/ÖGE und EFSA überein. Nordamerika sowie Australien und Neuseeland unterscheiden zusätzlich nach dem Alter.',
 phosphorus:'Die Tabellen beziehen sich auf die Menge des Elements Phosphor. Die Masse einer Phosphatverbindung wäre eine andere Größe.',
 iron:'Im weiblichen Beispiel gehe ich von Menstruation mit üblichen Verlusten aus. ANSES nennt bei hohen Verlusten 16 mg. Das Lehrbeispiel zeigt, was sich nach der Menopause ändert.',
 iodine:'Alle sechs Tabellen nennen hier denselben Wert. Wie viel ein Lebensmittel beiträgt, hängt unter anderem von der Verwendung von Jodsalz ab.',
 zinc:'Phytat bindet Zink und kann seine Aufnahme verringern. Die Modelle für eine mittlere Phytatzufuhr unterscheiden sich. Die mg-Angabe beim Zinkwert beschreibt die jeweilige Modellannahme.',
 selenium:'Die Werke verwenden verschiedene Kriterien für die Versorgung. Für die Erfassung steht im verwendeten BLS keine geeignete Selenkomponente zur Verfügung.',
 copper:'DGE/ÖGE gibt einen Schätzbereich an. Die Endpunkte begrenzen keine individuell sichere Spanne.',
 manganese:'Der Schätzbereich der DGE/ÖGE beruht auf einer weniger genauen Bedarfsableitung. Seine Oberkante ist keine toxikologische Grenze. Frankreich orientiert sich am mittleren Verzehr Erwachsener.',
 molybdenum:'Die DGE/ÖGE fasst die Orientierung als Bereich zusammen. Andere Tabellen verwenden dafür einen Einzelwert.',
 chromium:'Die EFSA sieht keine ausreichende Grundlage, um für Gesunde einen Bedarf abzuleiten. Schätzwerte anderer Werke sind keine Begründung für eine Supplementierung.'
}
function cellText(r){
 if(r.text)return r.text
 if(r.id==='vitd')return vitDUnits(r.value)
 return (r.op==='<'?'&lt; ':r.op?r.op+' ':'')+(r.range?r.range.map(v=>fmt(v,2)).join('–'):fmt(r.value,2))+' '+r.unit
}
function cellNote(r){
 return [r.type==='offen'?'':r.type,r.form,r.phytateMg&&fmt(r.phytateMg)+' mg Phytat'].filter(Boolean).join(' · ')
}
function cellSource(r,sex){
 return r.src?link(referenceUrl(materiaIndex.urls[r.src],sex),referenceAt(r.at,sex)):'Im Vergleich offen'
}
const northOrigin=id=>['iron','b2','calcium','magnesium','phosphorus','zinc','selenium','b12'].includes(id)?'IOM · ':id==='potassium'?'NASEM · ':''
const systemName=a=>materiaIndex.systems[a]
const preventionTopics={
 fiber:'Die WHO nennt für Erwachsene mindestens 25 g natürlich vorkommende Ballaststoffe aus Lebensmitteln pro Tag.',
 potassium:'Die WHO nennt für Erwachsene mindestens 3.510 mg Kalium am Tag als möglicherweise vorteilhaft.',
 sat:'Die WHO empfiehlt höchstens 10 E% aus gesättigten Fettsäuren und höchstens 1 E% aus Transfettsäuren.'
}
function additionalContext(id){
 if(id==='chloride')return `<p>In den ${link(materiaIndex.urls.R_protein,'nordischen Tabellen')} und im ${link(src.auNutrients[1],'Verzeichnis für Australien und Neuseeland')} habe ich keinen eigenen Chloridwert für Erwachsene gefunden. Deshalb lasse ich beide Mengen offen.</p>`
 if(preventionTopics[id])return `<p>${preventionTopics[id]} ${cite('whoDiet')}</p>`
 if(id==='salt'||id==='sodiumPrevent')return `<p>Das Präventionsziel der WHO liegt bei weniger als 5 g Salz beziehungsweise 2.000 mg Natrium pro Tag. ${cite('whosalt')}</p>`
 if(id==='carb')return fold('Wie viel Zucker ist gemeint?',`<p>Die WHO und die deutschen Fachgesellschaften empfehlen weniger als 10 E% aus freien Zuckern. Dazu zählen auch Zucker in Honig und Fruchtsaft. Die EFSA rät zu einer möglichst geringen Zufuhr im Rahmen einer ausgewogenen Ernährung. ${cite('dgeSugar')} · ${cite('whoDiet')} · ${cite('efSugar')}</p><p>Die US-Leitlinie bezieht sich auf zugesetzten Zucker und nennt höchstens 10 g pro Mahlzeit. Der Gesamtzucker eines Lebensmittels reicht für beide Berechnungen nicht aus. ${cite('dgaSugar')}</p>`)
 return ''
}
// Die Modellmenüs bleiben von den Eingaben einschließlich eigener Änderungen unabhängig.
function modelB12(){
 const examples=diets.map((label,j)=>({label,one:sum(menu(0,j),1),avg:sum(days.flatMap((_,i)=>menu(i,j)),7)}))
 const max=Math.max(...examples.flatMap(x=>[x.one.t[8],x.avg.t[8]]))
 const showB12=(title,s)=>`<div class="spread small"><span>${title}</span><b>≈ ${amountText(s,8)}</b></div>${bar(s.t[8],max,0,false,s.gaps[8].size?'missing':'intake','µg')}`
 const rows=examples.map(({label,one,avg})=>`<div class="b12Menu"><strong>${label}</strong>${showB12('Beispieltag',one)}${showB12('Wochenmittel pro Tag',avg)}</div>`).join('')
 return `<section class="little"><h3>Woher kommen die Unterschiede?</h3>
 <p>Die EFSA gibt eine angemessene Zufuhr an. Das IOM schätzt zunächst den mittleren Bedarf und leitet daraus die empfohlene Tageszufuhr ab. Die beiden Werte beantworten damit unterschiedliche Fragen. ${cite('efB12')} · ${cite('iomB12')}</p>
 <h3>Was ändert ein einzelner Tag?</h3><p>Drei feste Beispielpläne ohne Präparate. Die Balken zeigen die errechnete Zufuhr auf derselben Skala. Im ersten Plan liefert der Lachs am Beispieltag besonders viel B12.</p>
 ${rows}
 <div class="links top">${b12Link('Pflanzendrink im Wochenplan wechseln')}</div>
 <p>Im veganen Beispiel liefert der angereicherte Sojadrink das berechenbare Vitamin B12. Der Gehalt im Tofu liegt unter der Nachweisgrenze. Deshalb ist die gestreifte Menge eine Teilsumme. ${cite('bls')}</p>
 <p class="hint">Die DGE empfiehlt bei veganer Ernährung, dauerhaft ein Vitamin-B12-Präparat einzunehmen. Das Beispiel lässt es bewusst weg. Aus der Zufuhr allein lässt sich kein Mangel feststellen. ${cite('dgeB12FAQ')}</p></section>`
}
let compareGender=0
function comparisonPage(first='protein'){
 return `<div class="read article comparePage">${jump('quellen','← Quellen und Rechenwege','crumb')}
 <div class="overline top">40 Einträge · sechs Referenzwerke</div><h1>Internationaler Vergleich</h1>
 <p>Wie unterscheiden sich die Referenzwerte? Vergleiche die Angaben pro Tag für eine gesunde, normalgewichtige Person mit 40 Jahren. Angenommen sind Nichtrauchen, keine Schwangerschaft oder Stillzeit und kein besonderes Trainingsziel. Deine Erfassung bleibt unverändert.</p>
 <div class="benchActions">${pick('Referenzgruppe','compareSex',sexes,compareGender)}<button type="button" class="btn" data-catalog="1">Anderen Nährstoff wählen ↓</button></div>
 <div id="compareRead" data-item="${first}" aria-live="polite">${comparisonRead(first,compareGender,true)}</div>
 <section class="directory" id="compareIndex"><h2>Alle Nährstoffe im Vergleich</h2><div class="topicGroup">${referenceMenu(first)}</div></section>
 ${fold('Warum fehlt Fluorid in der Grafik?',`<p>Die DGE nennt für die gesamte Zufuhr 3,0 mg täglich für Frauen und 3,5 mg für Männer. Die EFSA bewertet seit 2025 für Erwachsene 3,3 mg täglich aus allen Quellen als sicher. Dabei zählt auch verschluckte Zahnpasta. Der DGE-Richtwert zur Kariesprävention für Männer liegt darüber.</p><p>Die EFSA-Zahl ist keine scharfe Schadensgrenze. Ein Ernährungsprotokoll deckt zudem nur einen Teil der Quellen ab. Deshalb zeige ich keinen Balken zum Auffüllen. ${cite('dgeFluoride')} · ${cite('efFluoride')}</p>`)}
 ${fold('Was bedeuten die Abkürzungen?',`<p>PRI, RDA, RI der NNR, RNP, ANC und RDI sind Bezeichnungen für empfohlene Zufuhrmengen. AI, AS und Schätzwert bezeichnen eine für angemessen gehaltene Zufuhr bei begrenzter Datenlage.</p><p>RI-Bereich, IR und AMDR bezeichnen Spannen von Energieanteilen. E% bedeutet Prozent der Nahrungsenergie. Die Grenze eines Bereichs sagt etwas anderes aus als ein Mindestwert oder eine Obergrenze.</p><p>„Offen“ bezeichnet eine Lücke in diesem Vergleich. Sie ist keine Empfehlung, null zuzuführen.</p>`)}
 <p class="small">Stand 23. Dezember 2026 · Die Grafik vergleicht veröffentlichte Zahlen. Eine längere Linie bedeutet keine bessere Versorgung.</p>
 ${jump('analyse','Zur Analyse','btn')}</div>`
}
const proteinUS=[1.2,1.6]
function usPlanning(){
 return `<aside class="usPlanning" aria-label="Ernährungsleitlinie der USA"><div class="spread"><strong>USA · Ernährungsleitlinie 2025–2030</strong><b>${proteinUS.map(x=>fmt(x,1)).join('–')} g/kg pro Tag</b></div>
 <div class="usScale"><i></i><b></b></div><div class="spread small"><span>0</span><span>RDA 0,8</span><span>1,6 g/kg</span></div>
 <p>Für die Essensplanung ergeben sich bei 70 kg <b>84–112 g am Tag</b>, angepasst an den Energiebedarf. Die gemeinsame Referenz für die Bedarfsdeckung in den USA und Kanada (RDA) liegt bei 0,8 g/kg, also 56 g. Sie beantwortet eine andere Frage.</p>
 <div class="detailLinks">${cite('dgaProtein')}${link(materiaIndex.urls.N_protein,'USA/Kanada · RDA')}${jump(...usRoute)}</div></aside>`
}
function comparisonRead(id,sex,show=true){
 const row=materiaIndex.rows[id]
 const items=Object.keys(materiaIndex.systems).map(a=>materiaCell(id,a,sex))
 const visible=show?items:items.slice(0,2)
 // Keine gemeinsame Skala für unterschiedliche Messgrößen, Definitionen und Richtungen.
 const comparable=!['vita','vite','vitk','epa','la','ala','salt','sodiumPrevent','zinc'].includes(id)&&visible.every(r=>Number.isFinite(r.value)&&r.unit===row.unit&&!r.op&&(!r.form||id==='vitd'))
 const max=comparable?Math.max(...items.map(r=>r.unit===row.unit?r.value||0:0)):0
 const cell=r=>`<div class="benchRow bench${r.a}"><div class="spread"><strong>${r.a==='N'?northOrigin(id):''}${id==='protein'&&r.a==='N'?'USA/Kanada · RDA für Bedarfsdeckung':systemName(r.a)}</strong><b>${cellText(r)}</b></div>
 ${max?`<span class="benchLine" aria-hidden="true"><i style="width:${pct(100*r.value/max)}"></i></span>${axis(max,row.unit)}`:''}
 <div class="spread small"><span>${cellNote(r)}</span>${cellSource(r,sex)}</div></div>`
 const lesson=({protein:4,iron:36,vitd:31,salt:28,fiber:7})[id]
 return `<h2 class="gap">${row.label}</h2><p class="small">40 Jahre · ${sex?'männlich':'weiblich'}${!sex&&id==='iron'?' · Menstruation mit üblichen Verlusten':''}${id==='vitc'?' · Nichtrauchergruppe':''}</p>
 <p class="timeLink">${jump('zeit-'+knowledgeId(id),'Zeitvergleich · '+knowledgeTopics[knowledgeId(id)].title+' früher und heute')}</p>
 ${id==='protein'?usPlanning():id==='proteinPct'?`<p>Die US-Leitlinie gibt das Planungsziel pro kg Körpergewicht an. ${jump('vergleich-protein','USA · 1,2–1,6 g/kg und RDA vergleichen')}</p>`:''}
 <div class="bench">${items.slice(0,2).map(cell).join('')}</div>
 <button class="expandRefs" id="compareExpand" aria-expanded="${show}" aria-controls="compareRest">${show?'Auf DGE/ÖGE und EFSA reduzieren':'Alle sechs Referenzwerke zeigen'}</button>
 <div id="compareRest" class="bench" ${show?'':'hidden'}>${show?items.slice(2).map(cell).join(''):''}</div>
 <p class="info top">${id==='iron'&&sex?'Alle sechs Werte betreffen Männer. Das Lehrbeispiel zeigt getrennt, wie sich die Empfehlungen für Frauen mit der Menstruation und der Menopause ändern.':readingNotes[id]}</p>${additionalContext(id)}<p class="small">${iomGuide()}</p><p>${knowledgeLink(id,'Evidenz und Risiken · '+row.label+' →')}</p>${id==='b12'?modelB12():''}
 ${id==='folate'?`<div class="detailLinks">${jump('beispiel-folat','Folat und Folsäure im Wochenplan')}${jump(...folPregnancyRoute)}</div>`:id==='b2'?jump('beispiel-b2','Vitamin B2 im Wochenplan','btn'):id==='iodine'?`<div class="detailLinks">${iodineLink()}${jump(...iodinePregnancyRoute)}</div>`:id==='zinc'?zincLink():id==='selenium'?seleniumLink():id==='calcium'?mineralLink(10):id==='magnesium'?mineralLink(11):id==='potassium'?kpLink(30):id==='phosphorus'?kpLink(53):id==='sodium'||id==='sodiumPrevent'?fluidLink(40):id==='water'?fluidLink(59):id==='vitc'?vitaminLink(38):id==='b1'?vitaminLink(46):id==='b6'?vitaminLink(49):id==='b3'?vitaminLink(47):id==='b5'?vitaminLink(48):id==='biotin'?vitaminLink(50):id==='vita'?vitaminLink(41):id==='vite'?vitaminLink(43):id==='vitk'?kcLink(44):id==='choline'?kcLink(51):id==='copper'?traceLink(55):id==='manganese'?traceLink(56):macroTopicLinks(id)||elementTopicLink(id)}
 ${lesson?`<button class="btn" data-lesson="${lesson}">Lehrbeispiel · ${titles[lesson]} ${icon('go')}</button>`:''}
 ${id==='protein'?proteinVoice(true):id==='epa'?omegaVoice():id==='vitd'?vitDLink():''}`
}
function updateComparison(toggle){
 const show=$('compareExpand').getAttribute('aria-expanded')==='true'
 $('compareRead').innerHTML=comparisonRead($('compareRead').dataset.item,compareGender,toggle?!show:show)
 if(toggle)$('compareExpand').focus({preventScroll:true})
}

// Die BLS-Komponente VITD umfasst D₂ und D₃. Beide Anzeigen stammen aus der Rohmenge.
function vitDUnits(ug,sign=''){
 const iu=Materia.vitaminDIU(ug)
 if(iu==null)return 'offen'
 const value=(n,unit)=>n>0&&displayed(n,31)===0?
  (sign==='−'?'> −':sign==='+'?'< +':'< ')+'0,01 '+unit:sign+fmt(n,2)+' '+unit
 return value(ug,'µg')+' · '+value(iu,'I.E.')
}
function vitDProse(ug){
 return `${fmt(ug,2)} µg (${fmt(Materia.vitaminDIU(ug),2)} I.E.)`
}
function vitDRef(o){
 return o.t==='ul'?`Obergrenze ${fmt(o.x)} µg VDE · ${fmt(Materia.vitaminDIU(o.x))} I.E. (nur D₂/D₃)`:vitDUnits(o.x)
}
const vitDLink=()=>jump('vitamin-d','Vitamin D bei besonderen Risiken','btn')
function vitDSafety(o){
 return `<aside class="vitSafety"><strong>EFSA · Tolerierbare Obergrenze</strong>
  <p>${fmt(o.x)} µg Vitamin-D-Äquivalente (VDE) pro Tag entsprechen bei ausschließlicher Zufuhr von D₂ oder D₃ ${fmt(Materia.vitaminDIU(o.x))} I.E.</p>
  <p>Die Grenze bezieht sich auf die langfristige Gesamtzufuhr über den Mund. Angereicherte Lebensmittel und Präparate zählen mit. Der Regler zeigt nur Lebensmittel. In der persönlichen Erfassung kannst du Vitamin D₂ und D₃ aus Präparaten ergänzen. Die Obergrenze ist kein Zielwert. ${cite(o.k)}</p></aside>`
}
function vitDReading(rs){
 const ul=rs.find(o=>o.t==='ul')
 return `${vitDSafety(ul)}
  <p>${vitDLink()}</p>
  <p class="small">Für D₂ und D₃ gilt ${vitDUnits(1).replace(' · ',' = ')} (Internationale Einheiten). Der BLS fasst beide Formen zusammen. Beide Einheiten werden einzeln gerundet. Für Calcidiol-Monohydrat verwendet die EFSA einen eigenen Faktor. ${link(src.blsdoc[1].split('#')[0]+'#page=19','BLS 4.0, S. 19')} · ${cite('vd')}</p>`
}
function vitDButtons(rs){
 const values=[lessons[31][6],...rs.filter(o=>o.t!=='ul').map(o=>o.x).sort((a,b)=>a-b)]
 return `<div class="saltbuttons vitButtons" role="group" aria-label="Vitamin-D-Zufuhr direkt wählen">${values.map(v=>`<button type="button" class="pill" data-vit-d="${v}" aria-pressed="false">${fmt(v)} µg <span>${fmt(Materia.vitaminDIU(v))} I.E.</span></button>`).join('')}</div>`
}
function vitDExplanation(x,rs){
 const ef=rs.find(o=>o.k==='efVitD'),dge=rs.find(o=>o.k==='vd')
 if(x<ef.x)return 'Die Nahrung liefert weniger als beide Vergleichswerte. Wie viel Vitamin D die Haut zusätzlich bildet, bleibt offen.'
 if(x===ef.x)return 'Die Menge entspricht der angemessenen Zufuhr der EFSA bei minimaler Eigenbildung. Der Schätzwert der DGE/ÖGE liegt höher.'
 if(x<dge.x)return 'Die Menge liegt zwischen den beiden Werten. Die beiden Marker begrenzen keinen Zielbereich.'
 if(x===dge.x)return 'Die Menge entspricht dem Schätzwert der DGE/ÖGE bei fehlender Eigenbildung. Sie liegt über dem Vergleichswert der EFSA.'
 return 'Die Menge liegt über beiden Vergleichswerten. Ob eine Zufuhr auf Dauer zu hoch ist, beurteilt die EFSA gesondert.'
}
function vitDChart({val,mx,rs,note}){
 const marks=rs.filter(o=>o.t!=='ul').sort((a,b)=>a.x-b.x)
 const rows=marks.map(o=>`<div class="refdemo"><span>${lessonBadge(o)} · ${kind[o.t]}</span><b>${fmtRef(o,31)}</b>${smallBasis(31,o)}</div>`).join('')
 return `<div class="track chartline lessontrack" aria-hidden="true"><i class="bar" style="width:${pct(100*val/mx)}"></i>${referenceMarks(marks,mx)}</div>
  <div class="vitAxis small" aria-hidden="true"><span>${vitDUnits(0)}</span><span>${vitDUnits(mx)}</span></div>
  ${rows}<p class="top">${note}</p><p class="small">Aus der Differenz lässt sich weder ein Mangel noch eine Dosis für ein Präparat ableiten.</p>`
}

// Lesetexte mit eigener Population und Fragestellung. Kein Zugriff auf das persönliche Profil.
const vitDSources={
 dgeVitFAQ:['DGE · Vitamin D, Fragen 8, 9 und 12','https://www.dge.de/gesunde-ernaehrung/faq/vitamin-d/'],
 bfrVitD:['BfR · Mikronährstoffe im Alter, Vitamin D','https://www.bfr.bund.de/fragen-und-antworten/thema/nutzen-und-risiken-von-mikronaehrstoffsupplementen-im-alter'],
 endoVitD:['Endocrine Society 2024 · Empfehlungen 1–14','https://www.endocrine.org/clinical-practice-guidelines/vitamin-d-for-prevention-of-disease'],
 adaVitD:['ADA 2027 · Kapitel 3, Prävention','https://diabetesjournals.org/care/article/50/Supplement_1/S53/173022/3-Prevention-or-Delay-of-Diabetes-and-Associated'],
 dvoVitD:['DVO 2023 · Kapitel 6, Frakturprophylaxe','https://leitlinien.dv-osteologie.org/kapitel/6-generelle-osteoporose-und-frakturprophylaxe/'],
 kdVitD:['KDIGO 2017 · CKD-MBD 3.1.3, 4.1.1 und 4.2.2','https://kdigo.org/wp-content/uploads/2026/04/KDIGO-2017-CKD-MBD-Guideline.pdf#page=16'],
 odsVitD:['NIH ODS · Risikogruppen und Wechselwirkungen','https://ods.od.nih.gov/factsheets/VitaminD-HealthProfessional/'],
 schwVitD:['Gesund ins Leben · Vitamin D in der Schwangerschaft','https://www.gesund-ins-leben.de/fuer-fachkreise/familien-vor-und-in-der-schwangerschaft/handlungsempfehlungen/supplemente/supplement-vitamin-d/'],
 kindVitD:['DGKJ · Säuglingsprophylaxe, S. 3','https://www.dgkj.de/fileadmin/user_upload/images/Elternseite/Elterninformationen/DGKJ_GesundeZ%C3%A4hne_22.pdf#page=3'],
 jugendVitD:['DGKJ und DGKED · Kinder nach dem zweiten Lebensjahr','https://www.dgkj.de/fileadmin/user_upload/Stellungnahmen/1804_EKSN_VitaminDnach2temLj.pdf']
}
Object.assign(src,vitDSources)
function vitDPage(){
 const unit20=vitDProse(20)
 const section=(title,body,...keys)=>`<details class="fold" open><summary>${title}</summary>${body}<p class="small">${keys.map(cite).join(' · ')}</p></details>`
 return `<article class="read article vitGuide">
 <div class="overline">Vitamin D · Besondere Risiken</div>
 <h1>Wann ist eine Ergänzung sinnvoll?</h1>
 <p>Wer wenig Vitamin D isst, kann trotzdem gut versorgt sein. Die Haut kann unter UV-B-Licht selbst Vitamin D bilden. Wie viel sie beiträgt und wie gut der Darm Vitamin D aufnimmt, zeigt ein Essensprotokoll nicht.</p>
 <div class="info"><strong>Was bedeuten ${unit20} pro Tag?</strong><p>Bei der DGE/ÖGE ist das die geschätzte Zufuhr bei fehlender Eigenbildung. In einzelnen Empfehlungen für Risikogruppen kann dieselbe Zahl ausdrücklich die Menge eines Präparats bezeichnen. Die beiden Werte werden nicht addiert. ${cite('vd')}</p></div>
 <div class="links top">${jump('beispiel-vitamin-d','Menge im Essen ausprobieren','btn main')}${jump('analyse','Zur Analyse','btn')}</div>
 <p>In der Allgemeinbevölkerung schützen zusätzliche Präparate kaum vor Knochenbrüchen und Stürzen. Ein ausgeprägter Mangel oder ein hohes Bruchrisiko erfordern eine eigene Beurteilung. Sehr hohe Einmaldosen können schaden. Ein Zusatz von Vitamin K2 macht hohe Vitamin-D-Mengen nicht nachweislich sicherer.</p>
 ${praxisReading('ddge d6.0 d7.0 k2d','Fachbelege · Brüche, Stürze und Vitamin K2')}
 <h2 class="top">Eigenbildung und Lebensalter</h2>
 ${section('Wenig Zeit im Freien oder weitgehend bedeckte Haut',
 `<p>Wer selten ins Freie kommt oder die Haut fast vollständig bedeckt, bildet unter Umständen wenig Vitamin D. Im Alter sinkt die Bildungsfähigkeit der Haut zusätzlich.</p><p>Die DGE empfiehlt Erwachsenen ein Präparat bei nachgewiesener Unterversorgung, wenn Ernährung und Eigenbildung zur Verbesserung nicht ausreichen. Das Protokoll allein kann diese Voraussetzungen nicht prüfen.</p>`,'dgeVitFAQ')}
 ${section('Pflegeheim, eingeschränkte Mobilität und Alter ab 75 Jahren',
 `<p><strong>Pflegeheim.</strong> Für Bewohnerinnen und Bewohner von Pflegeeinrichtungen rät das BfR, eine generelle Ergänzung von bis zu ${unit20} täglich zu erwägen. Geringe Mobilität und wenig Aufenthalt im Freien erhöhen das Risiko.</p>
 <p><strong>Ab 75 Jahren.</strong> Die Endocrine Society spricht sich bedingt für eine vorbeugende Ergänzung aus, weil sie die Sterblichkeit möglicherweise senkt. Bevorzugt werden kleine tägliche Gaben gegenüber seltenen hohen Dosen. Für gesunde Erwachsene unter 75 rät sie von einer routinemäßigen Ergänzung über die US-Referenzmengen hinaus ab.</p>`,'bfrVitD','endoVitD')}
 ${section('Dunklere Haut oder Adipositas',
 `<p>Bei stärkerer Pigmentierung kann die Haut unter gleicher UV-B-Bestrahlung weniger Vitamin D bilden. Auch bei Adipositas kann sich die Versorgung unterscheiden. Aus Hautfarbe oder Körpergewicht berechnet der Atlas keine Zusatzdosis.</p>`,'odsVitD','endoVitD')}
 <h2 class="top">Erkrankungen und Medikamente</h2>
 ${section('Prädiabetes mit hohem Risiko für Typ-2-Diabetes',
 `<p>Die Endocrine Society schlägt Vitamin D zusätzlich zu Lebensstiländerungen vor, um den Übergang zum Typ-2-Diabetes möglicherweise zu verzögern. Das ist eine bedingte Empfehlung bei moderater Evidenz. Untersucht wurden vor allem Menschen mit gestörter Glukosetoleranz oder mehreren erfüllten Prädiabeteskriterien.</p>
 <p>In einer gemeinsamen Auswertung von drei Studien entwickelten innerhalb von drei Jahren rund 33 von 1.000 Menschen weniger einen Diabetes (95-%-Konfidenzintervall 6 bis 60 weniger). Eine große Einzelstudie für sich blieb uneindeutig. Die ADA betont die unterschiedlichen Studiendosen und die unsichere Nutzen-Risiko-Bilanz einer breiten Anwendung. Daraus folgt weder eine Standarddosis noch eine Empfehlung zur Blutzuckersenkung bei bereits bestehendem Typ-2-Diabetes.</p>`,'endoVitD','adaVitD')}
 ${praxisReading('dEndo d9.0 dvitalrisk.0','Studien und Leitlinie zu Prädiabetes')}
 ${section('Osteoporose und Vorbeugung von Knochenbrüchen',
 `<p>Für Frauen nach der Menopause und Männer ab 50 Jahren nennt der Dachverband Osteologie mindestens ${unit20} täglich über die Ernährung. Vor dem 70. Lebensjahr berücksichtigt die Leitlinie auch die Bildung unter Sonnenlicht. Reicht die Versorgung über beide Wege nicht aus, empfiehlt sie eine Ergänzung.</p>
 <p>Auch die Calciumversorgung gehört zur Frakturprophylaxe. Bei schwerer Niereninsuffizienz ist diese allgemeine Empfehlung nicht ohne Weiteres übertragbar.</p>`,'dvoVitD')}
 ${section('Gestörte Fettaufnahme oder Magenbypass',
 `<p>Vitamin D ist fettlöslich. Bei Fettmalabsorption, etwa bei aktiver Zöliakie oder Morbus Crohn, und nach einem Magenbypass kann der Körper weniger aufnehmen. Die Versorgung und eine passende Ergänzung gehören in die ärztliche Betreuung und die Nachsorge nach der Operation.</p>`,'odsVitD')}
 ${section('Chronische Nierenkrankheit',
 `<p>Bei chronischer Nierenkrankheit der Stadien G3a bis G5 einschließlich Dialyse gehört die Planung von Vitamin D in die ärztliche Betreuung.</p>
 <p>Calcitriol und aktive Analoga haben eigene Indikationen. Bei Erwachsenen in G3a bis G5 ohne Dialyse rät KDIGO vom Routineeinsatz ab. In G4 und G5 kommen sie bei schwerem, fortschreitendem sekundärem Hyperparathyreoidismus in Betracht. Die Umrechnung für D₂/D₃ gilt hier nicht.</p>`,'kdVitD')}
 ${section('Orlistat, Glukokortikoide und Thiazide',
 `<p>Orlistat kann die Aufnahme verringern. Systemische Glukokortikoide können den Vitamin-D-Stoffwechsel beeinträchtigen. Bei Thiaziden und eingeschränkter Nierenfunktion ist mit zusätzlichen Vitamin-D-Präparaten besondere Vorsicht geboten. Präparate und Medikamente gemeinsam ärztlich oder in der Apotheke prüfen lassen.</p>`,'odsVitD')}
 <h2 class="top">Schwangerschaft und Kindheit</h2>
 <p class="small">Schwangerschaft und Stillzeit kannst du bei ${jump('erfassen','deinen Angaben')} berücksichtigen. Empfehlungen für Säuglinge und Kinder dienen hier nur der Einordnung.</p>
 ${section('Schwangerschaft und Stillzeit',
 `<p><strong>Schwangerschaft.</strong> Bei voraussichtlich geringer Eigenbildung, etwa bei wenig Sonne, weitgehend bedeckter oder dunkler Haut, empfiehlt das Netzwerk Gesund ins Leben täglich ${unit20} als Ergänzung. Die Endocrine Society schlägt eine vorbeugende Ergänzung für Schwangere allgemein vor. Die Empfehlung ist bedingt. Wie stark eine Ergänzung etwa das Risiko für eine Präeklampsie oder Frühgeburt verändert, bleibt nach einer ${praxisRef('dPregC','Cochrane-Übersicht')} sehr unsicher. Prüfe mit deiner Betreuung auch die bereits enthaltene Menge in Kombipräparaten.</p>
 <p><strong>Stillzeit.</strong> Auch hier beträgt der DGE/ÖGE-Schätzwert bei fehlender Eigenbildung ${unit20} pro Tag. Die Prophylaxe des Säuglings ist davon unabhängig.</p>`,'schwVitD','endoVitD','vd')}
 ${section('Säuglinge, Kinder und Jugendliche',
 `<p><strong>Rachitisprophylaxe in Deutschland.</strong> Für reif geborene Säuglinge nennt die DGKJ 10–12,5 µg (${fmt(Materia.vitaminDIU(10))}–${fmt(Materia.vitaminDIU(12.5))} I.E.) täglich bis zum zweiten erlebten Frühsommer, in der Regel 12 bis 18 Monate. Der Beginn liegt in der ersten Lebenswoche, unabhängig vom Stillen. Das Vorgehen mit der Kinderarztpraxis abstimmen.</p>
 <p><strong>Nach dem zweiten Geburtstag.</strong> Die deutschen kinderärztlichen Fachgesellschaften empfehlen gesunden Kindern ohne Risikofaktoren keine pauschale Ergänzung. Die Endocrine Society spricht sich für 1- bis 18-Jährige bedingt für eine vorbeugende Zufuhr aus, die auch angereicherte Lebensmittel einschließen kann.</p>`,'vd','kindVitD','jugendVitD','endoVitD')}
 <h2 class="top">Was vor einer Einnahme zählt</h2>
 <p>Alle Präparate berücksichtigen, auch Multivitamine und Kombinationsprodukte. Eine vorbeugende Empfehlung und die Behandlung eines festgestellten Mangels beantworten verschiedene Fragen. Bei Erkrankungen oder hohen Dosierungen gehört die Planung in ärztliche Hand.</p>
 <p class="small">Die Endocrine Society zählt bei der Vorbeugung auch angereicherte Lebensmittel und Vitamin-Kombinationspräparate zur zusätzlichen Zufuhr. Eine bedingte Empfehlung lässt Raum für die individuelle Abwägung von Nutzen und Risiken.</p>
 <p class="small">I.E. steht für Internationale Einheiten. Bei Vitamin D₂ und D₃ entspricht 1 µg genau ${fmt(Materia.vitaminDIU(1))} I.E. ${cite('vd')}</p>
 <p class="small">Quellenabgleich am 23. Dezember 2026 · Auswahl häufiger Situationen</p>
 <div class="links">${jump('beispiel-vitamin-d','Zum Vitamin-D-Beispiel','btn')}${jump('quellen','Alle Quellen und Rechenwege','btn')}</div></article>`
}

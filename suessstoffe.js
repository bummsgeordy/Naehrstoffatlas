// Anwendungsfälle getrennt halten. Für Gesundheitsfragen ist entscheidend, womit verglichen wird.
// Die Richtwerte sind Stoffinformationen und werden nicht als persönliche Zufuhr ausgewertet.
const sweeteners=[
 ['950','Acesulfam K','15','Steckt oft mit anderen Süßstoffen im selben Getränk. 2025 neu bewertet.','eface'],
 ['951','Aspartam','40','Bei Phenylketonurie gilt die allgemeine Menge nicht. Achte auf den Hinweis zu Phenylalanin.','whoA'],
 ['952','Cyclamat','7 als Cyclaminsäure','Die europäische Neubewertung läuft noch.','sCycl'],
 ['954','Saccharin','9 als freie Form','2024 neu bewertet. Kurzzeitstudien zur Blutzuckerreaktion fallen unterschiedlich aus.','efsac'],
 ['955','Sucralose','15','Gilt für die geprüften Verwendungen. Beim starken Erhitzen bestehen offene Fragen.','efsu'],
 ['957','Thaumatin','Keine Zahl nötig','Bei den geprüften Verwendungen sah die Behörde keinen Anlass für einen Zahlenwert.','sa3.0'],
 ['959','Neohesperidin-Dihydrochalkon','20','Wird aus einem Zitrusbestandteil gewonnen.','sd'],
 ['960','Steviolglycoside','4 als Steviol','Beispiele sind E 960a, E 960c und E 960d. Streusüße kann auch Erythrit enthalten.','stAd'],
 ['961','Neotam','10','2025 neu bewertet.','sa4.0'],
 ['962','Aspartam-Acesulfam-Salz','Je Bestandteil','Beide Anteile zählen zu den jeweiligen Einzelstoffen. Enthält eine Phenylalaninquelle.','efsalt'],
 ['969','Advantam','5','Wegen seiner hohen Süßkraft genügen kleine Mengen.','adva']
]
function sweetenerList(){
 return `<p>Finde den Namen oder die E-Nummer in der Zutatenliste. Der Link beim Stoff führt direkt zur amtlichen Bewertung.</p>
 <p>Die <b>akzeptable tägliche Aufnahmemenge</b> (ADI) gibt an, wie viel du ein Leben lang täglich ohne erkennbares Gesundheitsrisiko aufnehmen kannst. Es ist kein Verzehrziel. Eine einmalige Überschreitung bedeutet noch keine Vergiftung.</p>
 <h2>Welche Menge gilt für welchen Stoff?</h2>
 <p class="small">Die Angaben gelten in Milligramm (mg) je Kilogramm (kg) Körpergewicht und Tag. Eine kleinere Zahl allein sagt wenig über das Risiko bei deiner üblichen Portion aus.</p>
 <dl class="sweetIndex">${sweeteners.map(([num,name,value,note,k])=>`<div><dt>${praxisRef(k,'E '+num+' · '+name)}</dt><dd><b>${value.replace(/^([0-9]+)/,'$1 mg/kg am Tag')}</b><span>${note}</span></dd></div>`).join('')}</dl>
 <h2>Wie viele Flaschen sind das?</h2>
 <p>Meist steht auf der Packung nur der Name des Süßstoffs. Ohne seine Menge lässt sich das nicht zuverlässig ausrechnen. Die Werte verschiedener Stoffe lassen sich auch nicht einfach addieren. Über die Langzeitwirkung von Mischungen weiß man weniger.</p>
 ${praxisReading('efsa sAMix bfrS bfrList','Bewertungsstand und Mischungen',`<p>Für Cyclamat gilt hier der europäische Wert. Die ältere deutsche Tabelle zeigt die Herleitung. Bei anderen Stoffen haben sich die Werte seither teilweise geändert.</p>`)}`
}
const sweetChapters=[
 ['suessstoffe-gewicht','Helfen Süßstoffe beim Abnehmen?','Zucker sparen kann helfen. Wer schon Wasser trinkt, hat dadurch keinen belegten Gewichtsvorteil.','Gewicht abnehmen Fettabbau Gewichtsverlust Limonade Zero Cola Light Softdrinks Kalorien Wasser WHO SWEET zuckerfrei',sweetWeight],
 ['suessstoffe-diabetes','Was gilt bei Typ-2-Diabetes?','Zero kann beim Umstieg helfen. Bei einer Unterzuckerung brauchst du schnell wirksame Kohlenhydrate.','Blutzucker HbA1c Hyperglykämie Diabetes Typ 2 SODAS Unterzuckerung Zuckergetränk Zero Limo Eignung erlaubt',sweetDiabetes],
 ['suessstoffe-familie','Was gilt für Kinder und Schwangere?','Wasser ist die erste Wahl. Bei Kindern zählt auch das geringere Körpergewicht.','Kinder Jugendliche Schwangerschaft Familie werdende Eltern Schwangere Limo Zero Cola Light',sweetFamily],
 ['suessstoffe-aspartam','Kann Aspartam Krebs auslösen?','Ein erhöhtes Risiko bei üblichem Verzehr ist nicht belegt. Bei Phenylketonurie ist Aspartam zu meiden.','Aspartam E 951 E 962 Phenylalanin PKU Krebs Leberkrebs',sweetAspartame],
 ['suessstoffe-backen','Kann ich mit Sucralose backen?','Prüfe auch Eiweißpulver. Sucralose vorsorglich erst nach dem Erhitzen zugeben.','Sucralose E 955 Braten Frittieren Backen Hitze Erhitzen Kochen Proteinpulver',sweetHeat],
 ['suessstoffe-darm','Verändern Süßstoffe die Darmflora?','Einzelne Studien zeigen Veränderungen. Was das langfristig für die Gesundheit bedeutet, ist offen.','Mikrobiom Darmbakterien Insulin Darmflora Saccharin Stevia',sweetGut],
 ['suessstoffe-polyole','Was ist mit Xylit und Erythrit?','Zuckeralkohole können den Darm reizen. Welche Rolle sie für das Herz spielen, ist unklar.','Sorbit Mannit Isomalt Maltit Lactit Xylit Birkenzucker Erythrit Polyole Zuckeralkohole Zuckeraustauschstoffe Durchfall Reizdarm Herz Blähungen E 420 E 421 E 953 E 965 E 966 E 967 E 968',sweetPolyols],
 ['suessstoffe-zaehne','Wie schütze ich meine Zähne?','Säure kann auch ohne Zucker den Zahnschmelz angreifen. Kaugummi regt den Speichelfluss an.','Xylit Zahnschmelz Karies Zahn Zähne Erosion Säure Kaugummi Zahnpflege Zähneputzen',sweetTeeth],
 ['suessstoffe-langzeit','Verursachen Süßstoffe Diabetes oder Herzkrankheiten?','Was Vergleiche über viele Jahre aussagen und was wir über das Gedächtnis wissen.','Langzeitrisiko Risiken Typ 2 Diabetes mellitus Erkrankungen Herzinfarkt Herz-Kreislauf Schlaganfall Gedächtnis Gehirn Demenz Alzheimer Denken Konzentration',sweetLongTerm],
 ['suessstoffe-liste','Welche E-Nummer steht wofür?','Elf Süßstoffe mit ihren jeweiligen Richtwerten und Quellen nachschlagen.','ADI Höchstmenge E-Nummer Sicherheit Menge Stevia E 960a E 960c E 960d '+sweeteners.map(([num,name])=>'E '+num+' '+name).join(' '),sweetenerList]
]
function sweetenerAnswer(){
 const questions=(title,keys)=>faqChapters(title,keys.map(key=>sweetChapters.find(row=>row[0]==='suessstoffe-'+key)))
 return `<p><b>Was ersetzt du?</b> Mit Zero statt gezuckerter Limo kannst du Zucker und Energie sparen. Für den Durst empfehle ich Wasser.</p>
 <section class="drinkSample"><h2>Ein halber Liter im Vergleich</h2>
 <dl class="drinkAmounts"><div><dt>Limo</dt><dd>53 g Zucker</dd></div><div><dt>Zero</dt><dd>0 g Zucker</dd></div><div><dt>Wasser</dt><dd>0 g Zucker</dd></div></dl>
 <p>Diese Limo hat 10,6 g Zucker je 100 ml, die Zero-Variante im Beispiel 0 g. Säure kann auch in zuckerfreien Getränken den Zahnschmelz angreifen.</p>
 ${labelLab('getraenke','Getränke und Portionen vergleichen')}</section>
 <div class="faqColumns">
 <section><h2>Was bedeutet das für mich?</h2>
 ${questions('Süßstoffe im Alltag',['gewicht','diabetes','familie'])}
 <h2>Was steht auf der Packung?</h2>
 ${questions('Zutaten und Mengen',['liste','backen'])}</section>
 <section><h2>Was weiß man über die Risiken?</h2>
 ${questions('Stoffe und Gesundheit',['aspartam','langzeit','darm','polyole','zaehne'])}</section></div>
 <div class="detailLinks">${jump('zucker','Was zählt als freier Zucker?')}${jump('ddg','Ernährung bei Typ-2-Diabetes')}</div>
 ${praxisReading('sDGE sw sacid sZero sLab bfrS','Fachbelege zu Getränken, Zutaten und Zähnen',`<p>Die Angabe „zuckerfrei“ ist in der Europäischen Union bei bis zu 0,5 g Zucker pro 100 ml oder 100 g zulässig. Prüfe deshalb die Nährwerttabelle und die Zutatenliste. Bei Zuckeralkoholen kann die Verträglichkeit eine Rolle spielen. ${jump('suessstoffe-polyole','Warum es bei Erythrit einen Richtwert zum Schutz vor Durchfall gibt')}</p>`)}`
}
function sweetWeight(){
 return `<p><strong>Der Tausch entscheidet.</strong> Wenn du Limo durch ein kalorienfreies Getränk ersetzt, kannst du Energie sparen. Wie sich das auf dein Gewicht auswirkt, hängt auch davon ab, was du danach isst und trinkst.</p>
 ${faqFacts([['Statt Zucker','Der Wechsel zu Wasser oder Zero kann dir beim Abnehmen ein wenig helfen.'],['Statt Wasser','Für einen zusätzlichen Gewichtsvorteil durch Süßstoffe gibt es keinen verlässlichen Beleg.']])}
 <h2>Warum klingt die Empfehlung der Weltgesundheitsorganisation anders?</h2>
 <p>Sie fragt, ob Süßstoffe langfristig das Gewicht oder das Risiko für Krankheiten senken. Dafür sind die Belege unsicher. Sie rät deshalb unter Vorbehalt davon ab, dafür auf Süßstoffe zu setzen. Die Empfehlung gilt weder für Menschen mit bereits bestehendem Diabetes noch für Zuckeralkohole.</p>
 ${praxisReading('who sb swe','Wie groß war der Unterschied?',`<p>In zwölf direkten Vergleichen wogen Erwachsene mit erhöhtem Gewicht beim Ersatz von Zuckergetränken durch kalorienarme oder kalorienfreie Varianten im Mittel rund 1,1 kg weniger.</p>
 <p>In der späteren SWEET-Studie hielten Erwachsene mit Übergewicht nach einem Jahr im Mittel <strong>1,6 kg mehr Gewichtsverlust</strong> als die Vergleichsgruppe. Nach einer ersten Gewichtsabnahme umfasste das Programm verschiedene Lebensmittel und Getränke mit Zuckerersatz. Daraus lässt sich keine Wirkung für einen einzelnen Stoff ableiten.</p>
 <p>Die Hauptauswertung verwendete bei fehlenden Angaben die letzte verfügbare Messung. Bei denjenigen, die bis zum Ende teilnahmen, war der Unterschied ähnlich groß, statistisch aber unsicher.</p>`)}
 ${praxisReading('swater sspons','Was zeigte der direkte Vergleich mit Wasser?',`<p>Nach zwei Jahren im begleiteten Gewichtsprogramm gab es keinen gesicherten Vorteil gegenüber Wasser. Nur 220 von 493 Personen beendeten diese Phase. Die Studie erhielt Unterstützung aus der Getränkeindustrie.</p>`)}`
}
function sweetDiabetes(){
 return `<p><strong>Trinkst du bisher gezuckerte Limonade?</strong> Mit Wasser oder Zero nimmst du weniger Zucker auf. Das kann dir helfen, einen raschen Blutzuckeranstieg nach dem Trinken zu vermeiden.</p>
 <p class="nutritionAlert"><b>Bei einer Unterzuckerung</b> helfen zuckerfreie Getränke nicht. Wenn du bei Bewusstsein bist und sicher schlucken kannst, brauchst du schnell wirksame Kohlenhydrate, etwa Traubenzucker. Kann jemand nicht sicher schlucken, nichts in den Mund geben und sofort den Notruf 112 wählen.</p>
 <h2>Und wenn ich schon Zero trinke?</h2>
 <p>In einer Studie bei Typ-2-Diabetes verbesserte der Wechsel zu Wasser den Langzeitblutzucker nicht. Daraus ergibt sich kein Grund, zur Behandlung mit Zero anzufangen. Wasser bleibt ein guter Durstlöscher.</p>
 ${praxisReading('sDDG sfDDGvoll sfAdaOriginal sa10.0 sHyp','Einordnung der Diabetesgesellschaften',`<p>Die Deutsche Diabetes Gesellschaft empfiehlt, gezuckerte Getränke möglichst einzuschränken. Gelegentliche Mengen an Süßstoffen hält sie innerhalb der jeweiligen Grenzen für vertretbar. Die amerikanische Diabetesgesellschaft nennt Wasser oder kalorienarme und kalorienfreie Getränke als Ersatz für gezuckerte Getränke. Kurzfristige Reaktionen sind von der langfristigen Blutzuckereinstellung zu unterscheiden.</p>`)}
 ${praxisReading('soda','Was genau zeigte die SODAS-Studie?',`<p>Erwachsene mit Typ-2-Diabetes, die regelmäßig Getränke mit Süßstoff tranken, behielten diese bei oder wechselten zu Wasser. Für 179 Personen lagen vollständige Daten vor.</p>
 <p>In der Wassergruppe war die Veränderung des Langzeitblutzuckers (HbA1c) nach 24 Wochen im Mittel um <strong>0,29 Prozentpunkte</strong> ungünstiger. Das ist der Unterschied zwischen den Gruppen. Weitere klinische Messgrößen unterschieden sich nicht verlässlich. Getestet wurde kein Tausch einer gezuckerten Limonade.</p>`)}
 <div class="detailLinks">${jump('ddg','Weitere Empfehlungen bei Typ-2-Diabetes')}</div>`
}


function sweetFamily(){
 return `<p>Für Kinder und in der Schwangerschaft würde ich Wasser oder ungesüßten Tee als Durstlöscher wählen. Bei derselben Trinkmenge nimmt ein Kind bezogen auf sein Körpergewicht meist mehr Süßstoff auf als ein Erwachsener.</p>
 <h2>Ist Zero für Kinder besser als Limo?</h2>
 <p>Im direkten Vergleich mit einer gezuckerten Limo kann die zuckerfreie Variante die Gewichtszunahme etwas bremsen. Ob sie auch besser ist als Wasser, wurde damit nicht untersucht. Ein amerikanisches Fachgremium rät für 5- bis 18-Jährige von beiden süßen Getränken im Alltag ab.</p>
 ${praxisReading('skid sPanel','Was zeigte der Versuch mit Schulkindern?',`<p>641 Kinder erhielten in der DRINK-Studie täglich 250 ml eines Getränks mit Zucker oder Süßstoff. Über 18 Monate nahmen die Kinder in der Gruppe mit Süßstoff im Mittel etwa 1 kg weniger zu.</p>
 <p>Rund ein Viertel hörte vorzeitig auf, die Getränke zu trinken. In der Hauptanalyse wurden fehlende Werte statistisch ergänzt. In einer ergänzenden Auswertung mit den verfügbaren Abschlussmessungen war der Unterschied beim altersbezogenen Körpermasseindex unsicher.</p>`)}
 <h2>Was weiß man über die Schwangerschaft?</h2>
 <p>Wie sich der regelmäßige Konsum langfristig auf das Kind auswirkt, ist unklar. Aus einem gelegentlichen Glas lässt sich kein persönliches Risiko berechnen.</p>
 ${praxisReading('sDK sUK sNO sPregReview spreg2 bfrS','Was zeigen die Studien zu Frühgeburten?',`<p>In Dänemark beobachteten Forschende bei täglichem Konsum von Getränken mit Süßstoff mehr Frühgeburten. Im englischen Bradford fand sich dieser Zusammenhang für zuckerfreie Cola nicht. In Norwegen gab es Hinweise sowohl für Getränke mit Zucker als auch für solche mit Süßstoff.</p>
 <p>Auch eine Gesamtauswertung fand einen Zusammenhang. Andere Einflüsse wie Vorerkrankungen und Ernährungsgewohnheiten lassen sich in diesen Beobachtungsstudien nur teilweise berücksichtigen. Sie belegen keine Ursache.</p>`)}
 <div class="detailLinks">${jump('faq-schwangerschaft','Ernährung in Schwangerschaft und Stillzeit')}</div>`
}
function sweetAspartame(){
 return `<p><strong>Ein erhöhtes Krebsrisiko durch Aspartam in üblichen Mengen ist nicht belegt.</strong> Zwei internationale Fachgremien haben unterschiedliche Fragen untersucht.</p>
 ${faqFacts([['Kann der Stoff Krebs auslösen?','Die Internationale Agentur für Krebsforschung stuft Aspartam bei begrenzten Belegen als „möglicherweise krebserregend“ ein. Das beschreibt eine mögliche Gefahr.'],['Was heißt das für mein Getränk?','Für dein Risiko kommt es auch auf die Menge an. Das zuständige internationale Gremium sah keinen Anlass, die akzeptable tägliche Aufnahmemenge zu senken. Wie viel Aspartam im Getränk steckt, steht oft nicht auf der Packung.']])}
 <aside class="nutritionAlert"><strong>Bei der Stoffwechselkrankheit Phenylketonurie</strong> solltest du Aspartam (E 951) und Aspartam-Acesulfam-Salz (E 962) meiden. Achte auf den Hinweis „enthält eine Phenylalaninquelle“ und halte dich an deinen Behandlungsplan.</aside>
 ${praxisReading('whoA efsalt bfrS sLab sLiver','Fachbelege zu Gefahr, Menge und Kennzeichnung',`<p>Die Europäische Behörde für Lebensmittelsicherheit bestätigte 2026 bei der Bewertung von E 962 für Aspartam 40 mg pro Kilogramm Körpergewicht und Tag. Der allgemeine Wert gilt nicht bei Phenylketonurie.</p>
 <p>Eine Auswertung von elf Langzeitstudien fand 2026 für Getränke mit Süßstoffen nach Berücksichtigung von Einflüssen wie Diabetes und Körpergewicht keinen Zusammenhang mit Leberkrebs. Die Getränke enthielten unterschiedliche Süßstoffe. Daraus lässt sich weder die Wirkung von Aspartam allein noch das Risiko für andere Krebsarten ableiten.</p>`)}`
}
function sweetHeat(){
 return `<p><strong>Ich würde Sucralose vorsorglich erst nach dem Erhitzen zugeben.</strong> Schau vor dem Backen, Braten oder Frittieren auf die Zutatenliste. Achte auf „Sucralose“ oder „E 955“.</p>
 <h2>Was bedeutet das für Eiweißpulver?</h2>
 <p>Für Pfannkuchen kannst du ein ungesüßtes Pulver nehmen. Ein mit Sucralose gesüßter kalter Shake wird anders beurteilt als dasselbe Pulver im heißen Teig.</p>
 <h2>Warum diese Vorsicht?</h2>
 <p>Bei längerem, starkem Erhitzen können chlorhaltige Verbindungen entstehen. Wie viel davon beim Zubereiten zu Hause entsteht und wie das die Gesundheit beeinflusst, ist unklar.</p>
 ${praxisReading('efsu bfrSu','Europäische Bewertung und deutsche Vorsorge',`<p>Die Europäische Behörde für Lebensmittelsicherheit bewertete 2026 die bisherigen zugelassenen Verwendungen als sicher. Für zusätzliche Anwendungen mit längerer starker Hitze reichten die Daten nicht. Das Bundesinstitut für Risikobewertung rät in der Küche zur genannten Vorsicht.</p>`)}`
}
function sweetGut(){
 return `<p>Einige Süßstoffe können die Zusammensetzung der Darmbakterien und die Blutzuckerreaktion verändern. Eine Veränderung allein sagt wenig darüber aus, ob du dadurch auf Dauer gesünder oder kränker wirst.</p>
 <h2>Wie passen die Studien zusammen?</h2>
 <p>In einzelnen Versuchen reagierte der Blutzucker nach Saccharin oder Sucralose stärker auf eine Zuckerportion. Andere Versuche zeigten das nicht. Der Blutzucker nach dem Essen und der Wert morgens auf nüchternen Magen können sich unterschiedlich verhalten.</p>
 <h2>Ist Stevia besser?</h2>
 <p>Für einen besonderen gesundheitlichen Vorteil reicht die pflanzliche Herkunft als Beleg nicht aus. Steviolglycoside (E 960) süßen schon in kleinen Mengen. In einer Streusüße steckt oft noch ein zweiter Stoff wie Erythrit.</p>
 <p>Wenn du nach zuckerfreien Produkten Blähungen oder Durchfall hast, schau auch nach ${jump('suessstoffe-polyole','Zuckeralkoholen wie Sorbit oder Xylit')}.</p>
 ${praxisReading('suez sWHO.0 sMg sGutReview stAd','Was wurde in den Studien gemessen?',`<p>In einem Versuch mit 120 gesunden Erwachsenen über zwei Wochen veränderte sich die Zusammensetzung der Darmflora je nach Süßstoff unterschiedlich. Für Saccharin und Sucralose verschlechterte sich im Gruppenmittel die Reaktion auf eine Zuckerbelastung.</p>
 <p>Nach 30 Tagen Sucralose reagierte der Körper in einem anderen Versuch weniger empfindlich auf Insulin. Ein kleiner Versuch mit gesunden Frauen fand nach vier Wochen keinen verlässlichen Unterschied.</p>
 <p>Eine Übersicht über zehn kleine Sucralose-Studien fand in den zusammenfassenden Auswertungen keinen klaren Unterschied bei der Vielfalt der Darmbakterien oder dem Nüchternblutzucker. Die Zusammensetzung der Darmflora kann sich bei gleicher Vielfalt verschieben. Über die Entwicklung von Diabetes nach Jahren sagen diese kurzen Versuche wenig aus.</p>`)}`
}
function sweetLongTerm(){
 return `<p><strong>Ob Süßstoffe auf Dauer das Risiko erhöhen, ist ungeklärt.</strong> Es macht einen Unterschied, wen man vergleicht und was die Menschen vorher getrunken haben.</p>
 <aside class="drinkSample"><h2>Was kam zuerst?</h2>
 <p>Stell dir vor, dein Blutzucker steigt. Deshalb wechselst du von Limo zu Zero. Jahre später bekommst du Typ-2-Diabetes. Dein Risiko war schon vor dem Wechsel erhöht.</p>
 <p>Wenn das viele so machen, kann Diabetes in der Zero-Gruppe häufiger sein, selbst wenn das Getränk dazu nichts beigetragen hat.</p></aside>
 <h2>Was zeigen Langzeitstudien?</h2>
 ${faqFacts([['Wer greift zu Süßstoffen?','In einer französischen Studie erkrankten Menschen mit höherem Konsum häufiger an Typ-2-Diabetes oder an Herz-Kreislauf-Erkrankungen.'],['Was ersetzt das Getränk?','Andere Studien verglichen Zero mit gezuckerten Getränken. Dabei fiel der Vergleich für Erkrankungen der Herzkranzgefäße teils günstiger aus.']])}
 <p>Aus diesen Beobachtungen lässt sich weder ein Schaden noch eine Schutzwirkung sicher ableiten. Für den Durst würde ich Wasser wählen.</p>
 ${praxisReading('sNetD sNetH sSwap','Wie sicher sind die Vergleiche?',`<p>Die französische Studie NutriNet-Santé erfasste Süßstoffe aus der gesamten Ernährung. Die Forschenden berücksichtigten viele Unterschiede zwischen den Gruppen. Dass ein erhöhtes Risiko den Griff zu Süßstoffen beeinflusst, lässt sich dennoch nicht ausschließen.</p>
 <p>Eine Übersicht über Beobachtungsstudien untersuchte gezielt den rechnerischen Tausch von Getränken. Die Sicherheit der Ergebnisse war gering bis sehr gering. Ein Zusammenhang bei Erkrankungen der Herzkranzgefäße lässt sich auch nicht auf alle Herz-Kreislauf-Erkrankungen übertragen.</p>`)}
 <h2>Leidet mein Gedächtnis?</h2>
 <p>In Brasilien ließen bei Menschen unter 60 mit höherem Konsum verschiedener Süßungsmittel einzelne Denkleistungen schneller nach. In den USA erhielten Menschen ab 65, die Getränke mit Süßstoff tranken, nicht häufiger eine Demenzdiagnose. Ein ursächlicher Zusammenhang ist offen.</p>
 ${praxisReading('sMind sDementia','Was unterscheidet die Studien?',`<p>Die brasilianische Studie erfasste unter anderem Süßstoffe und Zuckeralkohole. Der Zusammenhang betraf zum Beispiel die Fähigkeit, schnell passende Wörter zu finden. Ab 60 zeigte sich für die Gesamtmenge kein klarer Zusammenhang mit dem Nachlassen der Denkleistung.</p>
 <p>Die US-Studie untersuchte Getränke im höheren Alter und neu auftretende Demenz. Das ist eine andere Frage als die Veränderung einzelner Testergebnisse über acht Jahre.</p>`)}
 <div class="detailLinks">${jump('suessstoffe-diabetes','Was gilt bei bestehendem Typ-2-Diabetes?')}${jump('suessstoffe-polyole','Xylit, Erythrit und das Herz')}</div>`
}
function sweetTeeth(){
 return `<p><strong>Zucker und Säure wirken unterschiedlich.</strong> Auch eine zuckerfreie Limo kann Säure enthalten. Wasser ist für die Zähne die einfachste Wahl.</p>
 ${faqFacts([['Karies','Bakterien im Zahnbelag verwandeln Zucker in Säuren. Bei einer zuckerfreien Limo fällt diese Zuckerquelle weitgehend weg.'],['Säureschaden','Säuren aus dem Getränk selbst können Mineralstoffe aus dem Zahnschmelz lösen. Das wird Erosion genannt. Vermeide es, ständig an sauren Getränken zu nippen.']])}
 <h2>Brauche ich Kaugummi mit Xylit?</h2>
 <p>Zuckerfreies Kaugummi kann nach dem Essen den Speichelfluss anregen. Speichel hilft, Säuren zu neutralisieren. Ob Xylit im Vergleich mit anderen zuckerfreien Kaugummis zusätzlich vor Karies schützt, bleibt unsicher.</p>
 <p>Kaugummi kann die Zahnpflege ergänzen. Regelmäßiges Putzen mit fluoridhaltiger Zahnpasta bleibt wichtig. Aus den Kaugummistudien lässt sich keine tägliche Menge Xylitpulver ableiten.</p>
 ${praxisReading('sacid sDental sGum sGumReview','Leitlinie und Studien zu Karies',`<p>In einem dreijährigen Schulversuch unterschieden sich Xylit- und Sorbitkaugummi beim Karieszuwachs nicht verlässlich vom Kontrollkaugummi. In einer späteren Übersicht fanden drei von fünf direkten Kariesvergleichen Vorteile für Xylit. Weniger Zahnbelag oder bestimmte Bakterien allein belegen noch keine geringere Zahl neuer Kariesstellen.</p>`)}
 <div class="detailLinks">${jump('suessstoffe-polyole','Verträglichkeit von Xylit und Erythrit')}</div>`
}
function sweetPolyols(){
 return `<p><b>Xylit und Erythrit sind Zuckeralkohole.</b> Sie ersetzen in Gebäck oder Süßigkeiten auch das Volumen des Zuckers. Bei großen Portionen sind Blähungen und Durchfall möglich.</p>
 <h2>Was verträgt mein Darm?</h2>
 <p>Die Menge und der einzelne Stoff spielen eine Rolle. Gerade bei Reizdarm kann die verträgliche Portion klein sein. Achte auch auf mehrere Produkte am selben Tag, etwa Kaugummi, Bonbons und Eiweißriegel.</p>
 ${faqFacts([['Sorbit und Mannit','Sorbit (E 420) und Mannit (E 421) können Wasser in den Darm ziehen. Das kann den Stuhl weicher machen.'],['Maltit','Maltit (E 965) kann den Blutzucker merklich anheben. „Zuckerfrei“ heißt nicht automatisch kalorienfrei.'],['Weitere Namen','Isomalt (E 953), Lactit (E 966), Xylit oder Birkenzucker (E 967) und Erythrit (E 968) zählen ebenfalls zu den Zuckeralkoholen.']])}
 ${praxisReading('sm sMal.0 addQ.0 efery efsa sLab','Fachbelege zur Verträglichkeit',`<p>Der europäische Wert für Erythrit von 0,5 g je Kilogramm Körpergewicht und Tag dient zum Schutz vor Durchfall. Daraus lässt sich keine Aussage zum Herzrisiko ableiten.</p>`)}
 <h2>Steigt das Herzinfarktrisiko?</h2>
 <p>Hohe Blutspiegel von Xylit oder Erythrit gingen in einigen Studien mit mehr Herz-Kreislauf-Erkrankungen einher. Der Körper kann beide selbst bilden. Ob übliche Verzehrmengen Herzinfarkte verursachen, ist offen.</p>
 <aside class="voice"><strong>Meine Einschätzung</strong><p>Bei hohem Herz-Kreislauf-Risiko würde ich vorsorglich keine großen täglichen Portionen dieser Pulver einplanen. Eine verlässliche Grenze für das Herzrisiko gibt es bisher nicht.</p></aside>
 ${praxisReading('sera ser sxy sReply','Fachbelege zur Blutgerinnung',`<p>Kleine Trinkversuche fanden nach hohen Einzelmengen teils aktivere Blutplättchen. Ein noch unbegutachteter Gegenversuch mit 14 Gesunden bestätigte das nicht. Die Versuche erfassten keine späteren Herzinfarkte.</p>`)}`
}

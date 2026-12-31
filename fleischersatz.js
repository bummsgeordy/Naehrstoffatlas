// Das Etikett in Foodie rechnet die Portion um. Hier stehen neutrale Beispiele und die fachliche Einordnung.
// Das letzte Feld jeder Zeile liefert den Antworttext erst beim Öffnen der jeweiligen Adresse.
const meatGroups=[
 ['Beim Einkauf',[
  ['einkauf','Woran erkenne ich einen guten Ersatz?','Zwei Sorten Hack zeigen, wie sich Öl, Salz und Eiweiß unterscheiden.','Veganes Hack Hackfleisch Bolognese Kokosfett Rapsöl Zutaten kaufen vergleichen Einkauf Packung Nährwerte gesünder',meatShopping],
  ['salz','Ist im Ersatz immer mehr Salz?','Bei Wurst kann es gleich viel sein. Ein gewürztes Steak bringt schon viel Salz mit.','Steak Salzgehalt Blutdruck Bluthochdruck Niere Nierenkrankheit Niereninsuffizienz Phosphat Kalium Dialyse Jodsalz',meatSalt],
  ['b12','Ersetzt ein veganes Produkt auch Vitamin B12?','Was „angereichert“ für deine Portion bedeutet und wo Angaben fehlen.','Vitamine Zusatz angereichert Jod Zink Mikronährstoffe Nährstoffe vegan Versorgung Supplemente',meatB12],
  ['allergie','Was muss ich bei Allergie oder Zöliakie lesen?','Auch Erbsenprotein kann eine Rolle spielen. Es muss nicht fett gedruckt sein.','Allergien Erdnuss Erbsen Ei Milch Lupine Gluten Weizen Birke Soja Seitan Geschnetzeltes verträglich',meatAllergy]
 ]],
 ['Dein Alltag',[
  ['eiweiss','Reicht das Eiweiß für meine Muskeln?','Vergleiche, wie viel Eiweiß deine Portion liefert und was du dazu isst.','Protein Muskelaufbau Krafttraining Sport Senior Alter älter wenig Appetit Aufschnitt Aminosäuren Qualität Menge doppelt',meatProtein],
  ['eisen','Kann ich das Eisen gut aufnehmen?','Paprika zur Mahlzeit kann die Aufnahme verbessern.','Eisenaufnahme Eisenmangel Häm-Eisen Phytat Vitamin C Blutung Periode Monatsblutung Schwangerschaft',meatIron],
  ['diabetes','Was zählt bei Diabetes?','Die Kohlenhydrate der Panade gehören zur Mahlzeit, genauso wie Sauce und Beilage.','Typ 2 Blutzucker Diabetes mellitus Kohlenhydrate Veganes Schnitzel Zucker Glukose Sensor',meatDiabetes],
  ['familie','Wie oft passt Fleischersatz auf den Tisch?','Was für Erwachsene, Kinder, Schwangere und Stillende wichtig ist.','häufig jeden Tag Woche Familie Kinder Jugendliche Schwangerschaft Stillzeit Stillen Baby vegan 300 Gramm Sicherheit Zubereitung',meatFamily]
 ]],
 ['Gesundheit und Studien',[
  ['herz','Senken pflanzliche Burger das Cholesterin?','Ein kleiner Vorteil ist möglich. Es kommt unter anderem auf das Fett an.','Cholesterinwert LDL Blutfette Herzinfarkt Herz Gesundheit Herz Kreislauf Gefäße Risiko',meatHeart],
  ['verarbeitung','Ist hochverarbeitet immer ungesund?','Was wir über ganze Speisepläne und über verarbeitete Wurst wissen.','Verarbeitungsgrad stark hoch verarbeitet ultraverarbeitet Fertigprodukt Fertigessen Abnehmen Gewicht Bratwurst Krebs Darmkrebs',meatProcessing],
  ['zusatzstoffe','Schadet Methylcellulose dem Darm?','E 461 und E 466 sind verschiedene Stoffe. Das ist wichtig für die Bewertung.','Zusatzstoffe E-Nummern Bindemittel Verdickungsmittel Carboxymethylcellulose Methylzellulose E461 E466 Mikrobiom Darmflora',meatAdditives],
  ['soja','Senkt Soja den Testosteronspiegel?','In den Studien an Männern zeigte sich im Mittel kein Abfall.','Soja Hormone Testosteron Männer Östrogen Isoflavone Kinder Gesundheit schädlich Fruchtbarkeit',meatSoy]
 ]]
]
const meatChapters=meatGroups.flatMap(([,rows])=>rows.map(([key,...row])=>['fleischersatz-'+key,...row]))
function relatedMeatChapters(hash){
 const group=meatGroups.find(([,rows])=>rows.some(([key])=>'fleischersatz-'+key===hash))
 return group?group[1].map(([key,title])=>['fleischersatz-'+key,title]):[]
}
function meatLinks(...links){return `<div class="detailLinks">${links.join('')}</div>`}
function meatSample(key,title,amount,rows,context,linkText){
 return `<section class="meatSample"><h2>${title}</h2>
 <table class="snackCompare"><caption>${amount} · gerundete Packungswerte</caption>
 <thead><tr><th scope="col">Pro Portion</th><th scope="col">Pflanzlich</th><th scope="col">Fleisch</th></tr></thead>
 <tbody>${rows.map(([label,plant,animal])=>`<tr><th scope="row">${label}</th><td>${plant} g</td><td>${animal} g</td></tr>`).join('')}</tbody></table>
 <p>${context}</p>${labelLab(key,linkText)}</section>`
}
function meatAnswer(){
 return `<p><b>Ist Fleischersatz gesünder?</b> Das hängt davon ab, was du austauschst. Pflanzliche Alternativen liefern oft weniger gesättigtes Fett und mehr Ballaststoffe. Eiweiß und Salz unterscheiden sich stark.</p>
 <button type="button" class="none meatSkip" data-jump-group="meatQuestions">Direkt zu den ${meatChapters.length} Fragen ↓</button>
 <aside class="voice meatRule"><strong>${thumb} Meine Faustregel für den Einkauf</strong>
 <p>Ich vergleiche zuerst die Portion, die ich wirklich esse. Soll sie mich mit Eiweiß versorgen, achte ich auf eine ähnliche Menge. Dann schaue ich auf Salz und gesättigtes Fett. Bei häufigem Ersatz wechsle ich die Eiweißquellen ab.</p></aside>
 <div class="meatSamples">
 ${meatSample('aufschnitt','Aufschnitt · gleich viel Salz','Je 30 g',[
  ['Eiweiß','0,7','3,9'],['Salz','0,6','0,6'],['Gesättigtes Fett','0,2','2,1']
 ],'Beide sind verzehrfertig. Hier sparst du mit dem pflanzlichen Belag gesättigtes Fett, bekommst aber deutlich weniger Eiweiß.','Aufschnitt vergleichen')}
 ${meatSample('vergleich-steak','Steak · schon gewürzt?','Je 180 g',[
  ['Eiweiß','25','38'],['Salz','4,3','0,23'],['Gesättigtes Fett','1,6','2,3']
 ],'Ein ganzes gewürztes Pflanzensteak und gleich viel rohes, ungewürztes Rind. Würzen zu Hause und Bratfett kommen noch dazu.','Steak vergleichen')}
 </div>
 <p class="small">Die Beispiele zeigen jeweils zwei Produkte aus dem deutschen Handel. Mit einer anderen Rezeptur kann sich der Vergleich ändern.</p>
 <div class="meatTopics">${meatGroups.map(([title,rows],i)=>`<section><h2${i===0?' id="meatQuestions"':''}>${title}</h2>${faqChapters(title,rows.map(([key,label,hint])=>['fleischersatz-'+key,label,hint]))}</section>`).join('')}</div>
 ${meatLinks(labelLab('fleischersatz','Alle sieben Produktgruppen ansehen'),jump('faq-qualitaet','Was bedeutet Eiweißqualität?'))}
 ${praxisReading('mGER2 mri mGER mOld mPlant','Fachbelege zum deutschen Angebot',`<p>Das Max Rubner-Institut erfasste 2024 die Angaben von 964 Fleisch- und Wurstalternativen. Der mittlere Wert (Median) je 100 g lag bei 13,3 g Eiweiß und 1,6 g Salz. Die Produkte wurden gleich gezählt, unabhängig davon, wie oft sie gekauft wurden. Über 85 % trugen eine vegane Kennzeichnung. Weniger als 6 % enthielten laut Zutatenliste Jodsalz.</p>
 <p>Ein zweiter Vergleich von 298 Alternativen mit 294 Fleischprodukten zeigte häufig weniger gesättigtes Fett, mehr Ballaststoffe und weniger Eiweiß. Eine ältere deutsche Erhebung fand je nach Kategorie auch ähnlich viel oder mehr Eiweiß. Unterschiede in der Produktauswahl erlauben keine Aussage über einen zeitlichen Trend.</p>
 <p>Die Vergleiche oben beziehen sich auf das Gewicht laut Packung. Foodie zeigt die zugrunde liegenden Etiketten, das Prüfdatum und die Rechnung für deine Portion. Klassischer Tofu und Tempeh gehören hier nicht zum Produktvergleich.</p>`)}`
}


function meatShopping(){
 return `<p><b>Überleg zuerst, was der Ersatz in deiner Mahlzeit leisten soll.</b> Für die Bolognese lohnt sich der Blick auf das Eiweiß. Beim Tausch einer fettreichen Wurst kannst du oft gesättigtes Fett sparen.</p>
 <h2>Zweimal veganes Hack, zwei Rezepturen</h2>
 ${faqFacts([
  ['Mit Rapsöl, bereits gegart','Je 100 g liefert dieses Hack 18 g Eiweiß, 0,1 g gesättigtes Fett und 1,8 g Salz.'],
  ['Mit Kokosfett und Rapsöl','Bei gleichem Gewicht sind es 14 g Eiweiß, 4,9 g gesättigtes Fett und 1,3 g Salz. Dieses Hack musst du noch durchgaren.']
 ])}
 <p>Die erste Sorte enthält mehr Eiweiß und weniger gesättigtes Fett, die zweite weniger Salz. Beide stammen vom selben Hersteller. Die Packungsgröße ist hier ein Hinweis auf zwei unterschiedliche Rezepte.</p>
 <p><b>Mein Tipp</b> · Vergleiche zuerst die Angaben je 100 g. Rechne danach auf deine Portion um und achte darauf, ob die Angaben vor oder nach dem Garen gelten.</p>
 ${meatLinks(labelLab('vergleich-hack','Beide Sorten Hack vergleichen'),jump('fleischersatz-salz','Wie viel Salz kommt auf meinen Teller?'))}
 ${praxisReading('mGER2 mGER mPlant','Fachbelege zu Rezepturen und Nährwerten',`<p>Die Beispiele stammen aus zwei Packungen mit 180 und 250 g Inhalt. Die Zahlen beziehen sich jeweils auf 100 g des verkauften Produkts. Beim Braten verändern Wasserverlust und aufgenommenes Öl das Gewicht und damit die Werte je 100 g. Die Zutatenliste allein verrät die Nährwerte der Portion nur unvollständig.</p>`)}`
}
function meatSalt(){
 return `<p><b>Nein. Entscheidend ist auch, ob schon gewürzt wurde.</b> Bei einem Vergleich von zwei fertigen Aufschnitten liefern beide rund 0,6 g Salz pro 30 g. Beim Steak ist der Abstand viel größer.</p>
 ${faqFacts([
  ['Gewürztes Pflanzensteak','Ein ganzes Stück von 180 g enthält rund 4,3 g Salz. Das sind etwa sieben Zehntel der Orientierung für einen ganzen Tag.'],
  ['Ungewürztes Rind','180 g rohes Hüftsteak liefern vor dem Würzen rund 0,23 g Salz. Marinade, Sauce und Beilagen können die Menge deutlich erhöhen.']
 ])}
 <p><b>Bei Bluthochdruck</b> lohnt es sich besonders, ähnlich zubereitete Produkte zu vergleichen. Bei einem kräftig gewürzten Hauptgericht kannst du die Beilagen mit Kräutern oder Zitronensaft abschmecken.</p>
 <p><b>Bei einer Nierenerkrankung</b> hängt es von deiner Behandlung ab, wie viel Salz, Eiweiß, Kalium oder Phosphat für dich passt. Frag dein Behandlungsteam, bevor du etwa zu kaliumhaltigem Salzersatz greifst.</p>
 ${meatLinks(labelLab('vergleich-steak','Steaks nach Portionsgröße vergleichen'),labelLab('aufschnitt','Beide Aufschnitte ansehen'),jump('kalium-liste','Kalium und Phosphor in Lebensmitteln'))}
 ${praxisReading('mSalz mGER2 mRen mRenSalt','Fachbelege zu Salz, Blutdruck und Nieren',`<p>Die Deutsche Gesellschaft für Ernährung nennt für Erwachsene bis zu 6 g Salz am Tag als Orientierung. Pro 100 g stehen bei diesen Steaks 2,4 und 0,13 g Salz auf der Packung. Mal 1,8 ergeben sich die gerundeten Portionswerte. Der Vergleich beschreibt zwei Einkaufsentscheidungen. Die fertigen Gerichte können anders abschneiden.</p>`)}`
}
function meatB12(){
 return `<p><b>Nur wenn Vitamin B12 enthalten ist, kann der Ersatz dazu beitragen.</b> Schau nach der Menge in der Nährwerttabelle. „Vegan“ allein sagt darüber nichts aus.</p>
 <h2>Wie viel steckt in deiner Portion?</h2>
 <p>Angenommen, auf der Packung stehen 1,3 Mikrogramm (µg) Vitamin B12 je 100 g. Bei 30 g Belag rechnest du 1,3 × 0,3. Das ergibt <b>rund 0,4 µg Vitamin B12</b>.</p>
 <p>Fehlt die Angabe, bleibt der Beitrag unklar. Auch bei Eisen, Zink und Jod unterscheiden sich die Produkte. Wenn du dich ganz vegan ernährst, brauchst du weiterhin ein verlässliches Vitamin-B12-Präparat.</p>
 ${meatLinks(knowledgeLink('b12','Mehr zu Vitamin B12'),jump('fleischersatz-eisen','Wie gut wird Eisen aufgenommen?'))}
 ${praxisReading('mGER mInd.1 mAsia mVeg','Fachbelege zu Anreicherung und Versorgung',`<p>Von 298 untersuchten Alternativen im deutschen Handel waren 37 mit Vitamin B12, 36 mit Eisen und drei mit Zink angereichert. Die B12-Angaben lagen bei 0,38 bis 1,3 µg je 100 g. Das Rechenbeispiel nutzt den oberen Wert dieser Auswahl. Es beschreibt keinen der beiden Aufschnitte aus der Übersicht.</p>
 <p>In Singapur waren nach acht Wochen mit angereicherten Alternativen die Vitamin-B12-Werte im Blut höher als mit Fleisch. Die Eisenzufuhr war ebenfalls höher, beim Eisenstatus ließ sich kein klarer Unterschied zeigen. Das war eine weitere Auswertung desselben Versuchs zu Blutzucker und Blutfetten. Ob eine Ernährung langfristig ausreicht, lässt sich daraus allein nicht ableiten.</p>`)}`
}
function meatAllergy(){
 return `<p><b>Lies die ganze Zutatenliste.</b> „Pflanzlich“ verrät dir noch nicht, ob du das Produkt verträgst. Auch bei ähnlich aussehendem Geschnetzelten kann die Eiweißquelle wechseln.</p>
 ${faqFacts([
  ['Bei bekannter Allergie','Achte zum Beispiel auf Soja, Weizen und Lupinen. Auch Milch und Ei können in vegetarischen Produkten stecken. Beachte für dich wichtige Spurenhinweise.'],
  ['Bei Erdnussallergie','Einige Menschen reagieren auch auf Erbsenprotein. Erbsen müssen in der Zutatenliste nicht hervorgehoben sein. Wenn du unsicher bist, kläre die Verträglichkeit allergologisch ab.'],
  ['Bei Zöliakie','Seitan besteht aus Weizeneiweiß und enthält Gluten. Prüfe auch Panade und Würzung. Die Kennzeichnung „glutenfrei“ hilft bei der Auswahl.']
 ])}
 <p>Wer auf Birkenpollen allergisch reagiert, kann auch auf Soja reagieren. Das betrifft nur einen Teil der Menschen mit dieser Allergie.</p>
 ${meatLinks(labelLab('vergleich-geschnetzeltes','Geschnetzeltes und Zutaten ansehen'),jump('fleischersatz-soja','Soja und Hormone'),jump('faq-allergie','Allergie oder Unverträglichkeit?'))}
 ${praxisReading('mAllergens mPea mCross mAll mGlu mBfR','Fachbelege zu Allergien, Kreuzreaktionen und Gluten',`<p>Erbse zählt anders als Erdnuss, Lupine und Soja in der Europäischen Union nicht zu den 14 besonders zu kennzeichnenden Allergenen und Allergengruppen. Reaktionen auf ähnliche Eiweißstrukturen sind beschrieben. Einzelfälle sagen wenig über die Häufigkeit aus. Eine pauschale Meidung aller Hülsenfrüchte lässt sich daraus nicht ableiten.</p>`)}`
}


function meatProtein(){
 return `<p><b>Eine pauschale Verdopplung brauchst du nicht.</b> Schau zuerst, wie viel Eiweiß deine Portion liefert. Mancher pflanzliche Aufschnitt sieht aus wie Wurst und liefert kaum Eiweiß.</p>
 ${faqFacts([
  ['Beim Sport','Liefert dein Aufschnitt wenig Eiweiß, ergänze das Brot zum Beispiel mit einem Bohnensalat. Getreide und Hülsenfrüchte liefern unterschiedliche Mengen der lebenswichtigen Eiweißbausteine.'],
  ['Im Alter oder bei wenig Appetit','Wenn du nur kleine Portionen schaffst, kann ein eiweißreicheres Produkt sinnvoller sein als eine größere Portion. Vergleiche die Gramm Eiweiß bei der Menge, die du tatsächlich isst.']
 ])}
 ${meatLinks(labelLab('aufschnitt','Eiweiß im Aufschnitt vergleichen'),jump('faq-qualitaet','Wie ergänzen sich die Aminosäuren?'),jump('faq-protein','Wie viel Eiweiß brauche ich?'))}
 ${praxisReading('mMus mMix mGER mProteinGuide','Fachbelege zur Eiweißbildung im Muskel',`<p>In einem kurzen Versuch mit jungen Erwachsenen regten 113 g Rindfleisch die Eiweißbildung im Muskel stärker an als ein gleich schwerer Sojaburger. Gegenüber 226 g Sojaburger war der Unterschied statistisch unklar. Ein Verband der Rindfleischwirtschaft unterstützte die Studie.</p>
 <p>In einem anderen Versuch bekamen 24 junge Männer jeweils 40 g <em>Eiweiß</em> aus Hähnchen oder einer mit dem Eiweißbaustein Lysin angereicherten Weizen-Kichererbsen-Mischung. Über fünf Stunden zeigte sich kein eindeutiger Unterschied. Ein Zutatenhersteller stellte das Produkt bereit und unterstützte den Versuch finanziell.</p>
 <p>Gleiches Produktgewicht und gleiche Eiweißmenge sind zwei verschiedene Vergleiche. Beide Versuche messen Stunden. Daraus folgen weder ein fester Abschlag noch gesicherte Aussagen über den Muskelaufbau nach Monaten oder im höheren Alter.</p>`)}`
}
function meatIron(){
 return `<p><b>Die Menge auf der Packung ist nur ein Teil der Antwort.</b> Wie viel pflanzliches Eisen dein Darm aufnimmt, hängt auch von der Mahlzeit ab. Vitamin C hilft dabei. Kombiniere zum Beispiel veganes Hack mit frischer Paprika.</p>
 <p>Bei starker Monatsblutung verlierst du mehr Eisen. Auch in der Schwangerschaft steigt der Bedarf. Wenn du häufig Fleisch ersetzt, achte auf weitere Eisenquellen wie Linsen und Vollkorngetreide. Kläre einen vermuteten Mangel und die Frage nach einem Präparat ärztlich ab.</p>
 ${meatLinks(knowledgeLink('iron','Mehr zu Eisen'),jump('fleischersatz-familie','Was ist in der Schwangerschaft wichtig?'))}
 ${praxisReading('mIronMeal mIronTrial mnew mIronGuide','Fachbelege zu Aufnahme und Eisenspeichern',`<p>Bei einer einzelnen Mahlzeit nahmen Frauen aus einer Variante mit Ackerbohnenprotein weniger von der untersuchten Eisenform auf als aus der Rindfleischvariante. Gemessen wurde in beiden Mahlzeiten das sogenannte Nicht-Häm-Eisen. Das ist die Form, die auch Pflanzen liefern.</p>
 <p>An einem weiteren Versuch nahmen 52 Frauen mit niedrigen Eisenspeichern teil. Keine war schwanger. Die Eisenwerte verbesserten sich über acht Wochen in beiden Gruppen. Alle erhielten zusätzlich ein Eisenpräparat. Damit bleibt offen, wie sich die Mahlzeiten allein ausgewirkt hätten. Die Veröffentlichung zu den Gefäßrisiken beruht auf demselben Versuch.</p>`)}`
}
function meatDiabetes(){
 return `<p><b>Rechne mit der ganzen Mahlzeit.</b> Neben Fleischersatz können Panade, Sauce, Brötchen und Beilagen Kohlenhydrate liefern. Nutze dafür die Zeile „Kohlenhydrate“ auf der Packung. „Davon Zucker“ ist nur ein Teil.</p>
 <h2>Beispiel für ein paniertes Schnitzel</h2>
 <p>Bei 13 g Kohlenhydraten je 100 g liefert eine Portion von 125 g rund <b>16 g Kohlenhydrate</b>. Die Panade ist schon enthalten. Kartoffeln und Sauce kommen dazu.</p>
 <p>Wie stark dein Blutzucker danach steigt, kann von der Portionsgröße und der Zusammensetzung abhängen. Aus der Aufschrift „vegan“ lässt sich das nicht vorhersagen.</p>
 ${meatLinks(labelLab('vergleich-schnitzel','Schnitzel nach Portionsgröße vergleichen'),knowledgeLink('carb','Mehr zu Kohlenhydraten'))}
 ${praxisReading('sDDG mAsia meatMeta','Fachbelege zum Blutzucker',`<p>Ein Versuch in Singapur verglich acht Wochen lang Fleisch mit Ersatzprodukten bei Menschen mit erhöhtem Diabetesrisiko. Bei 37 Personen mit Glukosesensor lagen die Werte mit Fleisch länger im untersuchten Bereich. Der mittlere Wert (Median) betrug 94,1 % der Zeit gegenüber 86,5 % mit Ersatz.</p>
 <p>Das war eine kleine Teilgruppe und einer von mehreren Nebenbefunden. Die Hauptfrage betraf das Cholesterin. In der Gesamtauswertung mehrerer Versuche war der Nüchternblutzucker nicht eindeutig verschieden. Sensorverlauf und ein einzelner Nüchternwert beantworten unterschiedliche Fragen. Daraus lässt sich keine Behandlungsempfehlung bei Diabetes ableiten.</p>`)}`
}
function meatFamily(){
 return `<p><b>Eine feste Wochenmenge für Fleischersatz ist nicht belegt.</b> Wenn du oft Ersatzprodukte isst, wechsle die Eiweißquellen ab. Plane auch Gerichte mit Bohnen, Linsen oder Erbsen ein.</p>
 ${faqFacts([
  ['Erwachsene','Die Deutsche Gesellschaft für Ernährung empfiehlt Erwachsenen, die Fleisch essen, höchstens 300 g Fleisch und Wurst pro Woche. Die Zahl gilt weder für Pflanzenprodukte noch als Vorgabe für Kinder.'],
  ['Kinder und Jugendliche','Achte bei kleinen Portionen auf genügend Energie und Eiweiß und wähle möglichst salzärmere Varianten. Gerade im Wachstum zählen auch Eisen, Jod und Vitamin B12.'],
  ['Schwangerschaft und Stillzeit','Prüfe bei häufigem Ersatz, woher Eiweiß, Eisen, Jod und Vitamin B12 kommen. Was du zusätzlich brauchst, hängt von deiner Ernährung und der Lebensphase ab.']
 ])}
 <p>Bei rein veganer Ernährung ist ein Vitamin-B12-Präparat wichtig. Lass dich für Kinder, in der Schwangerschaft und beim Stillen fachkundig beraten und ärztlich begleiten.</p>
 <p><b>In der Küche</b> · Beachte Kühlung und Zubereitung auf der Packung. Auch pflanzliches Hack kann vor dem Essen gründliches Durchgaren erfordern.</p>
 ${meatLinks(jump('faq-schwangerschaft','Schwangerschaft und Stillzeit'),jump('fleischersatz-b12','Wie viel B12 liefert meine Portion?'))}
 ${praxisReading('mDge mPlant mVeg mHygiene','Fachbelege zu Lebensphasen und Zubereitung',`<p>Ein gelegentlicher Tausch auf dem Teller und eine vollständig vegane Ernährung sind unterschiedliche Situationen. Für besonders empfindliche Gruppen lässt die Deutsche Gesellschaft für Ernährung die Gesamtbewertung einer veganen Ernährung wegen begrenzter Daten offen. Die Versorgung mit kritischen Nährstoffen braucht dort besondere Aufmerksamkeit.</p>`)}`
}


function meatHeart(){
 return `<p><b>Ein kleiner Vorteil für den Cholesterinwert ist möglich.</b> Besonders plausibel ist er, wenn du ein Produkt mit viel gesättigtem Fett durch eines mit mehr ungesättigtem Fett ersetzt. Ob durch solche Burger seltener Herzinfarkte auftreten, ist offen.</p>
 <p>Vergleiche bei gleich großen Portionen die Zeile „davon gesättigte Fettsäuren“. Auch ein pflanzlicher Bratling kann durch Kokosfett viel davon enthalten. Schau zusätzlich auf das Salz, gerade bei hohem Blutdruck.</p>
 ${meatLinks(labelLab('vergleich-burger','Fett im Burger vergleichen'),jump('fleischersatz-einkauf','Zwei Rezepte für veganes Hack'))}
 ${praxisReading('meatMeta mSwap mspons mAsia mnew mTen mFatSwap mPlant','Fachbelege zu Blutfetten und Herzgesundheit',`<p><b>Wie groß war der Unterschied?</b> Sieben randomisierte Vergleiche mit 369 Erwachsenen ohne bekannte Herz-Kreislauf-Erkrankung dauerten bis zu acht Wochen. Im Mittel lag das an Lipoproteine geringer Dichte gebundene Cholesterin (LDL-Cholesterin) mit Ersatz um 0,25 Millimol pro Liter niedriger. Das 95-%-Konfidenzintervall reichte von 0,08 bis 0,42 Millimol pro Liter niedriger. Die Ergebnisse streuten deutlich. Ein Teil der Produkte bestand aus Pilzprotein.</p>
 <p><b>Wo zeigte sich kein klarer Vorteil?</b> Im Versuch in Singapur, der schon in die Übersicht einging, war der Unterschied beim LDL-Cholesterin unklar. Auch bei Frauen mit niedrigen Eisenspeichern und in einem neueren zehnwöchigen Vergleich zweier ganzer Ernährungsweisen zeigten sich keine eindeutigen Vorteile bei den üblichen Blutfetten. Der letzte Versuch verglich eine vegetarische Kost mit Ersatzprodukten und eine Mischkost mit Weidefleisch.</p>
 <p>Die Begründung zur Fettqualität stammt auch aus einem separaten Versuch zum Austausch von Fettsäuren. Dabei sank das LDL-Cholesterin, eine Verbesserung der untersuchten Gefäßfunktion war nicht nachweisbar.</p>
 <p><b>Was schränkt die Aussage ein?</b> In einem positiven Versuch wechselten die Gruppen ohne Pause die Ernährungsweise. Ein Hersteller von Ersatzprodukten finanzierte ihn. Zwei Beteiligte des zehnwöchigen Versuchs nannten Unterstützung aus der Fleischwirtschaft. Solche Interessen und kurze Laufzeiten sind bei der Einordnung wichtig.</p>`)}`
}
function meatProcessing(){
 return `<p><b>„Hochverarbeitet“ allein reicht für ein Urteil über dein Schnitzel nicht aus.</b> Das Wort beschreibt, wie ein Produkt hergestellt und zusammengesetzt wurde. Eine lange Zutatenliste sagt wenig darüber aus, wie viel Salz oder Eiweiß auf deinem Teller landet.</p>
 ${faqFacts([
  ['Im Alltag','Wenn du oft Fertigprodukte isst, lohnt sich der Blick auf deine ganze Woche. Wie häufig gibt es auch Gemüse, Hülsenfrüchte oder Vollkorn?'],
  ['Wurst und Darmkrebs','Für verarbeitetes Fleisch wie gepökelte Wurst gibt es überzeugende Belege für ein höheres Darmkrebsrisiko. Die Untersuchung betraf Fleisch. Ob eine pflanzliche Bratwurst langfristig das Risiko verändert, lässt sich daraus nicht ableiten.']
 ])}
 ${meatLinks(labelLab('vergleich-bratwurst','Bratwürste vergleichen'),jump('fleischersatz-zusatzstoffe','Was ist mit Verdickungsmitteln?'))}
 ${praxisReading('mDiets mProc mIarc','Fachbelege zur Verarbeitung und zum Krebsrisiko',`<p>In einem britischen Versuch erhielten Erwachsene mit Übergewicht oder Adipositas nacheinander zwei je achtwöchige Speisepläne nach denselben nationalen Ernährungsempfehlungen. Bei der weniger verarbeiteten Kost ging ihr Gewicht im Mittel um rund 2,1 % zurück, bei der hochverarbeiteten um rund 1,1 %. Untersucht wurden ganze Speisepläne.</p>
 <p>Eine große europäische Beobachtungsstudie fand bei höherem Anteil hochverarbeiteter Lebensmittel insgesamt mehr Typ-2-Diabetes. Für die Untergruppe pflanzlicher Alternativen zeigte der Zusammenhang in die andere Richtung. Andere Ernährungs- und Lebensgewohnheiten können das mit erklären. Die Gruppe umfasst unterschiedliche Produkte.</p>
 <p>Die Internationale Agentur für Krebsforschung bewertet die Belege zum Verzehr von verarbeitetem Fleisch. Die Form einer Wurst oder das Wort „verarbeitet“ im Namen einer anderen Lebensmittelgruppe sind dafür kein Kriterium.</p>`)}`
}
function meatAdditives(){
 return `<p><b>Dass Methylcellulose in üblichen Mengen dem Darm schadet, ist bisher nicht belegt.</b> Zwei ähnlich klingende Stoffe werden dabei leicht verwechselt.</p>
 ${faqFacts([
  ['E 461 · Methylcellulose','Sie hält etwa einen Burger beim Braten zusammen. Die Europäische Behörde für Lebensmittelsicherheit sah bei den geprüften Verwendungen und Mengen kein Sicherheitsproblem.'],
  ['E 466 · Carboxymethylcellulose','Dieser andere Zusatzstoff wurde in einem kurzen Versuch mit Veränderungen der Darmbakterien und etwas mehr Bauchbeschwerden in Verbindung gebracht.']
 ])}
 <p>Wie sich der regelmäßige Verzehr einzelner Produkte über Jahre auswirkt, ist weniger gut untersucht. Aus dem Versuch zu E 466 lässt sich keine Warnung für alle Verdickungsmittel ableiten.</p>
 ${meatLinks(jump('fleischersatz-verarbeitung','Wie wichtig ist die Verarbeitung?'),jump('fleischersatz-allergie','Welche Zutaten sind bei Allergien wichtig?'))}
 ${praxisReading('m18.0 mCMC','Fachbelege zu E 461 und E 466',`<p>Die europäische Bewertung von 2018 umfasste beide Stoffe. Im späteren kontrollierten Versuch erhielten sieben von 16 gesunden Erwachsenen elf Tage lang täglich 15 g Carboxymethylcellulose, die übrigen neun dieselbe Kost ohne diesen Zusatz. Die Dosis lässt sich aus einer Zutatenliste nicht in eine Anzahl Burger umrechnen. Die Studie prüfte weder Methylcellulose noch das Auftreten chronischer Darmerkrankungen.</p>`)}`
}
function meatSoy(){
 return `<p><b>Ein Testosteronabfall durch Soja hat sich bei Männern im Mittel nicht bestätigt.</b> Soja enthält Isoflavone. Diese Pflanzenstoffe können an Andockstellen für das Hormon Östrogen binden. Was das im Körper bewirkt, hängt unter anderem von der Menge ab.</p>
 <p>Wenn du häufig Fleisch ersetzt, wechsle die Eiweißquellen ab. Du kannst zum Beispiel Soja, Erbsen und Weizen nutzen, sofern du sie verträgst. Ein allgemeines Sojaverbot für Familien lässt sich aus den bisherigen Daten nicht ableiten.</p>
 ${meatLinks(jump('fleischersatz-familie','Was ist für Familien wichtig?'),jump('fleischersatz-allergie','Wann kann Soja eine Allergie auslösen?'))}
 ${praxisReading('mSoy mSoyNew mFrance mNetherlands','Fachbelege zu Hormonen und den unterschiedlichen Behördenurteilen',`<p><b>Messungen bei Männern</b> · Eine Übersicht über 41 Studien fand im Mittel keine eindeutige Senkung des gesamten oder freien Testosterons. Auch eine neuere Auswertung fand keinen klaren Abfall. Wie sich einzelne Beobachtungen zu anderen Hormonen wie Östradiol erklären, bleibt offen. Ein Hormonwert beantwortet die Frage nach der Fruchtbarkeit oder der Entwicklung von Kindern nur teilweise.</p>
 <p><b>Frankreich</b> · Die französische Behörde für Lebensmittelsicherheit rät wegen möglicher Wirkungen bei langfristig hoher Aufnahme von Isoflavonen vorsorglich von Sojaprodukten in der Gemeinschaftsverpflegung ab. Dabei berücksichtigt sie unter anderem Tierdaten zur Fortpflanzung.</p>
 <p><b>Niederlande</b> · Das niederländische Institut für öffentliche Gesundheit und Umwelt sieht bisher keinen ausreichenden Grund für eine solche Änderung. Es beurteilt insbesondere die Übertragbarkeit der Tierdaten auf den Menschen anders. Hier geht es um Vorsorge bei wiederholtem Verzehr in ganzen Bevölkerungsgruppen.</p>`)}`
}

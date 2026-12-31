const start=()=>`<div class="wrap welcome">
 <section class="greeting"><div class="welcomeText"><h1>Was braucht dein Körper?</h1>
 <p>Im Nährstoffatlas zeige ich dir, welche Nährstoffe dein Körper braucht und welche Lebensmittel sie dir liefern.</p></div>
 ${welcomeImage}
 <dl class="primer"><div><dt>Makronährstoffe</dt><dd>Eiweiß, Fett und Kohlenhydrate liefern Energie und Bausteine für deinen Körper.</dd></div>
 <div><dt>Mikronährstoffe</dt><dd>Vitamine und Mineralstoffe brauchst du in kleinen Mengen, etwa für Nerven und Knochen.</dd></div></dl></section>
 <div class="welcomeActions">${jump('erfassen','Tag erfassen '+icon('go'),'btn main')}${jump('themen',icon('search')+' Nährstoff finden','btn')}</div>
 <section class="firstSteps"><h2>In zwei Schritten zur Analyse</h2>
 <ol><li><a href="#erfassen"><span>1</span>Ernährung erfassen ${icon('go')}</a>
 <p>Starte mit einem Beispiel für Mischkost, vegetarische oder vegane Ernährung. Oder gib deinen Alltag und dein eigenes Essen ein.</p></li>
 <li><a href="#analyse"><span>2</span>Zur Analyse ${icon('go')}</a>
 <p>Die Balken zeigen deine Zufuhr. Tippe auf einen Balken, um die Menge mit der Empfehlung zu vergleichen. Über den Namen öffnest du die Einzelheiten.</p></li></ol></section>
 ${foodieIntro()}
 <section class="learnMore"><h2>Wie sicher sind die Empfehlungen?</h2>
 <p>Ich erkläre dir, für wen die Werte gelten und wie gut sie belegt sind. Die geschätzte Zufuhr allein zeigt dir nicht, ob dir ein Nährstoff fehlt.</p>
 <div class="detailLinks">${jump('faq-alltag','Empfehlungen im Alltag')}${jump('faq-dichte','100 kcal im Vergleich')}${jump('fragen','Fragen & Antworten')}${jump('quellen','Quellen und Rechenwege')}${jump('sitemap','Seitenübersicht')}</div></section></div>`
const foodieIntro=()=>`<section class="together" aria-labelledby="foodieTitle">
 <h2 id="foodieTitle">Vom Nährstoff zum Rezept</h2>
 <div class="pairIntro">
 <div><h3><img width="34" height="34" src="%%atlas.svg%%" alt="">Nährstoffatlas</h3><p>Verstehe deinen Bedarf und finde heraus, welche Lebensmittel zu deiner Versorgung beitragen.</p>
 ${jump('vitamin-c','Beispiel · Vitamin C in Paprika')}</div>
 <div><h3><img width="34" height="34" src="%%foodie.svg%%" alt="">Foodie</h3>
 <p>Finde Rezepte nach deinem Geschmack. Vergleiche Nährstoffquellen, Kosten und Umweltbelastung für deinen Alltag.</p>
 <div class="detailLinks">${link('https://foodie.engert.me/alltag-kochbuch.html','Rezepte entdecken')}${link('https://foodie.engert.me/gesundheit-naehrstoffquellen.html','Nährstoffquellen vergleichen')}</div></div></div>
 <p class="sharedLine"><img width="27" height="27" src="%%materia.svg%%" alt=""><span>Beide Projekte rechnen mit ${jump('materia','Materia')}, der gemeinsamen Datenbasis für Lebensmittel und Nährwerte.</span></p></section>`

// Der Hinweis folgt dem Ziel eines Direktlinks. Er bleibt außerhalb von Tabellen und Bedienelementen.
const guidance={
 zeitdaten:'Prüfe, welche Mengen sich durch berichtigte Lebensmitteldaten ändern.',
 zeitvergleich:'Vergleiche frühere und heutige Werte bei gleichem Essen. Deine Analyse bleibt unverändert.',
 erfassen:'1 · Wähle ein Beispiel oder erfasse deinen Tag.',
 naehrwerte:'1 · Übertrage App-Werte. Leere Felder bleiben in der Analyse offen.',
 analyse:'2 · Vergleiche deine Zufuhr mit den Empfehlungen.',
 fragen:'Hier findest du Antworten zu Ernährung, Gesundheit und deiner Analyse.',
 herleitung:'So vergleiche ich dein Essen mit den Empfehlungen.',
 beispiele:'Ändere die Mengen im Beispiel. Dein Protokoll bleibt gleich.',
 belege:'Die Links führen direkt zur jeweiligen Veröffentlichung.',
 leitlinien:'Wähle ein Thema oder vergleiche die Werte verschiedener Fachgesellschaften.',
 technik:'So werden aus den Lebensmitteldaten die Balken in deiner Analyse.',
 quellen:'Prüfe, wie die Werte in der Analyse zustande kommen.',
 sitemap:'Finde alle Wege von deiner Eingabe bis zur Originalquelle.',
 wissen:'Lies nach, was über Wirkung und Risiken der Nährstoffe bekannt ist.',
 'wissen-praeparate':'Prüfe, wann Präparate sinnvoll sind und worauf du achten solltest.',
 'frage-stellen':'Schick mir eine Frage oder einen Hinweis zum Atlas.',
 protein:'Ordne die Proteinwerte deiner Analyse nach Alter, Gewicht und Situation ein.',
 qualitaet:'Erfahre, was die Aminosäuren über die Qualität von Protein aussagen.',
 evidenz:'Hier kannst du nachvollziehen, wie ich die Studienlage zu den Nährstoffen einordne.',
 vergleich:'Vergleiche Empfehlungen für das gleiche Beispielprofil mit 40 Jahren.',
 usa:'Ordne die US-Ernährungsleitlinie und die Referenzwerte im Atlas ein.',
 ddg:'Hier findest du die Ernährungsempfehlungen der Deutschen Diabetes Gesellschaft für Typ 2 und Hinweise zur Behandlung mit Inkretinen.',
 'vitamin-d':'Erfahre, wann bei Vitamin D besondere Empfehlungen gelten.',
 deutschland:'Ordne deine Zufuhr mit der deutschen Verzehrsstudie von 2005 bis 2007 ein.',
 materia:'So rechnen der Nährstoffatlas und Foodie mit denselben Lebensmitteldaten.',
 iom:'Hier findest du die Herkunft der Referenzwerte für die USA und Kanada.',
 themen:'Wähle zu jedem Thema die Analyse, das Wissen oder den Ländervergleich.',
 info:'Erfahre, wer hinter dem Atlas steht und wie deine Eingaben geschützt sind.',
 app:'Richte den Atlas für unterwegs ein und prüfe den Offlinebetrieb.',
 'kalium-liste':'Vergleiche Kalium und Phosphor nach Portion oder pro 100 g.',
 'phosphor-liste':'Vergleiche Phosphor und Kalium nach Portion oder pro 100 g.',
 calcium:'Vergleiche Getränke und erfahre, wann Calcium individuell geplant wird.',
 magnesium:'Unterscheide Magnesium aus Lebensmitteln und aus Präparaten.',
 kalium:'Tausche Obst im Beispiel und vergleiche die Kaliumzufuhr.',
 phosphor:'Vergleiche Käsesorten und ordne Phosphatzusätze ein.',
 natrium:'Vergleiche das Natrium einer Brotzeit mit den Angaben für einen Tag.',
 wasser:'Entdecke, wie Getränke und Essen zur Wasserzufuhr beitragen.',
 'vitamin-c':'Vergleiche den Vitamin-C-Gehalt von Obst und Gemüse mit dem Tageswert.',
 'vitamin-b6':'Vergleiche Portionen mit dem Tagesbedarf und erfahre, wann Präparate die Zufuhr stark erhöhen.',
 'vitamin-b5':'Vergleiche den Beitrag verschiedener Lebensmittel zum Schätzwert für Vitamin B5.',
 zucker:'Vergleiche Gesamtzucker, freie und zugesetzte Zucker an einem Frühstück mit Joghurt.',
 'omega-3':'Vergleiche pflanzliche Omega-3-Quellen mit dem Beitrag von Fisch und lerne, wie du die Angaben auf einer Kapselpackung liest.',
 fettsaeuren:'Tausche Butter gegen eine andere Energiequelle und vergleiche die Fettsäuren in beiden Portionen.',
 kohlenhydrate:'Vergleiche Portionen und erfahre, wie Zucker und Stärke den Blutzucker beeinflussen.',
 fett:'Tausche Fett und Kohlenhydrate bei gleicher Energie und vergleiche die Fettsäuren in Butter und Pflanzenölen.',
 chlorid:'Vergleiche Natrium und Chlorid in derselben Portion mit den Tageswerten für Erwachsene.',
 molybdaen:'Vergleiche Lebensmittel und entdecke bei den Hülsenfrüchten den Unterschied zwischen null und unbekannt.',
 chrom:'Hier siehst du, warum Fachgesellschaften bei Chrom zu unterschiedlichen Einschätzungen kommen.',
 kupfer:'Vergleiche den Kupfergehalt zweier Portionen und wechsle die Referenzgruppe.',
 mangan:'Vergleiche den Mangangehalt zweier Portionen und unterscheide Schätzwert und sichere Aufnahme.',
 'vitamin-k':'Vergleiche Vitamin K insgesamt mit dem enthaltenen Vitamin K1.',
 cholin:'Schätze Cholin mit Beispielportionen ein, auch wenn es in der Lebensmitteltabelle fehlt.',
 'vitamin-a':'Vergleiche, wie die gleiche Portion in zwei Einheiten für Vitamin A zählt.',
 'vitamin-e':'Sieh dir an, warum es für Vitamin E unterschiedliche Schätzwerte gibt.',
 'vitamin-b7':'Vergleiche Biotin im Essen und erfahre, wann Präparate Schilddrüsentests stören können.',
 'vitamin-b3':'Vergleiche Niacin aus verschiedenen Lebensmitteln und teste, wie der Energiebedarf die Empfehlung verändert.',
 'vitamin-b1':'Teste, wie sich dein Energiebedarf auf den B1-Vergleich auswirkt.',
 'beispiel-b12':'Vergleiche Vitamin B12 aus Essen und angereicherten Produkten.',
 'beispiel-folat':'Probiere aus, wie Lebensmittel die Folatzufuhr der Woche verändern.',
 'beispiel-b2':'Vergleiche die B2-Zufuhr einer Woche mit den Werten für dein Alter.',
 'beispiel-jod':'Teste den Einfluss von Jodsalz auf die Jodzufuhr.',
 'beispiel-zink':'Erfahre, warum die Ernährung den Zinkbedarf beeinflusst.',
 'beispiel-selen':'Vergleiche Lebensmittel und Präparate mit der Obergrenze für Selen.'
}
function pageGuide(path,hash){
 if(path==='start')return ''
 const message=hash?.startsWith('zeit-')?'Zeitvergleich · Deine persönliche Analyse bleibt unverändert.':path==='erfassen'&&manual?guidance.naehrwerte:path==='analyse'&&p.lowIntake?'2 · Sieh dir die erfassten Mengen ohne Zielwerte an.':Object.hasOwn(guidance,hash)?guidance[hash]:guidance[path]
 return `<aside id="viewGuide" class="guideLine" aria-label="Orientierung">${icon('book')}<span>${message}</span></aside>`
}
function placeGuide(path,hash,target){
 if(path==='start')return
 if(path==='analyse'&&$('bars')){
  if(target&&$(target))jumpWithin(target)
  return
 }
 const page=$('page')
 const point=target&&$(target)
 const head=point||page.firstElementChild
 if(!head)return
 const html=pageGuide(path,hash)
 const faqPage=page.querySelector('.faqPage')
 if(faqPage){
  faqPage.insertAdjacentHTML('beforebegin',pageGuide('fragen','fragen'))
  const label=faqIntro(hash)
  if(label)$('viewGuide').querySelector('span').textContent=label
  // Nur echte Sprungziele innerhalb des Artikels dürfen den Kopf aus dem Blick schieben.
  if(point&&['scienceTopic','safetyTopic','sportProtein','surgeryProtein','incretinProtein','modelWeight','faqBack'].includes(target))jumpWithin(target)
  else{
   const h=faqPage.querySelector('h1')
   if(h){h.tabIndex=-1;h.focus({preventScroll:true})}
   window.scrollTo(0,0)
  }
  return
 }
 head.insertAdjacentHTML('beforebegin',html)
 if(point)jumpWithin(target,sectionFocus(point))
}

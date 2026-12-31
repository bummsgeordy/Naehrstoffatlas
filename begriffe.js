// Das Verzeichnis wird aus dem Text der jeweiligen Ansicht gewonnen, auch nach einem Wechsel im Rechner.
const words={
 USDA:'Landwirtschaftsministerium der USA',
 FOLAC:'Synthetische Folsäure in der Lebensmitteltabelle',RETOL:'Retinol in der Lebensmitteltabelle',
 'D-A-CH':'Gemeinsame Referenzwerte aus Deutschland, Österreich und der Schweiz', 'α-TÄ':'Alpha-Tocopheroläquivalente · frühere Maßeinheit für Vitamin E',
 'SHA-256':'Prüfsumme zum Abgleichen von Dateiinhalten',DGExpert:'Ernährungssoftware der Deutschen Gesellschaft für Ernährung',
 AU:'Australien',NZ:'Neuseeland','Std.':'Stunden', 'z. B.':'zum Beispiel','bzw.':'beziehungsweise','ca.':'circa · ungefähr','ggf.':'gegebenenfalls','et al.':'und weitere Mitwirkende',
 '2C':'Leitliniengrad bei KDIGO · bedingte Empfehlung bei geringer Evidenzsicherheit',R2:'Empfehlung 2',SGLT2:'Natrium-Glukose-Cotransporter 2',
 BCAA:'Branched-Chain Amino Acids · verzweigtkettige Aminosäuren Leucin, Isoleucin und Valin',
 LDL:'Lipoprotein geringer Dichte · transportiert unter anderem Cholesterin im Blut.',
 RAE:'Retinolaktivitätsäquivalent · Maß für Vitamin A, das pflanzliche Vorstufen anders gewichtet als das Retinoläquivalent.',
 RE:'Retinoläquivalent · Maß für Vitamin A einschließlich seiner Vorstufen.',
 'TÄ':'Tocopheroläquivalent · ältere Bezugsgröße für Vitamin E',NE:'Niacinäquivalent', 'FÄ':'Folatäquivalent',DFE:'Dietary Folate Equivalents · Nahrungsfolatäquivalente',
 VDE:'Vitamin-D-Äquivalente','I.E.':'Internationale Einheiten','E%':'Energieprozent · Anteil an der gesamten Energiezufuhr',
 'µg':'Mikrogramm · ein Tausendstel Milligramm',mg:'Milligramm',g:'Gramm',kg:'Kilogramm',cm:'Zentimeter',ml:'Milliliter',kcal:'Kilokalorien',kJ:'Kilojoule',MJ:'Megajoule','m²':'Quadratmeter',
 K1:'Phyllochinon · eine Form von Vitamin K',K2:'Menachinone · eine Gruppe von Vitamin-K-Formen',B1:'Thiamin',B2:'Riboflavin',B3:'Niacin',B5:'Pantothensäure',B6:'Vitamin B6 · Gruppe um Pyridoxin',B7:'Biotin',B9:'Folat',B12:'Cobalamine',
 BLS:'Bundeslebensmittelschlüssel · deutsche Tabelle zur Zusammensetzung von Lebensmitteln',MRI:'Max Rubner-Institut',BfR:'Bundesinstitut für Risikobewertung',
 DGE:'Deutsche Gesellschaft für Ernährung',ÖGE:'Österreichische Gesellschaft für Ernährung',EFSA:'Europäische Behörde für Lebensmittelsicherheit',
 IOM:'Institute of Medicine · frühere Bezeichnung der US-amerikanischen National Academy of Medicine',NAM:'National Academy of Medicine · Medizinakademie der Vereinigten Staaten',NASEM:'National Academies of Sciences, Engineering, and Medicine · US-Wissenschaftsakademien',
 DDG:'Deutsche Diabetes Gesellschaft',ADA:'American Diabetes Association · amerikanische Diabetesgesellschaft',EASD:'European Association for the Study of Diabetes · europäische Diabetesgesellschaft',DNSG:'Diabetes and Nutrition Study Group · Arbeitsgruppe für Ernährung und Diabetes',
 ESPEN:'European Society for Clinical Nutrition and Metabolism · Fachgesellschaft für klinische Ernährung und Stoffwechsel',
 EASO:'European Association for the Study of Obesity · europäische Adipositasgesellschaft',KDIGO:'Kidney Disease: Improving Global Outcomes · internationale Leitlinien zu Nierenkrankheiten',
 WHO:'Weltgesundheitsorganisation',FAO:'Ernährungs- und Landwirtschaftsorganisation der Vereinten Nationen',UNU:'Universität der Vereinten Nationen',
 NIH:'National Institutes of Health · US-Gesundheitsinstitute',ODS:'Office of Dietary Supplements · US-Fachstelle für Nahrungsergänzungsmittel',
 ANSES:'Französische Behörde für Lebensmittel-, Umwelt- und Arbeitssicherheit',NNR:'Nordic Nutrition Recommendations · nordische Ernährungsempfehlungen',
 RDA:'Recommended Dietary Allowance · empfohlene Tageszufuhr',AI:'Adequate Intake · Schätzwert für eine angemessene Zufuhr',PRI:'Population Reference Intake · Referenzzufuhr für die Bevölkerung',
 RI:'Recommended Intake · empfohlene Zufuhr in den nordischen Empfehlungen. Bei einer Spanne bedeutet RI Reference Intake, also Referenzbereich.',
 EAR:'Estimated Average Requirement · geschätzter mittlerer Bedarf',RDI:'Recommended Dietary Intake · empfohlene Zufuhr',DRI:'Dietary Reference Intakes · Referenzwerte der USA und Kanadas',DRV:'Dietary Reference Values · Referenzwerte für die Zufuhr',NRV:'Nutrient Reference Value · Referenzwert für Nährstoffe',
 RNP:'Référence nutritionnelle pour la population · Referenzzufuhr für die Bevölkerung',ANC:'Apport nutritionnel conseillé · empfohlene Zufuhr',AS:'Apport satisfaisant · angemessene Zufuhr',IR:'Intervalle de référence · Referenzbereich',LSS:'Limite supérieure de sécurité · obere Sicherheitsgrenze',
 AMDR:'Acceptable Macronutrient Distribution Range · Bereich für die Verteilung der Energie auf Makronährstoffe',CDRR:'Chronic Disease Risk Reduction Intake · Zufuhrwert, oberhalb dessen eine Reduktion das Risiko chronischer Erkrankungen senken kann',
 ADI:'Acceptable Daily Intake · gesundheitlich akzeptable tägliche Aufnahme',PAL:'Physical Activity Level · Verhältnis von Gesamtenergieverbrauch zu Ruheenergieverbrauch',BMI:'Body-Mass-Index · Gewicht in Kilogramm geteilt durch das Quadrat der Körpergröße in Metern',
 DASH:'Dietary Approaches to Stop Hypertension · Ernährung zur Blutdrucksenkung',GI:'Glykämischer Index',KE:'Kohlenhydrateinheit',DIAAS:'Digestible Indispensable Amino Acid Score · Proteinqualität anhand der verdaulichen unentbehrlichen Aminosäuren',
 EPA:'Eicosapentaensäure',DHA:'Docosahexaensäure',DPA:'Docosapentaensäure',ALA:'Alpha-Linolensäure',LA:'Linolsäure',
 'GLP-1':'Glucagon-like Peptide 1 · Darmhormon',GIP:'Glukoseabhängiges insulinfreisetzendes Polypeptid · Darmhormon',ACE:'Angiotensin-Converting Enzyme · Enzym der Blutdruckregulation',ASS:'Acetylsalicylsäure',
 TSH:'Thyreoidea-stimulierendes Hormon · steuert die Schilddrüse',MMA:'Methylmalonsäure',sTfR:'Löslicher Transferrinrezeptor','Holo-TC':'Holo-Transcobalamin · aktive Transportform von Vitamin B12',TC:'Transcobalamin',MTHF:'Methyltetrahydrofolat · Folatform',
 CKD:'Chronic Kidney Disease · chronische Nierenkrankheit',GFR:'Glomeruläre Filtrationsrate · Maß für die Filterleistung der Niere',MBD:'Mineral and Bone Disorder · Störung des Mineral- und Knochenstoffwechsels','G3':'Stadium 3 einer chronischen Nierenkrankheit','G4':'Stadium 4 einer chronischen Nierenkrankheit','G5':'Stadium 5 einer chronischen Nierenkrankheit',
 OP:'Operation',UV:'Ultraviolette Strahlung',RRR:'Räumliche Anordnung an drei Stellen des natürlichen α-Tocopherols, jeweils R (rectus)',
 GRADE:'Grading of Recommendations Assessment, Development and Evaluation · Verfahren zur Bewertung von Evidenz und Empfehlungen',RCT:'Randomized Controlled Trial · randomisierte kontrollierte Studie',HR:'Hazard Ratio · Verhältnis der Ereignisraten über die Zeit',KI:'Konfidenzintervall · Unsicherheitsbereich einer Schätzung',
 COPLANT:'Cohort Study on Plant-based Diets · Studie zu pflanzenbasierter Ernährung',NVS:'Nationale Verzehrsstudie',RBVD:'Risks and Benefits of a Vegan Diet · Studie zu veganer Ernährung',
 ATA:'American Thyroid Association · amerikanische Schilddrüsengesellschaft',DVO:'Dachverband Osteologie',ESE:'European Society of Endocrinology · europäische Gesellschaft für Endokrinologie',DGKJ:'Deutsche Gesellschaft für Kinder- und Jugendmedizin',DGKED:'Deutsche Gesellschaft für Kinderendokrinologie und -diabetologie',DAG:'Deutsche Adipositas-Gesellschaft',
 ERAS:'Enhanced Recovery After Surgery · verbesserte Erholung nach Operationen',SCF:'Scientific Committee on Food · früherer wissenschaftlicher Lebensmittelausschuss der EU',IQWiG:'Institut für Qualität und Wirtschaftlichkeit im Gesundheitswesen',
 NICE:'National Institute for Health and Care Excellence · britisches Institut für Gesundheitsversorgung',EMA:'Europäische Arzneimittel-Agentur',FDA:'US-Behörde für Lebensmittel und Arzneimittel',MHRA:'Britische Arzneimittelbehörde',TGA:'Australische Behörde für Arzneimittel und Medizinprodukte',USPSTF:'U.S. Preventive Services Task Force · US-Fachgremium für Prävention',
 SWEET:'Sweeteners and Sweetness Enhancers · Forschungsprojekt zu Zuckerersatz',SODAS:'Study of Drinks With Artificial Sweeteners · Vergleich von Wasser und Getränken mit Süßstoff',DRINK:'Double-blind, Randomized INtervention study in Kids · Getränkestudie bei Schulkindern',
 IARC:'Internationale Agentur für Krebsforschung',JECFA:'Gemeinsamer Sachverständigenausschuss für Lebensmittelzusatzstoffe der Welternährungsorganisation und der Weltgesundheitsorganisation',
 ATBC:'Alpha-Tocopherol, Beta-Carotene Cancer Prevention Study',SELECT:'Selenium and Vitamin E Cancer Prevention Trial',VITAL:'Vitamin D and Omega-3 Trial',WHI:'Women’s Health Initiative','B-PROOF':'B Vitamins for the Prevention of Osteoporotic Fractures',
 BMJ:'British Medical Journal',JAMA:'Journal of the American Medical Association',AJCN:'American Journal of Clinical Nutrition',NEJM:'New England Journal of Medicine',AJKD:'American Journal of Kidney Diseases',BJSM:'British Journal of Sports Medicine',
 EU:'Europäische Union',USA:'Vereinigte Staaten von Amerika',US:'US-amerikanisch · Vereinigte Staaten von Amerika',TRS:'Technical Report Series · technische Berichtsreihe',
 'CC BY':'Creative Commons Attribution · Lizenz mit Namensnennung',DOI:'Digital Object Identifier · dauerhafte Kennung einer Publikation',FAQ:'Frequently Asked Questions · häufige Fragen',PDF:'Portable Document Format · Dokumentdatei',IP:'Internet Protocol · Netzwerkprotokoll',ID:'Identifikationsnummer',
 CSV:'Comma-Separated Values · Tabellendatei mit Trennzeichen',JSON:'JavaScript Object Notation · strukturiertes Dateiformat für das Protokoll',TR:'Trace · Spur ohne genaue Mengenangabe',LOD:'Limit of Detection · Nachweisgrenze',LOQ:'Limit of Quantification · Bestimmungsgrenze'
}
for(const [a,b] of Object.entries({'K₁':'K1','K₂':'K2','D₂':'Ergocalciferol','D₃':'Cholecalciferol',json:'JSON',csv:'CSV'}))words[a]=words[b]||b
for(const header of BLS.headers){
 const field=header.split(' ')[0]
 if(field.length>1&&!words[field])words[field]='Lebensmittelfeld · '+header.slice(field.length+1).split(' [')[0]
}
const glossaryPattern=new RegExp('(^|[^\\p{L}\\d])('+Object.keys(words).sort((a,b)=>b.length-a.length).map(s=>s.replace(/[.*+?^\$\{\}()|[\]\\]/g,'\\$&')).join('|')+')(?![\\p{L}\\d])','gu')
const termsIn=text=>[...new Set([...text.matchAll(glossaryPattern)].map(m=>m[2]))].sort((a,b)=>a.localeCompare(b,'de'))
const relatedTerms={RAE:'vitamin-a',RE:'vitamin-a',K1:'vitamin-k',K2:'vitamin-k',IOM:'iom',BLS:'materia',BMI:'erfassen',DIAAS:'qualitaet',FÄ:'beispiel-folat',NE:'vitamin-b3',DGE:'quellen',EFSA:'quellen',DDG:'ddg'}
function wordList(keys){
 return `<dl>${keys.map(k=>`<div><dt>${safe(k)}</dt><dd>${safe(words[k])}${Object.hasOwn(relatedTerms,k)?' '+jump(relatedTerms[k],'Mehr →'):''}</dd></div>`).join('')}</dl>`
}
function localTerms(root){
 const scan=document.createTreeWalker(root,NodeFilter.SHOW_TEXT)
 const text=[]
 while(scan.nextNode())if(!scan.currentNode.parentElement.closest("[hidden]"))text.push(scan.currentNode.nodeValue)
 return termsIn(text.join(' '))
}
function glossarySetup(){
 // Am Ende der Seite und im jeweiligen Dialog. Die Sprungtaste bleibt auch per Tastatur erreichbar.
 const content=$('page'),dialog=$('dialogContent')
 const index=document.createElement('section')
 index.className='wrap atlasTerms';index.id='atlasTerms';index.setAttribute('aria-label','Abkürzungen und Einheiten');index.tabIndex=-1
 content.after(index)
 const modal=document.createElement('section')
 modal.className='atlasTerms'
 dialog.after(modal)
 let pending=false
 function update(){
  pending=false
  for(const [root,box] of [[content,index],[dialog,modal]]){
   const keys=root===dialog&&root.querySelector('.termIndex')?[]:localTerms(root)
   const marker=keys.join(' ')
   if(marker!==box.dataset.keys){
    box.dataset.keys=marker;box.hidden=!keys.length
    box.innerHTML=keys.length?'<h2>Abkürzungen und Einheiten</h2>'+wordList(keys):''
   }
   if(root===content){
    const guide=$('viewGuide')
    if(guide&&!guide.querySelector('.termJump')&&keys.length){
     const b=document.createElement('button')
     b.className='termJump';b.textContent='Abkürzungen';b.type='button'
     b.onclick=()=>showDialog('<div class="atlasTerms termIndex"><h2>Abkürzungen auf dieser Seite</h2>'+wordList(localTerms(content))+'</div>')
     guide.append(b)
    }
   }
  }
 }
 const observer=new MutationObserver(()=>{
  if(!pending){pending=true;requestAnimationFrame(update)}
 })
 for(const r of [content,dialog])observer.observe(r,{childList:true,characterData:true,subtree:true,attributes:true,attributeFilter:["hidden"]})
 update()
}

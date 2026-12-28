// Vergleich für gesunde, normalgewichtige 40-Jährige. Felddefinitionen in README.md.
// Keine automatische Profilzuordnung. Nur die geprüften Auswahlregeln in vergleich.js dürfen Werte übertragen.
const materiaIndex={
 version:'2026-12-28.1',review:'offen',age:40,
 model:{period:'day',healthy:true,normalWeight:true,pregnancy:false,lactation:false,smoker:false,trainingGoal:false,menstrualLoss:'usual'},
 systems:{"D":"DGE/ÖGE","E":"EFSA","R":"NNR 2023","N":"DRI USA/Kanada","F":"ANSES","U":"Australien/Neuseeland"},
 urls:{
  D_proteinPct:"https://www.dge.de/gesunde-ernaehrung/faq/ausgewaehlte-fragen-und-antworten-zu-protein-und-unentbehrlichen-aminosaeuren/",
  E_proteinPct:"https://www.efsa.europa.eu/sites/default/files/2017_09_DRVs_summary_report.pdf#page=24",
  U_satTogether:"https://www.eatforhealth.gov.au/nutrient-reference-values/chronic-disease/macronutrient-balance",
  D_chapters:"https://www.dge.de/fileadmin/dok/wissenschaft/referenzwerte/DGE_Referenzwerte_Erlaeuterungen_zur_3._Auflage_2025.pdf#page=2",
  R_sodium:"https://pub.norden.org/nord2023-003/sodium.html",
  F_manganese:"https://www.anses.fr/system/files/NUT2012SA0103Ra-2.pdf#page=47",
  R_chromium:"https://pub.norden.org/nord2023-003/chromium.html",
  F_water:"https://www.anses.fr/sites/default/files/NUT2012SA0103Ra-1.pdf#page=150",
  D_protein:"https://www.dge.de/wissenschaft/referenzwerte/protein/",
  R_protein:"https://pub.norden.org/nord2023-003/recommendations.html",
  N_protein:"https://www.canada.ca/en/health-canada/services/food-nutrition/healthy-eating/dietary-reference-intakes/tables/reference-values-macronutrients.html",
  F_protein:"https://www.anses.fr/system/files/NUT2012SA0103Ra-2.pdf#page=96",
  U_protein:"https://www.eatforhealth.gov.au/nutrient-reference-values/nutrients/protein",
  F_proteinPct:"https://www.anses.fr/system/files/NUT2012SA0103Ra-1.pdf#page=27",
  U_proteinPct:"https://www.eatforhealth.gov.au/nutrient-reference-values/chronic-disease/summary",
  D_carb:"https://www.dge.de/wissenschaft/referenzwerte/kohlenhydrate/",
  E_carb:"https://www.efsa.europa.eu/sites/default/files/2017_09_DRVs_summary_report.pdf#page=23",
  D_fiber:"https://www.dge.de/gesunde-ernaehrung/faq/ausgewaehlte-fragen-und-antworten-zu-ballaststoffen/",
  U_fiber:"https://www.eatforhealth.gov.au/nutrient-reference-values/nutrients/dietary-fibre",
  D_fat:"https://www.dge.de/wissenschaft/referenzwerte/fett-essenzielle-fettsaeuren/",
  F_fat:"https://www.anses.fr/fr/article/lipides",
  D_sat:"https://www.dge.de/wissenschaft/referenzwerte-tool/filter/684/635",
  U_la:"https://www.eatforhealth.gov.au/nutrient-reference-values/nutrients/fats-total-fat-fatty-acids",
  D_water:"https://www.dge.de/wissenschaft/referenzwerte/wasser/",
  R_water:"https://pub.norden.org/nord2023-003/fluid-and-water-balance.html",
  U_water:"https://www.eatforhealth.gov.au/nutrient-reference-values/nutrients/water",
  D_vita:"https://www.dge.de/wissenschaft/referenzwerte/vitamin-a/",
  E_vita:"https://www.efsa.europa.eu/sites/default/files/2017_09_DRVs_summary_report.pdf#page=72",
  N_vita:"https://www.canada.ca/en/health-canada/services/food-nutrition/healthy-eating/dietary-reference-intakes/tables/reference-values-vitamins.html",
  F_vita:"https://www.anses.fr/fr/content/les-references-nutritionnelles-en-vitamines-et-mineraux",
  U_vita:"https://www.eatforhealth.gov.au/nutrient-reference-values/nutrients/vitamin-a",
  D_vitd:"https://www.dge.de/wissenschaft/referenzwerte/vitamin-d/",
  R_vitd:"https://pub.norden.org/nord2023-003/vitamin-d-",
  U_vitd:"https://www.eatforhealth.gov.au/nutrient-reference-values/nutrients/vitamin-d",
  D_vite:"https://www.dge.de/wissenschaft/referenzwerte/vitamin-e/",
  U_vite:"https://www.eatforhealth.gov.au/nutrient-reference-values/nutrients/vitamin-e",
  D_vitk:"https://www.dge.de/wissenschaft/referenzwerte/vitamin-k/",
  U_vitk:"https://www.eatforhealth.gov.au/nutrient-reference-values/nutrients/vitamin-k",
  D_b1:"https://www.dge.de/wissenschaft/referenzwerte/thiamin/",
  U_b1:"https://www.eatforhealth.gov.au/nutrient-reference-values/nutrients/thiamin",
  D_b2:"https://www.dge.de/wissenschaft/referenzwerte/riboflavin/",
  U_b2:"https://www.eatforhealth.gov.au/nutrient-reference-values/nutrients/riboflavin",
  D_b3:"https://www.dge.de/wissenschaft/referenzwerte/niacin/",
  U_b3:"https://www.eatforhealth.gov.au/nutrient-reference-values/nutrients/niacin",
  D_b5:"https://www.dge.de/wissenschaft/referenzwerte/pantothensaeure/",
  U_b5:"https://www.eatforhealth.gov.au/nutrient-reference-values/nutrients/pantothenic-acid",
  D_b6:"https://www.dge.de/wissenschaft/referenzwerte/vitamin-b6/",
  U_b6:"https://www.eatforhealth.gov.au/nutrient-reference-values/nutrients/vitamin-b6",
  D_biotin:"https://www.dge.de/wissenschaft/referenzwerte/biotin/",
  U_biotin:"https://www.eatforhealth.gov.au/nutrient-reference-values/nutrients/biotin",
  D_folate:"https://www.dge.de/wissenschaft/referenzwerte/folat/",
  U_folate:"https://www.eatforhealth.gov.au/nutrient-reference-values/nutrients/folate",
  D_b12:"https://www.dge.de/wissenschaft/referenzwerte/vitamin-b12/",
  U_b12:"https://www.eatforhealth.gov.au/nutrient-reference-values/nutrients/vitamin-b12",
  D_vitc:"https://www.dge.de/wissenschaft/referenzwerte/vitamin-c/",
  U_vitc:"https://www.eatforhealth.gov.au/nutrient-reference-values/nutrients/vitamin-c",
  U_choline:"https://www.eatforhealth.gov.au/nutrient-reference-values/nutrients/choline",
  D_salt:"https://www.dge.de/gesunde-ernaehrung/faq/speisesalz",
  E_salt:"https://doi.org/10.2903/j.efsa.2019.5778",
  N_salt:"https://www.canada.ca/en/health-canada/services/food-nutrition/healthy-eating/dietary-reference-intakes/tables/reference-values-elements.html",
  U_salt:"https://www.eatforhealth.gov.au/nutrient-reference-values/nutrients/sodium",
  D_sodium:"https://www.dge.de/wissenschaft/referenzwerte/natrium/",
  D_chloride:"https://www.dge.de/wissenschaft/referenzwerte/chlorid/",
  E_chloride:"https://doi.org/10.2903/j.efsa.2019.5779",
  D_potassium:"https://www.dge.de/wissenschaft/referenzwerte/kalium/",
  E_potassium:"https://www.efsa.europa.eu/sites/default/files/2017_09_DRVs_summary_report.pdf#page=45",
  U_potassium:"https://www.eatforhealth.gov.au/nutrient-reference-values/nutrients/potassium",
  D_calcium:"https://www.dge.de/wissenschaft/referenzwerte/calcium/",
  U_calcium:"https://www.eatforhealth.gov.au/nutrient-reference-values/nutrients/calcium",
  D_magnesium:"https://www.dge.de/wissenschaft/referenzwerte/magnesium/",
  U_magnesium:"https://www.eatforhealth.gov.au/nutrient-reference-values/nutrients/magnesium",
  D_phosphorus:"https://www.dge.de/wissenschaft/referenzwerte/phosphor/",
  U_phosphorus:"https://www.eatforhealth.gov.au/nutrient-reference-values/nutrients/phosphorus",
  D_iron:"https://www.dge.de/wissenschaft/referenzwerte/eisen/",
  U_iron:"https://www.eatforhealth.gov.au/nutrient-reference-values/nutrients/iron",
  D_iodine:"https://www.dge.de/wissenschaft/referenzwerte/jod/",
  U_iodine:"https://www.eatforhealth.gov.au/nutrient-reference-values/nutrients/iodine",
  D_zinc:"https://www.dge.de/wissenschaft/referenzwerte/zink/",
  U_zinc:"https://www.eatforhealth.gov.au/nutrient-reference-values/nutrients/zinc",
  D_selenium:"https://www.dge.de/wissenschaft/referenzwerte/selen/",
  U_selenium:"https://www.eatforhealth.gov.au/nutrient-reference-values/nutrients/selenium",
  D_copper:"https://www.dge.de/wissenschaft/referenzwerte/kupfer-mangan-chrom-molybdaen/",
  U_copper:"https://www.eatforhealth.gov.au/nutrient-reference-values/nutrients/copper",
  U_manganese:"https://www.eatforhealth.gov.au/nutrient-reference-values/nutrients/manganese",
  U_molybdenum:"https://www.eatforhealth.gov.au/nutrient-reference-values/nutrients/molybdenum",
  E_chromium:"https://efsa.onlinelibrary.wiley.com/doi/10.2903/j.efsa.2014.3845",
  U_chromium:"https://www.eatforhealth.gov.au/nutrient-reference-values/nutrients/chromium",
  E_ironPRI:"https://doi.org/10.2903/j.efsa.2015.4254",
  E_b12AI:"https://doi.org/10.2903/j.efsa.2015.4150",
  E_vitdAI:"https://doi.org/10.2903/j.efsa.2016.4547",
  E_proteinPRI:"https://doi.org/10.2903/j.efsa.2012.2557"
 },
 rows:{
  protein:{"label":"Protein je kg Körpergewicht","section":0,"unit":"g/kg","bls":["PROT625"],refs:{
   D:{"src":"D_protein","at":"25 bis unter 51 Jahre","type":"Empfohlene Zufuhr","value":0.8},
   E:{"src":"E_proteinPRI","at":"Abstract, Erwachsene","type":"PRI","value":0.83},
   R:{"src":"R_protein","at":"Tabelle 11 · 25 bis 50 Jahre","type":"RI","value":0.83},
   N:{"src":"N_protein","at":"31 bis 50 Jahre","type":"RDA","value":0.8},
   F:{"src":"F_protein","at":"Erwachsene, S. 96","type":"ANC","value":0.83},
   U:{"src":"U_protein","at":"31 bis 50 Jahre","type":"RDI","female":0.75,"male":0.84}
  }},
  proteinPct:{"label":"Proteinanteil","section":0,"unit":"E%","bls":["PROT625"],refs:{
   D:{"src":"D_proteinPct","at":"Frage 8 · Anteil an der Energie","type":"Hinweis","text":"Gramm je kg Körpergewicht, kein festes Prozentziel"},
   E:{"src":"E_proteinPct","at":"Tabelle 3 · ab 18 Jahren","type":"Hinweis","text":"Tabelle gibt Gramm je kg Körpergewicht an"},
   R:{"src":"R_protein","at":"Makronährstoffe, Erwachsene","type":"Bereich","range":[10,20]},
   N:{"src":"N_protein","at":"AMDR ab 19 Jahren","type":"AMDR","range":[10,35]},
   F:{"src":"F_proteinPct","at":"Tabelle 4, Erwachsene","type":"IR","range":[10,20],"form":"Anteil an der Energie ohne Alkohol","energyBasis":"withoutAlcohol"},
   U:{"src":"U_proteinPct","at":"AMDR, Erwachsene","type":"AMDR","range":[15,25]}
  }},
  carb:{"label":"Kohlenhydrate","section":0,"unit":"E%","bls":["CHO"],refs:{
   D:{"src":"D_carb","at":"Richtwert für vollwertige Mischkost","type":"Richtwert","op":">","value":50},
   E:{"src":"E_carb","at":"Tabelle 2 · Erwachsene","type":"RI-Bereich","range":[45,60]},
   R:{"src":"R_protein","at":"Makronährstoffe, Erwachsene","type":"Bereich","range":[45,60],"form":"einschließlich der Energie aus Ballaststoffen","energyBasis":"includingFibre"},
   N:{"src":"N_protein","at":"AMDR ab 19 Jahren","type":"AMDR","range":[45,65]},
   F:{"src":"F_proteinPct","at":"Tabelle 4, Erwachsene","type":"IR","range":[40,55],"form":"Anteil an der Energie ohne Alkohol","energyBasis":"withoutAlcohol"},
   U:{"src":"U_proteinPct","at":"AMDR, Erwachsene","type":"AMDR","range":[45,65]}
  }},
  fiber:{"label":"Ballaststoffe","section":0,"unit":"g","bls":["FIBT"],refs:{
   D:{"src":"D_fiber","at":"FAQ Ballaststoffe, Frage 5","type":"Richtwert","op":"≥","value":30},
   E:{"src":"E_carb","at":"Tabelle 2 · Erwachsene","type":"AI","value":25},
   R:{"src":"R_protein","at":"Makronährstoffe, Erwachsene","type":"Orientierung","op":"≥","female":25,"male":35},
   N:{"src":"N_protein","at":"31 bis 50 Jahre","type":"AI","female":25,"male":38},
   F:{"src":"F_proteinPct","at":"Tabelle 4, Erwachsene","type":"AS","value":30},
   U:{"src":"U_fiber","at":"31 bis 50 Jahre","type":"AI","female":25,"male":30}
  }},
  fat:{"label":"Fett insgesamt","section":0,"unit":"E%","bls":["FAT"],refs:{
   D:{"src":"D_fat","at":"25 bis unter 51 Jahre","type":"Richtwert","value":30},
   E:{"src":"E_carb","at":"Tabelle 2 · Erwachsene","type":"RI-Bereich","range":[20,35]},
   R:{"src":"R_protein","at":"Makronährstoffe, Erwachsene","type":"Bereich","range":[25,40]},
   N:{"src":"N_protein","at":"AMDR ab 19 Jahren","type":"AMDR","range":[20,35]},
   F:{"src":"F_fat","at":"Lipide, Erwachsene","type":"IR","range":[35,40],"form":"Anteil an der Energie ohne Alkohol","energyBasis":"withoutAlcohol"},
   U:{"src":"U_proteinPct","at":"AMDR, Erwachsene","type":"AMDR","range":[20,35]}
  }},
  sat:{"label":"Gesättigte Fettsäuren","section":0,"unit":"E%","bls":["FASAT"],refs:{
   D:{"src":"D_sat","at":"Fett und essenzielle Fettsäuren, Erwachsene","type":"Begrenzung","op":"≤","value":10},
   E:{"src":"E_carb","at":"Tabelle 2 · Erwachsene","text":"So wenig wie möglich","type":"Hinweis"},
   R:{"src":"R_protein","at":"Makronährstoffe, Erwachsene","type":"Begrenzung","op":"<","value":10},
   N:{"src":"N_protein","at":"31 bis 50 Jahre","text":"So wenig wie möglich","type":"Hinweis"},
   F:{"src":"F_fat","at":"Lipide, Erwachsene","type":"Begrenzung","op":"≤","value":12,"form":"Anteil an der Energie ohne Alkohol","energyBasis":"withoutAlcohol"},
   U:{"src":"U_satTogether","at":"Begründung zum Fettanteil","type":"Hinweis","text":"Gemeinsame Grenze für gesättigte und Transfettsäuren"}
  }},
  la:{"label":"Linolsäure (LA)","section":0,"unit":"E%","bls":["F18:2CN6"],"additional":{"R":["F18:3CN3"]},refs:{
   D:{"src":"D_sat","at":"Fett und essenzielle Fettsäuren, Erwachsene","type":"Empfohlene Zufuhr","value":2.5,"unit":"E%"},
   E:{"src":"E_carb","at":"Tabelle 2 · Erwachsene","type":"AI","value":4,"unit":"E%"},
   R:{"src":"R_protein","at":"Makronährstoffe, Erwachsene","type":"Orientierung","form":"LA und ALA zusammen","op":"≥","value":3},
   N:{"src":"N_protein","at":"31 bis 50 Jahre","type":"AI","unit":"g","female":12,"male":17},
   F:{"src":"F_fat","at":"Lipide, Erwachsene","type":"Orientierung","value":4,"unit":"E%","form":"Anteil an der Energie ohne Alkohol","energyBasis":"withoutAlcohol"},
   U:{"src":"U_la","at":"ab 19 Jahren","type":"AI","unit":"g","female":8,"male":13}
  }},
  ala:{"label":"α-Linolensäure (ALA)","section":0,"unit":"E%","bls":["F18:3CN3"],refs:{
   D:{"src":"D_sat","at":"Fett und essenzielle Fettsäuren, Erwachsene","type":"Schätzwert","value":0.5,"unit":"E%"},
   E:{"src":"E_carb","at":"Tabelle 2 · Erwachsene","type":"AI","value":0.5,"unit":"E%"},
   R:{"src":"R_protein","at":"Makronährstoffe, Erwachsene","type":"Orientierung","op":"≥","value":0.5},
   N:{"src":"N_protein","at":"31 bis 50 Jahre","type":"AI","unit":"g","female":1.1,"male":1.6},
   F:{"src":"F_fat","at":"Lipide, Erwachsene","type":"Orientierung","value":1,"unit":"E%","form":"Anteil an der Energie ohne Alkohol","energyBasis":"withoutAlcohol"},
   U:{"src":"U_la","at":"ab 19 Jahren","type":"AI","unit":"g","female":0.8,"male":1.3}
  }},
  epa:{"label":"EPA und DHA","section":0,"unit":"mg","bls":["F20:5CN3","F22:6CN3"],"additional":{"U":["F22:5CN3"]},refs:{
   D:{"src":"D_sat","at":"Fett und essenzielle Fettsäuren, Erwachsene","type":"Richtwert","value":250},
   E:{"src":"E_carb","at":"Tabelle 2 · Erwachsene","type":"AI","value":250},
   R:{"src":"R_protein","at":"Fisch und Meeresfrüchte","text":"Empfehlung zu Fisch","type":"Hinweis"},
   N:{"src":"N_protein","at":"Tabelle 2 · Fußnote zu Omega-3","type":"Hinweis","text":"Teil der Omega-3-Spanne, kein separates Tagesziel für EPA und DHA"},
   F:{"src":"F_fat","at":"Lipide, Erwachsene","type":"Orientierung","form":"EPA und DHA je zur Hälfte","value":500},
   U:{"src":"U_la","at":"ab 19 Jahren","type":"AI","form":"einschließlich DPA","female":90,"male":160}
  }},
  water:{"label":"Wasser aus Speisen und Getränken","section":0,"unit":"l","bls":["WATER"],refs:{
   D:{"src":"D_water","at":"25 bis unter 51 Jahre","type":"aus Richtwerten berechnet","value":2.27,"form":"Nahrung und Getränke addiert"},
   E:{"src":"E_carb","at":"Tabelle 2 · Erwachsene","type":"AI","female":2,"male":2.5},
   R:{"src":"R_water","at":"Flüssigkeitsbilanz, Erwachsene","type":"AI","female":2,"male":2.5},
   N:{"src":"N_protein","at":"31 bis 50 Jahre","type":"AI","female":2.7,"male":3.7},
   F:{"src":"F_water","at":"Abschnitt 2.2.7 · S. 64","type":"Hinweis","text":"Der Bericht nennt die EFSA-Werte für Wasser aus Speisen und Getränken"},
   U:{"src":"U_water","at":"31 bis 50 Jahre","type":"AI","female":2.8,"male":3.4}
  }},
  vita:{"label":"Vitamin A","section":1,"unit":"µg","bls":["VITAA","VITA"],"forms":{"µg RAE":"VITAA","µg RE":"VITA"},refs:{
   D:{"src":"D_vita","at":"25 bis unter 51 Jahre","type":"Empfohlene Zufuhr","unit":"µg RAE","female":700,"male":850},
   E:{"src":"E_vita","at":"Tabellen 9 und 11 · Erwachsene","type":"PRI","unit":"µg RE","female":650,"male":750},
   R:{"src":"R_protein","at":"Tabelle 12 · 25 bis 50 Jahre","type":"RI","unit":"µg RE","female":700,"male":800},
   N:{"src":"N_vita","at":"31 bis 50 Jahre","type":"RDA","unit":"µg RAE","female":700,"male":900},
   F:{"src":"F_vita","at":"ab 18 Jahren","type":"RNP","unit":"µg RE","female":650,"male":750},
   U:{"src":"U_vita","at":"31 bis 50 Jahre","type":"RDI","unit":"µg RE","female":700,"male":900}
  }},
  vitd:{"label":"Vitamin D","section":1,"unit":"µg","bls":["VITD"],refs:{
   D:{"src":"D_vitd","at":"15 bis unter 65 Jahre","type":"Schätzwert","value":20,"form":"ohne Eigenbildung"},
   E:{"src":"E_vitdAI","at":"Abschnitt 6.1","type":"AI","value":15,"form":"minimale Eigenbildung"},
   R:{"src":"R_vitd","at":"Vitamin D, RI für Erwachsene","type":"RI","value":10,"form":"mit sommerlicher Eigenbildung"},
   N:{"src":"N_vita","at":"31 bis 50 Jahre","type":"RDA","value":15,"form":"minimale Sonnenexposition"},
   F:{"src":"F_vita","at":"ab 18 Jahren","type":"AS","value":15,"form":"Erwachsene"},
   U:{"src":"U_vitd","at":"31 bis 50 Jahre","type":"AI","value":5,"form":"19 bis 50 Jahre"}
  }},
  vite:{"label":"Vitamin E","section":1,"unit":"mg","bls":["VITE"],refs:{
   D:{"src":"D_vite","at":"25 bis unter 51 Jahre","type":"Schätzwert","value":8},
   E:{"src":"E_vita","at":"Tabellen 9 und 11 · Erwachsene","type":"AI","female":11,"male":13},
   R:{"src":"R_protein","at":"Tabelle 13 · 25 bis 50 Jahre","type":"AI","female":10,"male":11},
   N:{"src":"N_vita","at":"31 bis 50 Jahre","type":"RDA","value":15},
   F:{"src":"F_vita","at":"ab 18 Jahren","type":"AS","female":9,"male":10},
   U:{"src":"U_vite","at":"31 bis 50 Jahre","type":"AI","female":7,"male":10,"form":"α-Tocopherol-Äquivalente einschließlich weiterer Formen"}
  }},
  vitk:{"label":"Vitamin K","section":1,"unit":"µg","bls":["VITK"],refs:{
   D:{"src":"D_vitk","at":"25 bis unter 51 Jahre","type":"Schätzwert","female":60,"male":70},
   E:{"src":"E_vita","at":"Tabellen 9 und 11 · Erwachsene","type":"AI","value":70,"form":"Vitamin K1 (Phyllochinon)","components":["VITK1"]},
   R:{"src":"R_protein","at":"Tabelle 13 · 25 bis 50 Jahre","type":"AI","female":65,"male":75,"form":"Vitamin K1 (Phyllochinon)","components":["VITK1"]},
   N:{"src":"N_vita","at":"31 bis 50 Jahre","type":"AI","female":90,"male":120},
   F:{"src":"F_vita","at":"ab 18 Jahren","type":"AS","value":79,"form":"Vitamin K1 (Phyllochinon)","components":["VITK1"]},
   U:{"src":"U_vitk","at":"31 bis 50 Jahre","type":"AI","female":60,"male":70}
  }},
  b1:{"label":"Vitamin B1 · Thiamin","section":1,"unit":"mg","bls":["THIA"],refs:{
   D:{"src":"D_b1","at":"25 bis unter 51 Jahre","type":"Empfohlene Zufuhr","female":1,"male":1.2},
   E:{"src":"E_vita","at":"Tabellen 9 und 11 · Erwachsene","type":"PRI","unit":"mg/MJ","value":0.1},
   R:{"src":"R_protein","at":"Tabelle 12 · 25 bis 50 Jahre","type":"RI","unit":"mg/MJ","value":0.1},
   N:{"src":"N_vita","at":"31 bis 50 Jahre","type":"RDA","female":1.1,"male":1.2},
   F:{"src":"F_vita","at":"ab 18 Jahren","type":"RNP","unit":"mg/MJ","value":0.1},
   U:{"src":"U_b1","at":"31 bis 50 Jahre","type":"RDI","female":1.1,"male":1.2}
  }},
  b2:{"label":"Vitamin B2 · Riboflavin","section":1,"unit":"mg","bls":["RIBF"],refs:{
   D:{"src":"D_b2","at":"25 bis unter 51 Jahre","type":"Empfohlene Zufuhr","female":1.1,"male":1.4},
   E:{"src":"E_vita","at":"Tabellen 9 und 11 · Erwachsene","type":"PRI","value":1.6},
   R:{"src":"R_protein","at":"Tabelle 12 · 25 bis 50 Jahre","type":"RI","value":1.6},
   N:{"src":"N_vita","at":"31 bis 50 Jahre","type":"RDA","female":1.1,"male":1.3},
   F:{"src":"F_vita","at":"ab 18 Jahren","type":"RNP","value":1.6},
   U:{"src":"U_b2","at":"31 bis 50 Jahre","type":"RDI","female":1.1,"male":1.3}
  }},
  b3:{"label":"Vitamin B3 · Niacin","section":1,"unit":"mg NE","bls":["NIAEQ"],refs:{
   D:{"src":"D_b3","at":"25 bis unter 51 Jahre","type":"Empfohlene Zufuhr","female":12,"male":15},
   E:{"src":"E_vita","at":"Tabellen 9 und 11 · Erwachsene","type":"PRI","unit":"mg NE/MJ","value":1.6},
   R:{"src":"R_protein","at":"Tabelle 12 · 25 bis 50 Jahre","type":"RI","unit":"mg NE/MJ","value":1.6},
   N:{"src":"N_vita","at":"31 bis 50 Jahre","type":"RDA","female":14,"male":16},
   F:{"src":"F_vita","at":"ab 18 Jahren","type":"RNP","unit":"mg NE/MJ","value":1.6},
   U:{"src":"U_b3","at":"31 bis 50 Jahre","type":"RDI","female":14,"male":16}
  }},
  b5:{"label":"Vitamin B5 · Pantothensäure","section":1,"unit":"mg","bls":["PANTAC"],refs:{
   D:{"src":"D_b5","at":"25 bis unter 51 Jahre","type":"Schätzwert","value":5},
   E:{"src":"E_vita","at":"Tabellen 9 und 11 · Erwachsene","type":"AI","value":5},
   R:{"src":"R_protein","at":"Tabelle 13 · 25 bis 50 Jahre","type":"AI","value":5},
   N:{"src":"N_vita","at":"31 bis 50 Jahre","type":"AI","value":5},
   F:{"src":"F_vita","at":"ab 18 Jahren","type":"AS","female":5,"male":6},
   U:{"src":"U_b5","at":"31 bis 50 Jahre","type":"AI","female":4,"male":6}
  }},
  b6:{"label":"Vitamin B6","section":1,"unit":"mg","bls":["VITB6"],refs:{
   D:{"src":"D_b6","at":"25 bis unter 51 Jahre","type":"Empfohlene Zufuhr","female":1.4,"male":1.6},
   E:{"src":"E_vita","at":"Tabellen 9 und 11 · Erwachsene","type":"PRI","female":1.6,"male":1.7},
   R:{"src":"R_protein","at":"Tabelle 12 · 25 bis 50 Jahre","type":"RI","female":1.6,"male":1.8},
   N:{"src":"N_vita","at":"31 bis 50 Jahre","type":"RDA","value":1.3},
   F:{"src":"F_vita","at":"ab 18 Jahren","type":"RNP","female":1.6,"male":1.7},
   U:{"src":"U_b6","at":"30 bis unter 50 Jahre","type":"RDI","value":1.3}
  }},
  biotin:{"label":"Biotin","section":1,"unit":"µg","bls":["BIOT"],refs:{
   D:{"src":"D_biotin","at":"25 bis unter 51 Jahre","type":"Schätzwert","value":40},
   E:{"src":"E_vita","at":"Tabellen 9 und 11 · Erwachsene","type":"AI","value":40},
   R:{"src":"R_protein","at":"Tabelle 13 · 25 bis 50 Jahre","type":"AI","value":40},
   N:{"src":"N_vita","at":"31 bis 50 Jahre","type":"AI","value":30},
   F:{"src":"F_vita","at":"ab 18 Jahren","type":"AS","value":40},
   U:{"src":"U_biotin","at":"31 bis 50 Jahre","type":"AI","female":25,"male":30}
  }},
  folate:{"label":"Folat","section":1,"unit":"µg DFE","bls":["FOL"],refs:{
   D:{"src":"D_folate","at":"25 bis unter 51 Jahre","type":"Empfohlene Zufuhr","value":300},
   E:{"src":"E_vita","at":"Tabellen 9 und 11 · Erwachsene · Folatäquivalente","type":"PRI","value":330},
   R:{"src":"R_protein","at":"Tabelle 12 · 25 bis 50 Jahre · Folatäquivalente","type":"RI","value":330},
   N:{"src":"N_vita","at":"31 bis 50 Jahre","type":"RDA","value":400},
   F:{"src":"F_vita","at":"ab 18 Jahren · Folatäquivalente","type":"RNP","value":330},
   U:{"src":"U_folate","at":"31 bis 50 Jahre","type":"RDI","value":400}
  }},
  b12:{"label":"Vitamin B12","section":1,"unit":"µg","bls":["VITB12"],refs:{
   D:{"src":"D_b12","at":"25 bis unter 51 Jahre","type":"Schätzwert","value":4},
   E:{"src":"E_b12AI","at":"Abstract, Erwachsene","type":"AI","value":4},
   R:{"src":"R_protein","at":"Tabelle 13 · 25 bis 50 Jahre","type":"AI","value":4},
   N:{"src":"N_vita","at":"31 bis 50 Jahre","type":"RDA","value":2.4},
   F:{"src":"F_vita","at":"ab 18 Jahren","type":"AS","value":4},
   U:{"src":"U_b12","at":"31 bis 50 Jahre","type":"RDI","value":2.4}
  }},
  vitc:{"label":"Vitamin C","section":1,"unit":"mg","bls":["VITC"],refs:{
   D:{"src":"D_vitc","at":"25 bis unter 51 Jahre","type":"Empfohlene Zufuhr","female":95,"male":110},
   E:{"src":"E_vita","at":"Tabellen 9 und 11 · Erwachsene","type":"PRI","female":95,"male":110},
   R:{"src":"R_protein","at":"Tabelle 12 · 25 bis 50 Jahre","type":"RI","female":95,"male":110},
   N:{"src":"N_vita","at":"31 bis 50 Jahre","type":"RDA","female":75,"male":90},
   F:{"src":"F_vita","at":"ab 18 Jahren","type":"RNP","value":110},
   U:{"src":"U_vitc","at":"31 bis 50 Jahre","type":"RDI","value":45}
  }},
  choline:{"label":"Cholin","section":1,"unit":"mg","bls":[],refs:{
   D:{"src":"D_chapters","at":"3. Auflage 2025 · S. 2","type":"Hinweis","text":"Kein eigenes Kapitel in der Übersicht"},
   E:{"src":"E_vita","at":"Tabellen 9 und 11 · Erwachsene","type":"AI","value":400},
   R:{"src":"R_protein","at":"Tabelle 13 · 25 bis 50 Jahre","type":"AI","value":400},
   N:{"src":"N_vita","at":"31 bis 50 Jahre","type":"AI","female":425,"male":550},
   F:{"src":"F_vita","at":"ab 18 Jahren","type":"AS","value":400},
   U:{"src":"U_choline","at":"31 bis 50 Jahre","type":"AI","female":425,"male":550}
  }},
  salt:{"label":"Kochsalz","section":2,"unit":"g","bls":["NACL"],refs:{
   D:{"src":"D_salt","at":"FAQ Speisesalz, Frage 5","type":"Orientierungswert","op":"≤","value":6},
   E:{"src":"E_salt","at":"Abstract, Erwachsene","type":"Salzäquivalent","fromId":"sodiumPrevent"},
   R:{"src":"R_protein","at":"Tabelle 16, Natrium","type":"Salzäquivalent","fromId":"sodiumPrevent"},
   N:{"src":"N_salt","at":"31 bis 50 Jahre","type":"Salzäquivalent","fromId":"sodiumPrevent"},
   F:{"src":"F_vita","at":"ab 18 Jahren","type":"Salzäquivalent","fromId":"sodiumPrevent"},
   U:{"src":"U_salt","at":"ab 18 Jahren","type":"Salzäquivalent","fromId":"sodiumPrevent"}
  }},
  sodium:{"label":"Natrium · Zufuhr","section":2,"unit":"mg","bls":["NA"],refs:{
   D:{"src":"D_sodium","at":"25 bis unter 51 Jahre","type":"Schätzwert","value":1500},
   E:{"src":"E_salt","at":"Abstract, Erwachsene","type":"Sicher und angemessen","value":2000},
   R:{"src":"R_sodium","at":"Erwachsene · Schätzwert für die Zufuhr","type":"AI","value":1500},
   N:{"src":"N_salt","at":"31 bis 50 Jahre","type":"AI","value":1500},
   F:{"src":"F_vita","at":"ab 18 Jahren","type":"AS","value":1500},
   U:{"src":"U_salt","at":"30 bis unter 50 Jahre","type":"AI","value":920}
  }},
  sodiumPrevent:{"label":"Natrium · Prävention und Grenzen","section":2,"unit":"mg","bls":["NA"],refs:{
   D:{"src":"D_salt","at":"FAQ Speisesalz, Frage 5","type":"aus Salz berechnet","fromId":"salt"},
   E:{"sameAs":"sodium","type":"Sicher und angemessen","at":"Abstract, Erwachsene","src":"E_salt"},
   R:{"src":"R_protein","at":"Tabelle 16 · 25 bis 50 Jahre","type":"CDRR","value":2300},
   N:{"src":"N_salt","at":"31 bis 50 Jahre","type":"CDRR","value":2300},
   F:{"src":"F_vita","at":"ab 18 Jahren","type":"LSS","value":2300},
   U:{"src":"U_salt","at":"ab 18 Jahren","type":"CDRR","value":2000}
  }},
  chloride:{"label":"Chlorid","section":2,"unit":"mg","bls":["CLD"],refs:{
   D:{"src":"D_chloride","at":"25 bis unter 51 Jahre","type":"Schätzwert","value":2300},
   E:{"src":"E_chloride","at":"Abstract, Erwachsene","type":"Sicher und angemessen","value":3100},
   R:{"text":"Eigener Wert für Chlorid noch nicht belegt","type":"offen"},
   N:{"src":"N_salt","at":"31 bis 50 Jahre","type":"AI","value":2300},
   F:{"src":"F_vita","at":"ab 18 Jahren","type":"AS","value":2300},
   U:{"text":"Eigener Wert für Chlorid noch nicht belegt","type":"offen"}
  }},
  potassium:{"label":"Kalium","section":2,"unit":"mg","bls":["K"],refs:{
   D:{"src":"D_potassium","at":"25 bis unter 51 Jahre","type":"Schätzwert","value":4000},
   E:{"src":"E_potassium","at":"Tabellen 5 und 7 · Erwachsene","type":"AI","value":3500},
   R:{"src":"R_protein","at":"Tabelle 15 · 25 bis 50 Jahre","type":"AI","value":3500},
   N:{"src":"N_salt","at":"31 bis 50 Jahre","type":"AI","female":2600,"male":3400},
   F:{"src":"F_vita","at":"ab 18 Jahren","type":"AS","value":3500},
   U:{"src":"U_potassium","at":"31 bis 50 Jahre","type":"AI","female":2800,"male":3800}
  }},
  calcium:{"label":"Calcium","section":2,"unit":"mg","bls":["CA"],refs:{
   D:{"src":"D_calcium","at":"25 bis unter 51 Jahre","type":"Empfohlene Zufuhr","value":1000},
   E:{"src":"E_potassium","at":"Tabellen 5 und 7 · Erwachsene","type":"PRI","value":950},
   R:{"src":"R_protein","at":"Tabelle 14 · 25 bis 50 Jahre","type":"RI","value":950},
   N:{"src":"N_salt","at":"31 bis 50 Jahre","type":"RDA","value":1000},
   F:{"src":"F_vita","at":"ab 25 Jahren","type":"RNP","value":950},
   U:{"src":"U_calcium","at":"31 bis 50 Jahre","type":"RDI","value":1000}
  }},
  magnesium:{"label":"Magnesium","section":2,"unit":"mg","bls":["MG"],refs:{
   D:{"src":"D_magnesium","at":"25 bis unter 51 Jahre","type":"Schätzwert","female":300,"male":350},
   E:{"src":"E_potassium","at":"Tabellen 5 und 7 · Erwachsene","type":"AI","female":300,"male":350},
   R:{"src":"R_protein","at":"Tabelle 15 · 25 bis 50 Jahre","type":"AI","female":300,"male":350},
   N:{"src":"N_salt","at":"31 bis 50 Jahre","type":"RDA","female":320,"male":420},
   F:{"src":"F_vita","at":"ab 18 Jahren","type":"AS","female":300,"male":380},
   U:{"src":"U_magnesium","at":"31 bis 50 Jahre","type":"RDI","female":320,"male":420}
  }},
  phosphorus:{"label":"Phosphor","section":2,"unit":"mg","bls":["P"],refs:{
   D:{"src":"D_phosphorus","at":"25 bis unter 51 Jahre","type":"Schätzwert","value":550},
   E:{"src":"E_potassium","at":"Tabellen 5 und 7 · Erwachsene","type":"AI","value":550},
   R:{"src":"R_protein","at":"Tabelle 15 · 25 bis 50 Jahre","type":"AI","value":520},
   N:{"src":"N_salt","at":"31 bis 50 Jahre","type":"RDA","value":700},
   F:{"src":"F_vita","at":"ab 18 Jahren","type":"AS","value":550},
   U:{"src":"U_phosphorus","at":"31 bis 50 Jahre","type":"RDI","value":1000}
  }},
  iron:{"label":"Eisen","section":3,"unit":"mg","bls":["FE"],refs:{
   D:{"src":"D_iron","at":"25 bis unter 51 Jahre, Fußnote d","type":"Empfohlene Zufuhr","female":16,"male":11},
   E:{"src":"E_ironPRI","at":"Abstract · Männer und prämenopausale Frauen","type":"PRI","female":16,"male":11},
   R:{"src":"R_protein","at":"Tabelle 14 · 25 bis 50 Jahre","type":"RI","female":15,"male":9},
   N:{"src":"N_salt","at":"31 bis 50 Jahre","type":"RDA","female":18,"male":8,"form":"Altersgruppe 31 bis 50 Jahre"},
   F:{"src":"F_vita","at":"ab 18 Jahren","type":"RNP","form":"bei geringen bis üblichen Blutverlusten","female":11,"male":11},
   U:{"src":"U_iron","at":"31 bis 50 Jahre","type":"RDI","female":18,"male":8,"form":"Altersgruppe 31 bis 50 Jahre"}
  }},
  iodine:{"label":"Jod","section":3,"unit":"µg","bls":["ID"],refs:{
   D:{"src":"D_iodine","at":"25 bis unter 51 Jahre","type":"Empfohlene Zufuhr","value":150},
   E:{"src":"E_potassium","at":"Tabellen 5 und 7 · Erwachsene","type":"AI","value":150},
   R:{"src":"R_protein","at":"Tabelle 15 · 25 bis 50 Jahre","type":"AI","value":150},
   N:{"src":"N_salt","at":"31 bis 50 Jahre","type":"RDA","value":150},
   F:{"src":"F_vita","at":"ab 18 Jahren","type":"AS","value":150},
   U:{"src":"U_iodine","at":"30 bis unter 50 Jahre","type":"RDI","value":150}
  }},
  zinc:{"label":"Zink","section":3,"unit":"mg","bls":["ZN"],refs:{
   D:{"src":"D_zinc","at":"25 bis unter 51 Jahre","type":"Empfohlene Zufuhr","phytateMg":660,"female":8,"male":14},
   E:{"src":"E_potassium","at":"Tabellen 5 und 7 · 600 mg Phytat","type":"PRI","phytateMg":600,"female":9.3,"male":11.7},
   R:{"src":"R_protein","at":"Tabelle 14 · 25 bis 50 Jahre","type":"RI","phytateMg":600,"female":9.7,"male":12.7},
   N:{"src":"N_salt","at":"31 bis 50 Jahre","type":"RDA","female":8,"male":11},
   F:{"src":"F_vita","at":"ab 18 Jahren","type":"RNP","phytateMg":600,"female":9.3,"male":11.7},
   U:{"src":"U_zinc","at":"31 bis 50 Jahre","type":"RDI","female":8,"male":14}
  }},
  selenium:{"label":"Selen","section":3,"unit":"µg","bls":[],refs:{
   D:{"src":"D_selenium","at":"25 bis unter 51 Jahre","type":"Schätzwert","female":60,"male":70},
   E:{"src":"E_potassium","at":"Tabellen 5 und 7 · Erwachsene","type":"AI","value":70},
   R:{"src":"R_protein","at":"Tabelle 15 · 25 bis 50 Jahre","type":"AI","female":75,"male":90},
   N:{"src":"N_salt","at":"31 bis 50 Jahre","type":"RDA","value":55},
   F:{"src":"F_vita","at":"ab 18 Jahren","type":"AS","value":70},
   U:{"src":"U_selenium","at":"30 bis unter 50 Jahre","type":"RDI","female":60,"male":70}
  }},
  copper:{"label":"Kupfer","section":3,"unit":"mg","bls":["CU"],refs:{
   D:{"src":"D_copper","at":"Jugendliche und Erwachsene","type":"Schätzwert","range":[1,1.5]},
   E:{"src":"E_potassium","at":"Tabellen 5 und 7 · Erwachsene","type":"AI","female":1.3,"male":1.6},
   R:{"src":"R_protein","at":"Tabelle 14 · 25 bis 50 Jahre","type":"RI","value":0.9},
   N:{"src":"N_salt","at":"31 bis 50 Jahre","type":"RDA","value":0.9},
   F:{"src":"F_vita","at":"ab 18 Jahren","type":"AS","female":1.5,"male":1.9},
   U:{"src":"U_copper","at":"31 bis 50 Jahre","type":"AI","female":1.2,"male":1.7}
  }},
  manganese:{"label":"Mangan","section":3,"unit":"mg","bls":["MN"],refs:{
   D:{"src":"D_copper","at":"Jugendliche und Erwachsene","type":"Schätzwert","range":[2,5]},
   E:{"src":"E_potassium","at":"Tabellen 5 und 7 · Erwachsene","type":"AI","value":3},
   R:{"src":"R_protein","at":"Tabelle 15 · 25 bis 50 Jahre","type":"AI","value":3},
   N:{"src":"N_salt","at":"31 bis 50 Jahre","type":"AI","female":1.8,"male":2.3},
   F:{"src":"F_manganese","at":"S. 47 · Erwachsene über 18 Jahren","type":"AS","female":2.5,"male":2.8},
   U:{"src":"U_manganese","at":"31 bis 50 Jahre","type":"AI","female":5,"male":5.5}
  }},
  molybdenum:{"label":"Molybdän","section":3,"unit":"µg","bls":["MO"],refs:{
   D:{"src":"D_copper","at":"Jugendliche und Erwachsene","type":"Schätzwert","range":[50,100]},
   E:{"src":"E_potassium","at":"Tabellen 5 und 7 · Erwachsene","type":"AI","value":65},
   R:{"src":"R_protein","at":"Tabelle 15 · 25 bis 50 Jahre","type":"AI","value":65},
   N:{"src":"N_salt","at":"31 bis 50 Jahre","type":"RDA","value":45},
   F:{"src":"F_vita","at":"ab 18 Jahren","type":"AS","value":95},
   U:{"src":"U_molybdenum","at":"19 bis 50 Jahre","type":"RDI","value":45}
  }},
  chromium:{"label":"Chrom","section":3,"unit":"µg","bls":["CR"],refs:{
   D:{"src":"D_copper","at":"Jugendliche und Erwachsene","type":"Schätzwert","range":[30,100]},
   E:{"src":"E_chromium","at":"Abstract, Erwachsene","text":"Keine Referenz abgeleitet","type":"Hinweis"},
   R:{"src":"R_chromium","at":"Abschnitt zu Referenzwerten","type":"Hinweis","text":"Kein Referenzwert ableitbar"},
   N:{"src":"N_salt","at":"31 bis 50 Jahre","type":"AI","female":25,"male":35},
   F:{"src":"F_vita","at":"ab 18 Jahren","text":"Keine Referenz abgeleitet","type":"Hinweis"},
   U:{"src":"U_chromium","at":"31 bis 50 Jahre","type":"AI","female":25,"male":35}
  }},
 }
}

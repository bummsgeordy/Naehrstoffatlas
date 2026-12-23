// Das Bezugsgewicht ist eine Annahme des Atlas. Die Faktoren bleiben in Materia.
const modelSources={
 bmiWho:['WHO · BMI-Grenzen für Erwachsene','https://www.who.int/news-room/fact-sheets/detail/obesity-and-overweight'],
 omniWeight:['Omni Calculator · Adjusted Body Weight','https://www.omnicalculator.com/health/adjusted-weight'],
 robinson:['Robinson et al. · Gewicht zur Arzneimitteldosierung, 1983','https://pubmed.ncbi.nlm.nih.gov/6869387/'],
 aspenWeight:['Krenitsky · Adjusted Body Weight, Pro, 2005','https://aspenjournals.onlinelibrary.wiley.com/doi/10.1177/0115426505020004468'],
 adjCaution:['Gemeinsame Stellungnahme zu GLP-1 und Ernährung · 2025','https://pmc.ncbi.nlm.nih.gov/articles/PMC12125019/']
}
Object.assign(src,modelSources)
const weightRoute=['protein-bezugsgewicht','Protein ab BMI 30 · Rechenweg']
const modelEligible=x=>Materia.valid(x)&&!x.stage&&!x.absorb&&!x.kidney&&!x.sarc&&!x.diabetes&&x.kg*10000>=30*x.cm*x.cm-1e-8
const modelExcluded='Bei überwiegend muskelbedingtem Mehrgewicht oder unter Adipositasmedikation passt dieses Modell nicht. Bitte plane die Proteinmenge individuell.'
const modelOption=()=>`<div id="weightChoice" ${modelEligible(p)?'':'hidden'}>${check('skipModel','Das Mehrgewicht beruht vor allem auf Muskulatur oder ich nehme Medikamente zur Gewichtsabnahme.')}</div>`
function proteinWeight(person){
 if(!modelEligible(person)||person.skipModel)return null
 const {cm,kg,sex}=person
 const inches=(cm-152.4)/2.54
 const base=sex===1?52+1.9*inches:49+1.7*inches
 return {base,adjusted:base+.4*(kg-base)}
}
const factorLabel=factor=>factor.toLocaleString('de-DE',{minimumFractionDigits:1,maximumFractionDigits:2})+' g/kg'
function adjustedRules(person,weight){
 const factors=Materia.protein(1,person.age),amounts=Materia.protein(weight.adjusted,person.age)
 return [['D','protein','dge','DGE/ÖGE'],['E','efsa','efsa','EFSA']].map(([a,k,key,source])=>({
  a,k,t:'adjusted',x:amounts[key],agency:'Modell · '+source,
  factorText:factorLabel(factors[key]),
  basisText:`${factorLabel(factors[key])} × ≈ ${fmt(weight.adjusted,1)} kg korrigiertes Gewicht (Robinson + 40 % des Mehrgewichts)`,
  note:`Von ${source} stammt der Faktor für ${a==='D'?ageLine(person.age):'Erwachsene'}. Die Kombination mit dem korrigierten Gewicht ist eine Modellrechnung des Atlas.`
 }))
}
function shortModel(weight){
 const [d,e]=adjustedRules(p,weight)
 return `<p><b>Protein ab BMI 30 · Atlas-Modell</b><br>Korrigiertes Gewicht ≈ ${fmt(weight.adjusted,1)} kg. Pro Tag ergeben sich ${fmtRef(d,4)} mit dem DGE/ÖGE-Faktor und ${fmtRef(e,4)} mit dem EFSA-Faktor.</p>
 <p>Die Werte dienen zur Orientierung. Der BMI allein zeigt den Körperfettanteil nicht. Bitte plane die Menge individuell. ${jump(...weightRoute)}</p>`
}
function modelExplanation(person){
 const weight=proteinWeight(person)
 const demo=weight?`<div class="info"><b>Dein Rechenweg · ${fmt(person.cm,2)} cm · ${fmt(person.kg,2)} kg</b>
 <p>Robinson-Gewicht ≈ ${fmt(weight.base,1)} kg. Dazu kommen 40 % von ≈ ${fmt(person.kg-weight.base,1)} kg Mehrgewicht. Das ergibt <strong>≈ ${fmt(weight.adjusted,1)} kg</strong> als Bezugsgewicht.</p>
 ${adjustedRules(person,weight).map(o=>`<p><b>${o.agency}</b><br>${o.factorText} × ${fmt(weight.adjusted,1)} kg ≈ ${fmt(o.x,0)} g pro Tag</p>`).join('')}
 <small>Wir runden erst für die Anzeige.${person.cm<152.4?' Unter 152,4 cm wird die Formel nach unten fortgeschrieben. Die Schätzung ist hier besonders unsicher.':''}</small></div>`:''
 return `${demo}
 <p>Ab BMI 30 berücksichtigt der Atlas einen Teil des Mehrgewichts. Der BMI allein zeigt den Körperfettanteil nicht. Besprich die passende Proteinmenge mit deiner Ärztin oder deinem Arzt. ${cite('bmiWho')}</p>
 <h3>Wie entsteht das korrigierte Gewicht?</h3>
 <p>Für die weibliche Referenzgruppe beginnt die Rechnung bei 49 kg, für die männliche bei 52 kg. Pro 2,54 cm über 152,4 cm kommen 1,7 bzw. 1,9 kg hinzu. Bei geringerer Größe ziehen wir den entsprechenden Anteil ab.</p>
 <p><b>Korrigiertes Gewicht = Robinson-Gewicht + 0,4 × (aktuelles Gewicht − Robinson-Gewicht)</b></p>
 <p>Der Atlas übernimmt die Rechnung von Omni. Das Robinson-Gewicht stammt aus der Arzneimitteldosierung. Es ist kein Zielgewicht. Die verlinkte Arbeit von Krenitsky diskutiert den Kalorienbedarf im Krankenhaus. Sie belegt keine Proteinempfehlung.</p>
 <p class="small">${cite('omniWeight')} · ${cite('robinson')} · ${cite('aspenWeight')}</p>
 <h3>Was bedeuten die Faktoren?</h3>
 <p>Die DGE/ÖGE nennt für normalgewichtige Erwachsene bis 64 Jahre 0,8 g/kg täglich und ab 65 Jahren einen Schätzwert von 1,0 g/kg. Bei Adipositas verweist die DGE auf die zuständigen Fachgesellschaften. Die EFSA nennt 0,83 g/kg für gesunde Erwachsene. Welches Gewicht bei Adipositas am besten passt, ist offen. Die Kombination dieser Faktoren mit der 40-%-Formel ist eine Modellannahme des Atlas.</p>
 <p class="small">${cite('protein')} · ${cite('dgeBalance')} · ${cite('efsa')} · ${cite('adjCaution')}</p>
 <p>Das Modell verändert weder Energie noch Aminosäuren. Es enthält keinen Sportzuschlag. Bei hoher Muskelmasse, unter Adipositasmedikation und in besonderen medizinischen Situationen ist eine individuelle Planung wichtig. ${jump('protein-inkretine','Abweichendes Bezugsgewicht unter Inkretinen')} · ${cite('omm')}</p>`
}

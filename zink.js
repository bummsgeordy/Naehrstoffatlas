// Die Phytatstufe ist eine Annahme. Der BLS liefert in dieser Auswahl Zink, keine Phytatbilanz.
const zincSources={
 znFAQ:['DGE · Zink, Phytat und Vollkornbrot','https://www.dge.de/gesunde-ernaehrung/faq/ausgewaehlte-fragen-und-antworten-zu-zink/']
}
Object.assign(src,zincSources)
Object.assign(findings,{
 zinc:['DGE/ÖGE · Zink, Fußnoten a bis d','Die Empfehlung berücksichtigt, dass Phytat die Aufnahme von Zink im Darm hemmt.','Die drei Modellstufen sind Näherungen. Aus der Ernährungsform allein ist die Phytatzufuhr nicht bekannt.','Empfohlene Tageszufuhr für die jeweilige Gruppe. Die Tabelle nennt keinen eigenen Evidenzgrad.','Die Wahl der Stufe verändert die Referenz. Die Zinkmenge im Essen bleibt gleich.'],
 efZn:['EFSA · Zink, Tabellen 5 und 7','Die EFSA modelliert die Zinkaufnahme anhand der Zink- und Phytatzufuhr.','Das Modell basiert auf zusammengefassten Daten aus 18 Publikationen. Die individuelle Aufnahme bleibt offen.','Referenzzufuhr für die Bevölkerung (PRI) bei vier angenommenen Phytatmengen.','Der Atlas stellt jeweils benachbarte Modellstufen von DGE/ÖGE und EFSA gegenüber.']
})
const zincLink=()=>jump('beispiel-zink','Zink und Phytat im Wochenplan')
function zincContext(cal){
 if(!valid()||unavailable())return ''
 const levels=[1,2,3].map(phytate=>tagged(39,cal,{...p,phytate}).find(o=>o.k==='zinc')?.x)
 if(!levels.every(Number.isFinite))return ''
 const [low,mid,high]=levels
 return `<div class="little">${phytateChoice()}<p class="small">Je nach Phytatzufuhr nennen DGE/ÖGE ${low}, ${mid} oder ${high} mg Zink pro Tag. Phytat kommt zum Beispiel in Vollkorn und Hülsenfrüchten vor. Die Ernährungsform allein entscheidet die Stufe nicht.</p></div>`
}
function zincWeek(plan,sex,phytate){
 const totals=sum(days.flatMap((_,j)=>menu(j,plan)),days.length)
 const marks=tagged(39,totals.t[3],{...defaults(),sex,phytate})
 return {totals,marks}
}
function zincReading(plan,sex,phytate,iom=false){
 const {totals,marks}=zincWeek(plan,sex,phytate)
 const [dge,efsa]=marks
 const us=iom?iomMineral(39,sex):null
 if(us)marks.push(us)
 const third=us?`<p class="iomReading">${badge('N')} · <b>${fmtRef(us,39)} Zink pro Tag</b>. Die RDA des IOM gilt für die USA und Kanada. Sie ist nicht nach Phytatstufen gestaffelt. ${phytate?'Beim Stufenwechsel bleibt dieser Marker stehen.':'Der US-Vergleich bleibt möglich. DGE/ÖGE und EFSA lassen sich ohne Phytatstufe nicht zuordnen.'} ${cite('iomElements')} · ${cite('znNIH')}</p>`:''
 const row=(o,mg)=>`<div>${badge(o.a)} · <b>${fmtRef(o,39)}</b> bei ${fmt(mg,0)} mg Phytat</div>`
 const legend=dge&&efsa?`<div class="znValues">${row(dge,dgePhytateMg[phytate])}${row(efsa,efsa.mg)}</div>
 <p class="small">Die Quellen rechnen mit leicht unterschiedlichen Phytatmengen pro Tag.</p>`:
 '<p class="hint"><b>Phytatzufuhr unbekannt.</b> Die Zinkmenge lässt sich berechnen. Für DGE/ÖGE und EFSA fehlt die passende Stufe.</p>'
 return `<div class="weekLines">${weekBar(39,diets[plan]+' · Tagesmittel',totals,marks,fullLimits[39])}</div>
 ${legend}${third}<p class="small">Die Skala endet bei ${fullLimits[39]} mg Zink pro Tag. Diese Obergrenze gilt für die langfristige Gesamtzufuhr Erwachsener und ist kein Ziel.</p>`
}
function zincDemo(){
 const bread=['B311000','B111000'].map(c=>sum([[catalog.codes[c],100,0]],1))
 const breadAmount=u=>u.gaps[39].size?'Gehalt offen':'≈ '+fmt(u.t[39],1)+' mg'
 return `<article class="read article weekDemo" data-nutrient="39">
 ${back()}<h1>Zink und Phytat</h1>
 <p>Phytat bindet Zink im Darm. Je mehr Phytat das Essen enthält, desto weniger Zink kann der Körper daraus aufnehmen.</p>
 <p><b>Wechsle von „Niedrig“ zu „Hoch“.</b> Die Referenzwerte steigen, die Zinkmenge im Essen bleibt gleich.</p>
 <div class="weekChoices">
 ${pick('Beispielwoche','znPlan',diets,1)}
 ${pick('Referenzgruppe','znSex',sexes,1)}
 ${pick('Angenommene Phytatzufuhr','znPhy',phytateOptions,2)}
 </div>
 <label class="check weekIom"><input type="checkbox" id="znIom" autocomplete="off" aria-controls="znOutput">IOM als dritte Perspektive anzeigen</label><a class="iomNote" href="#iom">Institute of Medicine (IOM) · USA und Kanada →</a>
 <div id="znOutput" role="status">${zincReading(1,1,2)}</div>
 <p class="small">Beispiel für gesunde Erwachsene mit 40 Jahren außerhalb von Schwangerschaft und Stillzeit. Die Auswahl verändert deine Erfassung nicht. Aus dem Abstand zum Marker lässt sich kein Mangel ableiten.</p>
 <h2 class="gap">Wie schätze ich die Phytatzufuhr ein?</h2>
 <p>Entscheidend sind die üblichen Lebensmittel und ihre Zubereitung. Die Angabe „vegan“ oder „vegetarisch“ allein reicht dafür nicht aus.</p>
 <ul class="znLevels">
 <li><b>Niedrig</b> · Wenig Vollkorn und Hülsenfrüchte, Eiweiß vorwiegend aus tierischen Lebensmitteln.</li>
 <li><b>Mittel</b> · Mischkost mit Vollkorn und Hülsenfrüchten oder pflanzliche Kost mit viel Sauerteigbrot, gekeimtem Getreide oder hellem Mehl.</li>
 <li><b>Hoch</b> · Viele Hülsenfrüchte und viel Vollkorn aus ungekeimtem, unfermentiertem Getreide, überwiegend pflanzliche Eiweißquellen.</li>
 </ul>
 <p>Wenn du unsicher bist, wähle „Unbekannt“. Die persönliche Analyse setzt dann keinen Zielmarker für Zink. ${cite('zinc')}</p>
 <h2 class="gap">Lieber Weißbrot als Vollkornbrot?</h2>
 <p>Ein Blick auf die Zinkmenge hilft. Im Bundeslebensmittelschlüssel liefern jeweils 100 g <b>Weißbrot ${breadAmount(bread[0])}</b> und <b>Weizenvollkornbrot ${breadAmount(bread[1])}</b> Zink. Sauerteiggärung, Keimen und Einweichen können Phytat abbauen. Wie viel Zink aus einem bestimmten Brot tatsächlich aufgenommen wird, bleibt offen. ${cite('znFAQ')}</p>
 <p><b>Bei Präparaten auf die Gesamtmenge achten.</b> Längerfristig hohe Zinkmengen können die Kupferaufnahme beeinträchtigen. ${knowledgeLink('zinc','Zinkpräparate und Risiken')}</p>
 ${fold('Lebensmittel, Rechenweg und Quellen',`<p>Materia addiert die Zinkbeiträge (ZN) aller Portionen der sieben Modelltage und teilt die Summe durch sieben. Der Brotvergleich nutzt die BLS-Codes B311000 und B111000 und wird separat gezeigt. Die Phytatstufe wird im Beispiel frei gewählt. Das Modell berechnet keine aufgenommene Zinkmenge.</p>
 <p>DGE/ÖGE geben drei Stufen an. Für den Vergleich setzt der Atlas jeweils die nächstliegende EFSA-Stufe daneben. Die EFSA berücksichtigt zusätzlich 1.200 mg Phytat pro Tag. Dafür fehlt eine eigene DGE/ÖGE-Stufe.</p>
 <p>${cite('bls')} · ${cite('zinc')} · ${link(src.efZn[1],'EFSA · Modell und Tabellen 5 und 7, S. 42, 45 und 47')} · ${knowledgeRefs([5,91])}</p>`)}
 <div class="detailLinks">${jump('beispiel-jod','Zurück zu Jod')}${jump('vergleich-zinc','Sechs Referenzwerke vergleichen')}${jump('analyse-39','Zink in der Analyse')}${jump('beispiel-selen','Weiter zu Selen')}</div></article>`
}
function updateZinc(){
 $('znOutput').innerHTML=zincReading(+choice('znPlan'),+choice('znSex'),+choice('znPhy'),$('znIom').checked)
}

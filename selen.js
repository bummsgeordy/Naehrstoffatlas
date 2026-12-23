// Das BLS-Modell enthält keine Selenkomponente. Die Mengen hier sind reine Lesebeispiele.
const seleniumSources={
 iomElements:['Health Canada · Referenzwerte für Mineralstoffe, Tabellen 1–3',materiaIndex.urls.N_salt],
 znNIH:['NIH · Zink, Tabelle 1','https://ods.od.nih.gov/factsheets/Zinc-HealthProfessional/'],
 seNIH:['NIH · Selen, Tabelle 1','https://ods.od.nih.gov/factsheets/Selenium-HealthProfessional/'],
 seFAQ:['DGE · Selen in Lebensmitteln','https://www.dge.de/gesunde-ernaehrung/faq/selen/'],
 seEF:['EFSA · Ableitung für Selen, S. 40–41','https://www.efsa.europa.eu/sites/default/files/2017_09_DRVs_summary_report.pdf#page=41'],
 seLimit:['EFSA · Obergrenze für Selen, Tabelle 1','https://www.efsa.europa.eu/sites/default/files/2024-05/ul-summary-report.pdf#page=2']
}
Object.assign(src,seleniumSources)
Object.assign(findings,{
 atlas_54_D:['DGE/ÖGE · Selen','Die Tabelle gibt Schätzwerte für eine angemessene Zufuhr an.','Die Daten erlauben keine genaue Bestimmung des individuellen Bedarfs.','Schätzwert nach Referenzgruppe.','Ein fehlender Wert im Lebensmittelprotokoll erlaubt keinen Rückschluss auf die Versorgung.'],
 atlas_54_E:['EFSA · Selen','Die EFSA beurteilt, bei welcher Zufuhr die Bildung von Selenoprotein P ein Plateau erreicht.','Die Daten reichen für eine genaue Bedarfsverteilung nicht aus.','Angemessene Zufuhr (AI) für Erwachsene.','Die EFSA wählt für beide Gruppen denselben Wert.']
})
const seleniumLink=()=>jump('beispiel-selen','Selen bei fehlenden Lebensmitteldaten')
function iomMineral(i,sex){
 return {a:'N',t:'rda',k:'iomElements',x:materiaCell(atlasRows[i],'N',sex).value}
}
function seleniumReading(sex,meal,supplement,iom=false){
 const refs=tagged(54,0,{...defaults(),sex})
 if(iom)refs.push(iomMineral(54,sex))
 const known=meal!==null,total=known?meal+supplement:null
 const high=fullLimits[54],end=Math.max(high,total??0),part=known?total:supplement
 const status=!known?(supplement?`Nur das Präparat ist bekannt. ${supplement} µg sind eine Teilsumme. Der Abstand zur Obergrenze bleibt offen.`:'Aus dem Lebensmittelprotokoll fehlt der Selenwert. Das bedeutet nicht 0 µg. Die Referenzen bleiben sichtbar.'):
  `${meal} µg aus der Ernährung + ${supplement} µg aus dem Präparat = <b>${total} µg pro Tag</b>. ${total>high?'Bei täglicher Einnahme läge die Gesamtzufuhr '+(total-high)+' µg über der Obergrenze.':'Bis zur Obergrenze liegen rechnerisch '+(high-total)+' µg. Das ist keine Auffüllempfehlung.'}`
 return `<div class="weekLines"><div class="weekReading">
 <div class="spread"><b>${known?'Beispiel · Tagesmenge':'Gesamtzufuhr offen'}</b><strong>${known?total+' µg':supplement?supplement+' µg · Teilsumme':'Keine Angabe'}</strong></div>
 <div class="track chartline lessontrack" aria-hidden="true">${part?`<i class="bar ${known?(total>high?'above':'intake'):'missing'}" style="width:${pct(100*part/end)}"></i>`:''}${referenceMarks(refs,end)}<i class="seCap" style="left:${pct(100*high/end)}"></i></div>${axis(end,'µg')}</div></div>
 ${weekLegend(54,refs)}<p class="small"><b class="seKey">Obergrenze ${high} µg pro Tag</b> · EFSA, langfristige Gesamtzufuhr für Erwachsene. ${cite('seLimit')}</p>
 <p class="hint ${known&&total>high?'note':''}">${status}</p>`
}
function seleniumDemo(){
 return `<article class="read article weekDemo" data-nutrient="54">${back()}<h1>Selen</h1>
 <p>Der Körper braucht Selen unter anderem für Schilddrüsenhormone und den Schutz der Zellen. Wie viel in pflanzlichen Lebensmitteln steckt, hängt stark vom Boden ab. ${cite('seFAQ')}</p>
 <h2 class="gap">Fehlende Angabe oder tatsächlich null?</h2>
 <p>Im Bundeslebensmittelschlüssel 4.0 fehlt eine eigene Spalte für Selen. Wechsle vom Lebensmittelprotokoll zu einem fiktiven App-Wert und rechne ein Präparat dazu.</p>
 <div class="weekChoices">
 ${pick('Referenzgruppe','seSex',sexes,0)}
 ${choices('Ernährung pro Tag','seMeal',[['unknown','BLS · unbekannt'],[60,'App · 60 µg']], 'unknown')}
 ${choices('Präparat pro Tag','seDose',[[0,'Keines'],[50,'50 µg'],[200,'200 µg']],0)}
 </div>
 <label class="check weekIom"><input type="checkbox" id="seIom" autocomplete="off" aria-controls="seOutput">IOM als dritte Perspektive anzeigen</label><a class="iomNote" href="#iom">Institute of Medicine (IOM) · USA und Kanada →</a>
 <div id="seOutput" role="status">${seleniumReading(0,null,0)}</div>
 <p class="small">Rechenbeispiel für gesunde Erwachsene außerhalb von Schwangerschaft und Stillzeit. Die Mengen sind frei gewählt. Sie ändern deine Erfassung nicht und sind keine Einnahmeempfehlung.</p>
 <h2 class="gap">Warum unterscheiden sich die Referenzen?</h2>
 <p>DGE/ÖGE schätzen die angemessene Zufuhr für Frauen auf 60 µg und für Männer auf 70 µg täglich. Die EFSA nennt für beide 70 µg. Sie orientiert sich an der Bildung von Selenoprotein P. Identische Werte teilen sich eine Linie. ${cite('atlas_54_D')} · ${cite('seEF')}</p>
 <p>Für die USA und Kanada gibt das IOM 55 µg pro Tag als empfohlene Zufuhr (RDA) an. Die Differenz zwischen diesen Zahlen zeigt keinen individuellen Mangel an. ${cite('iomElements')} · ${cite('seNIH')}</p>
 <h2 class="gap">Eignet sich eine Paranuss als feste Tagesdosis?</h2>
 <p>Der Selengehalt schwankt erheblich. Paranüsse können außerdem Radium anreichern. Deshalb eignen sich Stückzahlen nicht zur genauen Dosierung. Weitere Selenquellen sind zum Beispiel Eier und Fisch. ${cite('seFAQ')}</p>
 <p>Wenn deine App Selen ausweist, kannst du den Tageswert von Hand eintragen. Prüfe vorher, ob Präparate bereits darin enthalten sind. ${jump('naehrwerte','App-Werte eingeben')}</p>
 <div class="detailLinks">${jump('analyse-54','Selen in der Analyse')}${jump('vergleich-selenium','Sechs Referenzwerke vergleichen')}${knowledgeLink('selenium','Selenpräparate und Risiken')}${zincLink()}${cite('bls')}</div></article>`
}
function updateSelenium(){
 const meal=choice('seMeal')
 $('seOutput').innerHTML=seleniumReading(+choice('seSex'),meal==='unknown'?null:+meal,+choice('seDose'),$('seIom').checked)
}

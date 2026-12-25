function ok(x,y){if(!x)throw Error(y)}
ok(catalog.fast.length===34&&BLS.rows.length===7140&&BLS.rows.every(r=>r[3].length===138&&r[4].length===138),'BLS')
ok(catalog.search('B121000')[0]===38110&&catalog.search('Apfel').length>5,'Suchtest')
for(diet of [0,1,2])for(week of [false,true])for(grouped of [true,false]){
 sim=null
 for(let k in pages){let h=pages[k]();ok((k==="info"||!h.includes("Hobbyprojekt"))&&!/NaN|undefined|id="toggle"/.test(h),k+' '+h.match(/.{0,30}(?:NaN|undefined).{0,30}/)?.[0])}
 const before=JSON.stringify(entries())
 for(sim of scenarios()){
 const v=sum(altered(),1)
 ok(JSON.stringify(entries())===before,'mutation')
 ok(!/NaN|undefined/.test(charts()),'calculation')
 if(sim.from===38136)ok(Math.round(v.t[10]-sum().t[10])===289,'swap')
 }
 sim=null
}
week=false;diet=1;sim={from:0,to:90001,g:6};ok(charts().includes('Grenze beachten'),'salt')
p.stage=1;ok(!charts().includes('Grenze beachten'),'stage');p=defaults();sim=null
stack.push(scenarios()[0]);sim=scenarios()[0]
ok(steps().length===2&&description().includes('→')&&!/undefined/.test(analysis()),'Szenario')
stack=[];sim=null
p.diabetes=true;ok(refs(7,2000)[1].x===28&&refs(7,2000)[0].x===35&&refs(28).length===1&&refs(4).length===0&&refs(10).length===2,'T2D')
for (let sex of [0,1]) for (let age of [19,40,65,95]) for (let kidney of [true,false])for(let diabetes of [true,false]){
 p={...defaults(),sex,age,kidney,diabetes}
 ok(!/NaN|undefined/.test(analysis()),'Profil')
}
p=defaults()
example=false;ok(!hasData(),'empty');current()[0].push([37914,100,0]);ok(sum().t[32]===52.6&&sum().t[33]===4.795,'starch')
current()[0].push([39608,100,0]);ok(sum().gaps[33].size===1,'missing')
console.log('OK')

example=true;week=false;diet=1;sim=null;stack=[];p=defaults()
const view=sum()
ok(compareSet(4,view,view).now.length===2,'Standardansicht')
ok(compareSet(7,view,view).now.length===2,'Ballaststoffe')
allSources=true
ok(compareSet(4,view,view).now.length===2,'Alle Quellen')
ok(compareSet(7,view,view).now.length===2,'Zusätzliche EFSA')
allSources=false
hiddenSources.add('E')
ok(compareSet(31,view,view).now.some(o=>o.t==='ul'),'Obergrenze immer sichtbar')
hiddenSources.clear()
const alt=sum();alt.t[4]=57
ok(compareSet(4,view,alt).now.length===2&&compareSet(4,view,alt).was.length===2,'Relevanz beider Spuren')
alt.gaps[4].add('Test')
ok(compareSet(4,view,alt).now.length===2,'Unvollständige Zufuhr')
p.age=65
ok(compareSet(4,view,view).now.length===2,'Schätzwertvergleich')
p.diabetes=true
ok(compareSet(7,view,view).now.map(o=>o.a).join('')==='GAB','T2D')
p.kidney=p.sarc=true
sim={from:0,to:41008,g:50}
ok(analysis().includes('Protein individuell planen')&&!side().includes('data-idea='),'Konflikt bei Simulation')
const row=csvRows().find(r=>r[0]==='Protein')
ok(row[2].includes('KDIGO')&&row[6].includes('ESPEN')&&row[3].includes('Ärztlich'),'Warnung in CSV')
p=defaults();sim=null
for(let i of priority){
 const test=refs(i,2000)
 for(let o of test)ok(evidence(o,i).includes('Meine Einordnung'),'Vierteilige Evidenz')
}
console.log('Atlas 0.9 · Quellen, Konflikt, CSV und Vergleichsspuren geprüft.')


p=defaults();diet=1;sim=null;example=true;expert=false;allSources=false
const testDefault=refs(4,2000)[0]
ok(testDefault.x===56&&originText(4,testDefault)==='0,8 g/kg Körpergewicht × 70 kg','Bezugsgewicht')
ok(sourceLink(4,testDefault).includes('25 bis unter 51 Jahre')&&sourceLink(4,testDefault).includes('protein/#:~:text='),'Fundstelle')
ok(analysis().includes('data-ref="protein"')&&analysis().includes('0,8 g/kg Körpergewicht × 70 kg'),'Alltagsansicht')
const initialCSV=JSON.stringify(csvRows())
expert=true
ok(analysis().includes('Spalte g/kg Körpergewicht')&&initialCSV===JSON.stringify(csvRows()),'Fachansicht darf Rechenergebnis nicht verändern')
let modal
showDialog=html=>{modal=html}
openEvidence(4,'efsa')
ok(modal.indexOf('healthy adults')>=0&&modal.indexOf('healthy adults')<modal.indexOf('Tabelle „Protein“'),'Ausgewählte Quelle zuerst')
openEvidence(4,'protein')
ok(modal.includes('Quellenabgleich')&&modal.includes('23.12.2026')&&modal.indexOf('Tabelle „Protein“')<modal.indexOf('Meine Einordnung')&&modal.indexOf('Tabelle „Protein“')<modal.indexOf('healthy adults'),'Abgleichdatum und Reihenfolge')
p.age=65
ok(refs(4)[0].x===70&&smallBasis(4,refs(4)[0]).includes('1,0 g/kg')&&locator(4,refs(4)[0]).includes('a, b, d'),'Ab 65')
ok(originText(4,refs(4)[1]).includes('0,83 g/kg'),'EFSA')
ok(originText(3,refs(3)[0]).includes('sitzend')&&!originText(3,refs(3)[0]).includes('PAL'),'Energiebasis')
ok(originText(5,refs(5,2100)[0]).includes('2.100 kcal'),'Prozentbasis')
p.diabetes=true
ok(originText(7,refs(7,2500)[1]).includes('2.500 kcal')&&refs(7,2500)[1].x===35&&locator(7,refs(7,2500)[1]).includes('5.23'),'ADA Tageswert')
ok(locator(28,refs(28)[0]).includes('5.19')&&originText(28,refs(28)[0]).includes('2,5'),'ADA Salz')
for(const d of [0,1,2]){
 diet=d
 ok(modelNotice().includes('keinen deutschen Durchschnitt')&&modelNotice().includes('Eisenpräparate')===(d>0)&&modelNotice().includes('Vitamin-B12-Präparat')===(d===2),'Ernährungsform')
}
example=false;ok(modelNotice()==='','Eigenes Protokoll')
const seenKeys=new Set()
for(const profile of [defaults(),{...defaults(),iron:1,phytate:1},{...defaults(),sex:1,age:75,phytate:2},{...defaults(),diabetes:true}]){
 for(const i of mainIds)for(const o of tagged(i,2100,profile)){
   ok(locator(i,o)&&!sourceBlock(i,o,'',true).match(/undefined|NaN/)&&src[o.k][1].startsWith('https://'),o.k)
   seenKeys.add(o.k)
 }
}
console.log(atlasVersion+' · Bezugsgrößen, Anzeige, Quellen und Beispielhinweise geprüft.',seenKeys.size,'Quellenschlüssel')


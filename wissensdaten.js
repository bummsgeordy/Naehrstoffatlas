// Redaktioneller Wissensbereich. Die IDs verweisen auf Materia. Kein Zugriff auf Profil oder Zufuhr.
const knowledgeGroups=[
 "Energie, Protein und Kohlenhydrate",
 "Fette und Fettsäuren",
 "Wasser und Elektrolyte",
 "Vitamine und Cholin",
 "Mineralstoffe",
 "Spurenelemente und Fluorid"
]

const knowledgeQuestions=[
 "Mangel vermeiden",
 "Bedarf decken",
 "Krankheiten vorbeugen",
 "Funktion verbessern",
 "Übermaß und Risiken"
]

const knowledgeTopics={
 "energy":{"title":"Energie","group":0,
  "answers":[
   {"grade":"Entfällt","text":"Wie viel Energie zu wenig ist, hängt vom Verbrauch, der Dauer des Defizits und den Reserven ab.","refs":[15]},
   {"grade":"Moderat","text":"Richtwerte hängen von Alter, Geschlecht und Aktivität ab. Für die Planung zählt der erwartete Verbrauch.","refs":[16,15]},
   {"grade":"Moderat","text":"Auf Dauer trägt eine ausgeglichene Energiebilanz dazu bei, ungewollte Gewichtszunahme zu vermeiden.","refs":[15,107]},
   {"grade":"Offen","text":"Mehr Energie führte in einer kleinen Trainingsstudie vor allem zu mehr Körperfett. Wie viel zusätzlich beim Muskelaufbau hilft, lässt sich daraus nicht allgemein sagen.","refs":[236,15],"at":"Helms und Kollegen · acht Wochen Krafttraining, Zunahme der Hautfaltendicke als Hinweis auf Körperfett. Die Gruppe war klein."},
   {"grade":"Moderat","text":"Wenn du über längere Zeit mehr Energie aufnimmst als du verbrauchst, kann dein Körper mehr Fett einlagern. Entscheidend ist der Überschuss. Eine feste Grenze in Kilokalorien für alle gibt es deshalb nicht.","refs":[254,15],"at":"Bray und Kollegen · In einem kontrollierten Versuch über acht Wochen nahm das Körperfett bei einem Energieüberschuss in allen drei Gruppen zu. Die Anteile von Eiweiß in der Kost unterschieden sich."}],
  "limit":"Kein fester Höchstwert","bfr":"–","risk":"Auch Pulver für Getränke und Shakes tragen zur Energiebilanz bei.","refs":[15,16]},
 "protein":{"title":"Protein","group":0,
  "answers":[
   {"grade":"Offen","text":"Aus der Stickstoffbilanz lässt sich der Bedarf einer Gruppe schätzen. Ab welcher Menge du selbst einen Eiweißmangel entwickelst, bleibt offen.","refs":[109,2,108],"at":"Rand und Kollegen · Auswertung von Stickstoffbilanzen. EFSA 2017, Abschnitt 3.4, S. 18–19. Die Gruppenwerte geben keine persönliche Mangelschwelle an."},
   {"grade":"Moderat","text":"Mit 40 Jahren und 70 kg Normalgewicht ergeben sich aus 0,8 g/kg der DGE/ÖGE 56 g, aus 0,83 g/kg der EFSA 58,1 g täglich.","refs":[1,110,3]},
   {"grade":"Gering","text":"Beim Austausch tierischer gegen pflanzliche Quellen sind Vorteile möglich. Eine höhere Grammzahl zur Vorbeugung ist daraus nicht ableitbar.","refs":[108,111]},
   {"grade":"Moderat","marked":true,"text":"Bei Krafttraining nahm die fettfreie Masse mit mehr Protein im Mittel etwas stärker zu. Die optimale Menge bleibt unklar.","refs":[112,4,113,111],"at":"Nunes und Kollegen · 62 Studien zur Veränderung der fettfreien Masse. Die moderate Sicherheit gilt für den mittleren Effekt, die optimale Tagesmenge bleibt offen."},
   {"grade":"Moderat","text":"Die EFSA hält bei gesunden Erwachsenen die doppelte Referenzzufuhr für sicher. Darüber ist die Langzeitsicherheit weniger gut untersucht.","refs":[2,3,17]}],
  "limit":"EFSA · bis zum Doppelten des PRI als sicher bewertet (1,66 g/kg insgesamt), keine Obergrenze","bfr":"–","risk":"Die Bewertung bezieht sich auf die gesamte Zufuhr. Sie stützt sich unter anderem auf Erfahrungen mit Mischkost bei körperlich Aktiven. Bei Nierenkrankheit individuell planen.","refs":[3,2,17]},
 "proteinPct":{"title":"Proteinanteil","group":0,
  "answers":[
   {"grade":"Entfällt","text":"Aus dem Energieanteil allein ist die aufgenommene Proteinmenge nicht ersichtlich.","refs":[110]},
   {"grade":"Entfällt","text":"Bei 2.000 kcal entsprechen 56 g rund 11,2 % der Energie. Die Prozentbereiche dienen der Speiseplanung.","refs":[108,18]},
   {"grade":"Entfällt","text":"Bei weniger Energie steigt der für die gleiche Proteinmenge nötige Anteil. Eine einzelne Quote zur Vorbeugung fehlt.","refs":[108]},
   {"grade":"Entfällt","text":"Ein Planungswert belegt kein Leistungsoptimum.","refs":[108]},
   {"grade":"Entfällt","text":"Die obere Grenze eines Planungsbereichs beschreibt keine schädliche Dosis.","refs":[18,2]}],
  "limit":"Keine eigene Obergrenze für den Energieanteil","bfr":"–","risk":"Prozentangaben zusammen mit der Gesamtenergie und den Gramm pro Kilogramm Körpergewicht lesen.","refs":[18,2]},
 "carb":{"title":"Kohlenhydrate gesamt","group":0,
  "answers":[
   {"grade":"Entfällt","text":"Die US-Referenz bezieht sich auf die Glukosenutzung des Gehirns. Sie markiert keine individuelle Mangelschwelle.","refs":[20,18]},
   {"grade":"Entfällt","text":"Ein Energieanteil und eine absolute Tagesmenge in Gramm beantworten unterschiedliche Planungsfragen.","refs":[114,2,18]},
   {"grade":"Moderat","text":"Für Vollkorn, Hülsenfrüchte, Gemüse und Obst spricht mehr als für einen präzisen Kohlenhydratanteil.","refs":[19,115]},
   {"grade":"Offen","text":"Wie viele Kohlenhydrate beim Sport helfen, hängt von der Dauer und der Anstrengung ab. Daraus ergibt sich kein fester Zuschlag für den Alltag.","refs":[237,243,20,19],"at":"Sporternährung · Positionspapier und Studienübersicht zu Ausdauerbelastungen. Die Versuche beziehen sich auf sportliche Leistung."},
   {"grade":"Offen","text":"Für alle Kohlenhydrate zusammen ist keine schädliche Tagesmenge belegt. Bei freien Zuckern lässt sich das Kariesrisiko gesondert beurteilen.","refs":[241,2,18],"at":"EFSA 2017, Abschnitt 3.2, S. 13–14. Die aktualisierte Zuckerbewertung 2022 betrifft eine Teilmenge."}],
  "limit":"Keine Obergrenze für alle Kohlenhydrate zusammen","bfr":"–","risk":"Beim Austausch von Fett gegen Kohlenhydrate ist wichtig, ob zum Beispiel Vollkorn oder Zucker an seine Stelle tritt.","refs":[19,20,2,18]},
 "starch":{"title":"Stärke","group":0,
  "answers":[
   {"grade":"Entfällt","text":"Für Stärke allein ist keine Mangelerkrankung beschrieben.","refs":[20,2]},
   {"grade":"Entfällt","text":"Stärke zählt zu den Kohlenhydraten. Ein eigener Tageswert fehlt.","refs":[2,19]},
   {"grade":"Moderat","text":"Vollkorn und Hülsenfrüchte liefern neben Stärke auch Ballaststoffe. Die gleiche Stärkemenge in stark raffinierten Produkten ist anders zu bewerten.","refs":[19,115]},
   {"grade":"Offen","text":"Auch stärkehaltige Lebensmittel können den Blutzucker rasch ansteigen lassen. Verarbeitung und Zubereitung spielen mit. Eine ideale Stärkemenge lässt sich daraus nicht ableiten.","refs":[242,20,19],"at":"Internationale Tabellen 2021 · Die Messungen nach dem Essen zeigen große Unterschiede innerhalb einer Lebensmittelgruppe."},
   {"grade":"Offen","text":"Für Stärke allein ist keine allgemeine schädliche Tagesmenge belegt. Die Blutzuckerreaktion nach einer Mahlzeit beantwortet diese Frage nicht.","refs":[242,2],"at":"EFSA 2017, Abschnitt 3.2, S. 13–14, und internationale Tabellen zum Blutzuckeranstieg."}],
  "limit":"Offen","bfr":"–","risk":"Resistente Stärke kann je nach Messmethode schon in den Ballaststoffen enthalten sein. Doppelzählungen vermeiden.","refs":[20,2]},
 "sugar":{"title":"Freie Zucker","group":0,
  "answers":[
   {"grade":"Entfällt","text":"Der Körper braucht keine Zufuhr freier Zucker zur Mangelvermeidung.","refs":[21,20]},
   {"grade":"Entfällt","text":"Freie Zucker schließen Honig, Sirup und Saft ein. Der Zucker in intaktem Obst gehört nicht dazu.","refs":[116,21]},
   {"grade":"Moderat","marked":true,"text":"Weniger als 10 % der Energie aus freien Zuckern sollen unter anderem Karies vorbeugen. Der Zusatznutzen einer Grenze von 5 % ist schwächer belegt.","refs":[21,116],"at":"WHO 2015 · Moderate Sicherheit für Karies beim Vergleich mit 10 % der Energie. Für die strengere Marke von 5 % ist die Sicherheit sehr gering."},
   {"grade":"Offen","text":"Bei langen Ausdauerbelastungen können Kohlenhydrate helfen. Für den Alltag ergibt sich daraus kein eigener Bedarf an freien Zuckern.","refs":[243,20,22],"at":"Untersuchungen zum Ausdauersport betreffen Kohlenhydrate während der Belastung. Sie begründen kein tägliches Zuckerziel."},
   {"grade":"Moderat","text":"Freie Zucker fördern Karies. Eine Menge, unterhalb derer das Risiko sicher ausbleibt, ließ sich nicht bestimmen.","refs":[241,22,21],"at":"EFSA 2022 · Zahngesundheit und Schlussfolgerungen. Die WHO bewertet die Daten zum Vergleich oberhalb und unterhalb von 10 % der Energie. Das ist keine sichere Schwelle."}],
  "limit":"WHO · unter 10 % der Energie zur Vorbeugung","bfr":"–","risk":"Freie Zucker begünstigen Karies und können zusätzliche Energie liefern. Gesamtzucker auf einem Etikett lässt sich nicht mit freien Zuckern gleichsetzen.","refs":[21,22]},
 "fiber":{"title":"Ballaststoffe","group":0,
  "answers":[
   {"grade":"Entfällt","text":"Wenig Ballaststoffe können die Darmfunktion beeinträchtigen. Ein einzelnes Mangelsyndrom fehlt.","refs":[24,23]},
   {"grade":"Entfällt","text":"DGE/ÖGE nennen mindestens 30 g am Tag. Die EFSA orientiert sich mit 25 g an der normalen Darmentleerung.","refs":[25,23]},
   {"grade":"Moderat","marked":true,"text":"Ballaststoffreiche Lebensmittel gehen mit geringerem Risiko für Herz-Kreislauf-Erkrankungen und Typ-2-Diabetes einher.","refs":[19,115],"at":"WHO 2023 · Empfehlung 4 für Erwachsene, insgesamt moderate Sicherheit. Die Langzeitdaten stammen überwiegend aus Beobachtungsstudien."},
   {"grade":"Moderat","text":"Welche Wirkung man bei der Verdauung bemerkt, hängt auch von der Art der Fasern ab.","refs":[23,24]},
   {"grade":"Gering","text":"Wer die Menge schnell erhöht, kann Blähungen und Bauchschmerzen bekommen. Wie viel gut verträglich ist, unterscheidet sich von Mensch zu Mensch.","refs":[25,225,23,18],"at":"DGE · Hinweise zur Umstellung. Ein kleiner kontrollierter Versuch mit einzelnen Fasern aus Chicorée zeigt Unterschiede bei den Beschwerden. Er liefert keine Grenze für alle Ballaststoffe."}],
  "limit":"Offen oberhalb der Richtwerte","bfr":"–","risk":"Die Menge schrittweise erhöhen und die Verträglichkeit beachten. Isolierte Fasern wirken je nach Wasserbindung und Abbau im Darm unterschiedlich.","refs":[23,24,25,18]},
 "fiberTypes":{"title":"Lösliche und unlösliche Fasern","group":0,
  "answers":[
   {"grade":"Entfällt","text":"Für einzelne Faserarten fehlen klinische Mindestmengen.","refs":[24]},
   {"grade":"Entfällt","text":"Ein festes Verhältnis löslicher zu unlöslichen Fasern ist nicht gesichert.","refs":[23,24]},
   {"grade":"Offen","text":"Das Ziel zur Vorbeugung bezieht sich auf Ballaststoffe aus Lebensmitteln insgesamt. Ein festes Verhältnis löslicher und unlöslicher Fasern ist dafür nicht belegt.","refs":[19,24],"at":"WHO 2023 · Empfehlung 4 für Erwachsene. Die Auswertung trennt die natürlichen Fasern nicht in zwei Tagesziele."},
   {"grade":"Moderat","text":"Für bestimmte Haferfasern ist ein günstiger Effekt auf den Fettstoffwechsel belegt. Das lässt sich nicht auf alle Fasern übertragen.","refs":[117,24]},
   {"grade":"Moderat","text":"Flohsamenschalen quellen stark. Bei zu wenig Flüssigkeit können sie im Hals oder in der Speiseröhre stecken bleiben. Andere Fasern können vor allem Blähungen verursachen.","refs":[26,225,23,24],"at":"Europäische Arzneimittel-Agentur · Monografie zu Flohsamenschalen, S. 6. Die Warnung bezieht sich auf dieses Quellmittel. Der Versuch mit Inulin untersucht andere Beschwerden."}],
  "limit":"Offen je Fasertyp","bfr":"–","risk":"Flohsamenschalen quellen stark. Bei zu wenig Flüssigkeit können sie die Speiseröhre blockieren. Anwendungshinweise beachten.","refs":[26,23,24]},
 "fat":{"title":"Gesamtfett","group":1,
  "answers":[
   {"grade":"Offen","text":"Zu wenig Fett kann die Versorgung mit lebenswichtigen Fettsäuren erschweren. Entscheidend ist auch, welche Fette du isst. Eine feste Mangelgrenze für Gesamtfett fehlt.","refs":[2,28,31],"at":"EFSA 2017, Abschnitt 3.3, S. 15–17 · Gesamtfett, Linolsäure und α-Linolensäure werden getrennt beurteilt."},
   {"grade":"Entfällt","text":"Die Referenzbereiche beschreiben den Anteil an der gesamten Energie.","refs":[118,2,28]},
   {"grade":"Moderat","text":"Die WHO empfiehlt bedingt, den Anteil zur Vermeidung ungewollter Gewichtszunahme auf höchstens 30 % der Energie zu begrenzen.","refs":[27,28]},
   {"grade":"Offen","text":"Welche Wirkung mehr Fett hat, hängt von den Fettsäuren ab und davon, was du dafür weniger isst. Ein optimaler Zuschlag für alle ist nicht belegt.","refs":[222,28,119],"at":"WHO 2023 · Untersuchungen zum Austausch einzelner Fettsäuren beantworten keine Frage nach einer pauschalen Zusatzmenge Gesamtfett."},
   {"grade":"Hoch","text":"In Studien ohne Abnehmziel wogen Erwachsene mit fettärmerer Kost im Schnitt etwas weniger als die Vergleichsgruppe. Auch die Energiezufuhr spielt mit. Ein bestimmter Fettanteil ist keine Schadensgrenze.","refs":[255,2,27],"at":"Cochrane 2020 · Hohe Sicherheit für den kleinen Unterschied beim Körpergewicht. Die Studien prüften eine fettärmere Ernährung im Alltag. Sie setzen keine gleiche Kalorienmenge in beiden Gruppen voraus.","marked":true}],
  "limit":"Keine Obergrenze für Gesamtfett","bfr":"–","risk":"Fett liefert viel Energie auf kleinem Raum. Zusätzliche Öle in die Energiebilanz einbeziehen.","refs":[27,28,2]},
 "sat":{"title":"Gesättigte Fettsäuren","group":1,
  "answers":[
   {"grade":"Entfällt","text":"Eine Mindestzufuhr über die Nahrung ist nicht erforderlich.","refs":[31]},
   {"grade":"Entfällt","text":"Die Empfehlungen begrenzen den Anteil zur Vorbeugung.","refs":[31,28]},
   {"grade":"Moderat","marked":true,"text":"In Langzeitstudien traten bei geringerer Zufuhr weniger Herz-Kreislauf-Ereignisse auf. Untersucht wurde ein kombinierter Endpunkt.","refs":[29,30],"at":"Cochrane 2020 · Kombinierte Herz-Kreislauf-Ereignisse über mindestens zwei Jahre, moderate Sicherheit. Die Aussage gilt nicht automatisch für einzelne Todesursachen."},
   {"grade":"Hoch","text":"Besonders günstig ist der Austausch gegen mehrfach ungesättigte Fettsäuren.","refs":[28,31]},
   {"grade":"Hoch","text":"Wenn ungesättigte Fettsäuren gesättigte ersetzen, sinkt im Mittel das LDL-Cholesterin im Blut. Der Richtwert von 10 % der Energie ist keine nachgewiesene Grenze zwischen sicher und schädlich.","refs":[222,2,31],"at":"WHO 2023 · Hohe Sicherheit für die Änderung des LDL-Cholesterins beim Austausch. Für Herzinfarkte oder Todesfälle gelten eigene Bewertungen. EFSA 2017, S. 16.","marked":true}],
  "limit":"WHO · höchstens 10 % der Energie zur Vorbeugung","bfr":"–","risk":"Beim Austausch die Alternative benennen. Pflanzenöle mit ungesättigten Fettsäuren wirken anders als raffinierte Kohlenhydrate.","refs":[29,30,31]},
 "trans":{"title":"Transfettsäuren","group":1,
  "answers":[
   {"grade":"Entfällt","text":"Eine Mindestzufuhr ist nicht erforderlich.","refs":[31]},
   {"grade":"Entfällt","text":"Für Transfette gibt es kein positives Mengenziel.","refs":[2]},
   {"grade":"Moderat","text":"Die WHO rät zu höchstens 1 % der Energie. Industrielle Transfette möglichst vermeiden.","refs":[29,32]},
   {"grade":"Hoch","text":"Der Ersatz durch ungesättigte Fette wirkt sich günstig auf den Fettstoffwechsel aus.","refs":[31,29]},
   {"grade":"Hoch","text":"Weniger Transfettsäuren senken im Mittel das LDL-Cholesterin im Blut. Eine risikofreie Menge ist nicht belegt.","refs":[222,2,31,29],"at":"WHO 2023 · Hohe Sicherheit für die Wirkung auf das LDL-Cholesterin. Für einzelne Erkrankungen ist die Datenlage weniger eindeutig. EFSA 2017, Abschnitt 3.3.","marked":true}],
  "limit":"WHO · höchstens 1 % der Energie, möglichst wenig","bfr":"–","risk":"Bei 2.000 kcal entspricht 1 % der Energie rund 2,2 g. Auch kleine Mengen fallen ins Gewicht.","refs":[29,32,31]},
 "la":{"title":"Linolsäure · LA","group":1,
  "answers":[
   {"grade":"Offen","text":"Der Körper braucht Linolsäure aus der Nahrung. Seltene Mangelfälle erlauben keine verlässliche Untergrenze für die tägliche Ernährung.","refs":[2,28,31],"at":"EFSA 2017, S. 16 · Der Schätzwert berücksichtigt beobachtete Mengen in Gruppen ohne erkennbare Mangelsymptome."},
   {"grade":"Gering","text":"Die EFSA leitet ihren Schätzwert aus beobachteten Aufnahmen ohne erkennbaren Mangel ab.","refs":[118,31]},
   {"grade":"Moderat","text":"Linolsäurereiche Pflanzenöle können gesättigte Fette günstig ersetzen.","refs":[28,30]},
   {"grade":"Hoch","text":"Der Austausch beeinflusst den Fettstoffwechsel günstig. Eine optimale Einzeldosis lässt sich daraus nicht ableiten.","refs":[31,28]},
   {"grade":"Offen","text":"Das Verhältnis von Omega-6 zu Omega-3 sagt nicht, ab welcher Linolsäuremenge Schäden auftreten. Dafür fehlen geeignete Daten.","refs":[2,31],"at":"EFSA 2017, S. 16 · Bewertung der mehrfach ungesättigten Omega-6-Fettsäuren."}],
  "limit":"Offen für isolierte hohe Dosen","bfr":"–","risk":"Der Nutzen des Austauschs lässt sich nicht auf beliebige Mengen zusätzlichen Öls übertragen.","refs":[31,28]},
 "ala":{"title":"α-Linolensäure · ALA","group":1,
  "answers":[
   {"grade":"Offen","text":"α-Linolensäure ist lebenswichtig. Wie wenig auf Dauer zu einem Mangel führt, lässt sich aus den verfügbaren Beobachtungen nicht zuverlässig ableiten.","refs":[2,28,31],"at":"EFSA 2017, S. 16–17 · Der Schätzwert ist keine Mangelschwelle."},
   {"grade":"Gering","text":"0,5 % der Energie entsprechen bei 2.000 kcal rund 1,1 g täglich.","refs":[118,31]},
   {"grade":"Gering","text":"Pflanzliche Omega-3-Quellen tragen zur Qualität der Kost bei. Ein höheres allgemeines Vorbeugungsziel fehlt.","refs":[28,31]},
   {"grade":"Offen","text":"Wie viel α-Linolensäure dein Körper in längerkettige Omega-3-Fettsäuren umwandelt, schwankt. Daraus ergibt sich kein fester Zuschlag für eine bessere Versorgung.","refs":[244,245,28,31],"at":"Zwei kleine Versuche mit markierter α-Linolensäure bei jungen Männern und Frauen untersuchten die Umwandlung. Ein zusätzlicher gesundheitlicher Nutzen wurde so nicht geprüft."},
   {"grade":"Offen","text":"Für hohe Mengen reiner α-Linolensäure lässt sich keine allgemeine Obergrenze angeben. Daten zu Fischöl gelten für andere Fettsäuren.","refs":[2,31],"at":"EFSA 2017, S. 16–17 · α-Linolensäure und langkettige Omega-3-Fettsäuren werden getrennt beurteilt."}],
  "limit":"Offen für isolierte hohe Dosen","bfr":"–","risk":"Leinöl liefert α-Linolensäure. Eine feste Umrechnung in eine gleichwertige Menge EPA oder DHA wäre irreführend.","refs":[31,28,33]},
 "epa":{"title":"EPA und DHA","group":1,
  "answers":[
   {"grade":"Entfällt","text":"Für gesunde Erwachsene fehlt eine definierte Mangelschwelle für EPA und DHA.","refs":[31,28]},
   {"grade":"Gering","text":"Die EFSA nennt 250 mg täglich für die Summe. Der Wert orientiert sich an der Vorbeugung.","refs":[2,120]},
   {"grade":"Moderat","text":"In VITAL verringerte Fischöl den primären kombinierten Herz-Kreislauf-Endpunkt bei Erwachsenen ab dem mittleren Lebensalter nicht eindeutig.","refs":[28,121]},
   {"grade":"Moderat","text":"Hoch dosierte Arzneimittel können erhöhte Triglyceride senken. Daraus folgt kein allgemeines Ziel für Gesunde.","refs":[28,122]},
   {"grade":"Moderat","text":"In Studien mit höher dosierten Präparaten trat häufiger Vorhofflimmern auf.","refs":[33,35]}],
  "limit":"Das BfR nennt vorsorglich bis 1,5 g EPA und DHA zusammen pro Tag aus allen Quellen. Die Menge einer einzelnen Fischmahlzeit ist anders einzuordnen als dauerhaft hoch dosierte Präparate.","bfr":"–","risk":"Fisch als Lebensmittel und konzentrierte Öle unterscheiden. Bei Herz-Kreislauf-Erkrankungen die Einnahme ärztlich besprechen.","refs":[33,34,35,123]},
 "water":{"title":"Wasser","group":2,
  "answers":[
   {"grade":"Entfällt","text":"Hitze, Bewegung und die Zusammensetzung der Kost beeinflussen die Wasserverluste.","refs":[36]},
   {"grade":"Gering","text":"Beim Vergleich beachten, ob ein Wert Getränke allein oder auch das Wasser im Essen einschließt.","refs":[124,36]},
   {"grade":"Gering","text":"In einzelnen Studien half mehr Wasser gegen wiederkehrende Harnsteine. Das begründet kein allgemeines Plus für Gesunde.","refs":[125]},
   {"grade":"Offen","text":"Bei Hitze und Bewegung brauchst du mehr Wasser, um Verluste auszugleichen. Wer schon ausreichend trinkt, hat durch feste Extraliter keinen gesicherten Leistungsvorteil.","refs":[36,125],"at":"Nordische Empfehlungen 2023 · Flüssigkeitshaushalt. Studien zu zusätzlichem Wasser untersuchen sehr unterschiedliche Gruppen und Beschwerden."},
   {"grade":"Moderat","text":"Sehr viel Wasser in kurzer Zeit kann das Natrium im Blut gefährlich verdünnen. Eine sichere Litergrenze für alle gibt es nicht.","refs":[223,224,36,2],"at":"Fallberichte und die Beobachtung beim Boston-Marathon belegen das Risiko. Die Mengen, die Trinkdauer und die Ausscheidung unterschieden sich stark. Die Einstufung gilt dem Risiko, eine genaue Schwelle ist unbekannt."}],
  "limit":"Offen für eine starre Tagesmenge","bfr":"–","risk":"Eine Tagesmenge sagt wenig darüber aus, wie schnell jemand trinkt. Auch die Ausscheidung spielt eine Rolle.","refs":[36,2]},
 "sodium":{"title":"Natrium","group":2,
  "answers":[
   {"grade":"Offen","text":"Ein Mangel allein durch salzarmes Essen ist selten. Wie viel Natrium du verlierst, etwa über Schweiß, ist sehr unterschiedlich.","refs":[252,126,127],"at":"Nordische Empfehlungen 2023 · Risikogruppen und Datenlücken bei geringer Zufuhr. EFSA 2019 · Herleitung des Referenzwerts."},
   {"grade":"Gering","text":"DGE/ÖGE schätzen 1.500 mg täglich. Die EFSA hält 2.000 mg für sicher und angemessen.","refs":[126,128]},
   {"grade":"Hoch","text":"Weniger Natrium senkt den Blutdruck. Wie stark, hängt unter anderem von der Ausgangslage ab.","refs":[6,37,129]},
   {"grade":"Offen","text":"Wer stark schwitzt, verliert mehr Natrium. Eine feste Salzmenge zusätzlich für alle Sporttreibenden lässt sich daraus nicht ableiten.","refs":[227,127,128],"at":"Messungen bei 506 Sporttreibenden zeigen große Unterschiede in der Schweißmenge und im Natriumgehalt. Es wurde kein allgemeines Leistungsziel getestet."},
   {"grade":"Hoch","text":"Mehr Natrium kann den Blutdruck erhöhen. Weniger Natrium senkt ihn im Mittel, besonders bei Bluthochdruck. Eine risikofreie Schwelle ist nicht belegt.","refs":[226,37,252,5,128,6],"at":"Huang und Kollegen · 133 randomisierte Studien bei Erwachsenen, darunter Menschen mit normalem und mit erhöhtem Blutdruck. Die Einstufung bezieht sich auf den Blutdruck."}],
  "limit":"WHO · unter 2 g zur Vorbeugung","bfr":"Kein Zusatz","risk":"Brausetabletten und Elektrolytprodukte können zusätzlich Natrium liefern.","refs":[6,37,38,5,128]},
 "salt":{"title":"Kochsalz","group":2,
  "answers":[
   {"grade":"Entfällt","text":"Der Körper braucht Natrium und Chlorid. Dafür ist Nachsalzen nicht grundsätzlich nötig.","refs":[126,130]},
   {"grade":"Entfällt","text":"Aus einer Natriumangabe lässt sich ein Salzäquivalent berechnen. Es ist keine Vorgabe zum Nachsalzen.","refs":[39,126]},
   {"grade":"Hoch","text":"Weniger Natrium senkt den Blutdruck. Die WHO und die DGE verwenden unterschiedliche Orientierungswerte für Salz.","refs":[39,6,37]},
   {"grade":"Entfällt","text":"Jodsalz kann zur Jodversorgung beitragen. Die Salzmenge muss dafür nicht steigen.","refs":[40,39]},
   {"grade":"Entfällt","text":"Mehr Kochsalz bedeutet mehr Natrium. Das Risiko für den Blutdruck zähle ich einmal bei Natrium.","refs":[5,6],"at":"Kochsalz und sein Natriumanteil beschreiben an dieser Stelle dieselbe Belastung."}],
  "limit":"WHO · unter 5 g, DGE · bis 6 g zur Vorbeugung","bfr":"Siehe Natrium","risk":"Gramm Natrium mal 2,5 ergeben näherungsweise Gramm Salzäquivalent. Beides zu addieren würde die Zufuhr überschätzen.","refs":[39,6,40,5]},
 "chloride":{"title":"Chlorid","group":2,
  "answers":[
   {"grade":"Offen","text":"Starke Verluste, etwa bei anhaltendem Erbrechen, können zu einem Mangel beitragen. Eine feste Untergrenze für die tägliche Ernährung lässt sich daraus nicht ableiten.","refs":[253,41,130,230],"at":"EFSA 2019 · Chloridverluste und Grundlagen der Ableitung aus Natrium. Erkrankungsbedingte Verluste sind ein Sonderfall."},
   {"grade":"Gering","text":"Die EFSA leitet ihre Chloridmenge aus der entsprechenden Stoffmenge Natrium ab.","refs":[130,41]},
   {"grade":"Offen","text":"Die meisten Studien untersuchen Kochsalz. Wie viel Chlorid für sich allein Krankheiten vorbeugt, lässt sich daraus nicht sagen.","refs":[253,41],"at":"EFSA 2019 · Die Referenz für Chlorid beruht auf der entsprechenden Stoffmenge Natrium. Ein eigener Effekt auf Erkrankungen ist nicht abgetrennt."},
   {"grade":"Offen","text":"Eine zusätzliche Chloridmenge zur Leistungssteigerung ist bei ausreichender Versorgung nicht belegt.","refs":[253,41],"at":"EFSA 2019 · Der Wasser- und Salzhaushalt begründet eine Orientierung für den Alltag. Die Herleitung prüft keine Zusatzmenge für mehr Leistung."},
   {"grade":"Offen","text":"Bei Kochsalz sind die Folgen einer hohen Natriumzufuhr gut untersucht. Wie viel Chlorid allein schadet, bleibt unklar.","refs":[253,5,41],"at":"EFSA 2019 · Die getrennte Wirkung von Chlorid ist in den meisten Salzstudien nicht bestimmbar. Europäische Übersicht, Tabelle zu Mineralstoffen."}],
  "limit":"Offen","bfr":"Kein Zusatz","risk":"Bei Kaliumchlorid kann das Kalium zum Risiko werden. Beim Salzersatz auf die Zusammensetzung achten.","refs":[41,42,43,5]},
 "potassium":{"title":"Kalium","group":2,
  "answers":[
   {"grade":"Offen","text":"Die Nieren steuern die Ausscheidung. Auch Durchfall oder bestimmte Medikamente können Kaliumverluste verursachen. Die tägliche Zufuhr allein zeigt einen Mangel nicht sicher an.","refs":[9,131,132],"at":"Nordische Empfehlungen 2023 · Verteilung und Ausscheidung. DGE · Ursachen eines Kaliummangels."},
   {"grade":"Gering","text":"DGE/ÖGE schätzen 4.000 mg täglich. Die EFSA berücksichtigt bei ihren 3.500 mg auch Blutdruck und Schlaganfallrisiko.","refs":[133,134]},
   {"grade":"Moderat","text":"Vor allem bei hohem Blutdruck oder hoher Natriumzufuhr kann mehr Kalium aus der Kost den Blutdruck senken.","refs":[135,136,131]},
   {"grade":"Offen","text":"Bei Bluthochdruck kann mehr Kalium helfen. Bei normalem Blutdruck und ausreichender Versorgung ist damit kein zusätzlicher Vorteil für die Leistungsfähigkeit belegt.","refs":[131,136],"at":"Aburto und Kollegen · Die Blutdruckwirkung unterschied sich je nach Ausgangswert. Die Studie beantwortet keine Leistungsfrage."},
   {"grade":"Offen","text":"Für gesunde Erwachsene lässt sich aus den Daten keine allgemeine schädliche Menge ableiten.","refs":[240,9,5,131,42],"at":"Nordische Empfehlungen 2023 · Ausscheidung bei Gesunden. WHO · Geltungsbereich der Empfehlung zu Salzersatz. Menschen mit gestörter Kaliumausscheidung sind ausdrücklich ausgenommen.","special":"Bei Nierenproblemen oder bestimmten Medikamenten kann sich Kalium gefährlich anreichern. Kläre vorab ärztlich, ob Kaliumsalz oder Kaliumpräparate für dich geeignet sind."}],
  "limit":"Keine Obergrenze festgelegt","bfr":"500 mg","risk":"Bei Nierenproblemen, ACE-Hemmern oder kaliumsparenden Entwässerungsmitteln Kaliumpräparate und Kaliumsalz vorab ärztlich besprechen.","refs":[9,42,43,5,131]},
 "vita":{"title":"Vitamin A","group":3,
  "answers":[
   {"grade":"Offen","text":"Ausgeprägter Mangel kann das Sehen in der Dämmerung beeinträchtigen. Weil die Leber Vitamin A speichert, gibt es dafür keine feste Grenze pro Tag.","refs":[2,137],"at":"EFSA 2017, Abschnitt 5.9, S. 58–60 · Herleitung über die Vorräte in der Leber."},
   {"grade":"Moderat","text":"Retinoläquivalente und Retinolaktivitätsäquivalente gewichten pflanzliche Vorstufen unterschiedlich. Die Zahlen sind nur bedingt vergleichbar.","refs":[138,137]},
   {"grade":"Moderat","marked":true,"text":"Die US-Präventionskommission rät von β-Carotin-Präparaten zur Vorbeugung von Krebs und Herz-Kreislauf-Erkrankungen ab.","refs":[139],"at":"US-Präventionskommission 2022 · Für β-Carotin-Präparate überwiegen mit moderater Sicherheit die Nachteile. Diese Aussage betrifft keine carotinhaltigen Lebensmittel."},
   {"grade":"Offen","text":"Bei ausreichender Versorgung ist nicht belegt, dass zusätzliches Vitamin A das Sehen weiter verbessert.","refs":[2,137,139],"at":"Nordische Empfehlungen 2023 · Sehen bei Mangel. Die US-Präventionsbewertung betrifft andere Fragen, etwa Krebs."},
   {"grade":"Moderat","text":"Die Obergrenze betrifft vorgebildetes Vitamin A wie Retinol und Retinylester.","refs":[44,5]}],
  "limit":"Obergrenze 3.000 µg Retinoläquivalente aus vorgebildetem Vitamin A. Keine Obergrenze für β-Carotin","bfr":"Retinol je nach Option kein Zusatz oder 200 µg †, β-Carotin 3,5 mg †","risk":"Hohe Retinolmengen können die Leber und in der Schwangerschaft das ungeborene Kind schädigen. Hoch dosiertes β-Carotin birgt besonders für Rauchende Risiken.","refs":[44,45,46,47,5]},
 "vitd":{"title":"Vitamin D","group":3,
  "answers":[
   {"grade":"Offen","text":"Ein ausgeprägter Mangel kann die Knochen schwächen. Wie viel Vitamin D dein Körper mithilfe der Sonne bildet, lässt sich aus dem Essen nicht ablesen.","refs":[2,140,141],"at":"DGE · Schätzwert bei fehlender körpereigener Produktion. EFSA 2017, Abschnitt 5.12, S. 63–65."},
   {"grade":"Gering","text":"DGE/ÖGE schätzen bei fehlender Eigenbildung 20 µg (800 I.E.) täglich, die EFSA bei minimaler Eigenbildung 15 µg (600 I.E.).","refs":[141,142,140]},
   {"grade":"Hoch","marked":true,"text":"In Studien überwiegend mit älteren Erwachsenen änderte Vitamin D allein die Häufigkeit von Knochenbrüchen kaum. Die Behandlung eines Mangels ist eine eigene Frage.","refs":[143,144],"at":"Übersicht 2026 · Vitamin D allein, 36 Studien. Hohe Sicherheit für das Ergebnis zu Knochenbrüchen insgesamt. Die Frage betrifft die Vorbeugung."},
   {"grade":"Sehr gering","marked":true,"text":"Für gesunde Erwachsene unter 50 Jahren sieht die Endocrine Society keinen Anlass für routinemäßige Extragaben über die Referenzzufuhr hinaus.","refs":[145,140],"at":"Endocrine Society 2024 · Empfehlung 1 für gesunde, nicht schwangere Erwachsene unter 50 Jahren. Bedingte Empfehlung bei sehr geringer Sicherheit."},
   {"grade":"Moderat","text":"Für Vitamin D₂ und D₃ gelten zusammen 100 µg (4.000 I.E.) täglich als Obergrenze. Andere Formen wie Calcidiol separat beurteilen.","refs":[48,5]}],
  "limit":"Obergrenze 100 µg insgesamt (4.000 I.E. bei D₂/D₃)","bfr":"20 µg (800 I.E. bei D₂/D₃)","risk":"Überdosierung kann die Nieren schädigen. Eine hohe Einzeldosis lässt sich nicht durch Umrechnen auf einen Tagesdurchschnitt absichern.","refs":[48,49,50,51,52,5]},
 "vite":{"title":"Vitamin E","group":3,
  "answers":[
   {"grade":"Offen","text":"Mangel allein durch die Ernährung ist selten. Er kann bei gestörter Fettaufnahme entstehen. Dafür gibt es keine persönliche Schwelle in Milligramm pro Tag.","refs":[2,146,147],"at":"DGE · Vitamin-E-Mangel. EFSA 2017, Abschnitt 5.13, S. 66–67."},
   {"grade":"Gering","text":"Der DGE-Schätzwert berücksichtigt unter anderem Verluste und wie viel der Körper aufnehmen kann.","refs":[148,147]},
   {"grade":"Moderat","marked":true,"text":"Für Vitamin-E-Präparate sieht die US-Präventionskommission keinen Gesamtnutzen zur Vorbeugung von Krebs oder Herz-Kreislauf-Erkrankungen.","refs":[139,55],"at":"US-Präventionskommission 2022 · Moderate Sicherheit für einen fehlenden Gesamtnutzen von Vitamin-E-Präparaten zur Vorbeugung."},
   {"grade":"Offen","text":"Vitamin E schützt Bestandteile der Zellen. Dass zusätzliche Mengen bei gut Versorgten die Gesundheit verbessern, ist damit nicht belegt.","refs":[2,146,147],"at":"EFSA 2017, Abschnitt 5.13, S. 66–67 · Schätzwerte aus der üblichen Zufuhr. Die Schutzfunktion allein belegt keinen Vorteil einer Extragabe."},
   {"grade":"Moderat","text":"Hohe Mengen α-Tocopherol können die Blutgerinnung beeinträchtigen.","refs":[53,5]}],
  "limit":"Obergrenze 300 mg α-Tocopherol gesamt","bfr":"30 mg †","risk":"Die allgemeine Obergrenze gilt unter anderem bei Gerinnungshemmern, Thrombozytenhemmern oder Störungen der Vitamin-K-Aufnahme nicht.","refs":[53,54,55,56,5]},
 "vitk":{"title":"Vitamin K","group":3,
  "answers":[
   {"grade":"Offen","text":"Schwerer Vitamin-K-Mangel kann zu Blutungen führen. Für gesunde Erwachsene ist keine feste Tagesmenge bekannt, unterhalb derer das geschieht.","refs":[2,149],"at":"EFSA 2017, Abschnitt 5.14, S. 68 · Schätzwert aus Daten zu Vitamin K₁, keine persönliche Blutungsgrenze."},
   {"grade":"Gering","text":"Die Schätzwerte beruhen vor allem auf Daten zu Vitamin K₁.","refs":[150,149]},
   {"grade":"Offen","text":"Einige Studien fanden weniger Knochenbrüche mit Vitamin K. Betrachtet man nur die verlässlicheren Studien, bleibt der Vorteil unsicher. Ein zusätzliches Ziel für Vitamin K₂ bei gesunden Erwachsenen lässt sich daraus nicht ableiten.","refs":[229,57,149],"at":"Die Übersicht von 2019 untersucht verschiedene Vitamin-K-Präparate, vor allem nach den Wechseljahren oder bei Osteoporose. In den methodisch verlässlicheren Studien waren die Ergebnisse auch mit einem fehlenden Unterschied bei klinisch festgestellten Brüchen vereinbar."},
   {"grade":"Offen","text":"Vitamin K hilft, bestimmte Eiweiße zu aktivieren. Daraus allein folgt kein spürbarer Zusatznutzen höherer Mengen bei guter Versorgung.","refs":[2,229,149],"at":"Nordische Empfehlungen 2023 und EFSA 2017, S. 68 · Die Aktivierung von Eiweißen ist ein Messwert. Entscheidend für die Gesundheitsfrage wären etwa weniger Knochenbrüche."},
   {"grade":"Offen","text":"Für Gesunde geben die verfügbaren Daten keine verlässliche Obergrenze für Vitamin K her.","refs":[228,5,57],"at":"Europäische Übersicht, Tabelle 3. Die kontrollierte Untersuchung mit Vitamin K₁ prüfte die Wirkung eines Gerinnungshemmers. Sie zeigt ein Wechselwirkungsrisiko unter Behandlung.","special":"Wenn du Phenprocoumon oder Warfarin nimmst, halte die Vitamin-K-Zufuhr möglichst gleichmäßig. Besprich größere Änderungen mit deiner Praxis."}],
  "limit":"Offen","bfr":"K₁ 80 µg, K₂ 25 µg","risk":"Unter Phenprocoumon oder Warfarin die Zufuhr möglichst gleichmäßig halten und größere Änderungen mit der Praxis abstimmen.","refs":[57,56,5]},
 "b1":{"title":"Vitamin B1 · Thiamin","group":3,
  "answers":[
   {"grade":"Sehr gering","text":"Die historischen Versuche mit stark eingeschränkter Zufuhr umfassten sehr wenige Personen.","refs":[151,152]},
   {"grade":"Moderat","text":"Bei Thiamin spielt der Energieumsatz eine Rolle. Die EFSA gibt ihren Wert pro Megajoule an.","refs":[153,151]},
   {"grade":"Offen","text":"Für ausreichend versorgte Erwachsene ist keine zusätzliche Menge Vitamin B1 zur Vorbeugung von Herz-Kreislauf-Erkrankungen belegt.","refs":[152,139],"at":"Nordische Empfehlungen 2023 · Datenlücken. Die US-Präventionskommission sieht für einzelne Vitamine wie B1 keine ausreichende Grundlage für eine Empfehlung zur Vorbeugung."},
   {"grade":"Offen","text":"Der Körper braucht Vitamin B1, um Energie aus dem Essen zu gewinnen. Dass mehr B1 bei ausreichender Versorgung fitter macht, ist nicht belegt.","refs":[2,152,151],"at":"EFSA · Thiaminbedarf im Verhältnis zum Energieumsatz. Die Herleitung betrifft die normale Funktion."},
   {"grade":"Offen","text":"Für Vitamin B1 fehlen geeignete Daten dazu, ab welcher Menge auf Dauer Schäden auftreten. Hohe Dosen sind damit nicht automatisch sicher.","refs":[5],"at":"Europäische Übersicht, Tabelle 3, S. 4 · Vitamin B1. Es fehlen ausreichende Daten für eine Obergrenze."}],
  "limit":"Offen oral","bfr":"Keine Höchstmenge","risk":"Die begrenzte Aufnahme im Darm erlaubt keine pauschale Sicherheitszusage für hohe Dauerdosen.","refs":[58,56,5]},
 "b2":{"title":"Vitamin B2 · Riboflavin","group":3,
  "answers":[
   {"grade":"Gering","text":"Versuche mit niedriger Zufuhr erlauben keine verlässliche klinische Untergrenze.","refs":[154,155]},
   {"grade":"Moderat","text":"Die EFSA berücksichtigt, ab welcher Zufuhr der Körper vermehrt Riboflavin ausscheidet.","refs":[156,154]},
   {"grade":"Offen","text":"Für eine zusätzliche Menge Vitamin B2 zur Vorbeugung von Herz-Kreislauf-Erkrankungen oder Krebs fehlen verlässliche Belege.","refs":[155,139],"at":"Nordische Empfehlungen 2023 und US-Präventionskommission 2022 · Zufuhrbedarf und vorbeugende Einnahme eines Einzelvitamins sind verschiedene Fragen."},
   {"grade":"Offen","text":"Die Versorgung mit Vitamin B2 lässt sich über Stoffwechselvorgänge abschätzen. Ein gesundheitlicher Vorteil von mehr B2 bei guter Versorgung ist damit nicht belegt.","refs":[155,154],"at":"EFSA · Riboflavin, Ableitung aus Ausscheidung und Enzymaktivität. Ein zusätzlicher Nutzen wurde so nicht gemessen."},
   {"grade":"Offen","text":"Es ist nicht zuverlässig untersucht, wie viel Vitamin B2 bei längerer Einnahme schadet. Eine allgemeine Obergrenze fehlt.","refs":[5],"at":"Europäische Übersicht, Tabelle 3, S. 4 · Für Vitamin B2 reichen die Daten nicht aus."}],
  "limit":"Offen","bfr":"Keine Höchstmenge","risk":"Kurze Untersuchungen mit hohen Mengen beantworten die Frage nach der Langzeitsicherheit nur eingeschränkt.","refs":[59,56,5]},
 "b3":{"title":"Vitamin B3 · Niacin","group":3,
  "answers":[
   {"grade":"Gering","text":"Historische Daten zur Vorbeugung von Pellagra hängen auch von der Zufuhr der Aminosäure Tryptophan ab.","refs":[157,158]},
   {"grade":"Moderat","text":"Niacinäquivalente berücksichtigen die körpereigene Bildung aus Tryptophan.","refs":[159,158]},
   {"grade":"Offen","text":"Eine zusätzliche Niacinmenge zur Vorbeugung ist für gesunde Erwachsene nicht gesichert. Studien mit hohen Arzneidosen beantworten eine andere Frage.","refs":[160,139],"at":"Nordische Empfehlungen 2023 · Niacin in der Ernährung. Die US-Präventionsbewertung gilt für Erwachsene ohne bekannte Mangelerkrankung."},
   {"grade":"Entfällt","text":"Arzneiliche Anwendungen hoher Mengen Nicotinsäure liefern kein Ernährungsziel.","refs":[160,60]},
   {"grade":"Moderat","text":"Für freie Nicotinsäure und Nicotinamid gelten unterschiedliche Obergrenzen.","refs":[60,5]}],
  "limit":"Obergrenze freie Nicotinsäure 10 mg, Nicotinamid 900 mg","bfr":"Nicotinsäure 4 mg, Nicotinamid 160 mg, Inosithexanicotinat 4,4 mg","risk":"Nicotinsäure kann Hautrötung, Brennen und Juckreiz auslösen. Die Form auf dem Etikett beachten. Niacinäquivalente der Nahrung sind für den Vergleich ungeeignet.","refs":[60,61,62,5]},
 "b5":{"title":"Vitamin B5 · Pantothensäure","group":3,
  "answers":[
   {"grade":"Sehr gering","text":"Ein isolierter Mangel ist äußerst selten. Die wenigen Versuche erlauben kaum Rückschlüsse auf den Alltag.","refs":[161]},
   {"grade":"Gering","text":"Der Schätzwert orientiert sich am üblichen Verzehr.","refs":[162,161]},
   {"grade":"Offen","text":"Es fehlen Studien, die bei ausreichender Versorgung eine zusätzliche Menge Pantothensäure zur Vorbeugung begründen.","refs":[2,161,139],"at":"EFSA 2017, Abschnitt 5.6, S. 54–55 · Es gibt nur sehr wenige Daten zur Zufuhr und zu gesundheitlichen Folgen."},
   {"grade":"Offen","text":"Vitamin B5 hilft dem Körper, Nährstoffe zu verarbeiten. Mehr Leistungsfähigkeit durch zusätzliches B5 ist bei guter Versorgung nicht belegt.","refs":[2,161],"at":"EFSA 2017, S. 54–55 · Der Schätzwert beruht auf üblichen Mengen. Ein Leistungsvorteil wurde nicht als Grundlage festgestellt."},
   {"grade":"Offen","text":"Für Pantothensäure fehlen ausreichend gute Daten, um eine langfristige Obergrenze anzugeben.","refs":[5],"at":"Europäische Übersicht, Tabelle 3, S. 4 · Pantothensäure. Eine fehlende Grenze ist kein Sicherheitsnachweis für hohe Mengen."}],
  "limit":"Offen","bfr":"Keine Höchstmenge","risk":"Sehr hohe Mengen können Durchfall und andere Verdauungsbeschwerden verursachen.","refs":[63,64,5]},
 "b6":{"title":"Vitamin B6","group":3,
  "answers":[
   {"grade":"Offen","text":"Bei längerem Mangel kann die Blutbildung leiden. Ab welcher täglichen Zufuhr das bei dir geschieht, ist nicht zuverlässig vorhersagbar.","refs":[2,163,235],"at":"EFSA 2017, Abschnitt 5.10, S. 60–62 · Die Referenz beruht auf einem Maß für die Versorgung. Eine individuelle Mangeldiagnose ist daraus nicht möglich."},
   {"grade":"Moderat","text":"DGE/ÖGE nennen für das Beispiel mit 40 Jahren 1,4 mg für Frauen und 1,6 mg für Männer pro Tag.","refs":[164,163]},
   {"grade":"Moderat","text":"Bei Kombinationen von B-Vitaminen zeigte sich keine klare Senkung von Herzinfarkten oder Gesamtsterblichkeit.","refs":[165]},
   {"grade":"Offen","text":"Mehr Vitamin B6 ist bei guter Versorgung kein belegter Weg zu besserer geistiger Leistung. Für gesunde 40-Jährige fehlt ein entsprechendes Mengenziel.","refs":[247,163,165],"at":"Cochrane · Studien betreffen vor allem ältere Menschen und Kombinationen mehrerer B-Vitamine. Eine Änderung einzelner Messwerte wäre noch kein Nachweis für besseres Denken."},
   {"grade":"Moderat","text":"Für die Obergrenze ist das Risiko einer Schädigung peripherer Nerven entscheidend.","refs":[12,5]}],
  "limit":"Obergrenze 12 mg gesamt","bfr":"0,9 mg","risk":"Die tägliche Gesamtmenge und die Dauer zählen. Vitamin B6 kann gleichzeitig in einem Multivitamin und einem Magnesiumprodukt stecken.","refs":[12,65,13,62,5]},
 "biotin":{"title":"Biotin · B7","group":3,
  "answers":[
   {"grade":"Offen","text":"Starker Biotinmangel kann Hautveränderungen und Haarausfall verursachen. Solche Beschwerden haben viele mögliche Ursachen. Eine feste Untergrenze pro Tag fehlt.","refs":[2,166],"at":"EFSA 2017, Abschnitt 5.1, S. 48–49, und US-Gesundheitsinstitute · Ein ausgeprägter Mangel ist bei üblicher Ernährung selten."},
   {"grade":"Gering","text":"Für Erwachsene gilt bei DGE/ÖGE ein Schätzwert von 40 µg am Tag.","refs":[167,166]},
   {"grade":"Offen","text":"Für Gesunde ist keine zusätzliche Biotinmenge belegt, die Hautproblemen oder Haarausfall vorbeugt.","refs":[166,168],"at":"US-Gesundheitsinstitute · Abschnitt zu Haut, Haaren und Nägeln. Berichte bei Mangel lassen sich nicht auf gut Versorgte übertragen."},
   {"grade":"Sehr gering","text":"Aussagen zu schöneren Haaren und Nägeln beruhen überwiegend auf kleinen Fallserien.","refs":[168]},
   {"grade":"Moderat","text":"Für die langfristige Verträglichkeit fehlt eine Obergrenze. Bei hohen Dosen ist besondere Vorsicht vor Untersuchungen nötig.","refs":[5,67,8,66]}],
  "limit":"Offen für Toxizität","bfr":"Keine Höchstmenge","risk":"Auf die Einheit achten. 5 mg entsprechen 5.000 µg. Hoch dosiertes Biotin bei einem Praxisbesuch angeben.","refs":[66,8,67,38,5]},
 "folate":{"title":"Folat · B9","group":3,
  "answers":[
   {"grade":"Offen","text":"Folat wird für die Blutbildung gebraucht. Die Vorräte im Körper und die Dauer einer niedrigen Zufuhr beeinflussen, wann Beschwerden auftreten.","refs":[169,170],"at":"EFSA · Folat, Ableitung der Referenzwerte aus dem Versorgungszustand. Ein einzelner Ernährungstag reicht für diese Frage nicht aus."},
   {"grade":"Moderat","text":"Die Referenzen verwenden Folatäquivalente, weil der Körper unterschiedliche Formen verschieden gut aufnimmt.","refs":[171,170]},
   {"grade":"Moderat","text":"Eine pauschale Zusatzdosis zur Infarktvorbeugung ist nicht belegt. Bei Kinderwunsch gelten eigene Empfehlungen.","refs":[165,171]},
   {"grade":"Offen","text":"Bei guter Versorgung ist für eine bessere geistige Leistung keine zusätzliche Folatmenge belegt. Bei Kinderwunsch gilt eine eigene Empfehlung.","refs":[247,169,165],"at":"Cochrane · Häufig wurden mehrere B-Vitamine zusammen bei älteren Erwachsenen untersucht. Die Vorsorge vor und zu Beginn der Schwangerschaft hat ein anderes Ziel."},
   {"grade":"Moderat","text":"Nur die erfassten zugesetzten Formen zählen zur Obergrenze.","refs":[68,5]}],
  "limit":"Obergrenze 1.000 µg aus zugesetzter Folsäure und den erfassten 5-MTHF-Salzen. Natürliches Folat ausgenommen","bfr":"200 µg Folsäure","risk":"Viel Folsäure kann Anzeichen eines B12-Mangels verdecken, während die Nerven weiter Schaden nehmen.","refs":[68,69,70,71,64,5]},
 "b12":{"title":"Vitamin B12","group":3,
  "answers":[
   {"grade":"Sehr gering","text":"Historische Daten zur Blutbildung klären nicht hinreichend, welche Menge auch das Nervensystem schützt.","refs":[172,173]},
   {"grade":"Gering","text":"Für Erwachsene schätzen DGE/ÖGE und EFSA 4 µg täglich. Die US-Empfehlung von 2,4 µg beruht auf einer anderen Ableitung.","refs":[73,172,75]},
   {"grade":"Moderat","text":"Bei veganer Ernährung empfiehlt die DGE eine dauerhafte B12-Ergänzung. Die allgemeine Herz-Kreislauf-Prävention ist eine andere Frage.","refs":[72,165,73]},
   {"grade":"Moderat","text":"Ohne manifesten Mangel zeigte sich durch Ergänzung kein überzeugender Vorteil für die geistige Leistungsfähigkeit.","refs":[174]},
   {"grade":"Offen","text":"Für Vitamin B12 allein ließ sich keine schädliche Tagesmenge bestimmen. Das ist keine Garantie für beliebig hohe Dosen. Eine notwendige Ergänzung bleibt wichtig.","refs":[5,70,231,73],"at":"Europäische Übersicht, Tabelle 3, S. 4 · Für B12 allein ließ sich kein eindeutiger Schaden als Grundlage für eine Obergrenze feststellen.","study":"bproof"}],
  "limit":"Offen für eine Obergrenze","bfr":"25 µg","risk":"Das bekannte Risiko bei oraler Einnahme ist gering. Die langfristige Sicherheit beliebig hoher Mengen ist damit nicht geklärt.","refs":[72,73,74,70,64,5]},
 "vitc":{"title":"Vitamin C","group":3,
  "answers":[
   {"grade":"Gering","text":"Kleine historische Versuche zur Vermeidung von Skorbut beantworten die Frage nach einer ausreichenden Alltagszufuhr nur teilweise.","refs":[175,76]},
   {"grade":"Moderat","text":"Die Referenzen berücksichtigen Verluste. Für Rauchende gelten bei der DGE andere Mengen als für Nichtrauchende.","refs":[176,177]},
   {"grade":"Moderat","text":"Regelmäßige Präparate verhinderten Erkältungen in der Allgemeinbevölkerung kaum.","refs":[178]},
   {"grade":"Moderat","text":"Bei regelmäßiger Einnahme waren Erkältungen im Mittel etwas kürzer. Das ist eine andere Frage als die Häufigkeit.","refs":[178,179]},
   {"grade":"Moderat","text":"Nordamerika begründet die Obergrenze vor allem mit Magen-Darm-Beschwerden.","refs":[5,75,76]}],
  "limit":"EU offen, USA/Kanada Obergrenze 2.000 mg gesamt","bfr":"250 mg","risk":"Hohe Dosen können Durchfall begünstigen. Bei Männern fanden Beobachtungsstudien auch einen Zusammenhang mit Nierensteinen.","refs":[75,76,77,38,5]},
 "choline":{"title":"Cholin","group":3,
  "answers":[
   {"grade":"Gering","text":"Unter sehr cholinarmer Versuchskost traten bei einem Teil der Teilnehmenden Leber- oder Muskelschäden auf.","refs":[180,78]},
   {"grade":"Gering","text":"Die EFSA stützt sich auf beobachtete Aufnahme und Versuche, in denen nach einer Einschränkung wieder Cholin zugeführt wurde.","refs":[181,182]},
   {"grade":"Offen","text":"Zu wenig Cholin kann die Leber schädigen. Eine höhere Zufuhr zur Vorbeugung von Herz-Kreislauf-Erkrankungen lässt sich daraus nicht ableiten.","refs":[180,249,182,78],"at":"Die Ernährungsstudie untersuchte eine sehr cholinarme Kost. In der Übersicht zu Beobachtungsstudien war die Cholinzufuhr nicht klar mit dem erstmaligen Auftreten von Herz-Kreislauf-Erkrankungen verbunden."},
   {"grade":"Offen","text":"Ein kleiner Versuch fand durch zusätzliches Cholin keine bessere geistige oder körperliche Leistung. Für ein allgemeines Urteil reicht das nicht aus.","refs":[234,78,182],"at":"13 Männer wurden unter körperlicher Belastung untersucht. Die Ergebnisse erlauben keine Aussage über einen langfristigen Nutzen bei allen Gesunden."},
   {"grade":"Gering","text":"Bei der nordamerikanischen Obergrenze spielen Blutdruckabfall und Körpergeruch eine Rolle.","refs":[78,75]}],
  "limit":"EU offen, USA/Kanada Obergrenze 3.500 mg gesamt","bfr":"–","risk":"Hohe Mengen können unter anderem Schwitzen und fischartigen Körpergeruch verursachen.","refs":[78,75]},
 "calcium":{"title":"Calcium","group":4,
  "answers":[
   {"grade":"Offen","text":"Bei längerem Calciummangel kann der Körper Calcium aus den Knochen lösen. Wann das zu Beschwerden führt, hängt auch von der Vitamin-D-Versorgung ab.","refs":[2,183,184],"at":"EFSA 2017, Abschnitt 4.1, S. 25–26 · Die Referenz beruht auf der Calciumbilanz. Die Daten zur Knochengesundheit erlauben keine feste persönliche Mangelschwelle."},
   {"grade":"Moderat","text":"Die Werte für Erwachsene stützen sich unter anderem auf Untersuchungen zur Aufnahme und zu Verlusten.","refs":[184,183]},
   {"grade":"Moderat","marked":true,"text":"In Studien mit überwiegend älteren Erwachsenen verhinderte zusätzliches Calcium allein kaum oder gar keine Knochenbrüche.","refs":[143],"at":"Übersicht 2026 · Moderate Sicherheit für das Ergebnis zu Knochenbrüchen insgesamt. Eine individuell notwendige Behandlung ist eine andere Frage."},
   {"grade":"Offen","text":"Bei unter 35-Jährigen nahm die Knochendichte in einigen Studien mit mehr Calcium zu. Ob gut versorgte 40-Jährige von einer Extragabe profitieren, bleibt unklar.","refs":[246,183,143],"at":"Die Studien bei Jüngeren messen die Knochenmasse. Die Übersicht zu Brüchen betrifft vor allem ältere Menschen. Alter und untersuchtes Ergebnis unterscheiden sich."},
   {"grade":"Moderat","text":"In die Obergrenze gehen Präparate, normale und angereicherte Lebensmittel ein.","refs":[5,2]}],
  "limit":"Obergrenze 2.500 mg gesamt","bfr":"500 mg","risk":"Unter einer Kombination von Calcium und Vitamin D traten in einer großen Studie nach der Menopause häufiger Harnsteine auf.","refs":[79,80,81,5,2]},
 "magnesium":{"title":"Magnesium","group":4,
  "answers":[
   {"grade":"Offen","text":"Ein Magnesiummangel hängt oft mit Erkrankungen oder Medikamenten zusammen. Wadenkrämpfe allein sagen nicht, wie viel Magnesium dir fehlt.","refs":[2,185,14],"at":"Nordische Empfehlungen 2023 · Risikogruppen. EFSA 2017, Abschnitt 4.7, S. 33–34 · Übliche Zufuhr und Bilanzstudien liefern keine individuelle Symptomgrenze."},
   {"grade":"Gering","text":"Die Schätzwerte orientieren sich unter anderem an beobachteten Verzehrmengen.","refs":[186,185]},
   {"grade":"Gering","text":"Studien zu Blutdruck und Zuckerstoffwechsel ergeben keine allgemeine Zusatzdosis zur Vorbeugung.","refs":[185]},
   {"grade":"Gering","text":"Bei guter Versorgung ist ein verlässlicher Vorteil für Kraft oder Ausdauer durch zusätzliche Einnahme nicht belegt.","refs":[187,188]},
   {"grade":"Moderat","text":"Die Obergrenze betrifft bestimmte Magnesiumverbindungen aus Präparaten, Wasser und Anreicherung.","refs":[5,14]}],
  "limit":"Obergrenze 250 mg aus leicht löslichen Salzen und Verbindungen wie Magnesiumoxid in Präparaten, Wasser und Zusätzen. Natürliches Magnesium in Lebensmitteln zählt hier nicht mit.","bfr":"250 mg, auf mindestens zwei Portionen verteilen","risk":"Nicht aufgenommene Salze binden Wasser im Darm und können Durchfall auslösen. Bei eingeschränkter Nierenfunktion ist besondere Vorsicht nötig.","refs":[5,14,82,81]},
 "phosphorus":{"title":"Phosphor","group":4,
  "answers":[
   {"grade":"Offen","text":"Bei Gesunden ist ein Phosphormangel durch die Ernährung selten. Auch Krankheiten und Verschiebungen im Körper können die Versorgung verändern.","refs":[2,189],"at":"Nordische Empfehlungen 2023 · Mangel und Risikogruppen. EFSA 2017, Abschnitt 4.10, S. 37–38."},
   {"grade":"Gering","text":"Beim Schätzwert berücksichtigt die DGE das Verhältnis von Calcium zu Phosphor im Körper.","refs":[190,191]},
   {"grade":"Offen","text":"Für eine zusätzliche Phosphormenge zum Schutz vor Krankheiten fehlen belastbare Belege. Die Sicherheitsbewertung von Phosphaten beantwortet eine andere Frage.","refs":[2,189,83],"at":"EFSA 2017, Abschnitt 4.10, S. 37–38 · Verhältnis zu Calcium. Das Gutachten zu Phosphaten prüft die Verträglichkeit der Aufnahme."},
   {"grade":"Offen","text":"Phosphor ist Teil des Knochens. Das bedeutet noch nicht, dass die Knochen bei ausreichender Versorgung durch mehr Phosphor stabiler werden.","refs":[2,189],"at":"EFSA 2017, S. 37–38 · Zur Schätzung dient auch das Verhältnis von Calcium und Phosphor im Körper. Ein zusätzlicher Nutzen wurde so nicht geprüft."},
   {"grade":"Gering","text":"Die EFSA bewertet Phosphate nach der Menge elementaren Phosphors aus allen Quellen.","refs":[5,7,83]}],
  "limit":"ADI für Phosphate · 40 mg Phosphor/kg Körpergewicht insgesamt, keine Obergrenze","bfr":"Kein Zusatz","risk":"Phosphat aus Zusätzen ist oft gut verfügbar. Der ADI gilt bei mäßig bis stark eingeschränkter Nierenfunktion nicht.","refs":[7,83,81,5]},
 "iron":{"title":"Eisen","group":5,
  "answers":[
   {"grade":"Offen","text":"Wie lange deine Eisenspeicher reichen, hängt unter anderem von Blutverlusten und der Aufnahme im Darm ab. Aus einer Tagesmenge lässt sich der Zeitpunkt eines Mangels nicht vorhersagen.","refs":[2,192,193],"at":"DGE · Eisenverluste und Verfügbarkeit. EFSA 2017, Abschnitt 4.6, S. 31–33 · Die Höhe der Verluste unterscheidet sich stark."},
   {"grade":"Moderat","text":"Bei Erwachsenen unterscheiden sich die Referenzen unter anderem nach Menstruation und Menopause.","refs":[194,193]},
   {"grade":"Offen","text":"Bei Müdigkeit und niedrigen Eisenspeichern kann Eisen helfen. Für gesunde Menschen mit ausreichenden Speichern ergibt sich daraus keine vorbeugende Zusatzmenge.","refs":[238,193,192],"at":"Vaucher und Kollegen · Untersucht wurden menstruierende Frauen mit Müdigkeit und niedrigen Eisenspeichern ohne Blutarmut. Die Studie betraf die Behandlung von Beschwerden."},
   {"grade":"Moderat","text":"Bei Eisenmangel ohne Anämie berichteten Teilnehmende weniger Müdigkeit. Messbare körperliche Leistung verbesserte sich weniger eindeutig.","refs":[195]},
   {"grade":"Gering","text":"Die EFSA benennt eine als sicher bewertete Aufnahme. Wie schnell das Risiko darüber steigt, bleibt offen.","refs":[84,5]}],
  "limit":"40 mg insgesamt als sicher bewertet, keine Obergrenze","bfr":"6 mg †","risk":"Präparate können Übelkeit, Bauchschmerzen und Verstopfung verursachen. Bei einer Eisenspeicherkrankheit gelten besondere Risiken.","refs":[84,85,80,86,5]},
 "iodine":{"title":"Jod","group":5,
  "answers":[
   {"grade":"Offen","text":"Ein länger anhaltender Mangel kann die Schilddrüse vergrößern. Welche Tagesmenge für dich persönlich zu wenig ist, lässt sich daraus nicht ableiten.","refs":[2,196,40],"at":"EFSA 2017, Abschnitt 4.5, S. 30–31 · Beobachtungen zur Häufigkeit von Schilddrüsenvergrößerungen in Gruppen."},
   {"grade":"Moderat","text":"Für gesunde Erwachsene außerhalb von Schwangerschaft und Stillzeit empfehlen DGE/ÖGE 150 µg Jod pro Tag. Die EFSA nennt dieselbe Menge als Schätzwert für eine angemessene Zufuhr.","refs":[40,221]},
   {"grade":"Moderat","text":"Wer Salz verwendet, kann mit Jodsalz zur Versorgung beitragen, ohne die Salzmenge zu erhöhen.","refs":[196,87]},
   {"grade":"Offen","text":"Wenn die Schilddrüse normal arbeitet und du genug Jod aufnimmst, ist kein zusätzlicher Vorteil höherer Mengen belegt.","refs":[196,87],"at":"Nordische Empfehlungen 2023 und Bundesinstitut für Risikobewertung · Versorgung und mögliche Folgen hoher Zufuhr unterscheiden sich je nach Ausgangslage."},
   {"grade":"Moderat","text":"Der frühere deutsche Wert von 500 µg pro Tag steht noch in älteren Hinweisen. Laut BfR orientieren sich DGE und ÖGE seit 2025 an der europäischen Obergrenze von 600 µg für Erwachsene.","refs":[5,87,89]}],
  "limit":"Obergrenze 600 µg gesamt für Erwachsene","bfr":"100 µg","risk":"Ein abrupter Überschuss kann bei Schilddrüsenautonomie eine Überfunktion auslösen. Algenprodukte können sehr unterschiedliche Mengen enthalten.","refs":[87,88,89,86,5,40]},
 "zinc":{"title":"Zink","group":5,
  "answers":[
   {"grade":"Offen","text":"Phytat aus Lebensmitteln bindet Zink und erschwert die Aufnahme. Selbst die gleiche Zinkmenge kann deshalb unterschiedlich gut zur Versorgung beitragen.","refs":[2,197,90],"at":"EFSA 2017, Abschnitt 4.13, S. 41–43 · Das Modell berücksichtigt unterschiedliche Phytatmengen. Es gibt keine einheitliche persönliche Mangelschwelle."},
   {"grade":"Moderat","text":"Phytat bindet Zink. Bei phytatreicher Kost liegen die DGE/ÖGE-Werte deshalb höher.","refs":[198,197]},
   {"grade":"Gering","text":"Vorbeugend eingenommenes Zink verhindert Erkältungen wohl kaum.","refs":[199]},
   {"grade":"Gering","text":"Studien zur Dauer einer bereits bestehenden Erkältung liefern kein Ziel für den Alltag.","refs":[199,90]},
   {"grade":"Moderat","text":"Anhaltend hohe Mengen können die Aufnahme von Kupfer hemmen.","refs":[5,90]}],
  "limit":"Obergrenze 25 mg gesamt","bfr":"6,5 mg","risk":"Bei längerer Einnahme hoch dosierter Präparate kann ein Kupfermangel entstehen. Auch Zink aus Kombinationsprodukten berücksichtigen.","refs":[90,91,92,5]},
 "selenium":{"title":"Selen","group":5,
  "answers":[
   {"grade":"Offen","text":"Erfahrungen aus Regionen mit sehr wenig Selen in den Böden zeigen mögliche Mangelfolgen. Eine auf alle übertragbare Untergrenze pro Tag ergibt sich daraus nicht.","refs":[2,200],"at":"Nordische Empfehlungen 2023 · Risikogruppen. EFSA 2017, Abschnitt 4.12, S. 40–41 · Die Ableitung stützt sich auf ein selenhaltiges Eiweiß im Blut."},
   {"grade":"Gering","text":"Die Referenzwerke unterscheiden sich darin, wie sie den Bedarf anhand der Funktion selenhaltiger Proteine abschätzen.","refs":[201,200]},
   {"grade":"Hoch","marked":true,"text":"In Studien mit geringem Verzerrungsrisiko sank die Zahl neuer Krebserkrankungen durch zusätzliche Einnahme nicht.","refs":[202],"at":"Cochrane · Hohe Sicherheit für die Zahl aller neuen Krebserkrankungen in drei Studien mit geringem Verzerrungsrisiko. Für einzelne Krebsarten kann die Sicherheit abweichen."},
   {"grade":"Offen","text":"Bei normaler Schilddrüsenfunktion änderte zusätzliches Selen einzelne Messwerte geringfügig. Die Ergebnisse zur Immunabwehr waren uneinheitlich. Ob gut Versorgte dadurch gesünder bleiben, ist offen.","refs":[233,232,200],"at":"Die dänische Studie untersuchte 60- bis 74-Jährige. Die Übersicht zu neun Studien fand unterschiedliche Effekte auf die Immunabwehr. Aus den Messwerten lässt sich keine Menge ableiten, die zuverlässig vor Infekten schützt."},
   {"grade":"Moderat","text":"Bei der Ableitung der europäischen Obergrenze spielte Haarausfall eine zentrale Rolle.","refs":[93,5]}],
  "limit":"Obergrenze 255 µg gesamt","bfr":"40 µg","risk":"Chronisch hohe Mengen können unter anderem Haarausfall und brüchige Nägel verursachen.","refs":[93,94,92,5]},
 "copper":{"title":"Kupfer","group":5,
  "answers":[
   {"grade":"Offen","text":"Viel Zink aus Präparaten kann die Aufnahme von Kupfer behindern. Ob ein Mangel entsteht, hängt daher auch von der übrigen Zufuhr ab.","refs":[2,203,90],"at":"US-Gesundheitsinstitute · Wechselwirkung mit Zink. EFSA 2017, Abschnitt 4.3, S. 27–28 · Die Daten liefern keine feste persönliche Mangelgrenze."},
   {"grade":"Gering","text":"DGE/ÖGE geben einen Schätzbereich an. Andere Referenzwerke leiten einen einzelnen Wert ab.","refs":[204,203]},
   {"grade":"Offen","text":"Für mehr Kupfer zum Schutz vor Herz-Kreislauf-Erkrankungen oder Krebs fehlt ein verlässlicher Zielwert.","refs":[2,203,139],"at":"EFSA 2017, S. 27 · Aus den untersuchten Zusammenhängen mit Herz-Kreislauf-Erkrankungen und Krebs ließ sich kein Referenzwert ableiten."},
   {"grade":"Offen","text":"Mehrere Enzyme brauchen Kupfer. Ob sie bei ausreichender Versorgung durch zusätzliches Kupfer besser arbeiten und dir das hilft, ist nicht geklärt.","refs":[2,203],"at":"EFSA 2017, S. 27–28 · Grenzen der Bilanzstudien und Messgrößen für die Kupferversorgung."},
   {"grade":"Moderat","text":"Die EFSA berücksichtigt bei ihrer gewichtsbezogenen Bewertung, wie viel Kupfer im Körper verbleibt.","refs":[5,95]}],
  "limit":"Obergrenze 5 mg insgesamt (2003) und ADI 0,07 mg/kg Körpergewicht (2023)","bfr":"1 mg für Erwachsene","risk":"Bei anhaltendem Überschuss kann sich Kupfer in der Leber anreichern. Die verschiedenen Sicherheitswerte sind alternative Bewertungen und werden nicht addiert.","refs":[95,96,92,5]},
 "manganese":{"title":"Mangan","group":5,
  "answers":[
   {"grade":"Sehr gering","text":"Kleine Versuche mit stark eingeschränkter Zufuhr reichen für eine individuelle Untergrenze nicht aus.","refs":[205]},
   {"grade":"Gering","text":"Die Schätzungen beruhen unter anderem auf dem üblichen Verzehr.","refs":[204,205]},
   {"grade":"Offen","text":"Es fehlen geeignete Studien dazu, ob eine bestimmte zusätzliche Manganmenge bei Gesunden Krankheiten verhindert.","refs":[2,205],"at":"EFSA 2017, Abschnitt 4.8, S. 35–36 · Beobachtete Verzehrsmengen erlauben keine Aussage zur Krankheitsvorbeugung."},
   {"grade":"Offen","text":"Mangan ist an Stoffwechselvorgängen beteiligt. Der übliche Verzehr zeigt nicht, ob mehr Mangan diese Funktionen verbessert.","refs":[2,205],"at":"EFSA 2017, S. 35–36 · Der Schätzwert beruht auf beobachteten Mengen. Ob sich dadurch eine Körperfunktion zusätzlich verbessern lässt, wurde so nicht untersucht."},
   {"grade":"Gering","text":"Die EFSA orientiert sich an hohen üblichen Verzehrmengen. Der Verlauf des Risikos bei höheren Mengen ist unklar.","refs":[97,5]}],
  "limit":"8 mg insgesamt als sicher bewertet, keine Obergrenze","bfr":"0,5 mg †","risk":"Hohe Expositionen können das Nervensystem schädigen. Erkenntnisse aus dem Einatmen lassen sich nicht direkt auf Präparate übertragen.","refs":[97,98,5]},
 "molybdenum":{"title":"Molybdän","group":5,
  "answers":[
   {"grade":"Sehr gering","text":"Die wenigen Berichte zu Mangel betreffen vor allem spezielle Formen künstlicher Ernährung.","refs":[206,100]},
   {"grade":"Gering","text":"Für die Schätzwerte liegen nur wenige Untersuchungen am Menschen vor.","refs":[204,206]},
   {"grade":"Offen","text":"Für eine bestimmte Molybdänmenge zur Vorbeugung von Krankheiten fehlen geeignete Daten.","refs":[2,206],"at":"EFSA 2017, Abschnitt 4.9, S. 36–37 · Für die Ableitung lagen keine nutzbaren Daten zu gesundheitlichen Folgen verschiedener Mengen vor."},
   {"grade":"Offen","text":"Einige Enzyme brauchen Molybdän. Wie viel zusätzlich bei guter Versorgung einen Vorteil bringt, ist nicht belegt.","refs":[2,206],"at":"EFSA 2017, S. 36–37 · Die wenigen Bilanzstudien untersuchen Aufnahme und Ausscheidung, keine Leistungssteigerung."},
   {"grade":"Gering","text":"Die Obergrenze stützt sich wesentlich auf Tierversuche.","refs":[5,99]}],
  "limit":"Obergrenze 600 µg gesamt","bfr":"80 µg","risk":"Befunde aus Tierstudien zur Fortpflanzung und Entwicklung lassen sich nur eingeschränkt auf Menschen übertragen.","refs":[99,100,98,5]},
 "chromium":{"title":"Chrom(III)","group":5,
  "answers":[
   {"grade":"Offen","text":"Ob gesunde Menschen Chrom aus der Nahrung zwingend brauchen, ist ungeklärt. Für sie ist keine zuverlässige Mangelschwelle belegt.","refs":[239,102,207],"at":"EFSA 2014 · Zusammenfassung. Berichte bei künstlicher Ernährung über eine Vene lassen sich nicht auf gesunde Erwachsene übertragen."},
   {"grade":"Offen","text":"DGE und ÖGE nennen 30 bis 100 µg pro Tag als Schätzbereich. Die EFSA konnte keinen Bedarf ableiten. Ich bewerte deshalb nicht, ob deine Zufuhr den Bedarf deckt.","refs":[204,239,207,102],"at":"DGE und ÖGE · Schätzbereich für Jugendliche und Erwachsene. EFSA 2014 und nordische Empfehlungen 2023 · Ein notwendiger Bedarf ist für Gesunde nicht gesichert."},
   {"grade":"Offen","text":"Ein Versuch bei Menschen mit erhöhtem Diabetesrisiko zeigte keinen klaren Vorteil zusätzlicher Chromgaben für den Zuckerstoffwechsel. Ein Ziel zur Vorbeugung bei Gesunden bleibt offen.","refs":[248,207,101],"at":"Die Studie prüfte vor allem die Reaktion auf Zucker und Insulin. Ob bei Gesunden langfristig weniger Menschen an Diabetes erkranken, beantwortet sie nicht."},
   {"grade":"Gering","text":"Studien zu Gewicht und Zuckerstoffwechsel begründen keine allgemeine Zusatzmenge.","refs":[101,207]},
   {"grade":"Gering","text":"Zur Sicherheit von dreiwertigem Chrom gibt es eine Bewertung aus Tierversuchen. Für die Ernährung lässt sich daraus keine verlässliche Obergrenze für Menschen ableiten.","refs":[250,251,5,102],"at":"Die EFSA bewertete 2014 die langfristige Belastung über Lebensmittel und Trinkwasser anhand von Tierversuchen. Der toxikologische Richtwert hat einen anderen Zweck als eine Obergrenze für einen Nährstoff oder der BfR-Vorschlag pro Produkt."}],
  "limit":"Keine ernährungsbezogene Obergrenze für Chrom(III)","bfr":"60 µg","risk":"Bei Insulin oder blutzuckersenkenden Arzneien können Wechselwirkungen auftreten. Diese Angaben betreffen ausschließlich dreiwertiges Chrom.","refs":[101,102,98,5]},
 "fluoride":{"title":"Fluorid","group":5,
  "answers":[
   {"grade":"Entfällt","text":"Karies hat viele Ursachen und ist kein spezifisches Mangelsyndrom.","refs":[208,104]},
   {"grade":"Entfällt","text":"Der DGE-Richtwert dient der Kariesvorbeugung. Der Wert für Männer liegt über der neueren sicheren Aufnahme der EFSA.","refs":[104,103,5]},
   {"grade":"Gering","text":"Für eine exakte Menge über die Ernährung ist die Evidenz begrenzt. Auch die lokale Wirkung an den Zähnen zählt.","refs":[208,104]},
   {"grade":"Entfällt","text":"Es gibt kein zusätzliches Funktionsziel für Erwachsene.","refs":[208]},
   {"grade":"Gering","text":"Die EFSA berücksichtigt alle aufgenommenen Quellen einschließlich verschluckter Zahnpflegemittel.","refs":[103,5]}],
  "limit":"3,3 mg insgesamt als sicher bewertet, keine Obergrenze für Erwachsene","bfr":"Kein Zusatz †","risk":"Der DGE-Richtwert für Männer von 3,5 mg und der EFSA-Sicherheitswert von 3,3 mg haben unterschiedliche Zwecke. Aus dem Abstand lässt sich keine Menge zum Ergänzen ableiten.","refs":[103,104,86,5]}
}

const knowledgeAminos=[
 [
  "Histidin",
  10,
  11,
  14
 ],
 [
  "Isoleucin",
  20,
  15,
  19
 ],
 [
  "Leucin",
  39,
  34,
  42
 ],
 [
  "Lysin",
  30,
  31,
  38
 ],
 [
  "Methionin + Cystein",
  15,
  15,
  19
 ],
 [
  "Phenylalanin + Tyrosin",
  25,
  27,
  33
 ],
 [
  "Threonin",
  15,
  16,
  20
 ],
 [
  "Tryptophan",
  4,
  4,
  5
 ],
 [
  "Valin",
  26,
  19,
  24
 ]
]

const aminoAnswers=[
 {
  "grade": "Offen",
  "text": "Für jede Position fehlt eine präzise individuelle Mangelschwelle. Ist eine Aminosäure knapp, kann sie die Bildung von Protein begrenzen.",
  "refs": [
   209,
   211
  ]
 },
 {
  "grade": "Gering",
  "text": "Die Schätzungen beruhen unter anderem auf Bilanzstudien. Das Institute of Medicine (IOM) überträgt Annahmen zur Streuung des Proteinbedarfs auf die einzelnen Aminosäuren.",
  "refs": [
   209,
   210,
   211,
   212
  ]
 },
 {
  "grade": "Offen",
  "text": "Für keine der Positionen ist ein höherer isolierter Verzehr als allgemeiner Schutz vor chronischen Krankheiten gesichert.",
  "refs": [
   209,
   211,
   108
  ]
 },
 {
  "grade": "Gering",
  "text": "Für isoliertes Leucin ist bei Trainierenden mit bereits ausreichender Proteinzufuhr ein zusätzlicher langfristiger Vorteil für Kraft und Muskelmasse unklar.",
  "refs": [
   214,
   215,
   108
  ]
 },
 {
  "grade": "Offen",
  "text": "Das Institute of Medicine (IOM) hat keine allgemeinen Obergrenzen für diese neun Positionen festgelegt. Die Sicherheit konzentrierter Einzelstoffe lässt sich aus dem Gesamtproteinwert nicht ableiten.",
  "refs": [
   211,
   212
  ]
 }
]

const knowledgeStudies=[
 {
  "ids": [
   "vita"
  ],
  "id": "atbc",
  "hint": "Hoch dosiertes β-Carotin und Lungenkrebs bei Rauchern.",
  "title": "β-Carotin · ATBC",
  "design": "Randomisierte Studie an 29.133 rauchenden Männern zwischen 50 und 69 Jahren. Die Gruppen mit β-Carotin bekamen fünf bis acht Jahre lang täglich 20 mg.",
  "result": "Lungenkrebs trat mit β-Carotin relativ 18 % häufiger auf (95%-Konfidenzintervall 3 bis 36 %).",
  "scope": "Das Ergebnis betrifft ein hoch dosiertes Präparat bei Rauchern. Es spricht nicht gegen carotinhaltiges Gemüse.",
  "refs": [
   46,
   44
  ]
 },
 {
  "ids": [
   "vite"
  ],
  "id": "select",
  "hint": "Was wurde zu Prostatakrebs bei Männern beobachtet?",
  "title": "Vitamin E · SELECT",
  "design": "Ältere Männer erhielten täglich 400 I.E. synthetisches Vitamin E oder Placebo. Hier geht es um die Gruppen ohne zusätzliches Selen.",
  "result": "Unter Vitamin E traten rund 1,6 zusätzliche Fälle von Prostatakrebs je 1.000 Personenjahre auf (HR 1,17, 99%-KI 1,004–1,36).",
  "scope": "Die Dosis und die untersuchte Gruppe sind wichtig. Für Vitamin E in üblicher Kost beantwortet der Vergleich die Frage nicht.",
  "refs": [
   55,
   53,
   56
  ]
 },
 {
  "ids": [
   "vitd"
  ],
  "id": "sanders",
  "hint": "Eine hohe Einzeldosis und Stürze bei älteren Frauen.",
  "title": "Vitamin D₃ als Jahresgabe · Sanders",
  "design": "2.256 Frauen ab 70 mit erhöhtem Frakturrisiko erhielten einmal jährlich 12.500 µg (500.000 I.E.) oder Placebo.",
  "result": "Je 100 Personenjahre wurden 83,4 gegenüber 72,7 Stürzen beobachtet (Ratenverhältnis 1,15, 95%-KI 1,02–1,30).",
  "scope": "Eine Jahresgabe erzeugt andere Spitzen als kleine tägliche Mengen. Der Tagesdurchschnitt verdeckt diesen Unterschied.",
  "refs": [
   50
  ]
 },
 {
  "ids": [
   "vitd"
  ],
  "id": "burt",
  "hint": "Welche Rolle spielt die Tagesmenge für die Knochendichte?",
  "title": "Tägliches Vitamin D₃ · Burt",
  "design": "311 gesunde Personen von 55 bis 70 Jahren erhielten drei Jahre lang täglich 10, 100 oder 250 µg (400, 4.000 oder 10.000 I.E.).",
  "result": "Die volumetrische Knochendichte an der Speiche sank im Mittel um 1,2 %, 2,4 % und 3,5 % in dieser Reihenfolge.",
  "scope": "Die Studie verglich die Knochendichte. Wie häufig Knochen brachen, lässt sich daraus nicht ableiten.",
  "refs": [
   49,
   48
  ]
 },
 {
  "ids": [
   "calcium",
   "vitd"
  ],
  "id": "whi",
  "hint": "Harnsteine bei Frauen nach den Wechseljahren.",
  "title": "Calcium und Vitamin D₃ · WHI",
  "design": "36.282 Frauen nach der Menopause erhielten zusätzlich täglich 1.000 mg Calcium und 10 µg Vitamin D₃ (400 I.E.) oder Placebo.",
  "result": "Über durchschnittlich sieben Jahre berichteten 449 von 18.176 gegenüber 381 von 18.106 Frauen Harnsteine. Das sind rund vier zusätzliche Fälle pro 1.000 Frauen (HR 1,17, 95%-KI 1,02–1,34).",
  "scope": "Die Kombination erlaubt keine sichere Zuordnung zu einem der beiden Stoffe.",
  "refs": [
   79,
   48
  ]
 },
 {
  "ids": [
   "epa"
  ],
  "id": "gencer",
  "hint": "Vorhofflimmern bei unterschiedlichen Mengen.",
  "title": "Marine Omega-3-Präparate · Gencer",
  "design": "Eine Metaanalyse von sieben randomisierten Langzeitstudien untersuchte verschiedene Präparate, häufig bei erhöhtem Herz-Kreislauf-Risiko.",
  "result": "Mit Präparaten trat häufiger Vorhofflimmern auf (HR 1,25, 95%-KI 1,07–1,46). In Studien mit mehr als 1 g pro Tag war der Zusammenhang stärker.",
  "scope": "Der Dosisvergleich zwischen Studien liefert keine persönliche Grenze für ein bestimmtes Produkt.",
  "refs": [
   35,
   33,
   34
  ]
 },
 {
  "ids": [
   "folate",
   "b12"
  ],
  "id": "bproof",
  "hint": "Was lässt sich aus einem Kombinationspräparat ableiten?",
  "title": "Folsäure und Vitamin B12 · B-PROOF",
  "design": "Nachbeobachtung einer ausgewählten Gruppe älterer Menschen. In der Studie erhielt eine Gruppe zwei bis drei Jahre zusätzlich täglich 400 µg Folsäure und 500 µg B12.",
  "result": "In der Gruppe mit beiden Vitaminen erkrankten 43 Menschen an Darmkrebs (3,4 %), in der Vergleichsgruppe 25 (2,0 %).",
  "scope": "Es war eine ergänzende Auswertung. Ob B12 für sich genommen dazu beigetragen hat, bleibt unklar. Eine notwendige B12-Ergänzung solltest du deswegen nicht absetzen. Eine größere Auswertung anderer Folsäurestudien fand für alle Krebsarten zusammen keinen eindeutigen Anstieg.",
  "refs": [
   70,
   231,
   71,
   72,
   64
  ]
 },
 {
  "ids": [
   "vitc"
  ],
  "id": "ferraro",
  "hint": "Nierensteine bei Männern und Frauen im Vergleich.",
  "title": "Vitamin C · Ferraro",
  "design": "Drei Beobachtungsstudien verglichen unter anderem mindestens 1.000 mg aus Präparaten pro Tag mit keiner Ergänzung.",
  "result": "Bei Männern waren Nierensteine häufiger (HR 1,19, 95%-KI 1,01–1,40). Bei Frauen und für die übliche Zufuhr aus Lebensmitteln zeigte sich kein entsprechender gesicherter Zusammenhang.",
  "scope": "Die Gruppen entstanden durch eigene Entscheidungen der Teilnehmenden. Weitere Unterschiede können das Ergebnis beeinflusst haben.",
  "refs": [
   77,
   76
  ]
 },
 {
  "ids": [
   "b6"
  ],
  "id": "tga-b6",
  "hint": "Meldungen über Nervenschäden bei mehreren Präparaten.",
  "title": "Vitamin B6 · Australische Arzneimittelbehörde",
  "design": "Die TGA wertete bis August 2022 insgesamt 32 Verdachtsmeldungen über Nervenschäden unter B6-haltigen Präparaten aus.",
  "result": "In neun Meldungen nahmen die Betroffenen mehrere Produkte ein. In 21 Fällen lagen die berichteten Mengen bei höchstens 50 mg am Tag.",
  "scope": "Die Gesamtzahl der Personen mit solchen Präparaten ist unbekannt. Die Meldungen zeigen weder die Häufigkeit noch eine sichere Untergrenze.",
  "refs": [
   65,
   12
  ]
 },
 {
  "ids": [
   "biotin"
  ],
  "id": "zhang",
  "hint": "Was passiert bei Schilddrüsentests?",
  "title": "Biotin · Zhang und FDA",
  "design": "Eine kleine Untersuchung mit zehn Erwachsenen betrachtete je sieben Tage mit täglich 5 oder 10 mg Biotin.",
  "result": "Die FDA weist auf ein Sicherheitsproblem vor medizinischen Untersuchungen hin.",
  "scope": "Biotinhaltige Präparate vorab in der Praxis angeben, auch Produkte für Haare und Nägel. Aus der Studie folgt keine allgemeine Pausenregel.",
  "refs": [
   66,
   67,
   8
  ]
 }
]

const knowledgePrecautions=[
 {
  "ids": [
   "calcium",
   "iron"
  ],
  "id": "levothyroxin",
  "hint": "Frage in der Apotheke nach dem passenden Einnahmeabstand.",
  "title": "Calcium oder Eisen und Levothyroxin",
  "note": "Calciumcarbonat und Eisensulfat können die Aufnahme von Levothyroxin im Darm verringern. Für den Einnahmeabstand zählt die Information zum konkreten Arzneimittel. Im Zweifel die Apotheke fragen.",
  "refs": [
   80
  ]
 },
 {
  "ids": [
   "vitk"
  ],
  "id": "coumarin",
  "hint": "Bei bestimmten Blutverdünnern auf eine gleichmäßige Zufuhr achten.",
  "title": "Vitamin K und Gerinnungshemmer",
  "note": "Bei Vitamin-K-Antagonisten wie Phenprocoumon oder Warfarin können sprunghafte Änderungen die Wirkung verändern. Gemüse darf Teil einer gleichmäßigen Kost bleiben.",
  "refs": [
   57
  ]
 },
 {
  "ids": [
   "potassium",
   "salt",
   "sodium",
   "chloride"
  ],
  "id": "kaliumsalz",
  "hint": "Einen Wechsel zu kaliumhaltigem Salz vorab ärztlich besprechen.",
  "title": "Kaliumsalz und Medikamente",
  "note": "Ein natriumarmes Salz kann Kaliumchlorid enthalten. ACE-Hemmer oder Spironolacton können die Kaliumausscheidung verringern. Den Wechsel zu einem solchen Salz vorab ärztlich besprechen.",
  "refs": [
   9,
   42
  ]
 },
 {
  "ids": [
   "biotin"
  ],
  "id": "biotin-labor",
  "hint": "Auch Präparate für Haare und Nägel können Bluttests verfälschen.",
  "title": "Biotin vor Untersuchungen",
  "note": "Auch frei verkäufliche Biotinprodukte bei einem Praxisbesuch angeben. Änderungen der Einnahme mit der Praxis abstimmen.",
  "refs": [
   8,
   66
  ]
 },
 {
  "ids": [
   "folate",
   "b12"
  ],
  "id": "folsaeure-b12",
  "hint": "Folsäure kann Anzeichen einer B12-Unterversorgung verdecken.",
  "title": "Folsäure und Vitamin B12",
  "note": "Folsäure kann Anzeichen einer B12-Unterversorgung verdecken. Sie schützt in dieser Situation nicht vor einer fortschreitenden Nervenschädigung.",
  "refs": [
   68,
   69
  ]
 }
]

const knowledgeSources={
 "1":{"label":"DGE/ÖGE · Referenzwerte für Protein","url":"https://www.dge.de/wissenschaft/referenzwerte/protein/"},
 "2":{"label":"EFSA · Referenzwerte 2017, Übersicht zu allen Nährstoffen","url":"https://www.efsa.europa.eu/sites/default/files/2017_09_DRVs_summary_report.pdf"},
 "3":{"label":"EFSA · Protein","url":"https://efsa.onlinelibrary.wiley.com/doi/10.2903/j.efsa.2012.2557"},
 "4":{"label":"Morton et al., BJSM 2018 · Protein und Krafttraining, Metaanalyse","url":"https://doi.org/10.1136/bjsports-2017-097608"},
 "5":{"label":"EFSA · Europäische Übersicht zu Obergrenzen, August 2025, Tabellen 1–4","url":"https://www.efsa.europa.eu/sites/default/files/2024-05/ul-summary-report.pdf"},
 "6":{"label":"WHO · Natrium","url":"https://www.who.int/publications/i/item/9789241504836"},
 "7":{"label":"EFSA 2019 · Gruppen-ADI für Phosphate","url":"https://doi.org/10.2903/j.efsa.2019.5674"},
 "8":{"label":"FDA · Sicherheitshinweis zu Biotin","url":"https://www.fda.gov/medical-devices/in-vitro-diagnostics/biotin-interference-troponin-lab-tests-assays-subject-biotin-interference"},
 "9":{"label":"NIH Office of Dietary Supplements · Kalium","url":"https://ods.od.nih.gov/factsheets/Potassium-HealthProfessional/"},
 "10":{"label":"BfR · Übersichtsseite zu Höchstmengen, 9. März 2026","url":"https://www.bfr.bund.de/veroeffentlichung/tabelle-hoechstmengenempfehlungen-des-bfr/"},
 "11":{"label":"BfR · Höchstmengenempfehlungen für Vitamine und Mineralstoffe, Gesamttabelle","url":"https://www.bfr.bund.de/cm/343/hoechstmengenempfehlungen-des-bfr.pdf"},
 "12":{"label":"EFSA 2023 · Obergrenze Vitamin B6 und Neuropathie","url":"https://doi.org/10.2903/j.efsa.2023.8006"},
 "13":{"label":"BfR · Höchstmengen für Vitamin B6, Stellungnahme 008/2024","url":"https://www.bfr.bund.de/cm/343/aktualisierung-2024-hoechstmengenvorschlaege-fuer-vitamin-b6-in-lebensmitteln-inklusive-nahrungsergaenzungsmitteln.pdf"},
 "14":{"label":"NIH · Magnesium","url":"https://ods.od.nih.gov/factsheets/magnesium-HealthProfessional/"},
 "15":{"label":"Nordic Nutrition Recommendations 2023 · Energy","url":"https://pub.norden.org/nord2023-003/energy.html"},
 "16":{"label":"DGE/ÖGE · Referenzwerte für Energie","url":"https://www.dge.de/wissenschaft/referenzwerte/energie/"},
 "17":{"label":"Devries et al., J Nutr 2018 · Protein und Nierenfunktion bei Gesunden, Metaanalyse","url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC6236074/"},
 "18":{"label":"Health Canada · DRI-Tabelle für Makronährstoffe","url":"https://www.canada.ca/en/health-canada/services/food-nutrition/healthy-eating/dietary-reference-intakes/tables/reference-values-macronutrients.html"},
 "19":{"label":"WHO · Carbohydrate intake for adults and children, 2023","url":"https://www.ncbi.nlm.nih.gov/sites/books/NBK594788/"},
 "20":{"label":"Nordic Nutrition Recommendations 2023 · Carbohydrate","url":"https://pub.norden.org/nord2023-003/carbohydrate.html"},
 "21":{"label":"WHO · Freie Zucker und Karies, 2015","url":"https://www.ncbi.nlm.nih.gov/sites/books/NBK285525/"},
 "22":{"label":"EFSA · Zucker, Fachgutachten 2022","url":"https://doi.org/10.2903/j.efsa.2022.7074"},
 "23":{"label":"EFSA · Ballaststoffe","url":"https://doi.org/10.2903/j.efsa.2010.1462"},
 "24":{"label":"Nordische Empfehlungen 2023 · Ballaststoffe","url":"https://pub.norden.org/nord2023-003/dietary-fibre.html"},
 "25":{"label":"DGE · Ballaststoffe, FAQ","url":"https://www.dge.de/gesunde-ernaehrung/faq/ausgewaehlte-fragen-und-antworten-zu-ballaststoffen/"},
 "26":{"label":"EMA · Plantago ovata, Samenschalen, Warn- und Anwendungshinweise","url":"https://www.ema.europa.eu/en/documents/herbal-monograph/final-community-herbal-monograph-plantago-ovata-forssk-seminis-tegumentum_en.pdf"},
 "27":{"label":"WHO · Fett","url":"https://www.who.int/publications-detail-redirect/9789240073654"},
 "28":{"label":"Nordic Nutrition Recommendations 2023 · Fat and fatty acids","url":"https://pub.norden.org/nord2023-003/fat-and-fatty-acids.html"},
 "29":{"label":"WHO · Fettsäuren","url":"https://www.who.int/publications/i/item/9789240073630"},
 "30":{"label":"Cochrane · Weniger gesättigte Fettsäuren und Herz-Kreislauf-Erkrankungen","url":"https://www.cochrane.org/evidence/CD011737_effect-cutting-down-saturated-fat-we-eat-our-risk-heart-disease"},
 "31":{"label":"EFSA · Fette","url":"https://doi.org/10.2903/j.efsa.2010.1461"},
 "32":{"label":"DGE · Transfettsäuren","url":"https://www.dge.de/wissenschaft/fachinformationen/trans-fettsaeuren-und-die-gesundheit/"},
 "33":{"label":"BfR · Omega-3-Fettsäuren, FAQ 2026, insbesondere S. 6","url":"https://www.bfr.bund.de/assets/01_Ver%C3%B6ffentlichungen/FAQ_deutsch/fragen-und-antworten-omega-3-fettsaeuren-wichtig-aber-in-ma%C3%9Fen.pdf"},
 "34":{"label":"EFSA 2026 · Zusatz von DHA, Abschnitt Abstract und Schlussfolgerungen","url":"https://doi.org/10.2903/j.efsa.2026.9858"},
 "35":{"label":"Gencer et al., Circulation 2021 · Marine Omega-3-Präparate und Vorhofflimmern, Metaanalyse","url":"https://doi.org/10.1161/CIRCULATIONAHA.121.055654"},
 "36":{"label":"Nordic Nutrition Recommendations 2023 · Fluid and water balance","url":"https://pub.norden.org/nord2023-003/fluid-and-water-balance.html"},
 "37":{"label":"Sacks et al., NEJM 2001 · DASH-Sodium und Blutdruck","url":"https://www.nejm.org/doi/abs/10.1056/NEJM200101043440101"},
 "38":{"label":"BfR · Höchstmengen je Tagesportion, S. 7","url":"https://www.bfr.bund.de/cm/343/hoechstmengenempfehlungen-des-bfr.pdf#page=7"},
 "39":{"label":"DGE · Salz","url":"https://www.dge.de/gesunde-ernaehrung/faq/speisesalz"},
 "40":{"label":"DGE/ÖGE · Referenzwerte für Jod","url":"https://www.dge.de/wissenschaft/referenzwerte/jod/"},
 "41":{"label":"EFSA · Referenzwerte für Chlorid","url":"https://doi.org/10.2903/j.efsa.2019.5779"},
 "42":{"label":"WHO · Salzersatz","url":"https://www.who.int/publications/i/item/9789240105591"},
 "43":{"label":"BfR · Höchstmengen je Tagesportion, S. 8","url":"https://www.bfr.bund.de/cm/343/hoechstmengenempfehlungen-des-bfr.pdf#page=8"},
 "44":{"label":"EFSA 2024 · Obergrenze vorgebildetes Vitamin A und β-Carotin","url":"https://doi.org/10.2903/j.efsa.2024.8814"},
 "45":{"label":"NIH Office of Dietary Supplements · Vitamin A","url":"https://ods.od.nih.gov/factsheets/VitaminA-HealthProfessional/"},
 "46":{"label":"ATBC Study Group, NEJM 1994 · β-Carotin und Lungenkrebs","url":"https://www.nejm.org/doi/10.1056/NEJM199404143301501"},
 "47":{"label":"BfR · Höchstmengen je Tagesportion, S. 1","url":"https://www.bfr.bund.de/cm/343/hoechstmengenempfehlungen-des-bfr.pdf#page=1"},
 "48":{"label":"EFSA 2023 · Obergrenze Vitamin D und Calcidiol","url":"https://doi.org/10.2903/j.efsa.2023.8145"},
 "49":{"label":"Burt et al., JAMA 2019 · Vitamin D und volumetrische Knochendichte","url":"https://jamanetwork.com/journals/jama/fullarticle/2748796"},
 "50":{"label":"Sanders et al., JAMA 2010 · Vitamin-D-Jahresbolus, Stürze und Frakturen","url":"https://jamanetwork.com/journals/jama/fullarticle/185854"},
 "51":{"label":"BfR · Höchstmengen je Tagesportion, S. 2","url":"https://www.bfr.bund.de/cm/343/hoechstmengenempfehlungen-des-bfr.pdf#page=2"},
 "52":{"label":"NIH Office of Dietary Supplements · Vitamin D","url":"https://ods.od.nih.gov/factsheets/Vitamind-HealthProfessional/"},
 "53":{"label":"EFSA 2024 · Obergrenze Vitamin E","url":"https://doi.org/10.2903/j.efsa.2024.8953"},
 "54":{"label":"NIH Office of Dietary Supplements · Vitamin E","url":"https://ods.od.nih.gov/factsheets/VitaminE-HealthProfessional/"},
 "55":{"label":"Klein et al., JAMA 2011 · SELECT, Vitamin E und Prostatakrebs","url":"https://pubmed.ncbi.nlm.nih.gov/21990298/"},
 "56":{"label":"BfR · Höchstmengen je Tagesportion, S. 3","url":"https://www.bfr.bund.de/cm/343/hoechstmengenempfehlungen-des-bfr.pdf#page=3"},
 "57":{"label":"NIH · Vitamin K","url":"https://ods.od.nih.gov/factsheets/vitaminK-HealthProfessional/"},
 "58":{"label":"NIH Office of Dietary Supplements · Thiamin","url":"https://ods.od.nih.gov/factsheets/Thiamin-HealthProfessional/"},
 "59":{"label":"NIH Office of Dietary Supplements · Riboflavin","url":"https://ods.od.nih.gov/factsheets/Riboflavin-HealthProfessional/"},
 "60":{"label":"SCF · Nicotinsäure und Nicotinamid, obere Zufuhr","url":"https://food.ec.europa.eu/system/files/2020-12/sci-com_scf_out80j_en.pdf#page=14"},
 "61":{"label":"NIH Office of Dietary Supplements · Niacin","url":"https://ods.od.nih.gov/factsheets/Niacin-HealthProfessional/"},
 "62":{"label":"BfR · Höchstmengen je Tagesportion, S. 4","url":"https://www.bfr.bund.de/cm/343/hoechstmengenempfehlungen-des-bfr.pdf#page=4"},
 "63":{"label":"NIH Office of Dietary Supplements · Pantothensäure","url":"https://ods.od.nih.gov/factsheets/PantothenicAcid-HealthProfessional/"},
 "64":{"label":"BfR · Höchstmengen je Tagesportion, S. 5","url":"https://www.bfr.bund.de/cm/343/hoechstmengenempfehlungen-des-bfr.pdf#page=5"},
 "65":{"label":"TGA Australien · Sicherheitsmitteilung zu B6 und peripherer Neuropathie, Meldefälle 2022","url":"https://www.tga.gov.au/news/safety-updates/peripheral-neuropathy-supplementary-vitamin-b6-pyridoxine"},
 "66":{"label":"Zhang et al., Medicine 2020 · Biotin","url":"https://pubmed.ncbi.nlm.nih.gov/32118725/"},
 "67":{"label":"Li et al., JAMA 2017 · Biotin","url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC5818818/"},
 "68":{"label":"EFSA 2023 · Obergrenze Folat, erfasste Verbindungen","url":"https://doi.org/10.2903/j.efsa.2023.8353"},
 "69":{"label":"NIH Office of Dietary Supplements · Folat","url":"https://ods.od.nih.gov/factsheets/folate-healthprofessional/"},
 "70":{"label":"Oliai Araghi et al. · B-PROOF, Nachbeobachtung zu Krebsfällen, 2019","url":"https://pubmed.ncbi.nlm.nih.gov/30341095/"},
 "71":{"label":"Vollset et al., Lancet 2013 · Folsäure und Krebs, Metaanalyse randomisierter Studien","url":"https://pubmed.ncbi.nlm.nih.gov/23352552/"},
 "72":{"label":"DGE · Position zur veganen Ernährung, 2024","url":"https://www.dge.de/presse/meldungen/2024/positionspapier-zu-veganer-ernaehrung/"},
 "73":{"label":"DGE · Vitamin B12, FAQ","url":"https://www.dge.de/gesunde-ernaehrung/faq/vitamin-b12/"},
 "74":{"label":"NIH Office of Dietary Supplements · Vitamin B12","url":"https://ods.od.nih.gov/factsheets/vitaminb12-consumer/"},
 "75":{"label":"Health Canada · DRI-Tabelle für Vitamine und Cholin","url":"https://www.canada.ca/en/health-canada/services/food-nutrition/healthy-eating/dietary-reference-intakes/tables/reference-values-vitamins.html"},
 "76":{"label":"NIH · Vitamin C","url":"https://ods.od.nih.gov/factsheets/VitaminC-HealthProfessional/"},
 "77":{"label":"Ferraro et al., AJKD 2016 · Vitamin C und inzidente Nierensteine","url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC4769668/"},
 "78":{"label":"NIH · Cholin","url":"https://ods.od.nih.gov/factsheets/Choline-HealthProfessional/"},
 "79":{"label":"Wallace et al., AJCN 2011 · WHI, Calcium mit Vitamin D und Harnsteine","url":"https://doi.org/10.3945/ajcn.110.003350"},
 "80":{"label":"DailyMed · Levothyroxine sodium tablets, Arzneimittelinteraktionen und Resorption","url":"https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=2ce47caf-6ece-429c-b5d7-c47ba6952800"},
 "81":{"label":"BfR · Höchstmengen je Tagesportion, S. 9","url":"https://www.bfr.bund.de/cm/343/hoechstmengenempfehlungen-des-bfr.pdf#page=9"},
 "82":{"label":"BfR · Magnesium, Aufteilung der Tagesmenge","url":"https://www.bfr.bund.de/presseinformation/bfr-bewertet-tageshoechstmenge-fuer-magnesium-in-nahrungsergaenzungsmitteln/"},
 "83":{"label":"EFSA · ADI","url":"https://www.efsa.europa.eu/en/press/news/190612"},
 "84":{"label":"EFSA 2024 · Eisen, sichere Aufnahme","url":"https://doi.org/10.2903/j.efsa.2024.8819"},
 "85":{"label":"NIH Office of Dietary Supplements · Eisen","url":"https://ods.od.nih.gov/factsheets/iron-healthprofessional/"},
 "86":{"label":"BfR · Höchstmengen je Tagesportion, S. 10","url":"https://www.bfr.bund.de/cm/343/hoechstmengenempfehlungen-des-bfr.pdf#page=10"},
 "87":{"label":"BfR · Gesundheitliche Bewertung von Jod in Deutschland","url":"https://www.bfr.bund.de/lebensmittelsicherheit/bewertung-der-stofflichen-risiken-von-lebensmitteln/bewertung-von-lebensmittelinhaltsstoffen/bewertung-von-vitaminen-und-mineralstoffen-in-lebensmitteln/gesundheitliche-bewertung-von-jod/"},
 "88":{"label":"NIH Office of Dietary Supplements · Jod","url":"https://ods.od.nih.gov/factsheets/iodine-HealthProfessional/"},
 "89":{"label":"BfR · Höchstmengen für Jod, Aktualisierung 2025","url":"https://www.bfr.bund.de/veroeffentlichung/aktualisierung-2025-hoechstmengenvorschlaege-fuer-jod-in-lebensmitteln-inklusive-nahrungsergaenzungsmitteln/"},
 "90":{"label":"NIH · Zink","url":"https://ods.od.nih.gov/factsheets/Zinc-HealthProfessional/"},
 "91":{"label":"BfR · Höchstmengenvorschläge für Zink","url":"https://www.bfr.bund.de/cm/343/hoechstmengenvorschlaege-fuer-zink-in-lebensmitteln-inklusive-nahrungsergaenzungsmitteln.pdf"},
 "92":{"label":"BfR · Höchstmengen je Tagesportion, S. 11","url":"https://www.bfr.bund.de/cm/343/hoechstmengenempfehlungen-des-bfr.pdf#page=11"},
 "93":{"label":"EFSA 2023 · Obergrenze Selen und Alopezie","url":"https://doi.org/10.2903/j.efsa.2023.7704"},
 "94":{"label":"NIH Office of Dietary Supplements · Selen","url":"https://ods.od.nih.gov/factsheets/Selenium-HealthProfessional/"},
 "95":{"label":"EFSA 2023 · Kupferretention und ADI","url":"https://www.efsa.europa.eu/en/news/total-copper-intakes-below-new-safe-level"},
 "96":{"label":"NIH Office of Dietary Supplements · Kupfer","url":"https://ods.od.nih.gov/factsheets/Copper-HealthProfessional/"},
 "97":{"label":"EFSA 2023 · Mangan, sichere Aufnahme","url":"https://doi.org/10.2903/j.efsa.2023.8413"},
 "98":{"label":"BfR · Höchstmengen je Tagesportion, S. 12","url":"https://www.bfr.bund.de/cm/343/hoechstmengenempfehlungen-des-bfr.pdf#page=12"},
 "99":{"label":"SCF · Molybdän","url":"https://ec.europa.eu/food/fs/sc/scf/out80h_en.pdf#page=11"},
 "100":{"label":"Australien und Neuseeland · Molybdän","url":"https://www.eatforhealth.gov.au/nutrient-reference-values/nutrients/molybdenum"},
 "101":{"label":"NIH · Chrom","url":"https://ods.od.nih.gov/factsheets/Chromium-Consumer/"},
 "102":{"label":"EFSA · Chrom, Referenzwerte und offene Fragen 2014","url":"https://efsa.onlinelibrary.wiley.com/doi/10.2903/j.efsa.2014.3845"},
 "103":{"label":"EFSA 2025 · Fluorid, aktualisierte Risikobewertung","url":"https://doi.org/10.2903/j.efsa.2025.9478"},
 "104":{"label":"DGE · Fluorid, FAQ","url":"https://www.dge.de/gesunde-ernaehrung/faq/fluorid"},
 "105":{"label":"DGE/ÖGE · Einführung in die Referenzwerte, 2025","url":"https://www.dge-medienservice.de/media/productattach/1/2/120030_2025_ordner_referenzwerte_leseprobe_einf_hrung_250724.pdf#page=1"},
 "106":{"label":"EFSA 2010 · Grundsätze für Referenzwerte","url":"https://efsa.onlinelibrary.wiley.com/doi/10.2903/j.efsa.2010.1458"},
 "107":{"label":"WHO · Healthy diet","url":"https://www.who.int/en/news-room/fact-sheets/detail/healthy-diet"},
 "108":{"label":"Nordic Nutrition Recommendations 2023 · Protein","url":"https://pub.norden.org/nord2023-003/protein-.html"},
 "109":{"label":"Rand et al. · Stickstoffbilanz und Proteinbedarf","url":"https://pubmed.ncbi.nlm.nih.gov/12499330/"},
 "110":{"label":"DGE · Protein und unentbehrliche Aminosäuren, FAQ","url":"https://www.dge.de/gesunde-ernaehrung/faq/ausgewaehlte-fragen-und-antworten-zu-protein-und-unentbehrlichen-aminosaeuren/"},
 "111":{"label":"USA · Scientific Report, Protein, S. 37–38","url":"https://cdn.realfood.gov/Scientific%20Report_1.8.26.pdf#page=59"},
 "112":{"label":"Nunes et al., 2022 · Proteinzufuhr, Muskelmasse und Kraft, Metaanalyse","url":"https://doi.org/10.1002/jcsm.12922"},
 "113":{"label":"Dietary Guidelines for Americans 2025–2030","url":"https://cdn.realfood.gov/DGA_508.pdf#page=4"},
 "114":{"label":"DGE/ÖGE · Referenzwerte für Kohlenhydrate","url":"https://www.dge.de/wissenschaft/referenzwerte/kohlenhydrate/"},
 "115":{"label":"Reynolds et al. · Ballaststoffe, Vollkorn und Gesundheit","url":"https://pubmed.ncbi.nlm.nih.gov/30638909/"},
 "116":{"label":"DGE/DAG/DDG","url":"https://www.dge.de/wissenschaft/stellungnahmen-und-positionspapiere/stellungnahmen/quantitative-empfehlung-zur-zuckerzufuhr-in-deutschland/"},
 "117":{"label":"EFSA · Hafer","url":"https://doi.org/10.2903/j.efsa.2010.1885"},
 "118":{"label":"DGE/ÖGE · Fett und essenzielle Fettsäuren","url":"https://www.dge.de/wissenschaft/referenzwerte/fett-essenzielle-fettsaeuren/"},
 "119":{"label":"ANSES · Lipide","url":"https://www.anses.fr/fr/article/lipides"},
 "120":{"label":"DGE · Tabelle","url":"https://www.dge.de/wissenschaft/referenzwerte-tool/filter/684/635"},
 "121":{"label":"VITAL · Omega-3","url":"https://doi.org/10.1056/NEJMoa1811403"},
 "122":{"label":"EFSA · Omega-3","url":"https://www.efsa.europa.eu/en/press/news/120727"},
 "123":{"label":"EFSA · Omega-3","url":"https://doi.org/10.2903/j.efsa.2012.2815"},
 "124":{"label":"DGE/ÖGE · Referenzwerte für Wasser","url":"https://www.dge.de/wissenschaft/referenzwerte/wasser/"},
 "125":{"label":"JAMA Network Open · Trinkmenge und Gesundheit, systematischer Review","url":"https://jamanetwork.com/journals/jamanetworkopen/fullarticle/2827021"},
 "126":{"label":"DGE/ÖGE · Referenzwerte für Natrium","url":"https://www.dge.de/wissenschaft/referenzwerte/natrium/"},
 "127":{"label":"Nordic Nutrition Recommendations 2023 · Sodium","url":"https://pub.norden.org/nord2023-003/sodium.html"},
 "128":{"label":"EFSA · Referenzwerte für Natrium","url":"https://doi.org/10.2903/j.efsa.2019.5778"},
 "129":{"label":"NASEM 2019 · Natrium und Kalium","url":"https://nap.nationalacademies.org/resource/25353/030519DRISodiumPotassium.pdf#page=2"},
 "130":{"label":"DGE/ÖGE · Referenzwerte für Chlorid","url":"https://www.dge.de/wissenschaft/referenzwerte/chlorid/"},
 "131":{"label":"Nordic Nutrition Recommendations 2023 · Potassium","url":"https://pub.norden.org/nord2023-003/potassium.html"},
 "132":{"label":"DGE · Kalium, FAQ","url":"https://www.dge.de/gesunde-ernaehrung/faq/kalium/"},
 "133":{"label":"DGE/ÖGE · Referenzwerte für Kalium","url":"https://www.dge.de/wissenschaft/referenzwerte/kalium/"},
 "134":{"label":"EFSA · Referenzwerte für Kalium","url":"https://doi.org/10.2903/j.efsa.2016.4592"},
 "135":{"label":"WHO · Kalium","url":"https://www.who.int/publications-detail-redirect/9789241504829"},
 "136":{"label":"Aburto et al. · Kalium, Blutdruck und Herz-Kreislauf-Risiko","url":"https://www.bmj.com/content/346/bmj.f1378.long"},
 "137":{"label":"Nordic Nutrition Recommendations 2023 · Vitamin a","url":"https://pub.norden.org/nord2023-003/vitamin-a-.html"},
 "138":{"label":"DGE/ÖGE · Referenzwerte für Vitamin A","url":"https://www.dge.de/wissenschaft/referenzwerte/vitamin-a/"},
 "139":{"label":"USPSTF 2022 · Supplemente zur Prävention von Krebs und Herz-Kreislauf-Erkrankungen","url":"https://www.uspreventiveservicestaskforce.org/uspstf/recommendation/vitamin-supplementation-to-prevent-cvd-and-cancer-preventive-medication"},
 "140":{"label":"Nordic Nutrition Recommendations 2023 · Vitamin D","url":"https://pub.norden.org/nord2023-003/vitamin-d-.html"},
 "141":{"label":"DGE/ÖGE · Referenzwerte für Vitamin D","url":"https://www.dge.de/wissenschaft/referenzwerte/vitamin-d/"},
 "142":{"label":"EFSA · Vitamin D","url":"https://efsa.onlinelibrary.wiley.com/doi/10.2903/j.efsa.2016.4547"},
 "143":{"label":"BMJ 2026 · Calcium und Vitamin D zur Frakturprävention, systematischer Review","url":"https://www.bmj.com/content/393/bmj-2025-088050"},
 "144":{"label":"VITAL · Frakturen","url":"https://www.nejm.org/doi/full/10.1056/NEJMoa2202106"},
 "145":{"label":"Endocrine Society · Vitamin D for the Prevention of Disease, 2024","url":"https://www.endocrine.org/clinical-practice-guidelines/vitamin-d-for-prevention-of-disease"},
 "146":{"label":"Nordic Nutrition Recommendations 2023 · Vitamin e","url":"https://pub.norden.org/nord2023-003/vitamin-e-.html"},
 "147":{"label":"DGE · Vitamin E, FAQ","url":"https://www.dge.de/gesunde-ernaehrung/faq/vitamin-e/"},
 "148":{"label":"DGE/ÖGE · Referenzwerte für Vitamin E","url":"https://www.dge.de/wissenschaft/referenzwerte/vitamin-e/"},
 "149":{"label":"Nordic Nutrition Recommendations 2023 · Vitamin k","url":"https://pub.norden.org/nord2023-003/vitamin-k-.html"},
 "150":{"label":"DGE/ÖGE · Referenzwerte für Vitamin K","url":"https://www.dge.de/wissenschaft/referenzwerte/vitamin-k/"},
 "151":{"label":"EFSA · Referenzwerte für Thiamin","url":"https://doi.org/10.2903/j.efsa.2016.4653"},
 "152":{"label":"Nordic Nutrition Recommendations 2023 · Thiamin vitamin b1","url":"https://pub.norden.org/nord2023-003/thiamin-vitamin-b1-.html"},
 "153":{"label":"DGE/ÖGE · Referenzwerte für Thiamin","url":"https://www.dge.de/wissenschaft/referenzwerte/thiamin/"},
 "154":{"label":"EFSA · Referenzwerte für Riboflavin","url":"https://doi.org/10.2903/j.efsa.2017.4919"},
 "155":{"label":"Nordic Nutrition Recommendations 2023 · Riboflavin vitamin b2","url":"https://pub.norden.org/nord2023-003/riboflavin-vitamin-b2-.html"},
 "156":{"label":"DGE/ÖGE · Referenzwerte für Riboflavin","url":"https://www.dge.de/wissenschaft/referenzwerte/riboflavin/"},
 "157":{"label":"Institute of Medicine (IOM) · Niacin","url":"https://www.ncbi.nlm.nih.gov/sites/books/NBK114304/"},
 "158":{"label":"EFSA · Referenzwerte für Niacin","url":"https://doi.org/10.2903/j.efsa.2014.3759"},
 "159":{"label":"DGE/ÖGE · Referenzwerte für Niacin","url":"https://www.dge.de/wissenschaft/referenzwerte/niacin/"},
 "160":{"label":"Nordic Nutrition Recommendations 2023 · Niacin vitamin b3","url":"https://pub.norden.org/nord2023-003/niacin-vitamin-b3-.html"},
 "161":{"label":"Nordic Nutrition Recommendations 2023 · Pantothenic acid vitamin b5","url":"https://pub.norden.org/nord2023-003/pantothenic-acid-vitamin-b5-.html"},
 "162":{"label":"DGE/ÖGE · Referenzwerte für Pantothensäure","url":"https://www.dge.de/wissenschaft/referenzwerte/pantothensaeure/"},
 "163":{"label":"Nordic Nutrition Recommendations 2023 · Vitamin b6","url":"https://pub.norden.org/nord2023-003/vitamin-b6.html"},
 "164":{"label":"DGE/ÖGE · Referenzwerte für Vitamin B6","url":"https://www.dge.de/wissenschaft/referenzwerte/vitamin-b6/"},
 "165":{"label":"Cochrane · B-Vitamine","url":"https://www.cochrane.org/evidence/CD006612_homocysteine-lowering-interventions-b-complex-vitamin-therapy-preventing-cardiovascular-events"},
 "166":{"label":"Nordic Nutrition Recommendations 2023 · Biotin vitamin b7","url":"https://pub.norden.org/nord2023-003/biotin-vitamin-b7-.html"},
 "167":{"label":"DGE/ÖGE · Referenzwerte für Biotin","url":"https://www.dge.de/wissenschaft/referenzwerte/biotin/"},
 "168":{"label":"NIH · Biotin","url":"https://ods.od.nih.gov/factsheets/Biotin-HealthProfessional/"},
 "169":{"label":"Nordic Nutrition Recommendations 2023 · Folate vitamin b9","url":"https://pub.norden.org/nord2023-003/folate-vitamin-b9-.html"},
 "170":{"label":"EFSA · Referenzwerte für Folat","url":"https://doi.org/10.2903/j.efsa.2014.3893"},
 "171":{"label":"DGE/ÖGE · Referenzwerte für Folat","url":"https://www.dge.de/wissenschaft/referenzwerte/folat/"},
 "172":{"label":"EFSA · Referenzwerte für Vitamin B12","url":"https://doi.org/10.2903/j.efsa.2015.4150"},
 "173":{"label":"Nordic Nutrition Recommendations 2023 · Vitamin b12","url":"https://pub.norden.org/nord2023-003/vitamin-b12.html"},
 "174":{"label":"Markun et al.","url":"https://www.mdpi.com/2072-6643/13/3/923"},
 "175":{"label":"Sheffield-Studie · Vitamin C","url":"https://www.cambridge.org/core/services/aop-cambridge-core/content/view/3ECC9D3AFDC4A83DC4FBF48B48721E40/S0029665153000553a.pdf/the-sheffield-experiment-on-the-vitamin-c-requirement-of-human-adults.pdf#page=2"},
 "176":{"label":"DGE/ÖGE · Referenzwerte für Vitamin C","url":"https://www.dge.de/wissenschaft/referenzwerte/vitamin-c/"},
 "177":{"label":"EFSA · Referenzwerte für Vitamin C","url":"https://doi.org/10.2903/j.efsa.2013.3418"},
 "178":{"label":"Cochrane · Vitamin C","url":"https://www.cochrane.org/evidence/CD000980_vitamin-c-preventing-and-treating-common-cold"},
 "179":{"label":"Levine et al.","url":"https://doi.org/10.1073/pnas.93.8.3704"},
 "180":{"label":"Fischer et al. · Folgen sehr cholinarmer Ernährung in einer kontrollierten Studie","url":"https://pubmed.ncbi.nlm.nih.gov/17490963/"},
 "181":{"label":"EFSA · Referenzwerte für Cholin","url":"https://doi.org/10.2903/j.efsa.2016.4484"},
 "182":{"label":"Nordic Nutrition Recommendations 2023 · Choline","url":"https://pub.norden.org/nord2023-003/choline.html"},
 "183":{"label":"Nordic Nutrition Recommendations 2023 · Calcium","url":"https://pub.norden.org/nord2023-003/calcium.html"},
 "184":{"label":"DGE/ÖGE · Referenzwerte für Calcium","url":"https://www.dge.de/wissenschaft/referenzwerte/calcium/"},
 "185":{"label":"Nordic Nutrition Recommendations 2023 · Magnesium","url":"https://pub.norden.org/nord2023-003/magnesium.html"},
 "186":{"label":"DGE/ÖGE · Referenzwerte für Magnesium","url":"https://www.dge.de/wissenschaft/referenzwerte/magnesium/"},
 "187":{"label":"Metaanalyse · Magnesium und Muskelparameter","url":"https://pubmed.ncbi.nlm.nih.gov/29637897/"},
 "188":{"label":"Systematischer Review · Mineralstoffpräparate und sportliche Leistung","url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC6471179/"},
 "189":{"label":"Nordic Nutrition Recommendations 2023 · Phosphorus","url":"https://pub.norden.org/nord2023-003/phosphorus.html"},
 "190":{"label":"DGE/ÖGE · Referenzwerte für Phosphor","url":"https://www.dge.de/wissenschaft/referenzwerte/phosphor/"},
 "191":{"label":"DGE · Phosphor, FAQ","url":"https://www.dge.de/gesunde-ernaehrung/faq/phosphor/"},
 "192":{"label":"Nordic Nutrition Recommendations 2023 · Iron","url":"https://pub.norden.org/nord2023-003/iron.html"},
 "193":{"label":"DGE · Eisen, FAQ","url":"https://www.dge.de/gesunde-ernaehrung/faq/eisen"},
 "194":{"label":"DGE/ÖGE · Referenzwerte für Eisen","url":"https://www.dge.de/wissenschaft/referenzwerte/eisen/"},
 "195":{"label":"Houston et al.","url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC5892776/"},
 "196":{"label":"Nordic Nutrition Recommendations 2023 · Iodine","url":"https://pub.norden.org/nord2023-003/iodine-.html"},
 "197":{"label":"Nordic Nutrition Recommendations 2023 · Zinc","url":"https://pub.norden.org/nord2023-003/zinc.html"},
 "198":{"label":"DGE/ÖGE · Referenzwerte für Zink","url":"https://www.dge.de/wissenschaft/referenzwerte/zink/"},
 "199":{"label":"Cochrane · Zink","url":"https://www.cochrane.org/de/evidence/CD014914_zinc-prevention-and-treatment-common-cold"},
 "200":{"label":"Nordic Nutrition Recommendations 2023 · Selenium","url":"https://pub.norden.org/nord2023-003/selenium.html"},
 "201":{"label":"DGE/ÖGE · Referenzwerte für Selen","url":"https://www.dge.de/wissenschaft/referenzwerte/selen/"},
 "202":{"label":"Cochrane · Selen zur Krebsvorbeugung","url":"https://www.cochrane.org/evidence/CD005195_selenium-preventing-cancer"},
 "203":{"label":"Nordic Nutrition Recommendations 2023 · Copper","url":"https://pub.norden.org/nord2023-003/copper.html"},
 "204":{"label":"DGE/ÖGE · Kupfer, Mangan, Chrom und Molybdän","url":"https://www.dge.de/wissenschaft/referenzwerte/kupfer-mangan-chrom-molybdaen/"},
 "205":{"label":"Nordic Nutrition Recommendations 2023 · Manganese","url":"https://pub.norden.org/nord2023-003/manganese.html"},
 "206":{"label":"Nordic Nutrition Recommendations 2023 · Molybdenum","url":"https://pub.norden.org/nord2023-003/molybdenum.html"},
 "207":{"label":"Nordic Nutrition Recommendations 2023 · Chromium","url":"https://pub.norden.org/nord2023-003/chromium.html"},
 "208":{"label":"Nordic Nutrition Recommendations 2023 · Fluoride","url":"https://pub.norden.org/nord2023-003/fluoride.html"},
 "209":{"label":"WHO/FAO/UNU 2007 · TRS 935, Tabelle 23, S. 150","url":"https://iris.who.int/bitstream/handle/10665/43411/WHO_TRS_935_eng.pdf#page=164"},
 "210":{"label":"WHO · Bericht","url":"https://pubmed.ncbi.nlm.nih.gov/18330140/"},
 "211":{"label":"Institute of Medicine · Dietary Reference Intakes, Kapitel 10, Protein und Aminosäuren","url":"https://doi.org/10.17226/10490"},
 "212":{"label":"Institute of Medicine · Essential Guide, Anhang E","url":"https://doi.org/10.17226/11537"},
 "213":{"label":"Institute of Medicine (IOM) · S. 463–464 (PDF)","url":"https://ernaehrungsdenkwerkstatt.de/fileadmin/user_upload/EDWText/TextElemente/Ernaehrungswissenschaft/Naehrstoffe/Dietary_Reference_Data_NAS_2006_Book.pdf#page=478"},
 "214":{"label":"Review · Leucin","url":"https://doi.org/10.1186/s41110-025-00311-z"},
 "215":{"label":"RCT · Leucin","url":"https://pubmed.ncbi.nlm.nih.gov/32079916/"},
 "216":{"label":"BfR · Isolierte verzweigtkettige Aminosäuren, S. 1 und 4","url":"https://www.bfr.bund.de/cm/343/nahrungsergaenzungsmittel-isolierte-verzweigtkettige-aminosaeuren-koennen-bei-hoher-aufnahme-die-gesundheit-beeintraechtigen.pdf"},
 "217":{"label":"MedlinePlus · L-Tryptophan, Arzneimittelinteraktionen","url":"https://medlineplus.gov/druginfo/natural/326.html"},
 "218":{"label":"WHO · Eisenversorgung","url":"https://www.who.int/publications/i/item/9789240000124"},
 "219":{"label":"NICE · Vitamin B12","url":"https://www.nice.org.uk/guidance/ng239/chapter/Recommendations"},
 "220":{"label":"NIH · Vitamin D","url":"https://ods.od.nih.gov/factsheets/VitaminD-HealthProfessional/"},
 "221":{"label":"EFSA · Jod, Referenzwerte 2014","url":"https://www.efsa.europa.eu/en/efsajournal/pub/3660"},
 "222":{"label":"WHO 2023 · Austausch gesättigter Fettsäuren und Transfettsäuren, Blutfette","url":"https://www.ncbi.nlm.nih.gov/books/NBK594779/"},
 "223":{"label":"Wasservergiftung bei Erwachsenen · systematische Übersicht, 2021","url":"https://pubmed.ncbi.nlm.nih.gov/34887267/"},
 "224":{"label":"Almond et al. · Wasserhaushalt beim Boston-Marathon, 2005","url":"https://pubmed.ncbi.nlm.nih.gov/15829535/"},
 "225":{"label":"Bonnema et al. · Verträglichkeit von Inulin und Oligofruktose, 2010","url":"https://pubmed.ncbi.nlm.nih.gov/20497775/"},
 "226":{"label":"Huang et al. · Natrium und Blutdruck, 133 randomisierte Studien, 2020","url":"https://pubmed.ncbi.nlm.nih.gov/32094151/"},
 "227":{"label":"Baker et al. · Schweiß und Natriumverluste beim Sport, 2016","url":"https://pubmed.ncbi.nlm.nih.gov/26070030/"},
 "228":{"label":"Vitamin K und Gerinnungshemmer · Dosisstudie, 2004","url":"https://pubmed.ncbi.nlm.nih.gov/15231565/"},
 "229":{"label":"Vitamin K und Knochenbrüche · Auswertung randomisierter Studien, 2019","url":"https://pubmed.ncbi.nlm.nih.gov/31076817/"},
 "230":{"label":"Clinical Methods · Chloridverluste bei anhaltendem Erbrechen","url":"https://www.ncbi.nlm.nih.gov/books/NBK309/"},
 "231":{"label":"Vitamin B12 und Krebs · Übersicht zur Frage der Ursächlichkeit, 2022","url":"https://pubmed.ncbi.nlm.nih.gov/36364737/"},
 "232":{"label":"Zusätzliches Selen und Immunabwehr · neun Studien, 2023","url":"https://pubmed.ncbi.nlm.nih.gov/36789948/"},
 "233":{"label":"Zusätzliches Selen und Schilddrüsenfunktion · dänische Studie, 2015","url":"https://pubmed.ncbi.nlm.nih.gov/25740851/"},
 "234":{"label":"Cholin und Leistung · kontrollierter Versuch mit 13 Männern","url":"https://pubmed.ncbi.nlm.nih.gov/12502178/"},
 "235":{"label":"US-Gesundheitsinstitute · Vitamin B6, Folgen eines Mangels","url":"https://ods.od.nih.gov/factsheets/VitaminB6-HealthProfessional/"},
 "236":{"label":"Helms et al. · Energieüberschuss im Krafttraining, 2023","url":"https://pubmed.ncbi.nlm.nih.gov/37914977/"},
 "237":{"label":"Ernährung und sportliche Leistung · Positionspapier, 2016","url":"https://pubmed.ncbi.nlm.nih.gov/26917108/"},
 "238":{"label":"Vaucher et al. · Eisen bei Müdigkeit und niedrigen Speichern, 2012","url":"https://pubmed.ncbi.nlm.nih.gov/22777991/"},
 "239":{"label":"EFSA · Chrom in der Ernährung, Fachgutachten 2014, Zusammenfassung","url":"https://backend.orbit.dtu.dk/ws/files/103005307/DRV_Chromium.pdf#page=2"},
 "240":{"label":"WHO · Salzersatz mit weniger Natrium, Geltungsbereich der Empfehlung","url":"https://www.ncbi.nlm.nih.gov/books/NBK612027/"},
 "241":{"label":"EFSA · Freie und zugesetzte Zucker, Bewertung der Risiken 2022","url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC8884083/"},
 "242":{"label":"Stärkehaltige Lebensmittel und Blutzuckeranstieg · internationale Tabellen 2021","url":"https://pubmed.ncbi.nlm.nih.gov/34258626/"},
 "243":{"label":"Ausdauerbelastung und Kohlenhydrate · Studienübersicht","url":"https://pubmed.ncbi.nlm.nih.gov/41885724/"},
 "244":{"label":"Umwandlung von α-Linolensäure · Versuch bei jungen Männern","url":"https://pubmed.ncbi.nlm.nih.gov/12323085/"},
 "245":{"label":"Umwandlung von α-Linolensäure · Versuch bei jungen Frauen","url":"https://pubmed.ncbi.nlm.nih.gov/12323090/"},
 "246":{"label":"Calcium und Knochenmasse · Übersicht bei Menschen unter 35 Jahren","url":"https://pubmed.ncbi.nlm.nih.gov/36164828/"},
 "247":{"label":"Cochrane · Vitamine und geistige Leistung bei gesunden Erwachsenen","url":"https://www.cochrane.org/evidence/CD011906_vitamin-and-mineral-supplementation-preventing-cognitive-deterioration-cognitively-healthy-people"},
 "248":{"label":"Chrom bei erhöhtem Risiko für Typ-2-Diabetes · randomisierter Versuch","url":"https://pubmed.ncbi.nlm.nih.gov/20634174/"},
 "249":{"label":"Cholin aus der Nahrung und Herz-Kreislauf-Erkrankungen · Kohortenstudien","url":"https://pubmed.ncbi.nlm.nih.gov/28686188/"},
 "250":{"label":"EFSA · Toxikologische Bewertung von Chrom in Lebensmitteln und Trinkwasser, 2014","url":"https://efsa.onlinelibrary.wiley.com/doi/10.2903/j.efsa.2014.3595"},
 "251":{"label":"BfR · Chrom in Lebensmitteln und Nahrungsergänzungsmitteln","url":"https://www.bfr.bund.de/cm/343/hoechstmengenvorschlaege-fuer-chrom-in-lebensmitteln-inklusive-nahrungsergaenzungsmitteln.pdf#page=1"},
 "252":{"label":"EFSA · Natrium, Referenzwert und Grenzen der Daten, 2019","url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC7009309/"},
 "253":{"label":"EFSA · Chlorid, Herleitung aus den Daten für Natrium, 2019","url":"https://pmc.ncbi.nlm.nih.gov/articles/PMC7009052/"},
 "254":{"label":"Bray et al. · Kontrollierte Überernährung und Körperfett, 2012","url":"https://pubmed.ncbi.nlm.nih.gov/22215165/"},
 "255":{"label":"Cochrane · Fettanteil der Kost und Körpergewicht bei Erwachsenen, 2020","url":"https://pubmed.ncbi.nlm.nih.gov/32476140/"}
}

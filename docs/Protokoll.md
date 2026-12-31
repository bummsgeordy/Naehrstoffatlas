# Ernährung lokal sichern und wieder öffnen

Unter [Ernährung erfassen](https://naehrstoffatlas.engert.me/#erfassen) findest du beide Funktionen direkt über der Eingabe. In der Analyse stehen sie neben dem Tabellenexport.

1. Wähle den Tag, die Woche oder die manuelle Eingabe, die du behalten möchtest. Übernimm gewünschte Änderungen aus der Vorschau zuerst.
2. Wähle **Protokoll speichern**. Kontrolliere Umfang und Profil. Erst **Protokolldatei herunterladen** erzeugt den Download.
3. Bewahre die Datei an einem privaten Ort auf. Sie enthält das **vollständige Profil einschließlich Gesundheitsangaben im Klartext**. Ein Downloadordner kann auf anderen Geräten synchronisiert werden. Auf dem iPhone kannst du über das Teilen-Menü „In Dateien sichern“ verwenden.
4. Wähle später **Protokoll öffnen** und deine Datei. Kontrolliere die Vorschau. Erst **Protokoll übernehmen** ersetzt alle bisherigen Ernährungseingaben im Tab. Sichere bei Bedarf zuvor andere Entwürfe. Abbrechen erhält deine Eingaben.

Die Ergebnistabelle (CSV, Tabelle mit Trennzeichen) dient der Auswertung. Zum Weiterbearbeiten benötigst du die separate Protokolldatei (JSON, JavaScript Object Notation). „Alles zurücksetzen“ verändert keine heruntergeladenen Dateien. Zum Löschen musst du auch den Speicherort und mögliche Sicherungskopien berücksichtigen.

## Wechsel von 0.41.0 auf 0.42.0

Das Dateiformat und die Berechnungsregeln bleiben gleich. Die [Fragen zu Fleischersatz](Fleischersatz.md) verknüpfen die Produktgruppen ohne Übernahme von Protokolldaten. Der Test öffnet die frühere Fassung nach dem Update erneut offline. Die Tagesmenge einschließlich Präparat bleibt gleich.

## Wechsel von 0.40.0 auf 0.41.0

Das Dateiformat bleibt unverändert. In einer [Offline-Prüfung](Fragen-und-Suessstoffe.md) ließen sich die eigenen Tageswerte und ein zusätzliches Präparat nach dem Wechsel gemeinsam wieder öffnen. Die Auswahl in den Fragenbeispielen und deine Suchbegriffe sind unabhängig vom Protokoll.

## Präparate pro Tag · ab 0.40.0

- Gib die Menge **je Kapsel oder Portion** und die tatsächliche Anzahl für den Tag an. Nennt das Etikett bereits die gesamte Tagesmenge, wähle dafür einmal diese Portion. Lege für weitere Präparate eigene Einträge an. Die Menge an reinem Magnesium, die Ölmenge und die jeweils genannten Fettsäuren sind unterschiedliche Angaben.
- Wähle je Eintrag, ob die Menge **zusätzlich**, **schon enthalten** oder **unklar** ist. Wenn deine App bereits einen Teil enthält, trage die enthaltenen Stoffe getrennt von den zusätzlichen ein. Bei unklarer Überschneidung bleibt der Eintrag getrennt. Prüfe, ob dieselbe Packung versehentlich zweimal als zusätzlich eingetragen ist.
- Bei einem eigenen **Tagesmittel** kann ich keine einzelnen Einnahmen zuordnen. Ein vorhandener Einzeltag mit Präparaten bleibt beim Wechsel in diesem Tab. Im Mittel und in dessen Datei lasse ich diese Einträge weg. Speichere den einzelnen Tag bei Bedarf vorher.
- Ein Tag nur mit Präparaten bleibt unvollständig. Der Mittelwert vollständig erfasster Tage lässt ihn aus. Hohe bekannte Tagesmengen sind gesondert sichtbar, soweit die persönliche Einordnung möglich ist. Die Grenzen beziehen sich je nach Nährstoff auf unterschiedliche Quellen. [Beispiele und Nachweise](Pruefbogen-040.md).
- Enthalten sind bis zu 50 Einträge pro Tag im optionalen Feld `supplements`. Anzahl, Zuordnung und die Werte in der gewählten Originaleinheit werden gespeichert. Die Datei enthält keine Markennamen. Unbekannte Felder, nicht passende Tage und doppelte Einheiten für denselben Wert führen zum Abbruch. Die ältere Datei ohne dieses Feld bleibt lesbar. Eine Datei mit Präparaten benötigt mindestens 0.40.0.
- Die Präparate fließen nur mit den angegebenen Stoffen ein. Aus dem Gewicht einer Ölkapsel entstehen keine geschätzten Kalorien. Bei betroffenen Zeilen erläutert der [Zeitvergleich](Zeitvergleich.md), wo ein Vergleich der persönlichen Zufuhr nicht möglich ist.

## Zwei Ausgaben auseinanderhalten · ab 0.35.0

Eine Protokolldatei beschreibt deine Eingaben. Wenn du sie wieder öffnest, rechnet der Atlas mit seiner jetzigen Fassung. Wenn du auch die frühere Anzeige behalten möchtest, sichere die Ergebnistabelle zusätzlich.

Die Datei nennt weiterhin Atlas, Bundeslebensmittelschlüssel (BLS), Materia und Vergleichskatalog. Das zusätzliche Feld `basis` trennt die Fassung der Regeln (`rules`) von den Prüfsummen für Regeldatei (`ruleFile`), Vergleichskatalog (`catalog`), Lebensmittel (`data`), Verarbeitung der Lebensmittel (`projection`) sowie Kennung und Prüfsumme der [Berichtigung](BLS-Korrekturen.md) (`corrections`, `erratum`). Damit lassen sich auch zwei Rechenwege bei gleichem BLS unterscheiden. Diese Angaben belegen keine Echtheit der Nutzereingaben.

- Für die 18 im [Git-Archiv](../zeitarchiv.json) geprüften Ausgaben von 0.19.0 bis 0.34.0 ist Materia 0.8.0-local ohne diese Prüfsummen belegt. Für 0.28.0 und 0.29.0 bleiben die schon vorgesehenen Übergänge aus den damaligen lokalen Entwürfen erhalten. Die Vorschau kennzeichnet sie gesondert. Bei passender Struktur, BLS-Ausgabe und passendem Katalog steht die Neuberechnung vor der Übernahme in der Vorschau. Die Mengen deiner Lebensmittel bleiben erhalten. Berichtigte Gehalte können die Summe verändern. Bei manuellen Tageswerten gibt es keine zugrundeliegenden Lebensmittel zum Neuberechnen.
- Dateien aus 0.35.0 und 0.36.0 akzeptiert der Atlas nur mit der jeweils [archivierten](../zeitarchiv.json) Kombination aus Regelstand, Lebensmittelstand, Katalog und allen Prüfsummen. Der internationale Katalog hat sich von 0.35.0 auf 0.36.0 erweitert. 0.37.0 verwendet dieselbe Datenbasis wie 0.36.0. Bei einer Abweichung vom zugehörigen Stand wird der Import gestoppt.
- Für neue Dateien sind alle Kennungen erforderlich. Ein unbekannter Datenstand, eine neuere Atlas-Version oder widersprüchliche Angaben verhindern die Übernahme. Beim Abbruch bleibt die bisherige Eingabe erhalten.
- Im [Zeitvergleich](Zeitvergleich.md) wechseln nur die dargestellten Grundlagen. Das Ausprobieren ändert weder Protokoll noch Analyse noch Export. Die Datei enthält keine Suchbegriffe, ausgewählten historischen Werte oder Entwürfe für Quellenhinweise.

**Welchen Anteil habe ich selbst geändert?** Bei bearbeiteten Kostformen vergleiche ich jede Portion mit dem Beispiel für denselben Tag. Unveränderte Einträge werden einmal zugeordnet. Neue Lebensmittel, geänderte Mengen und eigene Produktangaben erscheinen gesondert. Ein Anteil an der Energie ist nur bei vollständiger, positiver Energiesumme möglich. Das ist eine Schätzung des Modellanteils. Aus ihr lässt sich keine Aussage zur Genauigkeit der übrigen Daten ableiten.

**Welche Stoffform ist bekannt?** Der Atlas weist bei Folsäure und Retinol nur die jeweils erfasste Form aus. Lebensmitteldaten allein können Präparate oder weitere Formen auslassen. Gesamtfolat und pflanzliche Vitamin-A-Vorstufen zählen hier nicht als die begrenzten Formen. Eine fehlende oder unvollständige Angabe gibt keine Entwarnung. [Quellen und Prüffälle H08 und H10](Quellenmatrix.md).

## Wenn etwas fehlt · ab 0.29.1

- **Leerer Tag** · Ohne Lebensmittel mit positiver Menge bleibt der Tag aus der Rechnung. Sind Dienstag und Freitag die einzigen Tage mit Einträgen, teile ich ihre Summe durch zwei. Wenn alle Tage leer sind, bitte ich zuerst um eine Eingabe.
- **Unvollständiger Tag** · Fehlt etwa das Abendessen, kannst du das für diesen Tag ankreuzen. In der Voreinstellung zählt er mit dem eingetragenen Essen. Ich rechne keine weiteren Mahlzeiten hinzu. Die Schraffur zeigt an, dass noch etwas fehlt. Die grüne Bestätigung entfällt. Bei einer Woche gilt die Kennzeichnung für den Durchschnitt, sobald einer der gezählten Tage unvollständig ist. Für manuell eingegebene Tageswerte gilt die Auswahl separat.
- **Fehlender Nährstoffgehalt** · Die anderen Nährstoffe desselben Lebensmittels bleiben nutzbar. Eine Teilsumme enthält nur die bekannten Mengen. Sind alle Beiträge unbekannt, bleibt die Menge offen. Eine eingegebene Null bleibt eine Null.
- **Nur vollständige** · Wenn sich die beiden Durchschnitte unterscheiden können, hast du die Wahl zwischen allen erfassten Tagen und den Tagen ohne Häkchen. Die Zahl in Klammern gibt an, wie viele Tage zählen. Ein Tag ohne Häkchen kann trotzdem unvollständig sein. Prüfe bitte selbst, ob du alles eingetragen hast. Fehlende Angaben zu einzelnen Nährstoffen werden weiter ausgewiesen.
- **Vorschau** · Neue Lebensmittel werden nur den gezählten Tagen hinzugefügt. Dasselbe gilt für Tauschen und Entfernen. Beende die Vorschau, bevor du den Durchschnitt wechselst. Tausche ich ein Lebensmittel aus, bleibt seine Verteilung über die Tage erhalten. Der letzte Eintrag eines Tages kann in der Erfassung entfernt werden.
- **Dateien** · Die Auswahl und alle Tage bleiben erhalten. Die Kennzeichnung wird für jeden Tag in der Protokolldatei gespeichert. Ältere Dateien lassen sich ohne gesetztes Häkchen öffnen. Alte App-Versionen öffnen keine neueren Dateien. Beim Ausprobieren die Originaldatei behalten.

## Lebensphase ab 0.27.0

Das Profil enthält auch Schwangerschaftsdrittel, aktuellen Schwangerschaftsdiabetes und die Angabe zum ausschließlichen Stillen. Bei älteren Dateien fehlen diese Angaben. Bitte prüfe nach dem Öffnen das Profil, insbesondere die gesundheitlichen Besonderheiten. Fehlende Angaben zum Drittel oder Stillumfang lösen keine davon abhängigen Referenzen aus. Ein Protokoll aus 0.26.0 kann jetzt erstmals Gruppenwerte zeigen. In der manuellen Eingabe bleiben DHA (Docosahexaensäure) und Koffein ohne Angabe offen.

## Schutzfunktion ab 0.28.1

Die freiwillige Angabe zu deutlichem ungewolltem Gewichtsverlust oder längerer Zeit mit kaum Nahrung gehört zum Profil. In der Vorschau siehst du die aktive Schutzfunktion. Beim Wiederöffnen bleiben deine Zielmarker ausgesetzt. In älteren Dateien ohne dieses Feld ist die Auswahl zunächst aus. Prüfe deshalb bitte deine Angaben nach dem Öffnen.

## Kompatibilität und Schutz

- Format `Naehrstoffatlas/1`. Die Datei enthält die Versionen von Atlas, Materia, Referenztabelle und Bundeslebensmittelschlüssel. Für den Import müssen Format, Rechenkern, Referenzstand und Lebensmittelbasis passen. Neuere App-Versionen werden abgewiesen. Bei älteren kompatiblen Atlas-Dateien erscheint ein Hinweis auf die Neuberechnung.
- Der ausgewählte Zeitraum umfasst einen Tag oder sieben Tage mit Mahlzeiten, Gramm, Portionsgewicht, Herkunft und individuellen Vitamin-B12-Angaben für Pflanzendrinks. Auch die Angabe „unbekannt“ bleibt erhalten. Bei manueller Erfassung enthält die Datei nur diesen Entwurf samt Zeitraum und Vitamin-D-Einheit. Leere Felder und Null sind verschieden.
- Gesichert werden auch das Profil sowie die Wahl von Alltag oder Fachansicht und Mahlzeiten oder Liste. Geöffnete Zeilen, Quellenfilter, unbestätigte Änderungen und der Rückmeldungstext gehören nicht zum Protokoll. Kein automatischer Austausch mit Foodie.
- Die App liest die Datei im Arbeitsspeicher. Höchstens 2 MiB (2.097.152 Byte) und 1.000 Lebensmittel pro Tag. Felder, Datentypen, Grenzen, Versionen, Lebensmittelcodes und Einheiten werden vor der Übernahme geprüft. Nährstoffsummen und klinische Ausschlüsse werden neu berechnet. Die Prüfung bestätigt weder Echtheit noch medizinische Richtigkeit einer fremden Datei.
- [Implementierung](../protokoll.js) · [T-DATEI und T-PRUEFUNG](../test-quellen.js). Vor einer Formatänderung Kompatibilität anhand der alten und der neuen Testdateien prüfen. Keine echten Protokolle veröffentlichen.

# Ernährung lokal sichern und wieder öffnen

Unter [Ernährung erfassen](https://naehrstoffatlas.engert.me/#erfassen) findest du beide Funktionen direkt über der Eingabe. In der Analyse stehen sie neben dem Tabellenexport.

1. Wähle den Tag, die Woche oder die manuelle Eingabe, die du behalten möchtest. Übernimm gewünschte Änderungen aus der Vorschau zuerst.
2. Wähle **Protokoll speichern**. Kontrolliere Umfang und Profil. Erst **Protokolldatei herunterladen** erzeugt den Download.
3. Bewahre die Datei an einem privaten Ort auf. Sie enthält das **vollständige Profil einschließlich Gesundheitsangaben im Klartext**. Ein Downloadordner kann auf anderen Geräten synchronisiert werden. Auf dem iPhone kannst du über das Teilen-Menü „In Dateien sichern“ verwenden.
4. Wähle später **Protokoll öffnen** und deine Datei. Kontrolliere die Vorschau. Erst **Protokoll übernehmen** ersetzt alle bisherigen Ernährungseingaben im Tab. Sichere bei Bedarf zuvor andere Entwürfe. Abbrechen erhält deine Eingaben.

Die Ergebnistabelle (CSV, Tabelle mit Trennzeichen) dient der Auswertung. Zum Weiterbearbeiten benötigst du die separate Protokolldatei (JSON, JavaScript Object Notation). „Alles zurücksetzen“ verändert keine heruntergeladenen Dateien. Zum Löschen musst du auch den Speicherort und mögliche Sicherungskopien berücksichtigen.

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

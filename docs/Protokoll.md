# Ernährung lokal sichern und wieder öffnen

Unter [Ernährung erfassen](https://naehrstoffatlas.engert.me/#erfassen) findest du beide Funktionen direkt über der Eingabe. In der Analyse stehen sie neben dem Tabellenexport.

1. Wähle den Tag, die Woche oder die manuelle Eingabe, die du behalten möchtest. Übernimm gewünschte Änderungen aus der Vorschau zuerst.
2. Wähle **Protokoll speichern**. Kontrolliere Umfang und Profil. Erst **Protokolldatei herunterladen** erzeugt den Download.
3. Bewahre die Datei an einem privaten Ort auf. Sie enthält das **vollständige Profil einschließlich Gesundheitsangaben im Klartext**. Ein Downloadordner kann auf anderen Geräten synchronisiert werden. Auf dem iPhone kannst du über das Teilen-Menü „In Dateien sichern“ verwenden.
4. Wähle später **Protokoll öffnen** und deine Datei. Kontrolliere die Vorschau. Erst **Protokoll übernehmen** ersetzt alle bisherigen Ernährungseingaben im Tab. Sichere bei Bedarf zuvor andere Entwürfe. Abbrechen erhält deine Eingaben.

Die Ergebnistabelle (CSV, Tabelle mit Trennzeichen) dient der Auswertung. Zum Weiterbearbeiten benötigst du die separate Protokolldatei (JSON, JavaScript Object Notation). „Alles zurücksetzen“ verändert keine heruntergeladenen Dateien. Zum Löschen musst du auch den Speicherort und mögliche Sicherungskopien berücksichtigen.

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

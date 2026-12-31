# Nährstoffatlas als Web-App

Atlas 0.42.0 · [Installation und Speicherstatus](https://naehrstoffatlas.engert.me/#app)

## Einmaliger Hinweis

Beim Einstieg über die Startseite bleibt die Begrüßung frei. Die einmalige Anleitung erscheint beim ersten Seitenwechsel. Beim direkten Aufruf einer Inhaltsseite kann sie bereits dort erscheinen. Ein vom Browser angebotener Installationsdialog wird erst nach Auswahl des Installationsknopfs geöffnet. Mit Escape oder „Im Browser fortfahren“ lässt sich der Hinweis schließen. Die Anleitung bleibt im Fußbereich unter „App & Offlinebetrieb“ erreichbar.

Das Flag `naehrstoffatlas-install-hint` enthält nur `1` und gilt über Versionswechsel hinweg je Browser und Website. Bei blockiertem dauerhaftem Speicher wird der Sitzungsspeicher versucht. Wenn beides gesperrt ist, entfällt der Hinweis. Das Löschen der Websitedaten setzt ihn zurück. Die installierte App, der direkte Aufruf von `#app`, eingebettete Ansichten, ein bereits offener Lehrdialog und die lokale HTML-Datei sind ausgenommen. Ein Browser kann nicht immer erkennen, ob auf demselben Gerät bereits eine separate App installiert wurde.

## Prüfung vom 31. Dezember 2026

**0.42.0** · Das Update von 0.41.0 wurde in Chromium und WebKit mit einer fiktiven Protokolldatei und anschließend abgeschaltetem Testserver geprüft. Die [zwölf neuen Antworten](Fleischersatz.md) und die zwei Portionsbeispiele gehören zur lokalen Fassung. Für Foodie ist eine eigene gespeicherte Kopie nötig. Die verlinkten Originalarbeiten werden beim Lesen der Antworten nicht nachgeladen.

**0.41.0.** In Chromium und WebKit wurde der Wechsel von 0.40.0 inklusive Aufschieben, erneutem Öffnen einer Protokolldatei mit Präparat und Kaltstart ohne Testserver geprüft. Die Suche nach „E 951“, die Fachtexte zu Langzeitrisiken und die Beispielrechnung waren offline verfügbar. [Prüfablauf und Grenzen](Fragen-und-Suessstoffe.md)

**0.40.0.** Nach der ersten Installation wurde der lokale Testserver abgeschaltet. Chromium und WebKit haben eine neue Seite aus dem gespeicherten Bestand geöffnet und die [Prüfwoche samt Präparaten](Pruefbogen-040.md) erneut geladen. In Chromium war zusätzlich der Offline-Modus aktiv. Die Protokolldatei selbst muss auf dem Gerät verfügbar sein. Eine Datei, die erst aus einem Onlinespeicher geladen werden muss, ist ohne Netz unter Umständen nicht lesbar.

## Auf dem iPhone

Der allgemeine Funktionstest der bisherigen App wurde am 23.12.2026 auf einem echten iPhone bestätigt. Für den neuen Dateidialog, einen Offline-Kaltstart und einen Versionswechsel mit geöffnetem Protokoll liegt kein gesondertes Geräteprotokoll vor.

1. Im Safari-Teilenmenü „Zum Home-Bildschirm“ wählen. „Als Web-App öffnen“ aktivieren, sofern angeboten.
2. Das neue Symbol mit Netzverbindung öffnen. Auf „App & Offlinebetrieb“ gehen und „Offline bereit“ abwarten. Die Prüfung kontrolliert die Dateien im aktuell genutzten Speicher.
3. Im Flugmodus die App schließen und neu starten. Lebensmittelsuche, Analyse und Selen öffnen. Unter Kalium die Portion ändern. Unter Materia die eingebettete Illustration prüfen. Das Vitamin-B1-Beispiel ausprobieren. Den Flugmodus anschließend wieder beenden.

Die App hält Eingaben im Arbeitsspeicher. Sichere vor dem Neustart das [bearbeitbare Protokoll](Protokoll.md) oder die Ergebnistabelle. Die Protokolldatei enthält unverschlüsselte Gesundheitsangaben. Externe Quellen, Foodie und Aktualisierungen erfordern Netz. Ein installiertes Symbol allein garantiert keine offline verfügbaren Dateien. Die App fragt im eigenständigen Modus beständigen Speicher an. Die Entscheidung liegt beim Browser, siehe [WebKit zum Speicherverhalten](https://webkit.org/blog/14403/updates-to-storage-policy/).

Bei der [Frage an die Redaktion](https://naehrstoffatlas.engert.me/#frage-stellen) kann der Text auch offline geschrieben und kopiert werden. Die Zustellung setzt ein Mailprogramm und eine Verbindung voraus. Ein Aktualisieren der App verwirft den Entwurf im Atlas.

## Paket und Versionswechsel

- [Build](../build.py) erzeugt die autarke HTML-Datei und zusätzlich das Verzeichnis `dist/`. Es enthält dieselbe Seite, das [Manifest](../pwa/manifest.webmanifest), die Symbole für Browser, iOS und maskierte Startbildschirme sowie den generierten Service Worker. Die Icons verwenden das Atlas-Logo. Die Installation erfordert HTTPS oder einen lokalen Entwicklungsserver.
- Der [Service Worker](../pwa/worker.js) prüft beim Einrichten die SHA-256-Summen aller 14 statischen Dateien einschließlich der acht Teile der Lebensmitteldatenbank. Der Versionsschlüssel berücksichtigt auch die Programmlogik des Workers. Keine Mischung von Asset-Ständen während der Installation. Ein abgebrochener Wechsel lässt die aktive Fassung bestehen.
- Die Dateien liegen nach Möglichkeit in Cache Storage und IndexedDB. Eine vollständige Kopie genügt. Die Startseite und `index.html` nutzen denselben Eintrag. Der Worker liest ausschließlich die öffentlichen Pfade seiner Freigabeliste. Er speichert weder Profilangaben noch CSV, Suchbegriffe, fremde Seiten oder URL-Parameter.
- Der [Installationscode](../pwa/install.js) zeigt den geprüften Speicherstatus. „Auf Updates prüfen“ versucht bei unvollständigem Speicher auch eine Reparatur. Eine neue Fassung wartet bei geöffneter App auf Zustimmung oder das Schließen der bisherigen Instanzen. „Später“ erlaubt die weitere Arbeit. „Jetzt neu laden“ verwirft den temporären Zustand nur im bestätigenden Tab. Die vorherige Offline-Fassung wird beim Aktivieren entfernt.
- Ein Versionswechsel setzt ein neues App-Paket voraus. Für eine Rückkehr eine frühere geprüfte HTML-Fassung mit einem passenden Worker ausliefern. Ein bloßer Austausch von `index.html` erreicht bereits installierte Kopien nicht zuverlässig.

## Lokal prüfen und veröffentlichen

```sh
python3 build.py --test --quellen
python3 -m http.server 5205 --bind 127.0.0.1 --directory dist
```

Unter `http://127.0.0.1:5205/#app` den Status kontrollieren. Für den Offlineversuch den Server anhalten und neu laden. [Automatisierte Worker-Tests](../test-pwa.cjs) und [Prüfbuch](Pruefstand.md) dokumentieren Umfang und Grenzen. Der [Pages-Workflow](../.github/workflows/pages.yml) liefert das Paket aus einem frischen Checkout nach erfolgreicher Prüfung aus. Nach dem Deployment alle sieben öffentlichen Dateien mit dem lokalen Build vergleichen.

# Feuerwehrfotos nach dem ersten Prototyp

Der [ursprüngliche Plan](hydrantenjaeger-fotos-einreichen.md) beschreibt den Fotoablauf. Diese Liste trennt Arbeiten, die wir zu Hause prüfen können, von der Abnahme im Feld. Der [Schnellstart](../help/content/de/photos.md) führt bis zur Zielkontrolle ohne Upload.

## 1. Einrichtung und Bedienung vereinfachen

- [x] Einstieg über OSM Login oder Benutzername, GitHub-Einrichtung und Zielkontrolle dokumentieren. Mit simuliertem GitHub-Zugang in beiden mobilen Browserprojekten testen.
- [ ] Registrierte Feuerwehr per Name auswählbar machen. Zugehöriges Quell-Repo anzeigen und manuelle Eingabe erhalten. Kein allgemeines Standardziel für andere Nutzer setzen.
- [ ] Repo-Zugriff, Zuordnung zum Fotoverzeichnis und Erreichbarkeit des Verzeichnisses einzeln prüfen. Unbestätigte Schreibrechte kenntlich machen. Eine Verbindungsprüfung darf keinen Branch oder Pull Request anlegen.
- [ ] Beim erneuten Öffnen Ziel und nächsten Schritt anzeigen. Für abgelaufenen Zugang, fehlende Freigabe und Netzfehler jeweils eine konkrete Abhilfe anbieten. Token nie anzeigen oder protokollieren.
- [ ] Vom Foto bis zur Einreichung unnötige Eingaben entfernen. Prüfliste, Rechte, Ziel und bewusste Sendeentscheidung erhalten. Mit einer neuen Testperson prüfen, ob sie ohne Hilfe einrichten und zwischen lokal gespeichert, eingereicht und veröffentlicht unterscheiden kann.

## 2. Versand ohne Außeneinsatz absichern

- [ ] Mit künstlichem Kamerabild, simulierten Standortdaten und nachgebildeten GitHub- und Verzeichnisantworten vom Kartenobjekt bis zur PR-Nummer testen. Auch die Wiederverwendung des Fotos nach OSM-Erfolg prüfen.
- [ ] Offline sammeln, neu starten, mehrere Fotos senden und Verbindungsabbruch vor und nach Branch- und PR-Erstellung simulieren. Pro Auftrag darf höchstens ein offener PR entstehen. Kein wartendes Bild darf verloren gehen.
- [ ] Ablehnung, erneutes Einreichen und Wechsel zwischen zwei Feuerwehren testen. Ein Bild bleibt seinem ursprünglichen Ziel zugeordnet.

## 3. Eigene Teilaufgabe für Open Object Photos

Ziel ist eine zweite Anwendung, die ohne Hydranten Jäger oder Rollhofener Konfiguration ein Objektfoto bearbeiten und einreichen kann.

- [ ] Im [OOP-Projekt](https://github.com/FrnkMrz/open-object-photos) die vorhandenen Schnittstellen für Lesen, Bereinigen, Einreichen und Wiederaufnahme dokumentieren. Objektarten, Prüflisten, Lizenz, Ziel und Herkunft der Einreichung als konfigurierbare Werte prüfen.
- [ ] Eine eigenständig lauffähige Beispielanwendung mit einer anderen Objektart und einem lokalen Testziel ergänzen. Keine Abhängigkeit von App-Ansichten, OSM-Anmeldung oder Rollhofener URLs.
- [ ] Gemeinsame Tests für Ausgabeformat, Metadaten, Schwärzungen und Wiederaufnahme in Beispiel und App ausführen. Versionierung und Aktualisierung der heute kopierten Module dokumentieren. Vor einem Wechsel bestehende Rollhofener Daten und wartende Aufträge auf Kompatibilität prüfen.

## 4. Spätere Abnahme vor Ort

- [ ] Auf dem iPhone in Safari und als installierte App Kamera, GPS, Kompass, Zoom und Schwärzen prüfen. Ein geeignetes Foto bewusst an Rollhofen senden. Keine Testobjekte in OSM anlegen.
- [ ] PR, Bild, Standort und automatische Prüfung im privaten Eingang kontrollieren. Die Feuerwehr entscheidet über die Freigabe. Danach Veröffentlichung und Zuordnung auf OpenFireMap prüfen.
- [ ] Eine Runde mit mehreren Objekten und schlechtem Empfang durchführen. Festhalten, welche Schritte aufhalten und ob die Sammlung nach Neustart vollständig ist.

## 5. Weitere Ziele und Freigabe

- [ ] Zweite Feuerwehr mit eigener Repo-Vorlage, Registrierung und Admin-Anleitung einrichten. Trennung von Zugängen und Sammlungen nachweisen.
- [ ] Private Ablage ohne öffentliche Registry vom Veröffentlichungsablauf trennen. Mit lokalem Export und privatem GitHub-Repo beginnen, anschließend Nextcloud/WebDAV prüfen. Weitere Anbieter nach Bedarf anbinden.
- [ ] Zugangskonzept und lokale Speicherung überprüfen. Datenschutz, Übersetzungen und Hilfen aktualisieren. Vor dem Release Regressionstests ausführen und Versionsangaben gemäß AGENTS.md synchronisieren.

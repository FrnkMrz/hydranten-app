# Feuerwehrfotos: Entwicklungsnotizen

Die Foto-Funktion verwendet das Format und die Bearbeitungs-/Einreichungsmodule aus
[open-object-photos](https://github.com/FrnkMrz/open-object-photos). Die vendorte Quelle ist im Ordner
`src/vendor/open-object-photos/README.md` samt vollständiger Commit-SHA vermerkt.

[Schnellstart für das Handy](../help/content/de/photos.md) · [Offene Aufgaben und Praxistest](../planung/foto-naechste-schritte.md)

## GitHub-Anmeldung

Nur für das bestätigte Ziel `ff-rollhofen/fotos-quelle` erscheint die Anmeldung per GitHub App.
Der [Worker](https://github.com/FrnkMrz/open-object-photos/pull/75) akzeptiert als Ursprung ausschließlich https://hydrantenjaeger.de.
`src/services/photo-login.js` sendet die PKCE-Challenge per Formular und hält den Verifier
unter `ofm-photos-login` zehn Minuten gültig. Nach /#photo-return oder beim Wiederöffnen
der installierten App holt sie den Zugang mit dem Verifier ab. Bei 202 versucht die App die Übergabe nach 0,5, 1 und 2 Sekunden erneut.
Die App prüft Repo und Schreibrecht direkt über GitHub, bevor sie einen bisherigen
manuellen Zugang ersetzt. `ofm-photos-session` enthält Ziel, Benutzer-Token und Ablaufzeit.
Nach spätestens acht Stunden ist eine erneute Anmeldung erforderlich. Beim nächsten Zugriff
werden abgelaufene Daten verworfen. Zurücksetzen löscht auch ausstehende Anmeldungen.
Für lokale Tests simuliert Playwright die externen Endpunkte.

## Abhängigkeiten

- OOP `via` ist in [PR #39](https://github.com/FrnkMrz/open-object-photos/pull/39) gemergt.
- Der OOP-Wiederaufnahmevertrag (`requestId`) ist in [PR #40](https://github.com/FrnkMrz/open-object-photos/pull/40) gemergt. Der in der App verwendete Quellstand ist in der Modul-README festgehalten.
- OpenFireMap ordnet Zisternenfotos seit [PR #322](https://github.com/FrnkMrz/OpenFireMapV2/pull/322) zu.

Ein lokaler Checkout von `open-object-photos` muss neben dem App-Repo liegen. `node scripts/sync-oop.mjs <commit>`
kopiert die Reader-, Redaktions- und GitHub-Module sowie die gebaute libheif-js-WebAssembly-Datei. Der Synchronisierungstest
prüft `water_tank`, die Pflichtcheckliste und die Rechtebestätigung. Nach dem Kopieren bleibt der Quellstand in der README
nachvollziehbar. Das minifizierte libheif-Bundle ist vom App-Lint ausgenommen; der übrige vendorte Code wird geprüft.

## Ablauf und Grenzen

- `PHOTO_SUBMIT_ENABLED` ist der Code-Notschalter. Die Funktion ist zusätzlich erst nach ausdrücklicher Aktivierung in den Einstellungen sichtbar.
- Ein Tipp auf der Startkarte führt direkt zur OSM-Bearbeitung. Erst nach Öffnen der Vollbildkarte über den Stift bietet das Formular für unterstützte Objektarten **Foto hinzufügen** an. Die App prüft den Modus beim Antippen des Markers. Bei ungespeicherten Änderungen ist die Aktion gesperrt.
- Der Bearbeitungsdialog bestimmt die Fotoart aus den aktuellen OSM-Tags. Ohne OSM-Anmeldung oder bei einem Ladefehler genügt die Objektart aus den Kartendaten. Bei einem als gelöscht gemeldeten Objekt entfällt die Aktion. Erst die Fototaste öffnet die Kamera. Die Aufnahme löst keinen OSM-Schreibvorgang aus.
- Bei neuen Objekten kann das vorhandene Bild nach erfolgreichem OSM-Upload über **Foto für die Feuerwehr** weiterverwendet werden.
- Foto-Position stammt aus dem frischen Geräte-GPS vor dem Drei-Meter-Versatz. Blickrichtung kommt ausschließlich aus dem Kompass. Die Kamera-Bitmap bleibt flüchtig; nur das durch `renderCleanJpeg` geprüfte JPEG wird gespeichert.
- Die Warteschlange ist je GitHub-Quell-Repo getrennt. Beim Repo-Wechsel verhindert die App, dass unerledigte Fotos versehentlich dem neuen Repo zugeordnet werden.
- Höchstzahl und veröffentlichte Fotos werden über den OOP-Reader abgefragt. Gezählt wird nur das Zielverzeichnis, das die Registry dem Quell-Repo zuordnet. Offene PRs zählen als wartend; gemergte Fotos zählen weiter, bis ihr Bildhash im veröffentlichten Index erscheint; geschlossene, nicht gemergte PRs zählen nicht. Der Reader lädt feste Zellen; die genaue Position bleibt auf dem Gerät. Wenn Registry, Zuordnung oder Index unvollständig sind, bleibt das Foto lokal und der Versand stoppt.
- Jede Übermittlung hat eine deterministische Auftrags-ID aus Repo, Foto-IDs und bereinigten Bildhashes. Geänderte Schwärzungen sind damit ein neuer Einreichungsversuch. Die App speichert die Auftrags-ID vor dem Versand in IndexedDB; bei einer Wiederaufnahme verarbeitet die Sammlung jeweils nur eine Auftragsgruppe, während weitere Fotos und andere fehlgeschlagene Versuche ihre eigenen IDs behalten. Limits werden nur geprüft, wenn GitHub noch keinen Zweig oder Pull Request für diesen Auftrag hat. Bei einer Wiederaufnahme muss der Dateiname zur tatsächlichen PR-Dateiliste gehören, bevor die App das Foto aus der Sammlung löscht. Nach einem geschlossenen, nicht gemergten PR umfasst die ausdrückliche Wiederholung nur die Fotos dieses geschlossenen Versuchs.
- Die Schwärzungsansicht passt das ganze Bild anhand des tatsächlich verfügbaren Viewports ein. Bei 2× bleibt der Canvas scrollbar; **Foto verschieben** schaltet Touch-Gesten zum Scrollen frei. Während des Ziehens wird die neue Schwärzung halbtransparent vorangesehen und erst nach Loslassen übernommen.
- Statusmeldungen der vendorten GitHub-Einreichung werden in der App auf lokalisierte Texte abgebildet. Token-, Zugriffs-, Rate-Limit-, Netzwerk- und allgemeine Fehler behalten fehlgeschlagene Fotos in der lokalen Sammlung.
- `src/components/photo-submission.test.js` deckt die Fit-Berechnung, Live-Vorschau, Sammlung, erfolgreiche Einreichung, geschlossene PRs sowie lokalisierte Fehler und Fortschritte ab. Die echte Kamera/GPS-/iPhone-Abnahme bleibt manuell.

## Speicherung und Datenschutz

`photo-queue` und `photo-submitted` liegen in IndexedDB. Der manuelle Token bleibt in `localStorage` unter `ofm-photos-token`; er
steht nie in URL oder Log. Die Datenschutzerklärung, Content Security Policy und `/help/`-Anleitung müssen bei Änderungen
an Hosts, Datenfeldern, Speicherfristen oder sichtbaren Abläufen gemeinsam aktualisiert werden.

## Prüfungen vor der Pilotfreigabe

`npm run lint`, `npm run verify:i18n`, `npm run help:build`, `npm test` und `npm run build` ausführen. Die App-E2E-Prüfung
soll GitHub-Aufrufe mocken und Abbruchfälle vor/nach Branch- und PR-Erstellung abdecken. Für die endgültige Freigabe am
iPhone sind Safari und die installierte PWA zu prüfen: Kamera, GPS/Kompass, Schwärzen per Finger, Zoom, Offline-Sammlung
und Wiederaufnahme bei unterbrochener Verbindung.

## QR-Import

Open Object Photos erzeugt beim Seitenbau unter „Meine Fotos“ für registrierte Ziele PNGs mit dem Inhalt `https://hydrantenjaeger.de/#setup=owner/repo`. QR-Bilder werden mit jsQR auf dem Gerät gelesen. Der URL-Teil hinter # wird nach dem Öffnen entfernt. Die App akzeptiert genau eine passende Nicht-Test-Zuordnung aus der festen Registry. Weder Zugangsdaten noch alternative Hosts werden aus dem QR-Code übernommen. Der Dialog prüft die Zuordnung, keine GitHub-Rechte. Tests in `tests/e2e/photo-setup.spec.js` verwenden das generierte Rollhofener PNG und eine simulierte Registry.

Beide QR-Eingaben verwenden `src/services/qr-image.js`. Die Datei bleibt bis zum Abschluss der Auswertung ausgewählt. Falls die Bitmap nicht gelesen oder kein Code erkannt wird, folgt ein zweiter Versuch über ein lokales Bild mit temporärer Blob-URL. Die App versucht die QR-Erkennung des Browsers, sofern verfügbar, und nutzt sonst jsQR. Bilder werden lokal verarbeitet. Die mobilen Tests simulieren einen fehlgeschlagenen Bitmap-Aufruf für Kamera und Dateiauswahl. Ein Test auf einem echten iPhone bleibt erforderlich.

## Status und Neustart

Nach erfolgreicher Anmeldung für Rollhofen bestätigt ein Dialog den Schreibzugriff.
Die Einstellungen prüfen den Zugriff bei aktiviertem Versand beim Öffnen und bei Rückkehr in den Vordergrund erneut
(GET auf das gewählte Repo, ohne Fotoübertragung). Nur ein passendes Repo mit Schreibrecht zeigt „Mit GitHub verbunden“.
Netzprobleme, fehlendes Schreibrecht und fehlende Anmeldung haben getrennte Anzeigen. Die lokale Ablaufzeit
beendet die grüne Anzeige auch bei geöffneter Ansicht. Für Rollhofen bleibt die manuelle Eingabe ausgeblendet.
„GitHub-Verbindung trennen“ entfernt Zugang und laufende Anmeldung lokal. Andere Ziele behalten die manuelle Einrichtung.
Der bestätigte Reset entfernt ausschließlich die Fotoeinstellungen aus localStorage und blockiert bei wartenden Bildern im aktuellen Repo. IndexedDB, OSM-Zugang und GitHub selbst bleiben unverändert.

## Bildschirmfotos und Feuerwehrauswahl

Der Scanner prüft eine lokale Darstellung mit maximal 800 Pixeln an der längsten Seite. Bei größeren Bildern ohne Treffer versucht er bis zu 1600 Pixel, um kleine Codes zu erhalten.

Die Fotoeinrichtung zeigt keine Liste der registrierten Feuerwehren. QR-Bild, Kamera und Einrichtungslink prüfen das angegebene Ziel auf einen eindeutigen aktiven Registry-Eintrag.

Der explizite Abmeldeknopf in `settings-view.js` ruft `clearPhotoSettings()` auf und ersetzt die Fotokarte, damit auch Eingaben und laufende Anmeldungen verworfen werden. Die automatische OSM-Abmeldung bei abgelaufener Sitzung lässt die Fotoeinstellungen bestehen. Beim bewussten Abmelden bleiben Fotos und Einreichungen in IndexedDB nach Repo getrennt. Sie werden nach erneuter Einrichtung desselben Ziels wieder sichtbar. Die Sperre beim separaten Foto-Reset mit wartenden Fotos bleibt bestehen.

## Verbindungsprüfung, Beleg und Wiederaufnahme

„Verbindung prüfen“ liest für Rollhofen die GitHub-Berechtigungen und separat die Zuordnung
in der Registry. Nur bei genau einem aktiven Treffer folgt ein Abruf von manifest.json
ohne Anmeldedaten oder Standort. Eine erreichbare öffentliche Datei belegt keine Schreibrechte.
Die Prüfung erstellt weder Zweige noch Einreichungen.

Der Editor übernimmt das Ziel beim Öffnen, beendet die Positionsverfolgung und hält nach Abschluss
keine Rohaufnahme für die Anzeige des Belegs vor. Vor dem ersten Schreibzugriff speichert die App
die bereinigte Aufnahme mit Auftrags-ID in IndexedDB. Nach einem unklaren Ergebnis wird über die
Sammlung mit derselben ID fortgesetzt. Die App sendet nach erneuter Anmeldung nichts automatisch.

`commitSubmission` schreibt den Beleg und aktualisiert beide IndexedDB-Speicher in einer Transaktion.
Vor jeder Änderung müssen Repo, Auftrags-ID, Bildhash, Name und Art zum gespeicherten Bild passen.
Ein Konflikt bricht die gesamte Transaktion ab. Ein geschlossener, nicht gemergter PR behält die
Fotos. Bei einem Teilerfolg bleiben unbestätigte Dateien in der Sammlung. Das eingebundene OOP-Modul
prüft auch bei verlorener Erstellungsantwort und wiederverwendetem Zweig die GitHub-Dateiliste.

Die Tests `photo-submission.spec.js` und `photo-recovery.spec.js` ersetzen GitHub und die Verzeichnisse
durch lokale Antworten. Das Kamerabild entsteht in Chromium auf einem Canvas. WebKit und Chromium
prüfen die Wiederaufnahme nach einem Neustart, die veraltete Antwort und den Abbruch der Transaktion.

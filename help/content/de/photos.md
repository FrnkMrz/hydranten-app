---
title: Fotos für <em>deine Feuerwehr.</em>
nav: Feuerwehrfotos
eyebrow: Fotos
summary: Objektfotos sicher schwärzen, sammeln und zur Prüfung einreichen.
description: Einrichtung und Nutzung der Feuerwehrfoto-Funktion in Hydranten Jäger.
lead: Mit der Kamera vor Ort fotografieren, sensible Details schwärzen und das geprüfte Foto an die eigene Feuerwehr senden.
order: 9
languages: de, en
---

## Kurzablauf {#ablauf}

Öffne ein vorhandenes Objekt auf der Karte und wähle **Foto für die Feuerwehr**. Oder nutze die Fotoaktion nach einem erfolgreichen OSM-Upload. Fotografiere das Objekt, schwärze Personen, Kennzeichen und Adressen und bestätige die Prüfliste. Du kannst das bereinigte Foto zunächst in der Sammlung ablegen oder es direkt als Pull Request einreichen.

Die Feuerwehr prüft den Pull Request. Erst nach Freigabe und Veröffentlichung erscheint das Foto im Fotoverzeichnis und in OpenFireMap. Das Hochladen eines Hydranten nach OpenStreetMap und das Einreichen eines Fotos sind getrennte Schritte.

## Einmal einrichten {#einrichten}

1. Öffne **Einstellungen** und aktiviere **Fotos für meine Feuerwehr**.
2. Trage das Quell-Repo im Format `konto/repo` ein.
3. Lege bei GitHub einen Fine-grained-Token an. Wähle nur das Quell-Repo und gib **Contents** und **Pull requests** die Rechte **Read and write**. Bei einem Organisations-Repo muss die Organisation den Token erlauben.
4. Füge den Token in der App ein und übernimm die Einstellungen. Der Token bleibt lokal in diesem Browserprofil. Er wird nie in einen Link geschrieben.

Verwende nur ein Quell-Repo pro Gerät. Wenn du das Repo änderst, werden wartende Fotos weiterhin dem bisherigen Repo zugeordnet.

## Foto vorbereiten {#schwaerzen}

Ziehe schwarze Flächen über Gesichter, Personen, lesbare Kennzeichen, Hausnummern, Namen und Adressen. Während des Ziehens siehst du eine Vorschau. Die Lupentaste schaltet zwischen **2×** und **Ganzes Foto** um. Mit der Handtaste kannst du ein vergrößertes Bild verschieben; tippe erneut darauf, um wieder zu schwärzen. Der Haken zeigt aktive Lupen- und Verschiebe-Modi an. **Rückgängig** entfernt die letzte Fläche; **Alles entfernen** setzt die Schwärzung zurück. Die Namen der Symboltasten stehen auch als Kurzinfo beim Darüberfahren bereit.

Prüfe anschließend alle Punkte der Liste. Fotografiere nur von öffentlichen Wegen aus und nicht in Fenster, Carports oder Gärten hinein. Die Rechtebestätigung ist erforderlich, bevor ein Foto gespeichert oder eingereicht wird.

Die App speichert für diesen Fotoablauf nur die neu erzeugte, geschwärzte JPEG-Datei. Das ungeschwärzte Kamerabild bleibt nur während der Bearbeitung im Arbeitsspeicher.

## Mit QR-Code oder Link einrichten {#qr}

Öffne den Einrichtungslink deiner Feuerwehr auf dem Handy oder scanne den Code mit der Handykamera. Für die FF Rollhofen gibt es den [Einrichtungslink für Rollhofen](https://hydrantenjaeger.de/#setup=ff-rollhofen/fotos-quelle).

1. Nutzt du die installierte App? Öffne sie direkt. Tippe auf **OSM Login** oder deinen Namen und scrolle zu **Fotos für meine Feuerwehr**. Mit **QR-Code scannen** fotografierst du den Code. Mit **QR-Bild auswählen** öffnest du das gespeicherte Bild auf demselben Handy.
2. Prüfe den Namen der Feuerwehr, das Quell-Repo und das Fotoverzeichnis. Tippe nur bei deinem Ziel auf **Konfiguration übernehmen**. Die App aktiviert Fotos und hebt **Jetzt einreichen** hervor. Jedes Senden bestätigst du selbst.
3. Fehlt dein persönlicher Zugang, tippe auf **GitHub-Token anlegen** und folge den GitHub-Schritten unter [Einrichtung](#einrichten). Der QR-Code enthält keinen Token.

Die App liest das Bild lokal und braucht für die Liste registrierter Ziele Internet. Bei einem Wechsel sperren wartende Fotos die Umstellung. Nach einem bestätigten Wechsel entfernt die App den alten Token auf diesem Gerät. Die manuelle Einrichtung bleibt verfügbar.

## Sammlung und Einreichen {#sammlung}

**In Sammlung legen** speichert das bereinigte Foto lokal. So kannst du bei schlechtem Empfang später mehrere Fotos gemeinsam senden. **Jetzt einreichen** sendet nur das aktuelle Foto. Der Sammelversand zeigt das Ziel-Repo und fragt vor dem Senden erneut nach der Rechtebestätigung. Bei fehlender Verbindung bleiben Fotos in der Sammlung.

Nach dem Senden zeigt die App den Link zum Pull Request. Unter **Eingereicht** findest du Nummer, Datum und Anzahl. Der Status wird beim Öffnen abgerufen. **Freigegeben** bedeutet, dass der Pull Request gemergt wurde. Das Foto kann danach noch etwas Zeit brauchen, bis es im Fotoverzeichnis erscheint.

Wird ein Pull Request geschlossen, bleiben die Fotos in der Sammlung. Erst **Bewusst als neuen Pull Request einreichen** startet einen neuen Versuch. Dabei werden nur die Fotos aus dem geschlossenen Versuch erneut gesendet; inzwischen neu abgelegte Fotos bleiben separat in der Sammlung.

Der Link **Meine Fotos** öffnet die OOP-Verwaltungsseite. Dort kannst du eine Einreichung zurückziehen oder löschen; den GitHub-Token musst du dort separat eingeben.

## Wenn etwas nicht klappt {#probleme}

- **Kein Zugriff:** Prüfe Repo-Auswahl, Token-Rechte und eine mögliche Freigabe durch die Organisation.
- **Token abgelaufen:** Erstelle bei GitHub einen neuen Token und übernimm ihn in den Einstellungen.
- **Offline:** Lege das Foto in die Sammlung und reiche es später ein.
- **Unklar, ob gesendet:** Öffne den gespeicherten Pull-Request-Link, bevor du erneut sendest.
- **Foto löschen:** Öffne die Sammlung und lösche den Eintrag. Ein bereits eingereichter Pull Request muss in GitHub geschlossen werden.

## Datenschutz {#datenschutz}

Beim Einrichten prüft die App den Zugriff auf das Quell-Repo. Beim Öffnen der Liste **Eingereicht** fragt sie den Status gespeicherter Pull Requests ab. Für die Höchstzahl zählt sie nur Fotos aus dem zugeordneten Zielverzeichnis und noch nicht veröffentlichte Einreichungen. Offene PRs zählen; gemergte Fotos zählen weiter, bis sie im veröffentlichten Verzeichnis erscheinen. Geschlossene, nicht gemergte PRs zählen nicht weiter. Die Zuordnung kommt aus der Foto-Registry. Dafür lädt die App feste, ungefähr 100 m große Zellen; die genaue Position wird nicht übertragen. Beim Einreichen gehen bereinigte Fotos mit Aufnahmeort, optionaler Blickrichtung und Datum sowie Dateinamen an GitHub. GitHub zeigt das Konto der einreichenden Person als Autor des Pull Requests. Die Feuerwehr ist für Prüfung und Veröffentlichung verantwortlich. Die Datenschutzerklärung der App beschreibt die Übertragung und lokale Speicherung im Detail.

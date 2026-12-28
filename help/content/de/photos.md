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

## Zu Hause einrichten {#einrichten}

Du kannst den Zugang ohne Foto und ohne Änderung an der Karte einrichten. Du brauchst Internet und ein GitHub-Konto mit Schreibzugriff auf das registrierte Eingangsrepo deiner Feuerwehr. Dafür musst du dich bei OpenStreetMap nicht anmelden.

**FF Rollhofen auf dem iPhone**

1. Öffne in den Einstellungen **Fotos für meine Feuerwehr**. Tippe auf **QR-Code scannen** oder öffne den [Einrichtungslink für Rollhofen](https://hydrantenjaeger.de/#setup=ff-rollhofen/fotos-quelle). Prüfe das Ziel und tippe auf **Konfiguration übernehmen**.
2. Tippe auf **Mit GitHub anmelden** und bestätige bei GitHub.
3. Bei Erfolg erscheint **Mit GitHub verbunden**. Tippe auf **Schließen**. Du kannst jetzt Fotos an die FF Rollhofen senden.

Unter **Fotos für meine Feuerwehr** zeigt **✓ Mit GitHub verbunden** den geprüften Zugang. Für Rollhofen gibt es kein Tokenfeld. Bei **Nicht mit GitHub verbunden** tippe auf **Mit GitHub anmelden**. Falls die Prüfung gerade nicht möglich ist, prüfe die Internetverbindung und öffne die Einstellungen erneut. Bei fehlendem Schreibzugriff prüfe das GitHub-Konto mit deiner Feuerwehr. **GitHub-Verbindung trennen** entfernt den Zugang auf diesem Gerät und behält die Feuerwehr.

**Verbindung prüfen** zeigt dir auch, ob das Fotoverzeichnis erreichbar ist. Du kannst das zu Hause ohne Foto testen. Der Knopf sendet kein Bild und braucht keinen Standort.

Falls Safari offen bleibt, wechsle zur ursprünglichen App zurück. Sie übernimmt den Zugang automatisch. Nach spätestens acht Stunden meldest du dich erneut an. Du musst nichts kopieren. Beim ersten erfolgreichen Wechsel ersetzt der neue Zugang den bisherigen Token auf diesem Gerät. Bei GitHub bleibt der alte Token gültig, bis du ihn widerrufst oder er abläuft.

## Andere Feuerwehren mit Token einrichten {#manuell}

1. Öffne [Hydranten Jäger](https://hydrantenjaeger.de/) auf dem Handy so, wie du die App später nutzen willst. Falls du sie auf dem Home-Bildschirm installiert hast, öffne sie dort.
2. Tippe unten auf **OSM Login** oder auf deinen **Benutzernamen**. Damit öffnest du die Einstellungen.
3. Scrolle zu **Fotos für meine Feuerwehr** und aktiviere **Fotos an meine Feuerwehr senden**.
4. Trage unter **Quell-Repo der Feuerwehr** das Ziel deiner Wehr ein.
5. Tippe auf **GitHub-Token anlegen**. Ein Token ist ein persönlicher Zugangsschlüssel. Melde dich bei GitHub an, falls nötig.
6. Prüfe bei GitHub **Resource owner**. Wähle unter **Repository access** **Only select repositories** und dort das Repo deiner Wehr. Erlaube **Contents** und **Pull requests** jeweils **Read and write**.
7. Tippe auf **Generate token** und kopiere den Schlüssel. Wechsle zurück zur App, füge ihn unter **Token einfügen** ein und tippe auf **Foto-Einstellungen übernehmen**. Halte den Schlüssel geheim. Die App speichert ihn in diesem Browserprofil.

**Daran erkennst du den Erfolg**
Bei manueller Einrichtung erscheint **Zugang eingerichtet für** mit dem gewählten Ziel. Damit hat die App das Repo erreicht. Ob der Versand klappt, zeigt die erste Einreichung.

Wähle unter **Bevorzugte Aktion** die Option **Jetzt einreichen**. Damit hebt die App den Knopf hervor. Du entscheidest bei jedem Foto selbst, ob du es sendest.

Öffne **Sammlung und Einreichungen** und prüfe das angezeigte Ziel. **Hier kannst du für heute aufhören.** Bis hierhin hast du kein Foto hochgeladen.

Fehlt die Organisation oder das Repo bei GitHub? Prüfe dein GitHub-Konto und lass die Feuerwehr den Zugriff oder den Token freigeben. [Hilfe von GitHub](https://docs.github.com/de/authentication/keeping-your-account-and-data-secure/managing-your-personal-access-tokens)

## Erstes Foto vor Ort {#ablauf}

Ein Tipp auf einen Punkt auf der Startkarte führt direkt zur Bearbeitung. Für ein Foto brauchst du keine OSM-Anmeldung und musst keine Kartendaten ändern.

1. Tippe unten links auf den **Stift** und dann auf den Hydranten. Wähle **Foto hinzufügen**. Erlaube Kamera und Standort und fotografiere den Hydranten.
2. Schwärze sensible Stellen, prüfe die Liste und bestätige die Bildrechte.
3. Tippe auf **Jetzt einreichen**. Ohne Netz bleibt das Foto in der Sammlung. Sende es später von dort.
4. Unter **Sammlung und Einreichungen** findest du nach erfolgreichem Versand die Nummer des Pull Requests. Das ist die Einreichung zur Prüfung durch die Feuerwehr.

**Foto hinzufügen** ist bei ungespeicherten Änderungen gesperrt. Speichere zuerst deine Änderungen und öffne den Hydranten erneut über den Stift. Wenn du die Änderungen zurücknimmst, kannst du sofort fotografieren.

**Was ist mit meinem Foto passiert?**

- **In Prüfung** mit einer Nummer bedeutet, dass die Feuerwehr das Bild prüfen kann. Die Freigabe steht noch aus.
- **Nur auf diesem Gerät gespeichert** bedeutet, dass du es später über **Sammlung und Einreichungen** senden kannst. Bei abgelaufener Anmeldung tippe auf **Mit GitHub anmelden** und öffne danach die Sammlung.
- **Versand nicht bestätigt** bedeutet, dass die Antwort fehlt. Öffne die Sammlung und versuche es mit denselben Bildern erneut. Die App prüft zuerst, ob bereits eine Einreichung existiert.

Der Hinweis bleibt stehen, bis du auf **Fertig** tippst. Bei einem Sammelversand bleiben unbestätigte Fotos in der Sammlung.

Bei einem neuen Hydranten kannst du nach dem erfolgreichen OSM-Upload über **Foto für die Feuerwehr** das bereits aufgenommene Bild verwenden. Erst nach Freigabe und Veröffentlichung erscheint ein eingereichtes Foto im Verzeichnis und in OpenFireMap.

## Foto vorbereiten {#schwaerzen}

Ziehe schwarze Flächen über Gesichter, Personen, lesbare Kennzeichen, Hausnummern, Namen und Adressen. Während des Ziehens siehst du eine Vorschau. Die Lupentaste schaltet zwischen **2×** und **Ganzes Foto** um. Mit der Handtaste kannst du ein vergrößertes Bild verschieben; tippe erneut darauf, um wieder zu schwärzen. Der Haken zeigt aktive Lupen- und Verschiebe-Modi an. **Rückgängig** entfernt die letzte Fläche; **Alles entfernen** setzt die Schwärzung zurück. Die Namen der Symboltasten stehen auch als Kurzinfo beim Darüberfahren bereit.

Prüfe anschließend alle Punkte der Liste. Fotografiere nur von öffentlichen Wegen aus und nicht in Fenster, Carports oder Gärten hinein. Die Rechtebestätigung ist erforderlich, bevor ein Foto gespeichert oder eingereicht wird.

Die App speichert für diesen Fotoablauf nur die neu erzeugte, geschwärzte JPEG-Datei. Das ungeschwärzte Kamerabild bleibt nur während der Bearbeitung im Arbeitsspeicher.

## Mit QR-Code oder Link einrichten {#qr}

Öffne den Einrichtungslink deiner Feuerwehr auf dem Handy oder scanne den Code mit der Handykamera. Für die FF Rollhofen gibt es den [Einrichtungslink für Rollhofen](https://hydrantenjaeger.de/#setup=ff-rollhofen/fotos-quelle).

1. Nutzt du die installierte App? Öffne sie direkt. Tippe auf **OSM Login** oder deinen Namen und scrolle zu **Fotos für meine Feuerwehr**. Mit **QR-Code scannen** fotografierst du den Code. Mit **QR-Bild auswählen** öffnest du das gespeicherte Bild auf demselben Handy.
2. Prüfe den Namen der Feuerwehr, das Quell-Repo und das Fotoverzeichnis. Tippe nur bei deinem Ziel auf **Konfiguration übernehmen**. Die App aktiviert Fotos und hebt **Jetzt einreichen** hervor. Jedes Senden bestätigst du selbst.
3. Für Rollhofen tippe auf **Mit GitHub anmelden**. Bei anderen Wehren füge deinen Token unter **Token einfügen** ein und tippe auf **Foto-Einstellungen übernehmen**. Das Repo ist bereits eingetragen.
4. Nur bei manueller Einrichtung ohne Zugang tippe auf **GitHub-Token anlegen** und folge den GitHub-Schritten unter [Einrichtung](#manuell). Der QR-Code enthält keinen Token.

Die App liest das Bild lokal und braucht für die Liste registrierter Ziele Internet. Bei einem Wechsel sperren wartende Fotos die Umstellung. Nach einem bestätigten Wechsel entfernt die App den alten Token auf diesem Gerät. Die manuelle Einrichtung bleibt verfügbar.

Kann die App das Bild nicht öffnen, wähle eine PNG- oder JPEG-Datei. Erkennt sie keinen Code, fotografiere ihn vollständig mit weißem Rand. Bei einem unbekannten Ziel prüfe den Einrichtungslink mit deiner Feuerwehr.

## Fotozugang prüfen oder neu beginnen {#reset}

**Abmelden** entfernt auch die Feuerwehr, den lokalen Fotozugang und deine Fotoeinstellungen. Wartende Fotos bleiben auf diesem Gerät. Richte dieselbe Feuerwehr erneut ein, um sie wieder in der Sammlung zu sehen. Wenn nur die OSM-Sitzung abläuft, bleibt die Fotoeinrichtung erhalten.

Nur bei manueller Einrichtung kopierst du den Token bei GitHub und wechselst in denselben Tab oder dieselbe installierte App zurück, in der du die Einrichtung begonnen hast. GitHub fügt den Token nicht automatisch ein.

Bei manueller Einrichtung bleibt **✓ Fotozugang eingerichtet** beim erneuten Öffnen sichtbar. Das bedeutet, dass der Zugang gespeichert ist. Ob der Token weiterhin gültig ist und schreiben darf, zeigt erst die nächste Einreichung.

**Fotoeinrichtung zurücksetzen** bringt dich nach Bestätigung zurück zum QR-Scan. Nur Fotoziel, Token im Browser, Aktivierung und bevorzugte Aktion werden entfernt. Bei wartenden Fotos bleibt die Einrichtung erhalten. Deine OSM-Anmeldung und die Liste der Einreichungen bleiben bestehen. Um einen Token bei GitHub zu sperren, widerrufe ihn dort.

## Sammlung und Einreichen {#sammlung}

**In Sammlung legen** speichert das bereinigte Foto lokal. So kannst du bei schlechtem Empfang später mehrere Fotos gemeinsam senden. **Jetzt einreichen** sendet nur das aktuelle Foto. Der Sammelversand zeigt das Ziel-Repo und fragt vor dem Senden erneut nach der Rechtebestätigung. Bei fehlender Verbindung bleiben Fotos in der Sammlung.

Nach dem Senden zeigt die App den Link zum Pull Request. Unter **Eingereicht** findest du Nummer, Datum und Anzahl. Der Status wird beim Öffnen abgerufen. **Freigegeben** bedeutet, dass der Pull Request gemergt wurde. Das Foto kann danach noch etwas Zeit brauchen, bis es im Fotoverzeichnis erscheint.

Wird ein Pull Request geschlossen, bleiben die Fotos in der Sammlung. Erst **Bewusst als neuen Pull Request einreichen** startet einen neuen Versuch. Dabei werden nur die Fotos aus dem geschlossenen Versuch erneut gesendet; inzwischen neu abgelegte Fotos bleiben separat in der Sammlung.

Der Link **Meine Fotos** öffnet die OOP-Verwaltungsseite. Dort kannst du eine Einreichung zurückziehen oder löschen; den GitHub-Token musst du dort separat eingeben.

## Wenn etwas nicht klappt {#probleme}

- **Kein Zugriff:** Prüfe Repo-Auswahl, Token-Rechte und eine mögliche Freigabe durch die Organisation.
- **Token abgelaufen:** Tippe auf **Token verwerfen**. Erstelle bei GitHub einen neuen Token und übernimm ihn in den Einstellungen.
- **Offline:** Lege das Foto in die Sammlung und reiche es später ein.
- **Unklar, ob gesendet:** Öffne den gespeicherten Pull-Request-Link, bevor du erneut sendest.
- **Foto löschen:** Öffne die Sammlung und lösche den Eintrag. Ein bereits eingereichter Pull Request muss in GitHub geschlossen werden.

## Datenschutz {#datenschutz}

Beim Einrichten prüft die App den Zugriff auf das Quell-Repo. Beim Öffnen der Liste **Eingereicht** fragt sie den Status gespeicherter Pull Requests ab. Für die Höchstzahl zählt sie nur Fotos aus dem zugeordneten Zielverzeichnis und noch nicht veröffentlichte Einreichungen. Offene PRs zählen; gemergte Fotos zählen weiter, bis sie im veröffentlichten Verzeichnis erscheinen. Geschlossene, nicht gemergte PRs zählen nicht weiter. Die Zuordnung kommt aus der Foto-Registry. Dafür lädt die App feste, ungefähr 100 m große Zellen; die genaue Position wird nicht übertragen. Beim Einreichen gehen bereinigte Fotos mit Aufnahmeort, optionaler Blickrichtung und Datum sowie Dateinamen an GitHub. GitHub zeigt das Konto der einreichenden Person als Autor des Pull Requests. Die Feuerwehr ist für Prüfung und Veröffentlichung verantwortlich. Die Datenschutzerklärung der App beschreibt die Übertragung und lokale Speicherung im Detail.

Die optionale Anmeldung für Rollhofen läuft über den Cloudflare Worker `oop-photo-login.aedjaeger.workers.dev`. Der Prüfschlüssel gilt zehn Minuten, der einmalige Code höchstens drei Minuten. Fotos gehen direkt an GitHub.

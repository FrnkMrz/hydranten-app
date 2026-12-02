---
title: So funktioniert's <em>technisch.</em>
nav: Technik
eyebrow: Unter der Haube
icon: i-code
topnav: yes
summary: Datenquellen, 3-Meter-Rechnung, OAuth, Upload, Sicherheit.
description: Wie Hydranten Jäger gebaut ist – Web-App ohne eigenen Server, Hydrantendaten aus OpenFireMap und Overpass, 3-Meter-Versatz, OAuth 2.0 mit PKCE, Upload zu OpenStreetMap, Sicherheit und Datenschutz.
lead: Für alle, die wissen wollen, was beim Tippen passiert. Kurz gesagt läuft alles in deinem Browser. Gespeichert wird direkt in OpenStreetMap, einen eigenen Server mit deinen Daten gibt es nicht.
order: 9
---

## Auf einen Blick {#ueberblick}

:::diagram architecture
Die App läuft komplett im Browser. Sie spricht direkt mit OpenStreetMap, den Datenquellen für die Karte und den Kartenkacheln. Einen Server von Hydranten Jäger mit Nutzerdaten gibt es nicht.
:::

- **Kein eigenes Backend.** hydrantenjaeger.de liefert nur statische Dateien aus (GitHub Pages). Alles Weitere passiert in deinem Browser.
- **Daten gehören OpenStreetMap.** Was du einträgst, landet direkt in der freien Weltkarte, unter der [Open Database License](https://www.openstreetmap.org/copyright).
- **Offen.** Der komplette Code liegt auf [GitHub](https://github.com/FrnkMrz/hydranten-app) (MIT-Lizenz).

## Die Web-App {#web-app}

| Baustein | Wofür |
| --- | --- |
| **Vanilla JavaScript** (ES-Module) | Die ganze App, ohne Framework. Klein und schnell geladen. |
| **Vite** | Entwicklungsserver und Produktions-Build. |
| **Tailwind CSS** | Gestaltung. |
| **Leaflet** | Die Karten auf dem Startbildschirm und im Formular. |
| **vite-plugin-pwa / Workbox** | Service Worker: App-Dateien offline verfügbar, Update-Hinweis. |
| **geolib** | Geodätische Berechnung des 3-Meter-Versatzes. |
| **piexifjs** | GPS-Position in die Bilddaten (EXIF) des gespeicherten Fotos schreiben. |
| **pmtiles** und Vektor-Kacheln | Die Hydranten-Datensätze der Länder und die OpenFireMap-Karte lesen. |
| **MapLibre GL** | Die OpenFireMap-Grundkarte als Vektorkarte zeichnen (WebGL). |

Die App ist eine **Progressive Web App**. Der Service Worker speichert die App selbst (HTML, JavaScript, CSS, Symbole), damit sie schnell startet. Kartenkacheln und Hydrantendaten brauchen eine Verbindung. Einmal pro Stunde sucht die App nach einer neuen Version und fragt dann, bevor sie neu lädt. So geht kein angefangener Eintrag verloren.

## Woher die Hydranten kommen {#daten-laden}

:::diagram loading
Erst der schnelle Datensatz des Landes, dann der Live-Abgleich mit Overpass. Außerhalb der abgedeckten Länder fragt die App Overpass direkt.
:::

Die App lädt alle Punkte mit `emergency=fire_hydrant`, `water_tank`, `suction_point` und `defibrillator` im sichtbaren Kartenausschnitt, ab Zoomstufe 14.

:::steps
1. **Datensatz des Landes:** Die [OpenFireMap-Pipeline](https://openfiremap.org/) (`pipeline.openfiremap.org`) erzeugt aus OpenStreetMap PMTiles-Dateien: eine für Deutschland, Österreich, die Schweiz, Liechtenstein und Luxemburg (jede Nacht) und je eine für die übrigen Länder Europas sowie für Japan, Taiwan und Malaysia mit Singapur und Brunei (meist einmal pro Woche). Russland, die Ukraine, Belarus und die Türkei sind nicht dabei. Welche Länder-Dateien es gibt, steht in einer Liste (`eu/regions.json`). Die App nimmt nur die Datei des Landes, in dem der Ausschnitt liegt. An einer Grenze liest sie beide Länder und führt die Punkte zusammen. Fehlt eines der Länder, gilt Schritt 3. Die App lädt per HTTP-Range-Anfrage nur die Kacheln, die sie braucht. Die Karte ist damit nach wenigen hundert Millisekunden gefüllt.
2. **Live-Abgleich:** Danach fragt die App bei Overpass nur nach Punkten, die **neuer** sind als der Stand des Datensatzes (`newer:`). Bei zwei Ländern zählt der ältere Stand. Diese Punkte ersetzen die alten. Klappt der Abgleich nicht, bleibt der Stand des Datensatzes sichtbar. Ist ein Länder-Datensatz älter als zehn Tage, lädt die App den Ausschnitt gleich ganz von Overpass.
3. **Overpass direkt:** Außerhalb der abgedeckten Länder oder wenn ein Datensatz nicht erreichbar ist, kommen alle Punkte von Overpass.
:::

**Ausfallsicherheit bei Overpass.** Die öffentlichen Overpass-Server sind oft ausgelastet. Die App wechselt deshalb zwischen vier Instanzen: `overpass-api.de`, `lz4.overpass-api.de`, `z.overpass-api.de` und `overpass.kumi.systems`. Bei Netzfehlern, Zeitüberschreitung (12 s je Anfrage), Überlastung (429, 5xx) oder anderen HTTP-Fehlern ist der nächste dran. Ein Server, der gerade gebremst hat, pausiert 30 bis 90 Sekunden. Nur bei HTTP 400 bricht sie sofort ab, weil eine fehlerhafte Abfrage auf jedem Server scheitert.

**Zwischenspeicher.** Bereits geladene Ausschnitte (bis zu zwölf) hält die App drei Minuten im Speicher. Kleine Kartenbewegungen lösen so keine neue Anfrage aus.

## Die OpenFireMap-Grundkarte {#grundkarte}

Der voreingestellte Kartenstil *OpenFireMap* ist eine Vektorkarte. Die App lädt dafür eine PMTiles-Datei von `pipeline.openfiremap.org`, wieder nur in den Ausschnitten, die gerade zu sehen sind, und zeichnet sie mit MapLibre über die normale OpenStreetMap-Karte. Der Stil ist auf Einsätze ausgelegt: ruhige Flächen ohne Rot, früh lesbare Hausnummern, Einbahnpfeile, Brücken, Tunnel, Bahnübergänge und einsatzwichtige Gebäude.

Die Karte gibt es für Deutschland, Österreich und die Schweiz. Außerhalb davon, oder wenn die Datei, ein Teilabruf oder WebGL scheitert, bleibt einfach die OpenStreetMap-Karte darunter sichtbar. Die Hydranten selbst sind davon unabhängig. Sie liegen immer als eigene Punkte über der Karte.

## Sofort sichtbar {#sofort-sichtbar}

Nach einem Upload dauert es eine Weile, bis Overpass und der Datensatz des Landes die Änderung kennen. Damit du deinen Hydranten trotzdem sofort siehst, merkt sich die App neue, geänderte und gelöschte Punkte im Browser-Speicher (`created_hydrants`, `updated_hydrants`, `deleted_hydrants`). Beim Zeichnen der Karte legt sie diese Liste über die geladenen Daten. Diese Technik heißt **Optimistic UI**.

## Der 3-Meter-Versatz {#versatz}

:::diagram offset
Ausgangspunkt ist die GPS-Position. Die App geht 3 Meter in Blickrichtung und setzt dort den Marker.
:::

1. **Position:** Beim Auslösen holt die App eine frische Position mit hoher Genauigkeit (`enableHighAccuracy`). Sie akzeptiert sie nur, wenn sie höchstens 20 Sekunden alt und auf 40 Meter genau ist.
2. **Richtung:** Liefert das GPS eine Bewegungsrichtung, nimmt die App diese. Sonst nimmt sie den Kompass: `deviceorientationabsolute` auf Android, `webkitCompassHeading` auf dem iPhone. Ein Tiefpassfilter (Faktor 0,15) glättet das Zittern der Messwerte.
3. **Rechnung:** Mit `computeDestinationPoint` aus geolib berechnet die App den Punkt 3 Meter entfernt in dieser Richtung, auf dem Erdellipsoid und nicht auf einer flachen Karte.
4. **Keine Richtung:** Dann bleibt der Marker auf der GPS-Position.

Der Marker lässt sich danach nur rund 200 Meter (±0,002°) von der Position weg schieben. So landen keine Einträge aus der Ferne in OpenStreetMap.

## Anmeldung mit OAuth 2.0 und PKCE {#anmeldung}

Die App meldet dich nach dem Standard **OAuth 2.0 Authorization Code mit PKCE** an. Das ist das empfohlene Verfahren für Apps ohne eigenen Server:

:::steps
1. Die App erzeugt einen zufälligen **Code-Verifier** und daraus per SHA-256 die **Code-Challenge**. Dazu kommt ein zufälliger **State** gegen untergeschobene Antworten.
2. Sie leitet dich zu `openstreetmap.org/oauth2/authorize` weiter, mit den Rechten `read_prefs` (deinen Namen lesen) und `write_api` (Kartendaten ändern).
3. Du meldest dich **bei OpenStreetMap** an. Die App sieht dein Passwort nie.
4. OpenStreetMap schickt dich mit einem einmaligen Code zurück. Die App prüft den State und tauscht den Code zusammen mit dem Verifier gegen ein Zugriffs-Token.
5. Das Token liegt im Browser-Speicher deines Handys (`osm-auth`) und wird vor dem Ablauf automatisch erneuert.
:::

Die Client-ID der App ist öffentlich. Bei PKCE ist das vorgesehen und kein Geheimnis.

## Hochladen zu OpenStreetMap {#hochladen}

:::diagram upload
Jeder Upload ist ein eigener, kleiner Änderungssatz: öffnen, einen Punkt schreiben, schließen.
:::

Jede Änderung läuft über die OSM-API 0.6 in drei Schritten:

1. **Changeset öffnen** (`PUT /changeset/create`) mit den Tags `created_by=Hydranten Jäger v<Version>`, `comment` (z. B. *„Adding Hydrant in Nürnberg via Hydranten Jäger“*) und `locale`. Den Ortsnamen im Kommentar liefert vorher eine Rückwärtssuche bei **Nominatim**.
2. **Punkt schreiben:** `PUT /node/create` für neue Hydranten. Beim Bearbeiten `PUT /node/<id>` mit der Versionsnummer, die die App beim Öffnen gelesen hat. Beim Löschen `DELETE /node/<id>`.
3. **Changeset schließen** (`PUT /changeset/<id>/close`).

Beim Bearbeiten schreibt die App nur die Tags, die du geändert hast. Hat jemand den Punkt inzwischen geändert (Versionsnummer passt nicht, **409 Conflict**), überschreibt die App nichts. Sie lädt den aktuellen Stand, zeigt, was sich seit dem Laden geändert hat, und du entscheidest: Entwurf behalten oder neu laden. Eine Positionsänderung ist nur möglich, wenn die OSM-API bestätigt, dass der Punkt zu keinem Weg gehört. Ist das unklar, bleibt die Position gesperrt. Alle Werte werden vor dem Senden für XML maskiert. Punkt- und Changeset-IDs prüft die App, bevor sie sie in eine Adresse einsetzt.

## Welche Tags geschrieben werden {#tags}

| Typ in der App | Tags |
| --- | --- |
| Überflur | `emergency=fire_hydrant` + `fire_hydrant:type=pillar` |
| Unterflur | `emergency=fire_hydrant` + `fire_hydrant:type=underground` |
| Wandhydrant | `emergency=fire_hydrant` + `fire_hydrant:type=wall` |
| Trockenhydrant | `emergency=fire_hydrant` + `fire_hydrant:type=dry_hydrant` |
| Zisterne | `emergency=water_tank` |
| Saugstelle | `emergency=suction_point` |
| Defibrillator | `emergency=defibrillator` |

Dazu kommen je nach Typ und Eingabe:

| Angabe | Tag | Werte |
| --- | --- | --- |
| Lage | `fire_hydrant:position` | `sidewalk`, `lane`, `parking_lane`, `green` |
| Durchmesser | `fire_hydrant:diameter` | Millimeter, z. B. `100` |
| Volumen (Zisterne) | `water_tank:volume` | z. B. `100 m3` |
| Nummer | `ref` | Freitext |
| Wasserquelle | `water_source` | `main`, `groundwater`, `pond`, `lake`, `river`, `reservoir` |
| Hinweisschild (Unterflur) | `fire_hydrant:diameter:signed`, `ref:signed` | `yes` / `no` |
| Notiz | `note` | Freitext |
| AED-Angaben | `defibrillator:location`, `access`, `opening_hours`, `indoor`, `level`, `operator`, `phone`, `description`, `ref` | siehe [Defibrillatoren](../aed/#angaben) |

Beim Bearbeiten speichert die App nur die Tags, die du geändert hast. Alle anderen Tags des Punkts bleiben unverändert. Fallen bei einem Typwechsel Tags weg, zeigt die App sie vorher an. Bei Defibrillatoren löscht die App grundsätzlich keine Tags. Welche Tags die App verwendet, steht auch maschinenlesbar in der [taginfo-Datei](/taginfo.json).

## Foto und EXIF {#foto}

Das Foto entsteht aus dem Kamerabild in einem `<canvas>` und bleibt als Blob im Arbeitsspeicher. Es wird nie übertragen. Speicherst du eine Kopie, schreibt `piexifjs` die Position des Hydranten als GPS-EXIF in die JPEG-Datei. Auf dem Handy übergibt die App sie an das Teilen-Menü (Web Share API), am Computer startet ein Download.

## Dienstgrad {#rang}

Für den Dienstgrad fragt die App Overpass, wie viele Punkte mit `emergency=fire_hydrant`, `suction_point` oder `water_tank` zuletzt von deinem OSM-Namen bearbeitet wurden (`node(user:"…")` mit `out count`). Das ist eine weltweite Abfrage ohne Kartenausschnitt. Die App nutzt dafür dieselben vier Server und wartet bis zu 50 Sekunden. Das Ergebnis speichert sie eine Stunde lang.

## Sicherheit {#sicherheit}

- **Content Security Policy:** Die App darf nur Skripte von der eigenen Adresse laden und nur mit fest eingetragenen Diensten sprechen (OpenStreetMap, Overpass, Nominatim, OpenFireMap-Pipeline, Kartenkacheln). Inline-Skripte, Plugins und Frames sind gesperrt.
- **Keine fremden Skripte**, kein Tracking, keine Werbung, keine Cookies.
- **Daten aus OpenStreetMap sind fremder Text.** Namen und Tags gelangen nur maskiert oder als `textContent` in die Seite, nie als HTML.
- **Referrer-Policy** `strict-origin`: Andere Dienste erfahren höchstens, dass eine Anfrage von hydrantenjaeger.de kommt, nicht von welcher Seite.
- **Abhängigkeiten:** Die CI prüft bei jedem Build mit `npm audit` auf bekannte Lücken.

Eine Sicherheitslücke gefunden? Bitte nicht öffentlich melden, sondern an [info@openfiremap.org](mailto:info@openfiremap.org).

## Datenschutz technisch {#datenschutz}

| Wohin | Was | Wann |
| --- | --- | --- |
| GitHub Pages (hydrantenjaeger.de) | IP-Adresse (Server-Log des Hosters) | Beim Aufruf der App und der Doku |
| Kartenkacheln: OpenStreetMap, Esri, OpenTopoMap | IP-Adresse, Kartenausschnitt | Beim Anzeigen der Karte, je nach Kartenstil |
| OpenFireMap-Pipeline | IP-Adresse, Kartenausschnitt | Beim Laden der Hydranten in fast ganz Europa, Japan, Taiwan, Malaysia, Singapur und Brunei und der OpenFireMap-Karte in D, A, CH |
| Overpass-Server | IP-Adresse, Kartenausschnitt, beim Dienstgrad dein OSM-Name | Beim Laden der Hydranten, beim Dienstgrad |
| Nominatim | IP-Adresse, Position des Hydranten | Beim Hochladen (Ortsname für den Kommentar) |
| OpenStreetMap | Token, Hydrantendaten, Position | Beim Anmelden, Hochladen, Bearbeiten, Löschen |

Auf deinem Handy speichert die App im `localStorage`: das Token (`osm-auth`), deinen OSM-Namen und das Profilbild, Sprache, Kartenstil, die letzte Position, die Listen für die sofortige Anzeige und den Dienstgrad-Zwischenstand. Das Foto und deine Kamerabilder werden nie gespeichert oder übertragen. Rechtlich verbindlich ist die [Datenschutzerklärung](/datenschutz/).

Diese Doku selbst lädt nichts von fremden Servern: keine Schriften, keine Skripte, keine Statistik.

## Qualität und Auslieferung {#qualitaet}

Jede Änderung am Code läuft durch eine GitHub-Actions-Pipeline:

1. **Lint** mit ESLint und **Sicherheitsprüfung** der Abhängigkeiten.
2. **Übersetzungen:** Alle 15 Sprachen müssen jeden Text haben. Deutsch und Englisch sind Pflicht.
3. **Unit- und Integrationstests** mit Vitest: Tag-Logik, Anmeldung, Overpass-Ausfallsicherheit, Sicherheitsregeln, Datenschutzseiten.
4. **Produktions-Build**, einschließlich dieser Doku.
5. **Mobile End-to-End-Tests** mit Playwright auf einem simulierten Pixel 5 und iPhone 12: Hydrant anlegen, bearbeiten, Anmeldung, Karte, rechtliche Seiten.

Erst wenn alles grün ist, geht die neue Version auf GitHub Pages online.

## Diese Doku {#doku}

Die Doku entsteht aus Markdown-Dateien im Ordner `help/` des Projekts. Die Screenshots nimmt ein Playwright-Skript automatisch von der echten App auf, im Handy-Format, mit simuliertem GPS, Kompass, Kamera und Login. Dabei misst es die Lage der Knöpfe, damit die Nummern im Bild auch nach einer Änderung der Oberfläche stimmen. Hochgeladen wird dabei nichts.

## Links {#links}

- [Quellcode auf GitHub](https://github.com/FrnkMrz/hydranten-app)
- [OpenFireMap](https://openfiremap.org/): die Karte zu den Daten
- [OSM-Wiki: Hydranten](https://wiki.openstreetmap.org/wiki/DE:Tag:emergency%3Dfire_hydrant)
- [OSM-Wiki: Defibrillatoren](https://wiki.openstreetmap.org/wiki/DE:Tag:emergency%3Ddefibrillator)
- [Overpass API](https://wiki.openstreetmap.org/wiki/DE:Overpass_API)
- [OAuth 2.0 bei OpenStreetMap](https://wiki.openstreetmap.org/wiki/OAuth)

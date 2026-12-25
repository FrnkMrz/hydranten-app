# 🚒 Hydranten Jäger APP (v1.10.0)

**🌐 Live App:** [https://hydrantenjaeger.de](https://hydrantenjaeger.de)

Eine moderne, mobil-optimierte Progressive Web App (PWA) zum Erfassen und Pflegen von Hydranten, Löschwasserstellen und AEDs in OpenStreetMap (OSM).
Entwickelt für Geschwindigkeit, Einhand-Bedienung und Robustheit im Feld.

> **Status**: Version 1.10.0, veröffentlicht am 02.12.2026 ([Release-Notes](https://github.com/FrnkMrz/hydranten-app/releases/tag/v1.10.0))
> *Features: sichere Bearbeitung bestehender Objekte, OpenFireMap-Basiskarte für DACH mit Standardkarten-Fallback sowie Datenschutzerklärung und Impressum auf Deutsch und Englisch.*

### Version 1.10.0 (live seit 02.12.2026)

Version 1.10.0 ist auf [hydrantenjaeger.de](https://hydrantenjaeger.de) verfügbar: bestehende Objekte lassen sich mit Schutz unberührter OSM-Tags bearbeiten; die OpenFireMap-Karte wird innerhalb Deutschlands, Österreichs und der Schweiz genutzt und fällt bei fehlender Abdeckung oder Fehlern auf OpenStreetMap zurück. Details stehen im Changelog unten und in den [Release-Notes](https://github.com/FrnkMrz/hydranten-app/releases/tag/v1.10.0).

### Version 1.8.0 (15.10.2026)

Version 1.8.0 brachte die regionale Datenversorgung für DACHLiLu.

### Version 1.7.0 (15.10.2026)

Version 1.7.0 brachte AED-Unterstützung, einen verbesserten Edit-Modus und die zugehörigen Stabilitätsverbesserungen.

**Enthalten:**

* **AEDs / Defibrillatoren:** AEDs lassen sich über den Erfassungsablauf der App neu eintragen, auf der Karte finden und bearbeiten. Die Kartensuche findet OSM-Knoten mit `emergency=defibrillator`; Marker und Typauswahl zeigen das standardisierte Piktogramm ISO 7010 E010. Zugang, Innen-/Außenlage und Öffnungszeiten können ebenfalls gepflegt werden.
* **Wiederverwendung geladener Kartendaten:** Erfolgreich geladene Kartenausschnitte werden für drei Minuten im Arbeitsspeicher zwischengespeichert (höchstens zwölf Ausschnitte). Wenn ein späterer Kartenausschnitt vollständig darin liegt, entfällt die erneute Overpass-Anfrage.
* **Edit-Modus:** Beim Laden gibt es Abbrechen, bei vorübergehenden Fehlern Wiederholen und bei fehlgeschlagenem Laden eine Rückkehr zur Karte. Ladeabbrüche und Zeitüberschreitungen werden behandelt; AEDs erhalten einen passenden Bearbeitungstitel.
* **Bedienbarkeit:** Fokusdarstellung und reduzierte Animation bei entsprechender Systemeinstellung sind ergänzt.

### AED mit der App erfassen

1. Bei OpenStreetMap anmelden und **Starten** wählen.
2. Ein Foto des AED aufnehmen. Auf der Bestätigungsseite ganz unten **Defibrillator** auswählen (unter den Hydranten-Typen). Es erscheint eine eigene AED-Maske; die Hydranten-Felder sind dann ausgeblendet.
3. Den Standort auf der kleinen Karte prüfen oder anpassen. In der AED-Maske sind alle Angaben freiwillig; „Keine Angabe“ speichert nichts: Standortbeschreibung (mit Schnellwahl), Zugang, Zugangszeiten, Innenraum, Ebene (nur bei „Drinnen“) und unter „Mehr Angaben“ Betreiber, Telefon, Notiz und Nummer am Gerät.
4. Die Zusammenfassung „Das wird gespeichert“ prüfen und zu OpenStreetMap hochladen. Bestehende AEDs lassen sich über ihren Kartenmarker öffnen und bearbeiten: Die Maske zeigt die bisherigen Werte, Änderungen erscheinen als „alt → neu“. Es wird nie ein Tag gelöscht, ein leeres Feld ändert nichts, fremde Tags und ein vorhandener Zugangscode (`defibrillator:code`) bleiben unberührt.

### Regionale Datenversorgung (seit 1.8.0)

Innerhalb der Abdeckung der OpenFireMap-Pipeline zeigt die App zuerst deren vorberechnete PMTiles-Kacheln: DACHLiLu (Deutschland, Österreich, Schweiz, Liechtenstein und Luxemburg) aus `openfiremap.pmtiles`, alle weiteren veröffentlichten Länder (übriges Europa, Japan, Taiwan, Malaysia-Singapur-Brunei) aus je einer Länder-Datei laut Manifest `eu/regions.json`. An Landesgrenzen liest sie mehrere Dateien und führt die Punkte zusammen; der Abgleich startet beim ältesten beteiligten Datenstand. Die Abdeckungspolygone (`src/data/europe-coverage.js`) sind eine unveränderte Kopie aus OpenFireMap.org. Anschließend fragt sie neue oder geänderte Objekte seit dem OSM-Datenstand des Quellextrakts über Overpass ab und ergänzt die Karte. Der Live-Abgleich hält die erste Anzeige der PMTiles nicht zurück. Außerhalb der exakten Abdeckung und bei Pipeline-Fehlern nutzt die App Overpass direkt.

**Datenstand und Grenzen:** `generated_at` kennzeichnet den Pipeline-Build; für den Overpass-Abgleich zählt `osm_data_until`, der OSM-Datenstand der Quellextrakte. Die Abfrage `newer:` findet neue und geänderte Objekte, aber keine Löschungen oder Änderungen, durch die ein Objekt aus den abgefragten Tags herausfällt. Solche Objekte können bis zum nächsten Pipeline-Build auf der Karte bleiben. Erfolgreiche eigene Bearbeitungen werden lokal überlagert, bis derselbe Stand aus der Datenversorgung zurückkommt.

**Overpass-Endpunkte und Zeitlimits:** Verwendet werden `overpass-api.de`, `lz4.overpass-api.de`, `z.overpass-api.de` und `overpass.kumi.systems`; `maps.mail.ru` wird nicht mehr genutzt. Verfügbare Instanzen werden gemischt abgefragt; nach Fehlern oder Rate-Limits gehen Instanzen kurzzeitig in Abkühlung. Das Client-Limit beträgt 12 Sekunden je Anfrage, 15 Sekunden für den Live-Abgleich und 30 Sekunden für den vollständigen Overpass-Fallback. Das serverseitige Query-Limit bleibt bei 25 Sekunden.

**Betrieb:** Der öffentliche R2-Endpunkt muss CORS-Anfragen vom App-Origin `https://hydrantenjaeger.de` erlauben. Falls die regionale Quelle nicht erreichbar ist, bleibt Overpass als Fallback verfügbar.

## 📋 Changelog

### Unveröffentlicht
*   **Doku unter /help/:** Die einseitige Hilfe ist durch eine mehrseitige Dokumentation im Stil der OpenFireMap-Hilfe ersetzt. Sie ist auf Deutsch, Englisch, Arabisch, Tschechisch, Spanisch, Französisch, Kroatisch, Italienisch, Japanisch, Koreanisch, Niederländisch, Polnisch, Portugiesisch, Türkisch und Chinesisch verfügbar (`/help/`, `/help/en/`, `/help/ar/`, `/help/cs/`, `/help/es/`, `/help/fr/`, `/help/hr/`, `/help/it/`, `/help/ja/`, `/help/ko/`, `/help/nl/`, `/help/pl/`, `/help/pt/`, `/help/tr/`, `/help/zh/`). Zehn Seiten: Erste Schritte, Karte, Hydrant erfassen, Daten eintragen, Prüfen & bearbeiten, Defibrillatoren, Konto & Dienstgrad, FAQ, Technik und Mitmachen. Ausgelegt fürs Handy, mit Bildschirmfotos samt nummerierten Markierungen, Diagrammen und Impressum/Datenschutz im Fuß. Die Seiten entstehen beim Build aus Markdown (`help/content/`, `scripts/build-help.mjs`). Die Screenshots nimmt `npm run help:shots` automatisch von der App auf. Die App verlinkt die Doku in ihrer Sprache (sonst Englisch) im Info-Dialog und in den Einstellungen. Weitere Sprachen: siehe `help/TRANSLATING.md`.
*   **OpenFireMap sichtbar:** Die App zeichnet die OpenFireMap Grundkarte über den Standardkacheln und unter den Objektmarkern. Außerhalb der Abdeckung bleibt OpenStreetMap sichtbar.
*   **Robuster Kartenabruf:** Liefert der OpenFireMap-Server bei einer Bereichsanfrage das ganze Archiv oder eine fehlerhafte Teilantwort, bricht die App den Abruf ab und versucht es bis zu zweimal ohne Browsercache erneut.
*   **Kartensymbole:** OpenFireMap zeichnet Andreaskreuze an erfassten Bahnübergängen, Einbahnpfeile und weitere Kartensymbole bereits beim ersten Laden der Kacheln.

### v1.10.0 (02.12.2026) – sichere Bearbeitung & DACH-Karte
*   **Sicherer Bearbeitungsmodus:** Bestehende Objekte öffnen mit großer Karte; Positionsänderungen sind ausdrücklich bestätigt und nutzen ein festes Fadenkreuz. Bearbeitungen speichern nur geänderte Tags, zeigen entfernte Werte vor einem Typwechsel und behandeln unklare Way-Prüfungen als gesperrt.
*   **OpenFireMap als Standard-Basiskarte:** Die Vektorkarte wird bei gültiger PMTiles-Abdeckung in Deutschland, Österreich und der Schweiz über der Standardkarte angezeigt. Ein Wechsel zwischen OpenFireMap, Satellit, OSM und Topo aktualisiert auch eine bereits geöffnete Karte sofort. Außerhalb des unterstützten Gebiets sowie bei Manifest-, Range- oder WebGL-Fehlern bleibt OpenStreetMap sichtbar. Der App-Origin `https://hydrantenjaeger.de` muss für Manifest- und Range-Anfragen auf `pipeline.openfiremap.org` per CORS freigegeben sein.
*   **Datenschutzerklärung und Impressum:** Eigene statische Seiten unter [/datenschutz/](https://hydrantenjaeger.de/datenschutz/) und [/impressum/](https://hydrantenjaeger.de/impressum/), Deutsch und Englisch (`#en`) auf einer Seite, ohne Skript und ohne fremde Server, heller und dunkler Modus. Jede Aussage der Datenschutzerklärung ist im Code belegt (Quellen im HTML-Kommentar der Seite). Der Info-Dialog auf der Startseite und in den Einstellungen verlinkt beide Seiten in allen 15 Sprachen und öffnet sie in einem neuen Tab. Wer am Datenfluss etwas ändert (neuer Host in der CSP, neue Browser-Speicherung, andere Changeset-Tags), muss `public/datenschutz/index.html` mit anpassen.

### v1.9.0 (18.11.2026) - Neues Design, Sicherheitshärtung & Rang-Korrekturen
*   **Neues Design „Ember & Ink“:** Überarbeitete Oberfläche mit warmen dunklen Flächen, Ember-Akzent, Serifenschrift Instrument Serif (selbst gehostet und vorab gecacht) für Überschriften und Wortmarke sowie einer eigenen Familie feiner Linien-Icons. Startseite mit mehr Kartenfläche und nummeriertem Vier-Schritte-Ablauf; Erfassungsformular mit drei Haupttypen in einer Zeile; Einstellungen, Verlauf, Rangliste, Kamera, Ladebildschirme, Dialoge und Overlays angepasst. Hinweise (Toasts) erscheinen oben statt über dem Start-Knopf; Theme- und Manifest-Farben passen zum neuen Hintergrund.
*   **Sprachflaggen:** Der Sprachknopf zeigt wieder die aktive Flagge samt Sprachcode; die Auswahl listet jede Sprache mit Flagge.
*   **AED-Eingabemaske – AED ganz unten:** Die Typwahl zeigt in der ersten Reihe nur noch Überflur und Unterflur, darunter die Reihe mit Trockenhydrant, Wandhydrant, Zisterne und Saugstelle. Der Defibrillator ist eine eigene, schlanke Option ganz unten. Die Hydranten-Felder und ihr Verhalten bleiben unverändert.
*   **Eigene AED-Maske:** Wer „Defibrillator“ wählt, sieht statt der Hydranten-Felder eine eigene Maske mit Standortbeschreibung (`defibrillator:location`), Zugang, Zugangszeiten, Innenraum, Ebene sowie unter „Mehr Angaben“ Betreiber, Telefon, Notiz (`description`) und Nummer am Gerät (`ref`). „Keine Angabe“ ist überall die Vorgabe und schreibt kein Tag; `24/7` nur nach ausdrücklicher Wahl; die Ebene nur bei „Drinnen“.
*   **Bestehende AEDs bearbeiten:** Die Maske ist mit den OSM-Werten vorbelegt, eine Zusammenfassung zeigt Änderungen als „alt → neu“. Es wird nie ein Tag gelöscht, fremde Tags bleiben unverändert, nicht darstellbare Werte (zum Beispiel `access=permissive`) bleiben gesperrt. Ein alter Ebenenwert bleibt nach „Draußen“ stehen, die Maske sagt das offen.
*   **Prüfregeln:** Neue Datei `src/services/aed-details.js` mit fester Schlüsselliste, Längengrenzen und Zeichenprüfung (Datenvertrag wie im Schwesterprojekt AEDjaeger). Der Zugangscode `defibrillator:code` wird nie erfasst.
*   **Sprachen:** 26 neue Texte in allen 15 Sprachen. Die Übersetzungen sind nicht muttersprachlich geprüft.
*   **Taginfo:** `public/taginfo.json` nennt die neuen Schlüssel `defibrillator:location`, `level`, `operator` und `phone`.
*   **Hilfeseite:** Neue Seite unter `/help/` im Design der App (Ablauf, 3-Meter-Abstand, Typen, FAQ, Impressum), in allen 15 Sprachen und von Startseite und Info-Dialogen verlinkt.
*   **Rang-Anzeige:** Nach einem Wechsel des OSM-Kontos wird nicht mehr der Rang des vorherigen Kontos angezeigt: Benutzername und Avatar werden bei jedem Login zurückgesetzt, und nur die jeweils neueste Rang-Abfrage darf das Widget aktualisieren.
*   **Rang nie fälschlich 0:** Overpass-Antworten mit `remark` (Timeout/Überlast als HTTP 200) gelten als Fehler und werden nicht mehr eine Stunde lang als „0“ zwischengespeichert. Die Zählung probiert nacheinander alle vier Overpass-Instanzen, bricht hängende Anfragen ab und greift bei Ausfall auf einen abgelaufenen Cache-Wert zurück. Der zuletzt bekannte Rang erscheint sofort und wird im Hintergrund aktualisiert; gleichzeitige Abfragen teilen sich eine Anfrage, und bei ausgelasteten Servern folgt nach kurzer Pause ein zweiter Durchgang. Ist die Anzahl unbekannt, zeigt das Rang-Feld einen Hinweis mit „Tippen zum erneut Versuchen“ statt eines falschen Rangs.
*   **Karte:** Die Datenstand-Pille in der Kartenmitte ist entfallen. Hilfe-Link und OSM-Hinweis unter den Buttons sind weg: Die Hilfe steht im Info-Dialog, die Quellenangabe klein auf der Karte. Dadurch bekommt die Karte mehr Höhe.
*   **Icons:** Kräftigere Linien und farbige Akzente (Ember für das Motiv, Blau für Wasser, Grün für Grünfläche und AED); die vier Schritte auf der Startseite stehen auf Ember-Kacheln; Typ- und Positionsauswahl zeigen größere Icons. Das AED-Kartensymbol folgt dem ISO-Grün mit gut sichtbarem Kreuz.
*   **OSM-Uploads gehärtet:** Knoten-IDs, Versionen sowie vom Server zurückgegebene Changeset- und Knoten-IDs werden validiert; Upload-Logzeilen werden als Level und Text ausgegeben, gelöschte Knoten-IDs als Zeichenketten gespeichert (passend zum Kartenfilter) und beschädigte Einträge im optimistischen Cache ignoriert. Der OSM-Anzeigename wird in der Rang-Abfrage maskiert.
*   **Anmeldung:** OAuth-State und Redirect-URL werden nicht mehr geloggt; der State wird mit 32 Zeichen ohne Verteilungsverzerrung erzeugt. OAuth-Rückgabedaten werden früh aus der URL entfernt, Referrer senden nur den Ursprung, und der Callback nutzt lokalisierte Meldungen ohne Geheimnisse in Logs.
*   **Content Security Policy:** Zusätzlich `frame-src 'none'` und `form-action 'self'`; Stylesheets sind auf die App beschränkt, Inline-Styles nur für Style-Attribute erlaubt, und Vite darf `<style>`-Elemente nur im lokalen Entwicklungsserver einfügen.
*   **Abhängigkeiten & CI:** GitHub Actions auf unveränderliche Commit-SHAs gepinnt (mit Prüftest), automatisierte Dependency-Sicherheitsprüfungen, `npm audit fix` gegen die Vite-Sicherheitswarnung; neue Abhängigkeit `@fontsource/instrument-serif`.
*   **Tests:** Neue Tests für Auth, CSP, Gamification-Rang und Prozess-Overlay; OSM-Tests erweitert.
*   **Schnellere CI:** Die E2E-Tests laufen im offiziellen Playwright-Container, parallel zu den übrigen Prüfungen und mit zwei Workern. Ein Lauf dauert rund 1,5 statt 3 Minuten, und langsame apt-Spiegel können ihn nicht mehr blockieren.
*   **Dokumentation:** Hosting-Entscheidung (GitHub Pages statt Cloudflare-Proxy) in `NOTIZEN.md` festgehalten.

### v1.8.0 (15.10.2026) - Regionale Datenversorgung
*   **Schneller Kartenstart:** Für DACHLiLu werden vorberechnete OpenFireMap-PMTiles zuerst angezeigt; der Overpass-Live-Abgleich ergänzt anschließend neue und geänderte Objekte.
*   **Robuster Fallback:** Außerhalb der vollständigen PMTiles-Abdeckung und bei Fehlern der regionalen Quelle lädt die App Daten direkt über Overpass.
*   **Datenstand:** Die Dokumentation erklärt die Zeitstempel `generated_at` und `osm_data_until` sowie die Grenzen des `newer:`-Abgleichs.
*   **Overpass-Failover:** Verwendet werden die vier Instanzen `overpass-api.de`, `lz4.overpass-api.de`, `z.overpass-api.de` und `overpass.kumi.systems`; Fehler- und Rate-Limit-Instanzen werden zeitweise pausiert.
*   **Zeitlimits und Betrieb:** 12 Sekunden pro Anfrage, 15 Sekunden für den Live-Abgleich und 30 Sekunden für den vollständigen Fallback; die R2-Quelle benötigt CORS für `https://hydrantenjaeger.de`.

### v1.7.0 (15.10.2026) - AEDs, Kartendaten & Bearbeitungsmodus
*   **AEDs / Defibrillatoren:** AEDs über den Erfassungsablauf der App eintragen sowie auf der Karte finden und bearbeiten; ISO-7010-E010-Piktogramm und Felder für Zugang, Innen-/Außenlage und Öffnungszeiten.
*   **Kartendaten:** Erfolgreich geladene Ausschnitte werden kurzzeitig im Arbeitsspeicher wiederverwendet. Nach erfolgreichen Bearbeitungen wird der Cache aktualisiert.
*   **Edit-Modus:** Abbrechen und Wiederholen beim Laden, verständliche Fehlerbehandlung und AED-spezifischer Bearbeitungstitel.
*   **Bedienbarkeit:** Sichtbarer Tastaturfokus und reduzierte Animation entsprechend der Systemeinstellung.
*   **GPS-Sicherheit:** Neue Erfassungen benötigen einen höchstens 20 Sekunden alten Geräte-Fix mit maximal 40 m angegebener Ungenauigkeit. Veraltete, nicht verifizierbare Cache-Einträge werden abgewiesen.
*   **Deployment:** GitHub Pages wird nach einem Push auf `main` erst veröffentlicht, wenn Produktions-Build und mobile E2E-Prüfungen erfolgreich waren.
*   **Overpass-Failover:** Ungültige Abfragen (HTTP 400) werden sofort gemeldet. Bei anderen HTTP-Fehlern sowie Netzwerk-, Server-, Timeout- und Rate-Limit-Fehlern wird die nächste Instanz versucht.
*   **OSM-Kacheln:** Standard-Karten verwenden nun den offiziellen zentralen Tile-Endpunkt `https://tile.openstreetmap.org/{z}/{x}/{y}.png`.

### v1.6.0 (28.06.2026) - Konsolidierung & automatisierte Browser-Tests
*   **Release-Konsolidierung:** Die größeren Stabilitäts-, Datenschutz-, PWA- und Toolchain-Verbesserungen der jüngsten Wartungsrunde werden als neues Minor Release gebündelt.
*   **CI-E2E:** Alle 14 mobilen End-to-End-Tests für Chromium und WebKit laufen nun bei jedem Push und Pull Request verpflichtend in GitHub Actions.
*   **Testdiagnose:** Der Playwright-HTML-Report wird nach jedem CI-Lauf für 14 Tage als GitHub-Actions-Artefakt bereitgestellt.
*   **Repository-Hygiene:** Generierte Playwright-Reports und Laufstatusdateien sind nicht mehr Teil der Versionsverwaltung.
*   **Qualitätsstatus:** 36 Unit-/Integrationstests, 14 mobile E2E-Tests, PWA-Produktions-Build und npm-Sicherheitsaudit sind erfolgreich.

### v1.5.5 (28.06.2026) - PWA, Datenschutz & Toolchain
*   **PWA-Aktualisierung:** Neue App-Versionen werden aktiv angezeigt und können kontrolliert übernommen werden, ohne eine laufende Aufnahme oder Bearbeitung automatisch zu verwerfen.
*   **Datenschutz & i18n:** Die Hinweise zur lokalen Fotoverarbeitung, separaten GPS-Ermittlung und Übertragung an externe Dienste wurden in allen 15 Sprachen vereinheitlicht.
*   **CI/CD:** GitHub Actions und die CI-Laufzeit wurden auf aktuelle Versionen und Node.js 24 umgestellt.
*   **Toolchain:** Vite wurde auf 8.1 und jsdom auf 29.1 aktualisiert; der reproduzierbare Build mit `npm ci` bleibt ohne bekannte npm-Sicherheitslücken.
*   **Tests:** 36 Unit-/Integrationstests sowie 14 E2E-Tests für Mobile Chrome und Mobile Safari bestanden.

### v1.5.4 (27.06.2026) - Datenqualität, Datenschutz & Stabilität
*   **GPS-Sicherheit:** Uploads ohne belastbare Geräteposition werden blockiert; feste Ersatzkoordinaten werden nicht mehr verwendet.
*   **OSM-Datenqualität:** Typabhängige Tags werden korrekt bereinigt, leere Felder entfernen bestehende Werte und Knoten in OSM-Wegen können nicht unbeabsichtigt verschoben werden.
*   **OSM-Stabilität:** Changesets werden auch nach fehlgeschlagenen Schreibvorgängen zuverlässig geschlossen; bei Editierfehlern bleibt der Formularzustand erhalten.
*   **Datenschutz & Ressourcen:** App-Reset entfernt alle lokalen App-Daten; Foto-, Karten- und Browserressourcen werden beim Ansichtswechsel freigegeben.
*   **Accessibility & i18n:** Kartenmarker besitzen eine eindeutige interaktive Rolle und die polnische Übersetzung wurde vervollständigt.
*   **Tests:** Regressionstests für GPS-Ausfälle, OSM-Tags, Changeset-Abschluss und Wegknoten ergänzt; E2E-Abdeckung für Mobile Chrome und Mobile Safari aktiviert.

### v1.5.3 (24.02.2026) - GPS Polling & Layout Fixes
*   **Feature (GPS):** Einführung von kontinuierlichem **Background Polling (15s Intervall)** in der Intro-Ansicht. Die Position wird im Hintergrund aktualisiert, um sofort bereit zu sein, wenn der Nutzer auf "Starten" klickt.
*   **UI/UX (GPS):** Die Karte lädt nun verzögert (**Delayed Map Loading**), erst wenn das finale (verschlüsselte) GPS-Signal vorliegt. Zuvor wird ein eleganter Lade-Screen angezeigt (verhindert das Laden und anschließende Wegspringen veralteter Kartenkacheln).
*   **Fix (UI):** Layout-Bruch auf länglichen Android-Smartphones behoben. Der Karten-Container füllt nun flexibel den gesamten Platz aus (`absolute inset-0`), ohne dass das schwarze Bottom-Sheet unnatürlich in die Höhe gestreckt wird.

### v1.5.2 (23.02.2026) - Accessibility & Security Polish
*   **A11y (Accessibility)**: Vollständige Überarbeitung für mobile Screenreader (VoiceOver/TalkBack).
*   **A11y**: Leaflet `circleMarker` durch HTML `divIcon` `<button>`s ersetzt, um Kartenmarker per Wischgeste bedienbar zu machen.
*   **A11y**: Modale (Info, Sprache) zu HTML5 `<dialog>` umgebaut (`aria-modal`), um Screenreader-Fokus einzusperren.
*   **A11y**: Touch-Targets (Tippflächen) für alle relevanten Buttons auf die geforderten 44x44px vergrößert.
*   **A11y**: Ansichtswechsel werden nun per `aria-live` automatisch angesagt.
*   **A11y**: Text-Kontraste erhöht (`text-gray-400`), um Sichtbarkeit im im direkten Sonnenlicht zu garantieren.
*   **Security**: Behebung von npm `audit` Vulnerabilities (ReDoS in devDependencies).
*   **Fix**: GPS-Startup-Logik: Karte fokussiert nach App-Start nun automatisch die frisch gefundene Position.

### v1.5.1 (18.02.2026) - Code Quality & Docs
*   **CI/CD**: Vollständige Pipeline für Linting, Tests und Build-Checks integriert.
*   **Documentation**: Technische Architektur und Tech-Stack detailliert in README dokumentiert.
*   **Code Quality**: Bereinigung aller Linting-Fehler (Unused Vars, Duplikate) für eine saubere Codebasis.
*   **Optimization**: Entfernung von totem Code.

### v1.5.0 (17.02.2026) - Security Hardened
*   **Security**: DOM-XSS Findings (P1) behoben (Output Encoding in History & Intro).
*   **Security**: OAuth State Validation (P2) auf "Fail-Closed" gehärtet.
*   **Security**: Content Security Policy (P3) verschärft (kein `unsafe-inline` für Scripts).
*   **Security**: Changeset-IDs validiert & externe Links (`noopener`) abgesichert.
*   **Feature**: `escapeHTML` Utility für zentralen Schutz.

### v1.4.1 (16.02.2026) - Refactoring & Testing
*   **Refactoring**: `createHydrant` Function Clean-up (toter Parameter entfernt).
*   **Refactoring**: `checkLogin` Error-Handling verbessert (keine "Error: 401" Namen mehr).
*   **Refactoring**: Magic Numbers in `constants.js` ausgelagert.
*   **Tests**: Unit-Tests für `auth`, `osm` und `overpass` Services hinzugefügt (Vitest).
*   **i18n**: Hardcodierte Strings in `main.js` durch `t()` Übersetzungsfunktionen ersetzt.
*   **i18n**: Fehlende Übersetzungen für `general` und `messages` Sektionen in 13 Sprachen ergänzt.
*   **Refactoring**: `confirm-view.js` (960 Zeilen) in 4 Module aufgeteilt (`template`, `map`, `form`, `photo`).
*   **Refactoring**: Wiederverwendbare Overlay-Utility extrahiert (`overlay.js`).
*   **Feature**: Token-Refresh-Handling für automatische OAuth-Erneuerung.
*   **Feature**: Tap-to-Move und Fullscreen-Karte im Edit Mode.
*   **Fix**: Native `alert()` Aufrufe durch App-eigene Overlays ersetzt.
*   **Fix**: Versionsduplikation behoben (zentrale `version.js` + automatisches SW-Update).
*   **Fix**: Fehlende Helper-Funktionen (`normalizeTags`, `escapeXml` etc.) in `osm.js` wiederhergestellt.
*   **Tests**: Erweiterte Tests für Geo- und Foto-Services.

### v1.4.0
*   Initiales Release mit Edit-Mode, Failover-System, Gamification und 15 Sprachen.

## Releases und Versionstags

Stabile Releases verwenden [Semantic Versioning](https://semver.org/): `MAJOR.MINOR.PATCH`. Für ein Release wird ein eigener PR erstellt, der die Versionsnummer in `package.json`, `package-lock.json`, `src/version.js`, `src/constants.js` und im README synchronisiert und den passenden Changelog-Eintrag datiert.

Nach dem Merge des Release-PRs und erfolgreichen Pflichtprüfungen erhält genau dieser Release-Commit einen annotierten Git-Tag im Format `vMAJOR.MINOR.PATCH` (zum Beispiel `v1.6.1`). Der Tag wird anschließend zum Remote gepusht. Normale Feature- und Bugfix-Merges bekommen keinen Tag; veröffentlichte Versionstags werden nicht verschoben oder wiederverwendet.

---

## ✨ Features

### OpenStreetMap tags
The app's Taginfo project file is published at [hydrantenjaeger.de/taginfo.json](https://hydrantenjaeger.de/taginfo.json). It describes the hydrant, water-source, and AED tags queried, read, and edited by the app. Keep this file in sync when the Overpass query or OSM editing form changes.

### 🚀 PWA & Live-Daten
*   **Installierbar**: Fühlt sich an wie eine Native App (iOS & Android).
*   **Offline-Ready**: Dank Service Worker (`vite-plugin-pwa`) funktioniert die App auch bei schlechtem Netz.
*   **Kontrollierte Updates**: Bei einer neuen Version erscheint ein Hinweis. Die Aktualisierung wird ausdrücklich gestartet, damit laufende Eingaben nicht durch eine automatische Neuladung verloren gehen.
*   **Smart Icon**: Passt sich dem Device an (Adaptive Icons).

### 📍 Intelligente Erfassung (Smart Mapping)
*   **Auto-GPS**: Startet erst nach Berechtigung (Datenschutz-konform) und zentriert die Karte anhand der Geräteposition. Neue Erfassungen erfordern einen höchstens 20 Sekunden alten Fix mit maximal 40 m angegebener Ungenauigkeit; andernfalls wird die Erfassung angehalten und ein erneuter GPS-Versuch angeboten.
*   **Kompass-Offset**: Position wird automatisch 3 Meter in Blickrichtung verschoben, da man meist *vor* dem Objekt steht.
*   **Live Preview**: Zeigt Hydranten, Löschwasserstellen und AEDs in der Umgebung an und hilft, vorhandene Objekte zu pflegen.
*   **Locked Nodes 🔒**: Erkennt automatisch, ob ein Hydrant Teil eines Gebäudes oder Weges ist und schützt die Geometrie.

### 🛡️ Sicherheit
*   **Fotozugang** Für Rollhofen übernimmt ein Cloudflare Worker die optionale GitHub-Anmeldung. Die App bearbeitet Fotos lokal und sendet sie nach Bestätigung direkt an GitHub. [Technische Details](docs/fotos-einreichen.md)
*   **OAuth 2.0 (PKCE)**: Sicherer Login via OpenStreetMap ohne Passwort-Weitergabe.
*   **Referrer-Schutz**: Seitenanfragen senden nur den Ursprung; OAuth-Codes und andere URL-Parameter werden nicht als Referrer offengelegt.
*   **Content Security Policy**: Strikte Richtlinien gegen XSS-Angriffe; Stylesheets sind auf die App beschränkt, Inline-Styles sind nur für benötigte Style-Attribute erlaubt. Vite darf CSS-`<style>`-Elemente ausschließlich im lokalen Entwicklungsserver einfügen.
*   **Abhängigkeiten**: Dependabot erstellt wöchentliche Updates für npm und GitHub Actions; Actions sind auf unveränderliche Commit-SHAs gepinnt, CI blockiert bekannte hohe und kritische npm-Sicherheitslücken.
*   **Auto-Sanitization**: Alle Inputs werden vor dem Rendern bereinigt (`escapeHTML`).

### 🏆 Gamification
*   **Rang-System**: Vom *Feuerwehranwärter* bis zum *Kreisbrandrat*.
*   **Bestenliste**: Verfolge deinen Fortschritt.
*   **Schulterklappen**: Visuelle Belohnungen basierend auf bayerischen Feuerwehr-Dienstgraden.

---

## 🏗️ Technische Architektur

Diese App wurde mit einem Fokus auf **Performance**, **Langlebigkeit** und **Wartbarkeit** entwickelt. Sie verzichtet bewusst auf schwere Frameworks wie React oder Vue, um maximale Kontrolle über den DOM und die Browser-APIs zu behalten.

### 🛠️ Tech Stack

| Bereich | Technologie | Begründung |
| :--- | :--- | :--- |
| **Core** | **Vanilla JS (ES6+)** | Kein Overhead, direkter DOM-Zugriff, zukunftssicher. |
| **Build Tool** | **Vite 8** | Extrem schneller Dev-Server und optimierte Production-Builds. |
| **UI / Styling** | **TailwindCSS** | Utility-First Ansatz für konsistentes Design und Dark Mode. |
| **Karten** | **Leaflet.js** | Leichtgewichtige, bewährte Mapping-Library. |
| **PWA** | **vite-plugin-pwa** | Generiert Service Worker und Manifest für Offline-Support. |
| **Testing** | **Vitest 4**, **jsdom 29** & **Playwright** | Unit-/DOM-Tests für Logik sowie mobile E2E-Tests für User-Flows. |
| **Linting** | **ESLint** | Code-Qualität und Fehlervermeidung (CI-integriert). |

### 🧩 Architektur-Muster

Die App folgt einer **MVC-ähnlichen Struktur** (Model-View-Controller), wobei `main.js` als zentraler Router und State-Manager fungiert.

#### 1. Verzeichnisstruktur
*   `src/components/`: **Views**. Enthalten die UI-Logik und das HTML-Rendering (z.B. `camera-view.js`, `intro-view.js`). Jede View exportiert eine `render()` und eine `init()` Funktion.
*   `src/services/`: **Services**. Kapseln die Geschäftslogik und API-Kommunikation.
    *   `osm.js`: Kommunikation mit der OpenStreetMap API (XML Erstellung, Upload).
    *   `auth.js`: OAuth 2.0 PKCE Flow und Token-Management.
    *   `geo.js`: Abstraktion der Geolocation API und Kompass-Daten.
    *   `i18n.js`: Lokalisierungssystem.
    *   `pwa-update.js`: Registriert den Service Worker, prüft auf neue Versionen und zeigt den kontrollierten Aktualisierungshinweis.
*   `src/controllers/`: **Controllers**. Verbinden Views mit Services für komplexe Abläufe (z.B. `edit-controller.js`).

#### 2. Datenfluss
1.  **Auth**: User loggt sich via OSM OAuth ein. Token wird im `localStorage` gespeichert (und automatisch erneuert).
2.  **Erfassung**:
    *   `camera-view`: Nimmt Foto auf.
    *   `geo.js`: Liefert GPS + Kompass.
    *   `main.js`: Berechnet die Zielkoordinate (Offset).
    *   `confirm-view`: User ergänzt Details (Typ, Durchmesser).
3.  **Optionale lokale Fotospeicherung**:
    *   `photo-service.js`: Erstellt nur auf ausdrücklichen Wunsch eine lokale Kopie des Fotos, ergänzt GPS-EXIF und übergibt sie an den Teilen-Dialog bzw. Download. Das Foto wird nicht hochgeladen.
4.  **Upload**:
    *   `osm.js`: Erstellt aus Koordinaten und Hydranten-Sachdaten ein XML-Changeset und sendet es an die OSM API. Das Foto ist nicht Bestandteil des Changesets.

### 💻 Lokale Entwicklung

Vite 8 und jsdom 29 benötigen Node.js `20.19+`, `22.13+` oder `24+`. Die CI verwendet Node.js 24.

```bash
npm ci
npm run dev
```

Wichtige Qualitätsprüfungen:

```bash
npm run lint
npm test
npm run test:e2e
npm run build
```

### 🤖 Qualitäts-Sicherung (CI/CD)

Jeder Push auf `main` oder Pull Request durchläuft eine automatisierte Pipeline mit GitHub Actions und Node.js 24:
1.  **Linting**: Prüft auf Code-Style und potenzielle Fehler (`npm run lint`).
2.  **Testing**: Führt Unit-Tests durch (`npm test`).
3.  **Build**: Verifiziert, dass der Production-Build erfolgreich durchläuft (`npm run build`).
4.  **Mobile E2E**: Prüft die vollständigen Kernabläufe in Chromium und WebKit (`npm run test:e2e`). Der HTML-Report wird als kurzlebiges Actions-Artefakt gespeichert.

Ein Push auf `main` wird erst nach erfolgreichem Build und erfolgreichen Mobile-E2E-Tests zu GitHub Pages deployt. Pull Requests werden geprüft, aber nicht veröffentlicht.

---

## 🌍 Unterstützte Sprachen (i18n)

Die App ist vollständig in **15 Sprachen** übersetzt:
🇩🇪 Deutsch • 🇺🇸 Englisch • 🇫🇷 Französisch • 🇪🇸 Spanisch • 🇮🇹 Italienisch • 🇵🇱 Polnisch • 🇨🇿 Tschechisch • 🇳🇱 Niederländisch • 🇵🇹 Portugiesisch • 🇭🇷 Kroatisch • 🇹🇷 Türkisch • 🇯🇵 Japanisch • 🇰🇷 Koreanisch • 🇨🇳 Chinesisch • 🇸🇦 Arabisch

---

## ⚖️ Rechtliches

### Haftungsausschluss
Diese App ist ein Open-Source-Projekt. Die Daten stammen von OpenStreetMap.
**Nicht für den operativen Einsatz bei Feuerwehr/Rettungsdienst geeignet!**
Nutze im Ernstfall immer offizielle Pläne.

### Datenschutz
Aufgenommene Fotos werden nur vorübergehend lokal im Browser verarbeitet und **nicht**
hochgeladen oder analysiert. Die GPS-Position stammt aus der separaten Standortfreigabe des
Endgeräts. Nur wenn der Nutzer den Upload startet, werden Koordinaten und Hydranten-Sachdaten
an OpenStreetMap übertragen. Eine Fotokopie mit GPS-EXIF wird ausschließlich auf ausdrücklichen
Wunsch über den Teilen-Dialog bzw. Download auf dem Endgerät gespeichert.

Ausführliche Informationen zu externen Diensten, lokaler Speicherung und Berechtigungen stehen
in den [Rechtlichen Hinweisen und Datenschutzinformationen](DISCLAIMER.md).

---

*Made with ❤️ by Frank März*

# Feature: Objektfotos aus der Hydrantenjäger-App an die eigene Feuerwehr einreichen

Stand: 07.12.2026 · Ziel-Repo: `FrnkMrz/hydranten-app` (Hydrantenjäger) · Gegenstück: `FrnkMrz/open-object-photos` (oop)
Pilot-Eingang: `ff-rollhofen/fotos-quelle` (privates Quell-Repo der FF Rollhofen)

---

## 0. Auftrag für Luna

Für den Pilot der FF Rollhofen sollen Nutzerinnen und Nutzer ein Objektfoto aufnehmen, vertrauliche Details
schwärzen und das bereinigte Foto als Pull Request an das private Quell-Repo ihrer Wehr senden.
Die Wehr prüft und veröffentlicht über ihre bestehenden Workflows. OpenFireMap ordnet Fotos räumlich zu.
Der Fotoweg überträgt keine OSM-IDs und schreibt keine Fotodaten nach OSM.

| Entscheidung | Vorgabe |
|---|---|
| Einstieg | Am vorhandenen Kartenobjekt oder nach erfolgreich bestätigtem OSM-Speichern |
| Standardaktion | In Sammlung legen. „Jetzt einreichen“ bleibt als zweite Aktion erreichbar. |
| Ziel | Ein Quell-Repo je Gerät. Jeder Sammelauftrag gehört fest zu seinem ursprünglichen Repo. |
| Freischaltung | Notschalter im Code und bewusste Aktivierung in den Einstellungen; beide standardmäßig aus |
| Pilotumfang | Hydrant, Ansaugpunkt, AED und Zisterne nach Freigabe der Unterstützung in allen beteiligten Repos |
| Veröffentlichung | Der PR ist die Einreichung. Die tatsächliche Veröffentlichung erfolgt separat. |

**Erster nutzbarer Ablauf:** Kartenobjekt → Kamera → Schwärzen → Prüfen → Sammlung → Einreichen.
Den Einstieg nach dem OSM-Speichern erst ergänzen, wenn der Kartenweg zuverlässig funktioniert. Beide
Wege verwenden denselben Editor, dieselbe Sammlung und denselben Versand. Die vorhandene Web-Uploadseite
bleibt als Alternative für den Mac verfügbar.

## 1. Bedienung und Gestaltung

Eine klare Aufgabe pro Ansicht, mit den vorhandenen Farben, Buttons, Abständen und Symbolen der App.
Im Editor gehört die Fläche dem Foto: oben Zurück und Titel, unten Zoom, Rückgängig und „Weiter“,
mit Platz für die iPhone-Safe-Area. In der Prüfansicht stehen Bildvorschau und kurze Checkliste über
den Aktionen. Nur die bevorzugte Aktion erhält den gefüllten Primärbutton, die andere einen Text-
oder Sekundärbutton. Keine zusätzliche Willkommensseite. Für die Sammlung reichen zwei Ansichten
im selben Bildschirm: „Sammlung“ und „Eingereicht“.

Buttons haben mindestens 44 × 44 CSS-Pixel Bedienfläche. Text und Symbole geben Zustände gemeinsam
wieder. Fokus bleibt beim Ansichtswechsel nachvollziehbar, Status und Fehler sind für Screenreader
wahrnehmbar. Bei großer Schrift darf der Inhalt scrollen, und die Aktionsleiste darf keine Checkbox
verdecken. Auf dunklem und hellem Hintergrund bleiben Werkzeuge und Schwärzungsgrenzen sichtbar.

### 1.1 Einmalige Einrichtung (Einstellungen → „Fotos für meine Feuerwehr“)

1. Schalter **„Fotos für meine Feuerwehr“** (Standard: aus). Der ganze Abschnitt erscheint nur, wenn
   `CONSTANTS.PHOTO_SUBMIT_ENABLED` an ist (Notschalter, Entscheidung 6). Solange aus, sieht man nirgends etwas von der
   Funktion, und die App spricht nie mit GitHub.
2. Feld **„Quell-Repo der Feuerwehr“** (`konto/repo`, kopierte GitHub-URL wird angenommen, `parseRepo` aus oop).
   Kein Platzhalter, der wie ein echter Wert aussieht (Lehre aus dem iPhone-Test vom 07.12.: grauer Beispieltext unter
   dem Feld statt Platzhalter im Feld).
3. Knopf **„Token bei GitHub anlegen“** öffnet GitHub in einem neuen Tab mit vorausgefülltem Formular
   (wie `tokenLink()` in `site/upload/upload.js`):
   `https://github.com/settings/personal-access-tokens/new?name=Hydrantenjäger Fotos&description=…&target_name=<konto>&expires_in=366&contents=write&pull_requests=write`
   Kurze Anleitung daneben: Unter „Repository access“ **nur dieses eine Repo** wählen (geht nicht per Link).
4. Feld **„Token einfügen“** (Typ password, `autocomplete="off"`), Knopf **„Übernehmen“**: prüft das Format
   (`parseToken`) und macht **einen** Probeabruf (`GET /repos/<repo>`). Ergebnis als Zeile:
   - ok → „Repo erreichbar: ff-rollhofen/fotos-quelle“ + Knopf „Token verwerfen“
   - 401 → Text `TOKEN_EXPIRED_DE` sinngemäß
   - 403/404 → „Kein Zugriff: Token braucht genau dieses Repo mit Contents und Pull requests: Read and write …“
5. Die Rechtebestätigung (Abschnitt 3.3) wird hier **nicht** vorab abgehakt.

### 1.2 Nach dem OSM-Speichern

Nach bestätigtem Erfolg erscheint im vorhandenen Erfolgsbildschirm eine sekundäre Aktion
**„Foto für die Feuerwehr“**. Die primäre Aktion kehrt wie gewohnt zur Karte zurück.
Die Zusatzaktion öffnet das bereits aufgenommene Foto im Editor. Voraussetzung sind eine aktive,
eingerichtete Fotofunktion, eine unterstützte Art und ein echtes Foto. Beim Überspringen wird die
Arbeitskopie freigegeben. Ein Fehler im Fotoweg verändert den OSM-Erfolg nicht.
In `src/main.js` an den erfolgreichen `createHydrant`-Pfad im Prozess-Overlay anschließen.
Das Ergebnis muss vor der Rückkehr zur Karte feststehen.

### 1.3 Am vorhandenen Kartenobjekt

Im Objektfenster führt **„Foto für die Feuerwehr“** direkt zur Kamera. Der Objekttyp ist vorbelegt,
und es gibt weder OSM-Formular noch OSM-Anmeldung. Nach der Aufnahme öffnet sich direkt der Editor.
Kamera ohne Berechtigung: Hinweis zur Freigabe und „Zur Karte“. GPS ohne brauchbaren Fix:
„Position erneut bestimmen“ oder zurück. Eine Wiederaufnahme ersetzt das Foto erst nach Bestätigung.
Zurück aus dem Editor führt zur vorherigen Ansicht. Nach begonnener Bearbeitung fragt die App
„Foto verwerfen?“ und bietet „Weiter bearbeiten“ an.

### 1.4 Prüfen, sammeln und senden

- **„In Sammlung legen“** ist die Standardaktion. **„Jetzt einreichen“** sendet genau das
  angezeigte Foto. Beide Aktionen speichern zuerst das geprüfte JPEG lokal. Wer mehrere Fotos
  gemeinsam senden will, nutzt „Alle einreichen“ in der Sammlung. Es gibt keinen zusätzlichen
  Dialog zum spontanen Anhängen alter Fotos.
- In den Einstellungen wählt **„Bevorzugte Aktion“** zwischen beiden Möglichkeiten
  (technisch weiter `ofm-photos-mode`: `queue` oder `direct`). Die Wahl ändert die Hervorhebung.
- Der Menüpunkt **„Fotos für die Feuerwehr“** zeigt bei Bedarf die Anzahl wartender Fotos.
  Die Sammlung zeigt Ziel-Repo, pro Foto Vorschau, Art und Datum sowie eine Aktion zum Löschen
  mit Bestätigung. Nach 30 Tagen erscheint ein Hinweis. Ein leeres Verzeichnis erklärt knapp,
  wo man ein Foto aufnehmen kann.
- Vor „Alle einreichen“ sind Anzahl und Ziel sichtbar. Fehler stehen direkt an der Aktion
  und bieten den passenden nächsten Schritt an. Offline bleibt „In Sammlung legen“ möglich.
  Beim Versuch, offline einzureichen, meldet die App „In Sammlung gespeichert. Einreichen,
  sobald du wieder online bist.“ Es gibt keinen automatischen Hintergrundversand.

### 1.5 Eingereicht

Erfolgstext: „3 Fotos eingereicht. Deine Feuerwehr prüft sie vor der Veröffentlichung.“
Dazu „Einreichung auf GitHub ansehen“ und Rückkehr zur Sammlung. Die Ansicht „Eingereicht“
zeigt Repo, PR-Nummer, Datum und Anzahl. Status werden beim Öffnen abgerufen:
„In Prüfung“, „Freigegeben“ (Merge) oder „Geschlossen“. Bei Netzfehler bleibt der PR-Link
sichtbar, der Status lautet „Derzeit nicht abrufbar“. Merge und Veröffentlichung sind
getrennte Zustände. **„Fotos verwalten“** öffnet die OOP-Verwaltung für das jeweilige Repo.
Dort ist eine eigene Token-Eingabe nötig. Die URL enthält nur das Repo.

## 2. Aufnahme: was die App liefern muss

| Wert | Quelle in der App | Regel |
|---|---|---|
| Bild | `camera-view.js` → Canvas | Die Kamera kodiert heute mit JPEG 0,80 (`canvas.toBlob`); oop kodiert danach mit 0,85 erneut. Für das Objektfoto deshalb zusätzlich das Bild direkt vom Canvas weitergeben (`createImageBitmap(canvas)`, nur im Speicher), damit nur einmal komprimiert wird. Der OSM-Weg bleibt beim Blob. Das Notfall-Bild (roter Platzhalter bei fehlender Kamera, `main.js` „Mock capture“) darf **nie** in die Sammlung. Ein Flag `isPlaceholder` am State mitführen. |
| Aufnahmeort `lat/lon` | `loc.lat/loc.lng` **vor** `calculateOffsetPosition` | Nicht `state.location` (das ist der 3-m-Versatz für den OSM-Knoten). Die Fotoanzeige rechnet Abstand und Pfeil vom Aufnahmeort. Neues Feld z. B. `state.captureLocation`. |
| Genauigkeit | `loc.accuracy` | Über 20 m (oop `GPS_WARN_ACCURACY_M`) Warnung „Position ungenau, Foto evtl. beim falschen Objekt“; über 40 m (`GPS_ACCURACY_THRESHOLD_M` der App) wie heute kein Weiter. |
| Blickrichtung | **nur** Kompass, `getCurrentHeading()` | 0–360°, 0 = Nord. **Nicht** `loc.heading`: das ist die GPS-Bewegungsrichtung (Kurs), beim Stehen leer oder falsch. `main.js` nimmt für den 3-m-Versatz heute zuerst `loc.heading`; das bleibt für OSM so, das Foto bekommt einen eigenen Wert. Fehlt der Kompass, ohne Richtung einreichen (optional im Format). Bekannt: iOS liefert magnetisch Nord; vorerst hinnehmen, im Code kommentieren. |
| Datum | lokales Datum beim Auslösen | Nur `JJJJ-MM-TT`, **keine Uhrzeit** (oop `isoDate`). |
| Art | Erfassungsart bzw. angetipptes Objekt | Zuordnung siehe 3.1. |

Auflösung: Die Kamera liefert bis 1920 px Breite. Ausgabe wie die Upload-Seite: längste Kante **1600 px**
(`OUTPUT_LONG_EDGE_PX`), JPEG-Qualität 0,85. Das Format erlaubt 640–2048 px; die genaue Validierung übernimmt OOP. Das Platzhalter-Flag blockiert unabhängig von der Bildgröße.

## 3. Bearbeiten in der App

### 3.1 Art

| App (OSM-Tag) | oop-Art | Einreichen? |
|---|---|---|
| `emergency=fire_hydrant` | `fire_hydrant` | ja |
| `emergency=suction_point` | `suction_point` | ja |
| `emergency=defibrillator` | `defibrillator` | ja |
| `emergency=water_tank` (Zisterne, Löschwasserbehälter, auch unterirdisch) | `water_tank` (**neu** in oop) | ja, sobald oop und OpenFireMap die Art kennen (9.2); bis dahin Knopf ausblenden. Die App erfasst `water_tank` bereits (`hydrant-logic.js`, `osm.js`, `overpass.js`, `confirm/`). |
| `emergency=fire_water_pond`, `emergency=cistern` | – | nein (erfasst die App nicht; später als eigene Arten möglich) |
| Feuerwache | `fire_station` | erfasst die App nicht; später möglich |

### 3.2 Schwärzen

- Foto bildschirmfüllend, darüber Rechtecke mit dem Finger ziehen (Pointer-Events, `touch-action: none` nur auf
  der Zeichenfläche). Mindestgröße wie oop `MIN_RECT_PX`.
- Für den Pilot reichen **„Vergrößern“ (2×)**, **„Ganzes Foto“** und Verschieben im Zoom.
  „Verschieben“ und „Schwärzen“ sind klar bezeichnete Modi. Ein Tap mit zweitem Tap auf
  der gegenüberliegenden Ecke bietet eine Alternative zum Ziehen. Mit Tastatur müssen
  Startpunkt und Fläche auf der Zeichenfläche gesetzt werden können.
- Rückgängig entfernt das letzte Rechteck. Rechtecke in Bildkoordinaten speichern, sodass
  Zoom, Verschieben, Drehen des Geräts und Größenwechsel ihre Position nicht verändern.
- Rechtecke werden **deckend schwarz** ins Bild gezeichnet und neu kodiert (`renderCleanJpeg` aus
  `packages/redact/browser.js`), kein Weichzeichnen, keine Ebene darüber.
- Später (oop Phase 7b): Vorschläge der Erkennungsmodelle vorauswählen. Nicht Teil dieses Features.

### 3.3 Checkliste und Rechte

Exakt die Punkte aus oop `CHECKLIST_DE` (Texte von dort übernehmen, nicht neu formulieren):

1. Keine erkennbare Person, kein Gesicht
2. Kein lesbares Kfz-Kennzeichen
3. Keine lesbare Hausnummer, kein Name, keine Adresse, kein Klingelschild
4. Das Objekt ist zu sehen
5. **Rechte** (`RIGHTS_TEXT`): „Ich habe die Fotos selbst aufgenommen und gebe sie unter der Lizenz des
   Fotoverzeichnisses frei (meist CC0 1.0 …)“. Die tatsächlich konfigurierte Lizenz vor dem Versand anzeigen. Ist sie nicht bekannt, Fotos lokal sammeln und erst nach Bestätigung der Lizenz einreichen.

Regeln: Punkte 1–4 je Foto, nie vorausgefüllt. Punkt 5 nie vorausgefüllt, gilt nach dem Abhaken für die laufende
App-Sitzung (nicht dauerhaft speichern). `validateBeforeSave` aus oop entscheidet, ob „In Sammlung legen“ geht.
Hinweis über der Kamera bzw. der Checkliste: „Nur vom Gehweg oder der Straße aus fotografieren, nicht in Fenster,
Carports oder Gärten hinein.“

### 3.4 Bilddatei erzeugen (Pflicht: über oop, nicht über piexif)

Die App nutzt heute `piexifjs` (`addExifGpsData`) und schreibt dabei auch `GPSTimeStamp` und behält alte
EXIF-Felder. **Das besteht die Prüfung nicht.** Für Objektfotos ausschließlich:

```js
import { renderCleanJpeg } from '<vendor>/redact/browser.js';
const { bytes } = await renderCleanJpeg(bitmap, rects, { lat, lon, accuracyM, bearingDeg, date });
```

`renderCleanJpeg` ruft `finalizeJpeg` → `checkPhotoMetadata`. Erlaubt sind danach nur: Ausrichtung (= 1),
GPS-Breite/-Länge, Genauigkeit, Blickrichtung, Datum. Kein Kamerabereich, kein Vorschaubild, kein XMP/IPTC,
keine Uhrzeit, keine Daten nach Bildende. Schlägt die interne Prüfung fehl → Fehlermeldung, nichts speichern.

Dateiname: `suggestFileName(kind, date, bytes)` → z. B. `fire_hydrant-2026-12-07-abf6d5a0.jpg`
(kein Ort, kein Straßenname: der heutige `generateFilename` der App mit Nominatim-Adresse ist hier **verboten**).

### 3.5 Prüfungen vor „In Sammlung legen“

- **Dubletten:** SHA-256 der bereinigten Datei und `sourceFingerprint` (nur der abgeleitete Wert bleibt lokal; kein Aufnahmezeitpunkt in Datei oder PR) gegen Sammlung und „schon eingereicht“ (`findDuplicates`). Treffer → „Dieses Foto ist schon in der
  Sammlung / schon eingereicht.“
- **Höchstzahl je Objekt:** `countAtObject` + `objectLimitMessage` (3 je Art im Umkreis 30 m, Wache 5).
  „Veröffentlicht“ zählt über den `PhotoReader` des Fotoverzeichnisses der Wehr (wie `publishedAt` in upload.js);
  ohne Netz zählt nur die Sammlung. Bei erreichtem Limit die Aktion blockieren und das Limit erklären. Vor jeder Einreichung veröffentlichte und ausgewählte Fotos erneut prüfen. Wenn die Prüfung nicht erreichbar ist, bleibt der Auftrag in der Sammlung und kann später erneut geprüft werden.
- Nur mit GPS-Position (Platzhalter 0/0 ausgeschlossen).

## 4. Speicherung auf dem Gerät

| Was | Wo | Wie lange |
|---|---|---|
| Quell-Repo | `localStorage` `ofm-photos-repo` | bis geändert |
| Einstellung „Bevorzugte Aktion“ | `localStorage` `ofm-photos-mode` (`queue`/`direct`) | bis geändert |
| Token | `localStorage` `ofm-photos-token` | bis „Token verwerfen“ (das OSM-Abmelden lässt ihn stehen, beide Zugänge sind unabhängig); bei 401 Hinweis, nicht automatisch löschen |
| Sammlung (Repo + bereinigte JPEG-Bytes, Art, lat, lon, Datum, Dateiname, SHA) | IndexedDB, eigener Store `photo-queue` | bis eingereicht oder gelöscht |
| Eingereicht (PR-Nummer, URL, Anzahl, Datum, SHAs/Fingerabdrücke) | IndexedDB/localStorage | 1 Jahr, dann aufräumen |

- **Das Original** (ungeschwärzt, volle Auflösung) wird **nie** gespeichert und nie übertragen. Es lebt nur im Speicher
  bis zum erfolgreichen Speichern der bereinigten Kopie oder bis zum Abbruch. Bitmap, Vorschau-URL und
  Referenzen auch beim Zurückgehen, Fehler und Verlassen der Ansicht freigeben. Den bestehenden OSM-Fotopfad
  separat betrachten; im Feuerwehr-Fotoweg landen nur bereinigte JPEGs in der Sammlung und im Quell-Repo.
- Der fein abgestufte, auf genau ein Repo beschränkte Token bleibt im Browserprofil. Der Token erscheint nie in URLs, Logs, `console.*`, Fehlermeldungen oder Bildschirmfotos (help:shots mit Attrappe).

- Repo und Token gemeinsam übernehmen, nachdem das neue Repo erreichbar war. Ein Probeabruf
  bestätigt den Lesezugriff. Schreibrechte können erst beim Einreichen nachgewiesen werden.
  Beim Repo-Wechsel mit Sammelbestand erst das bisherige Repo wieder auswählen und senden
  oder den Bestand bewusst löschen. Fotos und Historie werden niemals einem anderen Repo zugeordnet.
  Token-Verwerfen löscht keine Fotos. Vor Wechsel oder Löschen klar anzeigen, was mit lokalen Daten passiert.
- Rechtebestätigung pro Ziel und Sitzung. Für gespeicherte Fotos aus einer früheren Sitzung
  die Rechtebestätigung vor dem Versand einmal für den Stapel einholen. Die Bildcheckliste gilt
  weiterhin pro gespeichertem, unverändertem JPEG.

## 5. Einreichen technisch

Der GitHub-Versand läuft über `submitPhotos` aus `packages/redact/github.js`:

```js
const r = await submitPhotos({
  token, repo,
  files: queue.map(q => ({ kind: q.kind, name: q.name, bytes: q.bytes })),
  progress: (msg) => statusEl.textContent = msg
  // via: 'die Hydrantenjäger-App'  ← erst nach oop-PR 9.1
});
// r = { url, number, branch, added, existing }
```

`submitPhotos` kennt **kein** `rightsConfirmed` (tatsächliche Signatur: `{ token, repo, files, fetch, now, progress }`).
Die Rechte-Bestätigung (3.3) prüft die App selbst vor dem Aufruf.

Was dabei passiert (zur Info, nichts nachbauen):

1. `GET /repos/<repo>`, Hauptzweig, Stand, `publisher.json` (Lizenz für den PR-Text), Dateiliste.
2. Schon vorhandene Dateien (gleicher Name = gleicher Inhalt) fallen weg; alle schon da → Meldung, kein PR.
3. Blobs parallel (4 gleichzeitig, `UPLOAD_CONCURRENCY`) mit Wiederholung bei 422/429/5xx.
4. Ein Commit, Zweig `foto/<JJJJMMTT-hhmmss>-<zufall>`, Pull Request „Fotos: 2 × Hydrant, 1 × Ansaugpunkt“ mit
   Rechte-Vermerk und Dateiliste. Der Zweig entsteht kurz vor dem PR. Wenn die Verbindung danach abbricht, kann der Zweig oder der PR bereits existieren.

Die Option `via` steuert den PR-Text (siehe 9): „Eingereicht über die **Hydrantenjäger-App**“ statt
„über die Bearbeiten-Seite“, damit Prüfer die Quelle sehen.

### 5.1 Fehlerfälle und Anzeige

| Fall | Erkennung | Anzeige / Verhalten |
|---|---|---|
| Kein Netz | `status 0` | „Keine Verbindung zu GitHub. Die Fotos bleiben in der Sammlung.“ |
| Token abgelaufen/widerrufen | 401, `err.tokenInvalid` | Text `TOKEN_EXPIRED_DE`, Einstellungen „Fotos für meine Feuerwehr“ öffnen |
| Falsches Repo / zu wenig Rechte | 403/404 | Text aus `messageFor` (Repo, Contents + Pull requests: Read and write, Org muss Fine-grained-Tokens erlauben) |
| GitHub bremst | 403/429 „rate limit“ | „Einige Minuten warten“, Sammlung bleibt |
| Alle Fotos schon im Repo | `SubmitError` | Meldung, Nur nach überprüfbarem Nachweis übernehmen und aus der Sammlung nehmen. Ein Branch allein reicht nicht. |
| Unklarer Ausgang nach Abbruch | Keine bestätigte Antwort | Sammlung behalten, „Einreichung prüfen“ anbieten und den Versand anhand des gespeicherten Auftrags abgleichen. |
| Doppeltipp „Alle einreichen“ | – | Knopf sperren, solange ein Einreichen läuft |

Vor dem ersten Schreibzugriff den Versandauftrag lokal festhalten (Repo, ausgewählte Foto-IDs, stabile
Auftrags-ID). Mit OOP klären, wie die ID einem wiederfindbaren Branch bzw. PR zugeordnet wird.
Offenen oder gemergten PR nach Verbindungsabbruch übernehmen. Bei vorhandenem Branch ohne PR denselben
Auftrag fortsetzen. Einen geschlossenen, ungemergten PR sichtbar machen und eine erneute Einreichung
erst auf bewusste Aktion erlauben. Die UI sperrt den Versand während eines laufenden Auftrags auch
beim erneuten Öffnen der Ansicht. Erfolg und Entfernen der bestätigten Fotos in einer IndexedDB-Transaktion
verbuchen. Wenn OOP diese Wiederaufnahme nicht unterstützt, braucht Schritt 4 eine kleine vorgelagerte
OOP-Änderung. Abbruch nach Branch-Erstellung und verlorene PR-Antwort sind Pflichtfälle im Mocktest.

## 6. Technische Einbindung der oop-Module

- **Vendoring** wie in OpenFireMap (`src/js/photos/vendor/`): Ordner `src/vendor/open-object-photos/` mit
  `core/` (constants, geo, jpeg-exif, **heif**), `redact/` (core, browser, github, **heic-decode**), `reader/`.
  `heif.js` und `heic-decode.js` sind nötig, weil `redact/core.js` bzw. `redact/browser.js` sie fest importieren.
  `heic-decode.js` lädt libheif erst bei einer HEIC-Datei nach; das kommt in der App nicht vor (die Kamera liefert
  JPEG), und `script-src 'self'` würde es ohnehin sperren.
  Kopf-README mit **Quell-Commit (SHA) von oop main** und Datum. **Keine Tags/Releases** (Aufbauphase,
  Entscheidung des Projektinhabers).
- Skript `scripts/sync-oop.mjs`: holt die Dateien eines angegebenen oop-Commits, schreibt die SHA in die README.
  Ein Unit-Test prüft, dass `KINDS`, `CHECKLIST_DE`, `RIGHTS_TEXT` vorhanden sind (Bruch fällt auf).
- Die oop-Module sind reine ES-Module ohne Abhängigkeiten. Lazy laden (`import()`), erst wenn der Schalter an ist.
- **CSP** in `index.html` ergänzen: `connect-src … https://api.github.com https://*.github.io`
  (Registry und Fotoverzeichnisse für die Höchstzahl-Prüfung; `*.github.io` deckt `frnkmrz.github.io` mit ab).
  `img-src` hat `blob:` schon. Fotoverzeichnisse mit **eigener Domain** deckt das nicht ab: Für Rollhofen genügt es;
  bei solchen Wehren zählt die Höchstzahl-Prüfung dann nur die Sammlung (wie offline), mit Hinweis.
  `tests/legal-pages.test.js` verlangt jeden neuen CSP-Host in der Datenschutzerklärung.
- Service Worker / PWA: Workbox (`vite.config.js`) hat **kein** `runtimeCaching`, nur Precache der App-Dateien.
  Anfragen an `api.github.com` werden also nicht gecacht; keine eigene Regel nötig, ein Test sichert das ab.

## 7. Datenschutz und Recht

- Datenschutzerklärung des Hydrantenjägers ergänzen (im selben PR): Übertragung an GitHub (USA) nur bei
  eingeschaltetem Schalter und auf Knopfdruck; was übertragen wird (bereinigtes Foto mit Aufnahmeort, Blickrichtung,
  Datum; GitHub-Konto der einreichenden Person als PR-Autor); Token lokal; Abruf von Registry und Fotoverzeichnis
  für die Höchstzahl-Prüfung (Position bleibt auf dem Gerät, Abfragen für ungefähr 100 m große Zellen).
- Verantwortlich für die veröffentlichten Fotos ist die Wehr (publisher.json); die App ist nur Werkzeug.
- Hinweis auf CC0 vor dem ersten Einreichen deutlich (Rechte-Haken, 3.3).

## 8. Was bei der Umsetzung in die Dokumentation kommt

| Ziel | Inhalt und Abnahme |
|---|---|
| **App-Hilfe DE/EN** | Seite „Fotos für die Feuerwehr“, verlinkt von den Einstellungen und von Karten- und Erfassungshilfe. Erst Kurzablauf, dann Einrichtung mit Repo, Token, Berechtigungen und Ablaufdatum. Beide Einstiege, Schwärzen und Zoom, Prüfen und Rechte, Sammlung ohne Netz, bewusstes Einreichen, Bedeutung der PR-Status und spätere Sichtbarkeit in OpenFireMap erklären. |
| **Problemhilfe** | Kamera und GPS freigeben, Token erneuern oder verwerfen, fehlende Rechte und Org-Freigabe, Netzfehler oder unklaren Versand klären, Quell-Repo wechseln. Erklären, wie man Fotos lokal löscht, welche Folgen das Löschen von Website-Daten hat und wo sich eine Einreichung zurückziehen lässt. |
| **Bilder** | Mit `help/shots.json` und `npm run help:shots` drei mobile Ansichten zeigen: eingerichteter Zugang, Schwärzen/Prüfen und Sammlung/Eingereicht. Testfoto mit fiktiven Daten, Attrappen-Token und gemockten Netzwerkantworten. Bildtexte beschreiben die Aktion. |
| **Datenschutzerklärung** | Zusammen mit der jeweils aktiven Funktion pflegen: GitHub als Empfänger, Zweck und Zeitpunkt der Abrufe, Metadaten, Konto als PR-Autor, lokale Daten und Speicherfristen, grobe Kachelabrufe und Veröffentlichung durch die Wehr. Genau erklären, welche Daten durch die App übermittelt werden und welche der Betreiber einsehen kann. |
| **Entwicklerdoku im App-Repo** | Feature-Schalter und Testsetup, OOP-Quelle und SHA, Update-Anleitung, Kamera- und Bitmap-Lebenszyklus, lokale Daten und Repo-Bindung, Versand und Wiederaufnahme, Testmatrix und Voraussetzungen für die Pilotfreigabe. |
| **Wehr, OOP und OpenFireMap** | Wehr-README: Einrichtung, zulässige Fotoarten, Rechte und PR-Prüfung. OOP-Anleitung: Einsenden und Verwalten. OpenFireMap-Hilfe: Aufnahme aus der App, räumliche Zuordnung und Zeitpunkt der Sichtbarkeit. Jeweils die Namen der tatsächlich sichtbaren Bedienelemente verwenden. |

Texte über `t()`, DE/EN vollständig, übrige Sprachen gemäß der vorhandenen App- und Hilfe-Konvention.
Deutsche Checkliste und Rechtetext aus OOP übernehmen. Vor dem Pilot Hilfe-Build und `npm run verify:i18n`
prüfen. Screenshots am mobilen Layout mit der tatsächlich ausgelieferten Oberfläche abgleichen.

## 9. Begleitende Änderungen in anderen Repos

### 9.1 open-object-photos: Absender im PR-Text

1. `submitPhotos({ …, via })`: optionaler Absendername für den PR-Text (Standard „die Bearbeiten-Seite von
   open-object-photos“, App übergibt „die Hydrantenjäger-App“). Nur Text, Prüfung zulässiger Zeichen.
   Heute steht der Text fest in `packages/redact/github.js` (Zeile ~166). **Muss vor App-Schritt 4 gemergt sein.**
2. `docs/anleitung.md`: Abschnitt „Mit dem Hydrantenjäger einreichen“; README-Tabelle Phase 4 auf „in Arbeit“.
3. Workflows und Freigabe bleiben.

### 9.2 Neue Art `water_tank` (Zisterne)

Muster ist die Einführung von `suction_point` am 07.12.2026 (gleiche Stellen). Das Format bleibt
`open-object-photos/1`: Reader übergehen unbekannte Arten, ältere Apps zeigen Zisternen-Fotos einfach nicht.

**open-object-photos (eigener PR, zuerst):**
- `packages/core/constants.js`: `KINDS` um `water_tank`, `MAX_PHOTOS_PER_OBJECT.water_tank = 3`; Kommentar mit Datum.
- `packages/redact/core.js`: `KIND_LABELS_DE.water_tank = 'Zisterne'`; Checklisten-Punkt „Objekt ist zu sehen“
  um Zisterne ergänzen (Hinweis: bei unterirdischen Behältern Deckel/Schild/Saugrohr).
- `schema/manifest.schema.json`, `schema/cell-index.schema.json`: Enum der Arten.
- `packages/builder/build.js`: Ordner `photos/water_tank/`.
- `site/upload` und `site/manage`: Art auswählbar bzw. angezeigt; `site/index.html` / `site/demo.js`.
- `docs/format.md` (Arten-Tabelle, Quellordner), `docs/anleitung.md`, `template/README.md`,
  `template/photos/water_tank/.gitkeep`.
- Tests: builder, redact, github-submit, manage, index-page (wie bei `suction_point`).

**ff-rollhofen/fotos-quelle (kleiner PR):** `photos/water_tank/.gitkeep`, README-Tabelle.

**OpenFireMap (eigener PR, nach oop):**
- `src/js/photos/photos.js`: `photoKindFor` → `tags.emergency === 'water_tank'` ergibt `water_tank`;
  `PHOTO_LINK_RE` um `water_tank`.
- `src/js/config.js`: `photos.radiusM.water_tank = 30`.
- Reader-Kopie `src/js/photos/vendor/` auf den neuen oop-Stand.
- Texte (`photos_enabled_notice` in 30 Sprachen: „Hydranten, Ansaugpunkte, Zisternen, …“), Hilfe
  `object-photos` DE/EN, Datenschutzseite falls die Arten dort aufgezählt sind.
- Tests: `photoKindFor`, Foto-Link mit `water_tank`.

**Hydrantenjäger:** Die App erfasst Zisternen schon (`emergency=water_tank`). Neu ist nur die Art-Zuordnung 3.1;
Knopf für Zisternen erst zeigen, wenn die vendorte oop-Kopie `water_tank` in `KINDS` hat (Test prüft das).

## 10. Tests

**Unit (Vitest, jsdom):**
- Aufnahmeort ≠ Versatzposition (Foto nutzt `captureLocation`).
- Blickrichtung des Fotos kommt vom Kompass, nicht vom GPS-Kurs (`loc.heading` gesetzt, Kompass anders → Kompass).
- Platzhalterbild wird abgewiesen.
- Art-Zuordnung inkl. `water_tank` → `water_tank`; ohne `water_tank` in der vendorten `KINDS` kein Knopf.
- Notschalter `PHOTO_SUBMIT_ENABLED = false` → kein Foto-Schritt, keine Einstellung, keine GitHub-Abrufe.
- Richtige Primäraktion. Direktversand sendet nur das aktuelle Foto. Sammelversand sendet den sichtbaren Bestand.
- Erzeugte Datei besteht `checkPhotoMetadata` (kein `GPSTimeStamp`, kein Kamerabereich), längste Kante 1600.
- Dateiname ohne Ort (`suggestFileName`).
- Sammlung: hinzufügen, Dublette, Höchstzahl, nach Erfolg leeren, nach Fehler behalten.
- Fehlertexte 401/403/404/0/Rate-Limit (fetch gemockt).
- Token taucht in keinem `console`-Aufruf auf (Spy).

**E2E (Playwright):** GitHub-API per `page.route` gemockt: Einrichtung, Foto aufnehmen (Kamera-Attrappe),
schwärzen, Checkliste, Sammlung, „Alle einreichen“ → erwartete Abrufe in der Reihenfolge Repo → Ref → Commit →
publisher.json → Tree → Blobs → Tree → Commit → Ref → Pull. Offline-Fall: Fehlertext, Sammlung bleibt.

**Echt (einmal, mit Zustimmung):** Ein Testfoto an `ff-rollhofen/fotos-quelle`, PR prüfen (Datei, Text,
check.yml grün), danach PR schließen und Zweig löschen. Am **echten iPhone** (Safari und installierte PWA):
Kamera, Kompass-Freigabe, Schwärzen mit Finger und Zoom, Einreichen im Mobilfunknetz.

## 11. Abnahmekriterien

- [ ] Schalter aus → keine Abrufe durch die Fotofunktion. Andere Karten- und App-Abrufe aus dem Vergleich ausklammern.
- [ ] Ein Foto vom Hydranten ist nach „Jetzt einreichen“ als PR im Quell-Repo; `Fotos prüfen` läuft grün.
- [ ] Datei im PR enthält nur erlaubte Metadaten; Position = Aufnahmeort (±GPS), Blickrichtung plausibel.
- [ ] Nach Freigabe und Merge erscheint das Foto in OpenFireMap am richtigen Hydranten mit Pfeil in Blickrichtung.
- [ ] Drei Fotos offline gesammelt, später mit einem PR eingereicht.
- [ ] Einstellung „Sofort einreichen“: ein Foto direkt als eigener PR.
- [ ] Ein Zisternen-Foto erscheint nach Freigabe in OpenFireMap an der Zisterne.
- [ ] Notschalter aus → App verhält sich genau wie vor dem Feature.
- [ ] Abgelaufener Token → verständlicher Hinweis, Sammlung bleibt.
- [ ] OSM-Speichern funktioniert unverändert, auch wenn das Einreichen scheitert.
- [ ] Repo-Wechsel, Doppeltipp sowie Verbindungsabbruch vor und nach PR-Erstellung erzeugen keinen doppelten oder falsch adressierten Versand.
- [ ] Schwärzung bleibt bei Zoom, Geräte-Drehung und Rückgängig an der richtigen Bildstelle. Vorschau und gespeicherte JPEG-Datei stimmen überein.
- [ ] Bedienung mit einer Hand, großer Schrift, VoiceOver und Tastatur geprüft. Status und Aktionen sind auch ohne Farbe eindeutig.
- [ ] Datenschutzerklärung und Hilfe aktualisiert, i18n, Hilfe-Build, Lint und Tests grün.

## 12. Freigabe

Vor Schritt 4 den OOP-Vertrag für Wiederaufnahme anhand des tatsächlich verwendeten Commits prüfen. Vor Freigabe am iPhone die Bedienung prüfen und die Zustimmung
für die Testeinreichung einholen.

## 13. Umsetzung in Schritten (je ein PR)

0. **oop vorab** (9.1 `via` und 9.2 Zisterne als Art), danach fotos-quelle und OpenFireMap. Läuft parallel zu 1–3;
   `via` muss vor Schritt 4 gemergt sein.
1. **Vendor + Datei erzeugen + Notschalter:** oop-Module einbinden (inkl. `heif.js`, `heic-decode.js`),
   `scripts/sync-oop.mjs`, `captureLocation`, Blickrichtung nur vom Kompass, Platzhalter-Flag, Bitmap vom Canvas,
   `renderCleanJpeg`-Weg, Unit-Tests. Noch keine sichtbare UI.
2. **Einstellungen + Token:** Schalter, Repo, Token-Link, Probeabruf, CSP, Datenschutz-Entwurf (`legal-pages`-Test).
3. **Schwärzen + Checkliste + Sammlung** (IndexedDB), Nebenweg 1.3 zuerst (kein Eingriff in den OSM-Ablauf).
4. **Einreichen** (`submitPhotos` mit `via`), Wiederaufnahme, Fehlerfälle, „Eingereicht“, E2E mit Mock.
5. **Hauptweg 1.2** nach dem OSM-Speichern einhängen, Einstellung „Bevorzugte Aktion“.
6. **Hilfe, Bildschirmfotos, Übersetzungen** nach Abschnitt 8. Rechtstexte gehören bereits zu den PRs, die die jeweiligen Abrufe aktivieren.
7. **Echter Test** gegen `ff-rollhofen/fotos-quelle` am iPhone, danach Freigabe für Rollhofen.

## Anhang: relevante Stellen

| Wo | Was |
|---|---|
| oop `packages/redact/github.js` | `submitPhotos`, `parseToken`, `TOKEN_EXPIRED_DE`, Fehlertexte |
| oop `packages/redact/core.js` | `CHECKLIST_DE`, `RIGHTS_TEXT`, `validateBeforeSave`, `suggestFileName`, `findDuplicates`, `countAtObject`, `objectLimitMessage`, `parseRepo` |
| oop `packages/redact/browser.js` | `renderCleanJpeg` (Schwärzen + Bereinigen) |
| oop `packages/core/jpeg-exif.js` | `checkPhotoMetadata` (Regeln der Bilddatei) |
| oop `packages/core/constants.js` | `KINDS`, `MAX_PHOTOS_PER_OBJECT`, Bildgrößen |
| oop `site/upload/upload.js` | Vorbild für Token-Link, Höchstzahl-Prüfung, Sammlung |
| oop `docs/format.md`, `docs/anleitung.md` | Format, Ablauf für Wehren |
| App `src/main.js` (onCapture) | Position, Versatz (nimmt zuerst GPS-Kurs `loc.heading`), Platzhalterbild 640×480 |
| App `src/components/camera-view.js` | Aufnahme, 1920 px, JPEG 0,80 (`CONSTANTS.CAMERA_QUALITY` 0,95 ist ungenutzt) |
| App `vite.config.js` | Workbox ohne `runtimeCaching` |
| App `src/services/photo-service.js` | piexif-Weg (für Objektfotos **nicht** verwenden), Dateiname mit Adresse (**nicht** verwenden) |
| App `index.html` | CSP `connect-src` |

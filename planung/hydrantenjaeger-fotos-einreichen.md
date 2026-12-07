# Feature: Objektfotos aus der Hydrantenjäger-App an die eigene Feuerwehr einreichen

Stand: 07.12.2026 · Ziel-Repo: `FrnkMrz/hydranten-app` (Hydrantenjäger) · Gegenstück: `FrnkMrz/open-object-photos` (oop)
Pilot-Eingang: `ff-rollhofen/fotos-quelle` (privates Quell-Repo der FF Rollhofen)

---

## 0. Entscheidungen (07.12.2026)

| # | Frage | Entscheidung |
|---|---|---|
| 1 | Foto-Schritt vor oder nach dem OSM-Speichern? | **Nach** dem erfolgreichen OSM-Speichern, und nur wenn die Funktion aktiv ist (Notschalter im Code an **und** Schalter in den Einstellungen an). |
| 2 | Sammeln oder sofort einreichen? | **Beides als Option in der App:** Einstellung „Nach dem Bearbeiten: In Sammlung legen / Sofort einreichen“, außerdem beide Knöpfe am Foto (5.4). |
| 3 | Zisternen? | **Ja, bauen:** neue Art `water_tank` in open-object-photos, im Hydrantenjäger und in OpenFireMap (7.1, 13). |
| 4 | Mehrere Wehren je Gerät? | **Nein, genau ein Quell-Repo.** |
| 5 | Status des Pull Requests? | Abfrage **nur beim Öffnen der Liste „Eingereicht“**, sonst nur der Link. |
| 6 | Notschalter im Code? | **Ja:** `PHOTO_SUBMIT_ENABLED` in `src/constants.js`. |

**Abgleich mit dem Code (07.12.2026, App-Branch `audit-hardening`, oop `20c726a`):** Abschnitte 6, 7.1, 8, 9, 10,
13 und 17 wurden an den tatsächlichen Stand angepasst (Blickrichtung nur vom Kompass, Bitmap statt Doppel-JPEG,
`heif.js` wird gebraucht, `submitPhotos` ohne `rightsConfirmed`, kein Workbox-Laufzeit-Cache, Zisterne in der App
schon vorhanden, `via` vor dem Einreichen-Schritt).

## 1. Ziel in einem Satz

Wer mit dem Hydrantenjäger vor Ort einen Hydranten, Ansaugpunkt, eine Zisterne oder einen Defibrillator fotografiert, kann dieses Foto
**in der App schwärzen, prüfen und mit einem Knopf als Pull Request in das Quell-Repo seiner Feuerwehr einreichen**
(den „Eingang“). Dort gibt eine zweite Person es frei, die vorhandene Action veröffentlicht es im Fotoverzeichnis,
und OpenFireMap zeigt es unter „Fotos in der Nähe“.

## 2. Warum

- Am iPhone hängt die Mediathek-Auswahl der Upload-Seite, wenn „iPhone-Speicher optimieren“ an ist (Originale in
  iCloud). Entscheidung 07.12.: **Der iPhone-Weg kommt in den Hydrantenjäger**, die Upload-Seite bleibt für den Mac.
- Der Hydrantenjäger hat schon Kamera, GPS und Kompass offen. Position und Blickrichtung sind dort genauer und
  sicher vorhanden, statt sie nachträglich aus EXIF zu lesen.
- Ein Weg statt zwei: Hydrant erfassen und Foto für die Wehr einreichen im selben Gang.

## 3. Was sich NICHT ändert

- **Keine OSM-Tags, keine OSM-IDs.** Das Foto wird nur über seine GPS-Position zugeordnet (Projektgrundsatz). Die App
  schreibt nichts über das Foto nach OpenStreetMap.
- **Kein eigenes Hosting, kein Server.** Die App spricht direkt mit `api.github.com`.
- **Vier-Augen-Prüfung bleibt.** Einreichen heißt nur „Pull Request öffnen“. Freigabe, Inhaltsprüfung (`check.yml`)
  und Veröffentlichung (`publish.yml`) im Wehr-Repo bleiben unverändert.
- Das Format `open-object-photos/1` und die Regeln für die Bilddatei bleiben, wie sie sind (siehe 7.4).

## 4. Begriffe

| Begriff | Bedeutung |
|---|---|
| **Eingang / Quell-Repo** | Privates GitHub-Repo der Wehr, z. B. `ff-rollhofen/fotos-quelle`. Fotos liegen dort unter `photos/<art>/<name>.jpg`. Neue Fotos kommen nur per Pull Request hinein. |
| **Fotoverzeichnis** | Öffentliche GitHub-Pages-Seite der Wehr (z. B. `ff-rollhofen.github.io/fotos/`), erzeugt von `publish.yml`. Liest OpenFireMap. |
| **Art** | `fire_hydrant`, `suction_point`, `defibrillator`, `fire_station` (oop `KINDS`). |
| **Aufnahmeort** | Wo das Handy beim Auslösen war (GPS roh). **Nicht** die um 3 m versetzte Hydrantenposition der App. |
| **Sammlung** | Lokal bereinigte, noch nicht eingereichte Fotos in der App (Warteschlange). |

## 5. Ablauf aus Sicht der Nutzerin / des Nutzers

### 5.1 Einmalige Einrichtung (Einstellungen → „Fotos für meine Feuerwehr“)

1. Schalter **„Fotos an meine Feuerwehr senden“** (Standard: aus). Der ganze Abschnitt erscheint nur, wenn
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
   - ok → „Zugang eingerichtet für ff-rollhofen/fotos-quelle“ + Knopf „Token verwerfen“
   - 401 → Text `TOKEN_EXPIRED_DE` sinngemäß
   - 403/404 → „Kein Zugriff: Token braucht genau dieses Repo mit Contents und Pull requests: Read and write …“
5. Die Rechtebestätigung (Abschnitt 7.3) wird hier **nicht** vorab abgehakt.

### 5.2 Hauptweg: Hydrant erfassen und gleich ein Foto einreichen

Heute: Kamera → Position → Bestätigen-Formular (OSM) → Hochladen nach OSM.

Neu, **erst nach dem erfolgreichen OSM-Speichern** und nur wenn die Funktion aktiv ist
(`CONSTANTS.PHOTO_SUBMIT_ENABLED === true` **und** Schalter in den Einstellungen an; sonst sieht der Ablauf genau so
aus wie heute). Das Bestätigen-Formular selbst bleibt unverändert:

1. Karte/Abschnitt **„Foto für die Feuerwehr“** mit Vorschau des eben aufgenommenen Fotos und dem Knopf
   **„Foto vorbereiten“** (alternativ „Nicht einreichen“).
2. Schwärzen-Ansicht (7.2): Rechtecke über Hausnummern, Kennzeichen, Namen, Personen ziehen.
3. Checkliste (7.3), alle Punkte abhaken.
4. Zwei Knöpfe **„In Sammlung legen“** und **„Jetzt einreichen“**. Hervorgehoben ist der, den die Einstellung
   „Nach dem Bearbeiten“ (5.4) vorgibt. „Jetzt einreichen“ ohne Netz legt das Foto in die Sammlung und sagt das.
5. Rückmeldung: „Eingereicht als Pull Request #17. Die Feuerwehr prüft das Foto, danach erscheint es in
   OpenFireMap.“ mit Link auf den PR.

Das OSM-Speichern hängt **nie** vom Foto ab: Scheitert das Einreichen, ist der Hydrant trotzdem in OSM, und das Foto
bleibt in der Sammlung.

### 5.3 Nebenweg: Nur ein Foto für ein vorhandenes Objekt

Auf der Karte gibt es den Hydranten schon (aus OSM), es fehlt nur das Foto:

- Im Infofenster eines Hydranten/AED/Ansaugpunkts Knopf **„Foto für die Feuerwehr“** → Kamera →
  dieselben Schritte wie 5.2 ab Punkt 1, **ohne** OSM-Formular und ohne OSM-Anmeldung.
- Die Art kommt aus dem angetippten Objekt (`emergency=fire_hydrant` → `fire_hydrant` usw.), die OSM-ID wird
  **nicht** gespeichert oder übertragen.

### 5.4 Sammlung (Warteschlange) und Einreichen gesammelt

Draußen ist das Netz oft schlecht, und je Foto ein Pull Request nervt die Prüfer. Darum wählt man in den
Einstellungen (Abschnitt „Fotos für meine Feuerwehr“):

- **Nach dem Bearbeiten:** ( ) In Sammlung legen ( ) Sofort einreichen
  Standard: „In Sammlung legen“. Gespeichert unter `localStorage` `ofm-photos-mode` (`queue` | `direct`).
  Die Wahl legt nur fest, welcher Knopf hervorgehoben ist; beide stehen immer zur Verfügung.
- Bei „Sofort einreichen“ wird genau dieses eine Foto als eigener Pull Request eingereicht; liegen noch Fotos in der
  Sammlung, fragt die App: „Die 2 Fotos aus der Sammlung mit einreichen?“ (Ja = ein gemeinsamer PR).

- Menüpunkt **„Fotos für die Feuerwehr (3)“** mit der Liste der bereinigten Fotos: Vorschau, Art, Datum,
  „löschen“, „erneut bearbeiten“ ist **nicht** möglich (das Original ist schon verworfen, siehe 8).
- Knopf **„Alle einreichen“** → ein Pull Request mit allen Fotos (`submitPhotos` mit mehreren Dateien).
- Nach Erfolg werden die Fotos aus der Sammlung entfernt und ihr Fingerabdruck als „eingereicht“ gemerkt
  (Dubletten, 7.5).
- Hinweis in der Liste, wenn ein Foto älter als 30 Tage in der Sammlung liegt.

### 5.5 Nach dem Einreichen

- Liste **„Eingereicht“** (lokal, nur Nummer, Datum, Anzahl, Link): PR #17 – 3 Fotos – 07.12.2026.
  Optional Status per `GET /pulls/<n>` beim Öffnen der Liste: offen / gemergt (= freigegeben) / geschlossen.
- Link **„Meine Fotos“** auf die Verwaltungsseite von oop
  (`https://frnkmrz.github.io/open-object-photos/manage/?repo=<repo>`) zum Zurückziehen oder Löschen.
  Löschen/Zurückziehen baut die App **nicht** selbst nach. Die Seite liegt auf einer anderen Domain und kennt den
  Token der App nicht: Dort muss man den Token einmal selbst eintragen (in der App-Hilfe erwähnen; den Token **nie**
  per Link übergeben).

## 6. Aufnahme: was die App liefern muss

| Wert | Quelle in der App | Regel |
|---|---|---|
| Bild | `camera-view.js` → Canvas | Die Kamera kodiert heute mit JPEG 0,80 (`canvas.toBlob`); oop kodiert danach mit 0,85 erneut. Für das Objektfoto deshalb zusätzlich das Bild direkt vom Canvas weitergeben (`createImageBitmap(canvas)`, nur im Speicher), damit nur einmal komprimiert wird. Der OSM-Weg bleibt beim Blob. Das Notfall-Bild (roter Platzhalter bei fehlender Kamera, `main.js` „Mock capture“) darf **nie** in die Sammlung. Ein Flag `isPlaceholder` am State mitführen. |
| Aufnahmeort `lat/lon` | `loc.lat/loc.lng` **vor** `calculateOffsetPosition` | Nicht `state.location` (das ist der 3-m-Versatz für den OSM-Knoten). Die Fotoanzeige rechnet Abstand und Pfeil vom Aufnahmeort. Neues Feld z. B. `state.captureLocation`. |
| Genauigkeit | `loc.accuracy` | Über 20 m (oop `GPS_WARN_ACCURACY_M`) Warnung „Position ungenau, Foto evtl. beim falschen Objekt“; über 40 m (`GPS_ACCURACY_THRESHOLD_M` der App) wie heute kein Weiter. |
| Blickrichtung | **nur** Kompass, `getCurrentHeading()` | 0–360°, 0 = Nord. **Nicht** `loc.heading`: das ist die GPS-Bewegungsrichtung (Kurs), beim Stehen leer oder falsch. `main.js` nimmt für den 3-m-Versatz heute zuerst `loc.heading`; das bleibt für OSM so, das Foto bekommt einen eigenen Wert. Fehlt der Kompass, ohne Richtung einreichen (optional im Format). Bekannt: iOS liefert magnetisch Nord; vorerst hinnehmen, im Code kommentieren. |
| Datum | lokales Datum beim Auslösen | Nur `JJJJ-MM-TT`, **keine Uhrzeit** (oop `isoDate`). |
| Art | Erfassungsart bzw. angetipptes Objekt | Zuordnung siehe 7.1. |

Auflösung: Die Kamera liefert bis 1920 px Breite. Ausgabe wie die Upload-Seite: längste Kante **1600 px**
(`OUTPUT_LONG_EDGE_PX`), JPEG-Qualität 0,85. Das Format erlaubt 640–2048 px; unter 640 px (z. B. 640×480-Platzhalter)
wird abgelehnt.

## 7. Bearbeiten in der App

### 7.1 Art

| App (OSM-Tag) | oop-Art | Einreichen? |
|---|---|---|
| `emergency=fire_hydrant` | `fire_hydrant` | ja |
| `emergency=suction_point` | `suction_point` | ja |
| `emergency=defibrillator` | `defibrillator` | ja |
| `emergency=water_tank` (Zisterne, Löschwasserbehälter, auch unterirdisch) | `water_tank` (**neu** in oop) | ja, sobald oop und OpenFireMap die Art kennen (13.2); bis dahin Knopf ausblenden. Die App erfasst `water_tank` bereits (`hydrant-logic.js`, `osm.js`, `overpass.js`, `confirm/`). |
| `emergency=fire_water_pond`, `emergency=cistern` | – | nein (erfasst die App nicht; später als eigene Arten möglich) |
| Feuerwache | `fire_station` | erfasst die App nicht; später möglich |

### 7.2 Schwärzen

- Foto bildschirmfüllend, darüber Rechtecke mit dem Finger ziehen (Pointer-Events, `touch-action: none` nur auf
  der Zeichenfläche). Mindestgröße wie oop `MIN_RECT_PX`.
- **Zoom/Lupe** (Zwei-Finger-Zoom oder Knopf 2×), sonst trifft man Hausnummern am Handy nicht.
- Rückgängig (letztes Rechteck), „Alle entfernen“.
- Rechtecke werden **deckend schwarz** ins Bild gezeichnet und neu kodiert (`renderCleanJpeg` aus
  `packages/redact/browser.js`), kein Weichzeichnen, keine Ebene darüber.
- Später (oop Phase 7b): Vorschläge der Erkennungsmodelle vorauswählen. Nicht Teil dieses Features.

### 7.3 Checkliste und Rechte

Exakt die Punkte aus oop `CHECKLIST_DE` (Texte von dort übernehmen, nicht neu formulieren):

1. Keine erkennbare Person, kein Gesicht
2. Kein lesbares Kfz-Kennzeichen
3. Keine lesbare Hausnummer, kein Name, keine Adresse, kein Klingelschild
4. Das Objekt ist zu sehen
5. **Rechte** (`RIGHTS_TEXT`): „Ich habe die Fotos selbst aufgenommen und gebe sie unter der Lizenz des
   Fotoverzeichnisses frei (meist CC0 1.0 …)“

Regeln: Punkte 1–4 je Foto, nie vorausgefüllt. Punkt 5 nie vorausgefüllt, gilt nach dem Abhaken für die laufende
App-Sitzung (nicht dauerhaft speichern). `validateBeforeSave` aus oop entscheidet, ob „In Sammlung legen“ geht.
Hinweis über der Kamera bzw. der Checkliste: „Nur vom Gehweg oder der Straße aus fotografieren, nicht in Fenster,
Carports oder Gärten hinein.“

### 7.4 Bilddatei erzeugen (Pflicht: über oop, nicht über piexif)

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

### 7.5 Prüfungen vor „In Sammlung legen“

- **Dubletten:** SHA-256 der bereinigten Datei und `sourceFingerprint` (Zeitpunkt nur im Speicher, verlässt das
  Gerät nie) gegen Sammlung und „schon eingereicht“ (`findDuplicates`). Treffer → „Dieses Foto ist schon in der
  Sammlung / schon eingereicht.“
- **Höchstzahl je Objekt:** `countAtObject` + `objectLimitMessage` (3 je Art im Umkreis 30 m, Wache 5).
  „Veröffentlicht“ zählt über den `PhotoReader` des Fotoverzeichnisses der Wehr (wie `publishedAt` in upload.js);
  ohne Netz zählt nur die Sammlung. Meldung blockiert das Übernehmen.
- Nur mit GPS-Position (Platzhalter 0/0 ausgeschlossen).

## 8. Speicherung auf dem Gerät

| Was | Wo | Wie lange |
|---|---|---|
| Quell-Repo | `localStorage` `ofm-photos-repo` | bis geändert |
| Einstellung „Nach dem Bearbeiten“ | `localStorage` `ofm-photos-mode` (`queue`/`direct`) | bis geändert |
| Token | `localStorage` `ofm-photos-token` | bis „Token verwerfen“ (das OSM-Abmelden lässt ihn stehen, beide Zugänge sind unabhängig); bei 401 Hinweis, nicht automatisch löschen |
| Sammlung (bereinigte JPEG-Bytes + Art, lat, lon, Datum, Dateiname, SHA) | IndexedDB, eigener Store `photo-queue` | bis eingereicht oder gelöscht |
| Eingereicht (PR-Nummer, URL, Anzahl, Datum, SHAs/Fingerabdrücke) | IndexedDB/localStorage | 1 Jahr, dann aufräumen |

- **Das Original** (ungeschwärzt, volle Auflösung) wird **nie** gespeichert und nie übertragen. Es lebt nur im Speicher
  bis „In Sammlung legen“ und wird danach verworfen (`bitmap.close()`).
- Der Token erscheint nie in URLs, Logs, `console.*`, Fehlermeldungen oder Bildschirmfotos (help:shots mit Attrappe).

## 9. Einreichen technisch

Verwendet wird **unverändert** `submitPhotos` aus `packages/redact/github.js`:

```js
const r = await submitPhotos({
  token, repo,
  files: queue.map(q => ({ kind: q.kind, name: q.name, bytes: q.bytes })),
  progress: (msg) => statusEl.textContent = msg
  // via: 'die Hydrantenjäger-App'  ← erst nach oop-PR 13.1
});
// r = { url, number, branch, added, existing }
```

`submitPhotos` kennt **kein** `rightsConfirmed` (tatsächliche Signatur: `{ token, repo, files, fetch, now, progress }`).
Die Rechte-Bestätigung (7.3) prüft die App selbst vor dem Aufruf.

Was dabei passiert (zur Info, nichts nachbauen):

1. `GET /repos/<repo>`, Hauptzweig, Stand, `publisher.json` (Lizenz für den PR-Text), Dateiliste.
2. Schon vorhandene Dateien (gleicher Name = gleicher Inhalt) fallen weg; alle schon da → Meldung, kein PR.
3. Blobs parallel (4 gleichzeitig, `UPLOAD_CONCURRENCY`) mit Wiederholung bei 422/429/5xx.
4. Ein Commit, Zweig `foto/<JJJJMMTT-hhmmss>-<zufall>`, Pull Request „Fotos: 2 × Hydrant, 1 × Ansaugpunkt“ mit
   Rechte-Vermerk und Dateiliste. Der Zweig entsteht erst am Ende: bei Abbruch bleibt im Repo nichts zurück.

Anpassung nur im PR-Text (Option in oop ergänzen, siehe 13): „Eingereicht über die **Hydrantenjäger-App**“ statt
„über die Bearbeiten-Seite“, damit Prüfer die Quelle sehen.

### 9.1 Fehlerfälle und Anzeige

| Fall | Erkennung | Anzeige / Verhalten |
|---|---|---|
| Kein Netz | `status 0` | „Keine Verbindung zu GitHub. Die Fotos bleiben in der Sammlung.“ |
| Token abgelaufen/widerrufen | 401, `err.tokenInvalid` | Text `TOKEN_EXPIRED_DE`, Einstellungen „Fotos für meine Feuerwehr“ öffnen |
| Falsches Repo / zu wenig Rechte | 403/404 | Text aus `messageFor` (Repo, Contents + Pull requests: Read and write, Org muss Fine-grained-Tokens erlauben) |
| GitHub bremst | 403/429 „rate limit“ | „Einige Minuten warten“, Sammlung bleibt |
| Alle Fotos schon im Repo | `SubmitError` | Meldung, Fotos als eingereicht markieren und aus der Sammlung nehmen |
| Abbruch mitten drin (App geschlossen) | – | Nichts im Repo (Zweig erst am Ende); Sammlung unverändert, erneut einreichen |
| Doppeltipp „Alle einreichen“ | – | Knopf sperren, solange ein Einreichen läuft |

## 10. Technische Einbindung der oop-Module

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

## 11. Datenschutz und Recht

- Datenschutzerklärung des Hydrantenjägers ergänzen (im selben PR): Übertragung an GitHub (USA) nur bei
  eingeschaltetem Schalter und auf Knopfdruck; was übertragen wird (bereinigtes Foto mit Aufnahmeort, Blickrichtung,
  Datum; GitHub-Konto der einreichenden Person als PR-Autor); Token lokal; Abruf von Registry und Fotoverzeichnis
  für die Höchstzahl-Prüfung (Position bleibt auf dem Gerät, nur ~100-m-Zellen).
- Verantwortlich für die veröffentlichten Fotos ist die Wehr (publisher.json); die App ist nur Werkzeug.
- Hinweis auf CC0 vor dem ersten Einreichen deutlich (Rechte-Haken, 7.3).

## 12. Texte, Hilfe, Bildschirmfotos

- Alle Texte über `t()`. Deutsch und Englisch vollständig (Build bricht sonst), übrige Sprachen bekommen die Schlüssel
  (verify-i18n), Inhalt zunächst Englisch zulässig, falls die App das erlaubt – sonst übersetzen.
- Checklisten- und Rechtetext auf Deutsch wörtlich aus oop; Englisch sinngemäß.
- Hilfe `/help/` der App: neue Seite „Fotos für die Feuerwehr“ (DE/EN) mit Einrichtung, Ablauf, Schwärzen,
  Sammlung, Fehlern, Datenschutz. Bildschirmfotos per `npm run help:shots` (GitHub per Playwright gemockt, Token
  als Attrappe, nichts wird wirklich eingereicht).
- OpenFireMap-Hilfe `object-photos` später um „Mit dem Hydrantenjäger fotografieren“ ergänzen (eigener PR).

## 13. Begleitende Änderungen in anderen Repos

### 13.1 open-object-photos: Absender im PR-Text

1. `submitPhotos({ …, via })`: optionaler Absendername für den PR-Text (Standard „die Bearbeiten-Seite von
   open-object-photos“, App übergibt „die Hydrantenjäger-App“). Nur Text, Prüfung zulässiger Zeichen.
   Heute steht der Text fest in `packages/redact/github.js` (Zeile ~166). **Muss vor App-Schritt 4 gemergt sein.**
2. `docs/anleitung.md`: Abschnitt „Mit dem Hydrantenjäger einreichen“; README-Tabelle Phase 4 auf „in Arbeit“.
3. Workflows und Freigabe bleiben.

### 13.2 Neue Art `water_tank` (Zisterne)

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

**Hydrantenjäger:** Die App erfasst Zisternen schon (`emergency=water_tank`). Neu ist nur die Art-Zuordnung 7.1;
Knopf für Zisternen erst zeigen, wenn die vendorte oop-Kopie `water_tank` in `KINDS` hat (Test prüft das).

## 14. Tests

**Unit (Vitest, jsdom):**
- Aufnahmeort ≠ Versatzposition (Foto nutzt `captureLocation`).
- Blickrichtung des Fotos kommt vom Kompass, nicht vom GPS-Kurs (`loc.heading` gesetzt, Kompass anders → Kompass).
- Platzhalterbild wird abgewiesen.
- Art-Zuordnung inkl. `water_tank` → `water_tank`; ohne `water_tank` in der vendorten `KINDS` kein Knopf.
- Notschalter `PHOTO_SUBMIT_ENABLED = false` → kein Foto-Schritt, keine Einstellung, keine GitHub-Abrufe.
- Einstellung „Nach dem Bearbeiten“: richtiger Knopf hervorgehoben, „Sofort einreichen“ mit Sammlung fragt nach.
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

## 15. Abnahmekriterien

- [ ] Schalter aus → keine Abrufe zu `*.github.com`/`*.github.io` (Netzwerk-Log).
- [ ] Ein Foto vom Hydranten ist nach „Jetzt einreichen“ als PR im Quell-Repo; `Fotos prüfen` läuft grün.
- [ ] Datei im PR enthält nur erlaubte Metadaten; Position = Aufnahmeort (±GPS), Blickrichtung plausibel.
- [ ] Nach Freigabe und Merge erscheint das Foto in OpenFireMap am richtigen Hydranten mit Pfeil in Blickrichtung.
- [ ] Drei Fotos offline gesammelt, später mit einem PR eingereicht.
- [ ] Einstellung „Sofort einreichen“: ein Foto direkt als eigener PR.
- [ ] Ein Zisternen-Foto erscheint nach Freigabe in OpenFireMap an der Zisterne.
- [ ] Notschalter aus → App verhält sich genau wie vor dem Feature.
- [ ] Abgelaufener Token → verständlicher Hinweis, Sammlung bleibt.
- [ ] OSM-Speichern funktioniert unverändert, auch wenn das Einreichen scheitert.
- [ ] Datenschutzerklärung und Hilfe der App aktualisiert; i18n-Check grün; Lint und Tests grün.

## 16. Entscheidungen

Am 07.12.2026 getroffen, siehe Abschnitt 0. Noch offen: nichts Grundsätzliches. Kleinigkeiten (Texte, Lage der
Knöpfe) entscheidet die Umsetzung, Bildschirmfotos im PR zeigen.

## 17. Umsetzung in Schritten (je ein PR)

0. **oop vorab** (13.1 `via` und 13.2 Zisterne als Art), danach fotos-quelle und OpenFireMap. Läuft parallel zu 1–3;
   `via` muss vor Schritt 4 gemergt sein.
1. **Vendor + Datei erzeugen + Notschalter:** oop-Module einbinden (inkl. `heif.js`, `heic-decode.js`),
   `scripts/sync-oop.mjs`, `captureLocation`, Blickrichtung nur vom Kompass, Platzhalter-Flag, Bitmap vom Canvas,
   `renderCleanJpeg`-Weg, Unit-Tests. Noch keine sichtbare UI.
2. **Einstellungen + Token:** Schalter, Repo, Token-Link, Probeabruf, CSP, Datenschutz-Entwurf (`legal-pages`-Test).
3. **Schwärzen + Checkliste + Sammlung** (IndexedDB), Nebenweg 5.3 zuerst (kein Eingriff in den OSM-Ablauf).
4. **Einreichen** (`submitPhotos` mit `via`), Fehlerfälle, Liste „Eingereicht“, E2E mit Mock.
5. **Hauptweg 5.2** nach dem OSM-Speichern einhängen, Einstellung „Nach dem Bearbeiten“.
6. **Hilfe, Bildschirmfotos, Übersetzungen**; oop-Begleit-PR (Absendername, Anleitung).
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

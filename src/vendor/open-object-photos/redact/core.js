/**
 * Schwärzen und Bereinigen: reine Logik ohne DOM (Browser und Node, testbar).
 * Der Browser-Teil (Bild laden, Canvas, Geräteposition) liegt in browser.js.
 *
 * Ergebnis ist immer ein JPEG, das checkPhotoMetadata() besteht: nur GPS-Position, Genauigkeit,
 * Blickrichtung, Datum (ohne Uhrzeit) und Ausrichtung = 1. Alles andere aus dem Original fällt weg.
 */
import { DEFAULT_MATCH_RADIUS_M, KINDS, MAX_PHOTOS_PER_OBJECT } from '../core/constants.js';
import { distanceM, isValidLatLon } from '../core/geo.js';
import { isHeif, readHeifMetadata } from '../core/heif.js';
import { buildExifSegment, checkPhotoMetadata, parseJpeg, readJpegMetadata, rewriteJpeg } from '../core/jpeg-exif.js';

export { DEFAULT_MATCH_RADIUS_M, KINDS, MAX_PHOTOS_PER_OBJECT };

/** Längste Kante des veröffentlichten Fotos (Pixel). */
export const OUTPUT_LONG_EDGE_PX = 1600;

/** JPEG-Qualität beim Neukodieren. */
export const OUTPUT_JPEG_QUALITY = 0.85;

/** Ab dieser Ungenauigkeit (Meter) warnt die Oberfläche. */
export const GPS_WARN_ACCURACY_M = 20;

/** Kleinste Schwärzfläche (Pixel im Originalbild), damit kein versehentlicher Klick als Fläche zählt. */
export const MIN_RECT_PX = 4;

export const KIND_LABELS_DE = Object.freeze({
  fire_hydrant: 'Hydrant',
  suction_point: 'Ansaugpunkt',
  water_tank: 'Zisterne',
  defibrillator: 'Defibrillator',
  fire_station: 'Feuerwache'
});

/** Pflicht-Checkliste vor dem Speichern. */
/**
 * Rechtebestätigung beim Einreichen. Alle Fotos erscheinen unter der Lizenz des Verzeichnisses (publisher.json,
 * meist CC0-1.0); das geht nur, wenn die einreichende Person sie selbst aufgenommen hat.
 */
export const RIGHTS_TEXT =
  'Ich habe die Fotos selbst aufgenommen und gebe sie unter der Lizenz des Fotoverzeichnisses frei (meist CC0 1.0: gemeinfrei, Nutzung ohne Namensnennung)';

export const CHECKLIST_DE = Object.freeze([
  { id: 'persons', text: 'Keine erkennbare Person, kein Gesicht' },
  { id: 'plates', text: 'Kein lesbares Kfz-Kennzeichen' },
  { id: 'addresses', text: 'Keine lesbare Hausnummer, kein Name, keine Adresse, kein Klingelschild' },
  { id: 'object', text: 'Das Objekt (Hydrant, Ansaugpunkt, Zisterne, Defibrillator oder Wache) ist zu sehen' },
  // Rechtebestätigung: nie vorausgefüllt, gilt nach dem Abhaken für die ganze Sitzung (confirm: true)
  { id: 'rights', confirm: true, text: RIGHTS_TEXT }
]);

const TAG_DATETIME = 0x0132;
const TAG_DATETIME_ORIGINAL = 0x9003;
const TAG_SUBSEC_ORIGINAL = 0x9291;

/** "2027:01:14 08:15:00" → "2027-01-14"; sonst null. */
export function exifDateToIso(value) {
  const m = typeof value === 'string' ? /^(\d{4}):(\d{2}):(\d{2})/.exec(value) : null;
  if (!m) return null;
  const [, y, mo, d] = m;
  if (Number(mo) < 1 || Number(mo) > 12 || Number(d) < 1 || Number(d) > 31 || Number(y) < 1990) return null;
  return `${y}-${mo}-${d}`;
}

/** Datum (lokal) als JJJJ-MM-TT. */
export function isoDate(date) {
  const p = (n) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${p(date.getMonth() + 1)}-${p(date.getDate())}`;
}

/**
 * Liest aus dem Original, was übernommen werden darf: Position, Genauigkeit, Blickrichtung, Datum.
 * Liest JPEG und HEIF (HEIC vom iPhone, AVIF). Für andere oder beschädigte Dateien: alles null.
 * @param {Uint8Array} bytes
 */
export function extractSourceInfo(bytes) {
  const empty = { lat: null, lon: null, accuracyM: null, bearingDeg: null, date: null, capturedAt: null, hasGps: false };
  let meta;
  try {
    meta = isHeif(bytes) ? readHeifMetadata(bytes) : readJpegMetadata(bytes);
  } catch {
    return empty;
  }
  const hasGps = isValidLatLon(meta.lat, meta.lon) && !(meta.lat === 0 && meta.lon === 0);
  const str = (map, tag) => (map?.get(tag)?.type === 2 ? map.get(tag).value : null);
  const original = str(meta.tiff?.exif, TAG_DATETIME_ORIGINAL);
  const subsec = /^\d+/.exec(String(str(meta.tiff?.exif, TAG_SUBSEC_ORIGINAL) ?? '').trim())?.[0] ?? null;
  const date =
    meta.date ??
    exifDateToIso(str(meta.tiff?.exif, TAG_DATETIME_ORIGINAL)) ??
    exifDateToIso(str(meta.tiff?.ifd0, TAG_DATETIME));
  return {
    lat: hasGps ? meta.lat : null,
    lon: hasGps ? meta.lon : null,
    accuracyM: hasGps && Number.isFinite(meta.accuracyM) ? meta.accuracyM : null,
    bearingDeg: Number.isFinite(meta.bearingDeg) ? meta.bearingDeg : null,
    date,
    // Aufnahmezeitpunkt mit Uhrzeit, nur zum Erkennen doppelter Fotos (verlässt den Browser nie)
    // (mit Sekundenbruchteilen, falls vorhanden: Serienbilder liegen in derselben Sekunde)
    capturedAt: typeof original === 'string' && /^\d{4}:\d{2}:\d{2} \d{2}:\d{2}:\d{2}/.test(original) ? original.slice(0, 19) + (subsec ? `.${subsec}` : '') : null,
    hasGps
  };
}

/** Zielgröße: längste Kante höchstens maxEdge, nie vergrößern. */
export function outputSize(width, height, maxEdge = OUTPUT_LONG_EDGE_PX) {
  if (!(width > 0 && height > 0)) throw new Error('Ungültige Bildgröße');
  const scale = Math.min(1, maxEdge / Math.max(width, height));
  return { width: Math.max(1, Math.round(width * scale)), height: Math.max(1, Math.round(height * scale)), scale };
}

/**
 * Rechteck aus zwei Eckpunkten, auf das Bild begrenzt. null, wenn zu klein.
 * @returns {{x:number,y:number,w:number,h:number}|null}
 */
export function rectFromPoints(x1, y1, x2, y2, imgW, imgH) {
  const clamp = (v, max) => Math.max(0, Math.min(max, v));
  const left = clamp(Math.min(x1, x2), imgW);
  const top = clamp(Math.min(y1, y2), imgH);
  const right = clamp(Math.max(x1, x2), imgW);
  const bottom = clamp(Math.max(y1, y2), imgH);
  const w = right - left;
  const h = bottom - top;
  if (w < MIN_RECT_PX || h < MIN_RECT_PX) return null;
  return { x: left, y: top, w, h };
}

/** Rechtecke von Originalkoordinaten auf eine andere Bildgröße umrechnen (großzügig gerundet, damit nichts durchscheint). */
export function scaleRects(rects, scale) {
  return rects.map((r) => {
    const x = Math.floor(r.x * scale);
    const y = Math.floor(r.y * scale);
    return { x, y, w: Math.ceil((r.x + r.w) * scale) - x, h: Math.ceil((r.y + r.h) * scale) - y };
  });
}

/**
 * Prüft die Angaben vor dem Speichern. Liefert eine Liste deutscher Fehlermeldungen (leer = ok).
 * @param {{kind?:string, lat?:number|null, lon?:number|null, checklist?:Record<string,boolean>}} s
 */
export function validateBeforeSave({ kind, lat, lon, checklist = {} }) {
  const errors = [];
  if (!KINDS.includes(kind)) errors.push('Bitte die Art wählen.');
  if (!isValidLatLon(lat, lon) || (lat === 0 && lon === 0)) errors.push('Position fehlt: aus dem Foto, vom Gerät oder von Hand eintragen.');
  const missing = CHECKLIST_DE.filter((c) => !c.confirm && !checklist[c.id]);
  if (missing.length) errors.push(`Checkliste nicht vollständig (${missing.length} offen).`);
  if (!checklist.rights) errors.push('Bitte bestätigen, dass du die Fotos selbst aufgenommen hast und sie unter der Lizenz des Verzeichnisses freigibst.');
  return errors;
}

/**
 * Macht aus dem neu kodierten Canvas-JPEG das veröffentlichbare Foto: entfernt alles, setzt nur die
 * erlaubten EXIF-Felder und prüft das Ergebnis mit denselben Regeln wie der Builder.
 * @param {Uint8Array} canvasJpeg  Ergebnis von canvas.toBlob('image/jpeg')
 * @param {{lat:number, lon:number, accuracyM?:number|null, bearingDeg?:number|null, date?:string|null}} info
 * @returns {Uint8Array}
 */
export function finalizeJpeg(canvasJpeg, info) {
  parseJpeg(canvasJpeg); // wirft bei kaputten Daten
  const exif = buildExifSegment({
    lat: info.lat,
    lon: info.lon,
    orientation: 1, // das Bild ist schon aufrecht gezeichnet
    ...(Number.isFinite(info.accuracyM) ? { accuracyM: info.accuracyM } : {}),
    ...(Number.isFinite(info.bearingDeg) ? { bearingDeg: info.bearingDeg } : {}),
    ...(info.date && /^\d{4}-\d{2}-\d{2}$/.test(info.date) ? { date: info.date } : {})
  });
  const out = rewriteJpeg(canvasJpeg, exif);
  const check = checkPhotoMetadata(out);
  if (!check.ok) throw new Error(`Interne Prüfung fehlgeschlagen: ${check.errors.join('; ')}`);
  return out;
}

/** Kurzer, nicht umkehrbarer Kennwert für Dateinamen (FNV-1a, 32 Bit). */
function shortHash(bytes) {
  let h = 0x811c9dc5;
  const step = Math.max(1, Math.floor(bytes.length / 65536));
  for (let i = 0; i < bytes.length; i += step) {
    h ^= bytes[i];
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h.toString(16).padStart(8, '0');
}

/** Dateiname ohne Originalnamen (der kann Namen oder Orte verraten). */
export function suggestFileName(kind, date, bytes) {
  return `${kind}-${date ?? 'ohne-datum'}-${shortHash(bytes)}.jpg`;
}

/** "owner/name" eines GitHub-Repos, sonst null (auch aus einer kopierten Repo-URL). */
export function parseRepo(text) {
  if (typeof text !== 'string') return null;
  const t = text.trim().replace(/^https:\/\/github\.com\//i, '').replace(/\/+$/, '').replace(/\.git$/i, '');
  const m = /^([A-Za-z0-9](?:[A-Za-z0-9-]{0,38}))\/((?!\.\.?$)[A-Za-z0-9_.-]{1,100})$/.exec(t);
  return m ? `${m[1]}/${m[2]}` : null;
}

/**
 * Link auf GitHubs eigene Seite „Upload files“ im passenden Ordner des Quell-Repos.
 * Dort wählt man die gespeicherte Datei und „Create a new branch … and start a pull request“.
 * Kein Token, keine Anmeldung über diese Seite: angemeldet wird bei GitHub selbst.
 */
export function githubUploadUrl(repo, kind, branch = 'main') {
  const r = parseRepo(repo);
  if (!r) throw new Error('Ungültiges Repo (Form: konto/repo)');
  if (!KINDS.includes(kind)) throw new Error(`Unbekannte Art "${kind}"`);
  if (!/^[A-Za-z0-9._/-]{1,100}$/.test(branch) || branch.includes('..')) throw new Error('Ungültiger Zweig');
  return `https://github.com/${r}/upload/${branch}/photos/${kind}`;
}

/** Position von Hand: "49.4539, 11.0775" oder "49,4539 11,0775" → {lat, lon} oder null. */
export function parseLatLonText(text) {
  if (typeof text !== 'string') return null;
  const nums = text.trim().match(/-?\d+(?:[.,]\d+)?/g);
  if (!nums || nums.length !== 2) return null;
  // Komma als Dezimaltrenner nur, wenn die Zahlen sonst nicht trennbar wären
  const [lat, lon] = nums.map((n) => Number(n.replace(',', '.')));
  return isValidLatLon(lat, lon) && !(lat === 0 && lon === 0) ? { lat, lon } : null;
}

/**
 * Sammelmodus: Stand der Liste und bereite (bereinigte, noch nicht eingereichte) Dateien je Art.
 * Status: open = noch zu bearbeiten, done = bereinigt und bereit, sent = eingereicht, skipped = übersprungen,
 * duplicate = doppelt (beim Auswählen aussortiert).
 * @param {Array<{status:'open'|'done'|'sent'|'skipped'|'duplicate', kind?:string|null, savedName?:string|null}>} items
 * @returns {{ total:number, done:number, sent:number, skipped:number, duplicate:number, open:number, byKind:Array<{kind:string, label:string, names:string[]}> }}
 */
export function summarizeBatch(items) {
  const count = (s) => items.filter((i) => i.status === s).length;
  const byKind = KINDS.map((kind) => ({
    kind,
    label: KIND_LABELS_DE[kind],
    names: items.filter((i) => i.status === 'done' && i.kind === kind && i.savedName).map((i) => i.savedName)
  })).filter((g) => g.names.length);
  return { total: items.length, done: count('done'), sent: count('sent'), skipped: count('skipped'), duplicate: count('duplicate'), open: count('open'), byKind };
}

/**
 * Fingerabdruck eines Originalfotos ohne Bilddaten: Aufnahmezeitpunkt (mit Sekundenbruchteilen, falls die Kamera
 * sie schreibt), Position (≈ 0,1 m) und Blickrichtung, alles unverändert aus dem Original.
 * Gleich nur bei demselben Foto in anderer Form (HEIC und JPEG-Kopie, „Bearbeitet“-Kopie aus der Mediathek);
 * ein anderes Foto derselben Stelle, auch ein Serienbild, hat einen anderen Fingerabdruck.
 * Ohne Zeitpunkt oder Position: null (dann zählt nur die exakte Prüfsumme der Datei).
 */
export function sourceFingerprint(info) {
  if (!info?.capturedAt || !info.hasGps) return null;
  const bearing = Number.isFinite(info.bearingDeg) ? info.bearingDeg.toFixed(2) : '-';
  return `${info.capturedAt}|${info.lat.toFixed(6)}|${info.lon.toFixed(6)}|${bearing}`;
}

/**
 * Doppelte Fotos in einer Auswahl erkennen.
 * @param {Array<{sha:string|null, fingerprint:string|null}>} items  in Auswahlreihenfolge
 * @param {{sha:Set<string>, fingerprint:Set<string>}} [known]  schon eingereichte (auf diesem Gerät)
 * @returns {Array<{index:number, reason:'same-file'|'same-photo'|'submitted', of:number|null}>}
 *   je doppeltem Foto ein Eintrag; das erste Vorkommen bleibt, `of` = Index des ersten (null bei „submitted“)
 */
export function findDuplicates(items, known = { sha: new Set(), fingerprint: new Set() }) {
  const out = [];
  const seenSha = new Map();
  const seenFp = new Map();
  items.forEach((it, index) => {
    if (it.sha && known.sha.has(it.sha)) return out.push({ index, reason: 'submitted', of: null });
    if (it.fingerprint && known.fingerprint.has(it.fingerprint)) return out.push({ index, reason: 'submitted', of: null });
    if (it.sha && seenSha.has(it.sha)) return out.push({ index, reason: 'same-file', of: seenSha.get(it.sha) });
    if (it.fingerprint && seenFp.has(it.fingerprint)) return out.push({ index, reason: 'same-photo', of: seenFp.get(it.fingerprint) });
    if (it.sha) seenSha.set(it.sha, index);
    if (it.fingerprint) seenFp.set(it.fingerprint, index);
  });
  return out;
}

/**
 * Wie viele Fotos derselben Art liegen schon am selben Objekt (Umkreis radiusM)?
 * Die Zuordnung läuft nur über GPS: Fotos derselben Art im Umkreis gelten als dasselbe Objekt.
 * @param {{lat:number, lon:number, kind:string}} at
 * @param {Array<{lat:number, lon:number, kind:string}>} others
 */
export function countAtObject(at, others, radiusM = DEFAULT_MATCH_RADIUS_M) {
  if (!isValidLatLon(at?.lat, at?.lon)) return 0;
  return others.filter((o) => o.kind === at.kind && isValidLatLon(o.lat, o.lon) && distanceM(at.lat, at.lon, o.lat, o.lon) <= radiusM).length;
}

/**
 * Meldung, wenn am Objekt schon die Höchstzahl Fotos erreicht ist, sonst null.
 * @param {string} kind
 * @param {number} published  veröffentlichte Fotos am Objekt
 * @param {number} pending    in dieser Sammlung schon übernommene oder eingereichte Fotos am Objekt
 */
export function objectLimitMessage(kind, published, pending) {
  const max = MAX_PHOTOS_PER_OBJECT[kind];
  if (!max || published + pending < max) return null;
  const parts = [published ? `${published} veröffentlicht` : null, pending ? `${pending} in dieser Sammlung` : null].filter(Boolean);
  return `An diesem Objekt (${KIND_LABELS_DE[kind]}, Umkreis ${DEFAULT_MATCH_RADIUS_M} m) gibt es schon ${published + pending} Fotos (${parts.join(', ')}). Mehr als ${max} nimmt die Seite nicht an: Foto überspringen.`;
}

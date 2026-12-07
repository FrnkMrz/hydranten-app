/**
 * JPEG-Segmente und EXIF lesen und schreiben, ohne Abhängigkeiten (Browser und Node).
 *
 * Zweck:
 *  - Builder: prüfen, dass ein Foto außer GPS, Blickrichtung, Datum und Ausrichtung nichts mitbringt
 *    (kein EXIF-Vorschaubild, kein XMP, keine Kameradaten, keine angehängten Zweitbilder).
 *  - Aufnahme-Werkzeug (Phase 2) und Testfotos: ein JPEG bereinigen und genau diese Felder neu schreiben.
 */

export class JpegError extends Error {}

const TEXT = new TextDecoder('latin1');

// --- JPEG-Segmente -----------------------------------------------------------

/** Einordnung eines APP-/COM-Segments anhand von Marker und Kennung. */
function classifySegment(marker, bytes, payloadStart, payloadLength) {
  const head = TEXT.decode(bytes.subarray(payloadStart, payloadStart + Math.min(payloadLength, 32)));
  if (marker === 0xe0) return head.startsWith('JFIF\0') ? 'jfif' : head.startsWith('JFXX\0') ? 'jfxx' : 'app0';
  if (marker === 0xe1) {
    if (head.startsWith('Exif\0\0')) return 'exif';
    if (head.startsWith('http://ns.adobe.com/xap/1.0/')) return 'xmp';
    if (head.startsWith('http://ns.adobe.com/xmp/extension/')) return 'xmp-extended';
    return 'app1';
  }
  if (marker === 0xe2) {
    if (head.startsWith('ICC_PROFILE\0')) return 'icc';
    if (head.startsWith('MPF\0')) return 'mpf';
    return 'app2';
  }
  if (marker === 0xed) return 'iptc';
  if (marker === 0xee) return head.startsWith('Adobe') ? 'adobe' : 'app14';
  if (marker === 0xfe) return 'comment';
  if (marker >= 0xe0 && marker <= 0xef) return `app${marker - 0xe0}`;
  return 'other';
}

/**
 * Zerlegt ein JPEG in Segmente.
 * @param {Uint8Array} bytes
 * @returns {{ segments: Array<{marker:number, offset:number, end:number, kind:string}>, width:number, height:number, eoiEnd:number, trailingBytes:number }}
 */
export function parseJpeg(bytes) {
  if (!(bytes instanceof Uint8Array)) throw new JpegError('Erwartet Uint8Array');
  if (bytes.length < 4 || bytes[0] !== 0xff || bytes[1] !== 0xd8) throw new JpegError('Keine JPEG-Datei (SOI fehlt)');

  const segments = [];
  let width = 0;
  let height = 0;
  let pos = 2;
  let eoiEnd = -1;

  while (pos < bytes.length) {
    if (bytes[pos] !== 0xff) throw new JpegError(`Ungültiger Marker an Position ${pos}`);
    // Füllbytes 0xFF überspringen
    while (bytes[pos + 1] === 0xff) pos++;
    const marker = bytes[pos + 1];
    if (marker === undefined) throw new JpegError('Datei endet mitten im Marker');

    if (marker === 0xd9) {
      eoiEnd = pos + 2;
      break;
    }
    if (marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) {
      pos += 2;
      continue;
    }

    if (pos + 4 > bytes.length) throw new JpegError('Datei endet mitten im Segment');
    const length = (bytes[pos + 2] << 8) | bytes[pos + 3];
    if (length < 2) throw new JpegError(`Ungültige Segmentlänge an Position ${pos}`);
    const payloadStart = pos + 4;
    const end = pos + 2 + length;
    if (end > bytes.length) throw new JpegError('Segment ragt über das Dateiende');

    const isApp = (marker >= 0xe0 && marker <= 0xef) || marker === 0xfe;
    const kind = isApp ? classifySegment(marker, bytes, payloadStart, length - 2) : 'other';
    segments.push({ marker, offset: pos, end, kind });

    // SOFn (außer DHT C4, JPG C8, DAC CC): Bildgröße
    if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc) {
      height = (bytes[payloadStart + 1] << 8) | bytes[payloadStart + 2];
      width = (bytes[payloadStart + 3] << 8) | bytes[payloadStart + 4];
    }

    pos = end;

    // Nach SOS folgen Bilddaten bis zum nächsten echten Marker
    if (marker === 0xda) {
      while (pos < bytes.length) {
        if (bytes[pos] === 0xff) {
          const next = bytes[pos + 1];
          if (next === 0x00 || (next >= 0xd0 && next <= 0xd7) || next === 0xff) {
            pos += next === 0xff ? 1 : 2;
            continue;
          }
          break;
        }
        pos++;
      }
    }
  }

  if (eoiEnd < 0) throw new JpegError('JPEG ohne Ende-Marker (EOI)');
  return { segments, width, height, eoiEnd, trailingBytes: bytes.length - eoiEnd };
}

// --- TIFF/EXIF lesen ---------------------------------------------------------

const TYPE_SIZE = { 1: 1, 2: 1, 3: 2, 4: 4, 5: 8, 6: 1, 7: 1, 8: 2, 9: 4, 10: 8, 11: 4, 12: 8 };

export const TAG = Object.freeze({
  ORIENTATION: 0x0112,
  EXIF_IFD: 0x8769,
  GPS_IFD: 0x8825,
  GPS_VERSION: 0x00,
  GPS_LAT_REF: 0x01,
  GPS_LAT: 0x02,
  GPS_LON_REF: 0x03,
  GPS_LON: 0x04,
  GPS_IMG_DIRECTION_REF: 0x10,
  GPS_IMG_DIRECTION: 0x11,
  GPS_DATE_STAMP: 0x1d,
  GPS_H_POSITIONING_ERROR: 0x1f
});

function readTiff(tiff) {
  if (tiff.length < 8) throw new JpegError('EXIF-Block zu kurz');
  const order = TEXT.decode(tiff.subarray(0, 2));
  if (order !== 'II' && order !== 'MM') throw new JpegError('EXIF: unbekannte Byte-Reihenfolge');
  const le = order === 'II';
  const view = new DataView(tiff.buffer, tiff.byteOffset, tiff.byteLength);
  const u16 = (o) => view.getUint16(o, le);
  const u32 = (o) => view.getUint32(o, le);
  const i32 = (o) => view.getInt32(o, le);
  if (u16(2) !== 42) throw new JpegError('EXIF: ungültige TIFF-Kennung');

  const check = (o, n) => {
    if (o < 0 || o + n > tiff.length) throw new JpegError('EXIF: Verweis außerhalb des Blocks');
  };

  function readValue(type, count, valueOffset) {
    const size = (TYPE_SIZE[type] || 1) * count;
    check(valueOffset, size);
    const out = [];
    for (let i = 0; i < count; i++) {
      const o = valueOffset + i * (TYPE_SIZE[type] || 1);
      switch (type) {
        case 3: out.push(u16(o)); break;
        case 4: out.push(u32(o)); break;
        case 9: out.push(i32(o)); break;
        case 5: out.push([u32(o), u32(o + 4)]); break;
        case 10: out.push([i32(o), i32(o + 4)]); break;
        default: out.push(tiff[o]);
      }
    }
    if (type === 2) return TEXT.decode(Uint8Array.from(out)).replace(/\0+$/, '');
    return out;
  }

  function readIfd(offset) {
    check(offset, 2);
    const count = u16(offset);
    check(offset + 2, count * 12 + 4);
    const entries = new Map();
    for (let i = 0; i < count; i++) {
      const e = offset + 2 + i * 12;
      const tag = u16(e);
      const type = u16(e + 2);
      const n = u32(e + 4);
      const size = (TYPE_SIZE[type] || 1) * n;
      const valueOffset = size <= 4 ? e + 8 : u32(e + 8);
      entries.set(tag, { type, count: n, value: TYPE_SIZE[type] ? readValue(type, n, valueOffset) : null });
    }
    return { entries, next: u32(offset + 2 + count * 12) };
  }

  const ifd0 = readIfd(u32(4));
  const pointer = (ifd, tag) => {
    const e = ifd.entries.get(tag);
    return e && Array.isArray(e.value) ? e.value[0] : null;
  };
  const exifOffset = pointer(ifd0, TAG.EXIF_IFD);
  const gpsOffset = pointer(ifd0, TAG.GPS_IFD);
  return {
    ifd0: ifd0.entries,
    exif: exifOffset ? readIfd(exifOffset).entries : null,
    gps: gpsOffset ? readIfd(gpsOffset).entries : null,
    hasIfd1: ifd0.next !== 0
  };
}

const rationalToNumber = ([n, d]) => (d === 0 ? NaN : n / d);

function dmsToDecimal(entry, ref) {
  if (!entry || !Array.isArray(entry.value) || entry.value.length !== 3) return null;
  const [d, m, s] = entry.value.map(rationalToNumber);
  const value = d + m / 60 + s / 3600;
  return ref === 'S' || ref === 'W' ? -value : value;
}

/**
 * Liest die für das Verzeichnis relevanten Angaben und alle vorhandenen Tags.
 * @param {Uint8Array} bytes JPEG
 */
export function readJpegMetadata(bytes) {
  const jpeg = parseJpeg(bytes);
  const exifSegments = jpeg.segments.filter((s) => s.kind === 'exif');
  let tiff = null;
  if (exifSegments.length === 1) {
    const s = exifSegments[0];
    tiff = readTiff(bytes.subarray(s.offset + 4 + 6, s.end));
  }
  return { jpeg, exifSegmentCount: exifSegments.length, ...fieldsFromTiff(tiff) };
}

/**
 * Liest einen TIFF-Block (EXIF ohne "Exif\0\0"-Vorspann), z. B. aus einem HEIC-Container.
 * @param {Uint8Array} tiffBytes
 */
export function readTiffMetadata(tiffBytes) {
  return fieldsFromTiff(readTiff(tiffBytes));
}

/** Position, Genauigkeit, Blickrichtung, Datum und Ausrichtung aus einem gelesenen TIFF-Block. */
function fieldsFromTiff(tiff) {
  const gps = tiff?.gps;
  const str = (tag) => (gps?.get(tag)?.type === 2 ? gps.get(tag).value : null);
  const num = (tag) => {
    const v = gps?.get(tag)?.value;
    return Array.isArray(v) && Array.isArray(v[0]) ? rationalToNumber(v[0]) : null;
  };
  const dateStamp = str(TAG.GPS_DATE_STAMP);
  const orientationEntry = tiff?.ifd0.get(TAG.ORIENTATION);
  return {
    tiff,
    lat: gps ? dmsToDecimal(gps.get(TAG.GPS_LAT), str(TAG.GPS_LAT_REF)) : null,
    lon: gps ? dmsToDecimal(gps.get(TAG.GPS_LON), str(TAG.GPS_LON_REF)) : null,
    accuracyM: num(TAG.GPS_H_POSITIONING_ERROR),
    bearingDeg: num(TAG.GPS_IMG_DIRECTION),
    date: dateStamp && /^\d{4}:\d{2}:\d{2}$/.test(dateStamp) ? dateStamp.replaceAll(':', '-') : null,
    orientation: Array.isArray(orientationEntry?.value) ? orientationEntry.value[0] : 1
  };
}

// --- Erlaubte Metadaten ------------------------------------------------------

/** Segmente, die ein veröffentlichtes Foto haben darf. Alles andere wird abgelehnt. */
export const ALLOWED_SEGMENT_KINDS = Object.freeze(new Set(['jfif', 'exif', 'icc', 'adobe', 'other']));
export const ALLOWED_IFD0_TAGS = Object.freeze(new Set([TAG.ORIENTATION, TAG.GPS_IFD]));
export const ALLOWED_GPS_TAGS = Object.freeze(
  new Set([
    TAG.GPS_VERSION,
    TAG.GPS_LAT_REF,
    TAG.GPS_LAT,
    TAG.GPS_LON_REF,
    TAG.GPS_LON,
    TAG.GPS_IMG_DIRECTION_REF,
    TAG.GPS_IMG_DIRECTION,
    TAG.GPS_DATE_STAMP,
    TAG.GPS_H_POSITIONING_ERROR
  ])
);

const hex = (n) => `0x${n.toString(16).padStart(4, '0')}`;

/**
 * Prüft ein Foto gegen die Metadaten-Regeln.
 * @returns {{ ok: boolean, errors: string[], meta: ReturnType<typeof readJpegMetadata> | null }}
 */
export function checkPhotoMetadata(bytes) {
  const errors = [];
  let meta;
  try {
    meta = readJpegMetadata(bytes);
  } catch (e) {
    return { ok: false, errors: [`Datei nicht lesbar: ${e.message}`], meta: null };
  }

  for (const s of meta.jpeg.segments) {
    if (!ALLOWED_SEGMENT_KINDS.has(s.kind)) errors.push(`Unerlaubter Metadatenblock: ${s.kind}`);
  }
  if (meta.jpeg.trailingBytes > 0) errors.push(`Daten nach Bildende (${meta.jpeg.trailingBytes} Bytes, z. B. angehängtes Zweitbild)`);
  if (meta.exifSegmentCount > 1) errors.push('Mehrere EXIF-Blöcke');
  if (!meta.tiff) {
    errors.push('Keine EXIF-Daten (GPS-Position fehlt)');
  } else {
    for (const tag of meta.tiff.ifd0.keys()) {
      if (!ALLOWED_IFD0_TAGS.has(tag)) errors.push(`Unerlaubtes EXIF-Feld im Hauptbereich: ${hex(tag)}`);
    }
    if (meta.tiff.exif) errors.push('Unerlaubter EXIF-Kamerabereich (Kameradaten, Uhrzeit o. Ä.)');
    if (meta.tiff.hasIfd1) errors.push('Eingebettetes EXIF-Vorschaubild');
    if (!meta.tiff.gps) {
      errors.push('GPS-Position fehlt');
    } else {
      for (const tag of meta.tiff.gps.keys()) {
        if (!ALLOWED_GPS_TAGS.has(tag)) errors.push(`Unerlaubtes GPS-Feld: ${hex(tag)} (z. B. Uhrzeit oder Höhe)`);
      }
    }
  }
  if (meta.tiff?.gps && !(Number.isFinite(meta.lat) && Number.isFinite(meta.lon) && Math.abs(meta.lat) <= 90 && Math.abs(meta.lon) <= 180)) {
    errors.push('GPS-Position ungültig');
  }
  if (meta.lat === 0 && meta.lon === 0) errors.push('GPS-Position 0/0 (Platzhalter)');

  return { ok: errors.length === 0, errors, meta };
}

// --- EXIF schreiben ----------------------------------------------------------

function toDms(value) {
  const abs = Math.abs(value);
  const d = Math.floor(abs);
  const mFloat = (abs - d) * 60;
  const m = Math.floor(mFloat);
  const s = Math.round((mFloat - m) * 60 * 10000);
  return [[d, 1], [m, 1], [s, 10000]];
}

/**
 * Baut ein vollständiges APP1-EXIF-Segment (Marker + Länge + Inhalt), Byte-Reihenfolge Motorola.
 * Enthält nur Ausrichtung und GPS (Position, Genauigkeit, Blickrichtung, Datum ohne Uhrzeit).
 * @param {{ lat:number, lon:number, accuracyM?:number, bearingDeg?:number, date?:string, orientation?:number }} info
 */
export function buildExifSegment(info) {
  const { lat, lon } = info;
  if (!Number.isFinite(lat) || !Number.isFinite(lon) || Math.abs(lat) > 90 || Math.abs(lon) > 180) {
    throw new JpegError('buildExifSegment: ungültige Position');
  }
  if (info.date !== undefined && !/^\d{4}-\d{2}-\d{2}$/.test(info.date)) {
    throw new JpegError('buildExifSegment: Datum muss JJJJ-MM-TT sein');
  }

  // Einträge: [tag, type, count, Bytes des Werts]
  const ascii = (s) => [...s].map((c) => c.charCodeAt(0)).concat(0);
  const rationals = (list) => list.flatMap(([n, d]) => [...u32be(n), ...u32be(d)]);
  const gpsEntries = [
    [TAG.GPS_VERSION, 1, 4, [2, 3, 0, 0]],
    [TAG.GPS_LAT_REF, 2, 2, ascii(lat < 0 ? 'S' : 'N')],
    [TAG.GPS_LAT, 5, 3, rationals(toDms(lat))],
    [TAG.GPS_LON_REF, 2, 2, ascii(lon < 0 ? 'W' : 'E')],
    [TAG.GPS_LON, 5, 3, rationals(toDms(lon))]
  ];
  if (Number.isFinite(info.bearingDeg)) {
    const b = ((info.bearingDeg % 360) + 360) % 360;
    gpsEntries.push([TAG.GPS_IMG_DIRECTION_REF, 2, 2, ascii('T')]);
    gpsEntries.push([TAG.GPS_IMG_DIRECTION, 5, 1, rationals([[Math.round(b * 100), 100]])]);
  }
  if (info.date) gpsEntries.push([TAG.GPS_DATE_STAMP, 2, 11, ascii(info.date.replaceAll('-', ':'))]);
  if (Number.isFinite(info.accuracyM) && info.accuracyM >= 0) {
    gpsEntries.push([TAG.GPS_H_POSITIONING_ERROR, 5, 1, rationals([[Math.round(info.accuracyM * 10), 10]])]);
  }

  const orientation = Number.isInteger(info.orientation) && info.orientation >= 1 && info.orientation <= 8 ? info.orientation : 1;
  const ifd0Entries = [
    [TAG.ORIENTATION, 3, 1, [orientation >> 8, orientation & 0xff]],
    [TAG.GPS_IFD, 4, 1, null] // Wert wird unten gesetzt
  ];

  const ifdSize = (n) => 2 + n * 12 + 4;
  const ifd0Offset = 8;
  const gpsOffset = ifd0Offset + ifdSize(ifd0Entries.length);
  let dataOffset = gpsOffset + ifdSize(gpsEntries.length);

  const out = [];
  const data = [];
  out.push(0x4d, 0x4d, 0x00, 0x2a, ...u32be(ifd0Offset));

  function writeIfd(entries) {
    out.push(...u16be(entries.length));
    for (const [tag, type, count, bytesValue] of entries) {
      out.push(...u16be(tag), ...u16be(type), ...u32be(count));
      if (bytesValue.length <= 4) {
        out.push(...bytesValue, ...new Array(4 - bytesValue.length).fill(0));
      } else {
        out.push(...u32be(dataOffset));
        data.push(...bytesValue);
        if (bytesValue.length % 2) data.push(0);
        dataOffset += bytesValue.length + (bytesValue.length % 2);
      }
    }
    out.push(0, 0, 0, 0); // kein weiteres IFD (also kein Vorschaubild)
  }

  ifd0Entries[1][3] = u32be(gpsOffset);
  writeIfd(ifd0Entries);
  writeIfd(gpsEntries.sort((a, b) => a[0] - b[0]));
  out.push(...data);

  const payload = [0x45, 0x78, 0x69, 0x66, 0, 0, ...out]; // "Exif\0\0" + TIFF
  const length = payload.length + 2;
  if (length > 0xffff) throw new JpegError('EXIF-Segment zu groß');
  return Uint8Array.from([0xff, 0xe1, ...u16be(length), ...payload]);
}

/**
 * Schreibt ein JPEG neu: entfernt alle Metadaten (EXIF, XMP, IPTC, Kommentare, Zweitbilder,
 * Daten nach Bildende) und setzt optional ein neues EXIF-Segment ein.
 * Behalten werden JFIF, ICC-Farbprofil, Adobe-Farbangabe und die Bilddaten.
 * @param {Uint8Array} bytes
 * @param {Uint8Array} [exifSegment] Ergebnis von buildExifSegment()
 */
export function rewriteJpeg(bytes, exifSegment) {
  const { segments, eoiEnd } = parseJpeg(bytes);
  const keep = new Set(['jfif', 'icc', 'adobe', 'other']);
  const parts = [Uint8Array.from([0xff, 0xd8])];
  const firstNonApp = segments.findIndex((s) => s.kind === 'other');
  const jfif = segments.find((s) => s.kind === 'jfif');
  if (jfif) parts.push(bytes.subarray(jfif.offset, jfif.end));
  if (exifSegment) parts.push(exifSegment);
  for (const s of segments.slice(0, firstNonApp < 0 ? segments.length : firstNonApp)) {
    if (s.kind !== 'jfif' && keep.has(s.kind)) parts.push(bytes.subarray(s.offset, s.end));
  }
  if (firstNonApp >= 0) {
    // Ab dem ersten Nicht-APP-Segment bis EOI; dazwischen liegende APP/COM-Segmente werden übersprungen.
    let cursor = segments[firstNonApp].offset;
    for (const s of segments.slice(firstNonApp)) {
      if (s.kind !== 'other') {
        parts.push(bytes.subarray(cursor, s.offset));
        cursor = s.end;
      }
    }
    parts.push(bytes.subarray(cursor, eoiEnd));
  }
  const total = parts.reduce((n, p) => n + p.length, 0);
  const result = new Uint8Array(total);
  let o = 0;
  for (const p of parts) {
    result.set(p, o);
    o += p.length;
  }
  return result;
}

function u16be(n) {
  return [(n >> 8) & 0xff, n & 0xff];
}
function u32be(n) {
  return [(n >>> 24) & 0xff, (n >>> 16) & 0xff, (n >>> 8) & 0xff, n & 0xff];
}

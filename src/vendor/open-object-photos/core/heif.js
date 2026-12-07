/**
 * EXIF aus HEIF-Dateien lesen (HEIC vom iPhone, AVIF). Keine Abhängigkeiten, Browser und Node.
 *
 * HEIF ist ein ISO-BMFF-Container: Die EXIF-Daten liegen als eigenes „Item“ vom Typ 'Exif'.
 * Wo es liegt, steht im 'iloc'-Kasten; 'iinf' nennt die Typen. Am Anfang des Items stehen 4 Bytes
 * mit dem Abstand zum TIFF-Kopf (meist gefolgt von "Exif\0\0").
 */
import { JpegError, readTiffMetadata } from './jpeg-exif.js';

const TEXT = new TextDecoder('latin1');

/** Prüft die Kennung am Dateianfang: ....ftyp + heic/heix/mif1/avif u. a. */
export function isHeif(bytes) {
  if (bytes.length < 12) return false;
  if (TEXT.decode(bytes.subarray(4, 8)) !== 'ftyp') return false;
  const brands = TEXT.decode(bytes.subarray(8, Math.min(bytes.length, 64)));
  return /heic|heix|hevc|hevx|heim|heis|mif1|msf1|avif|avis/.test(brands);
}

function boxes(view, start, end) {
  const out = [];
  let pos = start;
  while (pos + 8 <= end) {
    let size = view.getUint32(pos);
    const type = TEXT.decode(new Uint8Array(view.buffer, view.byteOffset + pos + 4, 4));
    let header = 8;
    if (size === 1) {
      if (pos + 16 > end) break;
      size = Number(view.getBigUint64(pos + 8));
      header = 16;
    } else if (size === 0) {
      size = end - pos;
    }
    if (size < header || pos + size > end) throw new JpegError(`HEIF: Kasten ${type} ragt über das Ende`);
    out.push({ type, start: pos, body: pos + header, end: pos + size });
    pos += size;
  }
  return out;
}

function readUint(view, pos, size) {
  if (size === 0) return 0;
  if (size === 2) return view.getUint16(pos);
  if (size === 4) return view.getUint32(pos);
  if (size === 8) return Number(view.getBigUint64(pos));
  throw new JpegError(`HEIF: Feldgröße ${size} nicht unterstützt`);
}

/** Item-IDs vom Typ 'Exif' aus 'iinf'. */
function exifItemIds(view, iinf) {
  const version = view.getUint8(iinf.body);
  let pos = iinf.body + 4;
  pos += version === 0 ? 2 : 4; // entry_count
  const ids = [];
  for (const infe of boxes(view, pos, iinf.end)) {
    if (infe.type !== 'infe') continue;
    const v = view.getUint8(infe.body);
    if (v < 2) continue;
    let p = infe.body + 4;
    const id = v === 2 ? view.getUint16(p) : view.getUint32(p);
    p += v === 2 ? 2 : 4;
    p += 2; // item_protection_index
    const type = TEXT.decode(new Uint8Array(view.buffer, view.byteOffset + p, 4));
    if (type === 'Exif') ids.push(id);
  }
  return ids;
}

/** Lage (Offset/Länge, nur construction_method 0 = Datei) der gesuchten Items aus 'iloc'. */
function itemLocations(view, iloc, wanted) {
  const version = view.getUint8(iloc.body);
  let pos = iloc.body + 4;
  const a = view.getUint8(pos);
  const b = view.getUint8(pos + 1);
  pos += 2;
  const offsetSize = a >> 4;
  const lengthSize = a & 15;
  const baseOffsetSize = b >> 4;
  const indexSize = version === 1 || version === 2 ? b & 15 : 0;
  const count = version < 2 ? view.getUint16(pos) : view.getUint32(pos);
  pos += version < 2 ? 2 : 4;
  const result = new Map();
  for (let i = 0; i < count; i++) {
    const id = version < 2 ? view.getUint16(pos) : view.getUint32(pos);
    pos += version < 2 ? 2 : 4;
    let method = 0;
    if (version === 1 || version === 2) {
      method = view.getUint16(pos) & 15;
      pos += 2;
    }
    pos += 2; // data_reference_index
    const base = readUint(view, pos, baseOffsetSize);
    pos += baseOffsetSize;
    const extents = view.getUint16(pos);
    pos += 2;
    const parts = [];
    for (let e = 0; e < extents; e++) {
      pos += indexSize;
      const off = readUint(view, pos, offsetSize);
      pos += offsetSize;
      const len = readUint(view, pos, lengthSize);
      pos += lengthSize;
      parts.push({ offset: base + off, length: len });
    }
    if (wanted.includes(id) && method === 0) result.set(id, parts);
  }
  return result;
}

/**
 * Liest Position, Genauigkeit, Blickrichtung, Datum und Ausrichtung aus einer HEIF-Datei.
 * Ohne EXIF: alle Felder null. Bei kaputtem Container: JpegError.
 * @param {Uint8Array} bytes
 */
export function readHeifMetadata(bytes) {
  if (!isHeif(bytes)) throw new JpegError('Keine HEIF-Datei');
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const meta = boxes(view, 0, bytes.length).find((x) => x.type === 'meta');
  const none = { tiff: null, lat: null, lon: null, accuracyM: null, bearingDeg: null, date: null, orientation: 1 };
  if (!meta) return none;
  const inner = boxes(view, meta.body + 4, meta.end); // 'meta' ist ein FullBox
  const iinf = inner.find((x) => x.type === 'iinf');
  const iloc = inner.find((x) => x.type === 'iloc');
  if (!iinf || !iloc) return none;
  const ids = exifItemIds(view, iinf);
  if (!ids.length) return none;
  const parts = itemLocations(view, iloc, ids).get(ids[0]);
  if (!parts?.length) return none;

  const total = parts.reduce((n, p) => n + p.length, 0);
  const item = new Uint8Array(total);
  let o = 0;
  for (const p of parts) {
    if (p.offset + p.length > bytes.length) throw new JpegError('HEIF: EXIF-Daten außerhalb der Datei');
    item.set(bytes.subarray(p.offset, p.offset + p.length), o);
    o += p.length;
  }
  if (item.length < 8) return none;
  let start = 4 + new DataView(item.buffer).getUint32(0);
  if (TEXT.decode(item.subarray(start, start + 6)) === 'Exif\0\0') start += 6;
  if (start >= item.length) return none;
  return readTiffMetadata(item.subarray(start));
}

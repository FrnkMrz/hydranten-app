/**
 * HEIC/HEIF dekodieren, wenn der Browser es selbst nicht kann (Chrome, Edge, Firefox; Safari kann es).
 * Nutzt libheif (LGPL-3.0, libheif-js) als WebAssembly. Die Datei liegt auf derselben Seite
 * (vendor/libheif/, beim Bauen aus node_modules kopiert) und wird erst beim ersten HEIC-Foto geladen.
 * Alles bleibt im Browser. Die Positionsdaten liest weiter extractSourceInfo aus den Bytes.
 */

const LIBHEIF_URL = new URL('./vendor/libheif/libheif-bundle.mjs', import.meta.url).href;

let libheifPromise = null;

/** libheif einmal laden und initialisieren (danach wiederverwendet). */
function loadLibheif() {
  libheifPromise ??= import(LIBHEIF_URL)
    .then((mod) => mod.default())
    .catch((e) => {
      libheifPromise = null; // nächster Versuch lädt neu
      throw e;
    });
  return libheifPromise;
}

/**
 * Dekodiert das Hauptbild einer HEIC-Datei zu einem ImageBitmap, aufrecht (Drehung/Spiegelung aus der Datei angewendet).
 * @param {Uint8Array} bytes
 * @param {{ load?: () => Promise<any> }} [options]  load: libheif bereitstellen (Tests laden es aus node_modules)
 * @returns {Promise<ImageBitmap>}
 */
export async function decodeHeic(bytes, { load = loadLibheif } = {}) {
  const libheif = await load();
  const decoder = new libheif.HeifDecoder();
  const images = decoder.decode(bytes);
  if (!images?.length) throw new Error('HEIC-Datei enthält kein lesbares Bild');
  try {
    // Hauptbild = das größte (Vorschaubilder sind kleiner)
    const image = images.reduce((a, b) => (b.get_width() * b.get_height() > a.get_width() * a.get_height() ? b : a));
    const width = image.get_width();
    const height = image.get_height();
    const data = new ImageData(width, height);
    await new Promise((resolve, reject) =>
      image.display(data, (out) => (out ? resolve() : reject(new Error('HEIC-Bild ließ sich nicht dekodieren'))))
    );
    return await createImageBitmap(data);
  } finally {
    for (const img of images) img.free?.();
  }
}

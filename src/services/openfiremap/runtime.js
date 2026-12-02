import 'maplibre-gl/dist/maplibre-gl.css';
import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?url';
import { buildFireStyle } from './basemap-style.js';
import { rasterizeIcons } from './basemap-icons.js';
import { OpenFireMapRangeSource } from './range-source.js';

const BASEMAP_ROOT = 'https://pipeline.openfiremap.org';
const MANIFEST_PATH = 'basemap/de.json';
const SAFE_FILE = /^(?:[a-z0-9_-]+\/)*[a-z0-9_-]+\.pmtiles$/i;
const HEADER_TIMEOUT_MS = 10000;
let sourcePromise = null;
let protocol = null;
let iconsPromise = null;
const archives = new Map();

/** Load the checked manifest and actual PMTiles header; failures are retryable on next selection. */
export function loadOpenFireMapSource() {
    if (!sourcePromise) {
        sourcePromise = loadSource().catch(error => {
            sourcePromise = null;
            throw error;
        });
    }
    return sourcePromise;
}

async function loadSource() {
    const response = await fetch(`${BASEMAP_ROOT}/${MANIFEST_PATH}`, { signal: AbortSignal.timeout(8000), cache: 'no-cache' });
    if (!response.ok) throw new Error(`OpenFireMap manifest request failed: ${response.status}`);
    const manifest = await response.json();
    if (typeof manifest?.file !== 'string' || !SAFE_FILE.test(manifest.file)) throw new Error('OpenFireMap manifest is invalid.');

    const [{ PMTiles, Protocol }, maplibre] = await Promise.all([import('pmtiles'), import('maplibre-gl')]);
    if (!protocol) {
        maplibre.setWorkerUrl(new URL(workerUrl, import.meta.url).href);
        protocol = new Protocol();
        maplibre.addProtocol('pmtiles', protocol.tile);
    }
    const url = `${BASEMAP_ROOT}/${manifest.file}`;
    let archive = archives.get(url);
    if (!archive) {
        archive = new PMTiles(new OpenFireMapRangeSource(url));
        archives.set(url, archive);
    }
    protocol.add(archive);
    let timer;
    let header;
    try {
        header = await Promise.race([
            archive.getHeader(),
            new Promise((_, reject) => { timer = setTimeout(() => reject(new Error('OpenFireMap header request timed out.')), HEADER_TIMEOUT_MS); })
        ]);
    } catch (error) {
        archives.delete(url);
        throw error;
    } finally {
        clearTimeout(timer);
    }
    if (![header.minLat, header.maxLat, header.minLon, header.maxLon].every(Number.isFinite) ||
        header.minLat >= header.maxLat || header.minLon >= header.maxLon) throw new Error('OpenFireMap PMTiles header is invalid.');
    return { url, header, maplibre };
}

export async function createOpenFireMapLayer(source, attribution, pane) {
    const { maplibreGL } = await import('@maplibre/maplibre-gl-leaflet');
    if (!iconsPromise) iconsPromise = rasterizeIcons().catch(error => { iconsPromise = null; throw error; });
    const icons = await iconsPromise;
    const glyphsBase = new URL(`${import.meta.env.BASE_URL}ortsplan-fonts/`, window.location.href).href;
    const style = buildFireStyle({
        pmtilesUrl: source.url,
        // Keep MapLibre's substitution tokens literal; URL() percent-encodes braces.
        glyphsUrl: `${glyphsBase}{fontstack}/{range}.pbf`
    });
    style.sources.protomaps.attribution = '© OpenStreetMap contributors | © OpenFireMap | © Protomaps';
    const layer = maplibreGL({ style, interactive: false, attribution, pane });
    layer.once('add', () => {
        const glMap = layer.getMaplibreMap();
        // Supply images while the tile worker is still waiting for them.
        glMap.setMissingStyleImageResolver(id => {
            const image = icons.get(id);
            if (image && !glMap.hasImage(id)) glMap.addImage(id, image.data, { pixelRatio: image.pixelRatio });
        });
    });
    return { layer };
}

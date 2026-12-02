// src/services/regional-data.js
//
// Reads hydrants, water points and defibrillators from the pre-computed OpenFireMap files
// (pipeline.openfiremap.org): openfiremap.pmtiles for DACHLiLu and one file per country from the
// manifest eu/regions.json. regional-sources.js decides which files serve a view. Returns null when
// no file can serve the view; throws on errors. In both cases overpass.js falls back to Overpass.

import {
    MIN_ZOOM,
    boundsCoverRect,
    buildRegionUrl,
    isInRoughBounds,
    oldestTimestamp,
    parseManifest,
    rectIntersectsBounds,
    resolveRegionalSources,
    viewportRect
} from './regional-sources.js';

export { resolveRegionalSources } from './regional-sources.js';

const BASE_URL = 'https://pipeline.openfiremap.org';
const MANIFEST_PATH = 'eu/regions.json';
const METADATA_TTL_MS = 10 * 60 * 1000;
const METADATA_TIMEOUT_MS = 3000;
const MANIFEST_RETRY_MS = 30 * 1000;
const PMTILES_READ_TIMEOUT_MS = 10000;
const MAX_TILE_CACHE_SIZE = 128;
const MAX_TILES_PER_VIEW = 300;
const MAX_OPEN_FILES = 16;
// Country files are rebuilt weekly. A file older than this is not used as a base for the
// Overpass delta; the view is loaded from Overpass instead.
const MAX_DATA_AGE_MS = 10 * 24 * 60 * 60 * 1000;
const HEADER_EPSILON = 1e-5;
const TILE_LAYERS = ['hydrants', 'water_points', 'defibrillators'];

let metadata = null;
let metadataFetchedAt = 0;
let metadataPromise = null;
const europe = { manifest: null, coverage: null, regionBounds: null, regionOutlines: null, loadedAt: 0, failedAt: 0, pending: null };
let decoderModulesPromise = null;
let PMTilesClass = null;
let VectorTileClass = null;
let PbfReaderClass = null;
const files = new Map();        // URL -> { pmtiles, header }
const tileCache = new Map();    // URL/z/x/y -> decoded tile
const tileRequests = new Map();

/** Synchronous check used by tests and callers: true when the view lies inside DACHLiLu. */
export function isRegionalCoverage(bounds) {
    return resolveRegionalSources(bounds, MIN_ZOOM, null).eligible;
}

function raceAbort(promise, signal) {
    if (!signal) return promise;
    if (signal.aborted) return Promise.reject(abortError());
    return new Promise((resolve, reject) => {
        const onAbort = () => reject(abortError());
        signal.addEventListener('abort', onAbort, { once: true });
        promise.then(resolve, reject).finally(() => signal.removeEventListener('abort', onAbort));
    });
}

function abortError() {
    const error = new Error('Regional data request aborted');
    error.name = 'AbortError';
    return error;
}

function shareRequest(map, key, request) {
    let shared;
    shared = request.finally(() => {
        if (map.get(key) === shared) map.delete(key);
    });
    map.set(key, shared);
    return shared;
}

async function fetchJson(path) {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), METADATA_TIMEOUT_MS);
    try {
        const response = await fetch(`${BASE_URL}/${path}`, { cache: 'no-cache', signal: controller.signal });
        if (!response.ok) throw new Error(`${path}: HTTP ${response.status}`);
        return await response.json();
    } catch (error) {
        if (controller.signal.aborted) throw new Error(`${path}: request timed out.`, { cause: error });
        throw error;
    } finally {
        clearTimeout(timeout);
    }
}

// ------------------------------------------------------------------------------------------
// DACHLiLu metadata (metadata.json)
// ------------------------------------------------------------------------------------------

function fetchMetadata(signal) {
    if (signal?.aborted) throw abortError();
    if (metadata && Date.now() - metadataFetchedAt < METADATA_TTL_MS) return metadata;
    if (!metadataPromise) {
        const request = (async () => {
            const data = await fetchJson('metadata.json');
            const generatedAt = typeof data?.generated_at === 'string' ? data.generated_at : null;
            const osmDataUntil = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/.test(data?.osm_data_until ?? '') ? data.osm_data_until : null;
            if (!generatedAt) throw new Error('Regional-Metadaten enthalten keine Build-Version.');
            metadata = { generatedAt, osmDataUntil };
            metadataFetchedAt = Date.now();
            return metadata;
        })();
        let shared;
        shared = request.finally(() => {
            if (metadataPromise === shared) metadataPromise = null;
        });
        metadataPromise = shared;
    }
    return raceAbort(metadataPromise, signal);
}

// ------------------------------------------------------------------------------------------
// Country manifest (eu/regions.json) and coverage
// ------------------------------------------------------------------------------------------

function europeData() {
    return { manifest: europe.manifest, coverage: europe.coverage, regionBounds: europe.regionBounds, regionOutlines: europe.regionOutlines };
}

/**
 * Loads the manifest and the coverage polygons (a separate chunk). Never throws: on errors the last
 * good state stays (or "not ready"), and the next attempt waits MANIFEST_RETRY_MS.
 */
function loadEuropeData(signal) {
    const ready = () => Boolean(europe.manifest && europe.coverage);
    if (ready() && Date.now() - europe.loadedAt < METADATA_TTL_MS) return europeData();
    if (europe.failedAt && Date.now() - europe.failedAt < MANIFEST_RETRY_MS) return europeData();
    if (!europe.pending) {
        europe.pending = (async () => {
            try {
                const [raw, coverageModule] = await Promise.all([
                    fetchJson(MANIFEST_PATH),
                    europe.coverage ? null : import('../data/europe-coverage.js')
                ]);
                const manifest = parseManifest(raw);
                if (!manifest) throw new Error('Länder-Manifest hat ein unbekanntes Format.');
                if (manifest.rejected.length > 0) console.warn('Ungültige Einträge im Länder-Manifest verworfen:', manifest.rejected.join(', '));
                if (coverageModule) {
                    europe.coverage = coverageModule.EUROPE_COVERAGE;
                    europe.regionBounds = coverageModule.EUROPE_REGION_BOUNDS;
                    europe.regionOutlines = coverageModule.EUROPE_REGION_OUTLINES ?? null;
                }
                europe.manifest = manifest;
                europe.loadedAt = Date.now();
                europe.failedAt = 0;
            } catch (error) {
                europe.failedAt = Date.now();
                console.warn('Länder-Manifest nicht verfügbar; außerhalb von DACHLiLu gilt Overpass:', error?.message || error);
            } finally {
                europe.pending = null;
            }
            return europeData();
        })();
    }
    return raceAbort(europe.pending, signal);
}

// ------------------------------------------------------------------------------------------
// PMTiles files and tiles
// ------------------------------------------------------------------------------------------

async function loadDecoderModules() {
    if (!decoderModulesPromise) {
        decoderModulesPromise = Promise.all([
            import('pmtiles'), import('@mapbox/vector-tile'), import('pbf')
        ]).then(([pmtilesModule, vectorTileModule, pbfModule]) => {
            PMTilesClass = pmtilesModule.PMTiles;
            VectorTileClass = vectorTileModule.VectorTile;
            PbfReaderClass = pbfModule.PbfReader;
        }).catch(error => {
            decoderModulesPromise = null;
            throw error;
        });
    }
    return decoderModulesPromise;
}

function withTimeout(operation, timeoutMs, message, onTimeout) {
    let timeout;
    const timedOut = new Promise((_, reject) => {
        timeout = setTimeout(() => {
            onTimeout?.();
            reject(new Error(message));
        }, timeoutMs);
    });
    return Promise.race([Promise.resolve().then(operation), timedOut]).finally(() => clearTimeout(timeout));
}

// Files are versioned (DACHLiLu by ?v=, countries by the time stamp in the name), so a URL never changes content.
async function openFile(url) {
    let file = files.get(url);
    if (!file) {
        if (files.size >= MAX_OPEN_FILES) files.delete(files.keys().next().value);
        file = { pmtiles: new PMTilesClass(url), header: null, headerRequest: null };
        files.set(url, file);
    }
    if (file.header) return file;
    if (!file.headerRequest) {
        file.headerRequest = withTimeout(() => file.pmtiles.getHeader(), PMTILES_READ_TIMEOUT_MS, 'Regional PMTiles header request timed out.')
            .then(header => {
                file.header = header;
                return file;
            })
            .catch(error => {
                if (files.get(url) === file) files.delete(url);
                throw error;
            })
            .finally(() => { file.headerRequest = null; });
    }
    return file.headerRequest;
}

function headerBounds(header) {
    return [header.minLon - HEADER_EPSILON, header.minLat - HEADER_EPSILON, header.maxLon + HEADER_EPSILON, header.maxLat + HEADER_EPSILON];
}

function lonToTile(lon, z) { return Math.floor((lon + 180) / 360 * 2 ** z); }
function latToTile(lat, z) {
    const rad = Math.max(-85.0511, Math.min(85.0511, lat)) * Math.PI / 180;
    return Math.floor((1 - Math.log(Math.tan(rad) + 1 / Math.cos(rad)) / Math.PI) / 2 * 2 ** z);
}

async function getTile(source, z, x, y, signal) {
    const key = `${source.url}/${z}/${x}/${y}`;
    if (tileCache.has(key)) return tileCache.get(key);
    if (signal?.aborted) throw abortError();
    if (!tileRequests.has(key)) {
        const controller = new AbortController();
        const request = withTimeout(
            () => source.pmtiles.getZxy(z, x, y, controller.signal),
            PMTILES_READ_TIMEOUT_MS,
            `Regional PMTiles tile request timed out (${source.id} ${z}/${x}/${y}).`,
            () => controller.abort()
        ).then(response => {
            if (!response?.data) return null;
            const decoded = new VectorTileClass(new PbfReaderClass(new Uint8Array(response.data)));
            tileCache.set(key, decoded);
            if (tileCache.size > MAX_TILE_CACHE_SIZE) tileCache.delete(tileCache.keys().next().value);
            return decoded;
        });
        shareRequest(tileRequests, key, request);
    }
    return raceAbort(tileRequests.get(key), signal);
}

function featureToNode(feature, x, y, z, box) {
    const geojson = feature.toGeoJSON(x, y, z);
    if (geojson.geometry?.type !== 'Point') return null;
    const [lon, lat] = geojson.geometry.coordinates;
    if (lat < box.south || lat > box.north || lon < box.west || lon > box.east) return null;
    const props = geojson.properties || {};
    if (props['@type'] !== 'node' || props['@id'] == null) return null;
    const tags = { ...props };
    delete tags['@type'];
    delete tags['@id'];
    const id = Number(props['@id']);
    if (!Number.isSafeInteger(id)) return null;
    return { id, type: 'node', lat, lon, tags };
}

// ------------------------------------------------------------------------------------------
// Sources of a view
// ------------------------------------------------------------------------------------------

async function openSources(resolution, signal) {
    const opened = await Promise.all(resolution.sources.map(async src => {
        if (src.kind === 'dachlilu') {
            const meta = await fetchMetadata(signal);
            const url = `${BASE_URL}/${src.file}?v=${encodeURIComponent(meta.generatedAt)}`;
            const file = await raceAbort(openFile(url), signal);
            return { id: src.id, url, ...file, generatedAt: meta.generatedAt, osmDataUntil: meta.osmDataUntil };
        }
        const entry = europe.manifest.regions[src.id];
        const url = buildRegionUrl(BASE_URL, entry.file, src.id);
        const file = await raceAbort(openFile(url), signal);
        return { id: src.id, url, ...file, generatedAt: entry.generatedAt, osmDataUntil: entry.osmDataUntil };
    }));
    if (signal?.aborted) throw abortError();
    return opened;
}

async function fetchRegionalNodes(bounds, { signal, zoom = 14 } = {}) {
    const box = viewportRect(bounds);
    if (!box || !(zoom >= MIN_ZOOM)) return null;

    let resolution = resolveRegionalSources(box, zoom, europeData());
    if (!resolution.eligible) {
        if (resolution.reason !== 'not_ready' || !isInRoughBounds(box)) return null;
        resolution = resolveRegionalSources(box, zoom, await loadEuropeData(signal));
    } else if (resolution.sources.some(src => src.kind === 'region')) {
        // Refresh a stale manifest before using it; a fresh one returns at once.
        resolution = resolveRegionalSources(box, zoom, await loadEuropeData(signal));
    }
    if (!resolution.eligible) return null;

    await loadDecoderModules();
    const sources = (await openSources(resolution, signal))
        .filter(src => rectIntersectsBounds(box, headerBounds(src.header)));
    if (sources.length === 0 || !boundsCoverRect(sources.map(src => headerBounds(src.header)), box)) {
        throw new Error(`Die PMTiles-Dateien (${resolution.sources.map(src => src.id).join(', ')}) decken den Kartenausschnitt nicht ab.`);
    }

    // A single unknown or too old data timestamp would leave the live delta without a safe base.
    const osmDataUntil = oldestTimestamp(sources.map(src => src.osmDataUntil));
    if (sources.length > 1 || sources[0].id !== 'dachlilu') {
        if (!osmDataUntil) throw new Error('Datenstand einer Länder-Datei ist unbekannt.');
        if (Date.now() - Date.parse(osmDataUntil) > MAX_DATA_AGE_MS) throw new Error(`Länder-Datenstand zu alt (${osmDataUntil}).`);
    }

    const minZoom = Math.max(...sources.map(src => (Number.isFinite(src.header.minZoom) ? src.header.minZoom : MIN_ZOOM)));
    const maxZoom = Math.min(...sources.map(src => (Number.isFinite(src.header.maxZoom) ? src.header.maxZoom : 14)));
    if (minZoom > maxZoom) throw new Error('Die PMTiles-Dateien haben keinen gemeinsamen Zoombereich.');
    const z = Math.min(Math.max(zoom, minZoom), maxZoom);
    const minX = lonToTile(box.west, z);
    const maxX = lonToTile(box.east, z);
    const minY = latToTile(box.north, z);
    const maxY = latToTile(box.south, z);
    const count = (maxX - minX + 1) * (maxY - minY + 1);
    if (count > MAX_TILES_PER_VIEW) throw new Error(`Zu viele PMTiles-Kacheln für den Kartenausschnitt (${count}).`);

    const jobs = [];
    for (let x = minX; x <= maxX; x++) {
        for (let y = minY; y <= maxY; y++) {
            for (const source of sources) {
                if (rectIntersectsBounds(tileRect(x, y, z), headerBounds(source.header))) jobs.push({ source, x, y });
            }
        }
    }
    // Objects near a border can be in two country files; they are merged by type and id.
    const nodes = new Map();
    let next = 0;
    const workers = Array.from({ length: Math.min(8, jobs.length) }, async () => {
        while (next < jobs.length) {
            if (signal?.aborted) throw abortError();
            const { source, x, y } = jobs[next++];
            const tile = await getTile(source, z, x, y, signal);
            if (!tile?.layers) continue;
            for (const layerName of TILE_LAYERS) {
                const layer = tile.layers[layerName];
                if (!layer) continue;
                for (let i = 0; i < layer.length; i++) {
                    const node = featureToNode(layer.feature(i), x, y, z, box);
                    if (node) nodes.set(`${node.type}:${node.id}`, node);
                }
            }
        }
    });
    await Promise.all(workers);
    const result = Array.from(nodes.values());
    result.dataSource = {
        type: 'regional',
        regions: sources.map(src => src.id),
        generatedAt: oldestTimestamp(sources.map(src => src.generatedAt)),
        osmDataUntil
    };
    return result;
}

function tileRect(x, y, z) {
    const n = 2 ** z;
    const lon = tx => tx / n * 360 - 180;
    const lat = ty => Math.atan(Math.sinh(Math.PI * (1 - 2 * ty / n))) * 180 / Math.PI;
    return { west: lon(x), east: lon(x + 1), north: lat(y), south: lat(y + 1) };
}

/** Test helper: forget all cached state. */
export function resetRegionalDataForTests() {
    metadata = null;
    metadataFetchedAt = 0;
    metadataPromise = null;
    Object.assign(europe, { manifest: null, coverage: null, regionBounds: null, regionOutlines: null, loadedAt: 0, failedAt: 0, pending: null });
    files.clear();
    tileCache.clear();
    tileRequests.clear();
}

export const regionalData = { fetchRegionalNodes };

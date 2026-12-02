// src/services/regional-sources.js
//
// Pure functions that decide which pre-computed OpenFireMap files can serve a map view.
// Ported from OpenFireMap.org (src/js/europe.js, europe-manifest.js, geometry.js).
//
// Sources:
// - DACHLiLu (Germany, Austria, Switzerland, Liechtenstein, Luxembourg): one file, openfiremap.pmtiles.
// - Every other published country: one versioned file per country, listed in the manifest
//   eu/regions.json (Europe plus Japan, Taiwan and Malaysia/Singapore/Brunei).
// A view is served from these files only if it lies completely inside the coverage and every
// country it touches is published. Otherwise the caller uses Overpass.

import { DACHLILU_COVERAGE } from '../data/dachlilu-coverage.js';

export const MIN_ZOOM = 12;
export const DACHLILU_FILE = 'openfiremap.pmtiles';
// Outer rectangle of DACHLiLu [west, south, east, north], same as OpenFireMap's Config.pipeline.bounds.
export const DACHLILU_BOUNDS = [5.7, 45.8, 17.2, 55.1];
// Rough rectangles [west, south, east, north] around all country files: Europe, Japan, Taiwan,
// Malaysia/Singapore/Brunei. Outside these the app does not load the manifest at all.
export const ROUGH_BOUNDS = [
    [-32, 29, 36, 82],
    [122, 20, 155, 46],
    [118, 20.5, 123.5, 27],
    [99, 0.5, 120, 8]
];

// ------------------------------------------------------------------------------------------
// Manifest (eu/regions.json)
// ------------------------------------------------------------------------------------------

const MANIFEST_VERSION = 1;
const REGION_ID_RE = /^[a-z0-9-]+$/;
const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}/;
const OSM_TIMESTAMP_RE = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/;

// Exact file name of one country. A prefix test is not enough: eu/ireland-… would also match
// ireland-and-northern-ireland.
function regionFileRe(id) {
    return new RegExp(`^eu/${id}-\\d{8}T\\d{6}Z\\.pmtiles$`);
}

const isNum = value => typeof value === 'number' && Number.isFinite(value);

export function isValidBounds(b) {
    return Array.isArray(b) && b.length === 4 && b.every(isNum) &&
        b[0] >= -180 && b[2] <= 180 && b[1] >= -90 && b[3] <= 90 && b[0] < b[2] && b[1] < b[3];
}

function parseRegionEntry(key, entry) {
    if (!entry || typeof entry !== 'object') return null;
    if (!REGION_ID_RE.test(key) || entry.id !== key) return null;
    if (typeof entry.file !== 'string' || !regionFileRe(key).test(entry.file)) return null;
    if (!Number.isInteger(entry.size_bytes) || entry.size_bytes <= 0) return null;
    if (typeof entry.generated_at !== 'string' || !ISO_DATE_RE.test(entry.generated_at)) return null;
    if (!isValidBounds(entry.bounds)) return null;
    const osm = entry.osm_data_until;
    if (osm != null && !(typeof osm === 'string' && OSM_TIMESTAMP_RE.test(osm))) return null;
    return {
        id: key,
        file: entry.file,
        generatedAt: entry.generated_at,
        osmDataUntil: osm ?? null,
        bounds: entry.bounds.slice()
    };
}

/**
 * Validates the manifest strictly, because the file name becomes part of a URL.
 * Unknown version or shape: null. Invalid entries are dropped; the rest stays usable.
 */
export function parseManifest(raw) {
    if (!raw || typeof raw !== 'object' || Array.isArray(raw)) return null;
    if (raw.version !== MANIFEST_VERSION) return null;
    if (!raw.regions || typeof raw.regions !== 'object' || Array.isArray(raw.regions)) return null;
    const regions = {};
    const rejected = [];
    for (const [key, entry] of Object.entries(raw.regions)) {
        const parsed = parseRegionEntry(key, entry);
        if (parsed) regions[key] = parsed;
        else rejected.push(key);
    }
    return { regions, rejected };
}

/** URL of a country file. Throws for a name outside the schema (no path escape, no foreign host). */
export function buildRegionUrl(baseUrl, file, id) {
    if (typeof file !== 'string' || !REGION_ID_RE.test(id ?? '') || !regionFileRe(id).test(file)) {
        throw new Error(`Ungültiger Länder-Dateiname: ${String(file).slice(0, 80)}`);
    }
    return `${String(baseUrl).replace(/\/+$/, '')}/${file}`;
}

// ------------------------------------------------------------------------------------------
// Geometry
// ------------------------------------------------------------------------------------------

/** View as {south, west, north, east}; accepts Leaflet bounds and plain objects. */
export function viewportRect(bounds) {
    if (!bounds) return null;
    const south = typeof bounds.getSouth === 'function' ? bounds.getSouth() : bounds.south;
    const north = typeof bounds.getNorth === 'function' ? bounds.getNorth() : bounds.north;
    const west = typeof bounds.getWest === 'function' ? bounds.getWest() : bounds.west;
    const east = typeof bounds.getEast === 'function' ? bounds.getEast() : bounds.east;
    if (![south, north, west, east].every(isNum) || south > north || west > east) return null;
    return { south, west, north, east };
}

/** Do the view and a rectangle [west, south, east, north] overlap? Touching counts. */
export function rectIntersectsBounds(rect, b) {
    return rect.west <= b[2] && rect.east >= b[0] && rect.south <= b[3] && rect.north >= b[1];
}

function pointInPolygon(lat, lon, polygon) {
    let inside = false;
    for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
        const [yi, xi] = polygon[i];
        const [yj, xj] = polygon[j];
        if (((yi > lat) !== (yj > lat)) && lon < ((xj - xi) * (lat - yi)) / (yj - yi) + xi) {
            inside = !inside;
        }
    }
    return inside;
}

function segmentsIntersect(ax, ay, bx, by, cx, cy, dx, dy) {
    const cross = (x1, y1, x2, y2, x3, y3) => (x2 - x1) * (y3 - y1) - (y2 - y1) * (x3 - x1);
    const onSegment = (px, py, x1, y1, x2, y2) =>
        px >= Math.min(x1, x2) && px <= Math.max(x1, x2) && py >= Math.min(y1, y2) && py <= Math.max(y1, y2);
    const c1 = cross(ax, ay, bx, by, cx, cy);
    const c2 = cross(ax, ay, bx, by, dx, dy);
    const c3 = cross(cx, cy, dx, dy, ax, ay);
    const c4 = cross(cx, cy, dx, dy, bx, by);
    if (((c1 > 0 && c2 < 0) || (c1 < 0 && c2 > 0)) && ((c3 > 0 && c4 < 0) || (c3 < 0 && c4 > 0))) return true;
    return (c1 === 0 && onSegment(cx, cy, ax, ay, bx, by)) ||
        (c2 === 0 && onSegment(dx, dy, ax, ay, bx, by)) ||
        (c3 === 0 && onSegment(ax, ay, cx, cy, dx, dy)) ||
        (c4 === 0 && onSegment(bx, by, cx, cy, dx, dy));
}

function rectEdgesCrossPolygon(box, polygon) {
    const rectEdges = [
        [box.west, box.south, box.east, box.south], [box.west, box.north, box.east, box.north],
        [box.west, box.south, box.west, box.north], [box.east, box.south, box.east, box.north]
    ];
    for (let i = 0; i < polygon.length; i++) {
        const [lat1, lon1] = polygon[i];
        const [lat2, lon2] = polygon[(i + 1) % polygon.length];
        if (lat1 === lat2 && lon1 === lon2) continue;
        if (Math.max(lat1, lat2) < box.south || Math.min(lat1, lat2) > box.north ||
            Math.max(lon1, lon2) < box.west || Math.min(lon1, lon2) > box.east) continue;
        if (rectEdges.some(([x1, y1, x2, y2]) => segmentsIntersect(lon1, lat1, lon2, lat2, x1, y1, x2, y2))) return true;
    }
    return false;
}

function corners(box) {
    return [[box.south, box.west], [box.north, box.west], [box.north, box.east], [box.south, box.east]];
}

/** Is the whole rectangle inside the ring [[lat, lon], ...]? */
export function rectangleInPolygon(box, polygon) {
    if (!Array.isArray(polygon) || polygon.length < 3) return false;
    if (!corners(box).every(([lat, lon]) => pointInPolygon(lat, lon, polygon))) return false;
    return !rectEdgesCrossPolygon(box, polygon);
}

/** Do the rectangle and the ring share any point? */
export function rectangleIntersectsPolygon(box, polygon) {
    if (!Array.isArray(polygon) || polygon.length < 3) return false;
    if (polygon.some(([lat, lon]) => lat >= box.south && lat <= box.north && lon >= box.west && lon <= box.east)) return true;
    if (corners(box).some(([lat, lon]) => pointInPolygon(lat, lon, polygon))) return true;
    return rectEdgesCrossPolygon(box, polygon);
}

export function isInDachliluCoverage(rect) {
    return DACHLILU_COVERAGE.some(polygon => rectangleInPolygon(rect, polygon));
}

export function isInRoughBounds(rect) {
    return ROUGH_BOUNDS.some(b => rectIntersectsBounds(rect, b));
}

/**
 * IDs of all countries (published or not) the view touches: the country's rectangle AND its rough
 * outline (simplified, buffered by about 5 km) must overlap the view. Without an outline the
 * rectangle decides.
 */
export function requiredRegionIds(rect, regionBounds, regionOutlines = null) {
    return Object.keys(regionBounds || {})
        .filter(id => isValidBounds(regionBounds[id]) && rectIntersectsBounds(rect, regionBounds[id]))
        .filter(id => {
            const outline = regionOutlines?.[id];
            return !Array.isArray(outline) || outline.length === 0 ||
                outline.some(ring => rectangleIntersectsPolygon(rect, ring));
        })
        .sort();
}

// ------------------------------------------------------------------------------------------
// Resolution
// ------------------------------------------------------------------------------------------

/**
 * Decides which files serve a view.
 * @param {*} bounds Leaflet bounds or {south, west, north, east}
 * @param {number} zoom
 * @param {{manifest, coverage, regionBounds, regionOutlines}|null} europeData country data, null while not loaded
 * @returns {{eligible:boolean, reason:string, sources:Array<{id:string, kind:'dachlilu'|'region', file:string}>, missing:string[]}}
 *   reason: invalid_bounds | zoom | not_ready | outside_coverage | region_missing | ok
 */
export function resolveRegionalSources(bounds, zoom, europeData) {
    const no = (reason, missing = []) => ({ eligible: false, reason, sources: [], missing });
    const rect = viewportRect(bounds);
    if (!rect) return no('invalid_bounds');
    if (!isNum(zoom) || zoom < MIN_ZOOM) return no('zoom');

    // Fast path, unchanged from before: a view inside DACHLiLu needs only the DACHLiLu file.
    if (isInDachliluCoverage(rect)) {
        return { eligible: true, reason: 'ok', sources: [{ id: 'dachlilu', kind: 'dachlilu', file: DACHLILU_FILE }], missing: [] };
    }

    const { manifest, coverage, regionBounds, regionOutlines } = europeData || {};
    if (!manifest || !Array.isArray(coverage) || coverage.length === 0 || !regionBounds) return no('not_ready');

    // The coverage of the country files also contains DACHLiLu, so a view across the German border is one piece.
    if (!coverage.some(ring => rectangleInPolygon(rect, ring))) return no('outside_coverage');

    // Every country the view touches must be published, otherwise the view would have a gap.
    const needed = requiredRegionIds(rect, regionBounds, regionOutlines);
    const missing = needed.filter(id => !manifest.regions[id]);
    if (missing.length > 0) return no('region_missing', missing);

    const sources = [];
    if (rectIntersectsBounds(rect, DACHLILU_BOUNDS)) sources.push({ id: 'dachlilu', kind: 'dachlilu', file: DACHLILU_FILE });
    for (const id of needed) sources.push({ id, kind: 'region', file: manifest.regions[id].file });
    if (sources.length === 0) return no('outside_coverage');
    return { eligible: true, reason: 'ok', sources, missing: [] };
}

/** Oldest timestamp of a list; null as soon as one is missing or invalid. */
export function oldestTimestamp(values) {
    const times = values.map(v => (typeof v === 'string' ? Date.parse(v) : NaN));
    if (times.length === 0 || times.some(t => !Number.isFinite(t))) return null;
    return values[times.indexOf(Math.min(...times))];
}

/** Do the rectangles [west, south, east, north] together cover the whole view? */
export function boundsCoverRect(boxes, rect) {
    const cuts = (lo, hi, values) => [lo, hi, ...values.filter(v => v > lo && v < hi)].sort((a, b) => a - b);
    const xs = cuts(rect.west, rect.east, boxes.flatMap(b => [b[0], b[2]]));
    const ys = cuts(rect.south, rect.north, boxes.flatMap(b => [b[1], b[3]]));
    for (let i = 0; i < xs.length - 1; i++) {
        for (let j = 0; j < ys.length - 1; j++) {
            const cx = (xs[i] + xs[i + 1]) / 2;
            const cy = (ys[j] + ys[j + 1]) / 2;
            if (!boxes.some(b => cx >= b[0] && cx <= b[2] && cy >= b[1] && cy <= b[3])) return false;
        }
    }
    return true;
}

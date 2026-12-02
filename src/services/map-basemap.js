import L from 'leaflet';
import { isRegionalCoverage } from './regional-data.js';

export const MAP_STYLES = new Set(['ofm', 'osm', 'satellite', 'topo']);
export const MAP_STYLE_CHANGE_EVENT = 'map-style-change';
const OSM_URL = 'https://tile.openstreetmap.org/{z}/{x}/{y}.png';
const OSM_ATTRIBUTION = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>';
const OFM_ATTRIBUTION = `${OSM_ATTRIBUTION} · <a href="https://openfiremap.org/">OpenFireMap</a> · <a href="https://protomaps.com/">Protomaps</a>`;
const OFM_PANE = 'openFireMapBasemap';
const EXCLUDED_AREAS = [
    // Conservative boxes ensure Luxembourg and Liechtenstein stay on the standard map.
    { south: 49.43, west: 5.72, north: 50.21, east: 6.54 },
    { south: 47.04, west: 9.46, north: 47.28, east: 9.65 }
];

let manifestPromise = null;

const boundsToObject = bounds => ({ south: bounds.getSouth(), west: bounds.getWest(), north: bounds.getNorth(), east: bounds.getEast() });
const intersects = (a, b) => a.south <= b.north && a.north >= b.south && a.west <= b.east && a.east >= b.west;

export function getMapStylePreference(storage = globalThis.localStorage) {
    let value;
    try { value = storage?.getItem('map_style'); } catch { value = null; }
    return MAP_STYLES.has(value) ? value : 'ofm';
}

export function isWithinDachBasemapCoverage(bounds) {
    const box = typeof bounds?.getSouth === 'function' ? boundsToObject(bounds) : bounds;
    if (!box || !Object.values(box).every(Number.isFinite) || !isRegionalCoverage(box)) return false;
    return !EXCLUDED_AREAS.some(area => intersects(box, area));
}

export function isInsidePmtilesBounds(bounds, header) {
    if (!bounds || !header) return false;
    const box = typeof bounds?.getSouth === 'function' ? boundsToObject(bounds) : bounds;
    return Number.isFinite(box.south) && Number.isFinite(box.north) && Number.isFinite(box.west) && Number.isFinite(box.east) &&
        Number.isFinite(header.minLat) && Number.isFinite(header.maxLat) && Number.isFinite(header.minLon) && Number.isFinite(header.maxLon) &&
        box.south >= header.minLat && box.north <= header.maxLat && box.west >= header.minLon && box.east <= header.maxLon;
}

async function loadOfmSource() {
    return (await import('./openfiremap/runtime.js')).loadOpenFireMapSource();
}

function manifest() {
    if (!manifestPromise) {
        manifestPromise = loadOfmSource().catch(error => {
            manifestPromise = null;
            throw error;
        });
    }
    return manifestPromise;
}

function rasterLayer(style) {
    if (style === 'satellite') {
        return L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
            attribution: 'Tiles &copy; Esri', maxZoom: 19, maxNativeZoom: 19
        });
    }
    if (style === 'topo') {
        return L.tileLayer('https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png', {
            attribution: 'Map data: &copy; OpenStreetMap contributors, SRTM | Map style: &copy; OpenTopoMap (CC-BY-SA)', maxZoom: 17, maxNativeZoom: 16
        });
    }
    return L.tileLayer(OSM_URL, { attribution: OSM_ATTRIBUTION, maxZoom: 19, maxNativeZoom: 19 });
}

/** Adds a selected raster style and, when available and fully in bounds, the non-interactive OFM vector layer. */
export function addConfiguredBasemap(map, { onAttribution = null } = {}) {
    let selected = getMapStylePreference();
    let underlay = rasterLayer(selected === 'ofm' ? 'osm' : selected).addTo(map);
    let ofmLayer = null;
    let disposed = false;
    let generation = 0;
    let header = null;
    const credit = () => {
        const ofmVisible = selected === 'ofm' && !!ofmLayer && isWithinDachBasemapCoverage(map.getBounds()) && isInsidePmtilesBounds(map.getBounds(), header);
        if (typeof onAttribution === 'function') onAttribution(ofmVisible ? 'ofm' : selected === 'ofm' ? 'osm' : selected);
    };
    const removeOfm = () => {
        if (ofmLayer && map.hasLayer(ofmLayer)) map.removeLayer(ofmLayer);
        ofmLayer = null;
    };
    const sync = async () => {
        const requestId = ++generation;
        if (disposed || selected !== 'ofm' || !isWithinDachBasemapCoverage(map.getBounds())) {
            removeOfm();
            credit();
            return;
        }
        try {
            const source = await manifest();
            if (disposed || requestId !== generation) return;
            header = source.header;
            if (!isInsidePmtilesBounds(map.getBounds(), header)) {
                removeOfm();
                credit();
                return;
            }
            if (ofmLayer) { credit(); return; }
            const { layer } = await (await import('./openfiremap/runtime.js')).createOpenFireMapLayer(source, OFM_ATTRIBUTION, OFM_PANE);
            if (disposed || requestId !== generation) return;
            if (!map.getPane(OFM_PANE)) {
                // Place vectors above Leaflet's raster tiles (200) and below its overlays (400).
                const pane = map.createPane(OFM_PANE);
                pane.style.zIndex = '250';
                pane.style.pointerEvents = 'none';
            }
            ofmLayer = layer;
            layer.addTo(map);
            const glMap = layer.getMaplibreMap();
            const onError = event => {
                if (event?.error && !disposed) {
                    removeOfm();
                    credit();
                }
            };
            glMap.on('error', onError);
            glMap.getCanvas()?.addEventListener('webglcontextlost', () => {
                removeOfm();
                credit();
            }, { once: true });
            credit();
        } catch (_error) {
            if (requestId === generation) {
                removeOfm();
                credit();
            }
        }
    };
    const onStyleChange = event => {
        const style = event?.detail?.style;
        if (!MAP_STYLES.has(style) || style === selected) return;

        // Invalidate any in-flight OpenFireMap load before replacing its layers.
        generation++;
        selected = style;
        removeOfm();
        if (underlay && map.hasLayer(underlay)) map.removeLayer(underlay);
        underlay = rasterLayer(style === 'ofm' ? 'osm' : style).addTo(map);
        void sync();
    };
    map.on('moveend', sync);
    map.on('resize', sync);
    globalThis.window?.addEventListener(MAP_STYLE_CHANGE_EVENT, onStyleChange);
    credit();
    if (selected === 'ofm') void sync();
    return () => {
        disposed = true;
        generation++;
        map.off('moveend', sync);
        map.off('resize', sync);
        globalThis.window?.removeEventListener(MAP_STYLE_CHANGE_EVENT, onStyleChange);
        removeOfm();
        if (map.hasLayer(underlay)) map.removeLayer(underlay);
    };
}

// tests/regional-data.test.js
// Loader tests with fake PMTiles files: each fake file returns its nodes as JSON in every tile.
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { EUROPE_REGION_BOUNDS } from '../src/data/europe-coverage.js';

const files = {};

vi.mock('pmtiles', () => ({
    PMTiles: class {
        constructor(url) {
            this.file = files[new URL(url).pathname.slice(1)];
        }
        async getHeader() {
            if (!this.file || this.file.headerError) throw new Error('header failed');
            return this.file.header;
        }
        async getZxy() {
            return { data: new TextEncoder().encode(JSON.stringify(this.file.nodes)).buffer };
        }
    }
}));
vi.mock('pbf', () => ({ PbfReader: class { constructor(buf) { this.buf = buf; } } }));
vi.mock('@mapbox/vector-tile', () => ({
    VectorTile: class {
        constructor(pbf) {
            const nodes = JSON.parse(new TextDecoder().decode(pbf.buf));
            const features = nodes.map(node => ({
                toGeoJSON: () => ({
                    geometry: { type: 'Point', coordinates: [node.lon, node.lat] },
                    properties: { '@type': 'node', '@id': node.id, emergency: 'fire_hydrant' }
                })
            }));
            this.layers = { hydrants: { length: features.length, feature: i => features[i] } };
        }
    }
}));

const { regionalData, resetRegionalDataForTests } = await import('../src/services/regional-data.js');

const daysAgo = days => new Date(Date.now() - days * 86400000).toISOString().replace(/\.\d+Z$/, 'Z');
const STAMP = '20261201T000000Z';
const header = (minLon, minLat, maxLon, maxLat) => ({ minLon, minLat, maxLon, maxLat, minZoom: 0, maxZoom: 14 });

let manifestResponse;
let metadataResponse;

function manifestEntry(id, osmDataUntil = daysAgo(2)) {
    return {
        id, file: `eu/${id}-${STAMP}.pmtiles`, size_bytes: 1000,
        generated_at: daysAgo(1), osm_data_until: osmDataUntil, bounds: EUROPE_REGION_BOUNDS[id]
    };
}

function addCountry(id, nodes, extra = {}) {
    const b = EUROPE_REGION_BOUNDS[id];
    files[`eu/${id}-${STAMP}.pmtiles`] = { header: header(...b), nodes, ...extra };
}

const bounds = (south, west, north, east) => ({ getSouth: () => south, getWest: () => west, getNorth: () => north, getEast: () => east });
const PARIS = bounds(48.85, 2.34, 48.86, 2.36);
const STRASBOURG_KEHL = bounds(48.57, 7.76, 48.58, 7.83);
const NEW_YORK = bounds(40.70, -74.02, 40.72, -74.00);
const fetchedPaths = () => fetch.mock.calls.map(([url]) => new URL(url).pathname);

beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-12-02T00:00:00Z'));
    resetRegionalDataForTests();
    for (const key of Object.keys(files)) delete files[key];
    files['openfiremap.pmtiles'] = {
        header: header(5.7, 45.8, 17.2, 55.1),
        nodes: [{ id: 1, lat: 48.575, lon: 7.82 }, { id: 3, lat: 48.575, lon: 7.80 }]
    };
    addCountry('france', [{ id: 2, lat: 48.575, lon: 7.77 }, { id: 3, lat: 48.575, lon: 7.80 }, { id: 4, lat: 48.855, lon: 2.35 }]);
    metadataResponse = { ok: true, json: async () => ({ generated_at: daysAgo(0), osm_data_until: daysAgo(0.5) }) };
    manifestResponse = { ok: true, json: async () => ({ version: 1, regions: Object.fromEntries(Object.keys(EUROPE_REGION_BOUNDS).map(id => [id, manifestEntry(id)])) }) };
    vi.stubGlobal('fetch', vi.fn(async url => {
        const path = new URL(url).pathname;
        if (path === '/metadata.json') return metadataResponse;
        if (path === '/eu/regions.json') return manifestResponse;
        throw new Error(`unexpected fetch ${url}`);
    }));
    vi.spyOn(console, 'warn').mockImplementation(() => {});
});

afterEach(() => {
    vi.useRealTimers();
});

describe('regionalData.fetchRegionalNodes', () => {
    it('reads a view in France from the French country file', async () => {
        const nodes = await regionalData.fetchRegionalNodes(PARIS, { zoom: 15 });
        expect(nodes.map(node => node.id)).toEqual([4]);
        expect(nodes.dataSource).toMatchObject({ type: 'regional', regions: ['france'], osmDataUntil: manifestEntry('france').osm_data_until });
        expect(fetchedPaths()).toEqual(['/eu/regions.json']);
    });

    it('merges DACHLiLu and a country file across the border and uses the older data timestamp', async () => {
        const nodes = await regionalData.fetchRegionalNodes(STRASBOURG_KEHL, { zoom: 15 });
        expect(nodes.map(node => node.id).sort()).toEqual([1, 2, 3]);
        expect(nodes.dataSource.regions).toEqual(['dachlilu', 'france']);
        // France (two days old) is older than DACHLiLu (half a day), so the Overpass delta starts there.
        expect(nodes.dataSource.osmDataUntil).toBe(manifestEntry('france').osm_data_until);
    });

    it('does not load the manifest far away from all country files', async () => {
        expect(await regionalData.fetchRegionalNodes(NEW_YORK, { zoom: 15 })).toBeNull();
        expect(fetch).not.toHaveBeenCalled();
    });

    it('returns null when the manifest fails, and does not retry on every map move', async () => {
        manifestResponse = { ok: false, status: 500, json: async () => ({}) };
        expect(await regionalData.fetchRegionalNodes(PARIS, { zoom: 15 })).toBeNull();
        expect(await regionalData.fetchRegionalNodes(PARIS, { zoom: 15 })).toBeNull();
        expect(fetchedPaths()).toEqual(['/eu/regions.json']);
    });

    it('returns null when a touched country is missing from the manifest', async () => {
        const regions = Object.fromEntries(Object.keys(EUROPE_REGION_BOUNDS).filter(id => id !== 'france').map(id => [id, manifestEntry(id)]));
        manifestResponse = { ok: true, json: async () => ({ version: 1, regions }) };
        expect(await regionalData.fetchRegionalNodes(PARIS, { zoom: 15 })).toBeNull();
    });

    it('throws when a country file cannot be opened, so the caller uses Overpass', async () => {
        files[`eu/france-${STAMP}.pmtiles`].headerError = true;
        await expect(regionalData.fetchRegionalNodes(PARIS, { zoom: 15 })).rejects.toThrow('header failed');
    });

    it('throws when a country file is too old to be a base for the live delta', async () => {
        const regions = Object.fromEntries(Object.keys(EUROPE_REGION_BOUNDS).map(id => [id, manifestEntry(id, daysAgo(30))]));
        manifestResponse = { ok: true, json: async () => ({ version: 1, regions }) };
        await expect(regionalData.fetchRegionalNodes(PARIS, { zoom: 15 })).rejects.toThrow(/zu alt/);
    });

    it('throws when the file header does not cover the view', async () => {
        files[`eu/france-${STAMP}.pmtiles`].header = header(-5, 41, 2.345, 51);
        await expect(regionalData.fetchRegionalNodes(PARIS, { zoom: 15 })).rejects.toThrow(/decken den Kartenausschnitt nicht ab/);
    });

    it('ignores views below zoom 12', async () => {
        expect(await regionalData.fetchRegionalNodes(PARIS, { zoom: 11 })).toBeNull();
        expect(fetch).not.toHaveBeenCalled();
    });
});

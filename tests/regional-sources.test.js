// tests/regional-sources.test.js
import { describe, it, expect } from 'vitest';
import {
    boundsCoverRect,
    buildRegionUrl,
    oldestTimestamp,
    parseManifest,
    requiredRegionIds,
    resolveRegionalSources
} from '../src/services/regional-sources.js';
import { EUROPE_COVERAGE, EUROPE_REGION_BOUNDS, EUROPE_REGION_OUTLINES } from '../src/data/europe-coverage.js';

const STAMP = '20261201T000000Z';

function rawEntry(id) {
    return {
        id,
        file: `eu/${id}-${STAMP}.pmtiles`,
        size_bytes: 1000,
        generated_at: '2026-12-01T00:00:00+00:00',
        osm_data_until: '2026-11-30T20:00:00Z',
        bounds: EUROPE_REGION_BOUNDS[id]
    };
}

function manifestWith(ids) {
    return parseManifest({ version: 1, regions: Object.fromEntries(ids.map(id => [id, rawEntry(id)])) });
}

const ALL_IDS = Object.keys(EUROPE_REGION_BOUNDS);

function data(manifest = manifestWith(ALL_IDS)) {
    return { manifest, coverage: EUROPE_COVERAGE, regionBounds: EUROPE_REGION_BOUNDS, regionOutlines: EUROPE_REGION_OUTLINES };
}

const box = (south, west, north, east) => ({ south, west, north, east });
const ids = resolution => resolution.sources.map(src => src.id);

const MUNICH = box(48.13, 11.55, 48.15, 11.59);
const PARIS = box(48.85, 2.34, 48.86, 2.36);
const STRASBOURG_KEHL = box(48.57, 7.76, 48.58, 7.83);
const TOKYO = box(35.68, 139.75, 35.69, 139.77);
const SINGAPORE = box(1.28, 103.84, 1.29, 103.86);
const TAIPEI = box(25.03, 121.55, 25.04, 121.57);
const NEW_YORK = box(40.70, -74.02, 40.72, -74.00);

describe('resolveRegionalSources', () => {
    it('serves a view inside DACHLiLu from the DACHLiLu file without the manifest', () => {
        const resolution = resolveRegionalSources(MUNICH, 15, null);
        expect(resolution).toMatchObject({ eligible: true, reason: 'ok' });
        expect(ids(resolution)).toEqual(['dachlilu']);
    });

    it('waits for the manifest outside DACHLiLu', () => {
        expect(resolveRegionalSources(PARIS, 15, null)).toMatchObject({ eligible: false, reason: 'not_ready' });
    });

    it('picks the country file for a view inside one country', () => {
        const resolution = resolveRegionalSources(PARIS, 15, data());
        expect(ids(resolution)).toEqual(['france']);
        expect(resolution.sources[0]).toEqual({ id: 'france', kind: 'region', file: `eu/france-${STAMP}.pmtiles` });
    });

    it('combines DACHLiLu and a country file for a view across the border', () => {
        expect(ids(resolveRegionalSources(STRASBOURG_KEHL, 15, data()))).toEqual(['dachlilu', 'france']);
    });

    it.each([
        ['Japan', TOKYO, 'japan'],
        ['Singapore', SINGAPORE, 'malaysia-singapore-brunei'],
        ['Taiwan', TAIPEI, 'taiwan']
    ])('covers %s', (_name, view, id) => {
        expect(ids(resolveRegionalSources(view, 14, data()))).toEqual([id]);
    });

    it('falls back when a touched country is not published', () => {
        const withoutFrance = manifestWith(ALL_IDS.filter(id => id !== 'france'));
        expect(resolveRegionalSources(PARIS, 15, data(withoutFrance)))
            .toEqual({ eligible: false, reason: 'region_missing', sources: [], missing: ['france'] });
        expect(resolveRegionalSources(STRASBOURG_KEHL, 15, data(withoutFrance))).toMatchObject({ eligible: false, reason: 'region_missing' });
    });

    it('falls back outside the coverage', () => {
        expect(resolveRegionalSources(NEW_YORK, 15, data())).toMatchObject({ eligible: false, reason: 'outside_coverage' });
    });

    it('falls back below zoom 12 and for invalid bounds', () => {
        expect(resolveRegionalSources(PARIS, 11, data()).reason).toBe('zoom');
        expect(resolveRegionalSources(MUNICH, 11, null).reason).toBe('zoom');
        expect(resolveRegionalSources(box(NaN, 0, 1, 1), 15, data()).reason).toBe('invalid_bounds');
    });

    it('accepts Leaflet bounds', () => {
        const leaflet = { getSouth: () => 48.85, getWest: () => 2.34, getNorth: () => 48.86, getEast: () => 2.36 };
        expect(ids(resolveRegionalSources(leaflet, 15, data()))).toEqual(['france']);
    });

    it('uses the rough outlines so a far away country with a large rectangle is not opened', () => {
        // Norway's rectangle reaches deep into the North Sea; a view in Copenhagen must not need it.
        const copenhagen = box(55.67, 12.56, 55.69, 12.59);
        expect(requiredRegionIds(copenhagen, EUROPE_REGION_BOUNDS, EUROPE_REGION_OUTLINES)).toEqual(['denmark']);
    });
});

describe('parseManifest and buildRegionUrl', () => {
    it('rejects an unknown manifest version or shape', () => {
        expect(parseManifest({ version: 2, regions: {} })).toBeNull();
        expect(parseManifest([])).toBeNull();
        expect(parseManifest(null)).toBeNull();
    });

    it('drops entries whose file name does not belong to the country', () => {
        const manifest = parseManifest({
            version: 1,
            regions: {
                france: rawEntry('france'),
                ireland: { ...rawEntry('ireland'), file: `eu/ireland-and-northern-ireland-${STAMP}.pmtiles` },
                evil: { ...rawEntry('evil'), file: 'https://example.com/evil.pmtiles' },
                spain: { ...rawEntry('spain'), osm_data_until: 'yesterday' }
            }
        });
        expect(Object.keys(manifest.regions)).toEqual(['france']);
        expect(manifest.rejected).toEqual(['ireland', 'evil', 'spain']);
    });

    it('builds country URLs only from valid file names', () => {
        expect(buildRegionUrl('https://pipeline.openfiremap.org/', `eu/france-${STAMP}.pmtiles`, 'france'))
            .toBe(`https://pipeline.openfiremap.org/eu/france-${STAMP}.pmtiles`);
        expect(() => buildRegionUrl('https://pipeline.openfiremap.org', '../metadata.json', 'france')).toThrow();
        expect(() => buildRegionUrl('https://pipeline.openfiremap.org', `eu/spain-${STAMP}.pmtiles`, 'france')).toThrow();
    });
});

describe('helpers', () => {
    it('finds the oldest timestamp and treats a missing one as unknown', () => {
        expect(oldestTimestamp(['2026-12-01T00:00:00Z', '2026-11-25T00:00:00Z'])).toBe('2026-11-25T00:00:00Z');
        expect(oldestTimestamp(['2026-12-01T00:00:00Z', null])).toBeNull();
    });

    it('checks that file headers together cover the view', () => {
        const view = box(0, 0, 1, 2);
        expect(boundsCoverRect([[0, 0, 1, 1], [1, 0, 2, 1]], view)).toBe(true);
        expect(boundsCoverRect([[0, 0, 1, 1]], view)).toBe(false);
    });
});

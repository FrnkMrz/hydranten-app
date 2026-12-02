import L from 'leaflet';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { initMapStyleControls } from '../src/controllers/map-style-controller.js';
import { addConfiguredBasemap, getMapStylePreference, isInsidePmtilesBounds, isWithinDachBasemapCoverage } from '../src/services/map-basemap.js';

afterEach(() => {
    localStorage.clear();
    vi.restoreAllMocks();
});

const area = (lat, lng, delta = 0.0001) => ({
    south: lat - delta, north: lat + delta, west: lng - delta, east: lng + delta
});

describe('OpenFireMap basemap selection and coverage', () => {
    it('updates the visible basemap immediately when a settings choice is selected', () => {
        localStorage.setItem('map_style', 'osm');
        const layers = new Set();
        const map = {
            addLayer: layer => layers.add(layer),
            hasLayer: layer => layers.has(layer),
            removeLayer: layer => layers.delete(layer),
            on: vi.fn(),
            off: vi.fn()
        };
        const tileLayers = [];
        vi.spyOn(L, 'tileLayer').mockImplementation(url => {
            const layer = { url, addTo: target => { target.addLayer(layer); return layer; } };
            tileLayers.push(layer);
            return layer;
        });

        const cleanup = addConfiguredBasemap(map);
        const settings = document.createElement('div');
        settings.innerHTML = '<button class="map-style-btn" data-style="osm"></button><button class="map-style-btn" data-style="satellite"></button>';
        initMapStyleControls(settings);

        settings.querySelector('[data-style="satellite"]').click();

        expect(getMapStylePreference()).toBe('satellite');
        expect(layers.has(tileLayers[0])).toBe(false);
        expect(layers.has(tileLayers[1])).toBe(true);
        expect(tileLayers[1].url).toContain('World_Imagery');

        cleanup();
        expect(layers.size).toBe(0);
    });

    it('defaults to OpenFireMap when no valid selection exists', () => {
        expect(getMapStylePreference({ getItem: () => null })).toBe('ofm');
        expect(getMapStylePreference({ getItem: () => 'invalid' })).toBe('ofm');
    });

    it.each(['osm', 'satellite', 'topo', 'ofm'])('keeps an explicit %s selection', style => {
        expect(getMapStylePreference({ getItem: () => style })).toBe(style);
    });

    it.each([
        ['Munich', 48.137, 11.576],
        ['Vienna', 48.2082, 16.3738],
        ['Zurich', 47.3769, 8.5417]
    ])('allows the fully covered DACH viewport in %s', (_name, lat, lng) => {
        expect(isWithinDachBasemapCoverage(area(lat, lng))).toBe(true);
    });

    it.each([
        ['Luxembourg', 49.6116, 6.1319],
        ['Liechtenstein', 47.1415, 9.5215],
        ['Paris', 48.8566, 2.3522]
    ])('uses the standard map outside the requested countries (%s)', (_name, lat, lng) => {
        expect(isWithinDachBasemapCoverage(area(lat, lng))).toBe(false);
    });

    it('requires the complete viewport to fit inside the PMTiles header', () => {
        const header = { minLat: 47, maxLat: 50, minLon: 8, maxLon: 13 };
        expect(isInsidePmtilesBounds(area(48, 10), header)).toBe(true);
        expect(isInsidePmtilesBounds({ ...area(48, 10), west: 7.9 }, header)).toBe(false);
        expect(isInsidePmtilesBounds(area(48, 10), null)).toBe(false);
    });
});

import { describe, expect, it } from 'vitest';
import { buildFireStyle } from '../src/services/openfiremap/basemap-style.js';

describe('OpenFireMap basemap style', () => {
    it('uses PMTiles and preserves MapLibre glyph substitution tokens', () => {
        const style = buildFireStyle({
            pmtilesUrl: 'https://pipeline.openfiremap.org/basemap/de.pmtiles',
            glyphsUrl: 'https://hydrantenjaeger.de/ortsplan-fonts/{fontstack}/{range}.pbf'
        });
        expect(style.sources.protomaps.url).toBe('pmtiles://https://pipeline.openfiremap.org/basemap/de.pmtiles');
        expect(style.glyphs).toContain('{fontstack}');
        expect(style.glyphs).toContain('{range}');
        expect(style.layers.some(layer => layer.id === 'background')).toBe(false);
    });
});

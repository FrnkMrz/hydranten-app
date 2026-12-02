import { describe, expect, it, vi } from 'vitest';
import { maplibreGL } from '@maplibre/maplibre-gl-leaflet';
import { rasterizeIcons } from '../src/services/openfiremap/basemap-icons.js';
import { createOpenFireMapLayer } from '../src/services/openfiremap/runtime.js';

vi.mock('@maplibre/maplibre-gl-leaflet', () => ({ maplibreGL: vi.fn() }));
vi.mock('../src/services/openfiremap/basemap-icons.js', async importOriginal => ({
    ...await importOriginal(),
    rasterizeIcons: vi.fn()
}));

describe('OpenFireMap symbols', () => {
    it('supplies the crossing icon on its first request from MapLibre', async () => {
        const crossing = { data: { width: 1, height: 1, data: new Uint8Array(4) }, pixelRatio: 2 };
        vi.mocked(rasterizeIcons).mockResolvedValue(new Map([['level-crossing', crossing]]));
        const images = new Map();
        const glMap = {
            hasImage: id => images.has(id),
            addImage: vi.fn((id, data, { pixelRatio }) => images.set(id, { data, pixelRatio })),
            setMissingStyleImageResolver: vi.fn()
        };
        const layer = { once: vi.fn(), getMaplibreMap: () => glMap };
        vi.mocked(maplibreGL).mockReturnValue(layer);

        await createOpenFireMapLayer({ url: 'https://pipeline.openfiremap.org/basemap/test.pmtiles' }, '', 'openFireMapBasemap');
        expect(layer.once).toHaveBeenCalledWith('add', expect.any(Function));
        layer.once.mock.calls[0][1]();
        expect(glMap.setMissingStyleImageResolver).toHaveBeenCalledOnce();
        const [resolveImage] = glMap.setMissingStyleImageResolver.mock.calls[0];

        await resolveImage('level-crossing');
        expect(images.get('level-crossing')).toEqual(crossing);
        await resolveImage('level-crossing');
        await resolveImage('unknown-symbol');
        expect(glMap.addImage).toHaveBeenCalledOnce();
    });
});

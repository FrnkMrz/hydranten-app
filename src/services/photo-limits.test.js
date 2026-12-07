import { describe, expect, it, vi } from 'vitest';
import { PhotoReader } from '../vendor/open-object-photos/reader/index.js';
import { cellsInRadius, cellKey } from '../vendor/open-object-photos/core/geo.js';
import { CELL_ZOOM, FORMAT } from '../vendor/open-object-photos/core/constants.js';
import { loadPublishedPhotosNear } from './photo-limits.js';

const photo = { lat: 49.5, lon: 11.3, kind: 'fire_hydrant' };
const cell = cellKey(cellsInRadius(photo.lat, photo.lon, 100)[0]);

function createReader({ failManifest = false } = {}) {
  const fetch = vi.fn(async (url) => {
    if (url.endsWith('/publishers.json')) {
      return { ok: true, json: async () => ({ format: 'open-object-photos-registry/1', publishers: [{ name: 'Test', url: 'https://photos.example/' }] }) };
    }
    if (url.endsWith('/manifest.json')) {
      return failManifest
        ? { ok: false, status: 503, json: async () => ({}) }
        : { ok: true, json: async () => ({ format: FORMAT, zoom: CELL_ZOOM, publisher: 'Test', contact: 'test@example.com', license: 'CC0-1.0', bbox: [-180, -85, 180, 85], cells: { [cell]: { fire_hydrant: 1 } } }) };
    }
    if (url.endsWith(`/z${CELL_ZOOM}/${cell}/index.json`)) {
      return { ok: true, json: async () => ({ cell, photos: [{ id: '0123456789abcdef', kind: 'fire_hydrant', lat: photo.lat, lon: photo.lon, w: 800, h: 600 }] }) };
    }
    throw new Error(`Unexpected request: ${url}`);
  });
  return { reader: new PhotoReader({ registryUrl: 'https://photos.example/registry/publishers.json', fetch }), fetch };
}

describe('loadPublishedPhotosNear', () => {
  it('loads the registry, manifests and fixed cells before counting published photos', async () => {
    const { reader, fetch } = createReader();
    const published = await loadPublishedPhotosNear(reader, photo);

    expect(published).toHaveLength(1);
    expect(fetch.mock.calls.map(([url]) => url)).toEqual([
      'https://photos.example/registry/publishers.json',
      'https://photos.example/manifest.json',
      `https://photos.example/z${CELL_ZOOM}/${cell}/index.json`
    ]);
    expect(fetch.mock.calls.some(([url]) => url.includes(String(photo.lat)) || url.includes(String(photo.lon)))).toBe(false);
  });

  it('rejects incomplete publisher indexes instead of treating them as zero photos', async () => {
    const { reader } = createReader({ failManifest: true });
    await expect(loadPublishedPhotosNear(reader, photo)).rejects.toThrow('Fotoverzeichnis unvollständig');
    expect(reader.errors).toHaveLength(1);
  });
});

import { describe, expect, it, vi } from 'vitest';
import { PhotoReader } from '../vendor/open-object-photos/reader/index.js';
import { cellsInRadius, cellKey } from '../vendor/open-object-photos/core/geo.js';
import { CELL_ZOOM, FORMAT } from '../vendor/open-object-photos/core/constants.js';
import { batchRequestKey, excludePublishedSubmissionPhotos, loadActiveSubmissionPhotos, loadPublishedPhotosNear, resolveBatchRequestId, selectSubmissionBatch } from './photo-limits.js';

const photo = { lat: 49.5, lon: 11.3, kind: 'fire_hydrant' };
const cell = cellKey(cellsInRadius(photo.lat, photo.lon, 100)[0]);

function createReader({ failManifest = false, missingSourceRepo = false, sourceRepo = 'owner/photos' } = {}) {
  const fetch = vi.fn(async (url) => {
    if (url.endsWith('/publishers.json')) {
      const publishers = [
        { name: 'Test', url: 'https://photos.example/', sourceRepo },
        { name: 'Other', url: 'https://other.example/', sourceRepo: missingSourceRepo ? undefined : 'other/photos' }
      ];
      return { ok: true, json: async () => ({ format: 'open-object-photos-registry/1', publishers }) };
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
  return { reader: new PhotoReader({ registryUrl: 'https://photos.example/registry/publishers.json', sourceRepo, fetch }), fetch };
}

describe('loadPublishedPhotosNear', () => {
  it('loads the registry, manifests and fixed cells before counting published photos', async () => {
    const { reader, fetch } = createReader();
    const published = await loadPublishedPhotosNear(reader, photo, 'owner/photos');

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
    await expect(loadPublishedPhotosNear(reader, photo, 'owner/photos')).rejects.toThrow('Fotoverzeichnis unvollständig');
    expect(reader.errors).toHaveLength(1);
  });

  it('checks a failed directory again instead of counting zero photos on the next attempt', async () => {
    const { reader, fetch } = createReader({ failManifest: true });
    await expect(loadPublishedPhotosNear(reader, photo, 'owner/photos')).rejects.toThrow('Fotoverzeichnis unvollständig');
    await expect(loadPublishedPhotosNear(reader, photo, 'owner/photos')).rejects.toThrow('Fotoverzeichnis unvollständig');
    expect(fetch.mock.calls.filter(([url]) => url.endsWith('/manifest.json'))).toHaveLength(2);
  });

  it('only loads the publisher mapped to the configured source repository', async () => {
    const { reader, fetch } = createReader();
    await loadPublishedPhotosNear(reader, photo, 'owner/photos');
    expect(fetch.mock.calls.map(([url]) => url)).not.toContain('https://other.example/manifest.json');
  });

  it('rejects nearby registry entries that do not identify their source repository', async () => {
    const { reader } = createReader({ missingSourceRepo: true });
    await expect(loadPublishedPhotosNear(reader, photo, 'owner/photos')).rejects.toThrow('Registry ohne Quell-Repo-Zuordnung');
  });

  it('rejects a missing destination mapping instead of accepting an empty index', async () => {
    const { reader, fetch } = createReader();
    await expect(loadPublishedPhotosNear(reader, photo, 'unknown/photos')).rejects.toThrow('Registry ohne Ziel-Repo-Zuordnung');
    expect(fetch.mock.calls.map(([url]) => url)).toEqual(['https://photos.example/registry/publishers.json']);
  });
});

describe('submission history and retries', () => {
  it('counts photos only while their PR is open or merged', async () => {
    const fetch = vi.fn(async (url) => {
      const state = url.endsWith('/1') ? { state: 'open' } : url.endsWith('/2') ? { state: 'closed', merged: true } : { state: 'closed', merged: false };
      return { ok: true, json: async () => state };
    });
    const submissions = [1, 2, 3].map((number) => ({ number, photos: [{ number }] }));

    await expect(loadActiveSubmissionPhotos('owner/photos', 'token', submissions, fetch)).resolves.toEqual([
      { number: 1 }, { number: 2 }
    ]);
  });

  it('removes merged history once its content hash is present in the published index', () => {
    const sha = 'a'.repeat(64);
    const pending = [{ sha }, { sha: 'b'.repeat(64) }];
    expect(excludePublishedSubmissionPhotos(pending, [{ id: 'a'.repeat(16) }])).toEqual([{ sha: 'b'.repeat(64) }]);
  });

  it('reuses a persisted retry request id after reopening the queue', async () => {
    const makeStableId = vi.fn(() => 'stable');
    const makeNewId = vi.fn(() => 'replacement');
    await expect(resolveBatchRequestId([{ retryRequestId: 'replacement' }], true, makeStableId, makeNewId)).resolves.toBe('replacement');
    expect(makeStableId).not.toHaveBeenCalled();
    expect(makeNewId).not.toHaveBeenCalled();
    await expect(resolveBatchRequestId([{}], true, makeStableId, makeNewId)).resolves.toBe('replacement');
    await expect(resolveBatchRequestId([{}], false, makeStableId, makeNewId)).resolves.toBe('stable');
  });

  it('keeps a closed-PR retry scoped to its original photos', () => {
    const closed = { id: 'closed', closedPrNumber: 12 };
    const unrelated = { id: 'new-photo' };
    const retry = { id: 'retry', retryRequestId: 'retry-id', closedPrNumber: 12 };

    expect(selectSubmissionBatch([closed, unrelated], true)).toEqual([closed]);
    expect(selectSubmissionBatch([retry, unrelated], true)).toEqual([retry]);
    expect(selectSubmissionBatch([retry, unrelated], false)).toEqual([retry]);
    expect(selectSubmissionBatch([closed, unrelated], false)).toEqual([closed, unrelated]);
  });

  it('resumes one persisted request group at a time', () => {
    const first = { id: 'first', retryRequestId: 'request-a' };
    const second = { id: 'second', retryRequestId: 'request-b' };
    expect(selectSubmissionBatch([first, second], false)).toEqual([first]);
    expect(selectSubmissionBatch([second, first], false)).toEqual([second]);
  });

  it('retries one closed PR group at a time', () => {
    const first = { id: 'first', closedPrNumber: 12 };
    const second = { id: 'second', closedPrNumber: 24 };
    const pending = { id: 'pending', retryRequestId: 'request-a' };
    expect(selectSubmissionBatch([first, second], true)).toEqual([first]);
    expect(selectSubmissionBatch([second, first], true)).toEqual([second]);
    expect(selectSubmissionBatch([pending, first], true)).toEqual([first]);
  });

  it('binds retry identity to the exact cleaned photo payload', () => {
    expect(batchRequestKey('owner/photos', [{ id: 'one', sha: 'redacted-a' }])).not.toBe(
      batchRequestKey('owner/photos', [{ id: 'one', sha: 'redacted-b' }])
    );
  });
});

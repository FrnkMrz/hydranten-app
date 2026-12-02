import { EtagMismatch } from 'pmtiles';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { OpenFireMapRangeSource } from '../src/services/openfiremap/range-source.js';

const url = 'https://pipeline.openfiremap.org/basemap/test.pmtiles';

function wholeArchive() {
    return {
        status: 200,
        ok: true,
        headers: new Headers({ 'Content-Length': '10557820429' }),
        body: { cancel: vi.fn(async () => {}) },
        arrayBuffer: vi.fn()
    };
}

function byteRange(etag = '"archive"') {
    return new Response(new Uint8Array([0x50, 0x4d, 0x54, 0x69]), {
        status: 206,
        headers: { 'Content-Range': 'bytes 8-11/10557820429', 'Content-Length': '4', ETag: etag }
    });
}

afterEach(() => vi.unstubAllGlobals());

describe('OpenFireMap byte ranges', () => {
    it('cancels the full archive and retries the same range bypassing the browser cache', async () => {
        const whole = wholeArchive();
        const fetch = vi.fn().mockResolvedValueOnce(whole).mockResolvedValueOnce(byteRange());
        vi.stubGlobal('fetch', fetch);
        const source = new OpenFireMapRangeSource(url);

        const result = await source.getBytes(8, 4);

        expect(source.getKey()).toBe(url);
        expect(whole.body.cancel).toHaveBeenCalledOnce();
        expect(whole.arrayBuffer).not.toHaveBeenCalled();
        expect(fetch).toHaveBeenNthCalledWith(1, url, expect.objectContaining({ headers: { Range: 'bytes=8-11' }, cache: 'default' }));
        expect(fetch).toHaveBeenNthCalledWith(2, url, expect.objectContaining({ headers: { Range: 'bytes=8-11' }, cache: 'reload' }));
        expect(new Uint8Array(result.data)).toEqual(new Uint8Array([0x50, 0x4d, 0x54, 0x69]));
        expect(result.etag).toBe('"archive"');
    });

    it('stops after three attempts without reading any full archive response', async () => {
        const responses = [wholeArchive(), wholeArchive(), wholeArchive()];
        const fetch = vi.fn().mockResolvedValueOnce(responses[0]).mockResolvedValueOnce(responses[1]).mockResolvedValueOnce(responses[2]);
        vi.stubGlobal('fetch', fetch);

        await expect(new OpenFireMapRangeSource(url).getBytes(8, 4)).rejects.toThrow('HTTP 200');

        expect(fetch).toHaveBeenCalledTimes(3);
        expect(fetch).toHaveBeenNthCalledWith(3, url, expect.objectContaining({ cache: 'no-store' }));
        for (const response of responses) {
            expect(response.body.cancel).toHaveBeenCalledOnce();
            expect(response.arrayBuffer).not.toHaveBeenCalled();
        }
    });

    it('retries when the partial response describes a different byte range', async () => {
        const wrongRange = new Response(new Uint8Array(4), {
            status: 206,
            headers: { 'Content-Range': 'bytes 4-7/10557820429' }
        });
        const fetch = vi.fn().mockResolvedValueOnce(wrongRange).mockResolvedValueOnce(byteRange());
        vi.stubGlobal('fetch', fetch);

        await expect(new OpenFireMapRangeSource(url).getBytes(8, 4)).resolves.toMatchObject({ etag: '"archive"' });

        expect(wrongRange.bodyUsed).toBe(true);
        expect(fetch).toHaveBeenNthCalledWith(2, url, expect.objectContaining({ cache: 'reload' }));
    });

    it('signals an ETag change so PMTiles can refresh its directory', async () => {
        vi.stubGlobal('fetch', vi.fn(async () => byteRange('"new"')));
        await expect(new OpenFireMapRangeSource(url).getBytes(8, 4, undefined, '"old"')).rejects.toBeInstanceOf(EtagMismatch);
    });
});

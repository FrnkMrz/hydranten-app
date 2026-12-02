import { EtagMismatch } from 'pmtiles';

/** PMTiles source for the remote basemap archive. Never consume a full-file response. */
export class OpenFireMapRangeSource {
    constructor(url) {
        this.url = url;
        this.reload = false;
    }

    getKey() {
        return this.url;
    }

    async getBytes(offset, length, signal, etag) {
        const end = offset + length - 1;
        const headers = { Range: `bytes=${offset}-${end}` };
        const cacheModes = [this.reload ? 'reload' : 'default', 'reload', 'no-store'];

        for (const cache of cacheModes) {
            signal?.throwIfAborted();
            const response = await fetch(this.url, { headers, signal, cache });
            const range = /^bytes (\d+)-(\d+)\/(\d+)$/.exec(response.headers.get('Content-Range') ?? '');
            const contentLength = response.headers.get('Content-Length');
            const validRange = response.status === 206 && range &&
                Number(range[1]) === offset && Number(range[2]) === end && Number(range[3]) > end &&
                (contentLength === null || Number(contentLength) === length);

            if (validRange) {
                const newEtag = response.headers.get('ETag');
                const strongEtag = newEtag?.startsWith('W/') ? undefined : newEtag ?? undefined;
                if (etag && strongEtag && etag !== strongEtag) {
                    void response.body?.cancel().catch(() => {});
                    this.reload = true;
                    throw new EtagMismatch('OpenFireMap archive changed during a range request.');
                }
                const data = await response.arrayBuffer();
                if (data.byteLength !== length) throw new Error('OpenFireMap returned an incomplete byte range.');
                return {
                    data,
                    etag: strongEtag,
                    cacheControl: response.headers.get('Cache-Control') ?? undefined,
                    expires: response.headers.get('Expires') ?? undefined
                };
            }

            void response.body?.cancel().catch(() => {});
            if (response.status === 416 && etag) {
                this.reload = true;
                throw new EtagMismatch('OpenFireMap archive no longer contains the requested range.');
            }
            // Some deliveries incorrectly return the entire archive for a Range request.
            // Retry without reusing the browser's cached response, then try without writing to it.
            const retryable = response.ok || response.status >= 500;
            if (cache === 'no-store' || !retryable) {
                throw new Error(`OpenFireMap range request failed (HTTP ${response.status}).`);
            }
        }
    }
}

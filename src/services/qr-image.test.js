import { afterEach, expect, it, vi } from 'vitest';
import { decodeQrImage } from './qr-image.js';

const read = vi.hoisted(() => vi.fn());
vi.mock('jsqr', () => ({ default: read }));

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
  read.mockReset();
});

it.each([true, false])('tries a reduced screen photo before full detail (first succeeds: %s)', async first => {
  const close = vi.fn();
  vi.stubGlobal('createImageBitmap', async () => ({ width: 4032, height: 3024, close }));
  vi.stubGlobal('BarcodeDetector', undefined);
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue({
    fillRect() {}, drawImage() {},
    getImageData: (x, y, width, height) => ({ data: [], width, height })
  });
  const link = 'https://hydrantenjaeger.de/#setup=example/photos';
  if (!first) read.mockReturnValueOnce(null);
  read.mockReturnValue({ data: link });
  expect(await decodeQrImage(new Blob())).toBe(link);
  expect(read.mock.calls.map(args => args.slice(1))).toEqual(first ? [[800, 600]] : [[800, 600], [1600, 1200]]);
  expect(close).toHaveBeenCalledOnce();
});

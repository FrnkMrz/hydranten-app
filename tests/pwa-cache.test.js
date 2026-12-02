import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';

const config = readFileSync(resolve(process.cwd(), 'vite.config.js'), 'utf8');

describe('OpenFireMap PWA assets', () => {
    it('precaches self-hosted glyphs but does not force the large MapLibre runtime into the app shell', () => {
        expect(config).toMatch(/globPatterns:\s*\[[^\]]*pbf/);
        expect(config).toMatch(/globIgnores:\s*\[[^\]]*maplibre-gl-\*\.js/);
        expect(config).toMatch(/maplibre-gl-worker-\*\.mjs/);
    });
});

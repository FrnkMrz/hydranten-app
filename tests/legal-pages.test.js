import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import { legalHref } from '../src/components/legal-links.js';

const read = path => readFileSync(resolve(process.cwd(), path), 'utf8');
const pages = ['public/impressum/index.html', 'public/datenschutz/index.html'];
const appCsp = read('index.html').match(/<meta http-equiv="Content-Security-Policy" content="([\s\S]*?)">/)?.[1] || '';

describe('legal page links', () => {
    it('point German users to the German pages and everyone else to the English version', () => {
        expect(legalHref('imprint', 'de')).toBe('./impressum/');
        expect(legalHref('privacy', 'de')).toBe('./datenschutz/');
        expect(legalHref('imprint', 'en')).toBe('./impressum/#en');
        expect(legalHref('privacy', 'tr')).toBe('./datenschutz/#en');
    });
});

describe('static legal pages', () => {
    for (const path of pages) {
        it(`${path} has no scripts, no inline styles and a strict CSP`, () => {
            const html = read(path);
            expect(html).not.toMatch(/<script/i);
            expect(html).not.toMatch(/\sstyle=/i);
            expect(html).not.toMatch(/<style/i);
            expect(html).toContain("default-src 'none'");
            expect(html).toContain('href="../legal.css"');
            expect(html).toContain('id="en" lang="en"');
            expect(html).toMatch(/Stand \/ As of: \d{2}\.\d{2}\.\d{4}/);
        });
    }

    it('names every host the app CSP lets the browser contact', () => {
        const privacy = read('public/datenschutz/index.html');
        const documented = {
            'tile.openstreetmap.org': 'tile.openstreetmap.org',
            'opentopomap.org': 'opentopomap.org',
            'server.arcgisonline.com': 'server.arcgisonline.com',
            'gravatar.com': 'Gravatar',
            'amazonaws.com': 'Amazon Web Services',
            'overpass-api.de': 'overpass-api.de',
            'overpass.kumi.systems': 'overpass.kumi.systems',
            'pipeline.openfiremap.org': 'pipeline.openfiremap.org',
            'nominatim.openstreetmap.org': 'nominatim.openstreetmap.org',
            'api.openstreetmap.org': 'api.openstreetmap.org',
            'www.openstreetmap.org': 'openstreetmap.org',
            'oop-photo-login.aedjaeger.workers.dev': 'oop-photo-login.aedjaeger.workers.dev',
            'api.github.com': 'api.github.com',
            'github.io': 'github.io',
        };
        const hosts = [...appCsp.matchAll(/https:\/\/([^\s;]+)/g)].map(match => match[1].split('/')[0].replace(/^\*\./, ''));
        // The OSM development API is allowed by the CSP but not used by the app code.
        const used = hosts.filter(host => host !== 'master.apis.dev.openstreetmap.org');
        for (const host of used) {
            const key = Object.keys(documented).find(name => host === name || host.endsWith(`.${name}`) || name.endsWith(host));
            expect(key, `CSP host ${host} is missing from the privacy policy`).toBeTruthy();
            expect(privacy).toContain(documented[key]);
        }
    });
});

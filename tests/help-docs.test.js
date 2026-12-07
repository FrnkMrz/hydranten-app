// The docs (/help/): each page builds in its declared languages, links back to the app and to the legal pages,
// and loads nothing from other servers. The build itself fails on missing texts, sections, pictures or markers.
import { describe, expect, it } from 'vitest';
import { readdirSync } from 'node:fs';
import { buildHelpPages, listArticles, listHelpLanguages, renderArticle, helpUrl } from '../scripts/build-help.mjs';
import { DOCS_LANGUAGES, helpHref } from '../src/components/help-link.js';
import { Marked } from 'marked';

const { pages, languages } = buildHelpPages({ write: false, strict: true });
const entries = Object.entries(pages);
const pageLanguage = (file) => {
  const candidate = file.split('/')[1];
  return languages.includes(candidate) ? candidate : 'de';
};

describe('docs build', () => {
  it('builds the start page and every guide page in every docs language', () => {
    expect(languages).toEqual(expect.arrayContaining(['de', 'en']));
    const slugs = listArticles(process.cwd());
    expect(slugs.length).toBeGreaterThanOrEqual(10);
    const guideCount = languages.reduce((count, lang) => count + slugs.filter((slug) => readdirSync(`help/content/${lang}`).includes(`${slug}.md`)).length, 0);
    expect(entries).toHaveLength(languages.length + guideCount);
    expect(pages).toHaveProperty('help/photos/index.html');
    expect(pages).toHaveProperty('help/en/photos/index.html');
    expect(pages).not.toHaveProperty('help/ar/photos/index.html');
  });

  it('leaves no placeholder unfilled', () => {
    for (const [file, html] of entries) {
      expect(html, file).not.toMatch(/\{\{|\}\}|:::|<!--block:/);
    }
  });

  it.each(entries)('%s links to the app and to the legal pages in its language', (file, html) => {
    const language = pageLanguage(file);
    const english = language !== 'de';
    expect(html).toContain('href="/"');
    expect(html).toContain(`href="/impressum/${english ? '#en' : ''}"`);
    expect(html).toContain(`href="/datenschutz/${english ? '#en' : ''}"`);
  });

  it.each(entries)('%s loads nothing from other servers', (_file, html) => {
    const scriptsAndImages = [...html.matchAll(/<(?:img|script|source|iframe)\b[^>]*?\ssrc="([^"]+)"/g)].map((m) => m[1]);
    const loadedLinks = [...html.matchAll(/<link\b(?![^>]*rel="(?:canonical|alternate)")[^>]*?\shref="([^"]+)"/g)].map((m) => m[1]);
    for (const url of [...scriptsAndImages, ...loadedLinks]) expect(url).toMatch(/^\/(?!\/)/);
    expect(html).toMatch(/Content-Security-Policy[\s\S]*default-src 'self'/);
  });

  it('marks the language of every page and offers every docs language', () => {
    for (const [file, html] of entries) {
      const lang = pageLanguage(file);
      expect(html, file).toContain(`<html lang="${lang}"`);
      for (const code of languages) expect(html, file).toContain(`hreflang="${code}"`);
    }
  });

  it('sends a language switch to the start page where a guide is not translated', () => {
    expect(pages['help/photos/index.html']).toContain('href="/help/ar/"');
  });
});

describe('docs content helpers', () => {
  const marked = new Marked({ gfm: true });
  const render = (md) => renderArticle(md, { lang: 'de', shots: {}, root: process.cwd(), file: 'test.md', marked });

  it('turns ## headings with ids into table of contents entries', () => {
    const { html, toc } = render('## Erster Teil {#eins}\n\nText\n\n### Unterpunkt {#zwei}\n');
    expect(html).toContain('<h2 id="eins">Erster Teil</h2>');
    expect(html).toContain('<h3 id="zwei">Unterpunkt</h3>');
    expect(toc).toEqual([{ id: 'eins', text: 'Erster Teil' }]);
  });

  it('labels table cells with their column, for the card layout on phones', () => {
    const { html } = render('| Feld | Tag |\n| --- | --- |\n| Lage | `x` |\n');
    expect(html).toContain('<td data-label="Feld">Lage</td>');
    expect(html).toContain('<td data-label="Tag"><code>x</code></td>');
  });

  it('opens external links in a new tab without a referrer', () => {
    const { html } = render('[OSM](https://www.openstreetmap.org/)');
    expect(html).toContain('<a href="https://www.openstreetmap.org/" target="_blank" rel="noopener noreferrer">');
  });

  it('rejects unknown blocks', () => {
    expect(() => render(':::foo\nbar\n:::\n')).toThrow(/unknown block/);
  });
});

describe('link from the app to the docs', () => {
  it('knows exactly the languages that have docs', () => {
    const files = readdirSync('help/text').filter((f) => f.endsWith('.json')).map((f) => f.slice(0, -5)).sort();
    expect([...DOCS_LANGUAGES].sort()).toEqual(files);
    expect([...DOCS_LANGUAGES].sort()).toEqual([...listHelpLanguages()].sort());
  });

  it('leads to the docs in the app language, otherwise to English', () => {
    expect(helpHref('de')).toBe('./help/');
    expect(helpHref('en')).toBe('./help/en/');
    for (const code of DOCS_LANGUAGES) {
      expect(helpHref(code)).toBe(code === 'de' ? './help/' : './help/' + code + '/');
    }
    expect(helpHref('xx')).toBe('./help/en/');
    expect(helpUrl('de', 'faq')).toBe('/help/faq/');
    expect(helpUrl('en', 'faq')).toBe('/help/en/faq/');
  });
});

// Builds the docs (/help/) from a layout, page templates and texts per language.
// Same approach as the OpenFireMap help (OpenFireMap.org/scripts/build-help.mjs), adapted to this app.
//
// Sources (all under help/):
//   layout.html               frame of every page (head, CSP, top bar, footer)
//   pages/start.html          the start page (/help/)
//   article.html              frame of a guide page (head, table of contents, pager)
//   content/<lang>/<slug>.md  guide pages (Markdown with front matter and blocks, see renderArticle)
//   text/<lang>.json          short texts, flat dot keys ("hero.title"); values may contain simple inline markup
//                             (<strong>, <em>, <a>), because they only come from this repository
//   diagrams/<lang>/<name>.svg diagrams, embedded inline so their text stays text
//   shots.json                marker positions in the screenshots (written by help/screenshots.mjs)
//   languages.json            language catalogue (same codes as src/locales/)
//
// Placeholders in layout and templates:
//   {{key}}                   text from text/<lang>.json (a missing key fails the build)
//   {{@name}}                 variable set by this script (lang, home, content, ...)
//   {{@img:home}}             path of a screenshot in this language
//   {{@spot:home:start}}      data-x/data-y (percent) of a marker
//   <!--only:de-->…<!--/only--> only kept in the listed languages (comma list)
//
// Output: help/index.html (German) and help/<lang>/index.html, plus help/[<lang>/]<slug>/index.html for every
// guide page. The generated files are not versioned (.gitignore); vite.config.js calls buildHelpPages() on every
// run and uses the files as entry points.

import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { Marked } from 'marked';

export const HELP_DEFAULT_LANG = 'de';
export const HELP_X_DEFAULT_LANG = 'en';
export const HELP_ORIGIN = 'https://hydrantenjaeger.de';

const defaultRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');

/** URL path of a page in a language ("index" is the start page). */
export function helpUrl(lang, page = 'index') {
  const base = lang === HELP_DEFAULT_LANG ? '/help/' : `/help/${lang}/`;
  return page === 'index' ? base : `${base}${page}/`;
}

/** File path (relative to the repository) of a generated page. */
export function helpOutFile(lang, page = 'index') {
  const parts = ['help'];
  if (lang !== HELP_DEFAULT_LANG) parts.push(lang);
  if (page !== 'index') parts.push(page);
  return join(...parts, 'index.html');
}

export function readLanguageCatalog(root = defaultRoot) {
  const config = JSON.parse(readFileSync(join(root, 'help', 'languages.json'), 'utf8'));
  if (config.default !== HELP_DEFAULT_LANG || config.xDefault !== HELP_X_DEFAULT_LANG) throw new Error('Default languages in help/languages.json and build-help.mjs differ');
  const codes = new Set(config.languages.map(({ code }) => code));
  if (codes.size !== config.languages.length) throw new Error('help/languages.json lists a language twice');
  if (config.languages.some(({ code, name }) => !/^[a-z]{2,3}$/.test(code) || !name)) throw new Error('Every language needs a valid code and a native name');
  if (config.languages.some(({ dir }) => dir && !['ltr', 'rtl'].includes(dir))) throw new Error('Invalid writing direction in help/languages.json');

  const appLanguages = readdirSync(join(root, 'src', 'locales')).filter((f) => /^[a-z]{2,3}\.js$/.test(f)).map((f) => f.slice(0, -3));
  if (appLanguages.length !== codes.size || appLanguages.some((code) => !codes.has(code))) throw new Error('help/languages.json must list the same languages as src/locales/');
  return config;
}

/** Languages that have a text file, in catalogue order. A language is live once help/text/<lang>.json exists. */
export function listHelpLanguages(root = defaultRoot) {
  const config = readLanguageCatalog(root);
  const codes = new Set(config.languages.map(({ code }) => code));
  const present = new Set(readdirSync(join(root, 'help', 'text')).filter((f) => /^[a-z]{2,3}\.json$/.test(f)).map((f) => f.slice(0, -5)));
  const unknown = [...present].filter((code) => !codes.has(code));
  if (unknown.length) throw new Error(`Unknown docs languages in help/text: ${unknown.join(', ')}`);
  for (const required of [config.default, config.xDefault]) {
    if (!present.has(required)) throw new Error(`Base language ${required} is missing in help/text`);
  }
  return config.languages.filter(({ code }) => present.has(code)).map(({ code }) => code);
}

export function loadHelpText(root, lang) {
  return JSON.parse(readFileSync(join(root, 'help', 'text', `${lang}.json`), 'utf8'));
}

/** Removes <!--only:de,…-->…<!--/only--> parts that are not for this language. */
export function stripOtherLanguages(template, lang) {
  return template.replace(/<!--only:([a-z,\s]+)-->([\s\S]*?)<!--\/only-->/g, (_m, list, inner) =>
    list.split(',').map((code) => code.trim()).includes(lang) ? inner : '');
}

const escapeAttr = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Screenshot language: falls back to English until a language has its own pictures. */
function imageLanguage(root, lang, image) {
  return existsSync(join(root, 'public', 'help', 'img', `${lang}-${image}.jpg`)) ? lang : HELP_X_DEFAULT_LANG;
}

function spotPosition(shots, lang, set, id) {
  return shots?.[lang]?.[set]?.[id] || shots?.[HELP_X_DEFAULT_LANG]?.[set]?.[id] || null;
}

/** Fills in every placeholder. Unknown keys are an error, so no "{{…}}" ever ships. */
/**
 * A missing screenshot or marker fails the production build. In the dev server (strict: false) it is only
 * reported, because the screenshots are taken from the dev server itself (help/screenshots.mjs).
 */
function missing(strict, message, fallback) {
  if (strict) throw new Error(message);
  if (!warned.has(message)) { warned.add(message); console.warn(`[help] ${message}`); }
  return fallback;
}
const warned = new Set();

export function renderTemplate(template, { root, text, vars, shots, lang, file, strict = true }) {
  return stripOtherLanguages(template, lang).replace(/\{\{\s*([@\w.:-]+)\s*\}\}/g, (_m, key) => {
    if (key.startsWith('@img:')) {
      const name = key.slice(5);
      const imgLang = imageLanguage(root, lang, name);
      if (!existsSync(join(root, 'public', 'help', 'img', `${imgLang}-${name}.jpg`))) missing(strict, `${file}: screenshot ${imgLang}-${name}.jpg is missing (npm run help:shots)`);
      return `/help/img/${imgLang}-${name}.jpg`;
    }
    if (key.startsWith('@spot:')) {
      const [, set, id] = key.split(':');
      const p = spotPosition(shots, imageLanguage(root, lang, set), set, id);
      if (!p) return missing(strict, `${file}: marker ${set}:${id} is missing in help/shots.json (${lang})`, '');
      // As data attributes: help.js places them through the CSSOM (the CSP allows no style attributes)
      return `data-x="${p.x}" data-y="${p.y}"`;
    }
    if (key.startsWith('@')) {
      const name = key.slice(1);
      if (!(name in vars)) throw new Error(`${file}: unknown variable ${key}`);
      return vars[name];
    }
    if (!(key in text)) throw new Error(`${file}: text "${key}" is missing in help/text/${lang}.json`);
    return text[key];
  });
}

/** Width and height of a JPEG from its SOF segment (for width/height on <img>, against layout shifts). */
export function jpegSize(buffer) {
  let i = 2;
  while (i < buffer.length) {
    if (buffer[i] !== 0xff) { i++; continue; }
    const marker = buffer[i + 1];
    const len = buffer.readUInt16BE(i + 2);
    if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) {
      return { height: buffer.readUInt16BE(i + 5), width: buffer.readUInt16BE(i + 7) };
    }
    i += 2 + len;
  }
  throw new Error('JPEG without size');
}

/** Reads simple front matter ("key: value" per line). */
export function parseFrontmatter(src, file) {
  const m = src.match(/^---\n([\s\S]*?)\n---\n/);
  if (!m) throw new Error(`${file}: front matter is missing`);
  const meta = {};
  for (const line of m[1].split('\n')) {
    const kv = line.match(/^(\w+):\s*(.*)$/);
    if (kv) meta[kv[1]] = kv[2].trim();
  }
  for (const k of ['title', 'nav', 'description', 'eyebrow', 'lead', 'order']) {
    if (!meta[k]) throw new Error(`${file}: front matter "${k}" is missing`);
  }
  return { meta, body: src.slice(m[0].length) };
}

export function listArticles(root) {
  const dir = join(root, 'help', 'content', HELP_DEFAULT_LANG);
  if (!existsSync(dir)) return [];
  return readdirSync(dir).filter((f) => f.endsWith('.md')).map((f) => f.slice(0, -3)).sort();
}

/**
 * Turns a guide page (Markdown) into HTML. On top of Markdown:
 *   ## Heading {#id}             fixed anchor id (same in every language), listed in the table of contents
 *   :::tip|note|warn [Title]     callout
 *   :::figure shot [spots=a,b,c] [frame=phone|plain] [set=name] [crop=top]
 *   Caption
 *   :::                          screenshot with numbered markers from help/shots.json (<lang>.<set or shot>)
 *   :::steps                     the following numbered list as a step sequence
 *   :::diagram name
 *   Caption
 *   :::                          diagram help/diagrams/<lang>/<name>.svg, embedded inline (texts stay text);
 *                                colours only through classes in help.css, because the CSP allows no inline styles
 *   :::pair                      two figures side by side (on wide screens)
 *   … (figures inside, closed with ::: each, the pair itself ends with ;;;)
 */
export function renderArticle(md, { lang, shots, root, file, marked, strict = true }) {
  const toc = [];
  const blocks = [];
  const hold = (html) => { blocks.push(html); return `\n\n<!--block:${blocks.length - 1}-->\n\n`; };

  const figure = (args, inner) => {
    const [name, ...rest] = args.split(/\s+/);
    const opts = Object.fromEntries(rest.map((r) => r.split('=')));
    const imgLang = imageLanguage(root, lang, name);
    const imgPath = `/help/img/${imgLang}-${name}.jpg`;
    const disk = join(root, 'public', imgPath);
    const { width, height } = existsSync(disk)
      ? jpegSize(readFileSync(disk))
      : missing(strict, `${file}: screenshot ${imgPath} is missing (npm run help:shots)`, { width: 780, height: 1688 });
    const caption = marked.parseInline(inner.trim());
    const ids = opts.spots ? opts.spots.split(',') : [];
    const set = opts.set || name;
    const spots = ids.map((id, i) => {
      const p = spotPosition(shots, imgLang, set, id);
      if (!p) return missing(strict, `${file}: marker ${set}:${id} is missing in help/shots.json (${lang})`, '');
      return `<span class="spot" aria-hidden="true" data-x="${p.x}" data-y="${p.y}">${i + 1}</span>`;
    }).join('');
    const frame = opts.frame || 'phone';
    const alt = escapeAttr(inner.trim().replace(/[*_`]/g, '').replace(/\[([^\]]*)\]\([^)]*\)/g, '$1'));
    const img = `<div class="shot-canvas"><img src="${imgPath}" alt="${alt}" width="${width}" height="${height}" loading="lazy" decoding="async">${spots}</div>`;
    const framed = frame === 'phone' ? `<div class="phone-frame">${img}</div>` : `<div class="plain-shot">${img}</div>`;
    return `<figure class="fig fig-${frame}">${framed}<figcaption>${caption}</figcaption></figure>`;
  };

  // Pairs first (they contain figure blocks)
  let src = md.replace(/^:::pair\s*\n([\s\S]*?)^;;;\s*$/gm, (_m, inner) => {
    const figs = [];
    inner.replace(/^:::figure([^\n]*)\n([\s\S]*?)^:::\s*$/gm, (_f, args, cap) => { figs.push(figure(args.trim(), cap)); return ''; });
    if (figs.length < 2) throw new Error(`${file}: :::pair needs two figures`);
    return hold(`<div class="fig-pair">${figs.join('')}</div>`);
  });

  src = src.replace(/^:::(\w+)([^\n]*)\n([\s\S]*?)^:::\s*$/gm, (_m, kind, args, inner) => {
    args = args.trim();
    if (kind === 'figure') return hold(figure(args, inner));
    if (['tip', 'note', 'warn'].includes(kind)) {
      const title = args ? `<p class="callout-title">${marked.parseInline(args)}</p>` : '';
      return hold(`<aside class="callout callout-${kind}">${title}${marked.parse(inner)}</aside>`);
    }
    if (kind === 'diagram') {
      const name = args;
      const disk = join(root, 'help', 'diagrams', lang, `${name}.svg`);
      if (!/^[a-z0-9-]+$/.test(name) || !existsSync(disk)) throw new Error(`${file}: diagram help/diagrams/${lang}/${name}.svg is missing`);
      const svg = readFileSync(disk, 'utf8').trim();
      if (!svg.startsWith('<svg') || /\sstyle=|<style|<script|\son[a-z]+=/i.test(svg)) throw new Error(`${file}: diagram ${name}.svg must not contain styles, scripts or event attributes`);
      const caption = marked.parseInline(inner.trim());
      const label = escapeAttr(inner.trim().replace(/[*_`]/g, '').replace(/\[([^\]]*)\]\([^)]*\)/g, '$1'));
      // Wide picture: scrolls sideways on a phone, so it is reachable by keyboard (tabindex) and named
      return hold(`<figure class="fig fig-diagram"><div class="diagram-scroll" tabindex="0" role="img" aria-label="${label}">${svg.replace('<svg', '<svg aria-hidden="true" focusable="false"')}</div><figcaption>${caption}</figcaption></figure>`);
    }
    if (kind === 'steps') return hold(`<div class="md-steps">${marked.parse(inner)}</div>`);
    throw new Error(`${file}: unknown block :::${kind}`);
  });

  let html = marked.parse(src);
  html = html.replace(/<h([23])>([\s\S]*?)\s*\{#([a-z0-9-]+)\}<\/h\1>/g, (_m, level, text, id) => {
    if (level === '2') toc.push({ id, text });
    return `<h${level} id="${id}">${text}</h${level}>`;
  });
  if (/\{#[a-z0-9-]+\}/.test(html)) throw new Error(`${file}: an anchor {#…} is not on a ## or ### heading`);
  html = html.replace(/<p><!--block:(\d+)--><\/p>|<!--block:(\d+)-->/g, (_m, a, b) => blocks[Number(a ?? b)]);
  // Tables: on a phone every row becomes a card, so each cell carries its column name (data-label)
  html = html.replace(/<table>([\s\S]*?)<\/table>/g, (_m, inner) => {
    const labels = [...inner.matchAll(/<th[^>]*>([\s\S]*?)<\/th>/g)].map((m) => escapeAttr(m[1].replace(/<[^>]+>/g, '').trim()));
    const body = inner.replace(/<tbody>([\s\S]*?)<\/tbody>/, (_b, rows) => `<tbody>${rows.replace(/<tr>([\s\S]*?)<\/tr>/g, (_r, cells) => {
      let i = 0;
      return `<tr>${cells.replace(/<td([^>]*)>/g, (_c, attrs) => `<td${attrs} data-label="${labels[i++] || ''}">`)}</tr>`;
    })}</tbody>`);
    // Two columns fit a phone as a normal table; wider tables become cards there
    return `<div class="table-wrap${labels.length > 2 ? ' table-cards' : ''}"><table>${body}</table></div>`;
  });
  // External links open in a new tab, without the referrer
  html = html.replace(/<a href="(https?:\/\/[^"]+)">/g, '<a href="$1" target="_blank" rel="noopener noreferrer">');
  return { html, toc };
}

/**
 * Generates all docs pages and returns the Vite entry points ({ help: '/…/help/index.html', help_en: … }).
 * @param {{ root?: string, write?: boolean, strict?: boolean }} [options] strict: missing screenshots fail the build
 */
export function buildHelpPages({ root = defaultRoot, write = true, strict = true } = {}) {
  const helpLangs = listHelpLanguages(root);
  const catalog = readLanguageCatalog(root);
  const languageByCode = Object.fromEntries(catalog.languages.map((entry) => [entry.code, entry]));
  const layout = readFileSync(join(root, 'help', 'layout.html'), 'utf8');
  const startTpl = readFileSync(join(root, 'help', 'pages', 'start.html'), 'utf8');
  const articleTpl = readFileSync(join(root, 'help', 'article.html'), 'utf8');
  const shotsFile = join(root, 'help', 'shots.json');
  const shots = existsSync(shotsFile) ? JSON.parse(readFileSync(shotsFile, 'utf8')) : {};
  const marked = new Marked({ gfm: true });
  const inputs = {};
  const pages = {};
  const changed = [];

  const emit = (lang, page, html) => {
    const out = helpOutFile(lang, page);
    pages[out] = html;
    if (write) {
      const target = join(root, out);
      mkdirSync(dirname(target), { recursive: true });
      // Only write on change (otherwise the Vite watcher reloads endlessly)
      if (!existsSync(target) || readFileSync(target, 'utf8') !== html) {
        writeFileSync(target, html);
        changed.push(out);
      }
    }
    inputs[`help${lang === HELP_DEFAULT_LANG ? '' : '_' + lang}${page === 'index' ? '' : '_' + page}`] = join(root, out);
  };

  // Guide pages can be limited to selected documentation languages; translated pages still share anchors and figures.
  const slugs = listArticles(root);
  const defaultArticles = new Map(slugs.map((slug) => {
    const file = `content/${HELP_DEFAULT_LANG}/${slug}.md`;
    const { meta, body } = parseFrontmatter(readFileSync(join(root, 'help', file), 'utf8'), file);
    const articleLanguages = meta.languages ? meta.languages.split(',').map((code) => code.trim()).filter(Boolean) : helpLangs;
    if (!articleLanguages.includes(HELP_DEFAULT_LANG) || articleLanguages.some((code) => !helpLangs.includes(code))) {
      throw new Error(`help/${file}: languages must include ${HELP_DEFAULT_LANG} and use supported help languages`);
    }
    return [slug, { file, meta, body, articleLanguages }];
  }));
  const articlesByLang = {};
  for (const lang of helpLangs) {
    articlesByLang[lang] = slugs.filter((slug) => defaultArticles.get(slug).articleLanguages.includes(lang)).map((slug) => {
      const file = `content/${lang}/${slug}.md`;
      const full = join(root, 'help', file);
      if (!existsSync(full)) throw new Error(`help/${file} is missing (it exists in German)`);
      const { meta, body } = parseFrontmatter(readFileSync(full, 'utf8'), file);
      return { slug, file, meta, body };
    }).sort((a, b) => Number(a.meta.order) - Number(b.meta.order));
    const extra = readdirSync(join(root, 'help', 'content', lang)).filter((f) => f.endsWith('.md') && !slugs.includes(f.slice(0, -3)));
    if (extra.length) throw new Error(`help/content/${lang}/ has pages that German does not have: ${extra.join(', ')}`);
  }
  const anchors = (body) => [...body.matchAll(/\{#([a-z0-9-]+)\}/g)].map((m) => m[1]).join(',');
  const figures = (body) => [...body.matchAll(/^:::(figure|diagram)\s+(\S+)/gm)].map((m) => m[2]).join(',');
  for (const lang of helpLangs) {
    for (const a of articlesByLang[lang]) {
      const base = defaultArticles.get(a.slug);
      if (!base) throw new Error(`help/${a.file}: page is missing in German`);
      if (anchors(a.body) !== anchors(base.body)) throw new Error(`help/${a.file}: section anchors differ from the German page`);
      if (figures(a.body) !== figures(base.body)) throw new Error(`help/${a.file}: pictures differ from the German page`);
    }
  }

  const baseVars = (lang, page, text) => {
    const info = languageByCode[lang];
    const pageLanguages = page === 'index' ? helpLangs : helpLangs.filter((code) => articlesByLang[code].some((article) => article.slug === page));
    const languageLinks = helpLangs.map((code) => {
      const entry = languageByCode[code];
      const current = code === lang ? ' aria-current="true"' : '';
      const targetPage = page === 'index' || pageLanguages.includes(code) ? page : 'index';
      return `<li><a href="${helpUrl(code, targetPage)}" lang="${code}" hreflang="${code}" dir="auto"${current}>${escapeAttr(entry.name)} <span>${code.toUpperCase()}</span></a></li>`;
    }).join('');
    const alternates = pageLanguages.map((code) => `<link rel="alternate" hreflang="${code}" href="${HELP_ORIGIN}${helpUrl(code, page)}">`)
      .concat([`<link rel="alternate" hreflang="x-default" href="${HELP_ORIGIN}${helpUrl(HELP_X_DEFAULT_LANG, pageLanguages.includes(HELP_X_DEFAULT_LANG) ? page : 'index')}">`]).join('\n    ');
    const articles = articlesByLang[lang];
    const navLinks = articles.filter((a) => a.meta.topnav === 'yes')
      .map((a) => `<a class="navlink" href="${helpUrl(lang, a.slug)}">${a.meta.nav}</a>`).join('\n          ');
    const menuLinks = articles.map((a) => `<li><a href="${helpUrl(lang, a.slug)}"><span class="menu-eyebrow">${a.meta.eyebrow}</span>${a.meta.nav}</a></li>`).join('');
    const footLinks = articles.map((a) => `<li><a href="${helpUrl(lang, a.slug)}">${a.meta.nav}</a></li>`).join('');
    const topics = articles.map((a) => `<li><a class="topic" href="${helpUrl(lang, a.slug)}">`
      + `<span class="topic-icon"><svg class="icon" aria-hidden="true"><use href="#${a.meta.icon || 'i-arrow-right'}"/></svg></span>`
      + `<span class="topic-copy"><span class="topic-eyebrow">${a.meta.eyebrow}</span><strong>${a.meta.nav}</strong><span>${a.meta.summary || a.meta.description}</span></span>`
      + `<svg class="icon topic-arrow" aria-hidden="true"><use href="#i-arrow-right"/></svg></a></li>`).join('\n          ');
    return {
      lang,
      dir: info.dir || 'ltr',
      langShort: lang.toUpperCase(),
      langName: info.name,
      languageLinks,
      alternates,
      navLinks,
      menuLinks,
      footLinks,
      topics,
      page,
      home: helpUrl(lang),
      self: helpUrl(lang, page),
      canonical: `${HELP_ORIGIN}${helpUrl(lang, page)}`,
      ogLocale: text['meta.og_locale'],
      // Legal pages: German on top, every other language goes to the English part
      legalHash: lang === 'de' ? '' : '#en',
      version: JSON.parse(readFileSync(join(root, 'package.json'), 'utf8')).version,
    };
  };

  // Mark the current page in the navigation
  const markCurrent = (html, self) => html
    .replace(new RegExp(`(<a class="navlink" href="${self}")`, 'g'), '$1 aria-current="page"')
    .replace(new RegExp(`(<nav class="menu-panel"[\\s\\S]*?)<a href="${self}">`), '$1<a href="' + self + '" aria-current="page">');

  for (const lang of helpLangs) {
    const text = loadHelpText(root, lang);
    const ctx = { root, text, shots, lang, strict };

    // 1) Start page
    {
      const vars = { ...baseVars(lang, 'index', text), metaTitle: text['meta.title'], metaDescription: text['meta.description'] };
      const content = renderTemplate(startTpl, { ...ctx, file: 'pages/start.html', vars });
      emit(lang, 'index', markCurrent(renderTemplate(layout, { ...ctx, file: 'layout.html', vars: { ...vars, content } }), vars.self));
    }

    // 2) Guide pages
    const articles = articlesByLang[lang];
    articles.forEach((a, i) => {
      const { html, toc } = renderArticle(a.body, { lang, shots, root, file: a.file, marked, strict });
      const vars = baseVars(lang, a.slug, text);
      const prev = articles[i - 1], next = articles[i + 1];
      const pagerLink = (x, cls, label) => x
        ? `<a class="pager-link ${cls}" href="${helpUrl(lang, x.slug)}"><span>${label}</span><strong>${x.meta.nav}</strong></a>`
        : '<span></span>';
      const articleVars = {
        ...vars,
        metaTitle: `${a.meta.nav} · ${text['meta.suffix']}`,
        metaDescription: a.meta.description,
        eyebrow: a.meta.eyebrow,
        title: marked.parseInline(a.meta.title),
        nav: a.meta.nav,
        lead: marked.parseInline(a.meta.lead),
        body: html,
        toc: toc.map((t) => `<li><a href="#${t.id}">${t.text}</a></li>`).join(''),
        pager: pagerLink(prev, 'prev', text['article.prev']) + pagerLink(next, 'next', text['article.next']),
      };
      const content = renderTemplate(articleTpl, { ...ctx, file: 'article.html', vars: articleVars });
      emit(lang, a.slug, markCurrent(renderTemplate(layout, { ...ctx, file: 'layout.html', vars: { ...articleVars, content } }), vars.self));
    });
  }
  return { inputs, pages, changed, languages: helpLangs };
}

/** Vite plugin: rebuilds the pages in the dev server whenever a source under help/ changes. */
export function helpPagesPlugin({ root = defaultRoot, strict = false } = {}) {
  const sourceDir = join(root, 'help');
  const isSource = (file) => file.startsWith(sourceDir) && !file.endsWith('index.html') && !file.endsWith('.mjs');
  return {
    name: 'help-pages',
    configureServer(server) {
      server.watcher.add(sourceDir);
      server.watcher.on('change', (file) => {
        if (!isSource(file)) return;
        try {
          // Reload only the docs pages that changed, never the app
          const { changed } = buildHelpPages({ root, strict });
          for (const file of changed) server.ws.send({ type: 'full-reload', path: `/${file}` });
        } catch (err) {
          server.config.logger.error(`[help] ${err.message}`);
        }
      });
    },
  };
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const { inputs } = buildHelpPages();
  console.log('Docs pages built:', Object.values(inputs).map((p) => p.replace(defaultRoot + '/', '')).join(', '));
}

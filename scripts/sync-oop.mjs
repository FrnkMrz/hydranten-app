#!/usr/bin/env node
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync, mkdirSync, copyFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const sourceRepo = resolve(process.env.OOP_REPO_PATH || '../open-object-photos');
const requested = process.argv[2] || 'main';
const commit = execFileSync('git', ['-C', sourceRepo, 'rev-parse', `${requested}^{commit}`], { encoding: 'utf8' }).trim();
const files = [
  ['packages/core/constants.js', 'src/vendor/open-object-photos/core/constants.js'],
  ['packages/core/geo.js', 'src/vendor/open-object-photos/core/geo.js'],
  ['packages/core/heif.js', 'src/vendor/open-object-photos/core/heif.js'],
  ['packages/core/jpeg-exif.js', 'src/vendor/open-object-photos/core/jpeg-exif.js'],
  ['packages/redact/core.js', 'src/vendor/open-object-photos/redact/core.js'],
  ['packages/redact/browser.js', 'src/vendor/open-object-photos/redact/browser.js'],
  ['packages/redact/github.js', 'src/vendor/open-object-photos/redact/github.js'],
  ['packages/redact/heic-decode.js', 'src/vendor/open-object-photos/redact/heic-decode.js'],
  ['packages/reader/index.js', 'src/vendor/open-object-photos/reader/index.js']
];

for (const [source, target] of files) {
  const contents = execFileSync('git', ['-C', sourceRepo, 'show', `${commit}:${source}`]);
  const destination = resolve(root, target);
  mkdirSync(dirname(destination), { recursive: true });
  writeFileSync(destination, contents);
}
const jpegExifPath = resolve(root, 'src/vendor/open-object-photos/core/jpeg-exif.js');
writeFileSync(jpegExifPath, readFileSync(jpegExifPath, 'utf8').replace('  let meta = null;\n', '  let meta;\n'));

const heifSource = resolve(sourceRepo, 'node_modules/libheif-js/libheif-wasm');
const heifTarget = resolve(root, 'src/vendor/open-object-photos/redact/vendor/libheif');
mkdirSync(heifTarget, { recursive: true });
for (const name of ['libheif-bundle.mjs', 'libheif.wasm', 'LICENSE']) {
  copyFileSync(resolve(heifSource, name), resolve(heifTarget, name));
}
const heifBundle = resolve(heifTarget, 'libheif-bundle.mjs');
writeFileSync(heifBundle, `/* eslint-disable -- upstream minified libheif-js browser bundle */\n${readFileSync(heifBundle, 'utf8')}`);

const readmePath = resolve(root, 'src/vendor/open-object-photos/README.md');
const readme = readFileSync(readmePath, 'utf8').replace(/^Source commit: .*$/m, `Source commit: ${commit}`);
writeFileSync(readmePath, readme);
console.log(`Vendored ${files.length} open-object-photos modules from ${commit}.`);

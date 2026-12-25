// Pre-deploy guard: every local asset referenced by the site must exist, and no
// third-party font or CDN runtime origin may be wired in (zero-CDN, self-hosted).
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const SITE_FILES = [
  'index.html',
  'styles/tokens.css',
  'styles/layout.css',
  'src/main.js',
  'src/profile-data.js',
  'src/ui/render-sections.js',
  'src/ui/theme.js',
  'src/ui/interactions.js',
];
const BANNED = [/fonts\.googleapis\.com/, /fonts\.gstatic\.com/, /cdn\.jsdelivr\.net/, /unpkg\.com/];

const errors = [];

for (const rel of SITE_FILES) {
  const file = path.join(ROOT, rel);
  if (!fs.existsSync(file)) {
    errors.push(`missing file: ${rel}`);
    continue;
  }
  const text = fs.readFileSync(file, 'utf8');

  for (const pattern of BANNED) {
    if (pattern.test(text)) errors.push(`${rel}: third-party origin ${pattern}`);
  }

  // href/src="./..." in HTML, url(../assets/...) in CSS, './assets/...' in JS.
  const refs = [
    ...[...text.matchAll(/(?:href|src)="(\.\/[^"]+)"/g)].map((m) => m[1]),
    ...[...text.matchAll(/url\(['"]?(\.\.?\/[^'")]+)['"]?\)/g)].map((m) => m[1]),
    ...[...text.matchAll(/['"](\.\/assets\/[^'"]+)['"]/g)].map((m) => m[1]),
  ];
  for (const ref of new Set(refs)) {
    const baseDir = rel.startsWith('src/') ? ROOT : path.dirname(file);
    const target = path.resolve(baseDir, ref);
    if (!fs.existsSync(target)) errors.push(`${rel}: broken reference ${ref}`);
  }
}

for (const required of [
  '.nojekyll',
  'assets/fonts/lora-OFL.txt',
  'assets/fonts/lora-normal-latin.woff2',
  'assets/fonts/lora-normal-latin-ext.woff2',
  'assets/fonts/lora-normal-vietnamese.woff2',
  'assets/fonts/lora-italic-latin.woff2',
  'assets/fonts/lora-italic-latin-ext.woff2',
  'assets/fonts/lora-italic-vietnamese.woff2',
]) {
  if (!fs.existsSync(path.join(ROOT, required))) errors.push(`missing required file: ${required}`);
}

if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log('asset wiring ok');

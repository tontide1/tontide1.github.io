// Pre-deploy guard: every local asset referenced by the site must exist, and no
// third-party font origin may be wired in (fonts are self-hosted, see DESIGN.md).
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const SITE_FILES = ['index.html', 'styles/tokens.css', 'styles/tui.css', 'styles/layout.css'];
const BANNED = [/fonts\.googleapis\.com/, /fonts\.gstatic\.com/];

const errors = [];

for (const rel of SITE_FILES) {
  const file = path.join(ROOT, rel);
  if (!fs.existsSync(file)) {
    errors.push(`missing file: ${rel}`);
    continue;
  }
  const text = fs.readFileSync(file, 'utf8');

  for (const pattern of BANNED) {
    if (pattern.test(text)) errors.push(`${rel}: third-party font origin ${pattern}`);
  }

  // href/src="./..." in HTML, url(../assets/...) in CSS.
  const refs = [
    ...[...text.matchAll(/(?:href|src)="(\.\/[^"]+)"/g)].map((m) => m[1]),
    ...[...text.matchAll(/url\(['"]?(\.\.?\/[^'")]+)['"]?\)/g)].map((m) => m[1]),
  ];
  for (const ref of new Set(refs)) {
    const target = path.resolve(path.dirname(file), ref);
    if (!fs.existsSync(target)) errors.push(`${rel}: broken reference ${ref}`);
  }
}

for (const required of ['.nojekyll', 'assets/fonts/jetbrains-mono.woff2', 'assets/portrait.webp']) {
  if (!fs.existsSync(path.join(ROOT, required))) errors.push(`missing required file: ${required}`);
}

if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log('asset wiring ok');

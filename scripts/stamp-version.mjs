import fs from 'node:fs';
import path from 'node:path';

const [, , dirArg, version] = process.argv;

if (!dirArg || !version) {
  console.error('usage: node scripts/stamp-version.mjs <site-dir> <version>');
  process.exit(1);
}
if (!/^[0-9A-Za-z._-]+$/.test(version)) {
  console.error(`invalid version: ${version}`);
  process.exit(1);
}

const root = path.resolve(dirArg);
const stampable = new Set(['.css', '.html', '.js']);
const pattern = /\?v=[0-9A-Za-z._-]+/g;
let files = 0;
let replacements = 0;

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const file = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name !== '.git') walk(file);
    } else if (stampable.has(path.extname(entry.name))) {
      const text = fs.readFileSync(file, 'utf8');
      const count = (text.match(pattern) || []).length;
      if (!count) continue;
      fs.writeFileSync(file, text.replace(pattern, `?v=${version}`));
      files += 1;
      replacements += count;
    }
  }
}

walk(root);
if (!replacements) {
  console.error(`no ?v= references found in ${root}`);
  process.exit(1);
}
console.log(`stamped ${replacements} references in ${files} files with v=${version}`);

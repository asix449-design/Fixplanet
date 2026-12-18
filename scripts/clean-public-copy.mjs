// Post-build copy cleanup: licence codes in words, no "(Site asset)",
// localized image credits on RU/PL/LV. See src/lib/public-copy.ts.
import { readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { cleanBuiltPage } from '../src/lib/public-copy.ts';

const root = path.resolve('dist');
let changed = 0;
let seen = 0;
async function walk(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === 'pagefind') continue;
      await walk(full);
    } else if (entry.name.endsWith('.html')) {
      seen += 1;
      const html = await readFile(full, 'utf8');
      let pathname = '/' + path.relative(root, full).split(path.sep).join('/');
      pathname = pathname.replace(/index\.html$/, '');
      const cleaned = cleanBuiltPage(html, pathname);
      if (cleaned !== html) {
        await writeFile(full, cleaned);
        changed += 1;
      }
    }
  }
}
await walk(root);
console.log(`clean-public-copy: ${changed} of ${seen} pages updated`);

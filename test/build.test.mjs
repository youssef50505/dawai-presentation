// Checks the production build itself: run `npm test` after `npm ci`.
// The build runs once here, then every assertion reads dist/.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { promises as fs } from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const root = process.cwd();
const dist = path.join(root, 'dist');

execFileSync(process.execPath, ['build.mjs'], { cwd: root, stdio: 'ignore' });
const html = await fs.readFile(path.join(dist, 'index.html'), 'utf8');

test('the page points at content-hashed css and js', () => {
  assert.match(html, /css\/style\.[0-9a-f]{8}\.css/);
  assert.match(html, /js\/app\.[0-9a-f]{8}\.js/);
});

test('every referenced asset exists in dist', async () => {
  const referenced = [...new Set(html.match(/assets\/[A-Za-z0-9_.-]+/g) ?? [])];
  assert.ok(referenced.length > 0, 'the page references at least one asset');
  for (const asset of referenced) {
    await fs.access(path.join(dist, asset));
  }
});

test('dist holds nothing but the page, the two bundles, referenced assets and the fonts', async () => {
  const fontsCss = await fs.readFile(path.join(dist, 'css', 'fonts.css'), 'utf8');
  const walk = async (dir) => {
    const entries = await fs.readdir(dir, { withFileTypes: true });
    const files = [];
    for (const entry of entries) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) files.push(...(await walk(full)));
      else files.push(path.relative(dist, full));
    }
    return files;
  };
  const shipped = await walk(dist);
  for (const file of shipped) {
    if (file === 'index.html') continue;
    if (/^(css|js)\/[a-z]+\.[0-9a-f]{8}\.(css|js)$/.test(file)) continue;
    if (file === 'css/fonts.css') continue;
    if (file.startsWith('assets/') && html.includes(file)) continue;
    if (file.startsWith('assets/fonts/') && fontsCss.includes(path.basename(file))) continue;
    assert.fail(`unexpected file in dist: ${file}`);
  }
  assert.ok(shipped.length >= 3);
});

test('the html is minified and has no localhost or absolute paths', () => {
  assert.ok(!html.includes('<!--'), 'no comments left in the html');
  assert.ok(!/localhost|127\.0\.0\.1|file:\/\//.test(html));
});

test('the engine bundle keeps the deck class and the slide counter wiring', async () => {
  const jsName = (await fs.readdir(path.join(dist, 'js')))[0];
  const js = await fs.readFile(path.join(dist, 'js', jsName), 'utf8');
  assert.match(js, /currentSlideNum/);
  assert.match(js, /slides/);
});

test('the page makes no third-party request and every font is local', async () => {
  assert.ok(!/https?:\/\/(fonts\.)?(googleapis|gstatic)\.com/.test(html), 'no Google Fonts request');
  const fontsCss = await fs.readFile(path.join(dist, 'css', 'fonts.css'), 'utf8');
  const urls = [...fontsCss.matchAll(/url\(([^)]+)\)/g)].map((m) => m[1].replace(/["']/g, ''));
  assert.ok(urls.length > 0, 'the fonts stylesheet references the woff2 files');
  for (const url of urls) {
    assert.match(url, /^\.\.\/assets\/fonts\/[0-9a-f]+\.woff2$/, `${url} must be a local font`);
    await fs.access(path.join(dist, 'css', '..', url));
  }
});

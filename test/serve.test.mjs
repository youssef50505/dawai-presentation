// Runs the real server against the real build and asks it the questions a
// deploy asks: is it up, does it serve the page, does it serve the fonts with
// the right type, and does it refuse what it should.
import { test, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { spawn, execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import path from 'node:path';

const PORT = 4399;
const base = `http://127.0.0.1:${PORT}`;
let child;

const wait = async (url, attempts = 40) => {
  for (let i = 0; i < attempts; i += 1) {
    try {
      const res = await fetch(url);
      if (res.ok) return res;
    } catch {
      /* not listening yet */
    }
    await new Promise((resolve) => setTimeout(resolve, 100));
  }
  throw new Error(`${url} never answered`);
};

before(async () => {
  // The build test builds dist/, but this file must stand on its own: a server
  // started against an empty dist answers 404 for everything.
  const root = path.join(import.meta.dirname, '..');
  if (!existsSync(path.join(root, 'dist', 'index.html'))) {
    execFileSync(process.execPath, ['build.mjs'], { cwd: root, stdio: 'ignore' });
  }
  child = spawn(process.execPath, ['serve.mjs'], {
    cwd: root,
    env: { ...process.env, PORT: String(PORT) },
    stdio: 'ignore',
  });
  await wait(`${base}/healthz`);
});

after(() => {
  child.kill('SIGTERM');
});

test('healthz answers ok for a load balancer', async () => {
  const res = await fetch(`${base}/healthz`);
  assert.equal(res.status, 200);
  assert.match(await res.text(), /ok/);
});

test('the deck is served as html and cached for revalidation', async () => {
  const res = await fetch(`${base}/`);
  assert.equal(res.status, 200);
  assert.match(res.headers.get('content-type'), /text\/html/);
  assert.equal(res.headers.get('cache-control'), 'no-cache');
  assert.equal(res.headers.get('x-content-type-options'), 'nosniff');
});

test('the html is gzipped for a client that asks', async () => {
  const res = await fetch(`${base}/`, { headers: { 'accept-encoding': 'gzip' } });
  assert.equal(res.headers.get('content-encoding'), 'gzip');
  assert.match(await res.text(), /<html/i);
});

test('the self-hosted font is served with a font type, not octet-stream', async () => {
  const css = await (await fetch(`${base}/css/fonts.css`)).text();
  const font = css.match(/\.\.\/assets\/fonts\/[0-9a-f]+\.woff2/)[0].replace('../', '/');
  const res = await fetch(`${base}${font}`);
  assert.equal(res.status, 200);
  assert.equal(res.headers.get('content-type'), 'font/woff2');
});

test('a missing path is a 404', async () => {
  assert.equal((await fetch(`${base}/nope`)).status, 404);
});

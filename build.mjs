// Production build for the DAWAI deck.
// - CSS and JS are bundled and minified, then renamed with a content hash
// - only the images index.html references are shipped, compressed
// - index.html is rewritten to the hashed files and minified
// Output: dist/
import { build } from 'esbuild';
import { minify } from 'html-minifier-terser';
import sharp from 'sharp';
import { promises as fs } from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const root = process.cwd();
const dist = path.join(root, 'dist');
const rows = [];

const hash = (buf) => crypto.createHash('sha256').update(buf).digest('hex').slice(0, 8);
const kb = (n) => `${(n / 1024).toFixed(1)} kB`;

async function bundle(entry, format, ext) {
  const tmp = path.join(dist, `tmp.${ext}`);
  await build({
    entryPoints: [path.join(root, entry)],
    bundle: true,
    minify: true,
    charset: 'utf8',
    legalComments: 'none',
    ...(format ? { format, target: 'es2022' } : {}),
    outfile: tmp
  });
  const buf = await fs.readFile(tmp);
  const dir = path.dirname(entry);
  const hashed = `${dir}/${path.basename(entry, `.${ext}`)}.${hash(buf)}.${ext}`;
  await fs.mkdir(path.join(dist, dir), { recursive: true });
  await fs.rename(tmp, path.join(dist, hashed));
  rows.push({ file: entry, before: (await fs.stat(path.join(root, entry))).size, after: buf.length });
  return hashed;
}

async function optimizeImage(rel) {
  const from = path.join(root, rel);
  const to = path.join(dist, rel);
  const original = await fs.readFile(from);
  const ext = path.extname(rel).toLowerCase();
  let out = original;
  if (ext === '.png') {
    const squeezed = await sharp(original).png({ compressionLevel: 9, palette: true, quality: 90, effort: 10 }).toBuffer();
    if (squeezed.length < original.length) out = squeezed;
  } else if (ext === '.jpg' || ext === '.jpeg') {
    const squeezed = await sharp(original).jpeg({ quality: 82, mozjpeg: true }).toBuffer();
    if (squeezed.length < original.length) out = squeezed;
  }
  await fs.writeFile(to, out);
  rows.push({ file: rel, before: original.length, after: out.length });
}

async function main() {
  await fs.rm(dist, { recursive: true, force: true });
  await fs.mkdir(dist, { recursive: true });

  const html = await fs.readFile(path.join(root, 'index.html'), 'utf8');
  const cssFile = await bundle('css/style.css', null, 'css');
  const jsFile = await bundle('js/app.js', 'iife', 'js');

  const assets = [...new Set(html.match(/assets\/[A-Za-z0-9_.-]+/g) ?? [])];
  await fs.mkdir(path.join(dist, 'assets'), { recursive: true });
  for (const asset of assets) await optimizeImage(asset);

  // The four typefaces are self-hosted, referenced from css/fonts.css. They ship
  // as they are: the page must not request anything from a third party.
  await fs.cp(path.join(root, 'assets', 'fonts'), path.join(dist, 'assets', 'fonts'), { recursive: true });
  await fs.mkdir(path.join(dist, 'css'), { recursive: true });
  await fs.copyFile(path.join(root, 'css', 'fonts.css'), path.join(dist, 'css', 'fonts.css'));

  const rewritten = html
    .replace(/css\/style\.css(\?v=[\d.]+)?/, cssFile)
    .replace(/js\/app\.js(\?v=[\d.]+)?/, jsFile);
  const outHtml = await minify(rewritten, {
    collapseWhitespace: true,
    removeComments: true,
    minifyCSS: false,
    minifyJS: false
  });
  await fs.writeFile(path.join(dist, 'index.html'), outHtml);
  rows.push({ file: 'index.html', before: Buffer.byteLength(html), after: Buffer.byteLength(outHtml) });

  let before = 0;
  let after = 0;
  console.log('file'.padEnd(34) + 'before'.padStart(12) + 'after'.padStart(12));
  for (const row of rows) {
    before += row.before;
    after += row.after;
    console.log(row.file.padEnd(34) + kb(row.before).padStart(12) + kb(row.after).padStart(12));
  }
  console.log('-'.repeat(58));
  console.log(`${rows.length} files`.padEnd(34) + kb(before).padStart(12) + kb(after).padStart(12));
  console.log(`shipped: ${kb(after)} (${(100 - (after / before) * 100).toFixed(1)}% smaller than the same files in the repo)`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

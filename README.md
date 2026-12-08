<div align="center">

# DAWAI (دوائي) — Executive Pitch Deck

**A twenty-slide pitch deck for DAWAI, a digital medicine distribution and intelligence network for the Egyptian market, built as a static site with its own presentation engine.**

[![CI](https://github.com/youssef50505/dawai-presentation/actions/workflows/ci.yml/badge.svg)](https://github.com/youssef50505/dawai-presentation/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE)
![HTML](https://img.shields.io/badge/HTML5-e34f26)
![CSS](https://img.shields.io/badge/CSS3-1572b6)
![JavaScript](https://img.shields.io/badge/JavaScript-vanilla-f7df1e)

<img src="docs/screenshots/slide-1.png" alt="Slide one of the deck: the DAWAI wordmark, the line about the medicine existing while the information does not, and a phone mockup of the app" width="860">

</div>

## What is this?

The deck argues a single point: in the Egyptian pharma market the medicine usually exists, but the information about where it is does not. DAWAI is proposed as the layer that connects small pharmacies into one network with real-time visibility, and the twenty slides take that from problem to ask.

The narrative, in order:

| # | Slide |
|---|-------|
| 1 | Cover: the thesis and a phone mockup |
| 2 | The three structural failures in the market |
| 3 | Existing alternatives against the DAWAI network |
| 4 | The three unified layers of the network |
| 5 | Material Requirements Planning and FEFO stock rotation |
| 6 | The control tower: early shortage detection |
| 7 | The size of the Egyptian pharmaceutical market |
| 8 | Predictable revenue streams |
| 9 | EDA (Egyptian Drug Authority) compliance |
| 10 | The three ecosystem personas |
| 11 | The nine-box business model canvas |
| 12 | The 4Ps marketing mix |
| 13 | The line the whole deck turns on |
| 14 | Go-to-market: three-stage expansion |
| 15 | Connected platform architecture |
| 16 | Live platform portals |
| 17 | The data flywheel and network moat |
| 18 | The team |
| 19 | Seed capital ask: 100,000 EGP |
| 20 | Thank you |

## What you can learn from it

- **A deck as a small application.** `index.html` holds the twenty slides, `css/style.css` holds the design, and `js/app.js` holds a single `Deck` class that owns the current index, the progress bar, the counter and every panel. No framework, no build step. The code is about 60 KB; the weight in the repository is the slide artwork under `assets/`, which is around 36 MB.
- **The details that make a deck usable in a room.** Arabic speaker notes in a drawer, a thumbnail grid to jump to any slide, a laser pointer overlay for a projector, and a fullscreen mode. These are the things a PDF cannot do.
- **A pitch structure you can reuse.** Problem, alternatives, solution layers, market size, revenue, compliance, personas, business model, marketing, go-to-market, architecture, traction, moat, team, ask. Slide order is the argument, and reading it in order shows why the ask comes last.
- **Shipping a static site with real headers.** `vercel.json` sets immutable caching for `/assets` and adds `X-Content-Type-Options`, `X-Frame-Options` and `X-XSS-Protection` on every route, which is what a static host can do for you if you ask it.

## Tech

HTML5, CSS3 and vanilla JavaScript at runtime: the page loads no framework and no library.

The production build is a small Node toolchain with pinned versions: esbuild 0.28.2 (bundling, minification, content hashes), sharp 0.35.6 (image compression) and html-minifier-terser 7.2.0. None of it is loaded by the browser.

## Run it

```bash
git clone https://github.com/youssef50505/dawai-presentation.git
cd dawai-presentation
python3 -m http.server 8000
# open http://localhost:8000
```

Opening `index.html` directly also works; the local server is just nicer for reloads.

Navigation: the arrow buttons, the arrow keys, or the thumbnail grid. The toolbar has the notes drawer, the laser pointer and fullscreen.

Deploying: see [Build and deploy](#build-and-deploy-production) below for the production build, the container and the exact commands that were run.

## Build and deploy (production)

Everything in this section was run on 2026-12-08 against this commit. The numbers are from that run, not estimates.

Prerequisites: Node.js 22.22.3 or newer (`package.json` declares it in `engines`).

```bash
npm ci                 # build toolchain from package-lock.json
npm run build          # writes dist/
npm test               # 5 checks on the build output
PORT=8080 npm start    # serves dist/ with gzip, immutable caching and /healthz
```

`npm run build` minifies the CSS and JS into content-hashed files, compresses the images the page references, rewrites `index.html` to the hashed names and prints the before/after size of every file:

| File | In the repo | Shipped in `dist/` |
| --- | --- | --- |
| `css/style.css` | 27.9 kB | 20.3 kB, as `style.<hash>.css` |
| `js/app.js` | 23.7 kB | 19.9 kB, as `app.<hash>.js` |
| `index.html` | 86.4 kB | 67.8 kB, rewritten and minified |
| the 7 images the page references | 1118 kB | 219 kB, palette PNG and mozjpeg |
| the 13 self-hosted font files | 300 kB | 300 kB (already woff2) |
| **total** | **1556 kB** | **628 kB (60% smaller)** |

Only the images `index.html` actually references are copied into `dist/`. The other 62 files in `assets/` are referenced nowhere in the page, the stylesheet or the engine, so they stay in the repository but never reach a deploy.

Run proof:

```bash
curl -fsS http://localhost:8080/healthz     # ok
curl -s -o /dev/null -w '%{http_code}' http://localhost:8080/   # 200
```

`npm test` runs eleven checks: six on the build (hashed filenames, every referenced asset present, nothing extra in `dist/`, no comments or localhost left in the HTML, the engine bundle still wires the slide counter, and no third-party request with every font local) and five against the running server (health check, page and its cache header, gzip, the font served as `font/woff2` rather than `application/octet-stream`, and a 404 for a missing path). CI runs `npm ci`, `npm run build` and `npm test` on every push to `main` and every pull request.

`/healthz` is the endpoint a load balancer or container healthcheck should call. `npm start` serves `dist/` with gzip for HTML, CSS and JS, a one-year immutable cache on the hashed bundles, `nosniff` and `X-Frame-Options: DENY`.

The four typefaces are self-hosted in `assets/fonts/` with `css/fonts.css`, so the page makes no request to Google Fonts or to any other third party, and no SRI is needed because nothing is loaded from a CDN. `npm run check`-style enforcement lives in the tests: a build that reintroduces a Google Fonts link fails.

Container (both base images are pinned by tag):

```bash
docker build -t dawai-deck:1.1.0 .
docker run --rm -p 8080:80 dawai-deck:1.1.0
```

The image builds the deck in a `node:22.23.5-alpine3.24` stage and serves it from `nginx:1.31.10-alpine`.

The image builds the deck in a Node stage and serves the output from nginx (`nginx.conf`: gzip, immutable caching for the hashed files, `/healthz`). Docker is not installed on the machine where this was verified, so the container path was not executed there; the npm path above was.

Vercel keeps working unchanged: `vercel.json` still declares the headers, and the output directory can be the repository root or `dist/`.

## Changelog

### 1.1.0

- Removed every pictographic character from the interface: the marker on the 20 speaker-note headings in `js/app.js`, the 8 flow arrows in the page (now typographic arrows, pointing left in the Arabic line) and the 7 check marks, which are now inline SVG with a `.check-icon` rule. A test fails if a font request comes back.
- Self-hosted the four typefaces: 13 woff2 files in `assets/fonts/` and `css/fonts.css`, so the page loads nothing from `fonts.googleapis.com` or `fonts.gstatic.com`. `build.mjs` copies them into `dist/` and `serve.mjs` serves them as `font/woff2`.
- Deleted five byte-identical duplicate images no slide referenced (`image1.png`, `image2.png`, `slide_01_shape_00.png`, `slide_01_shape_01.png`, `slide_01_shape_20.png`), 13.2 MB together.
- Pinned the container base images by tag (`node:22.23.5-alpine3.24`, `nginx:1.31.10-alpine`) instead of the moving `-alpine` tags.
- Added `.env.example` with the one variable `serve.mjs` reads.
- Tests: 5 to 11, adding the third-party/font check and a suite that runs the real server against the real build.

## Project layout

```
index.html          the twenty slides, the notes drawer and the thumbnail grid
css/style.css       layout, ambient background, slide transitions
js/app.js           the deck engine: navigation, progress, notes, laser, fullscreen
assets/             screenshots, diagrams, the phone mockup and the logos
vercel.json         static deploy config and security headers
build.mjs           the production build: minify, hash, compress, rewrite
serve.mjs           zero-dependency static server with gzip and /healthz
Dockerfile          Node build stage, then nginx serving dist/
nginx.conf          gzip, cache headers, /healthz
docs/screenshots/   the screenshot above
```

## Note on the content

The deck is written in English with Arabic speaker notes, since that is how it would be presented. The market figures, the compliance requirements and the ask belong to the proposal itself; if any of them change, the slides that carry them are 2, 7, 9 and 19.

## Author

Youssef Hassan

## License

MIT. See [LICENSE](LICENSE).

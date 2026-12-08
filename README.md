<div align="center">

# DAWAI (دوائي) — Executive Pitch Deck

**A twenty-slide pitch deck for DAWAI, a digital medicine distribution and intelligence network for the Egyptian market, built as a static site with its own presentation engine.**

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

HTML5, CSS3 and vanilla JavaScript. Google Fonts for the type. No dependencies, no bundler, no framework.

## Run it

```bash
git clone https://github.com/youssef50505/dawai-presentation.git
cd dawai-presentation
python3 -m http.server 8000
# open http://localhost:8000
```

Opening `index.html` directly also works; the local server is just nicer for reloads.

Navigation: the arrow buttons, the arrow keys, or the thumbnail grid. The toolbar has the notes drawer, the laser pointer and fullscreen.

Deploying: the repository is ready for Vercel as a static site, with the headers above already declared in `vercel.json`.

## Project layout

```
index.html          the twenty slides, the notes drawer and the thumbnail grid
css/style.css       layout, ambient background, slide transitions
js/app.js           the deck engine: navigation, progress, notes, laser, fullscreen
assets/             screenshots, diagrams, the phone mockup and the logos
vercel.json         static deploy config and security headers
docs/screenshots/   the screenshot above
```

## Note on the content

The deck is written in English with Arabic speaker notes, since that is how it would be presented. The market figures, the compliance requirements and the ask belong to the proposal itself; if any of them change, the slides that carry them are 2, 7, 9 and 19.

## Author

Youssef Hassan

## License

MIT. See [LICENSE](LICENSE).

# Nazim Background Studio

An early-stage open-source, API-free procedural background generator for designers, educators and small creative teams. It runs in a modern browser and uses Canvas 2D to create backgrounds from a reproducible random seed.

![Seven example procedural styles](examples/style-gallery.png)

## Features in v0.1.0
- Seven selectable visual styles: abstract, luxury, product stage, technology, corporate, texture and nature.
- Five configurable palettes and style defaults.
- Generate 4–200 low-resolution previews per batch without typing a prompt.
- Download each design as a PNG at a 1920, 2560 or 3840 pixel long edge.
- Landscape, portrait, square and 4:3 output.
- Repeat a batch with its seed; export a JSON manifest of settings and variation seeds.
- No API key, login, external image assets or runtime dependencies. All design rendering is local.

## Quick start

Open `demo.html` directly in a modern browser for the standalone demo (no server required). The source version below is recommended for development.
Clone or download this repository. In its root folder, run:

```sh
python3 -m http.server 8000
```

Open http://localhost:8000 in a modern browser. On Windows, use `py -m http.server 8000` if Python is installed under that command.

Alternatively, publish the project with GitHub Pages: Settings → Pages → Deploy from a branch → main → / (root). Once deployment finishes, open the URL GitHub displays. No build step is needed.

Choose a style, palette, aspect ratio, resolution and batch size. Press **Generate backgrounds**. Click **PNG** on any result for a full-resolution download. To recreate a batch, use the original batch seed and the same settings.

## Tests

With Node.js 20 or newer installed, run `npm test`. The tests cover seed determinism, unique batch seeds, dimension validation and all style/palette combinations. All four unit tests passed locally. An additional native Canvas smoke check rendered all 42 style/palette combinations and checked deterministic PNG bytes, and validated a 3840 × 2160 PNG. Browser end-to-end testing was not completed because the local Chromium executable was unavailable.

## Architecture

- `src/engine.js`: deterministic PRNG, dimension calculations, batch seed generation and Canvas 2D renderers.
- `src/app.js`: controls, progressive gallery rendering, downloads and seed manifests.
- `src/styles.css`: responsive, keyboard-accessible interface.
- `tests/`: dependency-free unit tests.

## Limitations and roadmap

This is a first release, not a full AI or 3D rendering platform. The seven styles are illustrative procedural art, not photorealistic materials. Export is individual PNG, not ZIP; thumbnails approximate the full-size result, especially grain and texture. Different seeds don't guarantee visual uniqueness. There is no perceptual duplicate detection, smart quality scoring, automatic stock metadata or external API integration yet.

Planned: visual regression tests, faster worker rendering, accessibility reviews, batch ZIP export, visual duplicate detection, improved 3D-like materials and community-contributed rendering presets.

## Contributing

Issues and pull requests are welcome after publication. Please include a seed, style, palette, browser and expected/actual behavior for rendering bugs. For new presets, include representative screenshots and deterministic rendering tests. See CONTRIBUTING.md.

## Project status

Initial implementation. No public adoption, download counts, contributor counts, external dependencies or production use are claimed. Metrics should be updated only when measured.

MIT licensed. No affiliation with Anthropic or OpenAI. Users are responsible for checking the requirements of any marketplace before uploading generated content.

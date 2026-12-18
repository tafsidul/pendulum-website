# Pendulum — Interactive 3D Swinging-Logo Hero

An interactive full-viewport hero website where a glossy 3D beveled logo tile hangs on a cord and swings across bold display typography, dynamically wiping questions into your brand's answer in real time.

## Features

- **Zero-Dependency WebGL 3D Tile**: Procedural beveled rounded-square tile with a 3D eyelet torus, ACES studio clearcoat shading, soft cast drop shadow, and automatic 2D Canvas fallback.
- **Cord-Wipe Headline & Dual-Tone Background Reveal**: Exact Sutherland–Hodgman half-plane CSS `clip-path` locked to the swinging cord angle, with optional two-tone background wipe mode.
- **Grab & Throw Physics**: Grab the 3D tile with mouse or touch, scrub the cord live across the headline, and throw it with angular momentum and 3D spin.
- **8 Built-in Industry Presets**: Agency, Coffee, Fashion, Gifts, Fitness, Bakery, Software, and Pets.
- **Live Customise Drawer & Export**: Edit brand name, copy, questions, colors, Colour Wipe mode, display fonts, custom tile letters or uploaded logo image, swing speed, tile size, and export a standalone customized `.html` file.

## Project Structure

- `index.html` — Semantic markup, display font imports, preset switcher, customiser drawer, and contact modal
- `styles.css` — Responsive Vanilla CSS design system and adaptive contrast tokens
- `pendulum-3d.js` — WebGL 3D tile geometry, studio shader, and synchronized 2D cord/shadow renderer
- `app.js` — Pendulum physics, drag-and-throw interaction, cord-wipe engine, presets, customiser, and HTML exporter

## Run Locally

No build step or dependencies required — serve the directory with any static file server:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

# tontide1.github.io

Personal portfolio built with zero-build Vanilla ES Modules, `three@0.169.0` WebGL2 shaders adapted from [`yusen-dev/living-ascii`](https://github.com/yusen-dev/living-ascii), and a **Nord Night** Pure TUI design system inspired by [`tontide1/nord-night-theme`](https://github.com/tontide1/nord-night-theme).

## Features

- **Live WebGL `living-ascii` Hero**: Renders `assets/grass.png` as swaying 7-segment strands turned into 5x7 oriented stroke glyphs in real time, with:
  - `[MODE: ASCII | FLOW]` toggle (`M` key)
  - `[PALETTE: NORD | SUN]` smooth shader grade transition (`P` key)
  - `[STATE: RUN | PAUSE]` toggle (`Space` key), plus automatic pause when scrolled offscreen or tab is hidden
  - Smooth cursor breeze interaction on desktop
- **Pure TUI & Kinetic Terminal UI**: Box-drawing `.tui-box` cards, responsive ASCII section banners, scroll-triggered ASCII scramble/decode reveals, and animated ASCII architecture diagrams on featured project cards.
- **Single-File CV Configuration**: All personal details, links, experience, education, publications, awards, skills, and projects live in [`src/profile-data.js`](./src/profile-data.js).

## Customizing Your CV

1. Open `src/profile-data.js` and update `fullName`, `email`, `phone`, `linkedin`, `cvUrl`, `education`, `experience`, `publications`, and `awards`.
2. To render your own photo as an ASCII portrait in `01 // ABOUT`, place your image in `assets/avatar.jpg` and set `avatarUrl: './assets/avatar.jpg'` in `src/profile-data.js`.

## Local Preview

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

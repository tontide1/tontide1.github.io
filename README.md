# tontide1.github.io

Personal portfolio built with zero-build Vanilla ES Modules, a **living-ascii** WebGL2 hero (`three@0.169.0` via CDN importmap), and a **Nord Night** Pure TUI design system. Served as static files by GitHub Pages; no bundler, no build step, no install.

## Features

- **Live WebGL2 `living-ascii` hero**: renders `assets/grass.png` as swaying 7-segment strands converted into `5x7` oriented stroke glyphs in real time, with:
  - `[MODE: ASCII | FLOW]` toggle (`M` key)
  - `[PALETTE: NORD | SUN]` shader grade transition (`P` key)
  - `[STATE: RUN | PAUSE]` toggle (`Space` key), plus automatic pause when the hero scrolls out of view or the tab is hidden
  - Smooth cursor breeze on desktop; reduced buffer resolution and strand density below `900px` viewport width
- **Pure TUI chrome and kinetic motion**: `.tui-box` box-drawing cards, responsive ASCII section banners, scroll-in scramble/decode reveals, 2-frame ASCII diagrams on hovered project cards, scroll-spy navbar, and 1-click `[ COPY_EMAIL ]`.
- **ASCII portrait** in `01 // ABOUT`: procedural Nord Night bust with a `[STYLE: FROST | MATRIX]` toggle, or your own photo converted through a luminance ramp.
- **Single-file CV configuration**: all personal details, links, experience, education, publications, awards, skills, open-source repos, and projects live in [`src/profile-data.js`](./src/profile-data.js).

## Tech Stack

- Vanilla ES Modules, no framework, no bundler
- `three@0.169.0` WebGL2 (`ASCII` stroke shader, `FLOW` graded shader) loaded from a CDN importmap
- Hand-written CSS (`styles/tokens.css`, `layout.css`, `tui.css`)
- Self-hosted variable fonts: `JetBrains Mono` (`100..800`, full box-drawing/block/arrow coverage) and `Space Grotesk` (`300..700`, latin + latin-ext + vietnamese) in `assets/fonts/`, SIL OFL 1.1
- GitHub Pages hosting (`main` branch, `.nojekyll`)

## Customizing Your CV

1. Open `src/profile-data.js` and update `fullName`, `email`, `phone`, `linkedin`, `cvUrl`, `education`, `experience`, `publications`, `awards`, `openSource`, and `projects`.
2. To render your own photo as the ASCII portrait in `01 // ABOUT`, place the image at `assets/avatar.jpg` and set `avatarUrl: './assets/avatar.jpg'`.
3. To receive contact-form messages, set `formspreeEndpoint`; leaving it empty falls back to a prefilled `mailto:` draft.

## Local Preview

```bash
python3 -m http.server 8123 --bind 127.0.0.1
```

Then open `http://127.0.0.1:8123`.

## License

Own code: MIT. Third-party MIT notices, including the `living-ascii` shader source and `assets/grass.png`, are collected in [`LICENSE`](./LICENSE). The bundled fonts are SIL OFL 1.1; their license texts sit next to the binaries in `assets/fonts/`.

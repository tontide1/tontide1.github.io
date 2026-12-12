# AGENTS.md

Zero-build static portfolio for GitHub Pages (`index.html` + Vanilla ESM + CDN `three@0.169.0` importmap). Ship static files directly on `main` with zero bundler or build step.

## Branch Pointers

- **UI design, layout, CSS, palette, typography, ASCII art, motion**: read [`DESIGN.md`](./DESIGN.md) before editing `index.html`, `styles/`, `src/ui/`, or shader visuals.
- **CV, bio, links, projects, skills**: edit `src/profile-data.js` (single source of truth rendered by `src/ui/render-sections.js`).
- **Hero WebGL2 `living-ascii` engine & HUD**: read `src/ascii/hero-controller.js`, `field.js`, `ascii.js`, `font5x7.js`, `post.js`, `maps.js`.
- **ASCII portrait & kinetic interactions**: read `src/ui/ascii-portrait.js` and `src/ui/kinetic-tui.js`.
- **TUI box chrome, buttons, tags, banners**: read `styles/tui.css`.

## Structure

`index.html` holds the shell (navbar, hero, 9 section skeletons `01..09`, statusline footer) and loads `src/main.js`, which renders sections, mounts the portrait, wires interactions, then boots the hero. No build output, no dependencies to install: every asset is a static file next to `index.html`.

## Technical Invariants

- **Relative paths**: write `./assets/...`, `./src/...`, `./styles/...` everywhere so local servers and GitHub Pages subpaths resolve identically.
- **Lossless source texture**: keep `assets/grass.png` (and any Hero source image) lossless PNG; `deriveMaps()` in `src/ascii/maps.js` computes a 1px structure tensor that lossy 8x8 compression blocks corrupt.
- **GLSL safety (`src/ascii/`)**: clamp varyings to `[0.0, 1.0]` before `pow()`, guard `atan(y, x)` near zero length, keep periodic wind noise (`pfbm`) integer-periodic over `uT`, and route pointer breeze through localized `uCursor` deflection + damped `uWind` (`<= ±7°`).
- **Attribution lives only in `LICENSE`**: the third-party MIT notices (including `living-ascii` and `assets/grass.png`) stay there. Do not add credit chips to the HUD or footer, and do not re-add attribution comments in `src/`.
- **Minimal chrome**: the hero HUD carries telemetry plus the three `MODE`/`PALETTE`/`STATE` toggles only; the footer statusline stays `NORMAL` + `main` + copyright + `[ ^ TOP ]`. Nothing else in either bar without a design revision.
- **No horizontal overflow**: `.tui-box` keeps `min-width: 0` so grid tracks never grow past their column, and box labels truncate with ellipsis instead of pushing the right `│` wall.
- **Self-hosted fonts**: families live in `assets/fonts/` as variable WOFF2 and are declared in `styles/tokens.css`. Do not add Google Fonts links or preconnects; keep the `*-OFL.txt` notices with the binaries and keep the mono face's `U+2500..259F` coverage so ASCII diagrams never fall back to a system font.

## Verification

Run before committing:

1. **Syntax**: `for f in src/*.js src/ui/*.js src/ascii/*.js; do node --check "$f" || exit 1; done`
2. **Diagram alignment**: `node -e "import('./src/profile-data.js').then(({PROFILE_DATA})=>{for(const p of PROFILE_DATA.projects)for(const f of p.asciiFrames)for(const l of f){if([...l].length!==44)throw Error(p.id);for(const c of l){const k=c.codePointAt(0);if(!((k>=0x20&&k<=0x7e)||(k>=0x2500&&k<=0x259f)))throw Error(p.id+':'+c)}}})"`
3. **Asset wiring**: `node scripts/verify-assets.mjs` (fails on broken `./assets` references, a missing font binary, or any third-party font origin).
4. **Browser (for UI/CSS/WebGL edits)**: serve via `python3 -m http.server 8123 --bind 127.0.0.1` and verify in headless Chromium (`1440x900` and `390x844`, plus `320x720` after CSS/box-chrome changes) zero console errors, `window.livingAscii.getState().strandCount > 0`, `innerWidth === document.documentElement.clientWidth`, and `document.documentElement.scrollWidth <= innerWidth`. (Should use playwright cli + skill agents for playwright cli)

Steps 1-3 run in CI (`.github/workflows/deploy.yml` job `verify`) on every push to `main`; a green `verify` gates the Pages deploy job.

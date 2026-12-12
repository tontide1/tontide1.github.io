# DESIGN.md

Authoritative UI/UX defaults for `tontide1.github.io`. Every visual change preserves this aesthetic contract unless the user explicitly revises it.

## Aesthetic Contract: Nord Night Pure TUI + Living ASCII

- **Frame**: Single-page `1140px` editorial portfolio (`Navbar`, `Hero`, 9 indexed sections `01..09`, `Statusline Footer`) rendered as a kinetic terminal interface.
- **Dark-only & sharp geometry**: `0px` border-radius across all cards, buttons, inputs, and tags.
- **Zero visible scrollbars**: keep `scrollbar-width: none`, `-ms-overflow-style: none`, and `*::-webkit-scrollbar { display: none; width: 0; height: 0; }` active on `html, body, *` in `styles/layout.css` while preserving wheel, touch, and keyboard scrolling.

## Palette & Contrast (`styles/tokens.css`)

Tokens derive from `tontide1`'s Omarchy themes — `nord-night` (default) and `frost-storm` (`html[data-theme="frost-storm"]`), synchronized via `[THEME: NORD NIGHT | FROST STORM]` in the Navbar, `[STYLE: NORD NIGHT | FROST STORM]` in `PORTRAIT.ASC`, and `uTheme` in Hero WebGL2:

- **Surfaces**: `--bg-void` (`#0f0f14`, Hero night base, navbar/footer bars, `<pre>` stages) -> `--bg-main` (`#1a1b26`, page background) -> `--bg-panel` (`#16161e`, resting `.tui-box`) -> `--bg-surface` (`#24283b`, hovered/focused `.tui-box`).
- **Accents**: `--accent-frost` (`#88c0d0`, primary interactive borders, labels, primary CTA), `--accent-cyan` (`#8fbcbb`, subtitles & prompt operators), `--accent-green` (`#a3be8c`, online/live badges & shell prompts), `--accent-blue` (`#7aa2f7`, paths & highlight glints).
- **Contrast boundary**: set readable prose and metadata in `--text-bright`, `--text-primary`, `--text-secondary`, or `--accent-frost` (WCAG AA >= 4.5:1). Reserve `--border-subtle` (`#313852`) and `--border-muted` (`#4c566a`) exclusively for box-drawing borders and decorative dividers.

## Typography Pairing

- **`--font-mono` (`JetBrains Mono`, variable `100..800`)**: all TUI chrome, ASCII section banners, project ASCII diagrams, ASCII portrait, navbar, HUD, headings, metadata, `[ ACTION ]` buttons, and `[Tag]` chips.
- **`--font-sans` (`Space Grotesk`, variable `300..700`)**: multi-line prose paragraphs and CV bullet descriptions inside `.tui-box-body` for comfortable long-form reading.
- **Self-hosted, zero third-party font origin**: every family is a variable WOFF2 in `assets/fonts/`, declared with `@font-face` in `styles/tokens.css`, and `index.html` preloads only the mono file. No `fonts.googleapis.com`/`fonts.gstatic.com` links or preconnects; the `*-OFL.txt` notices ship next to the binaries.
- **Mono coverage is load-bearing**: the mono face carries `U+2500..259F` (box drawing, block elements), arrows, and math symbols, so the `44`-column ASCII diagrams and box glyphs never fall back to a system font. The sans face ships latin, latin-ext, and vietnamese slices split by `unicode-range`.

## Hero `living-ascii` Backdrop (`src/ascii/`)

- **Unobstructed full-bleed `100svh` canvas**: keep the Hero free of circular avatars (the portrait lives in the `01 // ABOUT` panel). Use a localized dark scrim behind Hero copy and a bottom gradient melting `#0f0f14` into `--bg-main` (`#1a1b26`).
- **Nord Night Moonlit Meadow default**: boot with `palette = 'nord'` (`uPalette = 1.0`) and `mode = 'ascii'`, exposing `[MODE: ASCII | FLOW]` (`M`), `[PALETTE: NORD | SUN]` (`P`), and `[STATE: RUN | PAUSE]` (`Space`) in the bottom HUD. Keyboard shortcuts are ignored while an input, textarea, or button has focus.
- **HUD content**: one telemetry readout (`WxH · strands · wind deg · fps|paused`) and those three toggles, nothing else. No credit chip, no third-party branding, no extra status tokens.
- **Crisp `5x7` glyphs & GPU budget**: render `<canvas>` with `image-rendering: pixelated`, cap internal buffer resolution/strand density adaptively on mobile (`< 900px`: shorter buffer edge, `0.45` density, `2` MSAA samples vs `0.82` / `4` on desktop), and pause the WebGL loop whenever Hero leaves the viewport or the tab hides.

## Pure TUI Components & ASCII Alignment

- **`.tui-box` 4-corner alignment (`styles/tui.css`)**: form all 4 corners using `1px` CSS geometric borders (`.tui-box-top .tui-corner` + `.tui-box-body`) so top, side, and bottom lines meet at exact 90° pixel intersections at every zoom level. Keep `.tui-corner` text `font-size: 0` and hover `box-shadow` limited to soft drop shadows without outer `1px` rings.
- **Box labels never break the frame**: `.tui-box` keeps `min-width: 0` (grid items must not be floored at min-content) and `.tui-box-label` truncates with `min-width: 0` + `text-overflow: ellipsis` + `nowrap`, so a long repo title ellipsizes while the right `│`/`─┐` stay on the frame edge.
- **ASCII portrait (`src/ui/ascii-portrait.js`)**: the `01 // ABOUT` panel renders the lossless `./assets/portrait.webp` artwork on `<canvas>` in `Nord Night` mode, switches to a calibrated `Frost Storm` color grade when `html[data-theme="frost-storm"]` is active (via `[STYLE: NORD NIGHT | FROST STORM]` or Navbar `[THEME]`), and a non-empty `avatarUrl` in `src/profile-data.js` replaces it with the photo converted through a ` .:-=+*#%@` luminance ramp.
- **Bracket controls**: label buttons in uppercase monospace brackets (`[ GET_IN_TOUCH -> ]`, `[ COPY_EMAIL ]`) that invert to `--accent-frost` fill with `--bg-void` text on hover/focus.
- **Project ASCII diagrams (`asciiFrames` in `src/profile-data.js`)**: open every featured project card with a `44`-code-point-wide multi-frame `<pre>` architecture/TUI diagram using strictly `JetBrains Mono` `1ch` characters (`0x20..0x7E` and `U+2500..259F`) so right-hand `│` walls never drift.
- **Statusline footer**: a `NORMAL` mode chip followed by `main`, then copyright and `[ ^ TOP ]`. No encoding, theme, or engine tokens — the bar stays a two-item status readout.

## Kinetic Motion & Responsive Breakpoints

- **60fps terminal micro-motions**: Hero typed-role loop, one-shot ASCII scramble/decode on `.section-title` scroll-in, 2-frame hover cycling on `.project-ascii-stage`, and blinking block cursor `█` — all disabled or static when `prefers-reduced-motion: reduce` matches (CSS media query in `styles/tui.css`, `matchMedia` guards in `src/ui/kinetic-tui.js` and `src/ascii/hero-controller.js`).
- **Breakpoints**: collapse navbar links into `[ ≡ MENU ]` drawer at `<= 1120px`; stack 2-column grids (`About`, `Projects`, `Open Source`, `Skills`, `Contact`) to 1 column at `<= 860px`; scale `.ascii-banner` and `.project-ascii-stage pre` with `clamp()` so `320px` and `390px` viewports have zero horizontal overflow.

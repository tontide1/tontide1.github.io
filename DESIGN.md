# DESIGN.md

Authoritative UI/UX defaults for `tontide1.github.io`. Every visual change preserves this aesthetic contract unless the user explicitly revises it.

## Aesthetic Contract: Nord Night Pure TUI + Living ASCII

- **Frame**: Single-page `1140px` editorial portfolio (`Navbar`, `Hero`, 9 indexed sections `01..09`, `Statusline Footer`) rendered as a kinetic terminal interface.
- **Dark-only & sharp geometry**: `0px` border-radius across all cards, buttons, inputs, and tags.
- **Zero visible scrollbars**: keep `scrollbar-width: none`, `-ms-overflow-style: none`, and `*::-webkit-scrollbar { display: none; width: 0; height: 0; }` active on `html, body, *` in `styles/layout.css` while preserving wheel, touch, and keyboard scrolling.

## Palette & Contrast (`styles/tokens.css`)

Tokens derive from `tontide1/nord-night-theme`:

- **Surfaces**: `--bg-void` (`#0f0f14`, Hero night base, navbar/footer bars, `<pre>` stages) -> `--bg-main` (`#1a1b26`, page background) -> `--bg-panel` (`#16161e`, resting `.tui-box`) -> `--bg-surface` (`#24283b`, hovered/focused `.tui-box`).
- **Accents**: `--accent-frost` (`#88c0d0`, primary interactive borders, labels, primary CTA), `--accent-cyan` (`#8fbcbb`, subtitles & prompt operators), `--accent-green` (`#a3be8c`, online/live badges & shell prompts), `--accent-blue` (`#7aa2f7`, paths & highlight glints).
- **Contrast boundary**: set readable prose and metadata in `--text-bright`, `--text-primary`, `--text-secondary`, or `--accent-frost` (WCAG AA >= 4.5:1). Reserve `--border-subtle` (`#313852`) and `--border-muted` (`#4c566a`) exclusively for box-drawing borders and decorative dividers.

## Typography Pairing

- **`--font-mono` (`JetBrains Mono`)**: all TUI chrome, ASCII section banners, project ASCII diagrams, ASCII portrait, navbar, HUD, headings, metadata, `[ ACTION ]` buttons, and `[Tag]` chips.
- **`--font-sans` (`Inter`)**: multi-line prose paragraphs and CV bullet descriptions inside `.tui-box-body` for comfortable long-form reading.

## Hero `living-ascii` Backdrop (`src/ascii/`)

- **Unobstructed full-bleed `100svh` canvas**: keep the Hero free of circular avatars (the portrait lives as `PORTRAIT.ASC` in `01 // ABOUT`). Use a localized dark scrim behind Hero copy and a bottom gradient melting `#0f0f14` into `--bg-main` (`#1a1b26`).
- **Nord Night Moonlit Meadow default**: boot with `palette = 'nord'` (`uPalette = 1.0`) and `mode = 'ascii'`, exposing `[MODE: ASCII | FLOW]`, `[PALETTE: NORD | SUN]`, and `[STATE: RUN | PAUSE]` in the bottom HUD.
- **Crisp `5x7` glyphs & GPU budget**: render `<canvas>` with `image-rendering: pixelated`, cap internal buffer resolution/strand density adaptively on mobile (`< 900px`), and pause the WebGL loop whenever Hero leaves the viewport or the tab hides.

## Pure TUI Components & ASCII Alignment

- **`.tui-box` 4-corner alignment (`styles/tui.css`)**: form all 4 corners using `1px` CSS geometric borders (`.tui-box-top .tui-corner` + `.tui-box-body`) so top, side, and bottom lines meet at exact 90° pixel intersections at every zoom level. Keep `.tui-corner` text `font-size: 0` and hover `box-shadow` limited to soft drop shadows without outer `1px` rings.
- **Bracket controls**: label buttons in uppercase monospace brackets (`[ GET_IN_TOUCH -> ]`, `[ COPY_EMAIL ]`) that invert to `--accent-frost` fill with `--bg-void` text on hover/focus.
- **Project ASCII diagrams (`asciiFrames` in `src/profile-data.js`)**: open every featured project card with a `44`-code-point-wide multi-frame `<pre>` architecture/TUI diagram using strictly `JetBrains Mono` `1ch` characters (`0x20..0x7E` and `U+2500..259F`) so right-hand `│` walls never drift.

## Kinetic Motion & Responsive Breakpoints

- **60fps terminal micro-motions**: Hero typed-role loop, one-shot ASCII scramble/decode on `.section-title` scroll-in, 2-frame hover cycling on `.project-ascii-stage`, and blinking block cursor `█` — all disabled or static when `prefers-reduced-motion: reduce` matches.
- **Breakpoints**: collapse navbar links into `[ ≡ MENU ]` drawer at `<= 1024px`; stack 2-column grids (`About`, `Projects`, `Open Source`, `Skills`, `Contact`) to 1 column at `<= 860px`; scale `.ascii-banner` and `.project-ascii-stage pre` with `clamp()` so `390px` viewports have zero horizontal overflow.

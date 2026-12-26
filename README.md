# tontide1.github.io

Personal portfolio built with zero-build Vanilla ES Modules and hand-written CSS. Served as static files by GitHub Pages: no bundler, no CDN runtime scripts, no build step, no install.

## Features

- **Academic portfolio layout**: fixed translucent navbar, centered hero with circular avatar and typed role, centered section titles with a short underline, white rounded cards with soft shadows, two-column project grid, pill skill tags, centered contact form, and dark navy footer.
- **Two themes**: light default (`#F8FAFC` paper, `#0F172A` ink) and Frost Storm dark, toggled from the navbar (`dark mode` / `light mode`) with the choice stored in `localStorage` and `prefers-color-scheme` used on first visit.
- **Interactions**: typed role with a/an article, smooth anchor scrolling, section fade-in and hero parallax, mobile hamburger menu, copy-email button, and a contact form that uses Formspree when configured or falls back to a `mailto:` draft. All motion respects `prefers-reduced-motion`.
- **Single-file CV configuration**: personal details, links, experience, education, publications, awards, skills, and projects live in [`src/profile-data.js`](./src/profile-data.js).

## Tech Stack

- Vanilla ES Modules, no framework, no bundler
- Pure view layer (`src/ui/hero-view.js`, `src/ui/portfolio-view.js`) with a thin DOM commit adapter (`src/ui/render-sections.js`)
- Hand-written CSS (`styles/tokens.css` for tokens and fonts, `styles/layout.css` for layout and components)
- Self-hosted variable fonts `Geist` (normal + italic) and `Geist Mono` in `assets/fonts/`, SIL OFL 1.1, full Vietnamese coverage; inline SVG icons
- GitHub Pages hosting (`main` branch, `.nojekyll`)

## Customizing Your CV

1. Open `src/profile-data.js` and update `fullName`, `email`, `phone`, `linkedin`, `cvUrl`, `education`, `experience`, `publications`, `awards`, and `projects`.
2. To show a photo in the hero avatar circle, place it in `assets/` and set `avatarUrl: './assets/your-photo.jpg'`; leaving it empty shows a serif monogram.
3. To give a project card a cover image, add `imageUrl: './assets/project.png'` to that project object.
4. To attach papers, certificates, posters, or slides to a publication, add `links: [{ label: 'Paper (PDF)', url: './assets/publications/paper.pdf' }]`; each label renders as a link in the Publications section.
5. Set `formspreeEndpoint` to receive contact-form messages; leaving it empty falls back to a prefilled `mailto:` draft.

## Tests

```bash
node --test tests/*.test.mjs
```

## Local Preview

```bash
python3 -m http.server 8123 --bind 127.0.0.1
```

Then open `http://127.0.0.1:8123`.

## License

Own code: MIT. The bundled Geist and Geist Mono fonts are SIL OFL 1.1; their license text sits next to the binaries in `assets/fonts/geist-OFL.txt`. See [`LICENSE`](./LICENSE).

# EzRubik

A static site that teaches you to solve a 3×3 Rubik's cube: an interactive 3D cube, a beginner guide that reads your cube and shows the next move, the basics (pieces, colours, notation), the story of the cube and a glossary. English and Tiếng Việt.

Live at https://hiyo41.github.io/EzRubik/ (GitHub Pages).

Pages: `index.html` is the guide; `studio.html` is the stand-alone simulator (phone-friendly).

## Run locally

No build step. Serve the folder with any static server:

```
python -m http.server 8080
```

then open http://localhost:8080.

## Tests

```
node --test test/
```

## Layout

- `index.html`, `assets/` — page, styles, fonts
- `src/cube.js`, `src/solve.js`, `src/session.js` — cube model, beginner-method solver and shared session state (pure JS, tested)
- `src/fast.js` — two-phase (Kociemba) solver behind the Studio's "Solve it for me": about 20 moves from any position; its tables are built in idle moments after the page loads
- `src/view.js` — three.js viewer
- `src/i18n/` — English and Vietnamese copy

## Fonts

Satoshi and Clash Display are from [Fontshare](https://www.fontshare.com) (Indian Type Foundry). They do not contain Vietnamese glyphs, so Vietnamese text uses Be Vietnam Pro (SIL Open Font License).

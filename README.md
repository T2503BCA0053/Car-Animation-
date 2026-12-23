# New Year Car Animation

A dependency-free, responsive front-end animation celebrating the transition from 2025 to 2026. A CSS-built car, moving road and fireworks are paired with an accessible pause button.

## Run
Open `index.html` directly or run `python -m http.server 8000` in the project directory, then visit http://localhost:8000.

## What changed
- Replaced missing stylesheet/video references with local, authored CSS artwork. No missing or unlicensed video is redistributed.
- Responsive layout, keyboard focus, zoom support and OS reduced-motion setting.
- Preserved the static GitHub Pages workflow and disabled the redundant Jekyll deployment in this working copy; it is under `docs/` for reference.
- Local files only; no external dependencies.

## Structure
`index.html` (scene), `style.css` (animation and visual layout), `app.js` (pause/resume). Based on the original public repository at https://github.com/T2503BCA0053/Car-Animation-.

## Portfolio description
Responsive New Year greeting with CSS car, fireworks, a year-transition animation and accessible motion controls.

## Notes
The old video was not present in the original Git tree. This update intentionally uses CSS instead. No live GitHub changes or deployment were made. Repository had no explicit general project license at the checked revision; confirm reuse terms with the owner.

## Tests
`node --test tests/*.test.js` validates the JavaScript pause/resume control and reduced-motion state using a simulated DOM. See QA.md for real-browser testing limits.

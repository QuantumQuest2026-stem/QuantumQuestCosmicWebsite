# Quantum Quest — Cosmic Explorer

An advanced-level school/college front-end project with a futuristic space theme.

## Features
- Responsive cosmic-themed landing page and navigation
- Animated starfield and CSS planet illustration
- Searchable and filterable Solar System catalogue
- Planet detail dialog with educational facts
- Mission acceptance tracker with browser local storage
- Five-question astronomy quiz with explanations and best-score saving
- Mobile navigation and reduced-motion support

## Run locally
1. Extract the ZIP file.
2. Keep the `index.html`, `css` and `js` folders together.
3. Open `index.html` in a modern browser.
4. For a development workflow, open the folder in VS Code and use the Live Server extension.

No build tools or external JavaScript libraries are required. Google Fonts are loaded from the internet; the page uses fallback fonts if unavailable.

## Project structure
```text
quantum-quest-cosmic-explorer/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── app.js
└── README.md
```

## Customisation ideas
- Add more planets, dwarf planets, moons, exoplanets, and galaxies in the `planets` array in `js/app.js`.
- Replace the demo mission logic in `acceptMission()` with separate active/completed mission states and multi-step objectives.
- Add a backend/API for live astronomy data. Keep API credentials on the server, never in front-end JavaScript.
- Add team names and institution details in the About/footer section.
- Add real NASA image assets with suitable attribution and accessible alt text.

## Academic note
The Solar System facts in this starter are simplified educational summaries. Verify figures against current authoritative astronomy sources before submitting a research report.

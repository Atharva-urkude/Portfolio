# Atharva Urkude — UI/UX Designer Portfolio

A Hypnotize-inspired portfolio website built with vanilla HTML, CSS, and JavaScript, featuring scroll-choreographed animations, difference-blended typography, and a cursor-reactive hero particle dissolve.

## Sections & Features

- **Hero (`#hero`)**: Sticky multi-frame scroll zoom & crossfade, `mix-blend-mode: difference` bold typography (`Atharva Urkude`), Aldena two-phase upward entrance, and cursor-reactive glyph particle dissolve canvas.
- **About (`#about`)**: Character-by-character scroll-fill bio statement and animated count-up stats grid.
- **Works (`#works`)**: Particle starfield shader, sticky horizontal-expanding `WORKS` title with `mix-blend-mode: difference`, 3D scroll-tilting UI/UX showcase cards (`FinFlow`, `Vitalis`, `Velora`, `Nexus AI`), and a 50/50 split-screen case study modal.
- **Services (`#services`)**: Sticky stacked service rows (`01.`–`04.`) with gradient-faded split-letter `SERVICES` heading.
- **Experience (`#experience`)**: Dark architectural `2px` bordered rows (`01.`, `02.`) with particle field and light-ink scroll-fill statements.
- **Education (`#education`)**: Left/right zigzag cards with `2px` rules and character scroll-fill statements.
- **Poetry (`#poem`)**: Gradient-faded `POETRY` heading, 3D-tilting portrait card, `| NEXT POEM |` switcher, and scroll-illuminated verses.
- **Contact (`#contact`)**: Radial-masked particle starfield, gradient-faded `CONTACT` heading, contact form, and footer links.

## File Structure

- `index.html` — Page structure and 50/50 split-screen project modal
- `style.css` — Design tokens, architectural vertical grid lines, responsive breakpoints, and animation styles
- `script.js` — Scroll choreography, hero particle dissolve canvas, particle starfields, modal, and interactive controls
- `portfolio-data.js` — Centralized configuration for personal info, projects, services, experience, education, and poems
- `logo.png`, `ai 2.png`, `ai 3.png`, `assets/` — Monogram, portraits, and showcase visuals

## Running Locally

Open `index.html` directly or serve with any static server, e.g.:

```powershell
python -m http.server 8000
```

Or deploy the folder directly as a static site (e.g., on Vercel or Netlify).

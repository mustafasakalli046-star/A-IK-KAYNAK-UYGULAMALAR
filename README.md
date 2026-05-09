# NexusHub — Cyberpunk Open Source Project Hub

A futuristic open-source project marketplace and developer community platform with a dark neon cyberpunk aesthetic. Built with TanStack Start and deployed on Netlify.

## Features

- Glassmorphism + neon cyberpunk UI with animated particles and glowing effects
- Sticky transparent navbar with live search, language switcher, and login button
- Hero section with animated neon rings, orbs, and a live terminal typing effect
- Popular projects grid with filter sidebar (language, type, popularity)
- Recently added carousel with scroll controls
- Featured project detail view: video preview, gallery, README code block, changelog, download stats
- Live visitor counter, animated stats bar
- Multi-column futuristic footer with newsletter signup
- Fully responsive for desktop and mobile
- Custom particle canvas with connection lines

## Tech Stack

| Layer | Technology |
|-------|------------|
| Framework | TanStack Start |
| Frontend | React 19, TanStack Router v1 |
| Build | Vite 7 |
| Styling | Tailwind CSS 4 + custom CSS (glassmorphism, neon effects) |
| Fonts | Orbitron, Share Tech Mono, Exo 2 (Google Fonts) |
| Deployment | Netlify |

## Running Locally

```bash
npm install
npm run dev
```

The dev server starts at [http://localhost:3000](http://localhost:3000) (or port 8888 via Netlify CLI).

## Design Tokens

CSS custom properties are defined in `src/styles.css` under `:root`:

- `--cyan`, `--purple`, `--pink`, `--green`, `--amber` — neon accent colors
- `--bg-void`, `--bg-deep`, `--bg-card`, `--bg-glass` — background layers
- `--glow-cyan`, `--glow-purple`, `--glow-pink` — box-shadow glow presets

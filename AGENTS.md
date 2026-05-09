# AGENTS.md

Project architecture reference for AI agents working on this codebase.

## Project Overview

NexusHub is a cyberpunk-themed open-source project hub SPA built with TanStack Start on Netlify. The UI uses glassmorphism cards, neon glow effects, and animated particles. All data is currently static (mock arrays in `src/routes/index.tsx`).

## Directory Structure

```
src/
  routes/
    __root.tsx      # Root shell: HeadContent, Scripts, Google Fonts link tags, SEO meta
    index.tsx       # Entire app: Navbar, Hero, Stats, Projects, Carousel, Detail, Footer
  styles.css        # All CSS: Tailwind import + full cyberpunk design system (CSS variables, animations, component classes)
  router.tsx        # TanStack Router setup (scroll restoration)
public/             # Static assets (favicon, logos)
netlify.toml        # Build config: vite build → dist/client
```

## Architecture Decisions

- **Single-route SPA**: The full page lives in `src/routes/index.tsx` as one large component tree. Sections use anchor IDs (`#home`, `#projects`, `#docs`, `#contact`) for navbar links.
- **No external component library**: All UI primitives (buttons, cards, tags, panels) are CSS classes defined in `styles.css`. Avoid adding Radix or shadcn unless the task explicitly requires it.
- **Static mock data**: `PROJECTS` and `RECENT_PROJECTS` arrays live at the top of `index.tsx`. If persistence is needed, use `netlify-database` skill (Postgres via `@netlify/database` + Drizzle ORM).
- **Particle system**: `ParticleCanvas` renders a `<canvas>` via `useEffect` with `requestAnimationFrame`. It is `position: fixed` and `pointer-events: none` (z-index 0). Do not animate it with CSS — it uses imperative canvas drawing.
- **Typing terminal**: `TypingTerminal` is a state machine using `useEffect` chains (currentLine → currentChar). Adding new lines: append to the `lines` array at the top of the component.
- **CSS design system**: All design tokens live in `:root` in `styles.css`. Color names follow `--cyan`, `--purple`, `--pink`, `--green`, `--amber`. Glow presets use `--glow-cyan` etc. Do not hardcode hex colors in JSX; reference CSS variables.
- **Fonts**: Loaded via `<link>` tags in `__root.tsx` head (Orbitron for display/headings, Share Tech Mono for code/terminals, Exo 2 for body). Apply with `.font-display`, `.font-mono`, `.font-body` utility classes.
- **Responsive**: Navbar collapses at 1024px via `.mobile-menu-btn`. Filter sidebar collapses to stacked layout at 768px. Stats row collapses at 900px/480px.

## Coding Conventions

- PascalCase for components, camelCase for utilities and hooks
- CSS class names: kebab-case, semantic (e.g. `.glass-card`, `.btn-neon-cyan`, `.neon-border-animated`)
- Avoid inline `style` for repeated patterns — create a CSS class instead
- TypeScript strict mode; use `type` keyword for type-only imports
- No comments unless the behavior would surprise a future reader

## Key CSS Classes

| Class | Purpose |
|-------|---------|
| `.glass` | Backdrop blur glassmorphism base |
| `.glass-card` | Card with hover lift + neon border glow |
| `.neon-border-animated` | Rotating gradient border via `::after` pseudo-element |
| `.btn-neon-cyan` | Primary CTA button with fill-on-hover effect |
| `.btn-neon-purple` | Secondary button |
| `.btn-ghost` | Tertiary muted button |
| `.grad-text-cyan-purple` | Cyan→purple→pink gradient text |
| `.font-display` | Orbitron font |
| `.font-mono` | Share Tech Mono font |
| `.tag-cyan/.tag-purple/.tag-pink/.tag-green` | Small label badges |
| `.section` | Centered content section (max-width 1400px, padding 5rem 2rem) |
| `.animate-fade-up` + `.anim-d1`–`.anim-d6` | Staggered entrance animations |

# Rebranded Portfolio

Joshua's developer portfolio: a single-page, terminal-flavoured site built from the Figma design **"02 / After Hours"**, in dark and light mode for desktop and mobile, with typing headlines, soft motion and an optional ambient sound layer.

> Status: **Setup done.** Next milestone: static build of all sections.

## Tech stack

| Layer         | Choice                                                                    |
| ------------- | ------------------------------------------------------------------------- |
| Framework     | [Next.js 16](https://nextjs.org) (App Router, static export)              |
| Language      | TypeScript (strict), React 19                                             |
| Styling       | [Tailwind CSS 4](https://tailwindcss.com) with CSS-variable design tokens |
| Animation     | [Motion](https://motion.dev) + CSS keyframes                              |
| Smooth scroll | [Lenis](https://lenis.darkroom.engineering) (desktop only)                |
| Audio         | [Howler.js](https://howlerjs.com)                                         |
| Theme         | [next-themes](https://github.com/pacocoursey/next-themes)                 |
| Fonts         | Inter and IBM Plex Mono, self-hosted via `@fontsource`                    |
| Icons         | [Lucide](https://lucide.dev), [Simple Icons](https://simpleicons.org)     |
| Analytics     | Vercel Analytics                                                          |
| Quality       | ESLint, Prettier, Playwright, Lighthouse CI                               |
| Hosting       | Vercel                                                                    |

## Getting started

Requirements: Node.js 20 or newer (built on Node 24) and npm.

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Scripts

| Command                | What it does                                               |
| ---------------------- | ---------------------------------------------------------- |
| `npm run dev`          | Start the dev server (Turbopack)                           |
| `npm run build`        | Build the static site into `out/`                          |
| `npm run start`        | Serve a production build                                   |
| `npm run lint`         | Run ESLint                                                 |
| `npm run typecheck`    | Run the TypeScript compiler without emitting               |
| `npm run format`       | Format everything with Prettier                            |
| `npm run format:check` | Check formatting without writing                           |
| `npm run test:e2e`     | Run Playwright tests (first run: `npx playwright install`) |
| `npm run lhci`         | Run Lighthouse CI                                          |

## Project structure

Code is organised **feature first**. Each feature has an `index.tsx` entry and a `components/` folder of smaller parts.

```
src/
  app/          routes, root layout, globals.css (design tokens)
  features/     one folder per feature (hero, selected-work, contact, theme, audio…)
  ui/           shared building blocks (buttons, inputs, chips, terminal window…)
  hooks/        hooks shared by two or more features
  lib/          fonts, cn() helper, utilities
  content/      all site copy: site.ts, stack.ts, projects.ts
public/
  audio/        music and interface sounds
tests/          Playwright specs
docs/
  PRD.md        product requirements (local only, git-ignored)
```

## Design tokens

Colours come from the Figma frames and live as CSS variables in `src/app/globals.css`, one set per theme (`data-theme="dark"` / `"light"`). Tailwind exposes them as classes:

| Class         | Dark      | Light     |
| ------------- | --------- | --------- |
| `bg-bg`       | `#141615` | `#f2f4ec` |
| `bg-surface`  | `#202320` | `#ffffff` |
| `text-text`   | `#f1f2e8` | `#1c2417` |
| `text-muted`  | `#adaea5` | `#4d584b` |
| `text-accent` | `#d9eba1` | `#456019` |
| `border-line` | `#373b34` | `#c8d0c2` |

The full table, plus type scale, radii and spacing, is in [CLAUDE.md](./CLAUDE.md).

## Editing content

All text, links, projects and the tech stack live in `src/content/`. Updating the site's copy never requires touching a component.

## Roadmap

1. ~~Setup: Next.js, TypeScript, Tailwind, tokens, fonts, theme~~
2. Static build: all sections in all four variants, matching Figma
3. Typing: hero headline, terminal, stack marquee
4. Motion: scroll reveals and micro-interactions
5. Audio: music, interface sounds, mute toggle
6. Launch: real content, SEO, analytics, Lighthouse and accessibility pass, custom domain

## Contributing rules

Project rules (structure, code style, performance, accessibility, what needs approval) are in [CLAUDE.md](./CLAUDE.md).

## Credits

Audio sources and licences will be listed in `CREDITS.md` once sounds are added.

# Rebranded Portfolio — project rules

Joshua's single-page developer portfolio, built from the Figma design **"02 / After Hours"**.
Read this file before every task. These rules win over general habits.

@AGENTS.md

## Sources of truth

| What                                                                    | Where                                                  |
| ----------------------------------------------------------------------- | ------------------------------------------------------ |
| Product requirements (features F1–F8, audio A1–A5, acceptance criteria) | PRD: https://claude.ai/artifact/TTw5fzXtHM21c65cASVzp8 |
| Visual design                                                           | Figma file `jIrM0iKO6sJE5OdKhMPweY`, Page 1            |
| Design tokens in code                                                   | `src/app/globals.css`                                  |
| Agent templates and skills (ag-kit)                                     | `.agents/` (see `.agents/ARCHITECTURE.md`)             |

Only the **02 / After Hours** frames are in scope. Ignore every other design in the Figma file (Paper Edition, Studio Index, Oxblood Gallery, Signal Grid).

| Frame                  | Node id |
| ---------------------- | ------- |
| Desktop Dark (1280 px) | `4:8`   |
| Desktop Light          | `5:659` |
| Mobile Dark (390 px)   | `5:68`  |
| Mobile Light           | `5:736` |

When the PRD and Figma disagree on looks, Figma wins. When they disagree on behaviour, the PRD wins. If something is unclear, ask instead of inventing.

## Stack

- Next.js 16 App Router, **static export** (`output: "export"` in `next.config.ts`). No server code: no API routes, no server actions, no `cookies()`/`headers()`, no runtime image optimisation.
- This Next.js version has breaking changes. Check `node_modules/next/dist/docs/` before using an API you are not sure of (see AGENTS.md).
- React 19, TypeScript strict. No `any`; no `@ts-ignore` without a comment saying why.
- Tailwind CSS 4 (CSS-first config, there is no `tailwind.config.*`). Tokens live in `@theme` blocks in `globals.css`.
- Motion (`motion/react`) for reveals and hovers. Plain CSS keyframes for always-on loops (marquee, cursor blink).
- Lenis for optional smooth scroll (desktop only, off for reduced motion and touch).
- Howler.js for all audio, through one `AudioProvider`.
- next-themes for dark and light (`attribute="data-theme"`).
- Icons: `lucide-react` for UI, `@icons-pack/react-simple-icons` for stack logos.
- Analytics: `@vercel/analytics`.
- Quality: ESLint + Prettier (with the Tailwind plugin), Playwright, Lighthouse CI.

Do not add a dependency without saying why, and check its gzipped size first. First-load JS budget is **under 150 KB gzipped** (audio excluded).

## Folder layout

```
src/
  app/            layout.tsx, page.tsx, globals.css (tokens), work/[slug] for breakdown deep links
  components/     one component per file, PascalCase names, kebab-case filenames
  content/        site.ts, stack.ts, projects.ts — ALL copy lives here
  hooks/          useTypewriter, useReducedMotion helpers, etc.
  lib/            fonts.ts, audio manager, utilities
public/
  audio/          music and UI sounds (record source + licence in CREDITS.md)
tests/            Playwright specs
.agents/          ag-kit agents, skills and workflows
```

## Design tokens (never hard-code colours)

Every colour comes from a CSS variable defined per theme in `globals.css` and exposed to Tailwind:

| Tailwind class              | Variable          | Dark      | Light     | Used for                                |
| --------------------------- | ----------------- | --------- | --------- | --------------------------------------- |
| `bg-bg`                     | `--bg`            | `#141615` | `#f2f4ec` | page background                         |
| `bg-surface`                | `--surface`       | `#202320` | `#ffffff` | cards, terminal window                  |
| `bg-surface-inset`          | `--surface-inset` | `#191c19` | `#e9eee3` | terminal preview inside cards           |
| `bg-band`                   | `--band`          | `#242923` | `#e2e9db` | contact band                            |
| `text-text`                 | `--text`          | `#f1f2e8` | `#1c2417` | primary text                            |
| `text-muted`                | `--text-muted`    | `#adaea5` | `#4d584b` | nav links, intro, labels                |
| `text-accent` / `bg-accent` | `--accent`        | `#d9eba1` | `#456019` | buttons, eyebrow, cursor, active toggle |
| `text-on-accent`            | `--on-accent`     | `#181c10` | `#f3f7e9` | text on accent fills                    |
| `text-code`                 | `--code`          | `#a6d4be` | `#245f52` | terminal output lines                   |
| `border-line` / `bg-line`   | `--line`          | `#373b34` | `#c8d0c2` | hairlines, 1 px borders                 |
| `border-line-strong`        | `--line-strong`   | `#444b41` | `#b0bda8` | stronger hairline                       |

- No hex, `rgb()` or Tailwind palette colours (`zinc-800`, `white`, `black`) in components. If a new colour is needed, add a token to both themes first.
- Prefer semantic tokens over `dark:` variants. `dark:` exists (it follows `data-theme`), but use it only when a token can't express the difference.
- Radii: `rounded-toggle` (7), `rounded-window` (8), `rounded-card` (14), `rounded-full` for pill buttons.
- Layout: `max-w-content` (1152 px), `px-gutter` (22 px mobile), `lg:px-gutter-lg` (64 px desktop).
- Easing: `ease-out-soft` = `cubic-bezier(0.22, 1, 0.36, 1)`.

## Typography

- **Inter** (`font-sans`) for headings and body. **IBM Plex Mono** (`font-mono`) for labels, nav, terminal text. Both self-hosted via `next/font/local` from the `@fontsource` packages in `src/lib/fonts.ts`. Never load fonts from Google or a CDN.
- Use the fluid type tokens, which already carry line height, tracking and weight:
  `text-hero` (56→106, semibold), `text-section` (33→48, bold), `text-contact` (38→60, bold), `text-card-title` (33, bold), `text-statement` (24→32, medium), `text-lead` (16→18), `text-eyebrow` (11→13 mono, tracked), `text-label` (10→12 mono, tracked).
- Mono section labels follow the pattern `01 / SAMPLE PROJECTS` (uppercase, number, slash).

## Content rules

- No copy inside components. All text, links, phrases, projects and stack items come from `src/content/*.ts`, typed.
- `stack.ts` is shared by the typing terminal (F2) and the marquee (F3).
- `projects.ts` drives the project cards and the breakdown modal (F8). Adding a project must not need a component change.
- Placeholders still to replace before launch: `~/your-name`, "Your Name / Frontend engineer", the Slate and Forma projects, email, GitHub and LinkedIn URLs.

## Motion rules

- Animate only `transform` and `opacity`. No animating width, height, top, left or margin.
- Scroll reveals use IntersectionObserver (via Motion's `whileInView` or a `Reveal` wrapper), never scroll listeners. Reveal once.
- Content must be visible with JavaScript off: apply the hidden start state only after hydration.
- **Every animation needs a reduced-motion fallback** (`prefers-reduced-motion: reduce`): no typing, no sliding, no marquee drift, no autoplaying audio. See each feature's fallback in the PRD.
- Typing loops (F1, F2) share one `useTypewriter` hook and pause when off-screen or when the tab is hidden.
- No layout shift: typed headline and terminal reserve their final height.

## Audio rules

- All sound goes through one `AudioProvider` (Howler). Components call `play("click" | "whoosh" | "key")`; they never create `Howl` instances.
- No sound before a user gesture (click, tap, key press). Music fades in on the first gesture.
- Mute sets master gain to 0; it does not pause. Mute persists in localStorage. `M` toggles mute (ignored in inputs).
- Hidden tab pauses music and typing; returning resumes with a 1 s fade unless muted.
- Only the hero headline plays key sounds. The terminal types silently.
- Audio loads after the page is interactive. Every file's source and licence goes in `CREDITS.md`.

## Accessibility (WCAG 2.2 AA)

- Semantic landmarks (`header`, `nav`, `main`, `section` with a heading, `footer`) and a skip link.
- Contrast: 4.5:1 body text, 3:1 large text and UI, in both themes. Check muted labels.
- Visible focus ring (accent) on everything interactive; hover styles also apply on `:focus-visible`.
- Touch targets at least 44 × 44 px.
- Animated typed text is `aria-hidden`; a visually hidden static version is read instead.
- The breakdown modal is a real dialog: focus trap, Esc closes, focus returns to the trigger.

## Responsiveness

- Mobile first. Breakpoints: mobile 320–767, `md` 768–1023, `lg` 1024+.
- Must look right from 320 px to 1920 px. Match Figma at 1280 px and 390 px.

## Workflow

- Commands: `npm run dev`, `npm run build`, `npm run lint`, `npm run typecheck`, `npm run format`, `npm run test:e2e`, `npm run lhci`.
- Before calling a task done: `npm run typecheck`, `npm run lint` and `npm run build` all pass, and the change has been looked at in the browser in **both themes** and at **mobile and desktop** widths.
- Build in the PRD's milestone order: Setup → Static build → Typing → Motion → Audio → Launch. Don't layer motion or sound onto a section before its static layout matches Figma.
- Small, focused commits with clear messages. Don't commit secrets or `.env*` files.
- Keep components small and readable; prefer composition over props explosions. Server components by default; add `"use client"` only where state, effects or browser APIs are needed.

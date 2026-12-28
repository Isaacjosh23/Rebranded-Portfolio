# Rebranded Portfolio — project rules

Joshua's single-page developer portfolio, built from the Figma design **"02 / After Hours"**.
Read this file before every task. These rules win over general habits.

This project uses Next.js 16, which has breaking changes. Read the relevant guide in `node_modules/next/dist/docs/` before writing Next.js code, and heed deprecation notices.

The same rules are in `AGENTS.md` for other AI tools. **Keep CLAUDE.md and AGENTS.md in sync:** any rule change goes into both files.

## Sources of truth

| What                                                                    | Where                                                                                                       |
| ----------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| Product requirements (features F1–F8, audio A1–A5, acceptance criteria) | `docs/PRD.md` (local copy, git-ignored). Online original: https://claude.ai/artifact/TTw5fzXtHM21c65cASVzp8 |
| Visual design                                                           | Figma file `jIrM0iKO6sJE5OdKhMPweY`, Page 1                                                                 |
| Design tokens in code                                                   | `src/app/globals.css`                                                                                       |
| Agent templates and skills (ag-kit)                                     | `.agents/` (see `.agents/ARCHITECTURE.md`)                                                                  |

Only the **02 / After Hours** frames are in scope. Ignore every other design in the Figma file (Paper Edition, Studio Index, Oxblood Gallery, Signal Grid).

| Frame                  | Node id |
| ---------------------- | ------- |
| Desktop Dark (1280 px) | `4:8`   |
| Desktop Light          | `5:659` |
| Mobile Dark (390 px)   | `5:68`  |
| Mobile Light           | `5:736` |

**Approved changes to the design** (these override Figma and the PRD):

- Mobile nav (below `lg`): one row with logo, theme toggle and a menu button; the links live in a full-screen menu instead of a second row.
- The Dark/Light toggle shows moon and sun icons instead of text, with an indicator that slides between them.
- Hero buttons: "Get in touch" is the filled pill and "Explore projects" is outlined, since contact is the priority.
- Hero headline cursor is a thin lime bar (the ▌ block is too heavy at that size); the terminal cursor sits on the typing line and follows the text.
- The breakdown modal shows only the project that was opened: no previous or next project buttons.
- Faint HTML tags (`<h1>`, `</a>`, `<br />` ...) drift, spin and bob in empty space only, never over text and never in the Contact band or footer: beside the hero, beside Selected work and under the About label on wide screens; in the side gutters and beside short label lines on smaller screens. Positions live in `src/content/floatingTags.ts`. Still for reduced motion.
- No interface sounds (typing, clicks, whooshes). The only audio is the floating music player (`features/music-player`): a draggable spinning disc that opens into previous, play/pause and next. It closes itself after 5 idle seconds, plays at a low volume from page load (or from the first click, tap or key press where the browser blocks autoplay) on a random song (never the same first song twice in a row), pauses while the tab is hidden and resumes from the same spot on return, and stays hidden while `src/content/playlist.ts` is empty.
- About is a swipeable carousel (native scroll-snap) of short slides, with circle indicators below and an always-visible swipe hint at the bottom-right (an arrow that draws itself in a loop, then a handwritten "swipe" in Caveat, the only use of that font). Slide copy lives in `site.about.slides`.
- Switching theme reveals the new theme as a circle growing from the clicked toggle button out to the farthest screen corner (View Transitions API; instant for reduced motion or unsupported browsers).

When the PRD and Figma disagree on looks, Figma wins. When they disagree on behaviour, the PRD wins. If something is unclear, ask instead of inventing.

## Stack

- Next.js 16 App Router, **static export** (`output: "export"` in `next.config.ts`). No server code: no API routes, no server actions, no `cookies()`/`headers()`, no runtime image optimisation.
- This Next.js version has breaking changes. Check `node_modules/next/dist/docs/` before using an API you are not sure of (see AGENTS.md).
- React 19, TypeScript strict. No `any`; no `@ts-ignore` without a comment saying why.
- Tailwind CSS 4 (CSS-first config, there is no `tailwind.config.*`). Tokens live in `@theme` blocks in `globals.css`.
- Motion (`motion/react`) for reveals and hovers. Plain CSS keyframes for always-on loops (marquee, cursor blink).
- Lenis for optional smooth scroll (desktop only, off for reduced motion and touch).
- next-themes for dark and light (`attribute="data-theme"`).
- Icons: `lucide-react` for UI, `@icons-pack/react-simple-icons` for stack logos.
- Analytics: `@vercel/analytics`.
- Quality: ESLint + Prettier (with the Tailwind plugin), Playwright, Lighthouse CI.

Do not add a dependency without saying why, and check its gzipped size first. First-load JS budget is **under 150 KB gzipped**.

## Structure

### Feature first

Code is grouped by **feature** (a section or capability of the site), not by file type. Everything a feature needs lives in its own folder. Code moves to a shared folder only when two or more features use it.

```
src/
  app/              routes only: layout.tsx, page.tsx, globals.css (tokens), work/[slug]
  features/         one folder per feature
    navigation/
    hero/
    stack-marquee/
    selected-work/
    project-breakdown/
    about/
    contact/
    theme/          ThemeProvider, theme toggle
  ui/               shared, feature-agnostic building blocks (see below)
  hooks/            shared hooks used by 2+ features (useTypewriter, useReducedMotion)
  lib/              fonts.ts, utilities, helpers with no UI
  content/          site.ts, stack.ts, projects.ts — ALL copy lives here
tests/              Playwright specs
docs/
  PRD.md            local copy of the PRD (git-ignored)
.agents/            ag-kit agents, skills and workflows
```

- `app/page.tsx` only composes features (`<Hero />`, `<SelectedWork />` …). No layout or logic in route files.
- A feature never imports from another feature's internal files. If two features need the same thing, move it to `ui/`, `hooks/` or `lib/`.
- A hook, type or helper used by only one feature stays inside that feature's folder.

### The `ui/` folder

`src/ui/` holds shared, reusable components with no feature knowledge and no copy of their own: they take everything through props.

- Examples: `Button` (primary pill, text link), `IconButton`, `Input`, `Textarea`, `Select`, `Checkbox`, `Chip`, `Hairline`, `SectionLabel` (`01 / SAMPLE PROJECTS`), `TerminalWindow`, `Dialog`, `Tooltip`, `VisuallyHidden`.
- Each ui component has variants and sizes as typed props (e.g. `variant: "primary" | "text"`), styled only with design tokens.
- Each one is keyboard accessible and has a visible focus ring out of the box.
- Before building something inside a feature, check `ui/` first. Before adding a new ui component, check whether an existing one can take a variant instead.

## How code is written (feature folder pattern)

Keep files small. **No file should do too much.** When a component grows past about 150 lines, or holds more than one clear job, break it up. This is refactoring: splitting one large component into smaller, related parts without changing what it does.

Every feature (and any large ui component) follows this shape:

```
features/selected-work/
  index.tsx                 entry point: composes the parts, owns state, exports the feature
  components/               the related parts the feature is broken into
    ProjectCard.tsx
    CardTerminalPreview.tsx
    CardMeta.tsx
    ProjectGrid.tsx
  SelectedWorkContext.tsx   (only if needed) shares data with the parts
  useXxx.ts                 (only if needed) feature-only hook
  types.ts                  (only if needed) feature-only types
```

- `index.tsx` is the only file other code imports. It composes the parts and holds the feature's state.
- Each file in `components/` does one job and is named for it.
- When data needs to reach parts more than one level down, use a **React context** scoped to that feature (`<SelectedWorkProvider>` + `useSelectedWork()` hook that throws if used outside the provider). Don't pass the same prop through layers that don't use it.
- Don't use context for data only one child needs: pass a prop. Don't make a global context for feature-only data.
- Keep context values stable (`useMemo` for objects, `useCallback` for functions) so parts don't re-render needlessly.
- A part that grows too big gets the same treatment: its own folder with `index.tsx` and its own `components/`.
- One component per file. See **Naming, exports and imports** below.

### Naming, exports and imports

Follow this exactly (Joshua's house style):

- **Component files are PascalCase and named after the component:** `NavLink.tsx`, `ThemeToggle.tsx`, `Hairline.tsx`. Keep names short and plain (`Logo`, not `SiteLogo`). The props type is `<Component>Props`.
- **Declare, then default-export at the bottom.** No `export` keyword on the declaration:

  ```tsx
  type NavLinkProps = { link: NavLinkData };

  function NavLink({ link }: NavLinkProps) {
    return <a href={link.href}>{link.label}</a>;
  }

  export default NavLink;
  ```

- **Import components as defaults:** `import NavLink from "./NavLink";`, `import Hairline from "@/ui/Hairline";`.
- **Feature entry:** the folder's `index.tsx` default-exports the feature (`import Navigation from "@/features/navigation";`). If a feature exposes more than one component, its `index.tsx` re-exports each by name: `export { default as ThemeToggle } from "./components/ThemeToggle";`, imported as `import { ThemeToggle } from "@/features/theme";`.
- **Hooks** follow the same pattern, in camelCase files named after the hook: `useIsMounted.ts` with `export default useIsMounted;`.
- **Context files** are PascalCase: `SelectedWorkContext.tsx`.
- **Not components** (utilities, content, config, fonts, types) keep camelCase file names and named exports: `cn.ts` → `export function cn`, `site.ts` → `export const site`.
- Next.js special files keep their required names (`page.tsx`, `layout.tsx`) and default exports.

### Clean code (from the `frontend-architecture` and `clean-code` skills)

- **Components render; logic lives in hooks.** State, effects, timers and transforms go in a `useXxx.ts` hook next to the component (or in `src/hooks/` if shared). A component with more than ~3 `useEffect`s or many `useState`s is doing too much.
- **State starts local** and only moves up when needed: `useState` → feature hook → feature context. No global store (Redux, Zustand) for this site.
- **Props:** type them explicitly with a `type XxxProps`. Pass the object (`project={project}`), not seven loose fields. Prefer union types over enums.
- **Naming:** intent-revealing names; booleans read as questions (`isMuted`, `hasUnlocked`); event handlers `handleX`, callback props `onX`; hooks start with `use`.
- **No magic numbers.** Timings, sizes and thresholds are named constants (e.g. `TYPE_SPEED_MS = 70` in the feature's config), so PRD values are easy to find and change.
- **Flat over nested:** guard clauses and early returns, at most two levels of nesting. Functions do one thing.
- **Tailwind class hygiene:** if a `className` runs past ~6 groups of utilities or repeats, extract a component or a variant. Conditional classes go through the `cn()` helper in `src/lib/cn.ts`, never long inline ternaries.
- Use **container queries** (`@container`, `@md:`) for reusable `ui/` components so they adapt to their slot; use viewport breakpoints for page layout.
- **YAGNI / KISS:** build only what the PRD asks for. No helper for a one-liner, no abstraction for a single use, no comments that repeat the code (comments explain _why_).
- **Before editing a shared file** (`ui/`, `hooks/`, `lib/`, `content/`), find who imports it and update every caller in the same task. Never leave broken imports.

## Skills to use (`.agents/skills/`)

The ag-kit folder is local only (git-ignored). Read the relevant skill before the matching work. **This file wins wherever a skill disagrees.**

| When you are…                                | Read                                                                                   | Notes for this project                                                                                         |
| -------------------------------------------- | -------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------- |
| Structuring a feature, splitting a component | `frontend-architecture/SKILL.md`                                                       | Folder layout comes from **Structure** above, not the skill's layer folders                                    |
| Writing any code                             | `clean-code/SKILL.md`                                                                  | Summarised in **Clean code** above                                                                             |
| Writing React / client components            | `nextjs-react-expert/` — `2-bundle-…`, `5-rerender-…`, `6-rendering-…`, `8-advanced-…` | Skip 1, 3, 4 and 9 (data fetching, server, `use cache`, PPR): the site is a static export with no server data  |
| Writing Tailwind / tokens                    | `tailwind-patterns/SKILL.md`                                                           | Ignore its palette examples (`zinc-*`, `bg-white`) and `.dark` class strategy: use our tokens and `data-theme` |
| Building UI to match Figma                   | `frontend-design/SKILL.md` (pre-flight check, accessibility, motion sections only)     | Don't use it to choose a visual direction: Figma "02 / After Hours" is fixed                                   |
| Reviewing finished UI                        | `web-design-guidelines/SKILL.md`                                                       | Run as an audit after a section is built                                                                       |
| SEO, meta, OG, JSON-LD (Launch milestone)    | `seo-fundamentals/SKILL.md`                                                            |                                                                                                                |
| Measuring speed                              | `performance-profiling/SKILL.md`                                                       | Use `npm run lhci` and the build output                                                                        |
| Writing Playwright tests                     | `webapp-testing/SKILL.md`, `testing-patterns/SKILL.md`                                 |                                                                                                                |
| Finishing any task                           | `verify-changes/SKILL.md`, `lint-and-validate/SKILL.md`                                | Use our npm scripts                                                                                            |
| Debugging                                    | `systematic-debugging/SKILL.md`                                                        |                                                                                                                |

Python isn't installed on this machine, so the skills' `.py` audit scripts won't run. Use the npm scripts (`typecheck`, `lint`, `build`, `test:e2e`, `lhci`) instead.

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
- **Every animation needs a reduced-motion fallback** (`prefers-reduced-motion: reduce`): no typing, no sliding, no marquee drift. See each feature's fallback in the PRD.
- Typing loops (F1, F2) share one `useTypewriter` hook. They keep running off-screen and in hidden tabs (Joshua's call).
- No layout shift: typed headline and terminal reserve their final height.

## Accessibility (WCAG 2.2 AA)

- Semantic landmarks (`header`, `nav`, `main`, `section` with a heading, `footer`) and a skip link.
- Contrast: 4.5:1 body text, 3:1 large text and UI, in both themes. Check muted labels.
- Visible focus ring (accent) on everything interactive; hover styles also apply on `:focus-visible`.
- Touch targets at least 44 × 44 px.
- Animated typed text is `aria-hidden`; a visually hidden static version is read instead.
- The breakdown modal is a real dialog: focus trap, Esc closes, focus returns to the trigger.

## Performance

Targets (from the PRD, must hold with all motion on): Lighthouse mobile Performance 90+, Accessibility / Best Practices / SEO 95+, LCP under 2.5 s on 4G, CLS under 0.1, first-load JS under 150 KB gzipped.

- **Server components by default.** Add `"use client"` only to the smallest part that needs state, effects or browser APIs, never to a whole section or page. Push client boundaries down to the leaves.
- The page is static HTML (static export). The hero headline, intro and nav must be readable in the HTML before any JavaScript runs.
- Lazy-load anything not needed for the first screen: the breakdown modal and its content, Lenis (`next/dynamic` or dynamic `import()`).
- Import only what you use: named imports from `lucide-react` and Simple Icons (one icon per import), `motion/react` features you need. Never import a whole icon set.
- Animate only `transform` and `opacity`; use IntersectionObserver, never scroll or resize listeners for visual effects. Use `will-change` only during an animation, never permanently.
- Always-on loops (marquee, cursor) run in CSS, not JS.
- Reserve space for everything that loads or types in (fixed heights, `aspect-ratio`, width/height on images) so nothing shifts.
- Fonts: only the weights the design uses, preloaded, `display: swap`, self-hosted.
- Images: `next/image` with explicit width and height, AVIF/WebP, `priority` only on an above-the-fold image.
- Avoid needless re-renders: stable context values, no new objects or functions in props of memoised children, state kept as low as possible.
- After any change that adds a dependency or a client component, check the bundle in `npm run build` output and stay inside the 150 KB budget.

## Ask me first

Stop and ask Joshua before you:

- Add, remove or upgrade a dependency (say why, what it costs in KB, and what the alternative is).
- Change a design token value, font, breakpoint or anything that moves the look away from Figma.
- Change behaviour the PRD defines (timings, modal routing, reduced-motion fallbacks).
- Change the folder structure or the feature folder pattern above.
- Write or replace real content (bio, project descriptions, phrases, links). Placeholders are fine.
- Add a new section, route or feature not in the PRD.
- Delete files or folders you didn't create in the current task.
- Make a git commit. Show what changed and the proposed commit message, then wait for a yes.
- Push to a remote, create a pull request, deploy, or change hosting, domain or analytics settings.
- Change `next.config.ts`, ESLint, Prettier, TypeScript or Tailwind configuration.

## Never

- Never hard-code colours, font sizes or radii in components: use the tokens.
- Never put copy (text, links, project data) inside components: it goes in `src/content/`.
- Never ship an animation without a reduced-motion fallback.
- Never load fonts, scripts or assets from a third-party CDN.
- Never use `any`, `@ts-ignore`, or disable a lint rule to make an error go away without fixing the cause and explaining it.
- Never add server-only code (API routes, server actions, `cookies()`, `headers()`): the site is a static export.
- Never animate layout properties (width, height, top, left, margin, padding).
- Never let a file grow into a wall of code: split it into a feature folder (see above).
- Never import from another feature's internal files.
- Never commit secrets, `.env*` files, or the `.next/` and `out/` folders.
- Never edit files in `.agents/` or `node_modules/` unless asked.
- Never mark a task done without running typecheck, lint and build, and looking at it in both themes on mobile and desktop.

## Responsiveness

- Mobile first. Breakpoints: mobile 320–767, `md` 768–1023, `lg` 1024+.
- Must look right from 320 px to 1920 px. Match Figma at 1280 px and 390 px.

## Build order (section by section)

The site is built **one section at a time, top to bottom, starting with the navigation bar**. Finish a section before starting the next.

1. **Navigation** — logo, links, Dark/Light toggle, hairline; sticky with blurred background
2. **Hero** — eyebrow, headline, intro, buttons, terminal window
3. **Tech stack marquee** (new section, not in Figma)
4. **Selected work** — section heading and project cards
5. **Technical breakdown modal** (F8) — built straight after the cards (moved up at Joshua's request)
6. **About** — label, statement, stack line
7. **Contact and footer** — tinted band, Email button, footer links

For each section:

- Build the static layout first, matching Figma in all four variants (Desktop Dark, Desktop Light, Mobile Dark, Mobile Light). Pull exact sizes and spacing for that section from its Figma node before coding.
- Its shared pieces go into `ui/` as they are needed (e.g. `Button` while building the hero), not all up front.
- Check it in the browser at 390 px and 1280 px in both themes, then show Joshua and wait for an OK before moving on.
- Work on a `feature/<section>` branch off `dev` (e.g. `feature/navigation`) and merge back to `dev` when the section is approved.

Motion and typing (PRD milestones 3 and 4) are layered on only after **all** sections are built statically and approved, so the design match is locked first.

## Workflow

- Commands: `npm run dev`, `npm run build`, `npm run lint`, `npm run typecheck`, `npm run format`, `npm run test:e2e`, `npm run lhci`.
- Before calling a task done: `npm run typecheck`, `npm run lint` and `npm run build` all pass, and the change has been looked at in the browser in **both themes** and at **mobile and desktop** widths.
- Build in the PRD's milestone order: Setup → Static build → Typing → Motion → Launch. Don't layer motion onto a section before its static layout matches Figma.
- Branches: `main` holds released work; day-to-day work happens on `dev`. For a bigger piece (a section or milestone) branch off `dev` as `feature/<name>` and merge back when it passes the checks.
- Commit only after Joshua says yes (see **Ask me first**). Keep commits small and focused with clear messages. Don't commit secrets or `.env*` files.
- Keep components small and readable; prefer composition over props explosions. Server components by default; add `"use client"` only where state, effects or browser APIs are needed.

## Next.js (managed by Next.js)

The blocks below are written by `next dev`. Leave them in place.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

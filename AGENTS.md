# AGENTS.md

Instructions for AI agents and engineers working in this repository.

## Project overview

**somestrangersmeet** — Next.js App Router application.

| | |
|---|---|
| Framework | Next.js 16 (App Router) with `cacheComponents` + `partialPrefetching` |
| UI | React 19, Tailwind CSS 4 (Turbopack loader) |
| Language | TypeScript (strict) |
| Lint / format | Biome 2 (single tool; do not add ESLint/Prettier) |
| Animation | framer-motion |
| Package manager | npm (`package-lock.json`) |

Source lives under `src/`. Path alias: `@/*` → `./src/*`.

## Commands

| Command | Purpose |
|---|---|
| `npm run dev` | Dev server (Turbopack) |
| `npm run build` | Production build |
| `npm start` | Serve production build |
| `npm run typecheck` | `tsc --noEmit` — required before finishing non-trivial work |
| `npm run lint` | `biome check` — lint + format check |
| `npm run format` | `biome format --write` |

There is **no test runner**. Do not invent one casually; if tests are needed, agree on a framework first and document it here.

**Known lint debt:** empty CSS blocks in `src/app/globals.css` currently fail `noEmptyBlock`. Fix them when touching styles; do not treat pre-existing failures as regressions from unrelated changes.

## Architecture

```
src/
  app/           # App Router: layout.tsx, page.tsx, globals.css, favicon.ico
  assets/        # Non-route assets (e.g. SVGs imported from code)
public/          # Statically served files (URLs map to /)
```

- **Routing files:** `page`, `layout`, `loading`, `error`, `not-found`, `route` follow Next.js conventions. Folders define URL segments.
- **Colocation:** non-routable helpers go in `_components/`, `_lib/`, etc. inside a route folder — not in `public/`.
- **Server-first:** layouts and pages are Server Components by default. See Next.js docs before assuming client behavior.

## Code conventions

- **Biome owns style:** 2-space indent, double quotes as configured, organized imports. Run `npm run format` before committing if you changed many lines.
- **TypeScript:** keep `strict` clean — no `any` without strong reason, no non-null assertions to silence the compiler, prefer narrowing.
- **Naming:** PascalCase for components/types, camelCase for functions/variables, SCREAMING_SNAKE for constants.
- **React / Next.js:**
  - Default to Server Components; add `"use client"` only at the interactive boundary (state, effects, browser APIs, event handlers).
  - Prefer composition over prop drilling; keep client islands small.
  - Dynamic route `params` / `searchParams` are Promises in this Next version — await them.
- **Styling:** Tailwind utility classes first; theme tokens via `@theme` in `globals.css` when needed. Avoid one-off magic values when a token fits.
- **Comments:** only for non-obvious “why”. Do not narrate what the code does. Do not leave commented-out code in commits.
- **Dead code:** delete rather than comment out.

## Next.js–specific rules

- This Next.js version may differ from training data. **Read** `node_modules/next/dist/docs/` (from repo root) before writing routing, caching, data-fetching, or config code. Heed deprecation notices.
- Never delete or rewrite the managed block between `<!-- BEGIN:nextjs-agent-rules -->` and `<!-- END:nextjs-agent-rules -->` (or any `nextjs-agent-feedback` block). `next dev` restores them; commit them with your work if they appear in the diff.
- Config lives in `next.config.ts`. Experimental flags (`agentFeedback`, etc.) are intentional — do not remove without asking.

## Definition of done

Before you call a change complete:

1. `npm run typecheck` passes.
2. `npm run lint` — no **new** errors (known CSS empty-block issues excluded unless you touched CSS).
3. `npm run build` passes if you changed routes, config, or anything build-sensitive.
4. Manually verify affected UI in the browser when the change is visual or navigational.
5. Diff contains only intentional changes — no `.next/`, lockfile noise, or secrets.

## Git and pull requests

- Small, focused commits; message style: `type: short imperative summary` (e.g. `feat: hero section layout`, `fix: metadata title`).
- Branch from `main`; open PRs with a short what/why and how you verified.
- Run `typecheck` + `lint` before pushing.
- Never commit secrets, API keys, or `.env*` files. `.env*` is gitignored — keep it that way.
- Do not commit `.next/`, `*.tsbuildinfo`, or generated `next-env.d.ts` (already ignored).

## Security

- No secrets in client components or `NEXT_PUBLIC_*` unless intentionally public.
- Validate and sanitize input on the server (route handlers / server actions).
- External links: `target="_blank"` only with `rel="noopener noreferrer"`.
- Prefer framework primitives (`next/image`, `next/link`) over ad-hoc equivalents for built-in safety/perf.

## Out of scope / do not

- Do not add ESLint, Prettier, or a second formatter alongside Biome.
- Do not invent npm scripts that are not in `package.json` without adding them deliberately.
- Do not restructure `src/app` routing without a clear need and a note in the PR.
- Do not “fix” unrelated lint debt in the same PR as a feature unless necessary for green CI later.

---

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

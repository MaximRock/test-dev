## Dev environment

```sh
direnv allow
```

Nix flake provides: `nodejs_latest`, `git`, `rsync`, `ansible`.

## Dev server

Start in background mode (required — foreground blocks the terminal):

```
astro dev --background
```

Manage with `astro dev stop`, `astro dev status`, `astro dev logs`.

## Available commands

From `package.json`:
- `npm run dev` — dev server
- `npm run build` — production build
- `npm run preview` — preview production build

## Tailwind CSS v4

- Configured via `@tailwindcss/vite` plugin in `astro.config.mjs` (not the old `@astrojs/tailwind` integration).
- Entry point: `src/styles/global.css` contains only `@import "tailwindcss"`.
- No `tailwind.config.*` file — Tailwind v4 uses CSS-based configuration.
- Use `@import "tailwindcss"`; do NOT use v3 `@tailwind base/components/utilities` directives.

## Workflow rule

Always show the plan first and wait for confirmation before making any changes.

**Для git-commit:** когда агент спрашивает «Подтверди выполнение» — не отвечать самому, а показывать пользователю полный план коммита (что меняется, сообщение) и ждать его ответа.

## What this project does NOT have

No tests, no linter, no formatter, no typecheck step. No CI/CD.

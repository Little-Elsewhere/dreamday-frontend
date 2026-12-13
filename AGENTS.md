# AGENTS.md

Dreamday frontend: Next.js App Router, next-intl, Tailwind CSS 4. Product behavior comes from the specs in the root repo's `openspec/`; this repo was rebuilt from them, and the code before the rebuild is kept under the `legacy` tag for reference only.

## Conventions

- No explanatory comments in code or config; explain intent through naming and commit messages. ESLint enforces this in TypeScript.
- Prefer Server Components; keep Client Components small and leaf-level.
- The browser never holds auth tokens: Next.js calls the backend server-side with `API_BASE_URL`, and mutations go through Server Actions.
- Every UI string lives in `messages/vi.json` and `messages/en.json` with the same keys (a unit test checks this). Backend error codes are translation keys.
- Locale-aware links and redirects come from `@/i18n/navigation`, not `next/link` / `next/navigation`.
- Mobile first, checked on mobile, tablet and laptop viewports.

## Design language

Quiet luxury: calm, restrained and easy to use.

- Bright and elegant: ivory background, white cards, muted sage `primary`/`accent` and a thin champagne `highlight` for small details, all from the semantic tokens in `src/app/globals.css`; never raw palette values, and no saturated colors beyond `destructive`.
- Be Vietnam Pro at light and regular weights; large light headings, small uppercase labels with wide tracking, generous whitespace and hairline borders instead of shadows.
- One clear primary action per screen; secondary actions are quiet (outline or text).
- Motion is subtle and short; respect `prefers-reduced-motion`.

## Before finishing

Run `pnpm format:check`, `pnpm lint`, `pnpm typecheck`, `pnpm test:unit` and, for UI changes, `pnpm test:e2e`. Commits follow Conventional Commits.

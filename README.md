# Dreamday frontend

Next.js App Router app for Dreamday, a group trip planner. It renders every page on the server and calls the backend API server-side; the browser never holds auth tokens.

## Stack

- Next.js 16 (App Router, `proxy.ts`), React 19 with the React Compiler
- next-intl with `vi` (default) and `en` under `/{locale}`
- Tailwind CSS 4 with semantic color tokens in `src/app/globals.css`, Be Vietnam Pro
- Vitest for pure logic, Playwright on mobile, tablet and laptop viewports

## Getting started

```sh
corepack enable
pnpm install
cp .env.example .env
pnpm dev
```

The app listens on <http://localhost:4000>.

## Scripts

| Script                                             | Purpose                                                                     |
| -------------------------------------------------- | --------------------------------------------------------------------------- |
| `pnpm dev`                                         | Development server on port 4000                                             |
| `pnpm build` / `pnpm start`                        | Production build and server (`output: 'standalone'`)                        |
| `pnpm lint`, `pnpm typecheck`, `pnpm format:check` | Static checks run by CI                                                     |
| `pnpm test:unit`                                   | Vitest, `src/**/*.test.ts`                                                  |
| `pnpm test:e2e`                                    | Playwright; starts its own server on port 4100 unless `E2E_BASE_URL` is set |
| `pnpm jscpd`                                       | Duplicated code check on `src/`                                             |

End-to-end tests that send email read it from Mailpit's API at `MAILPIT_URL` (default `http://localhost:8025`) through `e2e/helpers/mailpit.ts`.

## Environment

| File               | Used by                                               |
| ------------------ | ----------------------------------------------------- |
| `.env`             | `pnpm dev`, `pnpm start` on the host                  |
| `docker/dev/.env`  | `docker/dev/compose.yaml`, also the root repo's stack |
| `docker/prod/.env` | `docker/prod/compose.yaml`                            |

| Key            | Meaning                                                                                  |
| -------------- | ---------------------------------------------------------------------------------------- |
| `API_BASE_URL` | Backend base URL, read on the server only. Inside Compose use the backend's service name |

Copy each `.env.example` next to it and never commit the copies.

## Docker

```sh
docker compose -f docker/dev/compose.yaml up --build
docker compose -f docker/prod/compose.yaml up --build -d
```

The dev image installs dependencies into a named volume and runs `next dev` against the bind-mounted source. The prod image builds the standalone output and runs `node server.js` as the `node` user.

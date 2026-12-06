# Migration record: backend

## What happened

- Source: `web/` in [Yormee-103/PayLoop](https://github.com/Yormee-103/PayLoop) at
  commit `612e671`.
- History: imported with `git filter-repo` (only the paths below, with `web/` moved
  to the repository root) from a fresh clone, then merged into this repository on
  top of its initial commit. The original PayLoop repository was not modified.
- No files from the original `docs/` folder were brought over.

| From PayLoop                                                                         | Here                                           |
| ------------------------------------------------------------------------------------ | ---------------------------------------------- |
| `web/app/api/{faucet,feedback,health}/route.ts`                                      | `app/api/...`                                  |
| `web/lib/{faucet,health,rate-limiter}.ts`                                            | `lib/...`                                      |
| `web/lib/{config,sentry-scrubber}.ts`                                                | `lib/...` (copies; the frontend keeps its own) |
| Tests for faucet, health, rate limiter, config, read source, Sentry scrubbing        | `lib/__tests__/`                               |
| `web/sentry.server.config.ts`, `web/sentry.edge.config.ts`, `web/instrumentation.ts` | root                                           |
| `web/package.json`, `tsconfig.json`, ESLint and Prettier config, `vercel.json`       | root (package.json trimmed)                    |

## Changes made for the standalone service

- `package.json`: renamed to `payloop-backend`; UI-only dependencies removed
  (wallet kits, analytics, i18n, Tailwind, bundle analyzer, Vitest); `dev` and
  `start` use port 3001.
- `npm test` runs the Node test runner (`node --test`), which is how these tests are
  written. The inherited Vitest configuration matched no backend tests and was removed.
- `next.config.mjs`: page Content-Security-Policy and bundle analyzer removed; small
  set of defensive headers for JSON responses; optional Sentry wrapper unchanged.
- `.env.example` lists the backend's variables, including the faucet secret.
- CI workflow, Dependabot and pre-commit hooks added.

## Done

- [x] Import the files with history.
- [x] Minimal Next.js setup; `npm test` (36 of 36 pass) and `npm run build` verified
      locally.
- [x] CI, Dependabot, pre-commit hooks.
- [x] Local end-to-end check through the frontend's `/api/*` rewrite: health (200),
      feedback (200), faucet (503 "not configured" without the issuer secret),
      security headers, unknown routes (404).
- [x] Build-config fix: `withSentryConfig` is imported from `@sentry/nextjs/config`
      (moved there in `@sentry/nextjs` v11; the old import broke `next build`).

## Inherited issues fixed after the migration

- Lint: `next lint` (removed in Next.js 16) replaced by the ESLint CLI with a flat
  config; TypeScript pinned to 6.0.3 because typescript-eslint does not support 7.0.
- Formatting: `app/api/feedback/route.ts` and `lib/rate-limiter.ts` are now
  Prettier-formatted.

## Still to do (each needs an explicit decision)

- [ ] Create a Vercel project for this repository and set the variables from the
      README (`USDC_ISSUER_SECRET` only here).
- [ ] Preview verification through the frontend preview: faucet, feedback, health,
      and per-IP rate limiting with the real client IP.
- [ ] Production cut-over: point the frontend's `BACKEND_URL` at the production
      backend and remove backend-only variables from the old project.

## Not part of this repository

- User interface: [Yormee-103/PayLoop-Frontend](https://github.com/Yormee-103/PayLoop-Frontend)
- Smart contracts and the deployment manifest:
  [Yormee-103/PayLoop](https://github.com/Yormee-103/PayLoop)

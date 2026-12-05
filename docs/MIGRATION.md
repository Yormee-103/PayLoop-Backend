# Migration checklist: backend

This repository was created on 2026-12-05 as the future home of the PayLoop API.
The code is still in `web/` of [Yormee-103/PayLoop](https://github.com/Yormee-103/PayLoop)
and will be migrated after the current contributor cycle ends.

## What moves here

| From PayLoop | Notes |
| --- | --- |
| `web/app/api/faucet/route.ts`, `web/app/api/feedback/route.ts`, `web/app/api/health/route.ts` | Route handlers |
| `web/lib/faucet.ts`, `web/lib/health.ts`, `web/lib/rate-limiter.ts` | Server-only modules |
| `web/lib/config.ts`, `web/lib/sentry-scrubber.ts` | Copies; the frontend keeps its own copies |
| Tests for faucet, health, rate limiter, config, read source and Sentry scrubbing | Vitest |
| `web/sentry.server.config.ts`, `web/sentry.edge.config.ts`, `web/instrumentation.ts` | Monitoring |

## Approach

- Import only the paths above with their Git history (for example `git filter-repo`
  with `--path` filters and `--path-rename web/:` on a fresh clone of PayLoop).
  The original PayLoop repository is never rewritten.
- The placeholder commit in this repository is combined with the imported history
  at migration time.
- Keep a minimal Next.js setup: `package.json` with `next`, `@stellar/stellar-sdk`,
  `@sentry/nextjs` and `vitest`; `tsconfig.json`; a minimal `next.config.mjs`.

## Steps

- [ ] Import the files above with history.
- [ ] Add a minimal Next.js and Vitest setup; confirm `npm test` and `npm run build` pass.
- [ ] Add CI (lint, test, build) and Dependabot (npm).
- [ ] Create a Vercel preview project; set the secrets and configuration listed in the README.
- [ ] Verify through the frontend preview's rewrite: faucet, feedback, health, and per-IP rate limiting with the real client IP.
- [ ] Production cut-over (separate, explicitly approved step): move `USDC_ISSUER_SECRET` and the backend-only variables here and remove them from the frontend project.

## Not part of this repository

- User interface: [Yormee-103/PayLoop-Frontend](https://github.com/Yormee-103/PayLoop-Frontend)
- Smart contracts and the deployment manifest: [Yormee-103/PayLoop](https://github.com/Yormee-103/PayLoop)

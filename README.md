# PayLoop Backend

The API service for **PayLoop**: invoicing on
[Stellar](https://stellar.org)/Soroban with client-funded USDC payments and
instant release. It is a minimal Next.js application that contains only API
route handlers.

> **Migration status:** the API routes and their server modules were migrated
> from `web/` in [Yormee-103/PayLoop](https://github.com/Yormee-103/PayLoop) with
> their Git history preserved. This repository is now where backend development
> happens. It has not been deployed yet: the live endpoints are still served from
> the original repository until the production cut-over is approved.

## The PayLoop repositories

| Repository                                                                    | Contents                                                            |
| ----------------------------------------------------------------------------- | ------------------------------------------------------------------- |
| [Yormee-103/PayLoop](https://github.com/Yormee-103/PayLoop)                   | Soroban smart contracts, deployment manifest, project documentation |
| [Yormee-103/PayLoop-Frontend](https://github.com/Yormee-103/PayLoop-Frontend) | Next.js web application                                             |
| **Yormee-103/PayLoop-Backend** (this repo)                                    | API endpoints                                                       |

Each repository has its own issue tracker and backlog. Open backend issues and
pull requests here.

## Endpoints

| Endpoint             | Purpose                                                                               |
| -------------------- | ------------------------------------------------------------------------------------- |
| `POST /api/faucet`   | Mints test USDC to a wallet, testnet only, with per-wallet, per-IP and daily limits   |
| `POST /api/feedback` | Accepts in-app feedback and forwards it to an optional webhook, with abuse protection |
| `GET /api/health`    | Reports whether Stellar RPC and the invoice contract are reachable                    |

## How it fits together

```
Browser ──/api/*──> PayLoop-Frontend ──Next.js rewrite──> PayLoop-Backend
PayLoop-Backend ──mint and health reads──> Stellar RPC / Horizon
PayLoop-Backend ──> feedback webhook, rate-limit store (Upstash Redis or Vercel KV)
```

- Requests arrive through the frontend's rewrite proxy, so no CORS setup is needed.
- Rate limiting uses the client IP from `x-forwarded-for` / `x-real-ip`. Confirm on
  the first preview deployment that the real client IP reaches this service through
  the proxy.
- Network, contract and token values must match the frontend's and come from the
  deployment manifest in [Yormee-103/PayLoop](https://github.com/Yormee-103/PayLoop).

## Project layout

```
app/api/      Route handlers: faucet, feedback, health
lib/          Server modules: faucet, health, rate limiter, config, Sentry scrubbing
lib/__tests__ Node test-runner tests
```

## Configuration

Copy `.env.example` to `.env.local`.

| Variable                                                                                                                                                     | Scope      | Purpose                                                              |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------ | ---------- | -------------------------------------------------------------------- |
| `USDC_ISSUER_SECRET`                                                                                                                                         | **secret** | Test-USDC issuer key used by the faucet. Lives only in this service. |
| `FEEDBACK_WEBHOOK_URL`                                                                                                                                       | secret     | Optional destination for feedback                                    |
| `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN` or `KV_REST_API_URL`, `KV_REST_API_TOKEN`                                                               | secret     | Shared rate-limit store                                              |
| `RATE_LIMITER_IP_LIMIT_PER_HOUR`, `RATE_LIMITER_GLOBAL_DAILY_CAP`                                                                                            | config     | Faucet limits                                                        |
| `NEXT_PUBLIC_NETWORK`, `NEXT_PUBLIC_NETWORK_PASSPHRASE`, `NEXT_PUBLIC_RPC_URL`, `NEXT_PUBLIC_HORIZON_URL`                                                    | config     | Stellar network (same values as the frontend)                        |
| `NEXT_PUBLIC_CONTRACT_ID`, `NEXT_PUBLIC_READ_SOURCE`, `NEXT_PUBLIC_TOKEN_ID`, `NEXT_PUBLIC_TOKENS`, `NEXT_PUBLIC_TOKEN_DECIMALS`, `NEXT_PUBLIC_TOKEN_SYMBOL` | config     | Contract and token (same values as the frontend)                     |
| `NEXT_PUBLIC_SENTRY_DSN`, `SENTRY_ORG`, `SENTRY_PROJECT`, `SENTRY_AUTH_TOKEN`                                                                                | config     | Error monitoring (separate Sentry project)                           |

The `NEXT_PUBLIC_` names were kept so the code moved unchanged; in this service
they are read only on the server. Never commit secrets.

## Development

Requires Node.js 22 (see `.nvmrc`).

```bash
npm ci
npm run dev          # http://localhost:3001
```

| Command                                | What it does                                        |
| -------------------------------------- | --------------------------------------------------- |
| `npm test`                             | Node test-runner suite (`lib/__tests__/*.test.mjs`) |
| `npm run lint`, `npm run format:check` | Lint and formatting checks                          |
| `npm run build`                        | Production build                                    |

See [docs/MIGRATION.md](docs/MIGRATION.md) for what moved and what remains.

## License

[MIT](LICENSE)

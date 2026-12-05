# PayLoop Backend

The API service for **PayLoop**, an invoicing and instant-settlement dApp on
[Stellar](https://stellar.org)/Soroban. It is a minimal Next.js application that
contains only API route handlers.

> **Status: repository prepared, application code not migrated yet.**
> The API routes currently live in `web/app/api/` of
> [Yormee-103/PayLoop](https://github.com/Yormee-103/PayLoop). They will move here,
> with their Git history preserved, after the current contributor cycle ends.
> Until then, please keep contributing to the existing code in
> [Yormee-103/PayLoop](https://github.com/Yormee-103/PayLoop).

## The PayLoop repositories

| Repository | Contents |
| --- | --- |
| [Yormee-103/PayLoop](https://github.com/Yormee-103/PayLoop) | Soroban smart contracts, deployment manifest, project documentation |
| [Yormee-103/PayLoop-Frontend](https://github.com/Yormee-103/PayLoop-Frontend) | Next.js web application |
| **Yormee-103/PayLoop-Backend** (this repo) | API endpoints |

Each repository has its own issue tracker and backlog. Backend bugs and feature
requests belong here once the code has moved.

## Endpoints (after migration)

| Endpoint | Purpose |
| --- | --- |
| `POST /api/faucet` | Mints test USDC to a wallet on testnet only, with per-wallet, per-IP and daily limits |
| `POST /api/feedback` | Accepts in-app feedback and forwards it to an optional webhook, with abuse protection |
| `GET /api/health` | Reports whether Stellar RPC and the invoice contract are reachable |

## How it fits together

```
Browser ──/api/*──> PayLoop-Frontend ──Next.js rewrite──> PayLoop-Backend
PayLoop-Backend ──mint and health reads──> Stellar RPC
PayLoop-Backend ──> feedback webhook, rate-limit store (Upstash Redis or Vercel KV)
```

- Requests arrive through the frontend's rewrite proxy, so no CORS setup is needed.
- Rate limiting uses the client IP from forwarded headers. The migration must
  confirm that the real client IP reaches this service through the proxy.
- Network, contract and token values must match the frontend's and come from the
  deployment manifest in [Yormee-103/PayLoop](https://github.com/Yormee-103/PayLoop).

## Configuration (after migration)

| Variable | Scope | Purpose |
| --- | --- | --- |
| `USDC_ISSUER_SECRET` | **secret** | Test-USDC issuer key used by the faucet. Lives only in this service. |
| `FEEDBACK_WEBHOOK_URL` | secret | Optional destination for feedback |
| `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN` or `KV_REST_API_URL`, `KV_REST_API_TOKEN` | secret | Shared rate-limit store |
| `RATE_LIMITER_IP_LIMIT_PER_HOUR`, `RATE_LIMITER_GLOBAL_DAILY_CAP` | config | Faucet limits |
| `NEXT_PUBLIC_NETWORK`, `NEXT_PUBLIC_NETWORK_PASSPHRASE`, `NEXT_PUBLIC_RPC_URL`, `NEXT_PUBLIC_HORIZON_URL` | config | Stellar network (same values as the frontend) |
| `NEXT_PUBLIC_CONTRACT_ID`, `NEXT_PUBLIC_READ_SOURCE`, `NEXT_PUBLIC_TOKEN_ID`, `NEXT_PUBLIC_TOKENS`, `NEXT_PUBLIC_TOKEN_DECIMALS`, `NEXT_PUBLIC_TOKEN_SYMBOL` | config | Contract and token (same values as the frontend) |
| `NEXT_PUBLIC_SENTRY_DSN` | config | Error monitoring (separate Sentry project) |

The `NEXT_PUBLIC_` names are kept at first so the code moves unchanged; they can
be renamed later. Never commit secrets.

## Development (after migration)

Requires Node.js 22 (see `.nvmrc`).

```bash
npm install
npm run dev -- -p 3001
```

See [docs/MIGRATION.md](docs/MIGRATION.md) for the migration checklist.

## License

[MIT](LICENSE)

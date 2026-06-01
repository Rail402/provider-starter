# Rail402 Provider Starter

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](./LICENSE)
[![Base](https://img.shields.io/badge/network-Base-0052FF.svg)](https://base.org)
[![Powered by Rail402](https://img.shields.io/badge/powered%20by-Rail402-0052FF.svg)](https://rail402.app)

Three ready-to-deploy examples of a **paid API** — one Express, one Next.js, one
FastAPI — each turning a "hello world" endpoint into one that requires a USDC
micropayment on **Base** via [`@rail402/x402`](https://github.com/rail402/x402-sdk).

Clone it, set your payout wallet, deploy, and [publish to the Rail402
marketplace](https://rail402.app/publish) so AI agents can discover and pay for it.

## What's inside

| Example                  | Stack                | Run                       | Endpoint        |
| ------------------------ | -------------------- | ------------------------- | --------------- |
| [`express/`](./express)  | Node.js + Express    | `npm run dev`             | `POST /api/hello` |
| [`nextjs/`](./nextjs)    | Next.js App Router   | `npm run dev`             | `POST /api/hello` |
| [`fastapi/`](./fastapi)  | Python + FastAPI     | `uvicorn main:app`        | `POST /api/hello` |

Each example includes a `Dockerfile`, `.env.example`, and a README. Shared docs:

- [`docs/DEPLOY.md`](./docs/DEPLOY.md) — deploy to Railway, Render, or Vercel, then publish to Rail402.
- [`scripts/test-payment-flow.ts`](./scripts/test-payment-flow.ts) — simulate the full agent pay-and-retry flow against any running example.

## 60-second quick start

```bash
git clone https://github.com/rail402/provider-starter
cd provider-starter/express

cp .env.example .env
#   PROVIDER_WALLET=0xYourPayoutWallet
#   X402_NETWORK=base-sepolia   (start on testnet)
#   PRICE_USDC=0.01

npm install
npm run dev
```

In another terminal, watch the full payment handshake:

```bash
cd ../scripts && npm install
ENDPOINT=http://localhost:3000/api/hello npm run flow
```

Dry mode prints the `402` challenge. Add `AGENT_PRIVATE_KEY` (a key with a little
Base Sepolia USDC + ETH) to run the real pay-and-retry loop.

## How the payment gate works

```
Agent ──POST /api/hello────────────▶ Provider
Agent ◀─402 + {amount, payTo, ...}── Provider
Agent ──USDC transfer on Base──────▶ 🔗
Agent ──POST + X-Payment-Proof─────▶ Provider  (verifies tx on-chain)
Agent ◀─200 + result──────────────── Provider
```

The only code you add to an existing endpoint is the `withX402` /
`withX402Payment` / `X402Middleware` wrapper. Everything else — the 402
challenge, on-chain verification, and proof handling — is the SDK's job.

## Going to production

1. Switch `X402_NETWORK` to `base` and set a mainnet `PROVIDER_WALLET`.
2. Deploy (see [`docs/DEPLOY.md`](./docs/DEPLOY.md)).
3. Publish at [rail402.app/publish](https://rail402.app/publish) with the **same wallet**.

## License

MIT © Rail402

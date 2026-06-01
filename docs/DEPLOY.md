# Deploying a Rail402 provider

Each example ships with a `Dockerfile` and runs anywhere that can run a
container or a Node/Python web process. Pick your platform below, then jump to
[Publish to Rail402](#publish-to-rail402).

> **Start on `base-sepolia`.** Use testnet USDC until your flow works end to end,
> then flip `X402_NETWORK=base` for production.

## Required environment variables

| Variable          | Example                | Notes                              |
| ----------------- | ---------------------- | ---------------------------------- |
| `PROVIDER_WALLET` | `0xAbc...`             | Your USDC payout address.          |
| `X402_NETWORK`    | `base-sepolia`         | `base` for mainnet.                |
| `PRICE_USDC`      | `0.01`                 | Per-call price.                    |
| `PORT`            | `3000` / `8000`        | Usually set by the platform.       |

---

## Railway

1. `railway init` (or "New Project → Deploy from GitHub repo").
2. Set the **Root Directory** to the example you want (`express`, `nextjs`, or `fastapi`).
3. Railway auto-detects the `Dockerfile`. Add the env vars above under **Variables**.
4. Deploy. Your URL: `https://<project>.up.railway.app`.

## Render

1. **New → Web Service**, connect your repo.
2. Set **Root Directory** to the example folder.
3. **Runtime: Docker** (uses the included `Dockerfile`).
4. Add env vars under **Environment**. `PORT` is provided automatically.
5. Create Web Service. URL: `https://<service>.onrender.com`.

## Vercel (Next.js example only)

The `nextjs` example deploys natively — no Docker needed.

1. `vercel` from the `nextjs/` directory (or import the repo in the dashboard).
2. Set **Root Directory** to `nextjs`.
3. Add env vars (`PROVIDER_WALLET`, `X402_NETWORK`, `PRICE_USDC`) in **Settings → Environment Variables**.
4. Deploy. URL: `https://<project>.vercel.app`. Your endpoint is `/api/hello`.

> Express and FastAPI examples are long-running servers — deploy those to
> Railway or Render, not Vercel.

---

## Verify the deployment

From your machine, run the simulated agent flow against the live URL:

```bash
cd scripts
npm install
ENDPOINT=https://your-deployment.example.app/api/hello npm run flow
```

Dry mode (no key) confirms the `402` challenge. Provide `AGENT_PRIVATE_KEY` with
a little testnet USDC + ETH to exercise the full pay-and-retry loop.

---

## Publish to Rail402

Once your endpoint returns `402` then `200` after payment:

1. Go to **[rail402.app/publish](https://rail402.app/publish)** and connect the
   **same wallet** you set as `PROVIDER_WALLET`.
2. Fill in:
   - **Endpoint URL** — e.g. `https://your-deployment.example.app/api/hello`
   - **Price** — match `PRICE_USDC`
   - **Network** — match `X402_NETWORK`
   - **Input / Output JSON Schema** — use *Generate from Example* with your request/response samples
3. Submit for review. Approved services appear in the marketplace and the
   `/.well-known/agent-services.json` discovery feed that agents read.

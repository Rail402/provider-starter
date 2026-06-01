# Next.js provider example

A Next.js (App Router) API route with a paid endpoint (`POST /api/hello`) gated
by [`@rail402/x402`](https://github.com/rail402/x402-sdk).

```bash
cp .env.example .env.local   # set PROVIDER_WALLET
npm install
npm run dev                  # http://localhost:3000
```

- `GET  /api/hello`  → free health check
- `POST /api/hello`  → returns `402` until paid, then a greeting

Deploy to **Vercel** natively (no Docker), or build the standalone Docker image:

```bash
docker build -t hello-nextjs . && docker run -p 3000:3000 --env-file .env.local hello-nextjs
```

See [`../docs/DEPLOY.md`](../docs/DEPLOY.md) to deploy and publish to Rail402.

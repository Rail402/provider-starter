# Express provider example

A minimal Node.js + Express API with a single paid endpoint (`POST /api/hello`)
gated by [`@rail402/x402`](https://github.com/rail402/x402-sdk).

```bash
cp .env.example .env   # set PROVIDER_WALLET
npm install
npm run dev            # http://localhost:3000
```

- `GET  /health`     → free health check
- `POST /api/hello`  → returns `402` until paid, then a greeting

Build & run for production:

```bash
npm run build && npm start
# or
docker build -t hello-express . && docker run -p 3000:3000 --env-file .env hello-express
```

See [`../docs/DEPLOY.md`](../docs/DEPLOY.md) to deploy and publish to Rail402.

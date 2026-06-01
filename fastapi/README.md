# FastAPI provider example

A Python FastAPI service with a paid endpoint (`POST /api/hello`) gated by the
[`rail402-x402`](https://github.com/rail402/x402-sdk) middleware.

```bash
cp .env.example .env   # set PROVIDER_WALLET
pip install -r requirements.txt
uvicorn main:app --reload   # http://localhost:8000
```

- `GET  /health`     → free health check
- `POST /api/hello`  → returns `402` until paid, then a greeting

Run with Docker:

```bash
docker build -t hello-fastapi . && docker run -p 8000:8000 --env-file .env hello-fastapi
```

See [`../docs/DEPLOY.md`](../docs/DEPLOY.md) to deploy and publish to Rail402.

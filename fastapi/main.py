"""Hello World paid API on FastAPI, gated by x402 USDC payments on Base."""
import os
from datetime import datetime, timezone

from fastapi import FastAPI, Request
from rail402_x402 import X402Middleware

WALLET = os.environ.get("PROVIDER_WALLET", "0x0000000000000000000000000000000000000000")
NETWORK = os.environ.get("X402_NETWORK", "base-sepolia")
PRICE = os.environ.get("PRICE_USDC", "0.01")

app = FastAPI(title="hello-paid-api")

# Only /api/* requires payment; /health stays free for platform probes.
X402Middleware(
    app,
    price=PRICE,
    wallet=WALLET,
    network=NETWORK,
    protected_paths=["/api/"],
    description="Hello World paid API",
)


@app.get("/health")
def health():
    return {"ok": True, "service": "hello-paid-api", "network": NETWORK}


@app.post("/api/hello")
async def hello(request: Request):
    body = {}
    try:
        body = await request.json()
    except Exception:  # noqa: BLE001
        pass
    payment = request.state.x402
    name = body.get("name", "world") if isinstance(body, dict) else "world"
    return {
        "message": f"Hello, {name}! This response was paid for with USDC on Base.",
        "paidBy": payment.payer_wallet,
        "txHash": payment.tx_hash,
        "timestamp": datetime.now(timezone.utc).isoformat(),
    }
